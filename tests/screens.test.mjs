// 화면 레지스트리 정합 테스트 — PC 47화면.
// viewer-screens.ts는 .vue를 import하므로 직접 실행하지 않고 텍스트로 검증한다.
//
// 태블릿·모바일 전용 화면은 삭제됐다 (Cha 2026-12-19): PC 화면을 반응형으로 쓴다.
// 레지스트리는 기준 목록 screenDefs({ n, title, pc }) 하나에서 pcScreens를 만들고,
// taScreens·moScreens는 pcScreens를 그대로 가리킨다. scripts/check.mjs(lint)와
// 같은 기준이며, 이 구조가 바뀌면 여기서 실패해야 한다.
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, test } from 'node:test'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const COUNT = 47
const pad = (n) => String(n).padStart(2, '0')

const files = readdirSync(join(root, 'app/components/viewer-1208')).filter((f) =>
  f.endsWith('.vue'),
)
const registry = readFileSync(join(root, 'app/data/viewer-screens.ts'), 'utf8')

// screenDefs 기준 목록 파싱: { n, title, pc } 행 단위.
function screenDefs() {
  const block = registry.match(/const screenDefs: ScreenDef\[\] = \[([\s\S]*?)\n\]/)?.[1]
  assert.ok(block, 'screenDefs 기준 목록')
  const defs = [...block.matchAll(/\{\s*n:\s*(\d+),\s*title:\s*"([^"]*)",\s*pc:\s*(\w+)\s*\}/g)].map(
    (m) => ({ n: Number(m[1]), title: m[2], pc: m[3] }),
  )
  // 파싱이 행을 놓치면(형식 변경 등) 조용히 통과하지 않고 여기서 실패한다.
  const rows = block.split('\n').filter((line) => line.trim().startsWith('{ n:')).length
  assert.equal(defs.length, rows, 'screenDefs 행 수와 파싱된 항목 수')
  return defs
}

describe('화면 파일', () => {
  test('47개 = pc-01~47, 그 밖의 화면 파일 없음', () => {
    assert.equal(files.length, COUNT)
    for (let n = 1; n <= COUNT; n++) {
      assert.ok(files.includes(`pc-${pad(n)}.vue`), `pc-${pad(n)}.vue`)
    }
  })
})

describe('레지스트리', () => {
  test('47개 화면을 중복 없이 import한다', () => {
    const imports = [
      ...registry.matchAll(/from '~\/components\/viewer-1208\/((?:pc|ta|mo)-\d{2})\.vue'/g),
    ].map((m) => m[1])
    assert.equal(imports.length, COUNT)
    assert.equal(new Set(imports).size, imports.length)
    for (let n = 1; n <= COUNT; n++) {
      assert.ok(imports.includes(`pc-${pad(n)}`), `pc-${pad(n)} import`)
    }
  })

  test('pcScreens는 screenDefs에서 파생되고 태블릿·모바일은 PC를 그대로 쓴다', () => {
    assert.match(
      registry,
      /export const pcScreens[^=]*=\s*screenDefs\.map\(d => \(\{ n: d\.n, title: d\.title, comp: d\.pc \}\)\)/,
      'pcScreens 파생',
    )
    assert.match(registry, /export const taScreens[^=]*=\s*pcScreens\b/, 'taScreens = pcScreens')
    assert.match(registry, /export const moScreens[^=]*=\s*pcScreens\b/, 'moScreens = pcScreens')
  })

  test('screenDefs가 1~47 순서에 제목과 PC 컴포넌트가 맞다', () => {
    const defs = screenDefs()
    assert.equal(defs.length, COUNT)
    defs.forEach((d, i) => {
      assert.equal(d.n, i + 1, `${i + 1}번째 항목`)
      assert.ok(d.title.trim(), `n=${d.n} 제목`)
      assert.equal(d.pc, `Pc${pad(d.n)}`, `n=${d.n} pc 컴포넌트`)
    })
  })
})

test('영상 생성 모드 버튼은 자기 모드를 선택한다', () => {
  const src = readFileSync(new URL('../app/components/VideoGenScreen.vue', import.meta.url), 'utf8')
  const buttons = [...src.matchAll(/:aria-checked="mode === '(\w+)'"[^>]*data-mode="(\w+)"/g)]
  assert.equal(buttons.length, 8)
  for (const [, shown, selected] of buttons) assert.equal(selected, shown)
})
