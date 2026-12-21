# Xconda UI 프로토타입 (ui-preview)

Xconda 서비스 화면 47개를 Nuxt로 만든 프로토타입이에요. 백엔드와 실제 API는 없고,
정적 목업과 프런트 동작(화면 전환·계산·상태)까지만 구현해요.

- 라이브: https://xconda-ui-preview.pages.dev (main에 병합하면 자동 배포)
- 화면은 **PC 47개가 전부**예요. 태블릿·모바일 전용 화면은 2026-12-19에 없앴고,
  같은 PC 화면이 좁은 폭에서 반응형으로 한 칸 배치가 돼요.
- 단가·요금·메뉴·Q&A 같은 값은 화면에 직접 적지 않아요. `app/data/`의 데이터 파일이 정본이에요.

## 처음 30분

```bash
npm ci
npm run dev          # http://localhost:3000/service?s=3&device=pc
npm run check        # lint + 타입 검사 + 테스트 (PR 전에 통과해야 해요)
```

요구 사항은 Node.js 22.18 이상이에요. 단위 테스트가 TS 파일을 바로 import해요.

그다음 아래 세 가지를 읽으면 돼요.

1. [화면이 그려지는 방식](#화면이-그려지는-방식) — 화면 파일과 실제로 보이는 화면이 어떻게 다른지
2. [무엇을 고치려면 어디를](#무엇을-고치려면-어디를) — 작업별로 열어야 할 파일
3. [UI 규칙 문서](#ui-규칙-문서) — 제목 위치, 글자 크기, 버튼 규칙

## 경로

| 경로 | 내용 |
|---|---|
| `/service?s=<1~47>&device=<pc\|ta\|mo>&lang=<en\|ja\|zh>` | 실제 서비스처럼 동작하는 프로토타입이에요. `device`는 화면 틀 폭(1440·768·390)만 바꾸고, 보이는 화면은 모두 같은 PC 화면이에요. `lang`을 빼면 한국어예요. 새로고침·딥링크·뒤로가기로 화면이 복원돼요 |
| `/1208` | 개발자 핸드오프 뷰어예요. 47개 화면을 나열하고 "크게 보기"를 제공해요 |
| `/admin` | `/service?s=47`(어드민)로 이동해요 |
| `/labs` | 새 라이브러리 시험장이에요. 본체 번들과 분리돼 있어요(동적 import) |
| `/catalog/` | 컴포넌트 카탈로그(Storybook)예요. 배포할 때 함께 올라가요 |
| `/` | `/1208`로 이동해요 |

화면 번호와 제목은 `app/data/viewer-screens.ts`의 `screenDefs`가 정본이에요.

## 화면이 그려지는 방식

**이 부분을 모르면 화면 파일만 고치고 실제 화면에서 달라지는 일이 생겨요.**

```
/service  (app/pages/service.vue — 셸)
  ├─ 공통 헤더·상단 메뉴·햄버거 메뉴·AI 패널·Q&A 창   ← 셸이 그림
  └─ 화면 본문  app/components/viewer-1208/pc-NN.vue  ← 화면 파일
        └─ 실제 내용은 대부분 app/components/*Screen.vue 같은 공통 컴포넌트
```

`service.vue`는 화면 파일을 띄운 **다음에 DOM을 직접 고쳐요** (`enhanceScreen()`).
화면 파일에는 있는데 실제 화면에는 없거나, 반대로 화면 파일에는 없는데 화면에 보이는 것들이에요.

| 셸이 하는 일 | 함수 | 그래서 |
|---|---|---|
| 화면 자체 헤더를 숨기고 공통 헤더 하나로 바꿈 | `hideScreenHeaders`, `ensureCommonHeader`, `buildTopNav` | 화면 파일의 헤더를 고쳐도 안 보여요. 상단 메뉴는 셸에서 고쳐요 |
| 화면 왼쪽 사이드바(`XSideNav`)를 지움 | `removeSidebar` | 메뉴 항목은 상단 메뉴·햄버거로 옮겨져 있어요 |
| 좁은 폭 햄버거 메뉴를 붙임 | `ensureMobileMenu` | 모바일 메뉴는 이것 하나예요 |
| 스튜디오 단계 바·모드 전환을 붙임 | `ensureStudioModes`, `setupToolLayout` | |
| 조직 결제 안내, 차감 안내 줄을 붙임 | `ensureOrgBillingNotice`, `ensureDeductionLine` | |
| 결과 화면 다음 행동 버튼, 기타 보정 | `ensureUiuxEntries`, `applyCommonFixes` | |
| 번역: 한국어 문장을 사전에서 찾아 DOM 텍스트를 바꿈 | `useServiceI18n` | 아래 [번역](#번역) 참고 |

이 보정은 점차 화면 컴포넌트 쪽으로 옮길 예정이에요. 진행 상황은 [doc/component-audit.md](doc/component-audit.md)에 있어요.
그 전까지는 **화면을 고친 뒤 반드시 `/service`에서 눈으로 확인**하고, 셸이 덮어쓰는 부분인지 위 표로 확인하세요.

## 무엇을 고치려면 어디를

| 하고 싶은 일 | 고칠 곳 |
|---|---|
| 화면 하나의 본문 | `app/components/viewer-1208/pc-NN.vue` → 그 안에서 쓰는 `app/components/*Screen.vue` |
| 화면 제목(목록·뷰어에 나오는 이름) | `app/data/viewer-screens.ts`의 `screenDefs` |
| 상단 메뉴·햄버거 메뉴·공통 헤더 | `app/pages/service.vue` (`buildTopNav`, `ensureMobileMenu`) |
| 사이드 메뉴 항목(IA) | `app/data/nav.ts` (`SIDE_NAV`) |
| 요금제 가격·플랜 비교표 | `app/data/pricing.ts` → `PricingPage.vue`가 모든 요금 화면에 같이 써요 |
| 모델·크레딧 단가 | `app/data/models.ts` (모르는 단가는 `null`, 테스트가 검사해요) |
| 지갑·크레딧 잔액 목업 | `app/data/wallet.ts` |
| 가이드·허브 글 | `app/data/guide-content.ts`, `app/data/hub-content.ts` |
| Q&A | 노션 데이터베이스 → 아래 [노션 Q&A](#노션-qa) |
| 영어·일본어·중국어 문구 | `app/locales/{en,ja,zh}.json` |
| 색·간격·글자 크기 토큰 | `app/assets/css/tailwind.css` (`--x-*`가 정본) |
| 버튼·카드·모달 등 공통 부품 | `app/components/common/X*.vue` |

## UI 부품 고르는 순서

1. **`app/components/common/X*.vue`** — 먼저 여기서 찾아요. `XButton`, `XCard`, `XModal`, `XInput`, `XChip`,
   `XToggle`, `XDropdown`, `XFaq`, `XSideNav`, `XCreditBadge` 등. 접두어 없이 자동 import돼요.
2. `SegmentControl.vue`, `SelectMenu.vue` — 탭·세그먼트, 선택 메뉴.
3. `app/components/ui/` — shadcn-vue 기초 부품(button·card·dialog·input). 1번 부품의 바탕이에요. 화면에서 직접 쓰지 않아요.
4. 그래도 없으면 새로 만들지 말고 먼저 `common/`에 부품을 추가해요.

- 설치돼 있지만 **새 화면에 쓰지 않는 것:** Nuxt UI(`<U*>`, 요금 화면의 `PlanCalculator` 한 곳에서만 씀),
  PrimeVue(`/labs`에서만 씀). 공통 부품으로 옮기는 대로 걷어낼 예정이에요.
- `app/components/blocks/`의 블록 8개는 지금 아무 화면에서도 안 써요.
  쓰거나 지우는 결정이 남아 있어요 ([doc/component-audit.md](doc/component-audit.md) 15번).
- 아직 공통 부품 대신 직접 만든 모달·입력칸·탭이 많아요(감사 문서 7~14번). 새로 만들 때는 따라 하지 마세요.

## UI 규칙 문서

새 화면을 만들거나 고치기 전에 읽어요. 이대로 쓰면 디자인 검수 없이 같은 모양이 나와요.

- [doc/ui-typography-guide.md](doc/ui-typography-guide.md) — 텍스트 위계(눈썹·제목·부제·본문). `<h1>`은 lint가 검사해요
- [doc/ui-layout-guide.md](doc/ui-layout-guide.md) — 제목 위치·틀 폭·여백. `npm run check:layout`으로 검사해요
- [doc/ui-button-card-guide.md](doc/ui-button-card-guide.md) — 버튼·카드 (한 화면에 강조 버튼 하나, 높이 44px)
- [doc/ui-notice.md](doc/ui-notice.md) — 안내문
- [doc/component-audit.md](doc/component-audit.md) — 공통 부품 정리 현황과 남은 일

기본 원칙: 다크 테마, 브랜드색 `#fdcb1d`(토큰 사용), PC가 기준이고 모바일은 한 칸으로 접혀요,
영어·일본어·중국어 화면에는 한국어가 남으면 안 돼요.

## 번역

- 화면 원문은 한국어로 두고, `app/locales/{en,ja,zh}.json`에 **한국어 문장을 키로** 번역을 넣어요.
  셸이 화면을 띄운 뒤 텍스트를 사전에서 찾아 바꿔요. `/service?...&lang=en`으로 확인해요.
- 화면의 한국어 문장을 바꾸면 세 언어 파일의 키도 같이 바꿔야 해요. 안 그러면 그 문장만 한국어로 남아요.
- 세 파일의 키 목록은 같아야 해요 (lint가 검사).

## 노션 Q&A

Q&A 창(상단 메뉴 `Q&A`)의 질문은 노션 데이터베이스에서 가져와요.

- 배포할 때마다, 그리고 매일 03:17(한국 시간) `scripts/sync-notion-qna.mjs`가 노션을 읽어
  `app/data/qna.json`과 번역 파일을 만들어요. 노션을 고친 뒤 바로 반영하려면 Actions → Deploy → Run workflow를 눌러요.
- 노출 규칙: `허브 게시 = 게시`인 질문 중 **영어·일본어·중국어 번역이 모두 있는 것만**,
  `우선순위` → `No` 순으로 10개(`QNA_LIMIT`).
- 답변은 페이지 본문의 `답변` 제목 아래만 써요. `게시용 출처`·`내부 근거` 같은 다른 제목 아래는 사이트에 나가지 않아요.
- 번역 위치는 두 곳이에요.
  - 노션 페이지 본문에 `English` / `日本語` / `中文` 제목을 두고, 그 아래 첫 줄을 `Q: 질문 번역`, 나머지를 답변 번역으로 쓰기
  - 또는 `app/data/qna-translations.json`(페이지 ID별). 번역할 때의 한국어를 함께 적어 두기 때문에,
    노션 한국어가 바뀌면 그 번역은 쓰지 않고 배포 로그에 경고가 남아요. 그 질문은 빠지고 다음 순위가 올라와요.
- 노출 후보 원문은 PR CI의 `노션 Q&A 노출 후보` 단계 로그에서 볼 수 있어요.
- 토큰이 없거나 노션 호출이 실패하면 저장소의 `qna.json`을 그대로 써요(배포는 막지 않아요).
- 필요한 저장소 Secret: `NOTION_TOKEN` (노션 통합 토큰, 그 데이터베이스에 연결돼 있어야 해요).

## 화면 추가·수정

기존 화면 수정은 `app/components/viewer-1208/pc-NN.vue`(또는 그 안의 공통 컴포넌트)만 고치면
`/service`와 `/1208`에 같이 반영돼요. 제목을 바꾸면 `viewer-screens.ts`의 `screenDefs`도 같이 바꿔요(lint가 검사).

새 화면(예: 48번)을 추가할 때는 한 번에 맞춰요.

1. `app/components/viewer-1208/pc-48.vue` 만들기 (본문은 공통 컴포넌트로, 화면 파일은 감싸기만)
2. `app/data/viewer-screens.ts`: import 추가, `screenDefs`에 `{ n: 48, title: "…", pc: Pc48 }` 추가, `SCREEN_COUNT` 올리기
3. `scripts/check.mjs`의 `SCREEN_COUNT`와 파일명 정규식(`4[0-7]`), `tests/screens.test.mjs`의 `COUNT` 올리기
4. 새 한국어 문장을 `app/locales/{en,ja,zh}.json`에 추가
5. `npm run check` → `npm run generate` → `npm run check:layout` 통과 확인

## 검사

```bash
npm run check         # lint + typecheck + test (가장 자주 씀)
npm run lint          # 레포 규칙 검사 (scripts/check.mjs)
npm run typecheck     # nuxt typecheck (.vue 포함 전체)
npm test              # 단위 테스트 (tests/*.test.mjs)
npm run check:layout  # 화면 47개의 제목 위치 검사 (generate + Playwright 필요)
npm run axe           # 접근성 검사 (generate + Playwright 필요)
```

| 검사 | 실패 조건 |
|---|---|
| lint | 화면 파일이 `pc-01~47` 밖, 레지스트리 import·제목 불일치, `<img>`의 `alt` 없음, 아이콘 버튼의 `aria-label` 없음, `<h1>`에 `x-h1`/`x-display` 없음, 세 언어 파일 키 불일치. 하드코딩 색(현재 291건, 대부분 블로킹 보드)은 경고만 (`--strict`면 실패) |
| typecheck | 타입 오류 |
| test | 모델 단가 정합(모르는 단가는 `null`), 화면 레지스트리, 가이드 링크, 로케일, 노션 Q&A 동기화, 음성 명령 파서 등 |
| check:layout | 보이는 화면 제목이 규칙 위치 밖 (PC·모바일 폭 모두) |
| axe | critical 위반 (대표 화면, `--fail-on=serious`로 올릴 수 있어요) |

Playwright가 필요한 검사는 `npm ci --prefix visual-tests && npx --prefix visual-tests playwright install chromium`을 먼저 실행해요.

- **시각 회귀** (`visual-tests/`): 대표 화면 스크린샷 비교. 아직 Playwright 기준선이 없어 CI에서 실패해도 통과(`continue-on-error`)예요.
  설정에 태블릿·모바일 프로젝트가 남아 있지만 지금은 같은 PC 화면을 그 폭으로 찍어요.
- **컴포넌트 카탈로그** (`catalog/`): 본체와 분리된 Storybook. `cd catalog && npm ci && npm run storybook`. 자세한 내용은 [catalog/README.md](catalog/README.md).

## CI·배포

- **PR마다** (`.github/workflows/ci.yml`): `npm ci` → 노션 Q&A 노출 후보 출력 → lint → typecheck → test → generate → axe → 시각 회귀. 배포는 안 해요.
- **main 병합 시** (`.github/workflows/deploy.yml`): 노션 Q&A 동기화 → `nuxt generate` → 카탈로그 빌드 → Cloudflare Pages `xconda-ui-preview`에 배포.
  매일 03:17(한국 시간)에도 돌고, Actions 탭에서 수동 실행도 돼요.
- 필요한 저장소 Secrets: `CLOUDFLARE_API_TOKEN`(Pages: Edit 권한), `CLOUDFLARE_ACCOUNT_ID`, `NOTION_TOKEN`(선택).
  토큰은 Secrets에만 두고 코드·채팅·문서에 붙여넣지 않아요.
- 정적 배포물은 `npm run generate`로 만든 `.output/public/`이에요. `nuxt build`만으로는 프리렌더 페이지가 생기지 않아요.

선택 환경변수 (없으면 해당 연동은 꺼져 있고 아무것도 보내지 않아요):
`NUXT_PUBLIC_POSTHOG_KEY` / `NUXT_PUBLIC_POSTHOG_HOST`(분석), `NUXT_PUBLIC_SENTRY_DSN`(오류 수집).

## 디렉토리 구조

```
app/
  pages/            service(셸·프로토타입), 1208(핸드오프 뷰어), admin, labs, index(→/1208)
  components/
    viewer-1208/    화면 47개 (pc-01~47.vue) — 대부분 아래 공통 컴포넌트를 감싸기만 함
    *Screen.vue     화면 본문 (Pricing·Workspace·Hub·Guide·VideoGen·Mcp…)
    common/         X* 공통 부품 (자동 import, 접두어 없음)
    ui/             shadcn-vue 기초 부품 (common의 바탕)
    tools/ blocking/ landing/ menus/ lists/ admin/   기능별 컴포넌트
    blocks/         미사용 블록 8개 (정리 예정)
    labs/           /labs 전용
  data/             정본 데이터: viewer-screens(화면 목록), nav, pricing, models, wallet,
                    qna(.json/-translations.json), guide-content, hub-content …
  composables/      번역(useServiceI18n), 음성 입력, Flex/Blocking 연동, 투어, 분석
  stores/ plugins/ lib/
  locales/          en·ja·zh 번역 (한국어 문장이 키)
  assets/css/       토큰·전역 CSS (tailwind.css가 토큰 정본, service-shell.css는 셸 전용)
doc/                UI 규칙 문서, 부품 감사
docs/               옛 기록 (기기별 화면 정렬표 등 — 2026-12-19 이전 3기기 기준이라 참고만)
scripts/            check.mjs(lint), typecheck.mjs, check-layout.mjs, axe.mjs, sync-notion-qna.mjs
tests/              node --test 단위 테스트
catalog/            Storybook (본체와 분리)
visual-tests/       Playwright 시각 회귀
public/             정적 파일 (_redirects, manifest, 다운로드 zip 등)
```
