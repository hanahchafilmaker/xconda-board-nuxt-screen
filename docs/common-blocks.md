# 공통 블록 (화면 데이터와 본문 분리)

2026-12-13 레포 고도화 ②. 138화면(`app/components/viewer-1208/`)은 화면마다
마크업이 통째로 복사돼 있어, 같은 패턴을 고치려면 기기별 3곳을 다 고쳐야 했다.
반복이 많은 패턴부터 `app/components/blocks/` 공통 블록으로 빼고, 화면 파일에는
**데이터 배열 + 블록 사용**만 남긴다. `app/data/viewer-screens.ts` 레지스트리
구조는 그대로다.

## 지금 있는 블록 3종

| 블록 | 파일 | 패턴 | 데이터 |
|---|---|---|---|
| `BlocksScreenSection` | `blocks/ScreenSection.vue` | 섹션 헤더 (제목 + 설명 + 우측 액션 버튼) | props `title/description/eyebrow`, 액션은 `#action` 슬롯 |
| `BlocksToolCardGrid` | `blocks/ToolCardGrid.vue` | 도구 카드 그리드 (ToolIcon + 제목 + 설명) | `items: ToolCardItem[]` |
| `BlocksAssetCardGrid` | `blocks/AssetCardGrid.vue` | 에셋 카드 그리드 (종류 + 이름·연필 + 소속 + 액션 버튼) | `items: AssetCardItem[]` |

타입은 `blocks/types.ts`. 사용법은 명시 import 방식이다 (pc-42의
BlockingBoardWorkbench와 같은 방식):

```vue
<script setup>
import BlocksScreenSection from '~/components/blocks/ScreenSection.vue'
import BlocksToolCardGrid from '~/components/blocks/ToolCardGrid.vue'

const moreTools = [
  { tool: '이미지 생성', title: '이미지 생성', description: 'Seedream 5.5 · …', href: '#screen-10' },
  // …
]
</script>

<template>
  <BlocksScreenSection title="더 많은 도구" description="이미지·영상·오디오 도구 19개" head-class="x-section-head mt-12">
    <template #action>
      <Button as="a" href="#screen-12" variant="outline" class="…">전체 도구 보기 →</Button>
    </template>
  </BlocksScreenSection>
  <BlocksToolCardGrid :items="moreTools" grid-class="mt-5 flex flex-wrap gap-5 pb-4" card-class="…" />
</template>
```

### 클래스 props 규칙 (시각 변화 없이 옮기기)

- 블록 기본값은 PC 홈(pc-03) 패턴이다. 기기별 원본 클래스가 다르면
  `head-class` / `grid-class` / `card-class` / `content-class` / `title-class` /
  `description-class` 등으로 **원본 클래스 문자열을 그대로** 넘긴다.
- 카드 하나만 다른 경우(긴 이름의 작은 글씨, 버튼 높이 등)는 항목 데이터의
  `titleClass` / `nameClass` / 액션 `class`에 적는다.
- `content-class=""`를 주면 `CardContent` 래퍼 없이 카드 안에 바로 넣는다
  (모바일 홈처럼 카드 자체에 패딩이 있는 패턴).
- `ToolCardItem.href`가 있으면 카드 전체가 링크(`<a class="contents">`),
  없으면 `<div class="contents">`라 그리드 레이아웃은 같다.
- `ScreenSection layout="stacked"`는 제목 아래에 설명이 붙는 형태
  (모바일 홈 '더 많은 도구'). 기본 `inline`은 제목·설명·액션 한 줄.
- 원래 있던 `<div class="flex-1" />` 스페이서는 옮기지 않았다.
  `.x-section-head > :last-child { margin-left: auto }`가 같은 일을 한다.

## 적용 완료 (대표 3화면, 기기별 1곳)

홈 화면 3종에 3개 블록을 전부 적용했다. 문구·링크는 원본과 전수 대조해
누락 0건 확인 (2026-12-13).

- `pc-03.vue` — 섹션 헤더 3곳 + 에셋 10장 + 도구 19장
- `ta-03.vue` — 섹션 헤더 3곳(x-h3·flex 헤더 변형) + 에셋 10장 + 도구 19장
  (태블릿 도구 카드는 원래 링크가 없어 href 없음 그대로)
- `mo-23.vue` — 섹션 헤더 2곳(inline + stacked) + 에셋 10장 + 도구 19장
  ('모든 컷을 연출하세요'는 헤더 행이 아니라 제목+설명 세로 배치라 이번엔 제외)

## 나머지 화면 적용 절차

138개 전부 한 번에 옮기지 않는다. 화면을 손댈 일이 생길 때 아래 순서로
한 화면씩 옮기고, 옮길 때마다 빌드+화면 확인을 한다.

