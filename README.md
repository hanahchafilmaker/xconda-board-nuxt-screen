# xconda-board 새 화면용 Nuxt 스켈레톤

새 화면 전용 스켈레톤입니다. MCP UI와 1208 대표공지 화면을 담고 있습니다.

- 스택: Nuxt 4 + Vue 3 + TypeScript + Pinia + Tailwind CSS 4 + shadcn-vue
- 기존 바닐라 JS/HTML 화면은 건드리지 않습니다.
- 넣을 곳: `xconda-board` 레포의 `apps/nuxt-new-screen/`

## 실행 방법

```bash
npm install
npm run dev
```

`http://localhost:3000` 에서 "새 화면 준비 중" 자리 표시 페이지가 뜹니다.

빌드 확인:

```bash
npm run build
```

## 레포 구조

- `app/pages/` — 라우트별 화면 (`index.vue`, `1208.vue`, `mcp/*`, `ui-kit.vue`)
- `app/components/ui/` — shadcn-vue 컴포넌트 (Button, Card, Input, Dialog)
- `app/components/mcp/` — MCP 화면용 컴포넌트 (PR #1 머지 후 합류)
- `app/components/viewer-1208/` — 1208 뷰어용 화면 컴포넌트 (PR #2 머지 후 합류)
- `app/lib/` — 공용 코드 (`utils.ts`의 `cn()`)
- `app/assets/css/` — 관심사별 CSS (`main.css` 기본, `tailwind.css` shadcn 테마,
  `mcp.css` MCP 화면, `viewer-1208.css` 1208 뷰어 — 자세한 건 `doc/css.md`)
- `app/stores/` — Pinia 스토어
- `doc/` — 문서 (shadcn-vue 세팅, CSS 정리 방식)
- `.github/` — PR 템플릿
- `.vscode/` — 권장 익스텐션·에디터 설정

## 새 화면 추가하기

1. `app/pages/<이름>.vue` 파일을 만듭니다. (예: `app/pages/flex-cut.vue`)
2. 그 파일이 곧 `/<이름>` 경로의 화면이 됩니다.
3. 상태가 필요하면 `app/stores/<이름>.ts` 에 Pinia 스토어를 만듭니다.
   (`app/stores/example.ts`는 참고용 예시입니다. 필요 없으면 지우세요.)
4. 공용 스타일은 `app/assets/css/main.css` 에 둡니다.

## UI 컴포넌트 (shadcn-vue)

이 레포의 UI 라이브러리는 shadcn-vue입니다. 컴포넌트 소스가 레포 안에 직접 들어 있습니다
(패키지에서 가져오는 방식이 아니라, 필요할 때 파일을 직접 고치는 방식입니다).

- 컴포넌트: `app/components/ui/<이름>/` — 지금은 Button, Card, Input, Dialog 4개
- 유틸: `app/lib/utils.ts` (`cn()` — 클래스 합치기)
- 테마: `app/assets/css/tailwind.css` (neutral 기본 색, CSS 변수 방식, 라이트/다크 토큰 포함)
- 설정: `components.json`, `nuxt.config.ts`의 `shadcn` 항목
- 확인용 페이지: `/ui-kit` (`app/pages/ui-kit.vue`)
- 자세한 내용: `doc/shadcn-vue.md`

사용법 — import 없이 바로 쓰면 됩니다 (shadcn-nuxt 모듈이 auto-import합니다):

```vue
<template>
  <Button variant="outline">버튼</Button>
</template>
```

새 컴포넌트 추가:

```bash
npx shadcn-vue@latest add <이름>
```

## 하지 말 것

- 운영 레포(`Cubeberry-Xconda/xconda-fullstack`)의
  `app/pages/studio/blocking-board.vue`(211KB)를 통째로 복사해 넣지 마세요.
  그 파일은 `composables`, `shared`, 스토어, 인증 미들웨어, Firebase까지 줄줄이 딸려옵니다.
- Firebase, 인증, 결제, `@nuxt/ui`, i18n은 이 스켈레톤에 없습니다.
  새 화면에서 정말 필요해지면 그때 따로 추가하세요.

## 화면 — 1208 대표공지 (2026-12-10)

- `/1208`: Figma `1208_대표공지_VIVE_AI`의 PC 30 + 모바일 21화면을 그대로 옮긴 뷰어
  (PC/모바일 전환, 화면 목록, ← → 키 이동, 해시 `#pc-01`/`#mo-01` 지원).
- 화면 파일: `app/components/viewer-1208/pc-01.vue`~`pc-30.vue`, `mo-01.vue`~`mo-21.vue`
  (Figma 기준 HTML을 섹션 단위로 그대로 옮김, 텍스트·가격·목업 수치 포함).
- 정적 목업이라 API·백엔드 연결 없음. 이미지 438곳은 플레이스홀더(`.img-ph`).
- 뷰어 스타일: `app/assets/css/main.css` 하단 "1208 viewer" 부분.
