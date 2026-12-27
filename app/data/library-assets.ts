// 라이브러리 에셋 카탈로그 정본. AssetLibrary와 레퍼런스 피커가 같은 목업 데이터를 쓴다.
import type { AssetFile } from './asset-spec'
import img1 from '~/assets/img/1208/dc6692c26a343c9c3185a0285b55b64bbde22cfa.webp'
import img2 from '~/assets/img/1208/0ae501d2ed79d8c0f5b69171aac955d95832944f.webp'
import img3 from '~/assets/img/1208/dc6fd0a1d9c236caeea17caab072fe6226f9534f.webp'
import img4 from '~/assets/img/1208/dcebd8c57a2a43120a6f940c833f2d17b9fb2994.webp'
import img5 from '~/assets/img/1208/f5243f0b18bef8ec10811789d257f3f31906eb3c.webp'
import img6 from '~/assets/img/1208/79821ff1d8a7b241835f9040a2339fb995969723.webp'
import img7 from '~/assets/img/1208/99a350d1c061e6026e116f75e7c93a15164f651a.webp'
import img8 from '~/assets/img/1208/140dad1b386b40821d359c9c9b679dba6affb8eb.webp'
import img9 from '~/assets/img/1208/a9680085997f8026930f94718d00afd099f6d694.webp'
import img10 from '~/assets/img/1208/7dec9d088a5406337ee1a69fba473e1136c14b55.webp'
import img11 from '~/assets/img/1208/43de9df10f32eba9d32cb5e93c18b1f9b234f2b5.webp'
import img12 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

export type LibraryAssetKind = 'image' | 'video' | 'audio' | 'character' | 'background'
export interface LibraryAsset {
  id: number
  name: string
  kind: LibraryAssetKind
  type: string
  project: string
  origin: string
  meta: string
  thumb: string
  fav: boolean
  date: number
  prompt: string
  model: string
  options: string
  refs: string[]
  credit: string
  createdAt: string
  duration?: string
  dateLabel?: string
  expired?: boolean
  /** 이 에셋을 연결해 쓰는 다른 프로젝트. 원본은 project에 하나만 있다 (data/library-links.ts) */
  links?: string[]
  /** 직접 올린 파일의 형식·용량·크기·길이. 목업 에셋에는 없다 (data/asset-spec.ts) */
  file?: AssetFile
}

export const LIBRARY_PROJECTS = ['안3 가족 SUV 광고', 'EV 광고', '재즈 바 뮤비', '판타지 숲', '패션 룩북', 'Seedream 배너', '디비전 제로', '겨울 캠페인', '아카이브', '프로젝트 없음']

// 조직 라이브러리의 프로젝트. 워크스페이스 화면의 조직 프로젝트와 같은 이름이다.
export const ORG_LIBRARY_PROJECTS = ['브랜드 필름', '숏드라마 EP01', '제품 광고', '프로젝트 없음']

