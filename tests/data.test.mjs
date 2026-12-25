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
import { USD_BASE_PACK, usdApprox } from '../app/data/usd.ts'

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

// 요금 정본(app/data/pricing.ts)의 문구는 화면에서 한국어 키로 번역된다.
// 정본 문구를 고치면 en/ja/zh 사전도 같이 고쳐야 하므로, 빠지면 여기서 실패한다.
describe('요금 정본 번역', async () => {
  const { PRICING_FAQ, PRICE_FROM_LABEL } = await import('../app/data/pricing.ts')
  const here = dirname(fileURLToPath(import.meta.url))
  for (const lang of ['en', 'ja', 'zh']) {
    const dict = JSON.parse(readFileSync(join(here, `../app/locales/${lang}.json`), 'utf8'))
    test(`${lang}: FAQ 질문·답 번역이 모두 있다`, () => {
      for (const { q, a } of PRICING_FAQ) {
        assert.ok(dict[q], `${lang} 번역 없음: ${q}`)
        assert.ok(dict[a], `${lang} 번역 없음: ${a}`)
      }
    })
    test(`${lang}: 시작 가격 표기 패턴이 있다`, () => {
      assert.match(PRICE_FROM_LABEL, /^₩[0-9,]+ \/ 월부터$/)
      assert.ok(dict['₩{n} / 월부터'], `${lang} 번역 없음: ₩{n} / 월부터`)
    })
  }
})

describe('usd', () => {
  test('크레딧의 달러 어림값은 해외 판매가(Starter V1 $6.90 = 2,020크레딧)를 따른다', () => {
    assert.equal(usdApprox(205), 'approx. $0.70 before tax')
    assert.equal(usdApprox(1130), 'approx. $3.86 before tax')
    const qna = readFileSync(join(root, 'app/data/qna.json'), 'utf8')
    assert.match(qna, new RegExp(`\\$${USD_BASE_PACK.price.toFixed(2).replace('.', '\\.')}`))
  })
})
