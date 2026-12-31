/**
 * 가이드 콘텐츠 — IA v0.9 6화면 구조 (2026-12-17 Cha 지적: 가이드 통일).
 * 탭 순서: 이미지 준비·시트 / 이미지 제작·이미지 생성 / 이미지 다듬기·이미지 다듬기 / 영상 준비·플렉스보드 /
 * 영상 준비·블로킹보드 / 영상 제작·영상 / 영상 다듬기, 뒤에 라이브러리·워크스페이스·MCP.
 * 오디오는 별도 탭 없이 다듬기 안에, Directors Cut은 영상 제작의 연출 선택(컷)으로 표기한다. 영상 편집 기능은 없다.
 * 본문은 기존 가이드 문구 재사용 — 없는 콘텐츠는 지어내지 않는다.
 * Turn은 운영 화면 스크린샷(2026-12-12) 문구를 그대로 옮겼다.
 */
import guideVideos from './guide-videos.generated.json'

export interface GuideVideoItem {
  number: string
  file: string
  id: string
  title: string
}

export interface GuideTool {
  slug: string
  tab: string
  eyebrow: string
  heading: string
  subtitle: string
  description: string
  /** 화면 안 모드·선택지 (도구 이름은 모드 탭에 남긴다) */
  modes: string[]
  steps: string[]
  tip: string[]
  sourceFile?: string
  /** 가이드 영상 URL. 운영 패턴: https://hub.xconda.ai/assets/guides/current/video/{no}_{ko|en}.mp4
   *  번호가 확정된 도구만 채운다. 없으면 프리뷰 샘플 영상(목업)으로 재생한다. */
  videoSrc?: string
  /** 구글 드라이브 가이드 영상 파일 id (Korean 폴더 실파일, 2026-12-31 확인).
   *  재생은 drive.google.com/file/d/{id}/preview 임베드. 없으면 샘플 목업. */
  driveFileId?: string
  /** 드라이브 가이드 영상 목록 (generated json에서 주입, 첫 번째가 대표) */
  driveVideos?: GuideVideoItem[]
  useLabel: string
  href: { mo: string; pc: string; ta: string }
}

