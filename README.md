# xconda-board 새 화면용 Nuxt 스켈레톤

새 화면 전용 스켈레톤입니다. 화면 내용은 아직 없습니다.

- 스택: Nuxt 4 + Vue 3 + TypeScript + Pinia (최소 구성)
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

## 새 화면 추가하기

1. `app/pages/<이름>.vue` 파일을 만듭니다. (예: `app/pages/flex-cut.vue`)
2. 그 파일이 곧 `/<이름>` 경로의 화면이 됩니다.
3. 상태가 필요하면 `app/stores/<이름>.ts` 에 Pinia 스토어를 만듭니다.
   (`app/stores/example.ts`는 참고용 예시입니다. 필요 없으면 지우세요.)
4. 공용 스타일은 `app/assets/css/main.css` 에 둡니다.

## 계산 로직 재사용하기

화면과 무관한 순수 계산(좌석 고르기, 가구 개수, 프롬프트 문장 등)은
이 스켈레톤에 다시 만들지 말고 `packages/blocking-core`(`@xconda/blocking-core`)에서
가져와 쓰세요. DOM·보드 상태를 쓰지 않는 순수 함수만 담긴 꾸러미입니다.

## 하지 말 것

- 운영 레포(`Cubeberry-Xconda/xconda-fullstack`)의
  `app/pages/studio/blocking-board.vue`(211KB)를 통째로 복사해 넣지 마세요.
  그 파일은 `composables`, `shared`, 스토어, 인증 미들웨어, Firebase까지 줄줄이 딸려옵니다.
- Firebase, 인증, 결제, `@nuxt/ui`, i18n은 이 스켈레톤에 없습니다.
  새 화면에서 정말 필요해지면 그때 따로 추가하세요.
