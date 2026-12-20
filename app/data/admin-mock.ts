import { PRICING_PLANS, fmt as fmtPrice } from '~/data/pricing'
// 관리자 화면(/admin) 목업 데이터 — 기존 어드민 UI(2026-12-20)의 항목·값을 그대로 옮겼다.
// API·백엔드 없음. 화면 구조는 components/admin/AdminConsole.vue.

export type AdminPanelId =
  | 'users' | 'paid' | 'tool' | 'fraud'
  | 'prices' | 'notices' | 'popup' | 'promo'
  | 'test' | 'alert' | 'api'
  | 'blocking' | 'usage'

export interface AdminTable {
  columns: string[]
  rows: (string | number)[][]
}

// 메뉴: 역할별 묶음. 이모지 대신 lucide 아이콘 이름(AdminConsole에서 매핑)
export const ADMIN_GROUPS: { label: string, items: { id: AdminPanelId, label: string, icon: string }[] }[] = [
  { label: '사용자', items: [
    { id: 'users', label: '사용자 관리', icon: 'users' },
    { id: 'paid', label: '결제·사용 이력', icon: 'receipt' },
    { id: 'tool', label: '툴 사용 내역', icon: 'wrench' },
    { id: 'fraud', label: '이상행위 탐지', icon: 'shield' },
  ] },
  { label: '정책·노출', items: [
    { id: 'prices', label: '크레딧·가격 정책', icon: 'coins' },
    { id: 'notices', label: '공지 관리', icon: 'megaphone' },
    { id: 'popup', label: '팝업 관리', icon: 'bell' },
    { id: 'promo', label: '홈 할인 배지', icon: 'tag' },
  ] },
  { label: '운영', items: [
    { id: 'test', label: '테스트 서버 접근', icon: 'lock' },
    { id: 'alert', label: '생성 오류 알림', icon: 'alert' },
    { id: 'api', label: 'API 이력', icon: 'activity' },
  ] },
  { label: '블로킹보드', items: [
    { id: 'blocking', label: '공개 설정', icon: 'eye' },
    { id: 'usage', label: '사용 지표', icon: 'chart' },
  ] },
]

// 화면 머리말: 눈썹(묶음) · 제목 · 부제 — doc/ui-typography-guide.md 2절 구조
export const ADMIN_HEADS: Record<AdminPanelId, { title: string, subtitle: string }> = {
  users: { title: '사용자 관리', subtitle: '가입·본인 인증 추이를 보고, 회원 승인과 차단을 관리합니다.' },
  paid: { title: '결제·사용 이력', subtitle: '성공한 결제 기준으로 사용자별 합계와 상세 이력을 봅니다.' },
  tool: { title: '툴 사용 내역', subtitle: '사용자별 생성 건수와 사용 크레딧입니다.' },
  fraud: { title: '이상행위 탐지', subtitle: '다중 계정 등 의심 행위로 탐지된 계정을 검토합니다.' },
  prices: { title: '크레딧·가격 정책', subtitle: '기능별 차감 크레딧과 요금제 가격·충전량입니다.' },
  notices: { title: '공지 관리', subtitle: '서비스 공지를 등록하고 게시 상태를 바꿉니다.' },
  popup: { title: '팝업 관리', subtitle: '기간을 정해 홈 팝업을 띄웁니다.' },
  promo: { title: '홈 할인 배지', subtitle: '홈 화면 할인 배지의 노출 기간을 정합니다.' },
  test: { title: '테스트 서버 접근', subtitle: '관리자와 아래 목록의 이메일만 테스트 서버에 들어올 수 있습니다.' },
  alert: { title: '생성 오류 알림', subtitle: '생성 실패가 생기면 받는 사람에게 알립니다. 장애 기록은 API 이력에서 봅니다.' },
  api: { title: 'API 이력', subtitle: '공급사 연결 상태와 생성 요청 기록입니다.' },
  blocking: { title: '블로킹보드 공개 설정', subtitle: '홈의 블로킹보드 카드를 열지, 대기자 등록으로 받을지, 숨길지 정합니다.' },
  usage: { title: '블로킹보드 사용 지표', subtitle: '카드 클릭부터 영상 생성까지의 퍼널과 모델별 생성 결과입니다.' },
}

export const ADMIN_ENV: Partial<Record<AdminPanelId, string>> = {
  promo: 'prod', test: 'test · test2', alert: 'prod', api: 'prod', blocking: 'prod', usage: 'prod',
}

const DAYS = ['12/7', '12/8', '12/9', '12/10', '12/11', '12/12', '12/13', '12/14', '12/15', '12/16', '12/17', '12/18', '12/19', '12/20']
const VERIFIED = [8, 6, 11, 14, 12, 16, 12, 10, 13, 18, 15, 11, 9, 13]
export const SIGNUP_TREND: AdminTable = {
  columns: ['날짜', ...DAYS],
  rows: [
    ['가입', 12, 9, 15, 20, 18, 22, 17, 14, 19, 25, 21, 16, 13, 18],
    ['본인 인증', ...VERIFIED],
    ['인증 웰컴', ...VERIFIED],
  ],
}

