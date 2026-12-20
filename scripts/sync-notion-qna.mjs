#!/usr/bin/env node
// 노션 Q&A 데이터베이스 → app/data/qna.json 동기화.
// 배포 워크플로가 빌드 전에 실행한다. 로컬에서도 같은 명령으로 돌릴 수 있다:
//   NOTION_TOKEN=... node scripts/sync-notion-qna.mjs
//
// 필요한 것
//   NOTION_TOKEN   노션 내부 통합(Integration) 토큰. 저장소 Secrets에만 둔다.
//   NOTION_QNA_DB  Q&A 데이터베이스 ID (기본값은 아래 DEFAULT_DB)
//   그리고 노션에서 그 데이터베이스를 통합에 공유(… → 연결 → 통합 추가)해야 한다.
//
// 열 이름은 고정하지 않고 종류로 찾는다.
//   질문  = 제목(title) 열
//   답변  = 이름에 "답"/"answer"/"내용"이 든 텍스트 열, 없으면 페이지 본문
//   순서  = 이름에 "순서"/"order"가 든 숫자 열 (없으면 노션에 만든 순서)
//   공개  = 이름에 "공개"/"게시"/"노출"/"publish"가 든 체크박스 열이 있으면 체크된 것만
//
// 토큰이 없거나 노션 호출이 실패하면 저장소의 qna.json을 그대로 두고 0으로 끝난다
// (배포를 막지 않는다). 가져온 항목이 0개여도 덮어쓰지 않는다.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const DEFAULT_DB = '15d208576a644c499959ace667de40a2'
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outFile = process.env.QNA_OUT || join(root, 'app/data/qna.json')
const token = process.env.NOTION_TOKEN
const dbId = (process.env.NOTION_QNA_DB || DEFAULT_DB).replace(/-/g, '')
const inCI = !!process.env.GITHUB_ACTIONS
const warn = msg => console.log(inCI ? `::warning::${msg}` : `⚠ ${msg}`)

if (!token) {
  warn('NOTION_TOKEN이 없어 노션 Q&A 동기화를 건너뜁니다. 저장소의 qna.json으로 빌드합니다.')
  process.exit(0)
}

const plain = rich => (rich || []).map(r => r.plain_text).join('').trim()

async function queryAll() {
  const rows = []
  let cursor
  do {
    const res = await fetch(`https://api.notion.com/v1/databases/${dbId}/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ page_size: 100, ...(cursor ? { start_cursor: cursor } : {}) }),
    })
    if (!res.ok) throw new Error(`노션 API ${res.status}: ${(await res.text()).slice(0, 300)}`)
    const json = await res.json()
    rows.push(...json.results)
    cursor = json.has_more ? json.next_cursor : undefined
  } while (cursor)
  return rows
}

function pick(props, type, pattern) {
  const entries = Object.entries(props).filter(([, v]) => v.type === type)
  return (entries.find(([k]) => pattern.test(k)) || [])[0]
}

// 답변이 열이 아니라 페이지 본문에 있는 데이터베이스용: 본문 블록의 글자를 줄바꿈으로 잇는다.
const TEXT_BLOCKS = ['paragraph', 'bulleted_list_item', 'numbered_list_item', 'quote', 'callout', 'heading_1', 'heading_2', 'heading_3', 'to_do', 'toggle']
async function pageBody(id) {
  const lines = []
  let cursor
  do {
    const res = await fetch(`https://api.notion.com/v1/blocks/${id}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ''}`, {
      headers: { 'Authorization': `Bearer ${token}`, 'Notion-Version': '2022-06-28' },
    })
    if (!res.ok) throw new Error(`노션 API ${res.status}: ${(await res.text()).slice(0, 300)}`)
    const json = await res.json()
    for (const b of json.results) {
      if (!TEXT_BLOCKS.includes(b.type)) continue
      const text = plain(b[b.type]?.rich_text)
      if (text) lines.push(b.type.endsWith('list_item') ? `· ${text}` : text)
    }
    cursor = json.has_more ? json.next_cursor : undefined
  } while (cursor)
  return lines.join('\n')
}
async function mapLimit(list, limit, fn) {
  const out = new Array(list.length)
  let next = 0
  await Promise.all(Array.from({ length: Math.min(limit, list.length) }, async () => {
    while (next < list.length) { const i = next++; out[i] = await fn(list[i]) }
  }))
  return out
}

