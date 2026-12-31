/**
 * 가이드 콘텐츠 — 정책시트 결정 114의 01~27 번호 매핑 (2026-12-31 Cha 확정).
 * 탭은 번호 순서 그대로다. 설명·단계·팁은 기존 가이드 문구를 해당 번호로 옮긴 것만 쓰고,
 * 없는 항목은 이름과 영상만 표시한다(지어낸 설명 없음).
 * 20 Video Upscaler·22 Lip Sync는 제작 예정, 27 MCP Guide는 번호 제안이라 영상이 없다.
 * 23은 웹사이트 매뉴얼 하위 영상(23_01~23_10) 목록이다.
 */
import guideVideos from './guide-videos.generated.json'

export interface GuideVideoItem {
  number: string
  file: string
  id: string
  title: string
}

export interface GuideTool {
  /** 가이드 번호 01~27 */
  number: string
  slug: string
  name: string
  eyebrow: string
  subtitle: string
  description: string
  modes: string[]
  steps: string[]
  tip: string[]
  sourceFile?: string
  /** planned=제작 예정, proposed=번호 제안 (둘 다 영상 없음) */
  status?: 'planned' | 'proposed'
  /** 드라이브 가이드 영상 파일 id (대표) */
  driveFileId?: string
  /** 드라이브 가이드 영상 목록 (generated json에서 주입) */
  driveVideos?: GuideVideoItem[]
  useLabel?: string
  href?: { mo: string; pc: string; ta: string }
}