export type UserStatus = '승인' | '대기' | '차단'
export const USER_FILTERS = ['전체', '승인', '대기', '차단'] as const
export const USERS: {
  name: string, email: string, paidCredit: string, welcomeCredit: string, joined: string,
  verified: string, welcome: string, status: UserStatus, blocked: boolean, role: string, terms: string, privacy: string,
}[] = [
  { name: '홍길동', email: 'hong@example.com', paidCredit: '1,200', welcomeCredit: '500', joined: '2026-12-01', verified: '완료', welcome: '지급', status: '승인', blocked: false, role: '일반', terms: '동의', privacy: '동의' },
  { name: '김철수', email: 'kim@example.com', paidCredit: '0', welcomeCredit: '0', joined: '2026-12-18', verified: '미완료', welcome: '미지급', status: '대기', blocked: false, role: '일반', terms: '기록 없음(기존 회원)', privacy: '기록 없음(기존 회원)' },
  { name: '이영희', email: 'lee@example.com', paidCredit: '5,000', welcomeCredit: '500', joined: '2026-11-20', verified: '완료', welcome: '지급', status: '승인', blocked: true, role: '관리자', terms: '동의', privacy: '동의' },
]

export const CREDIT_POLICY: AdminTable = {
  columns: ['항목', '크레딧'],
  rows: [['이미지 생성', 10], ['이미지 업스케일', 15], ['앵글 변경', 20], ['배경 블렌더', 20], ['표정 교체', 15], ['얼굴 교체', 15], ['유튜브 스토리', 30], ['비디오 생성', 100]],
}
// 가격 정책 표는 요금 정본(app/data/pricing.ts)에서 만든다 — 월간 = 월 요금, 연간 = 월 요금 × 12
export const PRICE_POLICY: AdminTable = {
  columns: ['기간', '상품', '표시 가격', '실결제 금액', '충전 크레딧'],
  rows: (['월간', '연간'] as const).flatMap(period => PRICING_PLANS.map((p) => {
    const m = period === '연간' ? 12 : 1
    return [period, p.name, `₩${fmtPrice(p.price * m)}`, fmtPrice(p.price * m), fmtPrice(p.credits * m)]
  })),
}

export const PAID_SUM: AdminTable = {
  columns: ['이메일', '총 결제금액', '결제 횟수'],
  rows: [['hong@example.com', '₩59,700', 3], ['lee@example.com', '₩119,000', 1]],
}
export const PAID_DETAIL: AdminTable = {
  columns: ['이메일', '결제 유형', '충전 크레딧', '결제금액', '처리 일시', '처리 상태'],
  rows: [
    ['hong@example.com', '카드', '2,200', '₩19,900', '2026-12-18 10:00', '성공'],
    ['lee@example.com', '카드', '12,000', '₩119,000', '2026-12-01 09:30', '성공'],
  ],
}

export const TOOL_USAGE: AdminTable = {
  columns: ['이메일', '총 생성 건수', '총 사용 크레딧'],
  rows: [['hong@example.com', 128, '4,520'], ['lee@example.com', 342, '12,800'], ['kim@example.com', 3, 30]],
}

export const NOTICES: AdminTable = {
  columns: ['제목', '상태', '등록일'],
  rows: [['서비스 점검 안내', '게시', '2026-12-15'], ['웰컴 크레딧 안내', '게시', '2026-12-10']],
}

export const POPUPS: AdminTable = {
  columns: ['제목', '활성', '시작 일시 (KST)', '종료 일시 (KST)'],
  rows: [['연말 프로모션', '활성', '2026-12-20 00:00', '2026-12-31 23:59']],
}

export const ALERT_RECIPIENTS: { account: string, kind: string, removable: boolean }[] = [
  { account: 'admin@example.com', kind: '관리자 · 자동', removable: false },
  { account: 'hong@example.com', kind: '추가', removable: true },
]

export const BLOCKING_MODES = ['열기', '대기자 등록', '숨김'] as const

export const FUNNEL: AdminTable = {
  columns: ['단계', '건수', '사람 수'],
  rows: [['카드 클릭', 320, 210], ['프로젝트 생성', 180, 140], ['생성 시도', 150, 110], ['출력 도달', 120, 95], ['영상 생성', 80, 60]],
}
export const MODEL_GEN: AdminTable = {
  columns: ['모델', '시도', '성공', '시간 초과', '오류', '성공률', '대기 중간값', '대기 최대'],
  rows: [['Seedance', 90, 82, 3, 5, '91%', '42초', '180초'], ['Wan', 60, 55, 2, 3, '92%', '38초', '150초']],
}

// 공급사 연결: 최근 24시간 1칸 = 1시간 (true = 연결됨)
export const PROVIDERS: { name: string, status: string, latency: string, checked: string, lastOk: string, hours: boolean[], tools: string, official: string }[] = [
  { name: 'Replicate', status: '연결됨', latency: '320ms', checked: '14:00', lastOk: '14:00', hours: Array(24).fill(true), tools: '영상 생성', official: '정상' },
  { name: 'fal.ai', status: '연결됨', latency: '410ms', checked: '14:00', lastOk: '14:00', hours: Array(24).fill(true), tools: '이미지 생성', official: '정상' },
]
export const REQUEST_FILTERS = ['전체', '실패', '생성 중', '성공'] as const
export const REQUESTS: { start: string, status: '성공' | '실패' | '생성 중', model: string, provider: string, took: string, credit: number, id: string }[] = [
  { start: '14:02', status: '성공', model: 'Seedance', provider: 'Replicate', took: '45초', credit: 100, id: 'gen_mock_001' },
  { start: '13:58', status: '실패', model: 'Wan', provider: 'fal.ai', took: '12초', credit: 0, id: 'gen_mock_002' },
]

export const FRAUD: AdminTable = {
  columns: ['이메일', '탐지 사유', '상태', '탐지일'],
  rows: [['suspicious@example.com', '다중 계정 의심', '검토 중', '2026-12-19']],
}
