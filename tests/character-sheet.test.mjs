// 캐릭터 시트 공유 로직 검증 — 고정 프롬프트, 우선순위 규칙, 입력 검증.
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { readFileSync } from 'node:fs'
import {
  CHARACTER_SHEET_FIXED_PROMPT,
  buildCharacterSheetPrompt,
  characterSheetImages,
  checkSheetFile,
  validateCharacterSheetInputs,
} from '../shared/character-sheet.ts'

const img = 'data:image/png;base64,iVBORw0KGgo='

describe('character-sheet prompt', () => {
  test('고정 프롬프트가 3패널·#808080·머리 생략 규칙을 담는다', () => {
    assert.match(CHARACTER_SHEET_FIXED_PROMPT, /three vertical panel areas of equal height and equal width/)
    assert.match(CHARACTER_SHEET_FIXED_PROMPT, /#808080/)
    assert.match(CHARACTER_SHEET_FIXED_PROMPT, /PANEL 1 — FULL-BODY FRONT VIEW \(HEAD OMITTED\)/)
    assert.match(CHARACTER_SHEET_FIXED_PROMPT, /PANEL 2 — FULL-BODY REAR VIEW/)
    assert.match(CHARACTER_SHEET_FIXED_PROMPT, /PANEL 3 — FACE \/ UPPER-BODY CLOSE-UP/)
    assert.match(CHARACTER_SHEET_FIXED_PROMPT, /No text, labels, typography, logos/)
  })

  test('사진이 있고 선택 입력이 없으면 원문 그대로다', () => {
    assert.equal(buildCharacterSheetPrompt({ referenceImage: img }), CHARACTER_SHEET_FIXED_PROMPT)
    assert.equal(buildCharacterSheetPrompt({ referenceImage: img, outfitText: '  ', outfitImages: [] }), CHARACTER_SHEET_FIXED_PROMPT)
  })

  test('의상 입력 시에만 우선순위 규칙이 붙고 인물 정체성은 레퍼런스가 기준이다', () => {
    const prompt = buildCharacterSheetPrompt({ referenceImage: img, outfitText: '검은 정장' })
    assert.ok(prompt.startsWith(CHARACTER_SHEET_FIXED_PROMPT))
    assert.match(prompt, /INPUT PRIORITY/)
    assert.match(prompt, /OUTFIT OVERRIDE/)
    assert.match(prompt, /검은 정장/)
    assert.match(prompt, /including any worn accessories/)
  })

  test('의상에 액세서리를 합쳤다: 착용만 허용하고 손에 드는 소품을 금지한다', () => {
    const prompt = buildCharacterSheetPrompt({ referenceImage: img, outfitText: '검은 정장, 안경' })
    assert.match(prompt, /OUTFIT OVERRIDE/)
    assert.match(prompt, /안경/)
    assert.match(prompt, /Worn accessories only/)
    assert.match(prompt, /No hand-held props/)
  })

  test('의상 사진 여러 장: 번호가 전송 순서(인물→의상 사진들)와 맞는다', () => {
    const inputs = {
      name: '유나', referenceImage: img,
      outfitText: '', outfitImages: [img, img, img],
    }
    assert.equal(characterSheetImages(inputs).length, 4)
    const prompt = buildCharacterSheetPrompt(inputs)
    assert.match(prompt, /outfit references are uploaded images 2, 3, 4, in that order/)
    // 의상 사진 1장이면 단수 표기다
    const prompt2 = buildCharacterSheetPrompt({ referenceImage: img, outfitImages: [img] })
    assert.match(prompt2, /outfit reference is uploaded image 2\./)
  })

  test('의상 사진은 최대 6장, 초과하면 막는다', () => {
    const ok = validateCharacterSheetInputs({ name: '유나', referenceImage: img, outfitImages: Array(6).fill(img) })
    assert.deepEqual(ok, [])
    const tooMany = validateCharacterSheetInputs({ name: '유나', referenceImage: img, outfitImages: Array(7).fill(img) })
    assert.deepEqual(tooMany.map(e => e.code), ['OUTFIT_IMAGES_TOO_MANY'])
    assert.match(tooMany[0].message, /최대 6장/)
  })
})

describe('character-sheet validation', () => {
  test('사진과 프롬프트 중 하나는 필수, 둘 다 넣어도 된다', () => {
    // 둘 다 없음: 차단
    const none = validateCharacterSheetInputs({ name: '유나' })
    assert.deepEqual(none.map(e => e.code), ['REFERENCE_OR_PROMPT_REQUIRED'])
    assert.match(none[0].message, /인물 사진이나 프롬프트 중 하나/)
    // 사진만: 통과
    assert.deepEqual(validateCharacterSheetInputs({ name: '유나', referenceImage: img }), [])
    // 프롬프트만: 통과
    assert.deepEqual(validateCharacterSheetInputs({ name: '유나', extraPrompt: '30대 여성, 긴 검은 머리' }), [])
    // 둘 다: 통과
    assert.deepEqual(validateCharacterSheetInputs({ name: '유나', referenceImage: img, extraPrompt: '미소' }), [])
    // 이름은 항상 필수
    assert.deepEqual(
      validateCharacterSheetInputs({ name: ' ', extraPrompt: '30대 여성' }).map(e => e.code),
      ['NAME_REQUIRED'],
    )
  })

  test('정상 입력은 통과한다', () => {
    assert.deepEqual(validateCharacterSheetInputs({ name: '유나', referenceImage: img }), [])
  })

  test('허용하지 않는 이미지 형식과 긴 설명을 막는다', () => {
    const errors = validateCharacterSheetInputs({
      name: '유나',
      referenceImage: 'data:image/gif;base64,R0lGODlh',
      outfitText: '가'.repeat(301),
    })
    assert.deepEqual(errors.map(e => e.code), ['IMAGE_TYPE', 'TEXT_TOO_LONG'])
  })

  test('파일 검사는 형식·크기·빈 파일을 막는다', () => {
    assert.equal(checkSheetFile({ type: 'image/png', size: 1024 }), null)
    assert.match(checkSheetFile({ type: 'image/gif', size: 1024 }), /JPG·PNG·WebP/)
    assert.match(checkSheetFile({ type: 'image/png', size: 11 * 1024 * 1024 }), /10MB/)
    assert.match(checkSheetFile({ type: 'image/png', size: 0 }), /빈 파일/)
  })
})

import {
  CHARACTER_SHEET_DEFAULT_CREDIT,
  CHARACTER_SHEET_DEFAULT_MODEL,
  CHARACTER_SHEET_DEFAULT_RESOLUTION,
  characterSheetPrice,
  isCharacterSheetGeneratable,
} from '../shared/character-sheet.ts'
import { IMAGE_MODELS, imagePrice } from '../app/data/models.ts'

describe('character-sheet model pricing (정책 별표5)', () => {
  test('기본값 Nano Banana Pro 2K = 59cr 확정', () => {
    assert.equal(CHARACTER_SHEET_DEFAULT_MODEL, 'nano-banana-pro')
    assert.equal(CHARACTER_SHEET_DEFAULT_RESOLUTION, '2K')
    assert.equal(CHARACTER_SHEET_DEFAULT_CREDIT, 59)
    assert.equal(characterSheetPrice('nano-banana-pro', '2K', 1), 59)
    assert.equal(characterSheetPrice('nano-banana-pro', '1K', 1), 59)
    assert.equal(characterSheetPrice('nano-banana-pro', '4K', 1), 118)
  })

  test('참조 수 가산: Seedream 5.5는 장당 +3, 5.0 Pro는 2장째부터 +1', () => {
    assert.equal(characterSheetPrice('seedream-5.5', '2K', 1), 14 + 3)
    assert.equal(characterSheetPrice('seedream-5.5', '2K', 3), 14 + 9)
    assert.equal(characterSheetPrice('seedream-5.0-pro', '2K', 1), 35)
    assert.equal(characterSheetPrice('seedream-5.0-pro', '2K', 3), 35 + 2)
  })

  test('GPT Image 2.5는 품질별 단가, 품질 없으면 null', () => {
    assert.equal(characterSheetPrice('gpt-image-2.5', '2K', 1, 'Low'), 5)
    assert.equal(characterSheetPrice('gpt-image-2.5', '2K', 1, 'Medium'), 18)
    assert.equal(characterSheetPrice('gpt-image-2.5', '2K', 1, 'High'), 50)
    assert.equal(characterSheetPrice('gpt-image-2.5', '2K', 1, 'XHigh'), 98)
    assert.equal(characterSheetPrice('gpt-image-2.5', '2K', 1, 'Max'), 197)
    assert.equal(characterSheetPrice('gpt-image-2.5', '2K', 1), null)
  })

  test('개명 모델은 정책 단가로 보완한다 (Kling Image 4.0 · Grok Imagine Image 2.0)', () => {
    assert.equal(characterSheetPrice('kling-image-o1', '2K', 1), 25)
    assert.equal(characterSheetPrice('kling-image-o1', '1K', 1), null) // 정책에 1K 없음
    assert.equal(characterSheetPrice('grok-imagine-pro', '1K', 1), 24)
    assert.equal(characterSheetPrice('grok-imagine-pro', '2K', 1), 31)
  })

  test('서버 단가표와 클라이언트 imagePrice가 일치한다 (1장 기준)', () => {
    // imagePrice가 null인 개명 모델 2종은 정책표 보완 대상이라 제외하고 위에서 따로 검증
    const renamed = new Set(['kling-image-o1', 'grok-imagine-pro'])
    for (const spec of IMAGE_MODELS.filter(m => m.refImage > 0 && !renamed.has(m.id))) {
      for (const resolution of spec.resolutions) {
        for (const refCount of [1, 3]) {
          const qualities = spec.qualityOptions ?? [undefined]
          for (const quality of qualities) {
            assert.equal(
              characterSheetPrice(spec.id, resolution, refCount, quality),
              imagePrice(spec, resolution, 1, { refImages: refCount, quality }),
              `${spec.id} ${resolution} ref=${refCount} quality=${quality}`,
            )
          }
        }
      }
    }
  })

  test('실제 생성 연결 모델은 nano-banana-pro뿐이다', () => {
    assert.equal(isCharacterSheetGeneratable('nano-banana-pro'), true)
    assert.equal(isCharacterSheetGeneratable('seedream-5.5'), false)
    assert.equal(isCharacterSheetGeneratable('gpt-image-2.5'), false)
  })
})

describe('character-sheet extra prompt', () => {
  test('추가 프롬프트가 없으면 고정 프롬프트 그대로다', () => {
    assert.equal(buildCharacterSheetPrompt({ referenceImage: img, extraPrompt: '  ' }), CHARACTER_SHEET_FIXED_PROMPT)
  })

  test('추가 프롬프트는 고정 프롬프트 뒤에 가드레일과 함께 붙는다', () => {
    const prompt = buildCharacterSheetPrompt({ referenceImage: img, extraPrompt: '표정은 부드럽게' })
    assert.ok(prompt.startsWith(CHARACTER_SHEET_FIXED_PROMPT))
    assert.match(prompt, /USER ADDITIONAL INSTRUCTIONS — 표정은 부드럽게/)
    assert.match(prompt, /TEMPLATE GUARDRAIL/)
    assert.match(prompt, /the fixed template wins/)
    assert.doesNotMatch(prompt, /INPUT PRIORITY/)
  })

  test('의상 규칙 뒤에 추가 프롬프트가 붙는다 (조립 순서)', () => {
    const prompt = buildCharacterSheetPrompt({ referenceImage: img, outfitText: '검은 정장', extraPrompt: '미소' })
    assert.ok(prompt.indexOf('OUTFIT OVERRIDE') < prompt.indexOf('USER ADDITIONAL INSTRUCTIONS'))
    assert.ok(prompt.indexOf('USER ADDITIONAL INSTRUCTIONS') < prompt.indexOf('TEMPLATE GUARDRAIL'))
  })

  test('프롬프트 1,000자 초과를 막는다', () => {
    const errors = validateCharacterSheetInputs({
      name: '유나', referenceImage: img, extraPrompt: '가'.repeat(1001),
    })
    assert.deepEqual(errors.map(e => e.field), ['extraPrompt'])
    assert.deepEqual(
      validateCharacterSheetInputs({ name: '유나', referenceImage: img, extraPrompt: '가'.repeat(1000) }),
      [],
    )
  })
})

import {
  CHARACTER_SHEET_GENERATABLE_MODELS,
  CHARACTER_SHEET_PROMPT_NO_REFERENCE,
} from '../shared/character-sheet.ts'

describe('character-sheet no-reference (사진 없음 분기)', () => {
  test('외형 설명 기반 프롬프트도 3패널 규격은 동일하다', () => {
    const prompt = buildCharacterSheetPrompt({ extraPrompt: '30대 여성, 긴 검은 머리, 둥근 얼굴' })
    assert.ok(prompt.startsWith(CHARACTER_SHEET_PROMPT_NO_REFERENCE))
    assert.match(prompt, /APPEARANCE DESCRIPTION — 30대 여성, 긴 검은 머리, 둥근 얼굴/)
    assert.match(prompt, /three vertical panel areas of equal height and equal width/)
    assert.match(prompt, /#808080/)
    assert.match(prompt, /PANEL 1 — FULL-BODY FRONT VIEW \(HEAD OMITTED\)/)
    assert.match(prompt, /PANEL 3 — FACE \/ UPPER-BODY CLOSE-UP/)
    assert.match(prompt, /TEMPLATE GUARDRAIL/)
    assert.doesNotMatch(prompt, /uploaded reference image/)
    assert.doesNotMatch(prompt, /USER ADDITIONAL INSTRUCTIONS/)
  })

  test('사진 없이 의상 이미지만 있으면 의상이 1번 이미지다', () => {
    const inputs = { name: '유나', extraPrompt: '30대 여성', outfitImages: [img, img] }
    assert.equal(characterSheetImages(inputs).length, 2)
    const prompt = buildCharacterSheetPrompt(inputs)
    assert.match(prompt, /outfit references are uploaded images 1, 2, in that order/)
    assert.match(prompt, /never the person/)
  })

  test('참조 수 0이어도 Nano Banana Pro 단가는 해상도 단가 그대로다', () => {
    assert.equal(characterSheetPrice('nano-banana-pro', '1K', 0), 59)
    assert.equal(characterSheetPrice('nano-banana-pro', '2K', 0), 59)
    assert.equal(characterSheetPrice('nano-banana-pro', '4K', 0), 118)
    assert.deepEqual(characterSheetImages({ name: '유나', extraPrompt: '30대 여성' }), [])
  })

  test('우선 여는 모델은 Nano Banana Pro 하나뿐이다 (단가표는 유지)', () => {
    assert.deepEqual([...CHARACTER_SHEET_GENERATABLE_MODELS], ['nano-banana-pro'])
    // 다른 모델 단가표 코드는 지우지 않았다 (나중에 다시 열 수 있게)
    assert.equal(characterSheetPrice('seedream-5.5', '2K', 1), 17)
  })
})

describe('character-sheet 사진+프롬프트 같이 둠 (탭 없음)', () => {
  test('둘 다 있으면 사진이 정본이고 프롬프트는 추가 지시로 붙는다', () => {
    const inputs = { name: '유나', referenceImage: img, extraPrompt: '표정은 부드럽게', outfitImages: [img] }
    const prompt = buildCharacterSheetPrompt(inputs)
    assert.ok(prompt.startsWith(CHARACTER_SHEET_FIXED_PROMPT))
    assert.match(prompt, /USER ADDITIONAL INSTRUCTIONS — 표정은 부드럽게/)
    assert.doesNotMatch(prompt, /APPEARANCE DESCRIPTION/)
    // 사진이 1번, 의상이 2번 이미지다
    assert.match(prompt, /outfit reference is uploaded image 2/)
    assert.equal(characterSheetImages(inputs).length, 2)
  })

  test('사진만 있으면 고정 프롬프트 원문 그대로다', () => {
    assert.equal(buildCharacterSheetPrompt({ referenceImage: img }), CHARACTER_SHEET_FIXED_PROMPT)
  })

  test('프롬프트만 있으면 외형 설명 분기로 만든다', () => {
    const prompt = buildCharacterSheetPrompt({ extraPrompt: '30대 여성' })
    assert.ok(prompt.startsWith(CHARACTER_SHEET_PROMPT_NO_REFERENCE))
    assert.match(prompt, /APPEARANCE DESCRIPTION — 30대 여성/)
  })
})

describe('character-sheet 저장 버튼 2개', () => {
  const screen = readFileSync(new URL('../app/components/tools/CharacterSheetScreen.vue', import.meta.url), 'utf8')

  test('로컬 저장·라이브러리 저장 버튼이 카드와 중앙 결과에 있다', () => {
    assert.equal((screen.match(/data-local-save/g) ?? []).length, 2)
    assert.equal((screen.match(/data-library-save/g) ?? []).length, 2)
    assert.match(screen, /로컬 저장/)
    assert.match(screen, /라이브러리 저장/)
    assert.doesNotMatch(screen, />다운로드<\/XButton>/)
  })

test('카드 액션은 로컬 저장·라이브러리 저장·삭제만 남는다', () => {
    assert.doesNotMatch(screen, /플렉스보드에 쓰기|영상 생성으로 보내기|다시 만들기|이름 수정/)
    assert.match(screen, />삭제<\/XButton>/)
  })

  test('라이브러리 저장은 운영 연동 전 안내만 하고 가짜 성공을 표시하지 않는다', () => {
    assert.match(screen, /운영 연동 후 계정 라이브러리에 저장돼요/)
    assert.doesNotMatch(screen, /라이브러리에 저장됐어요|라이브러리 저장 완료/)
  })
})
