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

export interface CharacterSheetInputs {
  name: string
  /** 인물 레퍼런스 이미지 (data URI 또는 https URL). 필수 */
  referenceImage: string
  outfitText?: string
  outfitImage?: string
  accessoryText?: string
  accessoryImage?: string
}

export const CHARACTER_SHEET_LIMITS = {
  nameMax: 60,
  textMax: 300,
  /** 이미지 1장 최대 바이트 (data URI 디코딩 기준 근사) */
  imageMaxBytes: 10 * 1024 * 1024,
  imageTypes: ['image/jpeg', 'image/png', 'image/webp'],
} as const

export type CharacterSheetErrorCode =
  | 'NAME_REQUIRED' | 'NAME_TOO_LONG' | 'REFERENCE_REQUIRED'
  | 'IMAGE_TYPE' | 'IMAGE_TOO_LARGE' | 'TEXT_TOO_LONG'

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
  if (!(input.referenceImage || '').trim()) {
    errors.push({ code: 'REFERENCE_REQUIRED', field: 'referenceImage', message: '인물 레퍼런스 사진을 넣어 주세요.' })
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
  return errors
}

/**
 * 고정 프롬프트 + 선택 입력 우선순위 규칙.
 * 의상·착용 액세서리 입력이 있을 때만 덧붙인다. 없으면 원문 그대로다.
 * 인물 정체성·얼굴·헤어·체형은 언제나 레퍼런스가 기준이고,
 * 의상/액세서리만 입력값이 레퍼런스보다 우선한다. 손에 드는 소품은 만들지 않는다.
 */
export function buildCharacterSheetPrompt(input: Pick<CharacterSheetInputs, 'outfitText' | 'outfitImage' | 'accessoryText' | 'accessoryImage'>): string {
  const outfitText = (input.outfitText || '').trim()
  const accessoryText = (input.accessoryText || '').trim()
  const hasOutfit = Boolean(outfitText || (input.outfitImage || '').trim())
  const hasAccessory = Boolean(accessoryText || (input.accessoryImage || '').trim())
  if (!hasOutfit && !hasAccessory) return CHARACTER_SHEET_FIXED_PROMPT

  const lines = [
    '',
    'INPUT PRIORITY — The first uploaded image is the person reference and remains the single source of truth for identity, face, age, hairstyle, body proportions, and skin tone. Never change the person.',
  ]
  let imageNo = 1
  if (hasOutfit) {
    imageNo += (input.outfitImage || '').trim() ? 1 : 0
    const imgRef = (input.outfitImage || '').trim() ? ` The outfit reference is uploaded image ${imageNo}.` : ''
    lines.push(`OUTFIT OVERRIDE — Replace the clothing from the person reference with the following outfit, worn identically in all three panels:${imgRef}${outfitText ? ` ${outfitText}` : ''} Keep footwear consistent with this outfit.`)
  }
  if (hasAccessory) {
    imageNo += (input.accessoryImage || '').trim() ? 1 : 0
    const imgRef = (input.accessoryImage || '').trim() ? ` The accessory reference is uploaded image ${imageNo}.` : ''
    lines.push(`WORN ACCESSORY OVERRIDE — Add only these worn accessories, identical in all three panels:${imgRef}${accessoryText ? ` ${accessoryText}` : ''} Worn accessories only (glasses, hat, jewelry, watch, bag worn on the body). No hand-held props, no furniture, no objects in the hands.`)
  }
  lines.push('Everything else in the fixed template above stays unchanged: three equal panels, seamless #808080 background, no text, no logos, no divider lines.')
  return CHARACTER_SHEET_FIXED_PROMPT + '\n' + lines.join('\n')
}

/** 모델에 보낼 이미지 순서: 인물 레퍼런스 → 의상 → 착용 액세서리. 프롬프트의 이미지 번호와 맞춘다. */
export function characterSheetImages(input: CharacterSheetInputs): string[] {
  return [input.referenceImage, input.outfitImage, input.accessoryImage]
    .map(v => (v || '').trim())
    .filter(Boolean)
}
