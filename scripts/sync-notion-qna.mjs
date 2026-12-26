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
//   공개  = 이름에 "공개"/"게시"/"노출"/"publish"가 든 체크박스 열은 체크된 것만,
//           선택 열(예: 허브 게시)은 값이 "게시"/"공개"인 것만
//   우선  = 이름에 "우선"/"priority"가 든 선택 열 (값이 작을수록 먼저)
//
// 번역: 페이지 본문을 하위 블록(토글·열 등)까지 읽고, "English"/"日本語"/"中文"
// (또는 영어·일본어·중국어·EN·JA·ZH) 제목으로 언어 구역을 나눈다. 각 구역의 첫 줄이
// "Q"로 시작하면 질문 번역, 나머지는 답변 번역이다. 번역은 빌드 때만
// app/locales/{en,ja,zh}.json에 합쳐 넣는다(화면 번역은 한국어 문장을 키로 찾는다).
// 노션에 번역이 없으면 저장소의 app/data/qna-translations.json(페이지 ID별 번역)을 쓴다.
// 그 번역은 만들 때의 한국어(ko)를 함께 적어 두고, 노션 한국어가 바뀌면 낡은 번역으로 보고 쓰지 않는다.
// 노출: 영·일·중이 모두 있는 항목만, 우선순위·No 순으로 QNA_LIMIT개(기본 10).
//
// 본문 중 "답변" 구역만 답으로 쓴다. "게시용 출처"·"내부 근거" 같은 다른 제목 아래는 버린다.
//
// QNA_DUMP=N 이면 아무 파일도 쓰지 않고, 노출 후보 상위 N개(게시 대상, 답변 구역만)를
// JSON으로 출력한다 — 번역할 원문을 뽑을 때 쓴다.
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
const localesDir = process.env.QNA_LOCALES_DIR || join(root, 'app/locales')
const limit = Number(process.env.QNA_LIMIT || 10)
const dump = Number(process.env.QNA_DUMP || 0)
const trFile = process.env.QNA_TRANSLATIONS || join(root, 'app/data/qna-translations.json')
const inCI = !!process.env.GITHUB_ACTIONS
const warn = msg => console.log(inCI ? `::warning::${msg}` : `⚠ ${msg}`)

if (!token) {
  warn('NOTION_TOKEN이 없어 노션 Q&A 동기화를 건너뜁니다. 저장소의 qna.json으로 빌드합니다.')
  process.exit(0)
}

const plain = rich => (rich || []).map(r => r.plain_text).join('').trim()
const api = async (path, init = {}) => {
  const res = await fetch(`https://api.notion.com/v1/${path}`, {
    ...init,
    headers: { 'Authorization': `Bearer ${token}`, 'Notion-Version': '2022-06-28', 'Content-Type': 'application/json' },
  })
  if (!res.ok) throw new Error(`노션 API ${res.status}: ${(await res.text()).slice(0, 300)}`)
  return res.json()
}

async function queryAll() {
  const rows = []
  let cursor
  do {
    const json = await api(`databases/${dbId}/query`, { method: 'POST', body: JSON.stringify({ page_size: 100, ...(cursor ? { start_cursor: cursor } : {}) }) })
    rows.push(...json.results)
    cursor = json.has_more ? json.next_cursor : undefined
  } while (cursor)
  return rows
}

function pick(props, type, pattern) {
  return (Object.entries(props).filter(([, v]) => v.type === type).find(([k]) => pattern.test(k)) || [])[0]
}

// 본문 블록을 하위까지 펼쳐 [{ depth, type, text }]로 만든다.
async function blockTree(id, depth = 0) {
  const out = []
  let cursor
  do {
    const json = await api(`blocks/${id}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ''}`)
    for (const b of json.results) {
      const data = b[b.type] || {}
      let text = plain(data.rich_text)
      if (b.type === 'table_row') text = (data.cells || []).map(plain).join(' | ')
      out.push({ depth, type: b.type, text })
      if (b.has_children && depth < 4 && b.type !== 'child_page' && b.type !== 'child_database') out.push(...await blockTree(b.id, depth + 1))
    }
    cursor = json.has_more ? json.next_cursor : undefined
  } while (cursor)
  return out
}