1. **패턴 찾기** — 섹션 헤더(`x-section-head` 또는 h2+설명+버튼 행),
   도구 카드 나열, 에셋 카드 나열이 보이면 블록 후보.
2. **데이터 추출** — 카드마다 제목·설명·링크·(다른 경우만) 클래스를
   `<script setup>`의 배열로 옮긴다. 문구는 한 글자도 바꾸지 않는다.
   기기별 차이(링크 유무, 이름 속 단어 이음 문자 등)는 데이터에 그대로 둔다.
3. **클래스 이관** — 그리드·카드·제목 클래스는 원본 문자열을 props로 넘긴다.
   기본값과 같으면 생략한다.
4. **대조 검증** — 옮기기 전 파일의 보이는 문구·href 목록과 옮긴 뒤를
   대조해 누락이 없는지 확인한다. (이번 작업에서는 스크립트로 전수 대조)
5. **빌드 확인** — `npx nuxt generate` 성공 + 해당 화면 눈으로 확인.

### 다음 후보 (아직 블록 없음)

- **요금 FAQ 목록** — pc-20 / ta-37 / mo-38 등. 질문·답변 쌍 배열이면 되는
  `FaqList` 블록 후보. 단 기기마다 펼침 표시(▼/▶)와 클래스가 달라
  클래스 props 설계가 먼저 필요.
- **스튜디오 3카드 / 연출 3카드** (홈 상단) — `ToolCardGrid`에
  `eyebrow`(01 · 스토리보드)·`badge`(BETA/신규)·'열기 →' 링크 필드를
  추가하면 흡수 가능. 지금은 CardTitle을 쓰는 형태라 제외했다.
- **상단 바·사이드바** — 중복이 가장 크지만(로고 이미지 71곳 등) 화면마다
  메뉴 구성·활성 상태가 달라 별도 설계가 필요. 무리해서 합치면 화면이 깨진다.
- **요금 플랜 카드** — 이미 데이터(`plans`/`packs`) 기반이라 블록화 이득이 작음.

## 성능 메모 (④, 같은 날 작업)

- **이미지 WebP**: `app/assets/img/1208/` 28장 전부 WebP 사본 생성
  (JPEG 품질 82, 로고 PNG는 무손실; 원본보다 커진 1장은 품질 75로 재변환).
  합계 574,964B → 364,376B (-37%). 사진 27장 참조 123곳을 `.webp`로 교체.
  로고(`c08f1b11…png`, 78곳)는 병행 작업이 PNG 참조로 되돌려 현재 PNG 유지 중
  — WebP 사본(무손실, 18,363B→13,918B)은 만들어져 있어 교체만 하면 된다.
  원본 jpg/png는 소스로 남겨 뒀다 — 번들에는 참조된 파일만 들어간다.
  변환 도구: Pillow(`PIL`, WebP 지원 확인) / ffmpeg(libwebp) 둘 다 있음.
  새 이미지를 넣을 때도 같은 방식으로 WebP를 만들어 참조할 것.
- **img 속성**: viewer-1208 `<img>` 141개 전부 `decoding="async"` 적용.
  본문 이미지 61개는 이미 `loading="lazy"`가 있었고, 누락분 80개는
  전부 로고(상단 바)·히어로·메인 이미지라 `loading="eager"`로 명시했다.
  pc-01/ta-01 히어로 캐러셀은 첫 슬라이드만 eager+`fetchpriority="high"`,
  나머지는 lazy로 바인딩했다.
- **무거운 컴포넌트 Lazy**: Nuxt `Lazy` 접두사로 동적 로드 적용 —
  `LazyResultVideoPlayer`(pc-14·ta-14), `LazyVideoRangeEditor`
  (pc-16·ta-16·mo-08), `LazyAudioWavePlayer`(pc-17·ta-17·mo-10).
  제외: mo-09 `VideoRangeEditor`는 `ref`로 `setMode()`를 호출해서
  지연 로드 시 호출이 조용히 무시될 수 있어 그대로 뒀다.
  `PlanCalculator`는 가볍고(4.5KB) 요금 화면 본문이라 제외.
  참고로 vidstack·wavesurfer 본체는 원래도 컴포넌트 안에서 동적 import라,
  Lazy는 컴포넌트 코드·CSS·미디어 참조를 초기 번들에서 빼는 효과다.
  단 빌드 경고(`INEFFECTIVE_DYNAMIC_IMPORT`) 확인: `ResultVideoPlayer`는
  AssetLibrary·GuideScreen·PublicCutLightbox·VibePanel이, `VideoRangeEditor`는
  mo-09가 정적 import 중이라 지금은 청크가 실제로 갈라지지 않는다.
  `AudioWavePlayer`만 유효하게 분리된다. 나머지는 정적 import를 없애는
  후속 작업(VibePanel 포함) 때 효과가 생긴다 — Lazy 표기는 그때를 위해 유지.