export const GUIDE_TOOLS: [GuideTool, ...GuideTool[]] = [
  { number: '01', slug: '01-image-generator', name: 'Image Generator', eyebrow: '이미지', subtitle: '이미지 모델별 옵션과 Seedream 5.5의 레이어 분리·이동을 보여줘요.', description: '모델마다 참조 이미지 한도와 출력 해상도가 다르므로 생성 전에 옵션을 확인합니다. Seedream 5.5에서는 결과를 레이어로 분리해 표시·순서·위치를 조정할 수 있습니다.', modes: ['생성 Image Generator'], steps: ['모델마다 참조 이미지 한도와 출력 해상도가 다르므로 생성 전에 옵션을 확인합니다.', 'Seedream 5.5에서는 결과를 레이어로 분리해 표시·순서·위치를 조정할 수 있습니다.'], tip: [], useLabel: '이미지 생성 바로 사용하기', href: { mo: '#mo-10', pc: '#screen-10', ta: '#screen-ta-10' } },
  { number: '02', slug: '02-video-generator', name: 'Video Generator', eyebrow: '영상', subtitle: '모델마다 다른 참조 한도, 생성 시간, 출력 해상도를 확인하는 방법이에요.', description: '모델을 바꾸면 참조 슬롯과 길이·해상도 옵션이 그 모델 기준으로 바뀝니다. 참조를 받지 않는 모델은 슬롯이 비활성화되고 이유가 함께 표시됩니다. 연출은 프롬프트 패널에서 일반·컷 Director\'s Cut·시퀀스 Director\'s Sequence 중 고릅니다.', modes: ['연출 일반', '연출 컷 Director\'s Cut', '연출 시퀀스 Director\'s Sequence'], steps: ['모델을 바꾸면 참조 슬롯과 길이·해상도 옵션이 그 모델 기준으로 바뀝니다.', '참조를 받지 않는 모델은 슬롯이 비활성화되고 이유가 함께 표시됩니다.'], tip: [], useLabel: '영상 바로 사용하기', href: { mo: '#mo-13', pc: '#screen-13', ta: '#screen-ta-13' } },
  { number: '03', slug: '03-upscale', name: 'Upscale', eyebrow: '영상 다듬기', subtitle: '', description: '', modes: ['업스케일 이미지 Upscaler'], steps: [], tip: [], useLabel: '다듬기 바로 사용하기', href: { mo: '#mo-16', pc: '#screen-16', ta: '#screen-ta-16' } },
  { number: '04', slug: '04-face-swap', name: 'Face Swap', eyebrow: '이미지 다듬기', subtitle: '', description: '', modes: ['얼굴 바꾸기 Face Swap'], steps: [], tip: [], useLabel: '이미지 다듬기 바로 사용하기', href: { mo: '#mo-12', pc: '#screen-12', ta: '#screen-ta-12' } },
  { number: '05', slug: '05-auto-angle-generator', name: 'Auto Angle Generator', eyebrow: '이미지 다듬기', subtitle: '', description: '', modes: ['앵글 Auto Angle Generator'], steps: [], tip: [], useLabel: '이미지 다듬기 바로 사용하기', href: { mo: '#mo-12', pc: '#screen-12', ta: '#screen-ta-12' } },
  { number: '06', slug: '06-cinematic-image-blender', name: 'Cinematic Image Blender', eyebrow: '이미지 다듬기', subtitle: '', description: '', modes: ['블렌드 Cinematic Image Blender'], steps: [], tip: [], useLabel: '이미지 다듬기 바로 사용하기', href: { mo: '#mo-12', pc: '#screen-12', ta: '#screen-ta-12' } },
  { number: '07', slug: '07-expression-transformer', name: 'Expression Transformer', eyebrow: '이미지 다듬기', subtitle: '', description: '', modes: ['보정 Expression Transformer'], steps: [], tip: [], useLabel: '이미지 다듬기 바로 사용하기', href: { mo: '#mo-12', pc: '#screen-12', ta: '#screen-ta-12' } },
  { number: '08', slug: '08-directors-cut', name: 'Director\'s Cut', eyebrow: '영상', subtitle: '', description: '', modes: [], steps: [], tip: [], useLabel: '영상 바로 사용하기', href: { mo: '#mo-13', pc: '#screen-13', ta: '#screen-ta-13' } },
  { number: '09', slug: '09-art-director-pro', name: 'Art Director Pro', eyebrow: '이미지 다듬기', subtitle: '', description: '', modes: ['보정 Art Director Pro'], steps: [], tip: [], useLabel: '이미지 다듬기 바로 사용하기', href: { mo: '#mo-12', pc: '#screen-12', ta: '#screen-ta-12' } },
  { number: '10', slug: '10-scene-snap', name: 'Scene Snap', eyebrow: '영상', subtitle: '', description: '', modes: [], steps: [], tip: [], useLabel: '영상 바로 사용하기', href: { mo: '#mo-13', pc: '#screen-13', ta: '#screen-ta-13' } },
  { number: '11', slug: '11-cloth-swap', name: 'Cloth Swap', eyebrow: '이미지 다듬기', subtitle: '', description: '', modes: ['얼굴 바꾸기 ClothSwap'], steps: [], tip: [], useLabel: '이미지 다듬기 바로 사용하기', href: { mo: '#mo-12', pc: '#screen-12', ta: '#screen-ta-12' } },
  { number: '12', slug: '12-youtube-ref', name: 'YouTube Ref', eyebrow: '영상', subtitle: '', description: '', modes: [], steps: [], tip: [], useLabel: '영상 바로 사용하기', href: { mo: '#mo-13', pc: '#screen-13', ta: '#screen-ta-13' } },
  { number: '13', slug: '13-spinangle', name: 'SpinAngle', eyebrow: '이미지 다듬기', subtitle: '', description: '', modes: ['앵글 SpinAngle'], steps: [], tip: [], useLabel: '이미지 다듬기 바로 사용하기', href: { mo: '#mo-12', pc: '#screen-12', ta: '#screen-ta-12' } },
  { number: '14', slug: '14-cinegrade-ai', name: 'CineGrade AI', eyebrow: '영상 다듬기', subtitle: '', description: '', modes: ['색보정 CineGrade AI'], steps: [], tip: [], useLabel: '다듬기 바로 사용하기', href: { mo: '#mo-16', pc: '#screen-16', ta: '#screen-ta-16' } },
  { number: '15', slug: '15-arrow-view', name: 'Arrow View', eyebrow: '이미지 다듬기', subtitle: '', description: '', modes: ['앵글 Arrow View'], steps: [], tip: [], useLabel: '이미지 다듬기 바로 사용하기', href: { mo: '#mo-12', pc: '#screen-12', ta: '#screen-ta-12' } },
  { number: '16', slug: '16-directors-sequence', name: 'Director\'s Sequence', eyebrow: '영상', subtitle: '', description: '', modes: [], steps: [], tip: [], useLabel: '영상 바로 사용하기', href: { mo: '#mo-13', pc: '#screen-13', ta: '#screen-ta-13' } },
  { number: '17', slug: '17-turn', name: 'Turn', eyebrow: '이미지 준비', subtitle: '인물·공간 시트와 Turn으로 일관성을 먼저 고정해요.', description: '사진 한 장으로 공간 한 면을 만들고 여섯 면(큐브맵)을 생성해 360° 배경을 고정합니다. 앙각·부감·동선이 바뀌어도 컷마다 방이 바뀌지 않는 공간 일관성을 제공합니다.', modes: ['인물 시트', '공간 시트', '360° 공간 Turn'], steps: ['Reference 단계에서 Front / Left / Right / Back 이미지를 넣거나 Description만 작성합니다.', 'Generate로 360° HDRI 큐브맵을 만들고 3D Preview에서 카메라 시점을 지정합니다.', '필요하면 Cube Map의 Inpaint 및 부분 수정 기능으로 방향별 디테일을 수정합니다.', '원하는 시점을 Freeze Frame으로 저장합니다.', 'Production에서 인물·액션·조명·Cinema Style과 캐스트 레퍼런스를 설정해 최종 컷을 완성합니다.'], tip: ['Turn은 플렉스보드로 들어가기 전 공간을 먼저 고정하는 0단계 필수 도구입니다.', '여섯 면이 고정되면 앙각, 부감, 좌우 동선에서도 일관된 공간 렌더링이 가능합니다.'], sourceFile: 'Turn_KR.html', useLabel: '시트 바로 사용하기', href: { mo: '#mo-07', pc: '#screen-07', ta: '#screen-ta-07' } },
  { number: '18', slug: '18-blocking-board', name: 'Blocking Board', eyebrow: '영상 준비', subtitle: '도면과 3D 무대에서 인물 위치·동선·카메라를 먼저 설계하는 방법이에요.', description: '공간 도면에 인물과 소품을 배치하고 카메라 위치를 정합니다. 확정한 블로킹을 영상 프롬프트와 참조 자료로 이어서 사용할 수 있습니다.', modes: ['Blocking Board'], steps: ['공간 도면에 인물과 소품을 배치하고 카메라 위치를 정합니다.', '확정한 블로킹을 영상 프롬프트와 참조 자료로 이어서 사용할 수 있습니다.'], tip: [], useLabel: '블로킹보드 바로 사용하기', href: { mo: '#mo-42', pc: '#screen-42', ta: '#screen-ta-42' } },
  { number: '19', slug: '19-flexboard', name: 'FlexBoard', eyebrow: '영상 준비', subtitle: '장면을 컷으로 나누고 연속성을 유지하며 스토리보드를 완성하는 방법이에요.', description: '장면 설명을 컷 단위로 나누고 각 컷의 그림과 설명을 다듬습니다. 인물·의상·공간이 이어지도록 연속성 참조를 확인한 뒤 영상 생성으로 넘깁니다.', modes: ['Flex Board'], steps: ['장면 설명을 컷 단위로 나누고 각 컷의 그림과 설명을 다듬습니다.', '인물·의상·공간이 이어지도록 연속성 참조를 확인한 뒤 영상 생성으로 넘깁니다.'], tip: [], useLabel: '플렉스보드 바로 사용하기', href: { mo: '#mo-41', pc: '#screen-41', ta: '#screen-ta-41' } },
  { number: '20', slug: '20-video-upscaler', name: 'Video Upscaler', eyebrow: '영상 다듬기', subtitle: '', description: '', modes: ['업스케일 영상 Video Upscaler'], steps: [], tip: [], status: 'planned', useLabel: '다듬기 바로 사용하기', href: { mo: '#mo-16', pc: '#screen-16', ta: '#screen-ta-16' } },
  { number: '21', slug: '21-asset-library', name: 'Asset Library', eyebrow: '관리', subtitle: '생성물과 프롬프트를 보관하고 레퍼런스로 다시 가져오는 방법이에요.', description: '생성물에는 사용한 프롬프트와 모델·옵션이 함께 보관됩니다. 라이브러리에서 고른 에셋은 영상·이미지·Flex Board·Blocking Board의 레퍼런스로 다시 쓸 수 있습니다.', modes: [], steps: ['생성물에는 사용한 프롬프트와 모델·옵션이 함께 보관됩니다.', '라이브러리에서 고른 에셋은 영상·이미지·Flex Board·Blocking Board의 레퍼런스로 다시 쓸 수 있습니다.'], tip: [], useLabel: '라이브러리 바로 사용하기', href: { mo: '#mo-18', pc: '#screen-19', ta: '#screen-ta-19' } },
  { number: '22', slug: '22-lip-sync', name: 'Lip Sync', eyebrow: '영상 다듬기', subtitle: '', description: '', modes: ['오디오 Lip Sync'], steps: [], tip: [], status: 'planned', useLabel: '다듬기 바로 사용하기', href: { mo: '#mo-16', pc: '#screen-16', ta: '#screen-ta-16' } },
  { number: '23', slug: '23-website-manual', name: 'Xconda Website User Manual', eyebrow: '시작', subtitle: '', description: '', modes: [], steps: [], tip: [], href: undefined },
  { number: '24', slug: '24-ai-web-drama', name: 'AI Web Drama for Beginners', eyebrow: '시작', subtitle: '', description: '', modes: [], steps: [], tip: [], href: undefined },
  { number: '25', slug: '25-workspace-guide', name: 'Xconda Workspace Guide', eyebrow: '관리', subtitle: '조직 멤버를 초대하고 프로젝트별 크레딧 예산을 나누는 방법이에요.', description: '조직 관리자는 멤버를 초대하고 구성원 이름을 변경할 수 있습니다. 프로젝트 예산을 나누면 각 프로젝트의 사용량을 따로 확인할 수 있습니다.', modes: [], steps: ['조직 관리자는 멤버를 초대하고 구성원 이름을 변경할 수 있습니다.', '프로젝트 예산을 나누면 각 프로젝트의 사용량을 따로 확인할 수 있습니다.'], tip: [], useLabel: '워크스페이스 바로 사용하기', href: { mo: '#mo-45', pc: '#screen-45', ta: '#screen-ta-45' } },
  { number: '26', slug: '26-website-quickstart', name: 'Website Quickstart', eyebrow: '시작', subtitle: '', description: '', modes: [], steps: [], tip: [], href: undefined },
  { number: '27', slug: '27-mcp-guide', name: 'MCP Guide', eyebrow: '관리', subtitle: '외부 도구에서 Xconda를 연결하고 견적을 승인한 뒤 실행하는 방법이에요.', description: '연결 후에는 실행 전에 예상 크레딧 견적을 먼저 확인합니다. 승인한 작업만 실행되며 실패한 작업의 크레딧 처리 상태를 확인할 수 있습니다.', modes: [], steps: ['연결 후에는 실행 전에 예상 크레딧 견적을 먼저 확인합니다.', '승인한 작업만 실행되며 실패한 작업의 크레딧 처리 상태를 확인할 수 있습니다.'], tip: [], status: 'proposed', useLabel: 'MCP 바로 사용하기', href: { mo: '#mo-43', pc: '#screen-43', ta: '#screen-ta-43' } },
]