try {
  const rows = (await queryAll()).filter(r => !r.archived && !r.in_trash)
  if (!rows.length) throw new Error('데이터베이스에 행이 없습니다')
  const props = rows[0].properties
  // 열 구성을 로그에 남긴다 (선택·상태 열은 값 종류까지) — 열 규칙을 맞출 때 본다.
  console.log(`노션 열: ${Object.entries(props).map(([k, v]) => {
    if (v.type !== 'select' && v.type !== 'status') return `${k}(${v.type})`
    const vals = [...new Set(rows.map(r => r.properties[k]?.[v.type]?.name).filter(Boolean))]
    return `${k}(${v.type}: ${vals.join('/')})`
  }).join(', ')}`)
  const titleKey = Object.keys(props).find(k => props[k].type === 'title')
  // 답변 열은 이름으로만 찾는다. 없으면 페이지 본문을 답변으로 쓴다
  // (Slug·URL 같은 아무 텍스트 열을 답변으로 오인하지 않게).
  const answerKey = pick(props, 'rich_text', /답|answer|내용|본문|content|body/i)
  const orderKey = pick(props, 'number', /순서|order|정렬|sort/i)
  const publishKey = pick(props, 'checkbox', /공개|게시|노출|publish|visible|show/i)
  if (!titleKey) throw new Error(`질문(제목) 열을 찾지 못했습니다: ${Object.keys(props).join(', ')}`)

  const kept = rows.filter(r => !publishKey || r.properties[publishKey].checkbox)
  const answers = answerKey
    ? kept.map(r => plain(r.properties[answerKey].rich_text))
    : await mapLimit(kept, 4, r => pageBody(r.id))
  const items = kept
    .map((r, i) => ({
      q: plain(r.properties[titleKey].title),
      a: answers[i],
      order: orderKey ? r.properties[orderKey].number : null,
      created: r.created_time,
    }))
    .filter(it => it.q && it.a)
    .sort((x, y) => (x.order ?? Infinity) - (y.order ?? Infinity) || x.created.localeCompare(y.created))
    .map(({ q, a }) => ({ q, a }))
  const skipped = kept.length - items.length
  if (skipped) warn(`질문이나 답변이 비어 있는 행 ${skipped}개는 뺐습니다`)
  if (!items.length) throw new Error('공개된 질문·답변이 0개입니다')

  let before = ''
  try { before = readFileSync(outFile, 'utf8') } catch {}
  const after = `${JSON.stringify(items, null, 2)}\n`
  writeFileSync(outFile, after)
  console.log(`노션 Q&A ${items.length}개 동기화${before === after ? ' (변경 없음)' : ''} — 질문=${titleKey}, 답변=${answerKey || '페이지 본문'}${orderKey ? `, 순서=${orderKey}` : ''}${publishKey ? `, 공개=${publishKey}` : ''}`)
  console.log(`첫 항목: ${items[0].q} → ${items[0].a.slice(0, 60)}`)

  // 화면 번역은 한국어 문장을 키로 찾는다. 새 문장은 번역이 없으면 한국어로 보인다.
  for (const lang of ['en', 'ja', 'zh']) {
    const dict = JSON.parse(readFileSync(join(root, `app/locales/${lang}.json`), 'utf8'))
    const missing = items.flatMap(it => [it.q, it.a]).filter(t => !(t in dict))
    if (missing.length) warn(`${lang}.json에 번역이 없는 Q&A 문장 ${missing.length}개 (한국어로 표시됨): ${missing[0].slice(0, 40)}…`)
  }
}
catch (err) {
  warn(`노션 Q&A 동기화 실패 — 저장소의 qna.json으로 빌드합니다. ${err.message}`)
}
