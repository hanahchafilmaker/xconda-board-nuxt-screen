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
import Ta01 from '~/components/viewer-1208/ta-01.vue'
import Ta02 from '~/components/viewer-1208/ta-02.vue'
import Ta03 from '~/components/viewer-1208/ta-03.vue'
import Ta04 from '~/components/viewer-1208/ta-04.vue'
import Ta05 from '~/components/viewer-1208/ta-05.vue'
import Ta06 from '~/components/viewer-1208/ta-06.vue'
import Ta07 from '~/components/viewer-1208/ta-07.vue'
import Ta08 from '~/components/viewer-1208/ta-08.vue'
import Ta09 from '~/components/viewer-1208/ta-09.vue'
import Ta10 from '~/components/viewer-1208/ta-10.vue'
import Ta11 from '~/components/viewer-1208/ta-11.vue'
import Ta12 from '~/components/viewer-1208/ta-12.vue'
import Ta13 from '~/components/viewer-1208/ta-13.vue'
import Ta14 from '~/components/viewer-1208/ta-14.vue'
import Ta15 from '~/components/viewer-1208/ta-15.vue'
import Ta16 from '~/components/viewer-1208/ta-16.vue'
import Ta17 from '~/components/viewer-1208/ta-17.vue'
import Ta18 from '~/components/viewer-1208/ta-18.vue'
import Ta19 from '~/components/viewer-1208/ta-19.vue'
import Ta20 from '~/components/viewer-1208/ta-20.vue'
import Ta21 from '~/components/viewer-1208/ta-21.vue'
import Ta22 from '~/components/viewer-1208/ta-22.vue'
import Ta23 from '~/components/viewer-1208/ta-23.vue'
import Ta24 from '~/components/viewer-1208/ta-24.vue'
import Ta25 from '~/components/viewer-1208/ta-25.vue'
import Ta26 from '~/components/viewer-1208/ta-26.vue'
import Ta27 from '~/components/viewer-1208/ta-27.vue'
import Ta28 from '~/components/viewer-1208/ta-28.vue'
import Ta29 from '~/components/viewer-1208/ta-29.vue'
import Ta30 from '~/components/viewer-1208/ta-30.vue'
import Ta31 from '~/components/viewer-1208/ta-31.vue'
import Ta32 from '~/components/viewer-1208/ta-32.vue'
import Ta33 from '~/components/viewer-1208/ta-33.vue'
import Ta34 from '~/components/viewer-1208/ta-34.vue'
import Ta35 from '~/components/viewer-1208/ta-35.vue'
import Ta36 from '~/components/viewer-1208/ta-36.vue'
import Ta37 from '~/components/viewer-1208/ta-37.vue'
import Ta38 from '~/components/viewer-1208/ta-38.vue'
import Ta39 from '~/components/viewer-1208/ta-39.vue'
import Ta40 from '~/components/viewer-1208/ta-40.vue'
import Ta41 from '~/components/viewer-1208/ta-41.vue'
import Ta42 from '~/components/viewer-1208/ta-42.vue'
import Ta43 from '~/components/viewer-1208/ta-43.vue'
import Ta44 from '~/components/viewer-1208/ta-44.vue'
import Ta45 from '~/components/viewer-1208/ta-45.vue'
import Ta46 from '~/components/viewer-1208/ta-46.vue'
import Mo01 from '~/components/viewer-1208/mo-01.vue'
import Mo02 from '~/components/viewer-1208/mo-02.vue'
import Mo03 from '~/components/viewer-1208/mo-03.vue'
import Mo04 from '~/components/viewer-1208/mo-04.vue'
import Mo05 from '~/components/viewer-1208/mo-05.vue'
import Mo06 from '~/components/viewer-1208/mo-06.vue'
import Mo07 from '~/components/viewer-1208/mo-07.vue'
import Mo08 from '~/components/viewer-1208/mo-08.vue'
import Mo09 from '~/components/viewer-1208/mo-09.vue'
import Mo10 from '~/components/viewer-1208/mo-10.vue'
import Mo11 from '~/components/viewer-1208/mo-11.vue'
import Mo12 from '~/components/viewer-1208/mo-12.vue'
import Mo13 from '~/components/viewer-1208/mo-13.vue'
import Mo14 from '~/components/viewer-1208/mo-14.vue'
import Mo15 from '~/components/viewer-1208/mo-15.vue'
import Mo16 from '~/components/viewer-1208/mo-16.vue'
import Mo17 from '~/components/viewer-1208/mo-17.vue'
import Mo18 from '~/components/viewer-1208/mo-18.vue'
import Mo19 from '~/components/viewer-1208/mo-19.vue'
import Mo20 from '~/components/viewer-1208/mo-20.vue'
import Mo21 from '~/components/viewer-1208/mo-21.vue'
import Mo22 from '~/components/viewer-1208/mo-22.vue'
import Mo23 from '~/components/viewer-1208/mo-23.vue'
import Mo24 from '~/components/viewer-1208/mo-24.vue'
import Mo25 from '~/components/viewer-1208/mo-25.vue'
import Mo26 from '~/components/viewer-1208/mo-26.vue'
import Mo27 from '~/components/viewer-1208/mo-27.vue'
import Mo28 from '~/components/viewer-1208/mo-28.vue'
import Mo29 from '~/components/viewer-1208/mo-29.vue'
import Mo30 from '~/components/viewer-1208/mo-30.vue'
import Mo31 from '~/components/viewer-1208/mo-31.vue'
import Mo32 from '~/components/viewer-1208/mo-32.vue'
import Mo33 from '~/components/viewer-1208/mo-33.vue'
import Mo34 from '~/components/viewer-1208/mo-34.vue'
import Mo35 from '~/components/viewer-1208/mo-35.vue'
import Mo36 from '~/components/viewer-1208/mo-36.vue'
import Mo37 from '~/components/viewer-1208/mo-37.vue'
import Mo38 from '~/components/viewer-1208/mo-38.vue'
import Mo39 from '~/components/viewer-1208/mo-39.vue'
import Mo40 from '~/components/viewer-1208/mo-40.vue'
import Mo41 from '~/components/viewer-1208/mo-41.vue'
import Mo42 from '~/components/viewer-1208/mo-42.vue'
import Mo43 from '~/components/viewer-1208/mo-43.vue'
import Mo44 from '~/components/viewer-1208/mo-44.vue'
import Mo45 from '~/components/viewer-1208/mo-45.vue'
import Mo46 from '~/components/viewer-1208/mo-46.vue'

