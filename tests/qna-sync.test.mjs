// 노션 Q&A 동기화: 열 찾기·공개 필터·순서·실패 시 기존 파일 유지
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const dir = mkdtempSync(join(tmpdir(), 'qna-'))
const rt = t => [{ plain_text: t }]
const row = (q, a, order, pub, created) => ({
  archived: false, created_time: created,
  properties: {
    '질문': { type: 'title', title: rt(q) },
    '메모': { type: 'rich_text', rich_text: rt('내부 메모') },
    '답변': { type: 'rich_text', rich_text: rt(a) },
    '순서': { type: 'number', number: order },
    '공개': { type: 'checkbox', checkbox: pub },
  },
})
function run(response, status = 200, bodies = {}) {
  const mock = join(dir, 'mock.mjs')
  writeFileSync(mock, `const B = ${JSON.stringify(bodies)}
globalThis.fetch = async (url) => {
  const m = String(url).match(/blocks\\/([^/]+)\\/children/)
  const json = m ? { has_more: false, results: B[m[1]] || [] } : ${JSON.stringify(response)}
  return { ok: ${status === 200}, status: ${status}, json: async () => json, text: async () => 'err' }
}`)
  const out = join(dir, 'qna.json')
  writeFileSync(out, '[{"q":"기존","a":"그대로"}]\n')
  const log = execFileSync('node', ['--import', mock, 'scripts/sync-notion-qna.mjs'], {
    env: { ...process.env, NOTION_TOKEN: 'x', QNA_OUT: out, GITHUB_ACTIONS: '' }, encoding: 'utf8',
  })
  return { log, items: JSON.parse(readFileSync(out, 'utf8')) }
}

describe('노션 Q&A 동기화', () => {
  it('답변 열은 이름으로 찾고, 공개만, 순서대로', () => {
    const { items } = run({ has_more: false, results: [
      row('둘째', '답2', 2, true, '2026-01-02'),
      row('비공개', '답x', 0, false, '2026-01-01'),
      row('첫째', '답1', 1, true, '2026-01-03'),
    ] })
    assert.deepEqual(items, [{ q: '첫째', a: '답1' }, { q: '둘째', a: '답2' }])
  })
  it('노션 호출이 실패하면 기존 파일을 둔다', () => {
    const { items, log } = run({}, 401)
    assert.deepEqual(items, [{ q: '기존', a: '그대로' }])
    assert.match(log, /동기화 실패/)
  })
  it('공개된 항목이 0개면 덮어쓰지 않는다', () => {
    const { items } = run({ has_more: false, results: [row('비공개', '답', 1, false, '2026-01-01')] })
    assert.deepEqual(items, [{ q: '기존', a: '그대로' }])
  })
  it('답변 열이 없으면 Slug가 아니라 페이지 본문을 쓴다', () => {
    const page = (id, q, slug) => ({ id, archived: false, created_time: '2026-01-0' + id, properties: {
      '질문': { type: 'title', title: rt(q) },
      'Slug': { type: 'rich_text', rich_text: rt(slug) },
    } })
    const para = t => ({ type: 'paragraph', paragraph: { rich_text: rt(t) } })
    const { items } = run({ has_more: false, results: [page('1', '가입은?', 'signup'), page('2', '해지는?', 'cancel')] }, 200, {
      1: [para('이메일로 가입해요.'), { type: 'image', image: {} }, { type: 'bulleted_list_item', bulleted_list_item: { rich_text: rt('구글도 돼요') } }],
      2: [para('설정에서 해지해요.')],
    })
    assert.deepEqual(items, [{ q: '가입은?', a: '이메일로 가입해요.\n· 구글도 돼요' }, { q: '해지는?', a: '설정에서 해지해요.' }])
  })
})
