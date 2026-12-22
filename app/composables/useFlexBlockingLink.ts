// Flex Board(41) ↔ Blocking Board(42) 연동 상태 (프로토타입 목업).
// /service 셸은 화면 이동 시 쿼리를 s/device/lang/article로만 유지하므로
// 연동 정보는 URL이 아니라 Nuxt useState(같은 SPA 세션 공유)로 넘긴다.
// 서버 저장·동기화는 운영 연동 몫이다. 프로젝트 연결(FB-B07)은 localStorage에
// 저장해 새로고침 후에도 유지되는 목업으로 구현했고, 장면 패키지 시간 계산
// (FB-F04)과 보내기 검사(FB-F05·W2-UI04)는 실제 로직으로 동작한다.
export interface FlexBlockingLink {
  /** Flex CUT의 안정 id (드래그 순서와 무관) */
  cutId: number
  /** 보낼 당시 표시 번호 (CUT 3 등) */
  cutNumber: number
  /** 컷 설명 — Flex에서 넘어오고 Blocking 인스펙터에서 고칠 수 있다 */
  desc: string
  /** 카메라 요약 — 예: 카메라 1 · 미디엄 투샷 · 아이레벨 */
  camera: string
  /** 인물 위치 요약 — 예: 주인공 창가 좌석 · 상대 맞은편 */
  people: string
  /** Blocking에서 동선·카메라를 확정했는지 */
  confirmed: boolean
  /** 동기화 표시 문구 */
  sync: string
}

// CUT별 기본 카메라·인물 위치 (Flex 카드 설명과 짝을 맞춘 목업 값)
// CUT 3 값이 기본값(연동 초기 상태·미등록 컷 폴백)이라 상수로 분리한다.
const DEFAULT_CUT_BLOCKING = { camera: '카메라 1 · 미디엄 투샷 · 아이레벨', people: '주인공 창가 좌석 · 상대 맞은편' }
export const FLEX_CUT_BLOCKING: Record<number, { camera: string; people: string }> = {
  1: { camera: '카메라 1 · 미디엄 · 아이레벨', people: '주인공 창가 좌석' },
  2: { camera: '카메라 2 · 와이드 · 아이레벨', people: '상대 문 앞 · 주인공 창가 좌석' },
  3: DEFAULT_CUT_BLOCKING,
  4: { camera: '카메라 3 · 클로즈업 · 아이레벨', people: '주인공 창가 좌석' },
  5: { camera: '카메라 4 · 클로즈업 · 아이레벨', people: '상대 맞은편 좌석' },
  6: { camera: '카메라 2 · 와이드 · 하이앵글', people: '주인공·상대 창가 나란히' },
}

export function useFlexBlockingLink() {
  return useState<FlexBlockingLink>('flex-blocking-link', () => ({
    cutId: 3,
    cutNumber: 3,
    desc: '두 사람이 마주 앉은 미디엄 투샷, 침묵이 흐른다',
    camera: DEFAULT_CUT_BLOCKING.camera,
    people: DEFAULT_CUT_BLOCKING.people,
    confirmed: false,
    sync: '동기화됨',
  }))
}

/** Flex(41)에서 선택한 CUT을 Blocking(42)으로 보낼 때 연동 상태를 채운다. */
export function sendCutToBlocking(
  link: FlexBlockingLink,
  cut: { id: number; desc: string },
  displayNumber: number,
) {
  const base = FLEX_CUT_BLOCKING[cut.id] ?? DEFAULT_CUT_BLOCKING
  link.cutId = cut.id
  link.cutNumber = displayNumber
  link.desc = cut.desc
  link.camera = base.camera
  link.people = base.people
  link.confirmed = false
  link.sync = '동기화됨'
}

// ---- 장면 패키지 시간 계산 (FB-F04) ----
export interface ScenePackageItem {
  cutId: number
  durationSec: number | null
  startSec: number
  endSec: number
}
export interface ScenePackage {
  items: ScenePackageItem[]
  totalSec: number
  missingLengthIds: number[]
}

