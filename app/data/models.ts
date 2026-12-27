// 공용 모델 데이터 모듈.
// 정본: ~/workspace/your_files/xconda-model-reference-prompt-matrix.md
// (정책시트 별표1·3·4·5 기준). 표에 없는 값은 지어내지 않으며,
// 미확인·미확정 단가는 null 로 둔다(화면에서 숫자 표시 금지).
// 제외 옵션은 넣지 않는다: Veo 4K, Grok 1.5 1080p, Vidu 360p, Nano Banana 2 512px.
// UI 원칙 (Cha 지시): 모델이 지원하지 않는 기능 UI는 비활성으로 노출하지 않고 숨긴다.
// 예외는 소리 토글뿐 — 항상 포함/미지원이어도 이유 문구와 함께 보이게 둔다.

export interface VideoModelSpec {
  id: string
  label: string
  badge?: string
  desc: string
  promptMin: number
  promptMax: number | null // null=상한 미확인
  resolutions: string[]
  ratios: string[]
  durationMin: number
  durationMax: number
  durationOptions: number[] // 초 단위 칩
  audio: 'always' | 'toggle' | 'none'
  audioDefault?: boolean
  modes: string[] // 운영레포 기준 모드: 'reference'(Ref-to-video)|'edit'(Video edit)|'extend'(Video extend)|'firstlast'(First/last frame)
  // T2V/I2V는 모드가 아니다 — Ref-to-video 안에서 에셋 참조 유무로 자동 판정한다 (2026-12-17 Cha 지시). Video edit는 생성 모드이며 타임라인 편집(다듬기)과 다르다
  frames: string[] // ['Start'] / ['Start','End'] / ['Start','Mid','End'], 없으면 []
  frameRequired?: boolean // Grok 1.5 Start 필수
  ref: { image: number | null; video: number | null; audio: number | null; total: number | null; voice?: number; doc?: number } | null // null=참조 불가, 개수 null=한도 미확인
  refNote: string // 한도 설명 한 줄
  guide: string
  placeholder: string
  negativePrompt?: boolean
  shotMode?: boolean
  qualityToggle?: boolean
  highQuality?: boolean
  draft?: boolean
  priceNote?: string
}

export interface ImageModelSpec {
  id: string
  label: string
  badge?: string
  desc: string
  promptMin: number
  promptMax: number | null // null=상한 미확인/없음
  resolutions: string[]
  ratios: string[]
  counts: number[]
  refImage: number
  refVideo?: number // 0=참조 불가
  refNote: string
  guide: string
  placeholder: string
  negativePrompt?: boolean
  qualityOptions?: string[] // GPT Image 2.5 Low~Max
  backgroundOptions?: string[] // GPT Image 2.5
  layerSeparation?: boolean // 결과 레이어 분리 (Seedream 5.5 전용, Cha 확정)
  priceNote?: string
}

// 이미지 비율 묶음 (표 2-1)
const R12 = ['16:9', '9:16', '1:1', '3:2', '2:3', '4:3', '3:4', '5:4', '4:5', '21:9', '4:1', '1:4']
const R14 = [...R12, '8:1', '1:8']
const R10 = R12.filter((r) => r !== '4:1' && r !== '1:4')
const R8 = ['16:9', '9:16', '1:1', '3:2', '2:3', '4:3', '3:4', '21:9']
const R9 = ['16:9', '9:16', '1:1', '3:2', '2:3', '4:3', '3:4', '2:1', '1:2']
// GPT Image 2.5 는 표에 "7종"만 있고 구성 목록이 없어 일반 7종으로 둠 — 확인 필요.
const R7_GPT = ['16:9', '9:16', '1:1', '3:2', '2:3', '4:3', '3:4']

const SEEDANCE_RATIOS = ['16:9', '9:16', '1:1', '4:3', '3:4', '21:9']
const GROK_RATIOS = ['16:9', '9:16', '1:1', '4:3', '3:4', '3:2', '2:3']
const KLING_RATIOS = ['16:9', '1:1', '9:16']
const BERRY_RATIOS = ['자동', '21:9', '16:9', '4:3', '1:1', '3:4', '9:16']

