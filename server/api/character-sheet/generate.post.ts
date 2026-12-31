// 캐릭터 시트 생성. 견적 확인 → 승인 → 실행 순서가 서버에서도 강제된다.
// - 과금은 모델별 정책 단가(별표5)로 서버가 재계산한다. 단가 없는 조합은 막는다
// - 실제 생성 호출은 nano-banana-pro만 연결됨. 다른 모델은 미지원 오류로 막는다
// - 토큰 미설정: 유료 호출 없이 503 미연결 오류
// - 승인(approved)과 승인한 견적 금액이 서버 계산 견적과 다르면 409로 막는다
// 실제 잔액 차감·복구는 운영 계정 연동 몫이다. 이 프리뷰 서버는 차감을 흉내 내지 않는다.
import { CHARACTER_SHEET_PROMPT_VERSION, characterSheetImages, validateCharacterSheetInputs, type CharacterSheetInputs } from '#shared/character-sheet'
import { buildReplicateInput, characterSheetQuote, characterSheetToken, CHARACTER_SHEET_REPLICATE_MODEL } from '../../utils/character-sheet'

interface GenerateBody extends Partial<CharacterSheetInputs> {
  model?: string
  resolution?: string
  quality?: string
  approved?: boolean
  approvedCreditCost?: number
}

function fail(statusCode: number, code: string, message: string): never {
  throw createError({ statusCode, statusMessage: code, data: { code, message } })
}

export default defineEventHandler(async (event) => {
  const body = await readBody<GenerateBody>(event).catch(() => null)
  if (!body) fail(400, 'BAD_REQUEST', '요청을 읽을 수 없어요.')

  const inputs: CharacterSheetInputs = {
    name: String(body!.name ?? ''),
    mode: body!.mode === 'prompt' ? 'prompt' : body!.mode === 'reference' ? 'reference' : undefined,
    // 프롬프트 방식에서는 인물 사진을 받지 않는다 (방식 택일, 섞지 않음)
    referenceImage: body!.mode === 'prompt' ? '' : String(body!.referenceImage ?? ''),
    outfitText: String(body!.outfitText ?? ''),
    outfitImage: String(body!.outfitImage ?? ''),
    accessoryText: String(body!.accessoryText ?? ''),
    accessoryImage: String(body!.accessoryImage ?? ''),
    extraPrompt: String(body!.extraPrompt ?? ''),
  }
  const errors = validateCharacterSheetInputs(inputs)
  if (errors.length) {
    throw createError({
      statusCode: 422,
      statusMessage: 'VALIDATION',
      data: { code: 'VALIDATION', message: errors[0]!.message, errors },
    })
  }

  const model = String(body!.model || 'nano-banana-pro')
  const resolution = String(body!.resolution || '2K')
  const quality = body!.quality ? String(body!.quality) : undefined
  // 참조 수는 클라이언트 신고값이 아니라 실제 전송 이미지 수로 센다 (방식 반영)
  const refCount = characterSheetImages(inputs).length
  const quote = characterSheetQuote(model, resolution, refCount, quality)
  const creditCost = quote.creditCost
  if (creditCost === null) {
    fail(400, 'PRICE_UNKNOWN', '이 모델·해상도 조합은 단가 확인 중이라 만들 수 없어요. 차감된 크레딧은 없어요.')
  }
  if (body!.approved !== true || body!.approvedCreditCost !== creditCost) {
    fail(409, 'QUOTE_NOT_APPROVED', '견적을 확인하고 승인한 뒤에 만들 수 있어요.')
  }
  if (!quote.generatable) {
    fail(503, 'MODEL_NOT_CONNECTED', '이 모델은 생성 서버 연동 전이라 아직 만들 수 없어요. 견적만 확인할 수 있어요. 차감된 크레딧은 없어요.')
  }
  const token = characterSheetToken()
  if (!token) {
    fail(503, 'GENERATOR_NOT_CONNECTED', '생성 서버가 아직 연결되지 않았어요. 차감된 크레딧은 없어요.')
  }

  // Replicate 공식 prediction API. Prefer: wait로 완료까지 기다린다.
  let prediction: { id?: string, status?: string, output?: unknown, error?: string }
  try {
    const res = await fetch(`https://api.replicate.com/v1/models/${CHARACTER_SHEET_REPLICATE_MODEL}/predictions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        Prefer: 'wait=120',
      },
      body: JSON.stringify({ input: buildReplicateInput(inputs, resolution) }),
      signal: AbortSignal.timeout(180_000),
    })
    prediction = await res.json().catch(() => ({}))
    if (!res.ok) {
      fail(502, 'GENERATION_FAILED', '생성에 실패했어요. 입력은 그대로 있으니 다시 시도해 주세요.')
    }
  } catch (e) {
    if ((e as { statusCode?: number })?.statusCode) throw e
    fail(502, 'GENERATION_FAILED', '생성 서버에 닿지 못했어요. 입력은 그대로 있으니 다시 시도해 주세요.')
  }

  // wait 시간 안에 안 끝나면 prediction id로 한 번 더 확인한다.
  if (prediction!.status && !['succeeded', 'failed', 'canceled'].includes(prediction!.status) && prediction!.id) {
    const res = await fetch(`https://api.replicate.com/v1/predictions/${prediction!.id}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(30_000),
    }).catch(() => null)
    if (res?.ok) prediction = await res.json().catch(() => prediction)
  }

  const output = prediction!.output
  const imageUrl = typeof output === 'string' ? output : Array.isArray(output) ? String(output[0] ?? '') : ''
  if (prediction!.status !== 'succeeded' || !imageUrl) {
    fail(502, 'GENERATION_FAILED', '생성에 실패했어요. 입력은 그대로 있으니 다시 시도해 주세요.')
  }

  // 결과 이미지를 data URI로 바꿔 돌려준다. 화면 세션에서만 보여주고
  // 로컬 저장하지 않으므로, 원본 URL이 만료돼도 다운로드·전달이 된다.
  let image = imageUrl
  try {
    const img = await fetch(imageUrl, { signal: AbortSignal.timeout(60_000) })
    if (img.ok) {
      const type = img.headers.get('content-type') || 'image/png'
      const bytes = new Uint8Array(await img.arrayBuffer())
      if (bytes.length <= 20 * 1024 * 1024) {
        let binary = ''
        for (let i = 0; i < bytes.length; i += 0x8000) {
          binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
        }
        image = `data:${type.split(';')[0]};base64,${btoa(binary)}`
      }
    }
  } catch { /* URL 그대로 반환 */ }

  return {
    image,
    model,
    resolution,
    creditCost,
    promptVersion: CHARACTER_SHEET_PROMPT_VERSION,
    predictionId: prediction!.id ?? null,
  }
})
