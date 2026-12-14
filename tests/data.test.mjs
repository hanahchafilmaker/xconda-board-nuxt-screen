// 데이터 파일 검증 — 지갑 표기, 가이드 콘텐츠, 로케일, 블렌더 브리지.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  BRIDGE_FORMAT,
  buildPrototypeScene,
  toBlender,
  toBlocking,
  validateBridgeScene,
} from '../app/data/blender-bridge.ts'
import { GUIDE_TOOLS, guideToolBySlug } from '../app/data/guide-content.ts'
import {
  CREDIT_BALANCE,
  CREDIT_BALANCE_LABEL,
  PERSONAL_CREDIT_LABEL,
} from '../app/data/wallet.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

describe('wallet', () => {
  test('잔액 표기 형식이 전 기기 공통이다', () => {
    assert.equal(CREDIT_BALANCE_LABEL, `✦ ${CREDIT_BALANCE.toLocaleString('ko-KR')}`)
    assert.equal(PERSONAL_CREDIT_LABEL, `개인 ${CREDIT_BALANCE_LABEL}`)
  })
})

describe('guide-content', () => {
  test('slug가 중복 없고 조회가 된다', () => {
    assert.ok(GUIDE_TOOLS.length > 0)
    assert.equal(new Set(GUIDE_TOOLS.map((g) => g.slug)).size, GUIDE_TOOLS.length)
    for (const tool of GUIDE_TOOLS) {
      assert.equal(guideToolBySlug(tool.slug), tool)
      assert.ok(tool.heading.trim(), tool.slug)
    }
  })

  test('기기별 링크가 실제 화면 번호(1~46)를 가리킨다', () => {
    const patterns = { pc: /^#screen-(\d{2})$/, ta: /^#screen-ta-(\d{2})$/, mo: /^#mo-(\d{2})$/ }
    for (const tool of GUIDE_TOOLS) {
      for (const [device, pattern] of Object.entries(patterns)) {
        const m = tool.href[device].match(pattern)
        assert.ok(m, `${tool.slug} ${device} href=${tool.href[device]}`)
        const n = Number(m[1])
        assert.ok(n >= 1 && n <= 46, `${tool.slug} ${device} n=${n}`)
      }
    }
  })
})

describe('locales', () => {
  const load = (lang) =>
    JSON.parse(readFileSync(join(root, `app/locales/${lang}.json`), 'utf8'))

  test('en/ja/zh 키 집합이 같다', () => {
    const [en, ja, zh] = ['en', 'ja', 'zh'].map((l) => new Set(Object.keys(load(l))))
    assert.ok(en.size > 0)
    assert.deepEqual(ja, en)
    assert.deepEqual(zh, en)
  })

  test('모든 값이 문자열이다', () => {
    for (const lang of ['en', 'ja', 'zh']) {
      for (const [key, value] of Object.entries(load(lang))) {
        assert.equal(typeof value, 'string', `${lang} ${key}`)
      }
    }
  })
})

describe('blender-bridge', () => {
  test('프로토타입 씬이 자기 검증을 통과한다', () => {
    const scene = buildPrototypeScene()
    assert.equal(scene.format, BRIDGE_FORMAT)
    const result = validateBridgeScene(scene)
    assert.equal(result.ok, true, result.errors.join(', '))
  })

  test('잘못된 입력은 거부한다', () => {
    assert.equal(validateBridgeScene(null).ok, false)
    assert.equal(validateBridgeScene({}).ok, false)
    assert.equal(validateBridgeScene('scene').ok, false)
  })

  test('좌표 변환이 왕복한다 (y 부호 반전)', () => {
    assert.deepEqual(toBlender([1, 2, 3]), [1, -2, 3])
    assert.deepEqual(toBlocking(toBlender([1, 2, 3])), [1, 2, 3])
  })
})
