// 캐릭터 시트 모델별 견적 조회.
// 금액은 정책시트 이미지 차감(별표5) 단가표로 서버가 계산한다 (클라이언트 추정 금지).
// 기본값 Nano Banana Pro 2K = 59cr 확정 (2026-12-31 Cha).
// 단가 없는 조합은 creditCost=null, 생성 연동 전 모델은 generatable=false로 돌려준다.
import {
  CHARACTER_SHEET_DEFAULT_MODEL,
  CHARACTER_SHEET_DEFAULT_RESOLUTION,
} from '#shared/character-sheet'
import { characterSheetQuote } from '../../utils/character-sheet'

export default defineEventHandler((event) => {
  const q = getQuery(event)
  const model = String(q.model || CHARACTER_SHEET_DEFAULT_MODEL)
  const resolution = String(q.resolution || CHARACTER_SHEET_DEFAULT_RESOLUTION)
  const quality = q.quality ? String(q.quality) : undefined
  const refCount = Math.max(0, Math.min(20, Math.floor(Number(q.refCount) || 0)))
  return characterSheetQuote(model, resolution, refCount, quality)
})
