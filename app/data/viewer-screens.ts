// 1208 화면 레지스트리 — /1208 핸드오프 뷰어와 /service 프로토타입이 공유한다.
// 화면 파일 자체는 건드리지 않는다. API·백엔드·로직 없음 (정적 목업).
import type { Component } from 'vue'
import Pc01 from '~/components/viewer-1208/pc-01.vue'
import Pc02 from '~/components/viewer-1208/pc-02.vue'
import Pc03 from '~/components/viewer-1208/pc-03.vue'
import Pc04 from '~/components/viewer-1208/pc-04.vue'
import Pc05 from '~/components/viewer-1208/pc-05.vue'
import Pc06 from '~/components/viewer-1208/pc-06.vue'
import Pc07 from '~/components/viewer-1208/pc-07.vue'
import Pc08 from '~/components/viewer-1208/pc-08.vue'
import Pc09 from '~/components/viewer-1208/pc-09.vue'
import Pc10 from '~/components/viewer-1208/pc-10.vue'
import Pc11 from '~/components/viewer-1208/pc-11.vue'
import Pc12 from '~/components/viewer-1208/pc-12.vue'
import Pc13 from '~/components/viewer-1208/pc-13.vue'
import Pc14 from '~/components/viewer-1208/pc-14.vue'
import Pc15 from '~/components/viewer-1208/pc-15.vue'
import Pc16 from '~/components/viewer-1208/pc-16.vue'
import Pc17 from '~/components/viewer-1208/pc-17.vue'
import Pc18 from '~/components/viewer-1208/pc-18.vue'
import Pc19 from '~/components/viewer-1208/pc-19.vue'
import Pc20 from '~/components/viewer-1208/pc-20.vue'
import Pc21 from '~/components/viewer-1208/pc-21.vue'
import Pc22 from '~/components/viewer-1208/pc-22.vue'
import Pc23 from '~/components/viewer-1208/pc-23.vue'
import Pc24 from '~/components/viewer-1208/pc-24.vue'
import Pc25 from '~/components/viewer-1208/pc-25.vue'
import Pc26 from '~/components/viewer-1208/pc-26.vue'
import Pc27 from '~/components/viewer-1208/pc-27.vue'
import Pc28 from '~/components/viewer-1208/pc-28.vue'
import Pc29 from '~/components/viewer-1208/pc-29.vue'
import Pc30 from '~/components/viewer-1208/pc-30.vue'
import Pc31 from '~/components/viewer-1208/pc-31.vue'
import Pc32 from '~/components/viewer-1208/pc-32.vue'
import Pc33 from '~/components/viewer-1208/pc-33.vue'
import Pc34 from '~/components/viewer-1208/pc-34.vue'
import Pc35 from '~/components/viewer-1208/pc-35.vue'
import Pc36 from '~/components/viewer-1208/pc-36.vue'
import Pc37 from '~/components/viewer-1208/pc-37.vue'
import Pc38 from '~/components/viewer-1208/pc-38.vue'
import Pc39 from '~/components/viewer-1208/pc-39.vue'
import Pc40 from '~/components/viewer-1208/pc-40.vue'
import Pc41 from '~/components/viewer-1208/pc-41.vue'
import Pc42 from '~/components/viewer-1208/pc-42.vue'
import Pc43 from '~/components/viewer-1208/pc-43.vue'
import Pc44 from '~/components/viewer-1208/pc-44.vue'
import Pc45 from '~/components/viewer-1208/pc-45.vue'
import Pc46 from '~/components/viewer-1208/pc-46.vue'
import Pc47 from '~/components/viewer-1208/pc-47.vue'

export type Device = 'pc' | 'ta' | 'mo'
// 화면 수 정본. 47 = 어드민(서비스 안 한 페이지, 2026-12-20).
export const SCREEN_COUNT = 47

export const FRAME_W: Record<Device, number> = { pc: 1440, ta: 768, mo: 390 }
export const FRAME_H: Record<Device, number> = { pc: 890, ta: 1024, mo: 844 }

export function screenId(device: Device, n: number): string {
  const prefix = device === 'pc' ? 'screen-' : device === 'ta' ? 'screen-ta-' : 'mo-'
  return prefix + String(n).padStart(2, '0')
}

export const knownIds = new Set<string>()
for (let n = 1; n <= SCREEN_COUNT; n++) {
  knownIds.add(screenId('pc', n))
  knownIds.add(screenId('ta', n))
  knownIds.add(screenId('mo', n))
}

// '#screen-13' / '#screen-ta-13' / '#mo-13' -> 13 (기기 무관). 그 외 -> null.
export function parseScreenId(id: string): number | null {
  const m = id.match(/^(?:screen-ta-|screen-|mo-)(\d+)$/)
  if (!m) return null
  const n = parseInt(m[1] ?? '', 10)
  return n >= 1 && n <= SCREEN_COUNT ? n : null
}

export interface ScreenEntry { n: number; title: string; comp: Component }

// 기준 목록 하나에서 기기별 목록을 파생한다. 화면 번호는 기기 공통 정본이다
// (2026-12-19 Cha 지적: 화면 대응 잘못됨 — 같은 s 번호가 기기마다 다른 화면이면
// 링크·시트 대응표가 어긋난다). 모바일 파일 번호는 피그마 원본 순서를 파일명에
// 남긴 것뿐이고, 어느 파일이 어느 정본 화면인지는 아래 mo 배정이 정본이다.
// 예: s=20 요금제는 PC Pc20·모바일 Mo12, s=24 가이드는 Pc24·Mo20.
interface ScreenDef { n: number; title: string; pc: Component }

