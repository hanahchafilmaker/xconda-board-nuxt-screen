// 캐릭터 시트 공유 로직 — 화면(app)과 서버 라우트(server)가 같은 규칙을 쓴다.
// 고정 프롬프트 원문: 2026-12-16 Cha 확정 3패널 템플릿. 임의로 바꾸지 않는다.
// 가로 동일 너비 3패널 · #808080 연속 배경 · 패널1 전신 정면 머리 생략(패널2와 동일 스케일)
// · 패널2 전신 후면 · 패널3 얼굴/상반신 클로즈업(살짝 3/4, 양눈·카메라 응시).
export const CHARACTER_SHEET_PROMPT_VERSION = '2026-12-16'
export const CHARACTER_SHEET_FIXED_PROMPT = `Create a photorealistic three-panel character reference sheet based strictly on the uploaded reference image. The uploaded image is the single source of truth for identity, age, facial structure, hairstyle, body proportions, skin tone, clothing design, fabric, colors, and accessories. Do not redesign or reinterpret.

LAYOUT — Horizontal landscape composition, read left to right, arranged as three vertical panel areas of equal height and equal width. All three panel areas must have exactly the same width, each occupying one third of the total image width. The first two panels are full-body views, and the third is a face / upper-body close-up. The three panel areas must form one continuous, seamless composition with no visible divider lines, borders, frames, gutters, gaps, spacing, or changes in the background between panels.

PANEL 1 — FULL-BODY FRONT VIEW (HEAD OMITTED)
Standing straight in a neutral pose, arms naturally at the sides, facing directly toward the camera. The outfit is fully visible from the neckline down to the footwear. First establish the figure at exactly the same full-body scale and framing as in Panel 2, then omit only the head area above the neckline, leaving normal empty space where the head would have been. No decapitation effect, no wound, no severed neck, no surrealism, and no anatomical damage — a clean character-design presentation in which the head information has been intentionally removed. Never enlarge, zoom, reframe, shift, or re-crop the body to compensate for the missing head.

PANEL 2 — FULL-BODY REAR VIEW
The exact same character seen from directly behind, in the same neutral pose, arms at the sides. Clearly show the back silhouette, the hairstyle from behind, the garment construction and seams, the lower-body garment, and the footwear, exactly as in the reference.

PANELS 1 & 2 — SCALE-LOCKED
Shot consecutively as if from a tripod that never moved: identical focal length, camera height, camera distance, subject scale, and lighting. Identical on-screen shoulder width, torso length, leg length, shoe size, shoulders-to-floor distance, and side margins. Both figures share one identical horizontal ground baseline and one identical horizontal shoulder line, and each figure occupies the same percentage of the panel height. No zoom, crop, vertical shift, or difference in body size between them. Near-orthographic, technical feel with minimal perspective distortion.

PANEL 3 — FACE / UPPER-BODY CLOSE-UP
Head-and-shoulders portrait of the exact same character, cropped from the upper chest upward. Turn the head slightly to the subject’s right, creating a subtle three-quarter angle while keeping the face mostly toward the camera. The subject’s left cheek and left side of the face must be visibly more exposed than the right side, with the nose pointing slightly toward the subject’s right rather than straight at the camera. Keep both eyes clearly visible and maintain direct eye contact with the camera. Do not use a perfectly frontal, symmetrical face angle. Maintain a serious neutral expression. Keep the entire head, hairstyle, chin, and hair outline fully inside the frame with a small amount of space above the hair. Preserve the exact identity, age, facial structure, hairstyle, skin texture, wrinkles, and natural asymmetry of the reference.

CONSISTENCY
Identical character identity, age, skin tone, hairstyle, body proportions, wardrobe (every garment, its cut, and all accessories exactly as in the reference), fabrics, colors, lighting, and color grading across all three panels. This is a technical visual reference / costume documentation sheet, not a creative reinterpretation.

BACKGROUND
Neutral mid-grey (#808080) seamless background extending continuously across the entire image without any interruption or panel separation. Identical background color and brightness across all three panel areas.

LIGHTING & RENDER
Clean soft even lighting, large diffused key light with gentle fill, soft natural shadows, no harsh highlights, true-to-life skin tones, neutral white balance, minimalist high-fashion editorial look, polished modern professional model-sheet aesthetic, shot on a full-frame camera with an 85mm lens, deep controlled depth of field with the entire figure in focus, crisp tack-sharp detail, high dynamic range.

NEGATIVE
No text, labels, typography, logos, measurements, props, furniture, environmental objects, decorative graphic design, divider lines, borders, frames, gutters, panel gaps, or visible seams between panels. No unequal panel widths, and no panel wider or narrower than the others. No rim light, colored lighting, harsh spotlight, or theatrical lighting.`