/** 컷 길이(durationSec)를 누적해 시작·종료 시각과 총 길이를 계산한다. */
export function buildScenePackage(cuts: { id: number; durationSec?: number | null }[]): ScenePackage {
  let cursor = 0
  const missingLengthIds: number[] = []
  const items = cuts.map((cut) => {
    const durationSec = typeof cut.durationSec === 'number' && cut.durationSec > 0 ? cut.durationSec : null
    if (durationSec === null) missingLengthIds.push(cut.id)
    const item = { cutId: cut.id, durationSec, startSec: cursor, endSec: cursor + (durationSec ?? 0) }
    cursor = item.endSec
    return item
  })
  return { items, totalSec: cursor, missingLengthIds }
}

export interface ScenePackageCheck { errors: string[]; warnings: string[] }

/** 보내기 검사 (FB-F05·W2-UI04): 길이 없음은 차단(오류), 4~30초 밖은 경고. */
export function validateScenePackage(pkg: ScenePackage, selectedShotSec?: number): ScenePackageCheck {
  const errors: string[] = []
  const warnings: string[] = []
  if (pkg.missingLengthIds.length)
    errors.push(`길이가 비어 있는 컷이 있어요. CUT ${pkg.missingLengthIds.join(', ')} 길이를 먼저 정해주세요.`)
  if (pkg.totalSec < 4 || pkg.totalSec > 30)
    warnings.push(`장면 패키지 총 길이가 ${pkg.totalSec}초예요. 4~30초 사이를 권장해요.`)
  if (selectedShotSec !== undefined && (selectedShotSec < 4 || selectedShotSec > 30))
    warnings.push(`선택한 샷 길이가 ${selectedShotSec}초예요. 4~30초 사이를 권장해요.`)
  return { errors, warnings }
}

// ---- 프로젝트 1:1 연결 저장 (FB-B07) ----
// Flex 프로젝트 ↔ Blocking 프로젝트 연결을 저장한다. 서버 저장은 운영 연동
// 몫이라 프로토타입에서는 localStorage로 유지한다.
export interface FlexBlockingProjectLink {
  flexProjectId: string
  blockingProjectId: string
  linkedAt: string
  /** 보낼 때의 Flex 프로젝트 이름 — Blocking 헤더 배지 호버에 표시 */
  flexProjectName?: string
  /** 보낼 때의 컷 목록 — Blocking 위쪽 연결 띠(UI1219-P0-01)에 그린다 */
  cuts?: { id: number, sec: number }[]
}
/** 연결 띠 기본 컷 목록 (Blocking 목록의 Flex 연결 견본 프로젝트용) */
export const FLEX_SAMPLE_CUTS = [3, 2.5, 3.5, 2, 2.5, 3].map((sec, i) => ({ id: i + 1, sec }))
const PROJECT_LINK_KEY = 'xconda-flex-blocking-project-link'

export function useFlexBlockingProjectLink() {
  return useState<FlexBlockingProjectLink | null>('flex-blocking-project-link', () => {
    if (import.meta.client) {
      try {
        const raw = localStorage.getItem(PROJECT_LINK_KEY)
        if (raw) return JSON.parse(raw) as FlexBlockingProjectLink
      } catch { /* 저장값이 깨졌으면 미연결로 시작 */ }
    }
    return null
  })
}

/** Flex(41)의 지금 컷 목록 — 보낸 뒤 바뀌었는지 Blocking(42)이 비교한다 */
export function useFlexCurrentCuts() {
  return useState<{ id: number, sec: number }[] | null>('flex-current-cuts', () => null)
}

/** 보낸 컷 목록과 지금 컷 목록이 다른지 (순서·길이·개수) */
export function flexCutsChanged(sent?: { id: number, sec: number }[], now?: { id: number, sec: number }[] | null) {
  if (!sent?.length || !now?.length) return false
  return sent.length !== now.length || sent.some((c, i) => c.id !== now[i]?.id || c.sec !== now[i]?.sec)
}

/** Flex(41)에서 보내기를 눌러 Blocking(42)으로 막 넘어왔는지 — 무대를 바로 연다 */
export function useFlexBlockingArrive() {
  return useState<boolean>('flex-blocking-arrive', () => false)
}

export function saveFlexBlockingProjectLink(link: FlexBlockingProjectLink | null) {
  if (!import.meta.client) return
  try {
    if (link) localStorage.setItem(PROJECT_LINK_KEY, JSON.stringify(link))
    else localStorage.removeItem(PROJECT_LINK_KEY)
  } catch { /* 저장 실패해도 화면 상태는 유지 */ }
}