export type Device = 'pc' | 'ta' | 'mo'
export const FRAME_W: Record<Device, number> = { pc: 1440, ta: 768, mo: 390 }
export const FRAME_H: Record<Device, number> = { pc: 890, ta: 1024, mo: 844 }

export function screenId(device: Device, n: number): string {
  const prefix = device === 'pc' ? 'screen-' : device === 'ta' ? 'screen-ta-' : 'mo-'
  return prefix + String(n).padStart(2, '0')
}

export const knownIds = new Set<string>()
for (let n = 1; n <= 46; n++) {
  knownIds.add(screenId('pc', n))
  knownIds.add(screenId('ta', n))
  knownIds.add(screenId('mo', n))
}

// '#screen-13' / '#screen-ta-13' / '#mo-13' -> 13 (기기 무관). 그 외 -> null.
export function parseScreenId(id: string): number | null {
  const m = id.match(/^(?:screen-ta-|screen-|mo-)(\d+)$/)
  if (!m) return null
  const n = parseInt(m[1] ?? '', 10)
  return n >= 1 && n <= 46 ? n : null
}

export interface ScreenEntry { n: number; title: string; comp: Component }

// 기준 목록 하나에서 기기별 목록을 파생한다 (기기별 목록 통합 완료).
// PC·태블릿은 01~46 번호·제목이 전부 같고, 41~46은 모바일도 제목이 같다.
// 모바일 01~40은 피그마 모바일 원본 순서(홈→메뉴→스튜디오→도구→프로젝트→
// 요금→워크스페이스→더보기)를 유지해 같은 번호가 다른 화면이라 moTitle로
// 따로 둔다 — 제목 불일치는 의도된 차이이며, 대응 관계는
// docs/screen-alignment-20261212.md 정렬표에 고정돼 있다. 번호를 PC에 맞추면
// 모바일 원본 순서와 하단 내비 흐름이 깨진다.
interface ScreenDef { n: number; title: string; moTitle?: string; pc: Component; ta: Component; mo: Component }