// 개인과 조직은 라이브러리가 처음부터 따로다 (2026-12-25 Cha). 에셋도 프로젝트도 섞이지 않는다.
// 호출할 때마다 독립 복사본을 만든다. 라이브러리에서 삭제·가져오기를 해도
// 피커 카탈로그 원본이 오염되지 않는다.
export function createLibraryCatalog(account: 'personal' | 'org' = 'personal'): { assets: LibraryAsset[], history: LibraryAsset[] } {
  const thumbs = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12]
  // kind: image|video|audio|character|background · type: 화면 뱃지 · origin: 만든 툴
  let seq = account === 'org' ? 1000 : 0 // 두 라이브러리의 번호가 겹치지 않게 한다
  // 생성물과 함께 보관되는 생성 정보: 프롬프트·모델·옵션·레퍼런스·크레딧·일시
  const modelByOrigin: Record<string, string> = { '이미지 생성': 'Seedream 5.5', '영상 생성': 'Seedance 2.5', '플렉스보드': '플렉스보드 AI', '블로킹보드': '블로킹보드 AI', '오디오': '오디오 생성', '업로드': '—' }
  const promptByKind: Record<LibraryAssetKind, (n: string) => string> = {
    character: n => `${n}, 정면 전신, 자연스러운 표정, 부드러운 스튜디오 조명, 실사풍, 배경은 단색 회색으로 비워둘 것`,
    background: n => `${n}, 사람이 없는 빈 공간, 넓은 화각, 낮 시간대의 자연광, 인물 합성을 위해 중앙을 비워둘 것`,
    image: n => `${n}, 제품 사진처럼 또렷하게, 그림자는 부드럽게, 배경은 단순하게 정리`,
    video: n => `${n}. 카메라는 천천히 다가가고, 인물의 표정 변화에 집중한다. 마지막 1초는 정지 화면처럼 멈춰 여운을 남긴다`,
    audio: n => `${n}, 잔잔하고 따뜻한 분위기, 대사가 잘 들리도록 배경음은 낮게`,
  }
  const mk = (name: string, kind: LibraryAssetKind, type: string, project: string, origin: string, meta: string, extra: Partial<LibraryAsset> = {}): LibraryAsset => {
    const id = ++seq
    return {
      id, name, kind, type, project, origin, meta,
      thumb: thumbs[seq % thumbs.length] ?? img1, fav: false, date: seq,
      prompt: origin === '업로드' ? '' : (promptByKind[kind] || promptByKind.image)(name),
      model: modelByOrigin[origin] || '—',
      options: meta,
      refs: kind === 'video' ? ['아빠', '엄마', '집 앞 정면'] : kind === 'character' ? ['서아 — 단발 모델'] : [],
      credit: kind === 'video' ? '1,808cr' : kind === 'audio' ? '120cr' : '13cr',
      createdAt: `2026-12-${String(1 + (id % 11)).padStart(2, '0')} ${String(9 + (id % 10)).padStart(2, '0')}:${String((id * 7) % 60).padStart(2, '0')}`,
      ...extra,
    }
  }

  if (account === 'org') {
    return {
      assets: [
        mk('브랜드 모델 정면', 'character', '인물', '브랜드 필름', '이미지 생성', '2048×2048', { fav: true, links: ['제품 광고'] }),
        mk('스튜디오 흰 배경', 'background', '배경', '브랜드 필름', '이미지 생성', '2K · 16:9'),
        mk('브랜드 필름 오프닝', 'video', '영상', '브랜드 필름', '영상 생성', '1080p', { duration: '0:08' }),
        mk('주인공 — 교복', 'character', '인물', '숏드라마 EP01', '이미지 생성', '2048×2048'),
        mk('교실 창가', 'background', '배경', '숏드라마 EP01', '블로킹보드', '2K · 16:9'),
        mk('EP01 복도 추격', 'video', '영상', '숏드라마 EP01', '영상 생성', '720p', { duration: '0:05' }),
        mk('제품 정면 컷', 'image', '소품', '제품 광고', '이미지 생성', '2048×2048'),
      ],
      history: [
        mk('브랜드 필름 오프닝 2차', 'video', '영상', '브랜드 필름', '영상 생성', '1080p', { duration: '0:08', dateLabel: '오늘' }),
        mk('교실 창가 노을', 'image', '이미지', '숏드라마 EP01', '이미지 생성', '2K · 16:9', { dateLabel: '오늘' }),
        mk('제품 회전 컷', 'video', '영상', '제품 광고', '영상 생성', '720p', { duration: '0:05', dateLabel: '최근 만든 것' }),
      ],
    }
  }

  const assets = [
    mk('아빠', 'character', '인물', '안3 가족 SUV 광고', '이미지 생성', '2048×2048', { fav: true }),
    mk('엄마', 'character', '인물', '안3 가족 SUV 광고', '이미지 생성', '2048×2048'),
    mk('아들', 'character', '인물', '안3 가족 SUV 광고', '이미지 생성', '2048×2048'),
    mk('아기', 'character', '인물', '안3 가족 SUV 광고', '이미지 생성', '2048×2048'),
    mk('집 앞 정면', 'background', '배경', '안3 가족 SUV 광고', '이미지 생성', '2K · 16:9', { fav: true }),
    mk('차 실내 전체', 'background', '배경', '안3 가족 SUV 광고', '블로킹보드', '2K · 16:9', { links: ['EV 광고'] }),
    mk('아기 카시트·쪽쪽이', 'image', '소품', '안3 가족 SUV 광고', '이미지 생성', '2048×2048'),
    mk('파트1 · 잘못 탄 가족', 'video', '영상', '안3 가족 SUV 광고', '영상 생성', '1080p', { duration: '0:08' }),
    mk('차 안 · 운전석 아들', 'video', '영상', '안3 가족 SUV 광고', '영상 생성', '720p', { duration: '0:03' }),
    mk('무기보관실 3D', 'background', '배경', '디비전 제로', '블로킹보드', '3D 장면'),
    mk('유나 — 해변 운전자', 'character', '인물', 'EV 광고', '이미지 생성', '2048×2048', { fav: true }),
    mk('해안 도로', 'background', '배경', 'EV 광고', '이미지 생성', '2K · 16:9'),
    mk('바닷가 주차장', 'background', '배경', 'EV 광고', '이미지 생성', '2K · 16:9'),
    mk('EV 실내 · 운전석', 'background', '배경', 'EV 광고', '블로킹보드', '2K · 16:9'),
    mk('흰색 EV 정면', 'image', '소품', 'EV 광고', '이미지 생성', '2048×2048'),
    mk('재즈 가수', 'character', '인물', '재즈 바 뮤비', '이미지 생성', '2048×2048'),
    mk('1940년대 가수', 'character', '인물', '재즈 바 뮤비', '이미지 생성', '2048×2048'),
    mk('은 잔·과일', 'image', '소품', '재즈 바 뮤비', '이미지 생성', '2048×2048'),
    mk('책 읽는 여인', 'character', '인물', '판타지 숲', '이미지 생성', '2048×2048'),
    mk('레서판다 캐릭터', 'character', '인물', '판타지 숲', '이미지 생성', '2048×2048'),
    mk('숲길', 'background', '배경', '판타지 숲', '이미지 생성', '2K · 16:9'),
    mk('마법 상점 실내', 'background', '배경', '판타지 숲', '이미지 생성', '2K · 16:9'),
    mk('서아 — 단발 모델', 'character', '인물', '패션 룩북', '이미지 생성', '2048×2048', { links: ['안3 가족 SUV 광고'] }),
    mk('두 친구', 'character', '인물', '패션 룩북', '이미지 생성', '2048×2048'),
    mk('티셔츠·모자', 'image', '소품', '패션 룩북', '이미지 생성', '2048×2048'),
    mk('소금 사막 · 흩날리는 사진(가로)', 'background', '배경', 'Seedream 배너', '이미지 생성', '2K · 16:9'),
    mk('소금 사막 · 흩날리는 사진(세로)', 'background', '배경', 'Seedream 배너', '이미지 생성', '2K · 9:16'),
    mk('차 실내 운전석', 'background', '배경', '프로젝트 없음', '업로드', '1920×1080'),
    mk('은색 조형물', 'image', '소품', '프로젝트 없음', '업로드', '1920×1080'),
    mk('광고 내레이션', 'audio', '오디오', 'EV 광고', '오디오', 'WAV', { duration: '0:32' }),
    mk('재즈 바 배경음', 'audio', '오디오', '재즈 바 뮤비', '오디오', 'MP3', { duration: '1:04' }),
  ]
  // 아카이브 프로젝트: 에셋이 수백 개 쌓인 상태를 보여주는 목업.
  // TanStack Virtual 가상 스크롤이라 개수가 늘어도 보이는 행만 렌더링된다.
  const archiveKinds: [[LibraryAssetKind, string, string, string], ...[LibraryAssetKind, string, string, string][]] = [
    ['image', '이미지', '이미지 생성', '2048×2048'],
    ['video', '영상', '영상 생성', '720p'],
    ['background', '배경', '이미지 생성', '2K · 16:9'],
    ['character', '인물', '이미지 생성', '2048×2048'],
  ]
  for (let i = 1; i <= 96; i++) {
    const [kind, type, origin, meta] = archiveKinds[i % archiveKinds.length] ?? archiveKinds[0]
    assets.push(mk(`아카이브 에셋 ${i}`, kind, type, '아카이브', origin, meta,
      { date: -i, ...(kind === 'video' ? { duration: '0:05' } : {}) }))
  }
  // 생성 기록도 프로젝트에 속한다. 날짜 표시는 dateLabel로 분리.
  const history = [
    mk('카드와 폰 1인칭', 'image', '이미지', '프로젝트 없음', '이미지 생성', '2048×2048', { dateLabel: '오늘' }),
    mk('회색 카드와 폰', 'image', '이미지', '프로젝트 없음', '이미지 생성', '2048×2048', { dateLabel: '오늘' }),
    mk('집 앞 정면 2K', 'image', '이미지', '안3 가족 SUV 광고', '이미지 생성', '2K · 16:9', { dateLabel: '11월 11일' }),
    mk('차 실내 전체', 'image', '이미지', '안3 가족 SUV 광고', '이미지 생성', '2K · 16:9', { dateLabel: '11월 11일' }),
    mk('배너 배경(가로)', 'image', '이미지', 'Seedream 배너', '이미지 생성', '2K · 16:9', { dateLabel: '11월 11일' }),
    mk('배너 배경(세로)', 'image', '이미지', 'Seedream 배너', '이미지 생성', '2K · 9:16', { dateLabel: '11월 11일' }),
    mk('아기 카시트·쪽쪽이', 'image', '이미지', '안3 가족 SUV 광고', '이미지 생성', '2048×2048', { dateLabel: '11월 10일' }),
    mk('2열 카시트 실내', 'image', '이미지', '안3 가족 SUV 광고', '플렉스보드', '2K · 16:9', { dateLabel: '11월 10일' }),
    mk('차 실내 운전석', 'image', '이미지', '안3 가족 SUV 광고', '플렉스보드', '2K · 16:9', { dateLabel: '11월 10일' }),
    mk('G1 파트1 4차 — 잘못 탄 가족', 'video', '영상', '안3 가족 SUV 광고', '영상 생성', '1080p · 1,808cr', { duration: '0:08', dateLabel: '11월 10일' }),
    mk('G2 파트2 바깥 3차', 'video', '영상', '안3 가족 SUV 광고', '영상 생성', '720p', { duration: '0:05', expired: true, dateLabel: '11월 9일' }),
    mk('G2 파트2 바깥 4차', 'video', '영상', '안3 가족 SUV 광고', '영상 생성', '1080p', { duration: '0:05', dateLabel: '11월 9일' }),
    mk('G3 파트2 실내 1차', 'video', '영상', '안3 가족 SUV 광고', '영상 생성', '720p', { duration: '0:05', dateLabel: '11월 9일' }),
    mk('Xconda 광고_C1', 'video', '영상', '프로젝트 없음', '영상 생성', '720p', { duration: '0:05', dateLabel: '최근 만든 것' }),
  ]
  return { assets, history }
}
