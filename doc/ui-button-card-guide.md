# 버튼·카드 통일 기준 (2026-12-19 전수조사)

새 화면을 만들거나 고칠 때 이 문서대로 쓰면 디자인 검수 없이 같은 모양이 나온다.
값은 모두 `app/assets/css/tailwind.css`의 토큰(`--x-*`)에서 온다.

## 1. 버튼

### 쓰는 법

버튼은 `XButton` 하나만 쓴다 (`app/components/common/XButton.vue`).
`<button>`을 직접 쓰는 것은 카드 전체가 눌리는 큰 영역이나 칩처럼 버튼 모양이 아닌 경우만.

```vue
<XButton>생성</XButton>                         <!-- primary: 노랑, 화면 영역당 1개 -->
<XButton variant="secondary">취소</XButton>     <!-- 면+테두리 -->
<XButton variant="ghost">더보기</XButton>       <!-- 투명 -->
<XButton variant="danger">삭제</XButton>        <!-- 오류색 -->
<XButton variant="ghost" size="icon" aria-label="닫기"><X /></XButton>
```

`outline`은 `secondary`와 같은 모양이다 (예전 이름, 그대로 써도 된다).

### 정해진 값

| 항목 | 값 | 토큰 |
|---|---|---|
| 높이 | 28 · 32 · 36 · 40 네 단계 (두 줄이면 내용만큼 늘어남) | `--x-btn-xs` · `-sm` · `-md` · `-lg` |
| 아이콘 버튼 | 같은 네 단계의 정사각 | 위와 같음 |
| 모서리 | 8px | `--x-radius-md` |
| 글자 크기 | 13px | `--x-text-sm` |
| 굵기 | 500 기본 · 700 강조(primary, 선택됨) | `font-medium` · `font-bold` |
| 좌우 여백 | 12px 기본 · 16px primary | `px-3` · `--x-space-16` |
| primary 면 | 노랑 `#fdcb1d`, 글자 `#111` | `--x-brand` · `--x-on-brand` |
| secondary 면 | `#1c1c1f` + 테두리 | `--x-elevated` · `--x-border-strong` |
| 선택됨(탭·토글) | 노랑 테두리 + 노랑 글자, 면은 노랑 14% | `border-(--x-brand) text-(--x-brand)` |

### 높이 고르기 (2026-12-30, 44px 한 가지를 대체)

| size | 높이 | 아이콘만 | 쓰는 곳 | 예 |
|---|---|---|---|---|
| `xs` | 28 | `icon-xs` | 도구 막대·표 안 | 블로킹보드 타임라인 |
| `sm` | 32 | `icon-sm` | 카드 안, 촘촘한 설정 줄 | 비율·길이 고르기 |
| `md` (기본) | 36 | `icon` | 대부분의 버튼 | 취소, 공유하기 |
| `lg` | 40 | `icon-lg` | 화면의 주요 행동 | 생성, 새 프로젝트 |

```vue
<XButton size="lg">생성</XButton>
<XButton size="sm" variant="secondary">비율</XButton>
<XButton size="icon-sm" variant="ghost" aria-label="삭제"><Trash2 /></XButton>
```

- 높이는 `size`로만 정한다. `class`에 `h-9` 같은 높이를 쓰면 `npm run lint`가 실패한다.
- 한 줄에 나란히 놓는 버튼은 같은 `size`를 쓴다.
- 터치 화면에서는 보이는 높이는 그대로 두고, 누르는 자리만 위아래로 44px까지 넓어진다 (`tailwind.css`).
- `XIconButton`·`XTextButton`은 `h-7`·`h-8`·`h-9`·`h-10` 클래스로 단계를 고른다 (없으면 36).
- 메뉴 줄(`XMenuItem`)·탭(`XTabs`)·머리글 버튼은 44px 그대로다.
- 글자 크기·여백은 클래스로 따로 주지 않는다. `text-xs`, `px-2`를 붙여도 화면에서는 위 기준으로 맞춰진다.

### 버튼이 아닌 것 (따로 기준)

| 종류 | 모양 | 예 |
|---|---|---|
| 칩·필터 | 둥근 알약(`--x-radius-pill`), 글자 12px, 높이 36 | 연출 모드, 장르 필터 |
| 카드형 클릭 영역 | 카드 기준(아래 2번) | 도구 카드, 프로젝트 카드 |
| 헤더 컨트롤 | 44×44, 여백 8 | 언어, 계정, 메뉴 |

### 전수조사 결과 (46화면 × PC·태블릿·모바일, 버튼 3,015개)

| 항목 | 정리 전 | 정리 후 |
|---|---|---|
| 한 줄 버튼 높이 | 44 | 44 (2026-12-30부터 28·32·36·40) |
| 모서리 | 8 | 8 |
| 글자 크기 | 12·13 2종 (12px 1,203개) | 13 (칩 12) |
| 굵기 | 400·500·600·700·800·900 6종 | 500·700 (칩·특수 일부 제외) |
| 좌우 여백 | 9종, 14px 480개 | 12·16 위주 (헤더·칩 8) |
| shadcn outline 면 | 반투명 회색 | secondary와 같은 `--x-elevated` |

소스 기준: `XButton` 2,497곳 (outline 1,399 · ghost 1,014 · primary 82 · destructive 2),
직접 쓴 `<button>` 612곳. 직접 쓴 버튼이 많은 파일: FlexBoardScreen 100, VibePanel 57,
BbStage 47, AssetLibrary 45, BlockingBoardWorkbench 44. 고칠 때 `XButton`으로 바꾼다.

## 2. 카드

`XCard` (`app/components/common/XCard.vue`)를 쓴다. 면·테두리·모서리는 정해져 있고 여백만 고른다.

| 여백 | 클래스 | 쓰는 곳 |
|---|---|---|
| 0 | `p-0` | 이미지·영상이 꽉 찬 카드, 표·목록을 감싼 카드 |
| 12px | `p-3` | 촘촘한 목록 카드, 생성 상태 카드 |
| 20px | `p-5` | 기본 (요금제, 안내, 폼, 모달) |

모서리는 12px(`--x-radius-lg`) 한 가지. 이미지 슬롯 액자(4px 여백)만 예외.
정리 전 17종이던 여백·모서리 조합을 9종으로 줄였다 (남은 것은 위 3단계 × 반응형 변형과 이미지 슬롯).

## 3. 반응형

- 화면은 PC 화면 하나로 태블릿·모바일까지 쓴다 (모바일 전용 `mo-*.vue` 46개 삭제).
- 1023px 이하: 큰 고정폭 열(520·560·638px)은 세로로 쌓인다. 3열 도구 화면은 1열.
- 767px 이하: 입력창 높이 44, 글자 16px 이상(iOS 확대 방지).
- 480px 이하: 헤더 로고·버튼 여백을 줄여 메뉴 버튼이 화면 안에 들어오게.
- 고정폭(`w-[638px]` 등)을 새로 쓸 때는 `max-w-full`을 함께 붙인다.
- 긴 글자가 들어가는 버튼은 글자를 `<span class="min-w-0 truncate">`로 감싼다.

## 4. 깨짐 검사

`npm run lint`(`scripts/check.mjs`)가 화면 파일·접근성·로케일을 본다.
화면 깨짐(가로 스크롤·글자 잘림·화면 밖 요소)은 46화면 × 3기기를 브라우저로 돌려 확인했다.
2026-12-19 기준: 가로 스크롤 0, 잘린 글자 0(화면 낭독기용 숨김 글자 제외), 화면 밖 요소는 랜딩 슬라이드뿐.
