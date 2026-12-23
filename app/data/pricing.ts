/**
 * 요금 정본 — 가격·크레딧·조직 인원은 여기 한 곳만 고친다 (Cha 2026-12-20).
 * 요금제(PC·태블릿·모바일)·결제 확인·승인 실패·요금 계산기·워크스페이스 플랜·어드민 가격 정책이 모두 이 값을 쓴다.
 * price = 월 요금(원, 부가세 포함) · credits = 매달 지급 크레딧 · seats = 조직 구독 시 워크스페이스 인원(본인 포함)
 * 조직 구독 = 월 요금 매월 자동결제 (결정 104, 2026-12-23: 1단계 월 결제 먼저, 연 일시불은 2단계 추후)
 */
export const PRICING_PLANS = [
  { name: 'Lite', price: 9900, credits: 2000, seats: 1 },
  { name: 'Plus', price: 24900, credits: 5100, seats: 3, popular: true },
  { name: 'Pro', price: 49900, credits: 10500, seats: 5 },
  { name: 'Studio', price: 99900, credits: 22500, seats: 10 },
  { name: 'Max', price: 199000, credits: 46800, seats: 20 },
]
/** Seedance 2.5 초당 차감 크레딧 (해상도별) */
// 조직 결제 준비 여부. 결정 104(2026-12-23): 월 결제 기준 보류 게이트 해제. false면 조직 결제 버튼을 끄고 안내만 보여 준다.
export const ORG_BILLING_READY = true
export const ORG_BILLING_NOTICE = '조직 결제는 준비 중이에요. 조직 소유자만 결제할 수 있고, 관리자는 결제 상태만 볼 수 있어요.'

export const VIDEO_RATES = { p480: 41, p720: 92, p1080: 226 }
export const CREDIT_PACKS = [
  { name: 'Starter V1', credits: 2020, price: 10450 },
  { name: 'Starter V2', credits: 6200, price: 31350 },
  { name: 'Pro V1', credits: 10500, price: 52250 },
  { name: 'Pro V2', credits: 21500, price: 99000 },
]
export const fmt = (n: number) => n.toLocaleString('ko-KR')
export const secs = (credits: number, rate: number) => Math.floor(credits / rate)
/** 파생 표기 — 직접 쓰지 말고 이 값을 쓴다 */
export const PRICE_FROM_LABEL = `₩${fmt(Math.min(...PRICING_PLANS.map(p => p.price)))} / 월부터`
export const ORG_SEATS_LABEL = PRICING_PLANS.map(p => `${p.name} ${p.seats}`).join(' · ')

/**
 * 요금 화면 자주 묻는 것 — 정본은 여기 한 곳이다 (Cha 2026-12-20: 화면마다 복사돼 있던 것을 통합).
 * 문구를 바꾸면 PC·태블릿·모바일과 결제 확인·승인 실패 화면에 함께 반영된다.
 */
export const PRICING_FAQ: { q: string, a: string }[] = [
  { q: '남은 크레딧은 다음 달로 넘어가나요?', a: '개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.' },
  { q: '요금제마다 쓸 수 있는 모델이 다른가요?', a: '아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.' },
  { q: '생성이 실패하면 크레딧은요?', a: '생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.' },
  { q: '환불은 어떻게 하나요?', a: '결제 후 7일 이내라면, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.' },
  { q: '조직 구독은 어떻게 결제하나요?', a: '조직 구독은 매월 자동결제예요. 크레딧은 매달 지급되고 지급일부터 1년 동안 쓸 수 있어요. 연간 요금을 한 번에 내는 결제는 추후 열려요.' },
  { q: '해지하면 어떻게 되나요?', a: '개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 구독을 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요.' },
]

/**
 * 워크스페이스 비교표 — 요금 화면 한 곳에서만 그린다(PricingOrgCompare).
 * 열: 개인 구독 · 조직 구독 · Enterprise. 값 {seats}·{from}은 정본에서 채운다.
 */
export const ORG_COMPARE_COLUMNS = [
  { key: 'personal', title: '개인 구독', sub: '워크스페이스 없음' },
  { key: 'org', title: '조직 구독', sub: '월 결제 · 매월 자동결제' },
  { key: 'ent', title: 'Enterprise', sub: '신청 후 심사' },
] as const
export const ORG_COMPARE_ROWS: { label: string, values: [string, string, string] }[] = [
  { label: '워크스페이스 인원(본인 포함)', values: ['—', ORG_SEATS_LABEL, '무제한'] },
  { label: '멤버 초대', values: ['✕', `${PRICING_PLANS.find(p => p.seats > 1)?.name ?? 'Plus'} 이상`, '✓'] },
  { label: '조직 프로젝트별 크레딧 배분·회수', values: ['✕', '✓', '✓'] },
  { label: '조직 프로젝트 예산 요청·승인', values: ['✕', '✓', '✓'] },
  { label: '내 크레딧을 워크스페이스로 옮기기', values: ['✕', '✓', '✓'] },
  { label: '만료 예정 크레딧 확인·7일 전 알림', values: ['✕', '✓', '✓'] },
  { label: '크레딧 추가 요청', values: ['✕', '✕', '✓'] },
  { label: '크레딧 기한', values: ['다음 결제일에 사라짐', '지급일부터 1년', '별도 협의'] },
  { label: '가격', values: [PRICE_FROM_LABEL, '플랜별 월 요금 / 월', '별도 협의'] },
]