export const GUIDE_TOOLS: [GuideTool, ...GuideTool[]] = [
  {
    slug: 'sheet', tab: '이미지 준비·시트', eyebrow: '이미지 · 준비', heading: '이미지 준비·시트',
    subtitle: '인물·공간 시트와 Turn으로 일관성을 먼저 고정해요.',
    description: '사진 한 장으로 공간 한 면을 만들고 여섯 면(큐브맵)을 생성해 360° 배경을 고정합니다. 앙각·부감·동선이 바뀌어도 컷마다 방이 바뀌지 않는 공간 일관성을 제공합니다.',
    modes: ['인물 시트', '공간 시트', '360° 공간 Turn'],
    steps: [
      'Reference 단계에서 Front / Left / Right / Back 이미지를 넣거나 Description만 작성합니다.',
      'Generate로 360° HDRI 큐브맵을 만들고 3D Preview에서 카메라 시점을 지정합니다.',
      '필요하면 Cube Map의 Inpaint 및 부분 수정 기능으로 방향별 디테일을 수정합니다.',
      '원하는 시점을 Freeze Frame으로 저장합니다.',
      'Production에서 인물·액션·조명·Cinema Style과 캐스트 레퍼런스를 설정해 최종 컷을 완성합니다.',
    ],
    tip: [
      'Turn은 플렉스보드로 들어가기 전 공간을 먼저 고정하는 0단계 필수 도구입니다.',
      '여섯 면이 고정되면 앙각, 부감, 좌우 동선에서도 일관된 공간 렌더링이 가능합니다.',
    ],
    sourceFile: 'Turn_KR.html',
    driveFileId: '1mva5dTweOEcIvh7je54tTHJ4fU6tvIwN', // 17_Turn_KO.mp4
    useLabel: '시트 바로 사용하기',
    href: { mo: '#mo-07', pc: '#screen-07', ta: '#screen-ta-07' },
  },
  {
    slug: 'image-create', tab: '이미지 제작·이미지 생성', eyebrow: '이미지 · 제작', heading: '이미지 제작·이미지 생성',
    subtitle: '이미지 모델별 옵션과 Seedream 5.5의 레이어 분리·이동을 보여줘요.',
    description: '모델마다 참조 이미지 한도와 출력 해상도가 다르므로 생성 전에 옵션을 확인합니다. Seedream 5.5에서는 결과를 레이어로 분리해 표시·순서·위치를 조정할 수 있습니다.',
    modes: ['생성 Image Generator'],
    steps: [
      '모델마다 참조 이미지 한도와 출력 해상도가 다르므로 생성 전에 옵션을 확인합니다.',
      'Seedream 5.5에서는 결과를 레이어로 분리해 표시·순서·위치를 조정할 수 있습니다.',
    ],
    tip: [],
    driveFileId: '16oeinmopTX6ynhPrxjXRGyF4QrP1lAh8', // 01_Image_Generator_KO.mp4
    useLabel: '이미지 생성 바로 사용하기',
    href: { mo: '#mo-10', pc: '#screen-10', ta: '#screen-ta-10' },
  },
  {
    slug: 'image-polish', tab: '이미지 다듬기·이미지 다듬기', eyebrow: '이미지 · 다듬기', heading: '이미지 다듬기·이미지 다듬기',
    subtitle: '얼굴 바꾸기·보정·블렌드·앵글을 모드 탭으로 골라요.',
    description: '생성한 이미지나 라이브러리 이미지를 골라 얼굴 바꾸기, 보정, 블렌드, 앵글 모드로 다듬습니다.',
    modes: ['얼굴 바꾸기 Face Swap', '얼굴 바꾸기 ClothSwap', '보정 Expression Transformer', '보정 Art Director Pro', '블렌드 Cinematic Image Blender', '앵글 Auto Angle Generator', '앵글 SpinAngle', '앵글 Arrow View'],
    steps: [
      '다듬을 이미지를 고릅니다.',
      '얼굴 바꾸기·보정·블렌드·앵글 중 모드를 골라 적용합니다.',
    ],
    tip: [],
    useLabel: '이미지 다듬기 바로 사용하기',
    href: { mo: '#mo-12', pc: '#screen-12', ta: '#screen-ta-12' },
  },
  {
    slug: 'flex-board', tab: '영상 준비·플렉스보드', eyebrow: '영상 · 준비', heading: '영상 준비·플렉스보드',
    subtitle: '장면을 컷으로 나누고 연속성을 유지하며 스토리보드를 완성하는 방법이에요.',
    description: '장면 설명을 컷 단위로 나누고 각 컷의 그림과 설명을 다듬습니다. 인물·의상·공간이 이어지도록 연속성 참조를 확인한 뒤 영상 생성으로 넘깁니다.',
    modes: ['Flex Board'],
    steps: [
      '장면 설명을 컷 단위로 나누고 각 컷의 그림과 설명을 다듬습니다.',
      '인물·의상·공간이 이어지도록 연속성 참조를 확인한 뒤 영상 생성으로 넘깁니다.',
    ],
    tip: [],
    driveFileId: '1pUu7WD1LZbtFvqAfqZhS6PWP1p7BVP4N', // 19_FlexBoard_KO.mp4
    useLabel: '플렉스보드 바로 사용하기',
    href: { mo: '#mo-41', pc: '#screen-41', ta: '#screen-ta-41' },
  },
  {
    slug: 'blocking-board', tab: '영상 준비·블로킹보드', eyebrow: '영상 · 준비', heading: '영상 준비·블로킹보드',
    subtitle: '도면과 3D 무대에서 인물 위치·동선·카메라를 먼저 설계하는 방법이에요.',
    description: '공간 도면에 인물과 소품을 배치하고 카메라 위치를 정합니다. 확정한 블로킹을 영상 프롬프트와 참조 자료로 이어서 사용할 수 있습니다.',
    modes: ['Blocking Board'],
    steps: [
      '공간 도면에 인물과 소품을 배치하고 카메라 위치를 정합니다.',
      '확정한 블로킹을 영상 프롬프트와 참조 자료로 이어서 사용할 수 있습니다.',
    ],
    tip: [],
    driveFileId: '176Nc4x9XarZ_PYuFToNhcIr6g2y_rXCX', // 18_Blocking_Board_KO.mp4
    useLabel: '블로킹보드 바로 사용하기',
    href: { mo: '#mo-42', pc: '#screen-42', ta: '#screen-ta-42' },
  },
  {
    slug: 'video', tab: '영상 제작·영상', eyebrow: '영상 · 제작', heading: '영상 제작·영상',
    subtitle: '모델마다 다른 참조 한도, 생성 시간, 출력 해상도를 확인하는 방법이에요.',
    description: '모델을 바꾸면 참조 슬롯과 길이·해상도 옵션이 그 모델 기준으로 바뀝니다. 참조를 받지 않는 모델은 슬롯이 비활성화되고 이유가 함께 표시됩니다. 연출은 프롬프트 패널에서 일반·컷 Director\'s Cut·시퀀스 Director\'s Sequence 중 고릅니다.',
    modes: ['연출 일반', "연출 컷 Director's Cut", "연출 시퀀스 Director's Sequence"],
    steps: [
      '모델을 바꾸면 참조 슬롯과 길이·해상도 옵션이 그 모델 기준으로 바뀝니다.',
      '참조를 받지 않는 모델은 슬롯이 비활성화되고 이유가 함께 표시됩니다.',
    ],
    tip: [],
    driveFileId: '1TjyKbBqA2UbRvvzHQeDPg1pf9Axg_xiw', // 02_Video_Generator_KO.mp4
    useLabel: '영상 바로 사용하기',
    href: { mo: '#mo-13', pc: '#screen-13', ta: '#screen-ta-13' },
  },
  {
    slug: 'post', tab: '영상 다듬기', eyebrow: '영상 · 다듬기', heading: '영상 다듬기',
    subtitle: '색보정·업스케일·오디오를 한 화면 탭에서 다듬어요.',
    description: '목소리나 배경음을 고르고 미리 들어본 뒤 생성합니다. 완성한 오디오는 라이브러리에 보관해 다른 영상에서도 다시 쓸 수 있습니다.',
    modes: ['색보정 CineGrade AI', '업스케일 이미지 Upscaler', '업스케일 영상 Video Upscaler', '오디오 Lip Sync', '오디오 배경음악 생성'],
    steps: [
      '목소리나 배경음을 고르고 미리 들어본 뒤 생성합니다.',
      '완성한 오디오는 라이브러리에 보관해 다른 영상에서도 다시 쓸 수 있습니다.',
    ],
    tip: [],
    useLabel: '다듬기 바로 사용하기',
    href: { mo: '#mo-16', pc: '#screen-16', ta: '#screen-ta-16' },
  },
  {
    slug: 'library', tab: '라이브러리', eyebrow: '관리', heading: '라이브러리',
    subtitle: '생성물과 프롬프트를 보관하고 레퍼런스로 다시 가져오는 방법이에요.',
    description: '생성물에는 사용한 프롬프트와 모델·옵션이 함께 보관됩니다. 라이브러리에서 고른 에셋은 영상·이미지·Flex Board·Blocking Board의 레퍼런스로 다시 쓸 수 있습니다.',
    modes: [],
    steps: [
      '생성물에는 사용한 프롬프트와 모델·옵션이 함께 보관됩니다.',
      '라이브러리에서 고른 에셋은 영상·이미지·Flex Board·Blocking Board의 레퍼런스로 다시 쓸 수 있습니다.',
    ],
    tip: [],
    driveFileId: '1le6TTi7YIRMqs_9tev85w76Z-1lt-xd-', // 21_Asset_Library_KO.mp4
    useLabel: '라이브러리 바로 사용하기',
    href: { mo: '#mo-18', pc: '#screen-19', ta: '#screen-ta-19' },
  },
  {
    slug: 'workspace', tab: '워크스페이스', eyebrow: '관리', heading: '워크스페이스',
    subtitle: '조직 멤버를 초대하고 프로젝트별 크레딧 예산을 나누는 방법이에요.',
    description: '조직 관리자는 멤버를 초대하고 구성원 이름을 변경할 수 있습니다. 프로젝트 예산을 나누면 각 프로젝트의 사용량을 따로 확인할 수 있습니다.',
    modes: [],
    steps: [
      '조직 관리자는 멤버를 초대하고 구성원 이름을 변경할 수 있습니다.',
      '프로젝트 예산을 나누면 각 프로젝트의 사용량을 따로 확인할 수 있습니다.',
    ],
    tip: [],
    driveFileId: '1AOsJQMoAn2qDajQWZGPbjktC8_5ApA_x', // 25_Workspace_KO.mp4
    useLabel: '워크스페이스 바로 사용하기',
    href: { mo: '#mo-45', pc: '#screen-45', ta: '#screen-ta-45' },
  },
  {
    slug: 'start', tab: '시작하기', eyebrow: '시작', heading: '시작하기',
    subtitle: '처음 쓰는 순서와 크레딧 확인, 도구 선택을 모아둔 영상입니다.',
    description: '웹사이트 퀵스타트와 매뉴얼, AI 웹드라마 입문 영상을 한곳에 모았습니다.',
    modes: [],
    steps: [],
    tip: [],
    useLabel: '스튜디오 바로 사용하기',
    href: { mo: '#mo-07', pc: '#screen-07', ta: '#screen-ta-07' },
  },
  {
    slug: 'mcp', tab: 'MCP', eyebrow: '관리', heading: 'MCP',
    subtitle: '외부 도구에서 Xconda를 연결하고 견적을 승인한 뒤 실행하는 방법이에요.',
    description: '연결 후에는 실행 전에 예상 크레딧 견적을 먼저 확인합니다. 승인한 작업만 실행되며 실패한 작업의 크레딧 처리 상태를 확인할 수 있습니다.',
    modes: [],
    steps: [
      '연결 후에는 실행 전에 예상 크레딧 견적을 먼저 확인합니다.',
      '승인한 작업만 실행되며 실패한 작업의 크레딧 처리 상태를 확인할 수 있습니다.',
    ],
    tip: [],
    useLabel: 'MCP 바로 사용하기',
    href: { mo: '#mo-43', pc: '#screen-43', ta: '#screen-ta-43' },
  },
]