export const VIDEO_MODELS: VideoModelSpec[] = [
  {
    id: 'seedance-2.5',
    label: 'Seedance 2.5',
    badge: '추천',
    desc: '최대 30초 · 1080p · 참조 이미지 30·영상 10·오디오 10',
    promptMin: 1,
    promptMax: 30000,
    resolutions: ['480p', '720p', '1080p'],
    ratios: SEEDANCE_RATIOS,
    durationMin: 4,
    durationMax: 30,
    durationOptions: [4, 5, 10, 15, 30],
    audio: 'always',
    modes: ['reference', 'edit', 'extend', 'firstlast'],
    frames: ['Start', 'End'],
    ref: { image: 30, video: 10, audio: 10, total: 50 },
    refNote: '참조 이미지 30 · 영상 10 · 오디오 10 · 전체 50까지',
    guide: '참조는 @Image1·@Video1 태그로 부르고, 장면은 초 단위 타임라인으로 나눠 써 주세요. 프롬프트 1~30,000자.',
    placeholder: '@Image1 인물이 @Video1 동선으로 걸어 들어온다. 0~3초: 문을 열고 들어온다. 3~6초: 책상에 앉는다.',
    highQuality: true,
    draft: true,
    priceNote: '영상 입력이 있으면 할인 단가가 적용돼요.',
  },
  // Seedance 2.6·2.6 flash: 정책시트 별표3 확정값만 (2026-12-17). 단가·글자수·16:9 외 비율·프레임·참조 개수는 확인 #62 대기.
  {
    id: 'seedance-2.6',
    label: 'Seedance 2.6',
    desc: '최대 30초 · 4K · 오디오 항상 포함',
    promptMin: 1,
    promptMax: null,
    resolutions: ['720p', '1080p', '4K'],
    ratios: ['16:9'],
    durationMin: 4,
    durationMax: 30,
    durationOptions: [4, 5, 10, 15, 30],
    audio: 'always',
    modes: ['reference', 'edit', 'extend'],
    frames: [],
    ref: { image: null, video: null, audio: null, total: null },
    refNote: '참조 개수 한도는 확인 중이에요.',
    guide: '길이 4~30초. 오디오는 항상 포함돼요. 16:9 외 비율은 확인 중이에요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    priceNote: '크레딧은 아직 미정이에요.',
  },
  {
    id: 'seedance-2.6-flash',
    label: 'Seedance 2.6 flash',
    desc: '최대 30초 · 1080p · 오디오 항상 포함',
    promptMin: 1,
    promptMax: null,
    resolutions: ['720p', '1080p'],
    ratios: ['16:9'],
    durationMin: 4,
    durationMax: 30,
    durationOptions: [4, 5, 10, 15, 30],
    audio: 'always',
    modes: ['reference', 'edit', 'extend'],
    frames: [],
    ref: { image: null, video: null, audio: null, total: null },
    refNote: '참조 개수 한도는 확인 중이에요.',
    guide: '길이 4~30초. 오디오는 항상 포함돼요. 16:9 외 비율은 확인 중이에요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    priceNote: '크레딧은 아직 미정이에요.',
  },
  {
    id: 'kling-4.0',
    label: 'Kling 4.0',
    desc: '최대 30초 · 1080p · Start·Mid·End 프레임 · 참조 전체 15',
    promptMin: 1,
    promptMax: 26000,
    resolutions: ['720p', '1080p'],
    ratios: ['16:9', '9:16', '1:1', '21:9'],
    durationMin: 3,
    durationMax: 30,
    durationOptions: [3, 5, 10, 15, 30],
    audio: 'always',
    modes: ['reference', 'edit'],
    frames: ['Start', 'Mid', 'End'],
    ref: { image: 10, video: 5, audio: 0, total: 15, voice: 3 },
    refNote: '이미지 10(프레임 포함) · 영상 5(Source 포함) · Voice 3 · 전체 15까지',
    guide: '프롬프트 1~26,000자(비영문은 11,000자까지). 오디오는 항상 포함돼요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    priceNote: '단가 확인 중이에요.',
  },
  {
    id: 'veo-3.1',
    label: 'Veo 3.1',
    desc: '7·8초 · 1080p · 오디오 켜기/끄기 · 참조 불가',
    promptMin: 2,
    promptMax: 3000,
    resolutions: ['720p', '1080p'],
    ratios: ['16:9', '9:16'],
    durationMin: 7,
    durationMax: 8,
    durationOptions: [7, 8],
    audio: 'toggle',
    modes: ['reference'],
    frames: ['Start', 'End'],
    ref: null,
    refNote: '이 모델은 참조를 받지 않아요. Start·End 프레임만 넣을 수 있어요.',
    guide: '프롬프트 2~3,000자. 길이는 7초 또는 8초예요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
  },
  {
    id: 'veo-3.1-fast',
    label: 'Veo 3.1 Fast',
    desc: '7·8초 · 1080p · 빠른 생성 · 참조 불가',
    promptMin: 2,
    promptMax: 3000,
    resolutions: ['720p', '1080p'],
    ratios: ['16:9', '9:16'],
    durationMin: 7,
    durationMax: 8,
    durationOptions: [7, 8],
    audio: 'toggle',
    modes: ['reference'],
    frames: ['Start', 'End'],
    ref: null,
    refNote: '이 모델은 참조를 받지 않아요. Start·End 프레임만 넣을 수 있어요.',
    guide: '프롬프트 2~3,000자. 길이는 7초 또는 8초예요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
  },
  {
    id: 'gemini-omni-flash',
    label: 'Gemini Omni Flash',
    desc: '최대 10초 · 720p · 참조 이미지 7 · 오디오 항상 포함',
    promptMin: 2,
    promptMax: 2500,
    resolutions: ['720p'],
    ratios: ['16:9', '9:16'],
    durationMin: 3,
    durationMax: 10,
    durationOptions: [3, 5, 10],
    audio: 'always',
    modes: ['reference'],
    frames: ['Start'],
    ref: { image: 7, video: 0, audio: 0, total: 7 },
    refNote: '참조 이미지 7장까지 (Source 영상 사용 시 5장)',
    guide: '프롬프트 2~2,500자. 오디오는 항상 포함돼요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
  },
  {
    id: 'kling-3.0-pro',
    label: 'Kling 3.0 Pro',
    desc: '최대 15초 · 1080p · Shot Mode · 참조 불가',
    promptMin: 2,
    promptMax: 2500,
    resolutions: ['1080p'],
    ratios: KLING_RATIOS,
    durationMin: 3,
    durationMax: 15,
    durationOptions: [3, 5, 10, 15],
    audio: 'toggle',
    modes: ['reference'],
    frames: ['Start', 'End'],
    ref: null,
    refNote: '이 모델은 참조를 받지 않아요. Start·End 프레임만 넣을 수 있어요.',
    guide: '프롬프트 2~2,500자. 빼고 싶은 요소는 Negative prompt에 따로 써 주세요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    negativePrompt: true,
    shotMode: true,
  },
  {
    id: 'kling-3.0-4k',
    label: 'Kling 3.0 4K',
    desc: '최대 15초 · 4K · Shot Mode · 참조 불가',
    promptMin: 2,
    promptMax: 2500,
    resolutions: ['4K'],
    ratios: KLING_RATIOS,
    durationMin: 3,
    durationMax: 15,
    durationOptions: [3, 5, 10, 15],
    audio: 'toggle',
    modes: ['reference'],
    frames: ['Start', 'End'],
    ref: null,
    refNote: '이 모델은 참조를 받지 않아요. Start·End 프레임만 넣을 수 있어요.',
    guide: '프롬프트 2~2,500자. 빼고 싶은 요소는 Negative prompt에 따로 써 주세요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    negativePrompt: true,
    shotMode: true,
  },
  {
    id: 'kling-omni',
    label: 'Kling OMNI',
    desc: '최대 15초 · 1080p · 참조 이미지 7 · Shot Mode',
    promptMin: 2,
    promptMax: 2500,
    resolutions: ['1080p'],
    ratios: KLING_RATIOS,
    durationMin: 3,
    durationMax: 15,
    durationOptions: [3, 5, 10, 15],
    audio: 'toggle',
    modes: ['reference'],
    frames: ['Start', 'End'],
    ref: { image: 7, video: 0, audio: 0, total: 7 },
    refNote: '참조 이미지 7장까지 (Source 영상 사용 시 4장)',
    guide: '프롬프트 2~2,500자.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    shotMode: true,
    priceNote: '원본 영상 입력 단가는 확인 중이에요.',
  },
  {
    id: 'grok-imagine-video',
    label: 'Grok Imagine Video',
    desc: '최대 15초 · 720p · 연장 · 참조 불가',
    promptMin: 1,
    promptMax: 2500,
    resolutions: ['480p', '720p'],
    ratios: GROK_RATIOS,
    durationMin: 1,
    durationMax: 15,
    durationOptions: [1, 5, 10, 15],
    audio: 'always',
    modes: ['reference', 'edit', 'extend'],
    frames: ['Start'],
    ref: null,
    refNote: '이 모델은 참조를 받지 않아요. Start 프레임만 넣을 수 있어요.',
    guide: '프롬프트 1~2,500자. 오디오는 항상 포함돼요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    qualityToggle: true,
  },
  {
    id: 'grok-imagine-video-1.5',
    label: 'Grok Imagine Video 1.5',
    desc: '최대 15초 · 720p · Start 프레임 필수',
    promptMin: 1,
    promptMax: 2500,
    resolutions: ['480p', '720p'],
    ratios: GROK_RATIOS,
    durationMin: 1,
    durationMax: 15,
    durationOptions: [1, 5, 10, 15],
    audio: 'always',
    modes: ['reference', 'edit', 'extend'],
    frames: ['Start'],
    frameRequired: true,
    ref: null,
    refNote: 'Start 프레임 이미지가 꼭 필요해요. 참조는 받지 않아요.',
    guide: '프롬프트 1~2,500자. Start 프레임 이미지를 먼저 넣어 주세요.',
    placeholder: '넣은 이미지에서 어떻게 움직일지 설명해 주세요.',
    qualityToggle: true,
  },
  {
    id: 'vidu-q3',
    label: 'Vidu Q3',
    desc: '최대 16초 · 1080p · 참조 불가',
    promptMin: 2,
    promptMax: 2000,
    resolutions: ['540p', '720p', '1080p'],
    ratios: ['16:9', '9:16', '1:1', '4:3', '3:4'],
    durationMin: 1,
    durationMax: 16,
    durationOptions: [1, 5, 10, 15, 16],
    audio: 'toggle',
    audioDefault: false,
    modes: ['reference'],
    frames: ['Start', 'End'],
    ref: null,
    refNote: '이 모델은 참조를 받지 않아요. Start·End 프레임만 넣을 수 있어요.',
    guide: '프롬프트 2~2,000자. 오디오는 기본 꺼짐이에요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
  },
  {
    id: 'seedance-2.0',
    label: 'Seedance 2.0',
    desc: '최대 15초 · 4K · 참조 이미지 9·영상 3·오디오 3',
    promptMin: 1,
    promptMax: 15000,
    resolutions: ['480p', '720p', '1080p', '4K'],
    ratios: SEEDANCE_RATIOS,
    durationMin: 4,
    durationMax: 15,
    durationOptions: [4, 5, 10, 15],
    audio: 'always',
    modes: ['reference', 'firstlast'],
    frames: ['Start', 'End'],
    ref: { image: 9, video: 3, audio: 3, total: 15 },
    refNote: '참조 이미지 9 · 영상 3 · 오디오 3 · 전체 15까지',
    guide: '프롬프트 1~15,000자.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    highQuality: true,
    priceNote: '720p 외 해상도 단가는 확인 중이에요.',
  },
  {
    id: 'seedance-2.0-fast',
    label: 'Seedance 2.0 Fast',
    desc: '최대 15초 · 720p · 빠른 생성 · 참조 전체 15',
    promptMin: 1,
    promptMax: 15000,
    resolutions: ['480p', '720p'],
    ratios: SEEDANCE_RATIOS,
    durationMin: 4,
    durationMax: 15,
    durationOptions: [4, 5, 10, 15],
    audio: 'always',
    modes: ['reference', 'firstlast'],
    frames: ['Start', 'End'],
    ref: { image: 9, video: 3, audio: 3, total: 15 },
    refNote: '참조 이미지 9 · 영상 3 · 오디오 3 · 전체 15까지',
    guide: '프롬프트 1~15,000자.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    highQuality: true,
    priceNote: '480p 단가는 확인 중이에요.',
  },
  {
    id: 'seedance-2.0-mini',
    label: 'Seedance 2.0 Mini',
    desc: '최대 15초 · 720p · 참조 전체 15',
    promptMin: 1,
    promptMax: 15000,
    resolutions: ['480p', '720p'],
    ratios: SEEDANCE_RATIOS,
    durationMin: 4,
    durationMax: 15,
    durationOptions: [4, 5, 10, 15],
    audio: 'always',
    modes: ['reference', 'firstlast'],
    frames: ['Start', 'End'],
    ref: { image: 9, video: 3, audio: 3, total: 15 },
    refNote: '참조 이미지 9 · 영상 3 · 오디오 3 · 전체 15까지',
    guide: '프롬프트 1~15,000자.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    highQuality: true,
    priceNote: '단가 확인 중이에요.',
  },
  {
    id: 'berry-1.0',
    label: 'Berry 1.0',
    desc: '최대 30초 · 1080p · 참조 이미지 10·영상 5·오디오 5',
    promptMin: 1,
    promptMax: 20000,
    resolutions: ['480p', '720p', '1080p'],
    ratios: BERRY_RATIOS,
    durationMin: 2,
    durationMax: 30,
    durationOptions: [2, 5, 10, 15, 30],
    audio: 'toggle',
    audioDefault: true,
    modes: ['reference', 'firstlast'],
    frames: ['Start', 'End'],
    ref: { image: 10, video: 5, audio: 5, total: 20, doc: 1 },
    refNote: '이미지 10 · 영상 5(합계 15초) · 오디오 5(합계 15초) · 문서·웹 1 · 전체 20까지',
    guide: '프롬프트 1~20,000자. 참조 영상 길이가 길수록 크레딧이 늘어요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    priceNote: '참조 영상 총길이 + 출력 길이로 계산돼요.',
  },
  {
    id: 'berry-1.0-turbo',
    label: 'Berry 1.0 Turbo',
    desc: '최대 30초 · 1080p · 빠른 생성 · 참조 전체 20',
    promptMin: 1,
    promptMax: 20000,
    resolutions: ['480p', '720p', '1080p'],
    ratios: BERRY_RATIOS,
    durationMin: 2,
    durationMax: 30,
    durationOptions: [2, 5, 10, 15, 30],
    audio: 'toggle',
    audioDefault: true,
    modes: ['reference', 'firstlast'],
    frames: ['Start', 'End'],
    ref: { image: 10, video: 5, audio: 5, total: 20, doc: 1 },
    refNote: '이미지 10 · 영상 5(합계 15초) · 오디오 5(합계 15초) · 문서·웹 1 · 전체 20까지',
    guide: '프롬프트 1~20,000자. 참조 영상 길이가 길수록 크레딧이 늘어요.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    priceNote: '참조 영상 총길이 + 출력 길이로 계산돼요.',
  },
  {
    id: 'minimax-h3',
    label: 'MiniMax-H3',
    desc: '최대 15초 · 2K · 참조 이미지 9·영상 3·오디오 3',
    promptMin: 1,
    promptMax: 7000,
    resolutions: ['768p', '2K'],
    ratios: BERRY_RATIOS,
    durationMin: 4,
    durationMax: 15,
    durationOptions: [4, 5, 10, 15],
    audio: 'toggle',
    audioDefault: true,
    modes: ['reference', 'firstlast'],
    frames: ['Start', 'End'],
    ref: { image: 9, video: 3, audio: 3, total: 12 },
    refNote: '이미지 9 · 영상 3(합계 15초) · 오디오 3(합계 15초) · 전체 12까지',
    guide: '프롬프트는 꼭 써 주세요. 1~7,000자.',
    placeholder: '만들고 싶은 장면을 설명해 주세요.',
    priceNote: '참조 영상 총길이 + 출력 길이로 계산되고, 참조 이미지 6장째부터 장당 16크레딧이 더해져요.',
  },
]

