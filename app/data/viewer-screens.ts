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
  const n = parseInt(m[1], 10)
  return n >= 1 && n <= 46 ? n : null
}

export interface ScreenEntry { n: number; title: string; comp: Component }

export const pcScreens = [
  { n: 1, title: "S-00 랜딩(로그인 전)", comp: Pc01 },
  { n: 2, title: "가입 창(가입 후 영상 만들기로)", comp: Pc02 },
  { n: 3, title: "로그인 후 홈", comp: Pc03 },
  { n: 4, title: "공통 메뉴(스튜디오 ▾ 열림)", comp: Pc04 },
  { n: 5, title: "프로필 메뉴", comp: Pc05 },
  { n: 6, title: "S-30 스튜디오", comp: Pc06 },
  { n: 7, title: "S-36 캐릭터 시트(차기)", comp: Pc07 },
  { n: 8, title: "S-38 배경 시트(차기)", comp: Pc08 },
  { n: 9, title: "S-14 Turn", comp: Pc09 },
  { n: 10, title: "S-15 이미지 생성", comp: Pc10 },
  { n: 11, title: "S-15 이미지 결과 편집 탭", comp: Pc11 },
  { n: 12, title: "이미지 도구", comp: Pc12 },
  { n: 13, title: "S-16 영상 생성(길이 선택 전)", comp: Pc13 },
  { n: 14, title: "S-16 영상 생성(5초 선택 후)", comp: Pc14 },
  { n: 15, title: "S-16 조직 결제 보류", comp: Pc15 },
  { n: 16, title: "영상 편집(이어서 › 립싱크·업스케일)", comp: Pc16 },
  { n: 17, title: "오디오", comp: Pc17 },
  { n: 18, title: "S-17 프로젝트(생성 기록)", comp: Pc18 },
  { n: 19, title: "S-17 프로젝트(에셋)", comp: Pc19 },
  { n: 20, title: "S-04 요금제", comp: Pc20 },
  { n: 21, title: "S-04 결제 확인 창", comp: Pc21 },
  { n: 22, title: "커뮤니티", comp: Pc22 },
  { n: 23, title: "허브(외부 링크)", comp: Pc23 },
  { n: 24, title: "튜토리얼 · 홈(스튜디오)", comp: Pc24 },
  { n: 25, title: "튜토리얼 · 영상 길이 고르기", comp: Pc25 },
  { n: 26, title: "튜토리얼 · 영상 생성 전 점검", comp: Pc26 },
  { n: 27, title: "튜토리얼 · 영상 생성 버튼", comp: Pc27 },
  { n: 28, title: "튜토리얼 · 이미지 편집 바로 적용", comp: Pc28 },
  { n: 29, title: "튜토리얼 · 프로젝트 폴더", comp: Pc29 },
  { n: 30, title: "튜토리얼 · 스튜디오 시작할 곳", comp: Pc30 },
  { n: 31, title: "S-17 프로젝트 — 첫 생성 기록 없음", comp: Pc31 },
  { n: 32, title: "S-17 프로젝트 — 에셋 검색 결과 없음", comp: Pc32 },
  { n: 33, title: "S-17 프로젝트 — 생성 기록 불러오기 실패", comp: Pc33 },
  { n: 34, title: "S-16 영상 생성 — 대기 중", comp: Pc34 },
  { n: 35, title: "S-16 영상 생성 — 생성 중", comp: Pc35 },
  { n: 36, title: "S-16 영상 생성 — 최종 생성 크레딧 부족", comp: Pc36 },
  { n: 37, title: "S-04 결제 — 승인 실패", comp: Pc37 },
  { n: 38, title: "S-16 영상 생성 — 삭제 확인", comp: Pc38 },
  { n: 39, title: "S-16 영상 생성 — 생성 완료", comp: Pc39 },
  { n: 40, title: "S-16 영상 생성 — 삭제 완료", comp: Pc40 },
  { n: 41, title: "Flex Board", comp: Pc41 },
  { n: 42, title: "Blocking Board", comp: Pc42 },
  { n: 43, title: "MCP 소개", comp: Pc43 },
  { n: 44, title: "MCP 연결 관리", comp: Pc44 },
  { n: 45, title: "워크스페이스", comp: Pc45 },
  { n: 46, title: "Enterprise·워크스페이스 이용 신청", comp: Pc46 },
]
export const taScreens = [
  { n: 1, title: "S-00 랜딩(로그인 전)", comp: Ta01 },
  { n: 2, title: "가입 창(가입 후 영상 만들기로)", comp: Ta02 },
  { n: 3, title: "로그인 후 홈", comp: Ta03 },
  { n: 4, title: "공통 메뉴(스튜디오 ▾ 열림)", comp: Ta04 },
  { n: 5, title: "프로필 메뉴", comp: Ta05 },
  { n: 6, title: "S-30 스튜디오", comp: Ta06 },
  { n: 7, title: "S-36 캐릭터 시트(차기)", comp: Ta07 },
  { n: 8, title: "S-38 배경 시트(차기)", comp: Ta08 },
  { n: 9, title: "S-14 Turn", comp: Ta09 },
  { n: 10, title: "S-15 이미지 생성", comp: Ta10 },
  { n: 11, title: "S-15 이미지 결과 편집 탭", comp: Ta11 },
  { n: 12, title: "이미지 도구", comp: Ta12 },
  { n: 13, title: "S-16 영상 생성(길이 선택 전)", comp: Ta13 },
  { n: 14, title: "S-16 영상 생성(5초 선택 후)", comp: Ta14 },
  { n: 15, title: "S-16 조직 결제 보류", comp: Ta15 },
  { n: 16, title: "영상 편집(이어서 › 립싱크·업스케일)", comp: Ta16 },
  { n: 17, title: "오디오", comp: Ta17 },
  { n: 18, title: "S-17 프로젝트(생성 기록)", comp: Ta18 },
  { n: 19, title: "S-17 프로젝트(에셋)", comp: Ta19 },
  { n: 20, title: "S-04 요금제", comp: Ta20 },
  { n: 21, title: "S-04 결제 확인 창", comp: Ta21 },
  { n: 22, title: "커뮤니티", comp: Ta22 },
  { n: 23, title: "허브(외부 링크)", comp: Ta23 },
  { n: 24, title: "튜토리얼 · 홈(스튜디오)", comp: Ta24 },
  { n: 25, title: "튜토리얼 · 영상 길이 고르기", comp: Ta25 },
  { n: 26, title: "튜토리얼 · 영상 생성 전 점검", comp: Ta26 },
  { n: 27, title: "튜토리얼 · 영상 생성 버튼", comp: Ta27 },
  { n: 28, title: "튜토리얼 · 이미지 편집 바로 적용", comp: Ta28 },
  { n: 29, title: "튜토리얼 · 프로젝트 폴더", comp: Ta29 },
  { n: 30, title: "튜토리얼 · 스튜디오 시작할 곳", comp: Ta30 },
  { n: 31, title: "S-17 프로젝트 — 첫 생성 기록 없음", comp: Ta31 },
  { n: 32, title: "S-17 프로젝트 — 에셋 검색 결과 없음", comp: Ta32 },
  { n: 33, title: "S-17 프로젝트 — 생성 기록 불러오기 실패", comp: Ta33 },
  { n: 34, title: "S-16 영상 생성 — 대기 중", comp: Ta34 },
  { n: 35, title: "S-16 영상 생성 — 생성 중", comp: Ta35 },
  { n: 36, title: "S-16 영상 생성 — 최종 생성 크레딧 부족", comp: Ta36 },
  { n: 37, title: "S-04 결제 — 승인 실패", comp: Ta37 },
  { n: 38, title: "S-16 영상 생성 — 삭제 확인", comp: Ta38 },
  { n: 39, title: "S-16 영상 생성 — 생성 완료", comp: Ta39 },
  { n: 40, title: "S-16 영상 생성 — 삭제 완료", comp: Ta40 },
  { n: 41, title: "Flex Board", comp: Ta41 },
  { n: 42, title: "Blocking Board", comp: Ta42 },
  { n: 43, title: "MCP 소개", comp: Ta43 },
  { n: 44, title: "MCP 연결 관리", comp: Ta44 },
  { n: 45, title: "워크스페이스", comp: Ta45 },
  { n: 46, title: "Enterprise·워크스페이스 이용 신청", comp: Ta46 },
]
export const moScreens = [
  { n: 1, title: "S-00 홈(로그인 전)", comp: Mo01 },
  { n: 2, title: "메뉴", comp: Mo02 },
  { n: 3, title: "S-30 스튜디오", comp: Mo03 },
  { n: 4, title: "S-14 Turn", comp: Mo04 },
  { n: 5, title: "S-15 이미지 생성", comp: Mo05 },
  { n: 6, title: "S-16 영상 생성(길이 선택 전)", comp: Mo06 },
  { n: 7, title: "S-16 영상 생성(실행 가능)", comp: Mo07 },
  { n: 8, title: "S-16 결과 카드", comp: Mo08 },
  { n: 9, title: "영상 편집", comp: Mo09 },
  { n: 10, title: "오디오", comp: Mo10 },
  { n: 11, title: "S-17 프로젝트(생성 기록)", comp: Mo11 },
  { n: 12, title: "S-04 요금제", comp: Mo12 },
  { n: 13, title: "워크스페이스", comp: Mo13 },
  { n: 14, title: "더보기", comp: Mo14 },
  { n: 15, title: "튜토리얼 · 영상 모델", comp: Mo15 },
  { n: 16, title: "튜토리얼 · 영상 설정(길이)", comp: Mo16 },
  { n: 17, title: "튜토리얼 · 영상 생성", comp: Mo17 },
  { n: 18, title: "튜토리얼 · 결과 1080p", comp: Mo18 },
  { n: 19, title: "튜토리얼 · 이미지 생성 수", comp: Mo19 },
  { n: 20, title: "튜토리얼 · 스튜디오", comp: Mo20 },
  { n: 21, title: "튜토리얼 · 프로젝트", comp: Mo21 },
  { n: 22, title: "가입 창 (PC 02 기반)", comp: Mo22 },
  { n: 23, title: "로그인 후 홈 (PC 03 기반)", comp: Mo23 },
  { n: 24, title: "S-36 캐릭터 시트(차기) (PC 07 기반)", comp: Mo24 },
  { n: 25, title: "S-38 배경 시트(차기) (PC 08 기반)", comp: Mo25 },
  { n: 26, title: "S-15 이미지 결과 편집 탭 (PC 11 기반)", comp: Mo26 },
  { n: 27, title: "이미지 도구 (PC 12 기반)", comp: Mo27 },
  { n: 28, title: "S-16 조직 결제 보류 (PC 15 기반)", comp: Mo28 },
  { n: 29, title: "S-04 결제 확인 창 (PC 21 기반)", comp: Mo29 },
  { n: 30, title: "커뮤니티 (PC 22 기반)", comp: Mo30 },
  { n: 31, title: "허브(외부 링크) (PC 23 기반)", comp: Mo31 },
  { n: 32, title: "S-17 프로젝트 첫 생성 기록 없음 (PC 31 기반)", comp: Mo32 },
  { n: 33, title: "S-17 프로젝트 에셋 검색 결과 없음 (PC 32 기반)", comp: Mo33 },
  { n: 34, title: "S-17 프로젝트 생성 기록 불러오기 실패 (PC 33 기반)", comp: Mo34 },
  { n: 35, title: "S-16 영상 생성 대기 중 (PC 34 기반)", comp: Mo35 },
  { n: 36, title: "S-16 영상 생성 생성 중 (PC 35 기반)", comp: Mo36 },
  { n: 37, title: "S-16 영상 생성 최종 생성 크레딧 부족 (PC 36 기반)", comp: Mo37 },
  { n: 38, title: "S-04 결제 승인 실패 (PC 37 기반)", comp: Mo38 },
  { n: 39, title: "S-16 영상 생성 삭제 확인 (PC 38 기반)", comp: Mo39 },
  { n: 40, title: "S-16 영상 생성 삭제 완료 (PC 40 기반)", comp: Mo40 },
  { n: 41, title: "Flex Board", comp: Mo41 },
  { n: 42, title: "Blocking Board", comp: Mo42 },
  { n: 43, title: "MCP 소개", comp: Mo43 },
  { n: 44, title: "MCP 연결 관리", comp: Mo44 },
  { n: 45, title: "워크스페이스", comp: Mo45 },
  { n: 46, title: "Enterprise·워크스페이스 이용 신청", comp: Mo46 },
]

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
