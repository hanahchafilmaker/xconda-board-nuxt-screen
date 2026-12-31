// 캐릭터 시트 서버 설정·모델 입력 조립.
// 과금은 모델별 정책 단가(별표5)를 shared/character-sheet.ts 표로 서버에서 재계산한다.
// 실제 생성 호출은 Replicate로 확인된 google/nano-banana-pro만 지원한다.
// 모델 스키마 근거 (Replicate 공식 모델 페이지, 2026-12-31 확인):
// - google/nano-banana-pro: prompt, resolution(기본 "2K"), image_input(array, 최대 14장),
//   aspect_ratio, output_format
//   https://replicate.com/google/nano-banana-pro/api/schema
import {
  buildCharacterSheetPrompt,
  characterSheetImages,
  characterSheetPrice,
  isCharacterSheetGeneratable,
  type CharacterSheetInputs,
} from '#shared/character-sheet'

export interface CharacterSheetQuote {
  model: string
  resolution: string
  quality: string | null
  refCount: number
  /** 정책 별표5 단가. 단가 없는 조합이면 null (단가 확인 중) */
  creditCost: number | null
  /** 실제 생성 호출이 연결된 모델인지 */
  generatable: boolean
  tokenConfigured: boolean
  /** 지금 승인하면 실제로 만들 수 있는지 */
  configured: boolean
}

export function characterSheetToken(): string {
  return String(useRuntimeConfig().replicateApiToken ?? '').trim()
}

/** 서버 견적 — 클라이언트가 보낸 금액은 쓰지 않고 정책 단가표로 다시 계산한다. */
export function characterSheetQuote(
  model: string,
  resolution: string,
  refCount: number,
  quality?: string,
): CharacterSheetQuote {
  const creditCost = characterSheetPrice(model, resolution, refCount, quality)
  const generatable = isCharacterSheetGeneratable(model)
  const tokenConfigured = Boolean(characterSheetToken())
  return {
    model,
    resolution,
    quality: quality || null,
    refCount,
    creditCost,
    generatable,
    tokenConfigured,
    configured: creditCost !== null && generatable && tokenConfigured,
  }
}

/** Replicate prediction input. 현재 연결된 모델은 nano-banana-pro뿐이다. */
export function buildReplicateInput(
  inputs: CharacterSheetInputs,
  resolution: string,
): Record<string, unknown> {
  const images = characterSheetImages(inputs)
  return {
    prompt: buildCharacterSheetPrompt(inputs),
    resolution,
    // 인물 사진·참고 이미지가 하나도 없으면(외형 설명만) image_input을 보내지 않는다
    ...(images.length ? { image_input: images } : {}),
    aspect_ratio: '16:9',
    output_format: 'png',
  }
}

export const CHARACTER_SHEET_REPLICATE_MODEL = 'google/nano-banana-pro'
