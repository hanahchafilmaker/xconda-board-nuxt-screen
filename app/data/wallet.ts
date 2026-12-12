/**
 * 크레딧 잔액 표기 정본.
 * 지갑 기준이 확정되면 이 값 한 곳만 교체한다.
 * 형식은 전 기기 공통 "✦ 52,587" (모바일 "3,000 크레딧" 이원화 해소).
 */
export const CREDIT_BALANCE = 52587
export const CREDIT_BALANCE_LABEL = `✦ ${CREDIT_BALANCE.toLocaleString('ko-KR')}`
export const PERSONAL_CREDIT_LABEL = `개인 ${CREDIT_BALANCE_LABEL}`