// 드라이브 영상 매핑은 scripts/sync-guide-videos.mjs가 생성한 파일이 정본이다.
// 영상 추가·삭제·교체는 드라이브에서 하고 스크립트를 다시 돌리면 반영된다.
type GeneratedVideo = { number: string, file: string, id: string }
const generatedVideos = (guideVideos as { videos: Record<string, GeneratedVideo[]> }).videos
const videoTitle = (file: string) => file
  .replace(/_KO\.mp4$/i, '')
  .replace(/^\d{2}(_\d{2})?_/, '')
  .replace(/^Website_Manual_/, '')
  .replaceAll('_', ' ')
for (const tool of GUIDE_TOOLS) {
  const list = generatedVideos[tool.slug] ?? []
  tool.driveVideos = list.map((v) => ({ ...v, title: videoTitle(v.file) }))
  if (list[0]) tool.driveFileId = list[0].id
  else if (tool.driveFileId) delete tool.driveFileId
}

/** 옛 도구 slug → IA v0.9 화면 slug (기존 딥링크·초기 도구 유지) */
const GUIDE_SLUG_ALIAS: Record<string, string> = {
  turn: 'sheet',
  image: 'image-create',
  'image-work': 'image-create',
  'directors-cut': 'video',
  audio: 'post',
}

export const guideToolBySlug = (slug: string) =>
  GUIDE_TOOLS.find((tool) => tool.slug === (GUIDE_SLUG_ALIAS[slug] ?? slug)) ?? GUIDE_TOOLS[0]