/** 만드는 방식 택일 (2026-12-31 Cha 정정: "프롬프트 or 레퍼런스", 섞지 않는다) */
export type CharacterSheetMode = 'reference' | 'prompt'

export interface CharacterSheetInputs {
  name: string
  /**
   * 만드는 방식. reference: 인물 사진 필수·추가 프롬프트 선택.
   * prompt: 외형 설명 프롬프트 필수·인물 사진 없음.
   * 없으면 사진 유무로 판단한다 (기존 API 호환).
   */
  mode?: CharacterSheetMode
  /** 인물 레퍼런스 이미지 (data URI 또는 https URL). 레퍼런스 방식에서만 쓴다 */
  referenceImage?: string
  outfitText?: string
  outfitImage?: string
  accessoryText?: string
  accessoryImage?: string
  /**
   * 추가 프롬프트. 사진이 있으면 선택 추가 지시, 사진이 없으면 외형 설명으로 필수다.
   * 고정 템플릿·우선순위 규칙 뒤에 붙고, 충돌 시 템플릿이 우선한다.
   */
  extraPrompt?: string
}

export const CHARACTER_SHEET_LIMITS = {
  nameMax: 60,
  textMax: 300,
  extraPromptMax: 1000,
  /** 이미지 1장 최대 바이트 (data URI 디코딩 기준 근사) */
  imageMaxBytes: 10 * 1024 * 1024,
  imageTypes: ['image/jpeg', 'image/png', 'image/webp'],
} as const

export type CharacterSheetErrorCode =
  | 'NAME_REQUIRED' | 'NAME_TOO_LONG' | 'REFERENCE_REQUIRED' | 'APPEARANCE_REQUIRED'
  | 'IMAGE_TYPE' | 'IMAGE_TOO_LARGE' | 'TEXT_TOO_LONG'

/** 방식 확정: mode가 있으면 그 방식, 없으면 사진 유무로 판단한다. */
export function characterSheetMode(input: Pick<CharacterSheetInputs, 'mode' | 'referenceImage'>): CharacterSheetMode {
  if (input.mode === 'reference' || input.mode === 'prompt') return input.mode
  return (input.referenceImage || '').trim() ? 'reference' : 'prompt'
}

export interface CharacterSheetValidationError { code: CharacterSheetErrorCode, field: string, message: string }

const DATA_URI_RE = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=\s]+)$/

