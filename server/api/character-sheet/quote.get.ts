// 캐릭터 시트 견적 조회. 금액은 서버 설정값만 돌려준다 (클라이언트 추정 금지).
// 단가·토큰이 없으면 configured=false — 화면은 "미설정"으로 표시하고 차감하지 않는다.
import { characterSheetConfig, isSupportedSheetModel } from '../../utils/character-sheet'

export default defineEventHandler(() => {
  const { token, model, creditCost } = characterSheetConfig()
  return {
    configured: Boolean(token) && creditCost !== null && isSupportedSheetModel(model),
    creditCost,
    model,
    tokenConfigured: Boolean(token),
    modelSupported: isSupportedSheetModel(model),
  }
})
