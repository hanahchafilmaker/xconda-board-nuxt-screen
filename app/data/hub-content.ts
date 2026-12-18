import thumbA from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'
import thumbB from '~/assets/img/1208/07f523cf674f1c9d90eb9bcf9d60bd529af556f3.webp'
import thumbC from '~/assets/img/1208/140dad1b386b40821d359c9c9b679dba6affb8eb.webp'
import thumbD from '~/assets/img/1208/43de9df10f32eba9d32cb5e93c18b1f9b234f2b5.webp'
import thumbE from '~/assets/img/1208/7dec9d088a5406337ee1a69fba473e1136c14b55.webp'
import thumbF from '~/assets/img/1208/99a350d1c061e6026e116f75e7c93a15164f651a.webp'

export type HubCategory = 'guide' | 'qna' | 'blog' | 'notice'
export type HubKind = 'video' | 'article'

export interface HubItem {
  slug: string
  kind: HubKind
  category: HubCategory
  title: string
  summary: string
  date: string
  duration?: string
  thumbnail?: string
  body: string[]
  related: string[]
}

export const HUB_CATEGORIES: { value: 'all' | 'video' | HubCategory; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'video', label: '가이드 영상' },
  { value: 'guide', label: '가이드' },
  { value: 'qna', label: 'Q&A' },
  { value: 'blog', label: '블로그' },
  { value: 'notice', label: '공지' },
]

export const HUB_CATEGORY_LABEL: Record<HubCategory, string> = {
  guide: '가이드',
  qna: 'Q&A',
  blog: '블로그',
  notice: '공지',
}

/**
 * 프로토타입용 허브 콘텐츠 정본.
 * 실제 서비스에서는 노션 허브의 가이드·Q&A·블로그·공지와 가이드 영상이
 * 이 slug를 키로 동기화되고, 화면별 도움말은 같은 slug를 가리킨다.
 */
