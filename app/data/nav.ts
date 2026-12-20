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