export const IMAGE_MODELS: ImageModelSpec[] = [
  {
    id: 'seedream-5.5',
    label: 'Seedream 5.5',
    badge: '추천',
    desc: '4K UHD까지 · 참조 이미지 10 · 레이어 분리',
    layerSeparation: true,
    // 표에는 최대 2,000자만 있어 최소는 1자로 둠.
    promptMin: 1,
    promptMax: 2000,
    resolutions: ['1K', '1.5K', '2K', '4K UHD'],
    // 비율·결과 수는 표에서 미확인 — 기존 화면 값 유지.
    ratios: ['16:9', '9:16', '1:1', '4:3'],
    counts: [1, 2, 4],
    refImage: 10,
    refNote: '참조 이미지 10장까지',
    guide: '프롬프트 최대 2,000자.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
    priceNote: '정책 별표5 기준 장당 8~31 크레딧 (할인가, 정상가 복귀 시 변경)',
  },
  {
    id: 'seedream-5.0-lite',
    label: 'Seedream 5.0 Lite',
    desc: '3K까지 · 참조 이미지 14',
    promptMin: 1,
    promptMax: null,
    resolutions: ['2K', '3K'],
    ratios: R8,
    counts: [1, 2, 4],
    refImage: 14,
    refNote: '참조 이미지 14장까지',
    guide: '프롬프트 1자 이상 써 주세요.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
  },
  {
    id: 'seedream-5.0-pro',
    label: 'Seedream 5.0 Pro',
    desc: '2K까지 · 한 번에 9장까지 · 참조 이미지 10',
    promptMin: 1,
    promptMax: null,
    resolutions: ['1K', '2K'],
    ratios: R8,
    counts: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    refImage: 10,
    refNote: '참조 이미지 10장까지',
    guide: '프롬프트 1자 이상 써 주세요. 참조 이미지는 2장째부터 장당 1크레딧이 더해져요.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
  },
  {
    id: 'nano-banana-2',
    label: 'Nano Banana 2',
    desc: '4K까지 · 참조 이미지 14',
    promptMin: 3,
    promptMax: 45000,
    resolutions: ['1K', '2K', '4K'],
    ratios: R12,
    counts: [1, 2, 4],
    refImage: 14,
    refNote: '참조 이미지 14장까지',
    guide: '프롬프트 3~45,000자.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
  },
  {
    id: 'nano-banana-2-lite',
    label: 'Nano Banana 2 Lite',
    desc: '1K · 참조 이미지 14 + 영상 1',
    promptMin: 3,
    promptMax: 45000,
    resolutions: ['1K'],
    ratios: R14,
    counts: [1, 2, 4],
    refImage: 14,
    refVideo: 1,
    refNote: '참조 이미지 14장 + 참조 영상 1개까지',
    guide: '프롬프트 3~45,000자.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
  },
  {
    id: 'nano-banana-pro',
    label: 'Nano Banana Pro',
    desc: '4K까지 · 참조 이미지 14',
    promptMin: 3,
    promptMax: 45000,
    resolutions: ['1K', '2K', '4K'],
    ratios: R10,
    counts: [1, 2, 4],
    refImage: 14,
    refNote: '참조 이미지 14장까지',
    guide: '프롬프트 3~45,000자.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
  },
  {
    id: 'kling-image-o1',
    label: 'Kling Image O1',
    desc: '2K까지 · 참조 이미지 10',
    promptMin: 3,
    promptMax: 2500,
    resolutions: ['1K', '2K'],
    ratios: R8,
    counts: [1, 2, 4],
    refImage: 10,
    refNote: '참조 이미지 10장까지',
    guide: '프롬프트 3~2,500자.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
    priceNote: '단가 확인 중이에요.',
  },
  {
    id: 'z-image',
    label: 'Z Image',
    desc: '1K · 참조 불가 · Negative prompt',
    promptMin: 2,
    promptMax: 10000,
    resolutions: ['1K'],
    ratios: R10,
    counts: [1, 2, 4],
    refImage: 0,
    refNote: '이 모델은 참조를 받지 않아요.',
    guide: '프롬프트 2~10,000자. 빼고 싶은 요소는 Negative prompt에 따로 써 주세요.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
    negativePrompt: true,
    priceNote: '2K 정사각형은 장당 8크레딧이에요.',
  },
  {
    id: 'grok-imagine-image',
    label: 'Grok Imagine Image',
    desc: '1K · 참조 이미지 3',
    promptMin: 1,
    promptMax: null,
    resolutions: ['1K'],
    ratios: R9,
    counts: [1, 2, 4],
    refImage: 3,
    refNote: '참조 이미지 3장까지',
    guide: '프롬프트 1자 이상 써 주세요.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
  },
  {
    id: 'grok-imagine-pro',
    label: 'Grok Imagine Pro',
    desc: '2K까지 · 참조 이미지 1',
    promptMin: 1,
    promptMax: null,
    resolutions: ['1K', '2K'],
    ratios: R9,
    counts: [1, 2, 4],
    refImage: 1,
    refNote: '참조 이미지 1장까지',
    guide: '프롬프트 1자 이상 써 주세요.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
    priceNote: '단가 확인 중이에요.',
  },
  {
    id: 'gpt-image-2.5',
    label: 'GPT Image 2.5',
    desc: '품질 5단계 · 참조 이미지 16',
    promptMin: 1,
    promptMax: 32000,
    // 실제 크기는 비율별 크기표 — 화면에서는 1K/2K/4K 단계로 두고 단가는 품질로 결정.
    resolutions: ['1K', '2K', '4K'],
    ratios: R7_GPT,
    counts: [1, 2, 3, 4],
    refImage: 16,
    refNote: '참조 이미지 16장까지 · 장당 50MB',
    guide: '프롬프트 1~32,000자. 단가는 품질 단계로 정해져요.',
    placeholder: '만들고 싶은 이미지를 설명해 주세요.',
    qualityOptions: ['Low', 'Medium', 'High', 'XHigh', 'Max'],
    backgroundOptions: ['Auto', 'Transparent', 'Opaque'],
    priceNote: '단가는 해상도가 아니라 품질 단계 기준이에요.',
  },
]

