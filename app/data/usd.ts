/**
 * 크레딧 → 달러 어림값 (MHW 미국 사용자 피드백 B-2, 2026-12-25).
 * 기준: 해외 판매가 Starter Pack V1 $6.90 = 2,020크레딧(세금 별도, data/qna.json 크레딧 팩 항목).
 * 가장 작은 팩이라 실제 부담은 이 값보다 같거나 조금 낮다. 판매가가 바뀌면 여기만 고친다.
 */
export const USD_BASE_PACK = { price: 6.9, credits: 2020 }

export function usdApprox(credits: number): string {
  return `approx. $${((credits * USD_BASE_PACK.price) / USD_BASE_PACK.credits).toFixed(2)} before tax`
}
