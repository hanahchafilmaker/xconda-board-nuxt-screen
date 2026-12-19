// 화면 레지스트리 정합 테스트 — 46화면 × 기기 3종 = 138.
// viewer-screens.ts는 .vue를 import하므로 직접 실행하지 않고 텍스트로 검증한다.
//
// 레지스트리 구조: 기준 목록 screenDefs 하나에서 기기별 목록을 파생한다.
//   화면 번호·제목은 기기 공통 정본 (2026-12-19 통일). 모바일 파일 번호만
//   피그마 원본 순서라 정본 번호와 다를 수 있다 (예: 정본 20 요금제 = Mo12).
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
      /\{\s*n:\s*(\d+),\s*title:\s*"([^"]*)",\s*pc:\s*(\w+),\s*ta:\s*(\w+),\s*mo:\s*(\w+)\s*\}/g,
    ),
  ].map((m) => ({
    n: Number(m[1]),
    title: m[2],
    pc: m[3],
    ta: m[4],
    mo: m[5],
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
    title: d.title,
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
      /export const moScreens[^=]*=\s*screenDefs\.map\(d => \(\{ n: d\.n, title: d\.title, comp: d\.mo \}\)\)/,
      'moScreens 파생',
    )
  })

  test('screenDefs가 1~46 순서에 기기 컴포넌트 3종이 정본 대응과 맞는다', () => {
    // 정본 화면 번호 -> 모바일 파일 번호 (피그마 원본 순서 파일명 유지).
    // 같은 s 번호는 기기와 무관하게 같은 화면이어야 한다 (2026-12-19 통일).
    const MO_FILE = {1:1,2:22,3:23,4:2,5:14,6:3,7:24,8:25,9:4,10:5,11:26,12:27,13:6,14:7,15:28,16:9,17:10,18:11,19:13,20:12,21:29,22:30,23:31,24:20,25:16,26:15,27:17,28:19,29:21,30:18,31:32,32:33,33:34,34:35,35:36,36:37,37:38,38:39,39:8,40:40,41:41,42:42,43:43,44:44,45:45,46:46}
    const defs = screenDefs()
    assert.equal(defs.length, COUNT)
    defs.forEach((d, i) => {
      assert.equal(d.n, i + 1, `${i + 1}번째 항목`)
      assert.equal(d.pc, `Pc${pad(d.n)}`, `n=${d.n} pc 컴포넌트`)
      assert.equal(d.ta, `Ta${pad(d.n)}`, `n=${d.n} ta 컴포넌트`)
      assert.equal(d.mo, `Mo${pad(MO_FILE[d.n])}`, `n=${d.n} mo 컴포넌트`)
    })
    assert.equal(new Set(Object.values(MO_FILE)).size, COUNT, '모바일 파일 1:1 대응')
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

  test('세 기기 번호·제목이 전부 같다 (정본 통일)', () => {
    const [pc, ta, mo] = DEVICES.map((d) => entriesOf(d).map((e) => e.title))
    assert.deepEqual(ta, pc)
    assert.deepEqual(mo, pc)
  })

})
