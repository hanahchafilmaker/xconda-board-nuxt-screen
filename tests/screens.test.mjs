// 화면 레지스트리 정합 테스트 — 46화면 × 기기 3종 = 138.
// viewer-screens.ts는 .vue를 import하므로 직접 실행하지 않고 텍스트로 검증한다.
//
// 레지스트리 구조: 기준 목록 screenDefs 하나에서 기기별 목록을 파생한다.
//   pcScreens/taScreens: title 그대로, moScreens: moTitle ?? title
// 따라서 이 테스트도 screenDefs를 파싱해 기기별 제목을 같은 규칙으로
// 파생한 뒤 검증하고, 파생 코드 자체가 그 규칙인지도 함께 확인한다.
// (파생 규칙이 바뀌면 여기서 실패해야 한다 — 옛 기기별 목록 구조를
//  파싱하던 시절과 같은 검증 강도를 유지하기 위함.)
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, test } from 'node:test'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const DEVICES = ['pc', 'ta', 'mo']
const COUNT = 46
const pad = (n) => String(n).padStart(2, '0')

const files = readdirSync(join(root, 'app/components/viewer-1208')).filter((f) =>
  f.endsWith('.vue'),
)
const registry = readFileSync(join(root, 'app/data/viewer-screens.ts'), 'utf8')

// screenDefs 기준 목록 파싱: { n, title, moTitle?, pc, ta, mo } 행 단위.
function screenDefs() {
  const block = registry.match(/const screenDefs: ScreenDef\[\] = \[([\s\S]*?)\n\]/)?.[1]
  assert.ok(block, 'screenDefs 기준 목록')
  const defs = [
    ...block.matchAll(
      /\{\s*n:\s*(\d+),\s*title:\s*"([^"]*)"(?:,\s*moTitle:\s*"([^"]*)")?,\s*pc:\s*(\w+),\s*ta:\s*(\w+),\s*mo:\s*(\w+)\s*\}/g,
    ),
  ].map((m) => ({
    n: Number(m[1]),
    title: m[2],
    moTitle: m[3],
    pc: m[4],
    ta: m[5],
    mo: m[6],
  }))
  // 파싱이 행을 놓치면(형식 변경 등) 조용히 통과하지 않고 여기서 실패한다.
  const rows = block.split('\n').filter((line) => line.trim().startsWith('{ n:')).length
  assert.equal(defs.length, rows, 'screenDefs 행 수와 파싱된 항목 수')
  return defs
}

// 레지스트리의 파생 규칙 그대로 기기별 목록을 만든다.
function entriesOf(device) {
  return screenDefs().map((d) => ({
    n: d.n,
    title: device === 'mo' ? (d.moTitle ?? d.title) : d.title,
  }))
}

describe('화면 파일', () => {
  test('138개 = pc/ta/mo 각 01~46', () => {
    assert.equal(files.length, COUNT * DEVICES.length)
    for (const device of DEVICES) {
      for (let n = 1; n <= COUNT; n++) {
        assert.ok(files.includes(`${device}-${pad(n)}.vue`), `${device}-${pad(n)}.vue`)
      }
    }
  })
})

describe('레지스트리', () => {
  test('138개 화면을 중복 없이 import한다', () => {
    const imports = [
      ...registry.matchAll(/from '~\/components\/viewer-1208\/((?:pc|ta|mo)-\d{2})\.vue'/g),
    ].map((m) => m[1])
    assert.equal(imports.length, COUNT * DEVICES.length)
    assert.equal(new Set(imports).size, imports.length)
    for (const device of DEVICES) {
      for (let n = 1; n <= COUNT; n++) {
        assert.ok(imports.includes(`${device}-${pad(n)}`), `${device}-${pad(n)} import`)
      }
    }
  })

  test('기기별 목록은 screenDefs에서 제목 규칙대로 파생된다', () => {
    // 파생 코드가 바뀌면 entriesOf의 가정도 같이 깨져야 한다.
    assert.match(
      registry,
      /export const pcScreens[^=]*=\s*screenDefs\.map\(d => \(\{ n: d\.n, title: d\.title, comp: d\.pc \}\)\)/,
      'pcScreens 파생',
    )
    assert.match(
      registry,
      /export const taScreens[^=]*=\s*screenDefs\.map\(d => \(\{ n: d\.n, title: d\.title, comp: d\.ta \}\)\)/,
      'taScreens 파생',
    )
    assert.match(
      registry,
      /export const moScreens[^=]*=\s*screenDefs\.map\(d => \(\{ n: d\.n, title: d\.moTitle \?\? d\.title, comp: d\.mo \}\)\)/,
      'moScreens 파생',
    )
  })

  test('screenDefs가 1~46 순서에 기기 컴포넌트 3종이 번호와 맞는다', () => {
    const defs = screenDefs()
    assert.equal(defs.length, COUNT)
    defs.forEach((d, i) => {
      assert.equal(d.n, i + 1, `${i + 1}번째 항목`)
      assert.equal(d.pc, `Pc${pad(d.n)}`, `n=${d.n} pc 컴포넌트`)
      assert.equal(d.ta, `Ta${pad(d.n)}`, `n=${d.n} ta 컴포넌트`)
      assert.equal(d.mo, `Mo${pad(d.n)}`, `n=${d.n} mo 컴포넌트`)
    })
  })

  test('기기별 목록이 1~46 순서에 제목이 있다', () => {
    for (const device of DEVICES) {
      const entries = entriesOf(device)
      assert.equal(entries.length, COUNT, device)
      entries.forEach((entry, i) => {
        assert.equal(entry.n, i + 1, `${device} ${i + 1}번째`)
        assert.ok(entry.title.trim(), `${device} n=${entry.n} 제목`)
      })
    }
  })

  test('PC와 태블릿은 번호·제목이 같다 (정렬 기준)', () => {
    assert.deepEqual(
      entriesOf('ta').map((e) => e.title),
      entriesOf('pc').map((e) => e.title),
    )
  })

  test('모바일 01~40은 moTitle이 따로 있고 41~46은 없다', () => {
    // 모바일 01~40은 피그마 원본 순서라 같은 번호가 다른 화면이다.
    // moTitle이 빠지면 PC 제목으로 폴백해 엉뚱한 제목이 붙으므로 막는다.
    for (const d of screenDefs()) {
      if (d.n <= 40) assert.ok(d.moTitle?.trim(), `n=${d.n} moTitle`)
      else assert.equal(d.moTitle, undefined, `n=${d.n} moTitle 없어야 함`)
    }
  })

  test('41~46은 세 기기 제목이 같다', () => {
    const [pc, ta, mo] = DEVICES.map((d) => entriesOf(d).slice(40).map((e) => e.title))
    assert.deepEqual(ta, pc)
    assert.deepEqual(mo, pc)
  })
})
