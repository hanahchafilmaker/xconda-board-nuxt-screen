/**
 * 운영 가이드(www.xconda.ai) 구조의 도구별 가이드 콘텐츠.
 * Turn은 운영 화면 스크린샷(2026-12-12) 문구를 그대로 옮겼고,
 * 나머지는 허브 콘텐츠(hub-content.ts)의 요약·본문을 재사용한다.
 * 내용이 없는 도구는 구조만 두고 준비 중으로 표시한다.
 */
export interface GuideTool {
  slug: string
  tab: string
  eyebrow: string
  heading: string
  subtitle: string
  description: string
  steps: string[]
  tip: string[]
  sourceFile?: string
  useLabel: string
  href: { mo: string; pc: string; ta: string }
}

export const GUIDE_TOOLS: [GuideTool, ...GuideTool[]] = [
  {
    slug: 'turn', tab: 'Turn', eyebrow: '핵심 스튜디오 · 01', heading: 'Turn (턴)',
    subtitle: '사진 1장으로 360° 공간 생성 및 배경·공간 고정',
    description: '사진 한 장으로 공간 한 면을 만들고 여섯 면(큐브맵)을 생성해 360° 배경을 고정합니다. 앙각·부감·동선이 바뀌어도 컷마다 방이 바뀌지 않는 공간 일관성을 제공합니다.',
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
    useLabel: 'Turn 바로 사용하기',
    href: { mo: '#mo-04', pc: '#screen-09', ta: '#screen-ta-09' },
  },
  {
    slug: 'flex-board', tab: 'Flex Board', eyebrow: '핵심 스튜디오 · 02', heading: 'Flex Board (플렉스보드)',
    subtitle: '장면을 컷으로 나누고 연속성을 유지하며 스토리보드를 완성하는 방법이에요.',
    description: '장면 설명을 컷 단위로 나누고 각 컷의 그림과 설명을 다듬습니다. 인물·의상·공간이 이어지도록 연속성 참조를 확인한 뒤 영상 생성으로 넘깁니다.',
    steps: [
      '장면 설명을 컷 단위로 나누고 각 컷의 그림과 설명을 다듬습니다.',
      '인물·의상·공간이 이어지도록 연속성 참조를 확인한 뒤 영상 생성으로 넘깁니다.',
    ],
    tip: [],
    useLabel: 'Flex Board 바로 사용하기',
    href: { mo: '#mo-41', pc: '#screen-41', ta: '#screen-ta-41' },
  },
  {
    slug: 'blocking-board', tab: 'Blocking Board', eyebrow: '핵심 스튜디오 · 03', heading: 'Blocking Board (블로킹보드)',
    subtitle: '도면과 3D 무대에서 인물 위치·동선·카메라를 먼저 설계하는 방법이에요.',
    description: '공간 도면에 인물과 소품을 배치하고 카메라 위치를 정합니다. 확정한 블로킹을 영상 프롬프트와 참조 자료로 이어서 사용할 수 있습니다.',
    steps: [
      '공간 도면에 인물과 소품을 배치하고 카메라 위치를 정합니다.',
      '확정한 블로킹을 영상 프롬프트와 참조 자료로 이어서 사용할 수 있습니다.',
    ],
    tip: [],
    useLabel: 'Blocking Board 바로 사용하기',
    href: { mo: '#mo-42', pc: '#screen-42', ta: '#screen-ta-42' },
  },
  {
    slug: 'directors-cut', tab: 'Directors Cut', eyebrow: '핵심 스튜디오 · 04', heading: 'Directors Cut',
    subtitle: '', description: '', steps: [], tip: [],
    useLabel: 'Directors Cut 바로 사용하기',
    href: { mo: '#mo-03', pc: '#screen-06', ta: '#screen-ta-06' },
  },
  {
    slug: 'video', tab: '영상 생성', eyebrow: '생성 · 05', heading: '영상 생성',
    subtitle: '모델마다 다른 참조 한도, 생성 시간, 출력 해상도를 확인하는 방법이에요.',
    description: '모델을 바꾸면 참조 슬롯과 길이·해상도 옵션이 그 모델 기준으로 바뀝니다. 참조를 받지 않는 모델은 슬롯이 비활성화되고 이유가 함께 표시됩니다.',
    steps: [
      '모델을 바꾸면 참조 슬롯과 길이·해상도 옵션이 그 모델 기준으로 바뀝니다.',
      '참조를 받지 않는 모델은 슬롯이 비활성화되고 이유가 함께 표시됩니다.',
    ],
    tip: [],
    useLabel: '영상 생성 바로 사용하기',
    href: { mo: '#mo-06', pc: '#screen-13', ta: '#screen-ta-13' },
  },
  {
    slug: 'image', tab: '이미지 생성', eyebrow: '생성 · 06', heading: '이미지 생성',
    subtitle: '이미지 모델별 옵션과 Seedream 5.5의 레이어 분리·이동을 보여줘요.',
    description: '모델마다 참조 이미지 한도와 출력 해상도가 다르므로 생성 전에 옵션을 확인합니다. Seedream 5.5에서는 결과를 레이어로 분리해 표시·순서·위치를 조정할 수 있습니다.',
    steps: [
      '모델마다 참조 이미지 한도와 출력 해상도가 다르므로 생성 전에 옵션을 확인합니다.',
      'Seedream 5.5에서는 결과를 레이어로 분리해 표시·순서·위치를 조정할 수 있습니다.',
    ],
    tip: [],
    useLabel: '이미지 생성 바로 사용하기',
    href: { mo: '#mo-05', pc: '#screen-10', ta: '#screen-ta-10' },
  },
  {
    slug: 'audio', tab: '오디오', eyebrow: '생성 · 07', heading: '오디오',
    subtitle: '목소리와 배경음을 만들고 결과 영상에 사용하는 기본 흐름이에요.',
    description: '목소리나 배경음을 고르고 미리 들어본 뒤 생성합니다. 완성한 오디오는 라이브러리에 보관해 다른 영상에서도 다시 쓸 수 있습니다.',
    steps: [
      '목소리나 배경음을 고르고 미리 들어본 뒤 생성합니다.',
      '완성한 오디오는 라이브러리에 보관해 다른 영상에서도 다시 쓸 수 있습니다.',
    ],
    tip: [],
    useLabel: '오디오 바로 사용하기',
    href: { mo: '#mo-10', pc: '#screen-17', ta: '#screen-ta-17' },
  },
  {
    slug: 'library', tab: '라이브러리', eyebrow: '관리 · 08', heading: '라이브러리',
    subtitle: '생성물과 프롬프트를 보관하고 레퍼런스로 다시 가져오는 방법이에요.',
    description: '생성물에는 사용한 프롬프트와 모델·옵션이 함께 보관됩니다. 라이브러리에서 고른 에셋은 영상·이미지·Flex Board·Blocking Board의 레퍼런스로 다시 쓸 수 있습니다.',
    steps: [
      '생성물에는 사용한 프롬프트와 모델·옵션이 함께 보관됩니다.',
      '라이브러리에서 고른 에셋은 영상·이미지·Flex Board·Blocking Board의 레퍼런스로 다시 쓸 수 있습니다.',
    ],
    tip: [],
    useLabel: '라이브러리 바로 사용하기',
    href: { mo: '#mo-11', pc: '#screen-19', ta: '#screen-ta-19' },
  },
  {
    slug: 'workspace', tab: '워크스페이스', eyebrow: '관리 · 09', heading: '워크스페이스',
    subtitle: '조직 멤버를 초대하고 프로젝트별 크레딧 예산을 나누는 방법이에요.',
    description: '조직 관리자는 멤버를 초대하고 구성원 이름을 변경할 수 있습니다. 프로젝트 예산을 나누면 각 프로젝트의 사용량을 따로 확인할 수 있습니다.',
    steps: [
      '조직 관리자는 멤버를 초대하고 구성원 이름을 변경할 수 있습니다.',
      '프로젝트 예산을 나누면 각 프로젝트의 사용량을 따로 확인할 수 있습니다.',
    ],
    tip: [],
    useLabel: '워크스페이스 바로 사용하기',
    href: { mo: '#mo-45', pc: '#screen-45', ta: '#screen-ta-45' },
  },
  {
    slug: 'mcp', tab: 'MCP', eyebrow: '관리 · 10', heading: 'MCP',
    subtitle: '외부 도구에서 Xconda를 연결하고 견적을 승인한 뒤 실행하는 방법이에요.',
    description: '연결 후에는 실행 전에 예상 크레딧 견적을 먼저 확인합니다. 승인한 작업만 실행되며 실패한 작업의 크레딧 처리 상태를 확인할 수 있습니다.',
    steps: [
      '연결 후에는 실행 전에 예상 크레딧 견적을 먼저 확인합니다.',
      '승인한 작업만 실행되며 실패한 작업의 크레딧 처리 상태를 확인할 수 있습니다.',
    ],
    tip: [],
    useLabel: 'MCP 바로 사용하기',
    href: { mo: '#mo-43', pc: '#screen-43', ta: '#screen-ta-43' },
  },
]

export const guideToolBySlug = (slug: string) =>
  GUIDE_TOOLS.find((tool) => tool.slug === slug) ?? GUIDE_TOOLS[0]