/** data URI 이미지인지, 허용 형식·크기인지 검사한다. https URL은 형식만 본다. */
export function checkSheetImage(value: string, field: string): CharacterSheetValidationError | null {
  const v = (value || '').trim()
  if (!v) return null
  if (/^https:\/\//.test(v)) return null
  const m = v.match(DATA_URI_RE)
  if (!m) return { code: 'IMAGE_TYPE', field, message: 'JPG·PNG·WebP 이미지만 넣을 수 있어요.' }
  const bytes = Math.floor((m[2]!.replace(/\s/g, '').length * 3) / 4)
  if (bytes > CHARACTER_SHEET_LIMITS.imageMaxBytes) {
    return { code: 'IMAGE_TOO_LARGE', field, message: '이미지는 10MB까지 넣을 수 있어요.' }
  }
  return null
}

/** 파일 선택 단계 검사 (브라우저 File의 type/size). */
export function checkSheetFile(file: { type: string, size: number }): string | null {
  if (!(CHARACTER_SHEET_LIMITS.imageTypes as readonly string[]).includes(file.type)) {
    return 'JPG·PNG·WebP 이미지만 넣을 수 있어요.'
  }
  if (file.size > CHARACTER_SHEET_LIMITS.imageMaxBytes) return '이미지는 10MB까지 넣을 수 있어요.'
  if (file.size === 0) return '빈 파일이에요. 다른 이미지를 넣어 주세요.'
  return null
}

export function validateCharacterSheetInputs(input: Partial<CharacterSheetInputs>): CharacterSheetValidationError[] {
  const errors: CharacterSheetValidationError[] = []
  const name = (input.name || '').trim()
  if (!name) errors.push({ code: 'NAME_REQUIRED', field: 'name', message: '이름을 입력해 주세요.' })
  else if (name.length > CHARACTER_SHEET_LIMITS.nameMax) {
    errors.push({ code: 'NAME_TOO_LONG', field: 'name', message: `이름은 ${CHARACTER_SHEET_LIMITS.nameMax}자까지 쓸 수 있어요.` })
  }
  // 방식 택일: 레퍼런스 방식은 인물 사진 필수, 프롬프트 방식은 외형 설명 필수.
  const mode = characterSheetMode(input)
  if (mode === 'reference' && !(input.referenceImage || '').trim()) {
    errors.push({ code: 'REFERENCE_REQUIRED', field: 'referenceImage', message: '인물 사진을 넣어 주세요.' })
  }
  if (mode === 'prompt' && !(input.extraPrompt || '').trim()) {
    errors.push({ code: 'APPEARANCE_REQUIRED', field: 'extraPrompt', message: '외형 설명 프롬프트를 입력해 주세요.' })
  }
  for (const field of ['referenceImage', 'outfitImage', 'accessoryImage'] as const) {
    const e = checkSheetImage(input[field] || '', field)
    if (e) errors.push(e)
  }
  for (const field of ['outfitText', 'accessoryText'] as const) {
    if ((input[field] || '').trim().length > CHARACTER_SHEET_LIMITS.textMax) {
      errors.push({ code: 'TEXT_TOO_LONG', field, message: `설명은 ${CHARACTER_SHEET_LIMITS.textMax}자까지 쓸 수 있어요.` })
    }
  }
  if ((input.extraPrompt || '').trim().length > CHARACTER_SHEET_LIMITS.extraPromptMax) {
    errors.push({ code: 'TEXT_TOO_LONG', field: 'extraPrompt', message: `추가 프롬프트는 ${CHARACTER_SHEET_LIMITS.extraPromptMax}자까지 쓸 수 있어요.` })
  }
  return errors
}

const TEMPLATE_GUARDRAIL = 'TEMPLATE GUARDRAIL — The fixed template above is locked. If any additional instruction conflicts with the template structure (three equal panels, seamless #808080 background, head-omitted full-body front view, full-body rear view, face close-up, same identity and outfit across panels, no text, no logos, no hand-held props), the fixed template wins and the conflicting part must be ignored.'

/**
 * 사진이 없을 때의 기본 프롬프트. 고정 템플릿 규격(3패널·#808080·머리 없는 정면 등)은
 * 그대로 두고, "업로드 이미지가 정본"인 문장만 외형 설명 기준으로 바꾼다.
 */
export const CHARACTER_SHEET_PROMPT_NO_REFERENCE = CHARACTER_SHEET_FIXED_PROMPT
  .replace(
    'Create a photorealistic three-panel character reference sheet based strictly on the uploaded reference image. The uploaded image is the single source of truth for identity, age, facial structure, hairstyle, body proportions, skin tone, clothing design, fabric, colors, and accessories. Do not redesign or reinterpret.',
    'Create a photorealistic three-panel character reference sheet of one original character described in the APPEARANCE DESCRIPTION below. That description is the single source of truth for identity, age, facial structure, hairstyle, body proportions, and skin tone. Invent one consistent person who matches the description exactly, and keep that exact same person in all three panels.',
  )
  .replace(
    'the lower-body garment, and the footwear, exactly as in the reference.',
    'the lower-body garment, and the footwear, exactly as described and as shown in Panel 1.',
  )
  .replace(
    'Preserve the exact identity, age, facial structure, hairstyle, skin texture, wrinkles, and natural asymmetry of the reference.',
    'Preserve the exact identity, age, facial structure, hairstyle, skin texture, and natural asymmetry established from the appearance description.',
  )
  .replace(
    'wardrobe (every garment, its cut, and all accessories exactly as in the reference)',
    'wardrobe (every garment, its cut, and all accessories exactly as described)',
  )

/**
 * 고정 프롬프트 + 선택 입력 우선순위 규칙. 방식은 택일이며 섞지 않는다.
 * - 레퍼런스 방식: 고정 프롬프트 원문. 정체성·얼굴·헤어·체형은 레퍼런스가
 *   기준이고, 의상/액세서리만 입력값이 레퍼런스보다 우선한다. 추가 프롬프트 선택.
 * - 프롬프트 방식: 외형 설명(필수) 기반 분기. 인물 사진은 보내지 않는다. 같은 3패널 규격.
 * 의상·착용 액세서리는 두 방식 모두 선택이다. 손에 드는 소품은 만들지 않는다.
 */
export function buildCharacterSheetPrompt(input: Pick<CharacterSheetInputs, 'mode' | 'referenceImage' | 'outfitText' | 'outfitImage' | 'accessoryText' | 'accessoryImage' | 'extraPrompt'>): string {
  const hasReference = characterSheetMode(input) === 'reference'
  const outfitText = (input.outfitText || '').trim()
  const accessoryText = (input.accessoryText || '').trim()
  const hasOutfit = Boolean(outfitText || (input.outfitImage || '').trim())
  const hasAccessory = Boolean(accessoryText || (input.accessoryImage || '').trim())
  const extraPrompt = (input.extraPrompt || '').trim()
  if (hasReference && !hasOutfit && !hasAccessory && !extraPrompt) return CHARACTER_SHEET_FIXED_PROMPT

  const base = hasReference ? CHARACTER_SHEET_FIXED_PROMPT : CHARACTER_SHEET_PROMPT_NO_REFERENCE
  const lines: string[] = ['']
  if (!hasReference) {
    lines.push(`APPEARANCE DESCRIPTION — ${extraPrompt}`)
    lines.push('The appearance description above defines the person. Do not add a different person, and do not change the described age, face, hairstyle, body proportions, or skin tone between panels.')
  }
  if (hasOutfit || hasAccessory) {
    lines.push(hasReference
      ? 'INPUT PRIORITY — The first uploaded image is the person reference and remains the single source of truth for identity, face, age, hairstyle, body proportions, and skin tone. Never change the person.'
      : 'INPUT PRIORITY — The appearance description remains the single source of truth for identity, face, age, hairstyle, body proportions, and skin tone. Uploaded images below define only the outfit or worn accessories, never the person.')
  }
  let imageNo = hasReference ? 1 : 0
  if (hasOutfit) {
    imageNo += (input.outfitImage || '').trim() ? 1 : 0
    const imgRef = (input.outfitImage || '').trim() ? ` The outfit reference is uploaded image ${imageNo}.` : ''
    lines.push(hasReference
      ? `OUTFIT OVERRIDE — Replace the clothing from the person reference with the following outfit, worn identically in all three panels:${imgRef}${outfitText ? ` ${outfitText}` : ''} Keep footwear consistent with this outfit.`
      : `OUTFIT — Dress the character in the following outfit, worn identically in all three panels:${imgRef}${outfitText ? ` ${outfitText}` : ''} Keep footwear consistent with this outfit.`)
  }
  if (hasAccessory) {
    imageNo += (input.accessoryImage || '').trim() ? 1 : 0
    const imgRef = (input.accessoryImage || '').trim() ? ` The accessory reference is uploaded image ${imageNo}.` : ''
    lines.push(`WORN ACCESSORY OVERRIDE — Add only these worn accessories, identical in all three panels:${imgRef}${accessoryText ? ` ${accessoryText}` : ''} Worn accessories only (glasses, hat, jewelry, watch, bag worn on the body). No hand-held props, no furniture, no objects in the hands.`)
  }
  if (hasOutfit || hasAccessory) {
    lines.push('Everything else in the fixed template above stays unchanged: three equal panels, seamless #808080 background, no text, no logos, no divider lines.')
  }
  if (hasReference && extraPrompt) {
    lines.push(`USER ADDITIONAL INSTRUCTIONS — ${extraPrompt}`)
  }
  if (extraPrompt) lines.push(TEMPLATE_GUARDRAIL)
  return base + '\n' + lines.join('\n')
}

/** 모델에 보낼 이미지 순서: 인물 레퍼런스(레퍼런스 방식만) → 의상 → 착용 액세서리. 프롬프트의 이미지 번호와 맞춘다. 참고 이미지가 하나도 없으면 빈 배열(참조 수 0)이다. */
export function characterSheetImages(input: CharacterSheetInputs): string[] {
  const person = characterSheetMode(input) === 'reference' ? input.referenceImage : ''
  return [person, input.outfitImage, input.accessoryImage]
    .map(v => (v || '').trim())
    .filter(Boolean)
}

// ── 모델별 과금 (정책시트 이미지 차감 별표5, 2026-12-31 Cha "모델별로 받아야지") ──
// 캐릭터 시트 전용 단가는 없다. 이미지 생성과 같은 모델·해상도·품질·참조 수 단가를 쓴다.
// 기본값 Nano Banana Pro 2K = 59cr 확정 (2026-12-31 Cha).
// 우선 Nano Banana Pro만 화면에 연다 (2026-12-31 Cha). 다른 모델 단가표는
// 지우지 않고 남겨 나중에 다시 열 수 있게 한다.
// 화면 견적은 app/data/models.ts의 imagePrice를 먼저 쓰고, imagePrice가 null인
// Kling Image O1(=정책 Kling Image 4.0, 이전 이름)·Grok Imagine Pro(=정책
// Grok Imagine Image 2.0, 이전 이름)만 이 표로 보완한다. 서버는 이 표로 재계산해
// 클라이언트 금액을 믿지 않는다. 단가 없는 조합은 null(단가 확인 중, 생성 차단).
export const CHARACTER_SHEET_DEFAULT_MODEL = 'nano-banana-pro'
export const CHARACTER_SHEET_DEFAULT_RESOLUTION = '2K'
export const CHARACTER_SHEET_DEFAULT_CREDIT = 59
/** 실제 생성 호출이 연결된 모델. 나머지는 견적만 표시하고 생성은 막는다. */
export const CHARACTER_SHEET_GENERATABLE_MODELS = ['nano-banana-pro'] as const

export function characterSheetPrice(
  modelId: string,
  resolution: string,
  refCount: number,
  quality?: string,
): number | null {
  const refs = Math.max(0, Math.floor(refCount) || 0)
  const byResolution = (table: Record<string, number>): number | null => table[resolution] ?? null
  switch (modelId) {
    case 'seedream-5.5': {
      const base = byResolution({ '1K': 8, '1.5K': 8, '2K': 14, '4K UHD': 31 })
      return base === null ? null : base + refs * 3 // 참조 1장당 +3
    }
    case 'seedream-5.0-lite':
      return byResolution({ '2K': 14, '3K': 14 })
    case 'seedream-5.0-pro': {
      const base = byResolution({ '1K': 18, '2K': 35 })
      return base === null ? null : base + Math.max(0, refs - 1) // 참조 2장째부터 +1
    }
    case 'nano-banana-2':
      return byResolution({ '1K': 26, '2K': 40, '4K': 59 })
    case 'nano-banana-2-lite':
      return byResolution({ '1K': 13 })
    case 'nano-banana-pro':
      return byResolution({ '1K': 59, '2K': 59, '4K': 118 })
    case 'kling-image-o1': // 정책명 Kling Image 4.0 (2K만, 1K 없음)
      return byResolution({ '2K': 25 })
    case 'grok-imagine-image':
      return byResolution({ '1K': 8 })
    case 'grok-imagine-pro': // 정책명 Grok Imagine Image 2.0
      return byResolution({ '1K': 24, '2K': 31 })
    case 'gpt-image-2.5': {
      const byQuality: Record<string, number> = { Low: 5, Medium: 18, High: 50, XHigh: 98, Max: 197 }
      return quality ? (byQuality[quality] ?? null) : null
    }
    default:
      return null
  }
}

export function isCharacterSheetGeneratable(modelId: string): boolean {
  return (CHARACTER_SHEET_GENERATABLE_MODELS as readonly string[]).includes(modelId)
}
