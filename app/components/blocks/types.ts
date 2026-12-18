// 공통 블록 데이터 타입 — 화면 파일은 마크업 대신 이 형태의 데이터만 넘긴다.
// 클래스 필드(*Class)는 기기별(PC·태블릿·모바일) 기존 화면의 클래스 문자열을
// 그대로 옮기기 위한 것이다. 새 화면에서는 기본값을 쓰고, 기존 화면을 옮길
// 때만 원래 클래스를 지정해 시각 변화를 없앤다. (docs/common-blocks.md 참고)

export interface ToolCardItem {
  /** 도구 이름 (카드에는 글자만, 아이콘 없음) */
  tool: string
  title: string
  description: string
  /** 있으면 카드 전체가 링크(<a class="contents">)가 된다 */
  href?: string
  /** 이 카드만 제목 클래스가 다를 때 (기기별 원본 차이 보존용) */
  titleClass?: string
}

export interface AssetCardAction {
  label: string
  href: string
  /** 이 버튼만 클래스가 다를 때 (예: 태블릿 '프로젝트로 옮기기' h-[34px]) */
  class?: string
}

export interface ThumbnailCardItem {
  /** 도구 이름 (카드에는 글자만, 아이콘 없음) */
  tool: string
  title: string
  /** 없으면 설명 줄을 그리지 않는다 (PC 이미지 도구 일부 카드) */
  description?: string
  /** PC 썸네일 카드의 종류 라벨 (스튜디오·이미지·영상·오디오) */
  category?: string
  /** 있으면 카드 전체가 링크(<a class="contents">)가 된다 */
  href?: string
  /** 이 카드만 제목 클래스가 다를 때 (기기별 원본 차이 보존용) */
  titleClass?: string
  /** 이 카드만 카드 클래스가 다를 때 (예: PC 카드 높이 차이) */
  cardClass?: string
}

export interface FilterOption {
  value: string
  label: string
  /** 있으면 버튼이 아니라 링크로 그린다 (태블릿 이미지 도구 필터) */
  href?: string
  /** 이 버튼만 클래스가 다를 때 */
  class?: string
  /** 이 버튼만 variant가 다를 때 (모바일 첫 필터는 variant 없음=primary) */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'default' | 'outline' | 'destructive' | 'link'
}

export interface ThumbnailRowItem {
  href: string
  /** 썸네일 이미지 src (import한 자산) */
  img: string
  alt: string
  title: string
  description: string
  /** 제목 옆 작은 칩 (예: 차기) */
  badge?: string
  /** data-tour 속성 (튜토리얼 앵커) */
  tour?: string
}

export interface AssetCardItem {
  /** 인물·배경·소품 등 종류 라벨 */
  kind: string
  name: string
  /** 이 카드만 이름 클래스가 다를 때 (긴 이름의 작은 글씨 등) */
  nameClass?: string
  /** 소속 프로젝트 등 보조 설명 */
  meta: string
  actions: AssetCardAction[]
}

export interface StartCardItem {
  title: string
  /** 없으면 설명 줄을 그리지 않는다 (모바일 랜딩 '이미지 만들기' 버튼) */
  description?: string
  /** 있으면 카드/버튼 전체가 링크가 된다 */
  href?: string
  /** 도구 이름 (variant="tool", 카드에는 글자만) */
  tool?: string
  /** 랜딩 진입 아이콘 키 (variant="icon"|"button"): sparkles|play|pencil|image */
  icon?: 'sparkles' | 'play' | 'pencil' | 'image'
  /** 도구 카드 상단 라벨 (예: 01 · 스토리보드) */
  eyebrow?: string
  /** 제목 옆 칩 (예: BETA/신규, 홈 '모든 컷을 연출하세요') */
  badge?: string
  /** 이 카드만 제목 클래스가 다를 때 (기기별 원본 차이 보존용) */
  titleClass?: string
  /** 이 카드만 링크(<a>) 클래스가 다를 때 (태블릿 랜딩 진입 카드) */
  linkClass?: string
  /** 이 카드만 카드 클래스가 다를 때 */
  cardClass?: string
  /** 이 버튼만 클래스가 다를 때 (모바일 랜딩 진입 버튼) */
  buttonClass?: string
  /** 모바일 랜딩 버튼 variant (첫 버튼은 primary) */
  buttonVariant?: 'primary' | 'outline'
  /** 모바일 랜딩 버튼 아이콘 감싸개 클래스 */
  iconWrapClass?: string
  /** 모바일 랜딩 버튼 설명 클래스 */
  descriptionClass?: string
  /** x-rise 애니메이션 순서 (--i) */
  riseIndex?: number
  /** '열기 →' 링크 주소 (태블릿 홈 연출 카드 — 카드 전체가 아니라 열기만 링크) */
  openHref?: string
}

export interface HeroCutSlide {
  /** import한 스틸 이미지 src */
  img: string
  alt: string
  title: string
  sub: string
  /** 이 컷의 설명 (PC 랜딩 첫 컷만 원문에 있음) */
  desc?: string
}