// ── 단가 계산 (표 1-6 · 2-3) ─────────────────────────────────────────────
// 반환값은 총 크레딧. 미확인·미확정 조합은 null.

export function videoPrice(
  spec: VideoModelSpec,
  resolution: string,
  seconds: number,
  opts: { audio: boolean; refVideoSec: number; refImages: number; hasVideoRef: boolean },
): number | null {
  const perSec = (table: Record<string, number>): number | null => {
    const rate = table[resolution]
    return rate === undefined ? null : rate * seconds
  }

  switch (spec.id) {
    case 'seedance-2.5':
      // 영상 입력이 있으면 할인 단가
      return perSec(
        opts.hasVideoRef
          ? { '480p': 24, '720p': 55, '1080p': 135 }
          : { '480p': 41, '720p': 92, '1080p': 226 },
      )
    case 'seedance-2.6':
    case 'seedance-2.6-flash':
      return null // 단가 미확정 (정책시트 확인 #62)
    case 'kling-4.0':
      return null // 단가 미확인
    case 'veo-3.1':
      return perSec({ '720p': opts.audio ? 157 : 79, '1080p': opts.audio ? 157 : 79 })
    case 'veo-3.1-fast':
      return perSec({ '720p': opts.audio ? 59 : 39, '1080p': opts.audio ? 59 : 39 })
    case 'gemini-omni-flash':
      return perSec({ '720p': 41 })
    case 'kling-3.0-pro':
      return perSec({ '1080p': opts.audio ? 132 : 88 })
    case 'kling-3.0-4k':
      return perSec({ '4K': 165 })
    case 'kling-omni':
      if (opts.hasVideoRef) return null // 원본 영상 입력 단가 미확정
      return perSec({ '1080p': opts.audio ? 110 : 88 })
    case 'grok-imagine-video':
      return perSec({ '480p': 20, '720p': 28 })
    case 'grok-imagine-video-1.5':
      return perSec({ '480p': 31, '720p': 31 })
    case 'vidu-q3':
      return perSec({ '540p': 28, '720p': 59, '1080p': 63 })
    case 'seedance-2.0':
      return perSec({ '720p': 60 }) // 다른 해상도 단가 미확인
    case 'seedance-2.0-fast':
      return perSec({ '720p': 47 })
    case 'seedance-2.0-mini':
      return null // 단가 미확인
    case 'berry-1.0': {
      const rate = { '480p': 10, '720p': 20, '1080p': 39 }[resolution]
      return rate == null ? null : rate * (opts.refVideoSec + seconds)
    }
    case 'berry-1.0-turbo': {
      const rate = { '480p': 16, '720p': 33, '1080p': 66 }[resolution]
      return rate == null ? null : rate * (opts.refVideoSec + seconds)
    }
    case 'minimax-h3': {
      const rate = { '768p': 31, '2K': 51 }[resolution]
      if (rate == null) return null
      const refImageFee = Math.min(64, Math.max(0, opts.refImages - 5) * 16)
      return rate * (opts.refVideoSec + seconds) + refImageFee
    }
    default:
      return null
  }
}

