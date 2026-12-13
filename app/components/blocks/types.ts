// 공통 블록 데이터 타입 — 화면 파일은 마크업 대신 이 형태의 데이터만 넘긴다.
// 클래스 필드(*Class)는 기기별(PC·태블릿·모바일) 기존 화면의 클래스 문자열을
// 그대로 옮기기 위한 것이다. 새 화면에서는 기본값을 쓰고, 기존 화면을 옮길
// 때만 원래 클래스를 지정해 시각 변화를 없앤다. (docs/common-blocks.md 참고)

export interface ToolCardItem {
  /** ToolIcon에 넘기는 도구 이름 (아이콘·카테고리·대표 색 결정) */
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
