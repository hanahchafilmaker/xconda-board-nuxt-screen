// 사이드 메뉴 정본 (IA v0.9, Cha 2026-12-17).
// PC 사이드바·태블릿 가로 스트립(XSideNav)과 서비스 셸(service.vue)이
// 모두 이 목록 하나를 쓴다. 메뉴 항목을 바꾸려면 여기만 고친다.
// - top: 분류 없이 바로 보이는 항목
// - head: 분류 제목. visible = 더보기 없이 보이는 항목 수
// - mode: 셸이 해당 화면을 열 때 고를 모드(goTo 세 번째 인자)
export type SideNavItem = { label: string, screen?: number, tool?: string, mode?: string }
export type SideNavSection =
  | { top: SideNavItem }
  | { head: string, visible: number, items: SideNavItem[] }

export const SIDE_NAV: SideNavSection[] = [
  { top: { label: '프로젝트', screen: 18 } },
  { head: '스튜디오', visible: 0, items: [] },
  { head: '이미지', visible: 3, items: [
    { label: '준비·시트', screen: 7, mode: 'character' },
    { label: '제작·이미지 생성', screen: 10, mode: 'generate' },
    { label: '다듬기·이미지 다듬기', screen: 12, mode: 'face-swap' },
  ] },
  { head: '영상', visible: 4, items: [
    { label: '플렉스보드', screen: 41, mode: 'flex' },
    { label: '블로킹보드', screen: 42, mode: 'blocking' },
    { label: '제작·영상', screen: 13, mode: 'general' },
    { label: '다듬기', screen: 16, mode: 'cine-grade' },
  ] },
  { top: { label: '라이브러리', screen: 19 } },
  { head: '커뮤니티', visible: 1, items: [
    { label: '밈', screen: 22 },
  ] },
]

/** 프로젝트 개수 표시용 기본값 (목업) */
export const SIDE_NAV_PROJECT_COUNT = 29

/** 화면 번호 → 기기별 앵커 (#screen-07 · #screen-ta-07) */
export function sideNavHref(screen: number | undefined, device: 'pc' | 'ta' = 'pc'): string {
  if (!screen) return '#'
  const n = String(screen).padStart(2, '0')
  return device === 'ta' ? `#screen-ta-${n}` : `#screen-${n}`
}

// ── 서비스 셸 틀 (헤더·햄버거·계정 메뉴·푸터) 정본 (2026-12-21) ──────────────
// components/shell/ServiceHeader.vue·ServiceFooter.vue가 이 목록을 그린다.
// 메뉴 항목을 바꾸려면 여기만 고친다. label은 한국어 원문(번역 키)이고,
// raw: true면 번역하지 않는다(Q&A·MCP 같은 고유 표기).
export const HUB_URL = 'https://hub.xconda.ai'
export type ShellLink = {
  label: string
  screen?: number
  href?: string
  action?: 'qna' | 'trial'
  raw?: boolean
  cls?: string
}

// PC 상단 주 메뉴: 스튜디오 ▾(드롭다운, data/studio.ts) 다음에 이 순서로.
// 체험하기는 랜딩 CTA와 중복이라 헤더에서 뺀다 (Cha 2026-12-19 메뉴 축소).
export const TOP_NAV: ShellLink[] = [
  { label: '가이드', screen: 24 },
  { label: '허브', href: HUB_URL },
  { label: 'MCP', screen: 43, raw: true },
  { label: '워크스페이스', screen: 45 },
  { label: '요금제', screen: 20 },
  { label: 'Q&A', action: 'qna', raw: true, cls: 'service-topnav-qna' },
]

// 좁은 폭 햄버거(≡) 메뉴: 맨 위 "제작"(도구 찾기 + 스튜디오 6화면) 다음에 이 묶음.
// Q&A·가입은 헤더에도 있고, 프로젝트는 라이브러리(18)와 같은 화면이라 뺀다 (Cha 2026-12-19).
export const MOBILE_MENU: { head: string, links: ShellLink[] }[] = [
  { head: '내 공간', links: [{ label: '라이브러리', screen: 18 }, { label: '워크스페이스', screen: 45 }] },
  { head: '둘러보기', links: [
    { label: '커뮤니티', screen: 22 },
    { label: '체험하기', action: 'trial', cls: 'service-mo-trial' },
    { label: '가이드', screen: 24 },
    { label: '허브', href: HUB_URL },
  ] },
  { head: '서비스', links: [
    { label: 'Q&A', action: 'qna', raw: true, cls: 'service-mo-qna' },
    { label: 'MCP', screen: 43, raw: true },
    { label: '요금제', screen: 20 },
  ] },
]

// 계정 메뉴 (썸네일 클릭). 개인일 때만 "내 계정" 묶음과 로그아웃이 보인다.
export const ACCOUNT_MENU = {
  personal: [
    { head: '내 계정', links: [{ label: '프로젝트', screen: 18 }, { label: '어드민', screen: 47 }] },
    { head: '', links: [{ label: '로그아웃', screen: 1 }] },
  ],
  org: [
    { head: '조직 · 큐브베리', links: [{ label: '워크스페이스', screen: 45 }] },
  ],
} satisfies Record<'personal' | 'org', { head: string, links: ShellLink[] }[]>

// 공통 푸터: 회사 정보(왼쪽) + 링크 열(오른쪽). Flex(41)·Blocking(42) 무대 화면에는 넣지 않는다.
export const FOOTER_COMPANY_LINES = [
  'Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee · 사업자등록번호 480-88-03079 · 통신판매업 2026-광주동구-0289',
  '전남광주통합특별시 동구 충장로 69-12, 2층 (충장로3가) (61482) · +82-70-8095-2302 · cubeberry@cuberry.kr · 업무 시간 10:00~17:00(한국 시간)',
  'Xconda는 주식회사 큐브베리가 개발·운영합니다.',
]
export const FOOTER_COLUMNS: { head: string, links: ShellLink[] }[] = [
  { head: '회사', links: [{ label: '회사 소개', href: 'https://www.xconda.ai/' }] },
  { head: '커뮤니티', links: [{ label: '커뮤니티 갤러리', screen: 22 }] },
  { head: '어드민', links: [{ label: '어드민', screen: 47 }] },
  { head: '약관 및 정책', links: [
    { label: '이용약관', href: 'https://www.xconda.ai/legal/terms' },
    { label: '개인정보처리방침', href: 'https://www.xconda.ai/legal/privacy' },
    { label: '환불정책', href: 'https://www.xconda.ai/legal/refund' },
  ] },
]

// 링크 주소: 화면 번호는 기기별 접두어(#screen-NN / #screen-ta-NN / #mo-NN)로, 동작(Q&A 등)은 '#'.
export function shellHref(link: ShellLink, prefix: string): string {
  if (link.href) return link.href
  if (link.screen) return `${prefix}${String(link.screen).padStart(2, '0')}`
  return '#'
}