export const HUB_ITEMS: HubItem[] = [
  {
    slug: 'getting-started', kind: 'video', category: 'guide', duration: '3:20', thumbnail: thumbA,
    title: '처음 시작하기: 스튜디오에서 첫 영상까지', date: '2026.12.10',
    summary: '스튜디오에서 도구를 고르고 첫 결과물을 확인하는 전체 흐름을 보여줘요.',
    body: ['스튜디오에서 만들려는 결과에 맞는 도구를 먼저 고릅니다.', '생성 전에 모델·길이·예상 크레딧을 확인하고, 결과는 프로젝트와 라이브러리에 보관됩니다.'],
    related: ['video-generator-guide', 'library-assets-guide'],
  },
  {
    slug: 'video-model-pricing', kind: 'video', category: 'guide', duration: '4:05', thumbnail: thumbB,
    title: '영상 모델별 크레딧 단가와 계산 방법', date: '2026.12.12',
    summary: '모델·해상도·길이에 따라 달라지는 크레딧 계산 방식을 예시로 설명해요.',
    body: ['영상 크레딧은 선택한 모델과 해상도, 여유 구간을 포함한 실제 생성 길이를 기준으로 계산됩니다. 견적에는 여유 포함 생성 길이와 결과 길이를 함께 표시합니다.', '생성 버튼을 누르기 전에 화면에 표시되는 예상 크레딧을 확인하세요. 단가가 확정되지 않은 모델은 숫자 대신 확인 중으로 표시됩니다.'],
    related: ['credit-policy-guide', 'video-generator-guide'],
  },
  {
    slug: 'flex-board-guide', kind: 'video', category: 'guide', duration: '6:40', thumbnail: thumbC,
    title: 'Flex Board로 컷별 스토리보드 만들기', date: '2026.10.19',
    summary: '장면을 컷으로 나누고 연속성을 유지하며 스토리보드를 완성하는 방법이에요.',
    body: ['장면 설명을 컷 단위로 나누고 각 컷의 그림과 설명을 다듬습니다.', '인물·의상·공간이 이어지도록 연속성 참조를 확인한 뒤 영상 생성으로 넘깁니다.'],
    related: ['blocking-board-guide', 'library-assets-guide'],
  },
  {
    slug: 'blocking-board-guide', kind: 'video', category: 'guide', duration: '5:35', thumbnail: thumbD,
    title: 'Blocking Board로 동선과 카메라 잡기', date: '2026.11.07',
    summary: '도면과 3D 무대에서 인물 위치·동선·카메라를 먼저 설계하는 방법이에요.',
    body: ['공간 도면에 인물과 소품을 배치하고 카메라 위치를 정합니다.', '확정한 블로킹을 영상 프롬프트와 참조 자료로 이어서 사용할 수 있습니다.'],
    related: ['flex-board-guide', 'turn-guide'],
  },
  {
    slug: 'video-generator-guide', kind: 'video', category: 'guide', duration: '5:10', thumbnail: thumbE,
    title: '영상 생성: 모델·참조·길이 고르기', date: '2026.11.07',
    summary: '모델마다 다른 참조 한도, 생성 시간, 출력 해상도를 확인하는 방법이에요.',
    body: ['모델을 바꾸면 참조 슬롯과 길이·해상도 옵션이 그 모델 기준으로 바뀝니다.', '참조를 받지 않는 모델은 슬롯이 비활성화되고 이유가 함께 표시됩니다.'],
    related: ['video-model-pricing', 'reference-images-qna'],
  },
  {
    slug: 'image-generator-guide', kind: 'video', category: 'guide', duration: '4:30', thumbnail: thumbF,
    title: '이미지 생성과 Seedream 5.5 레이어 분리', date: '2026.11.07',
    summary: '이미지 모델별 옵션과 Seedream 5.5의 레이어 분리·이동을 보여줘요.',
    body: ['모델마다 참조 이미지 한도와 출력 해상도가 다르므로 생성 전에 옵션을 확인합니다.', 'Seedream 5.5에서는 결과를 레이어로 분리해 표시·순서·위치를 조정할 수 있습니다.'],
    related: ['seedream-layers-guide', 'library-assets-guide'],
  },
  {
    slug: 'workspace-guide', kind: 'video', category: 'guide', duration: '4:45', thumbnail: thumbA,
    title: '워크스페이스: 멤버·초대·프로젝트 예산', date: '2026.12.11',
    summary: '조직 멤버를 초대하고 프로젝트별 크레딧 예산을 나누는 방법이에요.',
    body: ['조직 관리자는 멤버를 초대하고 구성원 이름을 변경할 수 있습니다.', '프로젝트 예산을 나누면 각 프로젝트의 사용량을 따로 확인할 수 있습니다.'],
    related: ['credit-policy-guide', 'library-assets-guide'],
  },
  {
    slug: 'library-assets-guide', kind: 'video', category: 'guide', duration: '3:55', thumbnail: thumbB,
    title: '라이브러리 에셋을 다른 도구에서 다시 쓰기', date: '2026.12.12',
    summary: '생성물과 프롬프트를 보관하고 레퍼런스로 다시 가져오는 방법이에요.',
    body: ['생성물에는 사용한 프롬프트와 모델·옵션이 함께 보관됩니다.', '라이브러리에서 고른 에셋은 영상·이미지·Flex Board·Blocking Board의 레퍼런스로 다시 쓸 수 있습니다.'],
    related: ['getting-started', 'reference-images-qna'],
  },
  {
    slug: 'turn-guide', kind: 'video', category: 'guide', duration: '3:15', thumbnail: thumbC,
    title: 'Turn으로 사진 한 장에서 공간 만들기', date: '2026.11.07',
    summary: '사진을 바탕으로 방향별 공간 이미지를 준비하는 방법이에요.',
    body: ['기준 사진을 넣고 필요한 방향의 공간 이미지를 만듭니다.', '완성한 공간 에셋은 라이브러리에 보관해 다른 장면에서도 다시 쓸 수 있습니다.'],
    related: ['blocking-board-guide', 'library-assets-guide'],
  },
  {
    slug: 'draft-1080p-guide', kind: 'video', category: 'guide', duration: '2:50', thumbnail: thumbD,
    title: 'Draft 480p로 확인하고 1080p로 완성하기', date: '2026.10.23',
    summary: '낮은 해상도 초안으로 구도를 확인한 뒤 최종 해상도로 만드는 흐름이에요.',
    body: ['먼저 Draft 480p로 움직임과 구도를 빠르게 확인합니다.', '마음에 드는 결과를 골라 1080p 최종본으로 완성하면 크레딧을 아낄 수 있습니다.'],
    related: ['video-model-pricing', 'draft-retention-qna'],
  },
  {
    slug: 'video-extend-guide', kind: 'video', category: 'guide', duration: '4:15', thumbnail: thumbE,
    title: '영상 구간 선택: 늘리기', date: '2026.12.12',
    summary: '타임라인에서 필요한 구간만 골라 Extend로 이어 붙이는 방법이에요.',
    body: ['시작과 끝 핸들을 움직여 이어 붙일 구간을 정확히 선택합니다.', 'Extend는 선택 구간 앞이나 뒤에 새 장면을 이어 붙이는 방식으로 사용합니다.'],
    related: ['video-generator-guide', 'draft-1080p-guide'],
  },
  {
    slug: 'audio-guide', kind: 'video', category: 'guide', duration: '3:05', thumbnail: thumbF,
    title: '오디오 만들기와 영상에 붙이기', date: '2026.11.20',
    summary: '목소리와 배경음을 만들고 결과 영상에 사용하는 기본 흐름이에요.',
    body: ['목소리나 배경음을 고르고 미리 들어본 뒤 생성합니다.', '완성한 오디오는 라이브러리에 보관해 다른 영상에서도 다시 쓸 수 있습니다.'],
    related: ['library-assets-guide', 'video-extend-guide'],
  },
  {
    slug: 'mcp-guide', kind: 'video', category: 'guide', duration: '4:00', thumbnail: thumbA,
    title: 'MCP 연결과 견적·승인 흐름', date: '2026.12.09',
    summary: '외부 도구에서 Xconda를 연결하고 견적을 승인한 뒤 실행하는 방법이에요.',
    body: ['연결 후에는 실행 전에 예상 크레딧 견적을 먼저 확인합니다.', '승인한 작업만 실행되며 실패한 작업의 크레딧 처리 상태를 확인할 수 있습니다.'],
    related: ['credit-policy-guide', 'workspace-guide'],
  },
  {
    slug: 'credit-policy-guide', kind: 'article', category: 'guide', date: '2026.12.12',
    title: '크레딧 차감·환불·유효기간 안내', thumbnail: thumbB,
    summary: '생성 전 예상 크레딧, 실패 시 처리, 크레딧 유효기간을 정리했어요.',
    body: ['크레딧은 생성 실행 시점에 차감되며, 예상 금액은 실행 전에 표시됩니다.', '조직 연간 계약은 한 번에 결제하고 크레딧은 계약 기간 동안 매월 지급됩니다.'],
    related: ['video-model-pricing', 'generation-failed-qna'],
  },
  {
    slug: 'seedream-layers-guide', kind: 'article', category: 'guide', date: '2026.11.27',
    title: 'Seedream 5.5 레이어 분리 사용법', thumbnail: thumbC,
    summary: '레이어 표시·순서·위치를 조정하고 개별 파일로 저장하는 방법이에요.',
    body: ['레이어 목록에서 표시 여부를 바꾸고 순서를 조정할 수 있습니다.', '미리보기에서 레이어를 직접 옮긴 뒤 필요한 레이어만 따로 저장할 수 있습니다.'],
    related: ['image-generator-guide'],
  },
  {
    slug: 'reference-images-qna', kind: 'article', category: 'qna', date: '2026.11.07',
    title: '레퍼런스 이미지는 몇 장까지 넣을 수 있나요?', thumbnail: thumbD,
    summary: '모델마다 참조 한도와 받을 수 있는 파일 종류가 달라요.',
    body: ['참조 한도는 선택한 모델에 따라 달라지며 화면의 슬롯 개수로 확인할 수 있습니다.', '모델을 바꿔 한도를 넘으면 초과 항목은 삭제되지 않고 비활성 상태로 안내됩니다.'],
    related: ['video-generator-guide', 'image-generator-guide'],
  },
  {
    slug: 'draft-retention-qna', kind: 'article', category: 'qna', date: '2026.11.02',
    title: '초안(480p)은 며칠 동안 보관되나요?', thumbnail: thumbE,
    summary: 'Draft 결과의 보관 기간과 최종본으로 완성하는 시점을 안내해요.',
    body: ['초안은 정해진 보관 기간 안에 최종 해상도로 완성하는 것이 좋습니다.', '보관 기간이 지나기 전에 필요한 결과를 프로젝트나 라이브러리에 저장하세요.'],
    related: ['draft-1080p-guide'],
  },
  {
    slug: 'generation-failed-qna', kind: 'article', category: 'qna', date: '2026.11.15',
    title: '생성이 실패하면 크레딧은 돌려받나요?', thumbnail: thumbF,
    summary: '실패한 생성의 크레딧 처리와 다시 시도하는 방법을 안내해요.',
    body: ['생성이 실패하면 작업 상태와 크레딧 처리 결과를 생성 기록에서 확인할 수 있습니다.', '같은 설정으로 다시 만들 때는 프롬프트와 참조 자료가 그대로 유지됩니다.'],
    related: ['credit-policy-guide'],
  },
  {
    slug: 'ai-video-onboarding-blog', kind: 'article', category: 'blog', date: '2026.11.01',
    title: 'AI 영상 제작 온보딩 — 시나리오에서 프롬프트까지', thumbnail: thumbA,
    summary: '시나리오를 컷으로 나누고 생성 프롬프트로 바꾸는 제작 과정을 소개해요.',
    body: ['좋은 결과는 장면의 목적과 인물의 행동을 구체적으로 적는 데서 시작합니다.', 'Flex Board와 Blocking Board를 함께 쓰면 컷 구성과 카메라를 먼저 확정할 수 있습니다.'],
    related: ['flex-board-guide', 'blocking-board-guide'],
  },
  {
    slug: 'welcome-credit-notice', kind: 'article', category: 'notice', date: '2026.11.29',
    title: '웰컴 크레딧 신규 지급을 잠시 멈췄어요', thumbnail: thumbB,
    summary: '다시 지급하게 되면 공지로 알려 드려요. 가입 후 만들기는 바로 할 수 있어요.',
    body: ['웰컴 크레딧 신규 지급은 현재 잠시 중단된 상태입니다.', '지급이 재개되면 허브 공지와 서비스 화면으로 안내합니다.'],
    related: ['credit-policy-guide'],
  },
  {
    slug: 'kling-4-release-notice', kind: 'article', category: 'notice', date: '2026.11.03',
    title: 'Kling 4.0 출시: 최대 30초 영상 생성', thumbnail: thumbC,
    summary: 'Kling 4.0의 길이·해상도·프레임 참조 옵션을 소개해요.',
    body: ['Kling 4.0은 모델 선택 목록에서 바로 고를 수 있습니다.', '모델을 바꾸면 길이와 해상도, 프레임 슬롯이 해당 모델 기준으로 표시됩니다.'],
    related: ['video-generator-guide', 'video-model-pricing'],
  },
]

