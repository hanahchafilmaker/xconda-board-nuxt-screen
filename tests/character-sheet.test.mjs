// 캐릭터 시트 공유 로직 검증 — 고정 프롬프트, 우선순위 규칙, 입력 검증.
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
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

  test('선택 입력이 없으면 원문 그대로다', () => {
    assert.equal(buildCharacterSheetPrompt({}), CHARACTER_SHEET_FIXED_PROMPT)
    assert.equal(buildCharacterSheetPrompt({ outfitText: '  ', accessoryText: '' }), CHARACTER_SHEET_FIXED_PROMPT)
  })

  test('의상 입력 시에만 우선순위 규칙이 붙고 인물 정체성은 레퍼런스가 기준이다', () => {
    const prompt = buildCharacterSheetPrompt({ outfitText: '검은 정장' })
    assert.ok(prompt.startsWith(CHARACTER_SHEET_FIXED_PROMPT))
    assert.match(prompt, /INPUT PRIORITY/)
    assert.match(prompt, /OUTFIT OVERRIDE/)
    assert.match(prompt, /검은 정장/)
    assert.doesNotMatch(prompt, /WORN ACCESSORY OVERRIDE/)
  })

  test('착용 액세서리는 착용만 허용하고 손에 드는 소품을 금지한다', () => {
    const prompt = buildCharacterSheetPrompt({ accessoryText: '안경' })
    assert.match(prompt, /WORN ACCESSORY OVERRIDE/)
    assert.match(prompt, /No hand-held props/)
  })

  test('참고 이미지 번호가 전송 순서(인물→의상→액세서리)와 맞는다', () => {
    const inputs = {
      name: '유나', referenceImage: img,
      outfitText: '', outfitImage: img,
      accessoryText: '', accessoryImage: img,
    }
    assert.equal(characterSheetImages(inputs).length, 3)
    const prompt = buildCharacterSheetPrompt(inputs)
    assert.match(prompt, /outfit reference is uploaded image 2/)
    assert.match(prompt, /accessory reference is uploaded image 3/)
    // 의상 이미지 없이 액세서리 이미지만 있으면 액세서리가 2번이다
    const prompt2 = buildCharacterSheetPrompt({ accessoryImage: img })
    assert.match(prompt2, /accessory reference is uploaded image 2/)
  })
})

describe('character-sheet validation', () => {
  test('이름과 인물 레퍼런스는 필수다', () => {
    const errors = validateCharacterSheetInputs({ name: ' ', referenceImage: '' })
    assert.deepEqual(errors.map(e => e.code), ['NAME_REQUIRED', 'REFERENCE_REQUIRED'])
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