// 드라이브 영상 매핑은 scripts/sync-guide-videos.mjs가 생성한 파일이 정본이다.
// 번호 기준으로 배정되며, 23_xx 매뉴얼은 23번 항목 하위 목록으로 들어간다.
type GeneratedVideo = { number: string, file: string, id: string }
const generatedVideos = (guideVideos as { videos: Record<string, GeneratedVideo[]> }).videos
const videoTitle = (file: string) => file
  .replace(/_KO\.mp4$/i, '')
  .replace(/^\d{2}(_\d{2})?_/, '')
  .replace(/^Website_Manual_/, '')
  .replaceAll('_', ' ')
for (const tool of GUIDE_TOOLS) {
  const list = tool.status ? [] : (generatedVideos[tool.slug] ?? [])
  tool.driveVideos = list.map((v) => ({ ...v, title: videoTitle(v.file) }))
  if (list[0]) tool.driveFileId = list[0].id
}

/** 옛 도구 slug → 01~27 번호 slug (기존 딥링크·초기 도구 유지) */
const GUIDE_SLUG_ALIAS: Record<string, string> = {
  sheet: '17-turn',
  turn: '17-turn',
  'image-create': '01-image-generator',
  image: '01-image-generator',
  'image-work': '01-image-generator',
  'image-polish': '04-face-swap',
  'flex-board': '19-flexboard',
  'blocking-board': '18-blocking-board',
  video: '02-video-generator',
  'directors-cut': '08-directors-cut',
  post: '14-cinegrade-ai',
  audio: '22-lip-sync',
  library: '21-asset-library',
  workspace: '25-workspace-guide',
  start: '26-website-quickstart',
  mcp: '27-mcp-guide',
}

export const guideToolBySlug = (slug: string) =>
  GUIDE_TOOLS.find((tool) => tool.slug === (GUIDE_SLUG_ALIAS[slug] ?? slug)) ?? GUIDE_TOOLS[0]