export const hubItemBySlug = (slug: string | null | undefined) =>
  HUB_ITEMS.find((item) => item.slug === slug)

/** 화면 번호 → 관련 허브 가이드 영상 slug. 셸의 ? 버튼과 맥락 도움말이 함께 쓴다. */
export const HUB_CONTEXT_BY_SCREEN: Record<'pc' | 'ta' | 'mo', Record<number, string>> = {
  mo: {
    3: 'getting-started', 4: 'turn-guide', 5: 'image-generator-guide',
    6: 'video-generator-guide', 7: 'video-generator-guide', 8: 'draft-1080p-guide',
    9: 'video-extend-guide', 10: 'audio-guide', 11: 'library-assets-guide',
    12: 'video-model-pricing', 13: 'workspace-guide', 15: 'video-generator-guide',
    16: 'video-model-pricing', 17: 'video-generator-guide', 18: 'draft-1080p-guide',
    19: 'image-generator-guide', 20: 'getting-started', 21: 'library-assets-guide',
    24: 'library-assets-guide', 25: 'turn-guide', 26: 'image-generator-guide',
    27: 'image-generator-guide', 28: 'workspace-guide', 29: 'credit-policy-guide',
    30: 'ai-video-onboarding-blog', 41: 'flex-board-guide', 42: 'blocking-board-guide',
    43: 'mcp-guide', 44: 'mcp-guide', 45: 'workspace-guide', 46: 'workspace-guide',
  },
  pc: {
    6: 'getting-started', 7: 'library-assets-guide', 8: 'turn-guide', 9: 'turn-guide',
    10: 'image-generator-guide', 11: 'image-generator-guide', 12: 'image-generator-guide',
    13: 'video-generator-guide', 14: 'video-generator-guide', 15: 'workspace-guide',
    16: 'video-extend-guide', 17: 'audio-guide', 18: 'library-assets-guide',
    19: 'library-assets-guide', 20: 'video-model-pricing', 21: 'credit-policy-guide',
    22: 'ai-video-onboarding-blog', 24: 'getting-started', 25: 'video-model-pricing',
    26: 'video-generator-guide', 27: 'video-generator-guide', 28: 'image-generator-guide',
    29: 'library-assets-guide', 30: 'getting-started', 41: 'flex-board-guide',
    42: 'blocking-board-guide', 43: 'mcp-guide', 44: 'mcp-guide',
    45: 'workspace-guide', 46: 'workspace-guide',
  },
  ta: {
    6: 'getting-started', 7: 'library-assets-guide', 8: 'turn-guide', 9: 'turn-guide',
    10: 'image-generator-guide', 11: 'image-generator-guide', 12: 'image-generator-guide',
    13: 'video-generator-guide', 14: 'video-generator-guide', 15: 'workspace-guide',
    16: 'video-extend-guide', 17: 'audio-guide', 18: 'library-assets-guide',
    19: 'library-assets-guide', 20: 'video-model-pricing', 21: 'credit-policy-guide',
    22: 'ai-video-onboarding-blog', 24: 'getting-started', 25: 'video-model-pricing',
    26: 'video-generator-guide', 27: 'video-generator-guide', 28: 'image-generator-guide',
    29: 'library-assets-guide', 30: 'getting-started', 41: 'flex-board-guide',
    42: 'blocking-board-guide', 43: 'mcp-guide', 44: 'mcp-guide',
    45: 'workspace-guide', 46: 'workspace-guide',
  },
}

