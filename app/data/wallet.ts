/**
 * 크레딧 잔액 표기 정본 (5단계 공통화).
 * 전 화면의 개인 지갑 잔액은 이 값 한 곳에서 관리한다.
 * 화면에는 XCreditBadge(variant personal/balance/amount)나 아래 라벨 상수만 쓰고,
 * 잔액 숫자를 화면 파일에 직접 적지 않는다.
 * 형식은 전 기기 공통 "✦ 잔액" (모바일 "3,000 크레딧" 이원화 해소).
 */
export const CREDIT_BALANCE = 52587
export const CREDIT_BALANCE_TEXT = CREDIT_BALANCE.toLocaleString('ko-KR')
export const CREDIT_BALANCE_LABEL = `✦ ${CREDIT_BALANCE_TEXT}`
export const PERSONAL_CREDIT_LABEL = `개인 ${CREDIT_BALANCE_LABEL}`
/** 조직(워크스페이스) 지갑 잔액 표기 — 헤더 크레딧·계정 전환 메뉴 */
export const ORG_CREDIT_BALANCE = 60000
export const ORG_CREDIT_LABEL = `✦ ${ORG_CREDIT_BALANCE.toLocaleString('ko-KR')}`
