// 캐릭터 시트 서버 설정·모델 입력 조립.
// 모델 스키마 근거 (Replicate 공식 모델 페이지, 2026-12-31 확인):
// - google/nano-banana-pro: prompt, image_input(array, 최대 14장), aspect_ratio, output_format
//   https://replicate.com/google/nano-banana-pro/api/schema
// - black-forest-labs/flux-kontext-pro: prompt, input_image(1장), aspect_ratio, output_format
//   https://replicate.com/black-forest-labs/flux-kontext-pro/api/schema
// 확인하지 못한 모델은 입력 스키마를 지어내지 않고 설정 오류로 막는다.
import { buildCharacterSheetPrompt, characterSheetImages, type CharacterSheetInputs } from '#shared/character-sheet'

export interface CharacterSheetServerConfig {
  token: string
  model: string
  /** 크레딧 단가. 미설정이면 null — 견적 없는 유료 생성은 열지 않는다 */
  creditCost: number | null
}

export function characterSheetConfig(): CharacterSheetServerConfig {
  const config = useRuntimeConfig()
  const rawCost = String(config.characterSheetCreditCost ?? '').trim()
  const parsed = rawCost === '' ? NaN : Number(rawCost)
  return {
    token: String(config.replicateApiToken ?? '').trim(),
    model: String(config.characterSheetModel ?? '').trim() || 'google/nano-banana-pro',
    creditCost: Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : null,
  }
}

export function isSupportedSheetModel(model: string): boolean {
  return model === 'google/nano-banana-pro'
    || model.startsWith('google/nano-banana')
    || model === 'black-forest-labs/flux-kontext-pro'
    || model === 'black-forest-labs/flux-kontext-max'
}

/** Replicate prediction input. 모델별 레퍼런스 필드명이 다르다. */
export function buildReplicateInput(model: string, inputs: CharacterSheetInputs): Record<string, unknown> {
  const prompt = buildCharacterSheetPrompt(inputs)
  const images = characterSheetImages(inputs)
  if (model.startsWith('google/nano-banana')) {
    return { prompt, image_input: images, aspect_ratio: '16:9', output_format: 'png' }
  }
  // flux-kontext는 레퍼런스 1장만 받는다. 의상·액세서리 참고 이미지는
  // 프롬프트 설명으로만 반영되고 이미지 자체는 전달되지 않는다.
  return { prompt, input_image: images[0], aspect_ratio: '16:9', output_format: 'png' }
}