export function imagePrice(
  spec: ImageModelSpec,
  resolution: string,
  count: number,
  opts: { refImages: number; quality?: string },
): number | null {
  const perImage = (table: Record<string, number>): number | null => {
    const rate = table[resolution]
    return rate === undefined ? null : rate * count
  }

  switch (spec.id) {
    case 'seedream-5.5': {
      // 정책 별표5: 2.61MP 이하 8 · 초과 14 · 4K UHD 31 (cr/장), 참조 1장당 +3
      const base = { '1K': 8, '1.5K': 8, '2K': 14, '4K UHD': 31 }[resolution]
      if (base == null) return null
      return base * count + opts.refImages * 3
    }
    case 'seedream-5.0-lite':
      return perImage({ '2K': 14, '3K': 14 })
    case 'seedream-5.0-pro': {
      const base = { '1K': 18, '2K': 35 }[resolution]
      if (base == null) return null
      // 참조 2장째부터 장당 +1 (결과 수만큼 적용)
      return (base + Math.max(0, opts.refImages - 1)) * count
    }
    case 'nano-banana-2':
      return perImage({ '1K': 26, '2K': 40, '4K': 59 })
    case 'nano-banana-2-lite':
      return perImage({ '1K': 13 })
    case 'nano-banana-pro':
      return perImage({ '1K': 59, '2K': 59, '4K': 118 })
    case 'kling-image-o1':
      return null // Kling Image 4.0 과의 개명 여부 미확인
    case 'z-image':
      return perImage({ '1K': 2, '2K': 8 })
    case 'grok-imagine-image':
      return perImage({ '1K': 8 })
    case 'grok-imagine-pro':
      return null // Grok Imagine Image 2.0 과의 개명 여부 미확인
    case 'gpt-image-2.5': {
      const byQuality: Record<string, number> = {
        Low: 5,
        Medium: 18,
        High: 50,
        XHigh: 98,
        Max: 197,
      }
      const rate = opts.quality ? byQuality[opts.quality] : undefined
      return rate == null ? null : rate * count
    }
    default:
      return null
  }
}

/** 모델 id의 화면 이름. 표에 없으면 id 그대로 */
export const modelLabel = (id: string): string => [...VIDEO_MODELS, ...IMAGE_MODELS].find(m => m.id === id)?.label ?? id

export function videoModelOptions(): { value: string; label: string; badge?: string; desc: string }[] {
  return VIDEO_MODELS.map((m) => ({ value: m.id, label: m.label, badge: m.badge, desc: m.desc }))
}

export function imageModelOptions(): { value: string; label: string; badge?: string; desc: string }[] {
  return IMAGE_MODELS.map((m) => ({ value: m.id, label: m.label, badge: m.badge, desc: m.desc }))
}
