# shadcn-vue 세팅

이 레포의 UI 라이브러리는 shadcn-vue입니다. 컴포넌트 소스가 레포 안에 직접
들어 있습니다 (npm 패키지에서 가져오는 방식이 아니라, 필요할 때 파일을 직접
고치는 방식입니다).

## 들어 있는 것

- 컴포넌트: `app/components/ui/<이름>/` — Button, Card, Input, Dialog
- 유틸: `app/lib/utils.ts` (`cn()` — 클래스 합치기)
- 테마: `app/assets/css/tailwind.css` (neutral 기본 색, CSS 변수 방식)
- 설정: `components.json`, `nuxt.config.ts`의 `shadcn` 항목
  (`prefix: ''`라서 `<Button>`처럼 이름 그대로 씁니다)
- 확인용 페이지: `/ui-kit` (`app/pages/ui-kit.vue`)

## 사용법

import 없이 바로 쓰면 됩니다 (shadcn-nuxt 모듈이 auto-import합니다).

```vue
<template>
  <Button variant="outline">버튼</Button>
</template>
```

## 새 컴포넌트 추가

```bash
npx shadcn-vue@latest add <이름>
```

## 테마 바꾸기

`app/assets/css/tailwind.css`의 `:root`·`.dark` 토큰을 고치면 됩니다.
기본 색은 neutral입니다. 토큰 목록과 뜻은 shadcn-vue 공식 문서의
Theming 페이지를 참고하세요.

## 참고

- 이 세팅은 shadcn-vue 공식 문서의 Nuxt 설치 가이드를 따른 수동 세팅입니다
  (CLI를 직접 돌리지 않고 같은 결과물을 파일로 만들었습니다).
- `package-lock.json`은 이 PR에 안 들어 있습니다. 체크아웃 뒤에
  `npm install`을 하면 다시 생깁니다.