const screenDefs: ScreenDef[] = [
  { n: 1, title: "S-00 랜딩(로그인 전)", pc: Pc01 },
  { n: 2, title: "가입 창(가입 후 영상 만들기로)", pc: Pc02 },
  { n: 3, title: "로그인 후 홈", pc: Pc03 },
  { n: 4, title: "공통 메뉴(스튜디오 ▾ 열림)", pc: Pc04 },
  { n: 5, title: "프로필 메뉴", pc: Pc05 },
  { n: 6, title: "S-30 스튜디오", pc: Pc06 },
  { n: 7, title: "S-36 캐릭터 시트(차기)", pc: Pc07 },
  { n: 8, title: "S-38 배경 시트(차기)", pc: Pc08 },
  { n: 9, title: "S-14 Turn", pc: Pc09 },
  { n: 10, title: "S-15 이미지 생성", pc: Pc10 },
  { n: 11, title: "S-15 이미지 결과 편집 탭", pc: Pc11 },
  { n: 12, title: "이미지 도구", pc: Pc12 },
  { n: 13, title: "S-16 영상 생성(길이 선택 전)", pc: Pc13 },
  { n: 14, title: "S-16 영상 생성(5초 선택 후)", pc: Pc14 },
  { n: 15, title: "S-16 조직 결제 보류", pc: Pc15 },
  { n: 16, title: "영상 다듬기(이어서 › 립싱크·업스케일)", pc: Pc16 },
  { n: 17, title: "오디오", pc: Pc17 },
  { n: 18, title: "S-17 라이브러리(생성 기록)", pc: Pc18 },
  { n: 19, title: "S-17 라이브러리(에셋)", pc: Pc19 },
  { n: 20, title: "S-04 요금제", pc: Pc20 },
  { n: 21, title: "S-04 결제 확인 창", pc: Pc21 },
  { n: 22, title: "커뮤니티", pc: Pc22 },
  { n: 23, title: "허브(외부 링크)", pc: Pc23 },
  { n: 24, title: "튜토리얼 · 홈(스튜디오)", pc: Pc24 },
  { n: 25, title: "튜토리얼 · 영상 길이 고르기", pc: Pc25 },
  { n: 26, title: "튜토리얼 · 영상 생성 전 점검", pc: Pc26 },
  { n: 27, title: "튜토리얼 · 영상 생성 버튼", pc: Pc27 },
  { n: 28, title: "튜토리얼 · 이미지 편집 바로 적용", pc: Pc28 },
  { n: 29, title: "튜토리얼 · 프로젝트 폴더", pc: Pc29 },
  { n: 30, title: "튜토리얼 · 스튜디오 시작할 곳", pc: Pc30 },
  { n: 31, title: "S-17 라이브러리 — 첫 생성 기록 없음", pc: Pc31 },
  { n: 32, title: "S-17 라이브러리 — 에셋 검색 결과 없음", pc: Pc32 },
  { n: 33, title: "S-17 라이브러리 — 생성 기록 불러오기 실패", pc: Pc33 },
  { n: 34, title: "S-16 영상 생성 — 대기 중", pc: Pc34 },
  { n: 35, title: "S-16 영상 생성 — 생성 중", pc: Pc35 },
  { n: 36, title: "S-16 영상 생성 — 최종 생성 크레딧 부족", pc: Pc36 },
  { n: 37, title: "S-04 결제 — 승인 실패", pc: Pc37 },
  { n: 38, title: "S-16 영상 생성 — 삭제 확인", pc: Pc38 },
  { n: 39, title: "S-16 영상 생성 — 생성 완료", pc: Pc39 },
  { n: 40, title: "S-16 영상 생성 — 삭제 완료", pc: Pc40 },
  { n: 41, title: "Flex Board", pc: Pc41 },
  { n: 42, title: "Blocking Board", pc: Pc42 },
  { n: 43, title: "MCP 소개", pc: Pc43 },
  { n: 44, title: "MCP 연결 관리", pc: Pc44 },
  { n: 45, title: "워크스페이스", pc: Pc45 },
  { n: 46, title: "Enterprise·워크스페이스 이용 신청", pc: Pc46 },
  { n: 47, title: "어드민", pc: Pc47 },
]

export const pcScreens: ScreenEntry[] = screenDefs.map(d => ({ n: d.n, title: d.title, comp: d.pc }))
export const taScreens: ScreenEntry[] = pcScreens // 태블릿 전용 화면 삭제 (Cha 2026-12-19): PC 반응형
export const moScreens: ScreenEntry[] = pcScreens // 모바일 전용 화면 삭제 (Cha 2026-12-19): PC 반응형

export function screensFor(device: Device): ScreenEntry[] {
  return pcScreens
}

export function findScreenEntry(device: Device, n: number): ScreenEntry | undefined {
  return screensFor(device)[n - 1]
}

export function screenTitleById(sid: string): string {
  const n = parseScreenId(sid)
  if (!n) return '프로젝트 홈'
  const list = pcScreens
  return list[n - 1]?.title || '프로젝트 홈'
}