const LANG = {
  ko: /^(?:한국어|한글|국문|KO|KOR|Korean)\s*(?:[:：]|\(.*\)|（.*）|[-·/].*)?\s*$/i,
  en: /^(?:English|영어|영문|EN|ENG)\s*(?:[:：]|\(.*\)|（.*）|[-·/].*)?\s*$/i,
  ja: /^(?:日本語|일본어|일문|JA|JP|JPN|Japanese)\s*(?:[:：]|\(.*\)|（.*）|[-·/].*)?\s*$/i,
  zh: /^(?:中文|简体中文|繁體中文|중국어|중문|ZH|CN|CHN|Chinese)\s*(?:[:：]|\(.*\)|（.*）|[-·/].*)?\s*$/i,
}
const ANSWER_LABEL = /^(?:답변|답|A|Answer|回答|答)\s*[:.：]?$/i
const isHeading = b => /^heading_/.test(b.type)
// 블록 목록 → { ko, en, ja, zh } 각 { q?, a }
function splitLanguages(blocks) {
  const sec = { ko: [] }
  let cur = 'ko'
  let skip = false // 답변이 아닌 제목(게시용 출처·내부 근거 등) 아래
  for (const b of blocks) {
    const t = b.text.replace(/^[\s#*·•\-[\]🇰🇷🇺🇸🇬🇧🇯🇵🇨🇳]+/u, '').trim()
    // 언어 이름만 있는 줄(예: "English", "日本語 (Japanese)")만 구역 제목으로 본다
    const lang = t.length <= 30 ? Object.keys(LANG).find(k => LANG[k].test(t)) : undefined
    if (lang) { cur = lang; sec[cur] ||= []; skip = false; continue }
    if (ANSWER_LABEL.test(t)) { skip = false; continue }
    if (isHeading(b)) { skip = true; continue }
    if (skip || !b.text || b.type === 'divider') continue
    sec[cur].push(b.type.endsWith('list_item') ? `· ${b.text}` : b.text)
  }
  const result = {}
  for (const [lang, lines] of Object.entries(sec)) {
    if (!lines.length) continue
    let q
    const m = lines[0].match(/^(?:Q|질문|Question|質問|问题)\s*[:.：]?\s*(.+)$/i)
    if (m && lang !== 'ko') { q = m[1].trim(); lines.shift() }
    result[lang] = { q, a: lines.join('\n').replace(/^(?:A|Answer|답변|回答|答)\s*[:.：]\s*/i, '') }
  }
  return result
}
async function mapLimit(list, n, fn) {
  const out = new Array(list.length)
  let next = 0
  await Promise.all(Array.from({ length: Math.min(n, list.length) }, async () => {
    while (next < list.length) { const i = next++; out[i] = await fn(list[i], i) }
  }))
  return out
}
// 노션에 남은 옛 문장 → 지금 안내. 웰컴 크레딧 500은 2026-12-18에 재개됐다.
// 똑같은 문장만 바꾸므로 노션을 고치면 아무 일도 하지 않는다(그때 지우면 된다).
// 허브 저장소의 src/content/factFixes.js와 같은 문장을 쓴다.
const FACT_FIXES = [
  ['현재 가입 시 무료 크레딧은 제공하지 않습니다.', '신규 회원은 이메일이나 휴대폰 인증을 마치면 웰컴 크레딧 500을 자동으로 받습니다.'],
  ['신규 가입 웰컴 크레딧 지급은 일시 중단되었습니다.', '신규 회원은 인증을 마치면 웰컴 크레딧 500을 받을 수 있습니다(기존 회원 제외).'],
]
const fixFacts = text => FACT_FIXES.reduce((t, [from, to]) => t.replaceAll(from, to), text)
const rank = (v) => {
  const n = Number.parseFloat(String(v ?? ''))
  return Number.isFinite(n) ? n : Infinity
}

try {
  const rows = (await queryAll()).filter(r => !r.archived && !r.in_trash)
  if (!rows.length) throw new Error('데이터베이스에 행이 없습니다')
  const props = rows[0].properties
  console.log(`노션 열: ${Object.entries(props).map(([k, v]) => {
    if (v.type !== 'select' && v.type !== 'status') return `${k}(${v.type})`
    const vals = [...new Set(rows.map(r => r.properties[k]?.[v.type]?.name).filter(Boolean))]
    return `${k}(${v.type}: ${vals.join('/')})`
  }).join(', ')}`)
  const titleKey = Object.keys(props).find(k => props[k].type === 'title')
  const answerKey = pick(props, 'rich_text', /답|answer|내용|본문|content|body/i)
  const orderKey = pick(props, 'number', /순서|order|정렬|sort|^no\.?$/i)
  const priorityKey = pick(props, 'select', /우선|priority/i)
  const PUBLISH = /공개|게시|노출|publish|visible|show/i
  const publishKey = pick(props, 'checkbox', PUBLISH)
  const publishSelect = publishKey ? undefined : pick(props, 'select', PUBLISH)
  if (!titleKey) throw new Error(`질문(제목) 열을 찾지 못했습니다: ${Object.keys(props).join(', ')}`)

  const kept = rows.filter(r => publishKey ? r.properties[publishKey].checkbox
    : publishSelect ? /^(?:게시|공개|노출|published?|yes|on)$/i.test(r.properties[publishSelect].select?.name || '')
      : true)
  console.log(`게시 대상 ${kept.length}/${rows.length}개${publishSelect ? ` (${publishSelect}=게시)` : ''}`)
  if (!kept.length) throw new Error('게시 대상 행이 없습니다')
  const trees = await mapLimit(kept, 4, r => blockTree(r.id))
  // 본문 구조를 확인할 수 있게 첫 페이지의 블록 윤곽을 남긴다.
  console.log(`본문 윤곽(${plain(kept[0].properties[titleKey].title)}):\n${trees[0].slice(0, 40).map(b => `${'  '.repeat(b.depth)}${b.type}: ${b.text.slice(0, 50)}`).join('\n')}`)

  let saved = {}
  try { saved = JSON.parse(readFileSync(trFile, 'utf8')) } catch {}
  let stale = 0
  const all = kept.map((r, i) => {
    const langs = splitLanguages(trees[i])
    const q = plain(r.properties[titleKey].title)
    const a = fixFacts((answerKey ? plain(r.properties[answerKey].rich_text) : langs.ko?.a) || '')
    // 노션 번역이 없으면 저장소 번역 — 한국어가 그때와 같을 때만
    const s = saved[r.id.replace(/-/g, '')]
    const fresh = s && s.ko?.q === q && s.ko?.a === a
    if (s && !fresh) stale++
    const tr = {}
    for (const l of ['en', 'ja', 'zh']) tr[l] = langs[l]?.q && langs[l]?.a ? langs[l] : fresh ? s[l] : undefined
    return {
      id: r.id.replace(/-/g, ''),
      q,
      a,
      tr,
      priority: priorityKey ? rank(r.properties[priorityKey].select?.name) : Infinity,
      order: orderKey ? rank(r.properties[orderKey].number) : Infinity,
      created: r.created_time,
    }
  }).filter(it => it.q && it.a)
  const byRank = (x, y) => x.priority - y.priority || x.order - y.order || x.created.localeCompare(y.created)
  if (dump) {
    console.log(JSON.stringify([...all].sort(byRank).slice(0, dump).map(({ id, q, a, priority, order }) => ({ id, priority, order, q, a })), null, 2))
    process.exit(0)
  }
  if (stale) warn(`저장소 번역 ${stale}개는 노션 한국어가 바뀌어 쓰지 않았습니다 — 다시 번역하세요`)
  const full = it => ['en', 'ja', 'zh'].every(l => it.tr[l]?.q && it.tr[l]?.a)
  const complete = all.filter(full)
  console.log(`질문·답변 있음 ${all.length}개 · 영·일·중 모두 있음 ${complete.length}개 (질문까지 번역된 언어 수: ${['en', 'ja', 'zh'].map(l => `${l} ${all.filter(it => it.tr[l]?.q).length}`).join(', ')})`)
  const items = complete
    .sort(byRank)
    .slice(0, limit)
  if (!items.length) throw new Error('영·일·중 번역이 모두 있는 질문이 0개입니다 — 위 본문 윤곽으로 번역 위치를 확인하세요')

  let before = ''
  try { before = readFileSync(outFile, 'utf8') } catch {}
  const after = `${JSON.stringify(items.map(({ q, a }) => ({ q, a })), null, 2)}\n`
  writeFileSync(outFile, after)
  for (const lang of ['en', 'ja', 'zh']) {
    const file = join(localesDir, `${lang}.json`)
    const dict = JSON.parse(readFileSync(file, 'utf8'))
    for (const it of items) { dict[it.q] = it.tr[lang].q; dict[it.a] = it.tr[lang].a }
    writeFileSync(file, `${JSON.stringify(dict, null, 2)}\n`)
  }
  console.log(`노션 Q&A ${items.length}개 노출${before === after ? ' (변경 없음)' : ''} — 질문=${titleKey}, 답변=${answerKey || '페이지 본문'}${priorityKey ? `, 우선=${priorityKey}` : ''}${orderKey ? `, 순서=${orderKey}` : ''}`)
  console.log(`첫 항목: ${items[0].q} → ${items[0].a.slice(0, 60)} / EN ${items[0].tr.en.q}`)
}
catch (err) {
  warn(`노션 Q&A 동기화 실패 — 저장소의 qna.json으로 빌드합니다. ${err.message}`)
}