export const HUB_TUTORIAL_RELATED: Record<string, string[]> = {
  'mo-15': ['video-generator-guide', 'video-model-pricing'],
  'mo-16': ['video-model-pricing', 'video-generator-guide'],
  'mo-17': ['video-generator-guide', 'reference-images-qna'],
  'mo-18': ['draft-1080p-guide', 'draft-retention-qna'],
  'mo-19': ['image-generator-guide', 'seedream-layers-guide'],
  'mo-20': ['getting-started', 'flex-board-guide'],
  'mo-21': ['library-assets-guide', 'workspace-guide'],
  'pc-24': ['getting-started', 'flex-board-guide'],
  'pc-25': ['video-model-pricing', 'video-generator-guide'],
  'pc-26': ['video-generator-guide', 'reference-images-qna'],
  'pc-27': ['video-generator-guide', 'credit-policy-guide'],
  'pc-28': ['image-generator-guide', 'seedream-layers-guide'],
  'pc-29': ['library-assets-guide', 'workspace-guide'],
  'pc-30': ['getting-started', 'blocking-board-guide'],
  'ta-24': ['getting-started', 'flex-board-guide'],
  'ta-25': ['video-model-pricing', 'video-generator-guide'],
  'ta-26': ['video-generator-guide', 'reference-images-qna'],
  'ta-27': ['video-generator-guide', 'credit-policy-guide'],
  'ta-28': ['image-generator-guide', 'seedream-layers-guide'],
  'ta-29': ['library-assets-guide', 'workspace-guide'],
  'ta-30': ['getting-started', 'blocking-board-guide'],
}
