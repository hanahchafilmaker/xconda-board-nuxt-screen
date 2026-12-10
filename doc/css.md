# CSS 정리 방식

CSS는 관심사별로 파일을 나눠 둡니다. 한 파일에 여러 화면 CSS를 합치지 않습니다.

## 파일 목록

- `app/assets/css/main.css` — 스켈레톤 기본 (box-sizing, body)
- `app/assets/css/tailwind.css` — shadcn-vue 테마 변수 (neutral 토큰, 라이트/다크)
- `app/assets/css/mcp.css` — MCP 화면용 (PR #1 머지 시 분리)
- `app/assets/css/viewer-1208.css` — 1208 뷰어용 (PR #2 머지 시 분리)

## 지금 상태 (2026-12-10 확인)

main 브랜치의 `main.css`는 스켈레톤 기본만 들어 있습니다. MCP·1208 CSS는
각자 feature 브랜치(`feature/mcp-ui`, `feature/1208-ui`)의 `main.css`에
붙어 있는 상태라, 이 브랜치에서 옮길 CSS가 없습니다. 머지할 때 각 CSS를
위 파일로 분리하고 `nuxt.config.ts`의 `css` 배열에 추가합니다.

## 등록 순서

`nuxt.config.ts`의 `css` 배열 순서: `tailwind.css` → `main.css` →
`mcp.css` → `viewer-1208.css`. 나중에 오는 파일이 앞 파일을 덮습니다.
