// 노션 Q&A 동기화: 본문 언어 구역·영일중 완비 필터·우선순위·개수 제한·실패 시 유지
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const dir = mkdtempSync(join(tmpdir(), 'qna-'))
const rt = t => [{ plain_text: t }]
const blk = (type, text, extra = {}) => ({ type, has_children: false, [type]: { rich_text: rt(text) }, ...extra })
const page = (id, q, { priority = '1', no = 1, created = '2026-01-01' } = {}) => ({
  id, archived: false, created_time: created,
  properties: {
    '질문': { type: 'title', title: rt(q) },
    'Slug': { type: 'rich_text', rich_text: rt(`slug-${id}`) },
    '우선순위': { type: 'select', select: { name: priority } },
    'No': { type: 'number', number: no },
  },
})
// 본문: 답변 제목 + 한국어 + 언어별 토글(하위 블록에 Q/답)
const body = (id, ko, langs = ['en', 'ja', 'zh']) => {
  const label = { en: 'English', ja: '日本語', zh: '中文' }
  const blocks = { [id]: [blk('heading_3', '답변'), blk('paragraph', ko)] }
  for (const l of langs) {
    blocks[id].push(blk('toggle', label[l], { id: `${id}-${l}`, has_children: true }))
    blocks[`${id}-${l}`] = [blk('paragraph', `Q: ${l} question ${id}`), blk('paragraph', `${l} answer ${id}`)]
  }
  return blocks
}

function run(pages, bodies = {}, { status = 200, limit } = {}) {
  const mock = join(dir, 'mock.mjs')
  writeFileSync(mock, `const B = ${JSON.stringify(bodies)}
globalThis.fetch = async (url) => {
  const m = String(url).match(/blocks\\/([^/]+)\\/children/)
  const json = m ? { has_more: false, results: B[m[1]] || [] } : { has_more: false, results: ${JSON.stringify(pages)} }
  return { ok: ${status === 200}, status: ${status}, json: async () => json, text: async () => 'err' }
}`)
  const out = join(dir, 'qna.json')
  writeFileSync(out, '[{"q":"기존","a":"그대로"}]\n')
  for (const l of ['en', 'ja', 'zh']) writeFileSync(join(dir, `${l}.json`), '{"기존 키":"x"}\n')
  const log = execFileSync('node', ['--import', mock, 'scripts/sync-notion-qna.mjs'], {
    env: { ...process.env, NOTION_TOKEN: 'x', QNA_OUT: out, QNA_LOCALES_DIR: dir, GITHUB_ACTIONS: '', ...(limit ? { QNA_LIMIT: String(limit) } : {}) },
    encoding: 'utf8',
  })
  const loc = Object.fromEntries(['en', 'ja', 'zh'].map(l => [l, JSON.parse(readFileSync(join(dir, `${l}.json`), 'utf8'))]))
  return { log, items: JSON.parse(readFileSync(out, 'utf8')), loc }
}

describe('노션 Q&A 동기화', () => {
  it('영·일·중이 다 있는 것만, 우선순위·No 순으로, 개수 제한', () => {
    const pages = [
      page('a', '셋째', { priority: '2', no: 1 }),
      page('b', '번역 없음', { priority: '1', no: 1 }),
      page('c', '첫째', { priority: '1', no: 2 }),
      page('d', '둘째', { priority: '1', no: 3 }),
      page('e', '일본어 빠짐', { priority: '1', no: 0 }),
    ]
    const bodies = { ...body('a', '답a'), ...body('b', '답b', []), ...body('c', '답c'), ...body('d', '답d'), ...body('e', '답e', ['en', 'zh']) }
    const { items, loc } = run(pages, bodies, { limit: 2 })
    assert.deepEqual(items, [{ q: '첫째', a: '답c' }, { q: '둘째', a: '답d' }])
    assert.equal(loc.en['첫째'], 'en question c')
    assert.equal(loc.ja['답c'], 'ja answer c')
    assert.equal(loc.zh['둘째'], 'zh question d')
    assert.equal(loc.en['기존 키'], 'x')
  })
  it('Slug 열을 답변으로 쓰지 않는다', () => {
    const { items } = run([page('a', '질문')], body('a', '본문 답'))
    assert.deepEqual(items, [{ q: '질문', a: '본문 답' }])
  })
  it('번역이 다 있는 항목이 없으면 기존 파일을 둔다', () => {
    const { items, log } = run([page('a', '질문')], body('a', '답', ['en']))
    assert.deepEqual(items, [{ q: '기존', a: '그대로' }])
    assert.match(log, /0개/)
  })
  it('노션 호출이 실패하면 기존 파일을 둔다', () => {
    const { items, log } = run([], {}, { status: 401 })
    assert.deepEqual(items, [{ q: '기존', a: '그대로' }])
    assert.match(log, /동기화 실패/)
  })
})