const screenDefs: ScreenDef[] = [
  { n: 1, title: "S-00 랜딩(로그인 전)", moTitle: "S-00 홈(로그인 전)", pc: Pc01, ta: Ta01, mo: Mo01 },
  { n: 2, title: "가입 창(가입 후 영상 만들기로)", moTitle: "메뉴", pc: Pc02, ta: Ta02, mo: Mo02 },
  { n: 3, title: "로그인 후 홈", moTitle: "S-30 스튜디오", pc: Pc03, ta: Ta03, mo: Mo03 },
  { n: 4, title: "공통 메뉴(스튜디오 ▾ 열림)", moTitle: "S-14 Turn", pc: Pc04, ta: Ta04, mo: Mo04 },
  { n: 5, title: "프로필 메뉴", moTitle: "S-15 이미지 생성", pc: Pc05, ta: Ta05, mo: Mo05 },
  { n: 6, title: "S-30 스튜디오", moTitle: "S-16 영상 생성(길이 선택 전)", pc: Pc06, ta: Ta06, mo: Mo06 },
  { n: 7, title: "S-36 캐릭터 시트(차기)", moTitle: "S-16 영상 생성(실행 가능)", pc: Pc07, ta: Ta07, mo: Mo07 },
  { n: 8, title: "S-38 배경 시트(차기)", moTitle: "S-16 결과 카드", pc: Pc08, ta: Ta08, mo: Mo08 },
  { n: 9, title: "S-14 Turn", moTitle: "영상 다듬기", pc: Pc09, ta: Ta09, mo: Mo09 },
  { n: 10, title: "S-15 이미지 생성", moTitle: "오디오", pc: Pc10, ta: Ta10, mo: Mo10 },
  { n: 11, title: "S-15 이미지 결과 편집 탭", moTitle: "S-17 프로젝트(생성 기록)", pc: Pc11, ta: Ta11, mo: Mo11 },
  { n: 12, title: "이미지 도구", moTitle: "S-04 요금제", pc: Pc12, ta: Ta12, mo: Mo12 },
  { n: 13, title: "S-16 영상 생성(길이 선택 전)", moTitle: "워크스페이스", pc: Pc13, ta: Ta13, mo: Mo13 },
  { n: 14, title: "S-16 영상 생성(5초 선택 후)", moTitle: "더보기", pc: Pc14, ta: Ta14, mo: Mo14 },
  { n: 15, title: "S-16 조직 결제 보류", moTitle: "튜토리얼 · 영상 모델", pc: Pc15, ta: Ta15, mo: Mo15 },
  { n: 16, title: "영상 다듬기(이어서 › 립싱크·업스케일)", moTitle: "튜토리얼 · 영상 설정(길이)", pc: Pc16, ta: Ta16, mo: Mo16 },
  { n: 17, title: "오디오", moTitle: "튜토리얼 · 영상 생성", pc: Pc17, ta: Ta17, mo: Mo17 },
  { n: 18, title: "S-17 프로젝트(생성 기록)", moTitle: "튜토리얼 · 결과 1080p", pc: Pc18, ta: Ta18, mo: Mo18 },
  { n: 19, title: "S-17 프로젝트(에셋)", moTitle: "튜토리얼 · 이미지 생성 수", pc: Pc19, ta: Ta19, mo: Mo19 },
  { n: 20, title: "S-04 요금제", moTitle: "튜토리얼 · 스튜디오", pc: Pc20, ta: Ta20, mo: Mo20 },
  { n: 21, title: "S-04 결제 확인 창", moTitle: "튜토리얼 · 프로젝트", pc: Pc21, ta: Ta21, mo: Mo21 },
  { n: 22, title: "커뮤니티", moTitle: "가입 창 (PC 02 기반)", pc: Pc22, ta: Ta22, mo: Mo22 },
  { n: 23, title: "허브(외부 링크)", moTitle: "로그인 후 홈 (PC 03 기반)", pc: Pc23, ta: Ta23, mo: Mo23 },
  { n: 24, title: "튜토리얼 · 홈(스튜디오)", moTitle: "S-36 캐릭터 시트(차기) (PC 07 기반)", pc: Pc24, ta: Ta24, mo: Mo24 },
  { n: 25, title: "튜토리얼 · 영상 길이 고르기", moTitle: "S-38 배경 시트(차기) (PC 08 기반)", pc: Pc25, ta: Ta25, mo: Mo25 },
  { n: 26, title: "튜토리얼 · 영상 생성 전 점검", moTitle: "S-15 이미지 결과 편집 탭 (PC 11 기반)", pc: Pc26, ta: Ta26, mo: Mo26 },
  { n: 27, title: "튜토리얼 · 영상 생성 버튼", moTitle: "이미지 도구 (PC 12 기반)", pc: Pc27, ta: Ta27, mo: Mo27 },
  { n: 28, title: "튜토리얼 · 이미지 편집 바로 적용", moTitle: "S-16 조직 결제 보류 (PC 15 기반)", pc: Pc28, ta: Ta28, mo: Mo28 },
  { n: 29, title: "튜토리얼 · 프로젝트 폴더", moTitle: "S-04 결제 확인 창 (PC 21 기반)", pc: Pc29, ta: Ta29, mo: Mo29 },
  { n: 30, title: "튜토리얼 · 스튜디오 시작할 곳", moTitle: "커뮤니티 (PC 22 기반)", pc: Pc30, ta: Ta30, mo: Mo30 },
  { n: 31, title: "S-17 프로젝트 — 첫 생성 기록 없음", moTitle: "허브(외부 링크) (PC 23 기반)", pc: Pc31, ta: Ta31, mo: Mo31 },
  { n: 32, title: "S-17 프로젝트 — 에셋 검색 결과 없음", moTitle: "S-17 프로젝트 첫 생성 기록 없음 (PC 31 기반)", pc: Pc32, ta: Ta32, mo: Mo32 },
  { n: 33, title: "S-17 프로젝트 — 생성 기록 불러오기 실패", moTitle: "S-17 프로젝트 에셋 검색 결과 없음 (PC 32 기반)", pc: Pc33, ta: Ta33, mo: Mo33 },
  { n: 34, title: "S-16 영상 생성 — 대기 중", moTitle: "S-17 프로젝트 생성 기록 불러오기 실패 (PC 33 기반)", pc: Pc34, ta: Ta34, mo: Mo34 },
  { n: 35, title: "S-16 영상 생성 — 생성 중", moTitle: "S-16 영상 생성 대기 중 (PC 34 기반)", pc: Pc35, ta: Ta35, mo: Mo35 },
  { n: 36, title: "S-16 영상 생성 — 최종 생성 크레딧 부족", moTitle: "S-16 영상 생성 생성 중 (PC 35 기반)", pc: Pc36, ta: Ta36, mo: Mo36 },
  { n: 37, title: "S-04 결제 — 승인 실패", moTitle: "S-16 영상 생성 최종 생성 크레딧 부족 (PC 36 기반)", pc: Pc37, ta: Ta37, mo: Mo37 },
  { n: 38, title: "S-16 영상 생성 — 삭제 확인", moTitle: "S-04 결제 승인 실패 (PC 37 기반)", pc: Pc38, ta: Ta38, mo: Mo38 },
  { n: 39, title: "S-16 영상 생성 — 생성 완료", moTitle: "S-16 영상 생성 삭제 확인 (PC 38 기반)", pc: Pc39, ta: Ta39, mo: Mo39 },
  { n: 40, title: "S-16 영상 생성 — 삭제 완료", moTitle: "S-16 영상 생성 삭제 완료 (PC 40 기반)", pc: Pc40, ta: Ta40, mo: Mo40 },
  { n: 41, title: "Flex Board", pc: Pc41, ta: Ta41, mo: Mo41 },
  { n: 42, title: "Blocking Board", pc: Pc42, ta: Ta42, mo: Mo42 },
  { n: 43, title: "MCP 소개", pc: Pc43, ta: Ta43, mo: Mo43 },
  { n: 44, title: "MCP 연결 관리", pc: Pc44, ta: Ta44, mo: Mo44 },
  { n: 45, title: "워크스페이스", pc: Pc45, ta: Ta45, mo: Mo45 },
  { n: 46, title: "Enterprise·워크스페이스 이용 신청", pc: Pc46, ta: Ta46, mo: Mo46 },
]

export const pcScreens: ScreenEntry[] = screenDefs.map(d => ({ n: d.n, title: d.title, comp: d.pc }))
export const taScreens: ScreenEntry[] = screenDefs.map(d => ({ n: d.n, title: d.title, comp: d.ta }))
export const moScreens: ScreenEntry[] = screenDefs.map(d => ({ n: d.n, title: d.moTitle ?? d.title, comp: d.mo }))

export function screensFor(device: Device): ScreenEntry[] {
  return device === 'pc' ? pcScreens : device === 'ta' ? taScreens : moScreens
}

export function findScreenEntry(device: Device, n: number): ScreenEntry | undefined {
  return screensFor(device)[n - 1]
}

export function screenTitleById(sid: string): string {
  const n = parseScreenId(sid)
  if (!n) return '프로젝트 홈'
  const list = sid.startsWith('screen-ta-') ? taScreens : sid.startsWith('screen-') ? pcScreens : moScreens
  return list[n - 1]?.title || '프로젝트 홈'
}
