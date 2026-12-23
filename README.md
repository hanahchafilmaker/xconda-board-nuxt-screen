# Xconda UI 프로토타입 (ui-preview)

Xconda 새 화면의 Nuxt 프로토타입. **PC 화면 47개**(01~46 서비스 화면 + 47 어드민)를
한 레포에서 다룬다. 2026-12-19부터 태블릿·모바일 전용 화면 파일은 없고, PC 화면 하나가
반응형으로 세 기기 폭(1440·768·390)을 모두 맡는다. 백엔드·실 API 없이 정적 목업과
프런트 동작(전환·계산·상태)까지만 구현하며, 정책 단가·문구는 데이터 파일(`app/data/`)이 정본이다.

배포 주소는 Cloudflare Pages 프로젝트 `xconda-ui-preview`다 (아래 [배포](#배포) 참고).

## 빠르게 시작하기

```bash
npm ci
npm run dev        # http://localhost:3000 → /service(실제 서비스 화면)로 이동. 화면 모음판은 /1208
```

요구 사항: **Node.js 22 이상**(`package.json`의 `engines`). 단위 테스트가 TS 파일을
직접 import하므로 22.18 이상을 권장한다. CI·배포도 Node 22를 쓴다.
VS Code를 쓰면 권장 확장(Vue Official, Tailwind CSS IntelliSense)이 `.vscode/`에 적혀 있다.

## 경로

| 경로 | 내용 |
|---|---|
| `/service?s=<1~47>&device=<pc\|ta\|mo>&lang=<en\|ja\|zh>` | 실제 서비스처럼 동작하는 프로토타입. 새로고침·딥링크·뒤로가기가 화면을 복원한다. `device`를 빼면 기기를 자동 판별하고, `lang`을 빼면 한국어다 |
| `/1208` | 개발자 핸드오프 뷰어. PC 47화면을 나열하고 "크게 보기" 오버레이를 제공한다 |
| `/admin` | 어드민 화면(`/service?s=47&device=pc`)으로 이동 |
| `/catalog/` | 컴포넌트 카탈로그(Storybook) 정적 빌드. 본체 라우트가 아니라 배포 때 함께 얹는다 |
| `/` | `/service`(실제 서비스 화면)로 이동 (`public/_redirects`의 302). 화면을 스크롤로 나열한 모음판은 `/1208`에서만 연다 |

화면 번호(`s`)는 기기 공통 정본이며 제목은 `app/data/viewer-screens.ts`의 `screenDefs`가
정본이다. [docs/screen-alignment-20261212.md](docs/screen-alignment-20261212.md)는
모바일 전용 화면이 있던 때의 대응 기록이다.

## 화면이 그려지는 방식

**이 부분을 모르면 화면 파일만 고치고 실제 화면에서 달라지는 일이 생긴다.**

```
/service  (app/pages/service.vue — 셸)
  ├─ 공통 헤더·상단 메뉴·햄버거·계정 메뉴·푸터  app/components/shell/*.vue  ← 셸이 화면마다 붙임
  ├─ AI 패널·Q&A 창                                                        ← 셸이 그림
  └─ 화면 본문  app/components/viewer-1208/pc-NN.vue  ← 화면 파일
        └─ 실제 내용은 대부분 app/components/*Screen.vue 같은 공통 컴포넌트

/1208  (app/pages/1208.vue — 핸드오프 뷰어)
  └─ 화면마다 ShellFrame.vue = 같은 ServiceHeader + 화면 본문 + ServiceFooter
```

**화면 파일에는 헤더·사이드바·법적 푸터를 두지 않는다.** 헤더와 푸터는 두 페이지 모두
`components/shell/`의 같은 컴포넌트가 붙인다. 화면 파일에 `<header>`나 사이드바를 새로 넣으면 공통 헤더와 겹쳐 두 번 보인다.

`service.vue`는 화면 파일을 띄운 **다음에 DOM을 직접 고친다** (`enhanceScreen()`).
그래서 화면 파일에는 있는데 실제 화면에는 없거나, 화면 파일에는 없는데 실제 화면에 보이는 것이 있다.

| 셸이 하는 일 | 함수 | 개발할 때 주의 |
|---|---|---|
| 공통 헤더(`ServiceHeader.vue`) 하나를 붙임 | `ensureCommonHeader` | 메뉴 항목은 `data/nav.ts`, 모양은 `components/shell/ServiceHeader.vue`. 화면 파일에는 헤더가 없다 |
| 공통 푸터(`ServiceFooter.vue`)를 스크롤 영역 끝에 붙임 | `ensureFooterNav` | 붙일 위치만 셸이 정한다. Flex·Blocking(41·42)에는 없다 |
| 스튜디오 모드 탭을 누르면 화면을 옮기거나 작업 도구 패널(`OperatingToolPanel.vue`)을 띄움 | `selectStudioMode`, `openOperatingTool` | 모드 탭(`StudioModeBar.vue`)은 화면 파일이 제자리에 둔다. 모드 목록은 `data/studio.ts`, 도구 입력 칸은 `data/operating-tools.ts` |
| 결과 버튼 동작 연결, 프로젝트 ⋯ 메뉴, 공유 버튼 연결 | `ensureUiuxEntries` | 결과 아래 저장·공유 줄은 화면이 그린다(`ResultShareBar.vue`). 화면 버튼에 `data-uiux="share"` 등을 붙이면 셸이 같은 안내 창을 연다 |
| 번역: 한국어 문장을 사전에서 찾아 DOM 텍스트를 바꿈 | `useServiceI18n` | 화면의 한국어 문장을 바꾸면 `app/locales/{en,ja,zh}.json`의 키도 같이 바꿔야 한다 |

이 보정은 화면 컴포넌트 쪽으로 옮기는 중이다([doc/component-audit.md](doc/component-audit.md)).
그 전까지는 **화면을 고친 뒤 반드시 `/service`에서 눈으로 확인**하고, 셸이 덮어쓰는 부분인지 위 표로 확인한다.

규칙:
- 보강(`enhanceScreen`)은 화면이 뜰 때 **한 번** 돈다. 시간차로 다시 돌리지 않는다(lint가 막는다).
- 셸이 DOM을 만들고·지우고·고치는 곳은 **늘리지 않는다.** `npm run lint`가 `service.vue`의 개수를 세어
  예산(`scripts/check.mjs`의 `SHELL_BUDGET`)을 넘으면 실패한다. 셸 일을 컴포넌트로 옮겨 숫자가 줄면 예산도 같이 낮춘다.
- 버튼이 스스로 토스트·창을 띄우면 `data-own-action`을 붙인다. 셸이 "다운로드·복사" 같은 라벨을 보고 토스트를 덧붙이지 않는다.

## 무엇을 고치려면 어디를

| 하고 싶은 일 | 고칠 곳 |
|---|---|
| 화면 하나의 본문 | `app/components/viewer-1208/pc-NN.vue` → 그 안에서 쓰는 `app/components/*Screen.vue` |
| 화면 제목(목록·뷰어 이름) | `app/data/viewer-screens.ts`의 `screenDefs` |
| 상단 메뉴·햄버거·계정 메뉴·푸터 항목 | `app/data/nav.ts` (`TOP_NAV`, `MOBILE_MENU`, `ACCOUNT_MENU`, `FOOTER_COLUMNS`) |
| 스튜디오 ▾ 드롭다운·도구 찾기 목록 | `app/data/studio.ts` (`STUDIO_SCREENS`) |
| 헤더·햄버거·계정 메뉴·푸터 모양과 동작 | `app/components/shell/ServiceHeader.vue`, `ServiceFooter.vue`, `ShellStudioSearch.vue` |
| 요금제 가격·플랜 비교표 | `app/data/pricing.ts` → `PricingPage.vue`가 모든 요금 화면에 같이 쓴다 |
| 모델·크레딧 단가 | `app/data/models.ts` (모르는 단가는 `null`, 테스트가 검사) |
| 지갑·크레딧 잔액 목업 | `app/data/wallet.ts` |
| 가이드·허브 글 | `app/data/guide-content.ts`, `app/data/hub-content.ts` |
| Q&A | 노션 데이터베이스 ([노션 Q&A 동기화](#노션-qa-동기화)) |
| 영어·일본어·중국어 문구 | `app/locales/{en,ja,zh}.json` (한국어 문장이 키) |
| 색·간격·글자 크기 토큰 | `app/assets/css/tailwind.css` (`--x-*`가 정본) |
| 버튼·카드·모달 등 공통 부품 | `app/components/common/X*.vue` |

## 환경변수

모두 선택이다. 키가 없으면 해당 연동은 꺼진다(전송 없음). 로컬에서는 `.env`에 두면 되고
(`.gitignore`에 포함), 비밀값은 커밋하지 않는다.

| 변수 | 쓰는 곳 | 내용 |
|---|---|---|
| `NUXT_PUBLIC_POSTHOG_KEY` / `NUXT_PUBLIC_POSTHOG_HOST` | 앱 | PostHog 분석 (호스트 기본값 `https://us.i.posthog.com`) |
| `NOTION_TOKEN` | `scripts/sync-notion-qna.mjs` | 노션 Q&A 데이터베이스를 읽는 내부 통합 토큰 |
| `NOTION_QNA_DB` | 같은 스크립트 | Q&A 데이터베이스 ID (없으면 스크립트 기본값) |
| `QNA_LIMIT` / `QNA_DUMP` | 같은 스크립트 | 노출 개수(기본 10) / N을 주면 파일을 쓰지 않고 후보 상위 N개만 출력 |
| `CHROME_PATH` | axe·화면 위치 검사·시각 회귀 | 쓸 Chrome/Chromium 실행 파일 경로 |

## 노션 Q&A 동기화

Q&A 화면 내용은 `app/data/qna.json`(번역은 `app/data/qna-translations.json`과
`app/locales/*.json`)에 들어 있고, 배포할 때 노션 데이터베이스에서 새로 받아 온다.

```bash
NOTION_TOKEN=... node scripts/sync-notion-qna.mjs            # qna.json·로케일 갱신
NOTION_TOKEN=... QNA_DUMP=12 node scripts/sync-notion-qna.mjs # 번역할 후보만 출력
```

- 노션에서 그 데이터베이스를 통합에 연결(… → 연결 → 통합 추가)해야 읽힌다.
- 영·일·중 번역이 모두 있는 항목만, 우선순위·No 순으로 노출한다.
- 토큰이 없거나 호출이 실패하면 기존 `qna.json`을 그대로 두고 정상 종료한다(배포를 막지 않는다).
- 열 이름 규칙과 번역 구역 규칙은 스크립트 맨 위 주석이 정본이다.

## 빌드

```bash
npm run generate   # 정적 산출물: .output/public/
npm run preview    # 빌드 결과 미리보기
```

- 배포 대상은 `.output/public/`이다. `npm run build`(`nuxt build`)로는 루트 `index.html`과
  프리렌더 페이지가 생기지 않으므로 정적 배포에는 반드시 `generate`를 쓴다.
- 이미지·미디어 바이너리는 레포에 파일로 없고 `app/data/binary-assets.ts`의 data URI로
  연결된다(`nuxt.config.ts`의 `xconda-binary-assets` 플러그인). 그래서 클론만으로 빌드된다.

## 배포

### 자동 배포 (기본)

`.github/workflows/deploy.yml`이 맡는다. 다음 때 돈다.

- `main`에 푸시(PR 머지)될 때
- 매일 03:17(한국 시간) — 노션 Q&A 변경 반영
- Actions 탭 → Deploy → Run workflow (수동)

순서: `npm ci` → 노션 Q&A 동기화 → `npm run generate` → 카탈로그 빌드를
`.output/public/catalog/`로 복사 → `wrangler pages deploy`로 Cloudflare Pages
`xconda-ui-preview`(브랜치 `main`)에 업로드.

저장소 설정에 필요한 값:

| 종류 | 이름 | 내용 |
|---|---|---|
| Secret | `CLOUDFLARE_API_TOKEN` | Cloudflare Pages: Edit 권한 토큰 |
| Secret | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 계정 ID |
| Secret | `NOTION_TOKEN` | (선택) 없으면 레포의 `qna.json`으로 배포 |
| Variable | `NOTION_QNA_DB` | (선택) Q&A 데이터베이스 ID |

PR 검사용 `.github/workflows/ci.yml`은 배포하지 않는다.

### 수동 배포

워크플로와 같은 순서다. Cloudflare 계정 권한이 있어야 한다
(`npx wrangler login` 또는 `CLOUDFLARE_API_TOKEN`·`CLOUDFLARE_ACCOUNT_ID` 환경변수).

```bash
npm ci
node scripts/sync-notion-qna.mjs          # 선택: NOTION_TOKEN이 있을 때만 갱신
npm run generate

npm ci --prefix catalog
npm run build-storybook --prefix catalog
rm -rf .output/public/catalog
cp -r catalog/storybook-static .output/public/catalog

npx --yes wrangler@4 pages deploy .output/public --project-name xconda-ui-preview --branch main
```

`--branch`를 `main`이 아닌 이름으로 주면 운영 주소가 아닌 미리보기 배포가 된다.

## UI 규칙 문서

새 화면을 만들거나 고치기 전에 읽는다. 이 문서대로 쓰면 디자인 검수 없이 같은 모양이 나온다.

- [doc/ui-typography-guide.md](doc/ui-typography-guide.md) — 텍스트 위계(눈썹·제목·부제·본문). `<h1>`은 lint가 강제
- [doc/ui-layout-guide.md](doc/ui-layout-guide.md) — 화면 위치 기준(제목 위치·틀 폭·여백). `npm run check:layout`으로 검사
- [doc/ui-button-card-guide.md](doc/ui-button-card-guide.md) — 버튼·카드·반응형
- [doc/ui-notice.md](doc/ui-notice.md) — 안내문
- [docs/ux-checklist.md](docs/ux-checklist.md), [docs/common-blocks.md](docs/common-blocks.md) — UX 점검표, 공통 블록

### UI 부품 고르는 순서

1. **`app/components/common/X*.vue`** — 먼저 여기서 찾는다. `XButton`, `XCard`, `XModal`, `XInput`, `XChip`,
   `XToggle`, `XDropdown`, `XFaq`, `XCreditBadge` 등. 접두어 없이 자동 import된다.
2. `SegmentControl.vue`, `SelectMenu.vue` — 값 고르기(2~3지선다), 선택 메뉴.
3. `app/components/ui/` — shadcn-vue(Reka) 기초 부품. 1번 부품의 바탕이며 화면에서 직접 쓰지 않는다.
4. 그래도 없으면 화면 안에 새로 만들지 말고 `common/`에 부품을 추가한다.

- 다른 UI 라이브러리(Nuxt UI, PrimeVue 등)는 쓰지 않는다. 쓰면 lint가 실패한다.
- `app/components/blocks/`는 홈·랜딩·이미지 도구 화면이 쓰는 카드 그리드·검색 막대 블록이다. 같은 모양이 필요하면 여기서 가져온다.
- **모달은 `XModal` 하나**로 만든다. 직접 `role="dialog"`·`aria-modal`을 쓰면 lint가 실패한다.
  ```vue
  <XModal v-if="open" title="프로젝트 이름 변경" size="md" sheet @close="open = false">
    …본문·버튼…
  </XModal>
  ```
  - `size`: `sm` 400(확인) · `md` 440(입력·폼, 기본) · `lg` 560(상세) · `xl` 680(목록·고르기)
  - `title`(+`subtitle`)을 주면 제목 줄과 닫기 X를 그린다. 사진이 위에 꽉 차는 상세는 `flush closable`
  - `sheet`: 좁은 화면(639px 이하)에서만 아래 시트, PC는 가운데 카드
  - 위험한 확인 창은 `role="alertdialog"`, 처음 포커스를 줄 버튼에 `data-autofocus`(예: 취소)
  - Esc 닫기·첫 포커스·Tab 순환·연 버튼으로 포커스 복귀는 XModal이 한다. 화면에서 다시 만들지 않는다.
- **탭은 `XTabs` 하나**로 만든다. 직접 `role="tablist"`를 쓰면 lint가 실패한다.
  ```vue
  <XTabs v-model="tab" label="프로젝트 보기" :tabs="[{ value: 'history', label: '생성 기록', count: 12 }, { value: 'assets', label: '에셋' }]" />
  ```
  - 탭 = 보이는 내용이 바뀌는 것(XTabs). 값 고르기 = 결제 주기·소리 켬/끔처럼 설정값(SegmentControl)
  - 선택 표시는 **테두리 강조**. 노란 채움은 화면의 주요 행동(생성·결제) 하나에만 쓴다
  - `size="sm"`(36px)은 도구 패널·블로킹보드처럼 빽빽한 곳, `fill`은 줄 너비를 똑같이 나눔, `id-prefix`로 패널과 연결
- **글 입력칸은 `XInput`·`XTextarea`·`XSelect`** 세 가지. 직접 `<input>`(글)·`<textarea>`·`<select>`를 쓰면 lint가 실패한다.
  ```vue
  <XInput v-model="name" placeholder="예: 홍길동" :invalid="!!error" />
  <XInput v-model="q" type="search" aria-label="검색"><template #icon><Search :size="16" /></template></XInput>
  <XSelect v-model="sort" :options="[{ value: 'recent', label: '최신순' }]" aria-label="정렬" />
  <XTextarea v-model="memo" rows="3" />
  ```
  - 높이 PC 36px · 좁은 화면 44px, 포커스 = 노란 테두리, 오류 = 빨간 테두리. `class`는 여백·폭에만 쓴다
  - 설명·배지·검색이 있는 목록은 `SelectMenu`. 체크박스·슬라이더·파일은 대상이 아니다
- 아직 공통 부품이 없는 것: 접기·진행 막대·통계 카드·빈 상태([doc/component-audit.md](doc/component-audit.md) 10~13번). 새로 만들 때 따라 하지 않는다.

## 검사 스크립트

```bash
npm run check         # lint + typecheck + test 한 번에
npm run lint          # 정적 검사 (scripts/check.mjs)
npm run typecheck     # 타입 검사 (scripts/typecheck.mjs)
npm test              # 단위 테스트 (node --test, tests/)
npm run axe           # 접근성 검사 (generate + Playwright 필요)
npm run check:layout  # 화면 위치 검사 (generate + Playwright 필요)
```

`axe`·`check:layout`·시각 회귀는 브라우저가 필요하다. 한 번만 준비한다.

```bash
npm ci --prefix visual-tests
npx --prefix visual-tests playwright install chromium
```

설치한 브라우저를 찾지 못하면 `CHROME_PATH=/path/to/chrome`을 앞에 붙인다.

### lint — `scripts/check.mjs`

새 의존성 없이 Node만으로 도는 레포 규칙 검사다.

- **오류(실패)**: 화면 파일이 `pc-01`~`pc-47`이 아닐 때, 레지스트리
  (`app/data/viewer-screens.ts`) import·`screenDefs` 순서·제목·컴포넌트 정합이 깨졌을 때,
  `<img>`에 `alt`가 없을 때, 아이콘만 있는 버튼에 `aria-label`/`title`이 없을 때,
  `<h1>`에 `x-h1`/`x-display` 클래스가 없을 때, 로케일(en/ja/zh) 키 집합이 다를 때,
  `@click`이 화면당 상한이나 전체 예산을 넘을 때
- **경고(통과)**: 하드코딩 hex 색상(토큰 `--x-*` 사용 권장), `console.log`.
  CSS 파일(`app/assets/css/*`)은 토큰 정의처라 제외한다.
  `node scripts/check.mjs --strict`를 주면 경고도 실패로 친다.
  하드코딩 색상이 291건(9개 파일, 대부분 `blocking/BbStage.vue`) 남아 있어 기본값은 경고다.

### typecheck — `scripts/typecheck.mjs`

`vue-tsc`(devDependency)가 설치돼 있으므로 `npm ci` 후에는 `nuxt typecheck`로
`.vue`까지 전체를 검사한다. `vue-tsc`가 없는 환경에서만
[tsconfig.check.json](tsconfig.check.json) 범위의 순수 TS 파일을 strict 검사하는 폴백으로 돈다.

### test — `tests/`

`node --test` 단위 테스트 46개. 모델 데이터 정합·단가 계산(미확인 단가는 `null`이어야
한다는 규칙 포함), 화면 47개·레지스트리 정합, 가이드 링크, 로케일 키, 음성 명령 파서,
노션 Q&A 동기화 규칙을 검증한다.

### axe — `scripts/axe.mjs`

axe-core를 실제 브라우저에 주입해 대표 화면 16개(PC 주요 화면 + 모바일 폭 홈)를 검사한다.

```bash
npm run axe                          # critical 위반에서 실패 (기본 게이트)
npm run axe -- --fail-on=serious     # serious 이상에서 실패
```

serious·moderate가 아직 남아 있어 게이트는 critical이다. 정리한 뒤 `--fail-on=serious`로 올린다.

### 화면 위치 — `scripts/check-layout.mjs`

47개 화면을 PC·모바일 폭으로 열어 보이는 화면 제목(`h1.x-h1`)이
[doc/ui-layout-guide.md](doc/ui-layout-guide.md)의 틀 안에 있는지 잰다.
화면 수는 레지스트리의 `SCREEN_COUNT`를 읽는다.

### 시각 회귀 — `visual-tests/`

Playwright 스크린샷 비교(대표 화면 × 기기 폭 3종)와 Lost Pixel(Storybook 스토리)이
있다. 전제: 본체 `npm run generate` 완료.

```bash
cd visual-tests
npx playwright test                    # 비교
npx playwright test --update-snapshots # 기준선 생성·갱신
```

`playwright.config.ts`의 기본 브라우저 경로는 특정 로컬 경로라, 다른 환경에서는
`CHROME_PATH`를 꼭 넘긴다. Playwright 기준선(`baseline-pages/`, 35장)은
2026-12-23 CI 환경(ubuntu-latest·Playwright Chromium)에서 만들어 커밋했다. 로컬에서
`--update-snapshots`로 만든 이미지는 OS·폰트가 달라 CI와 어긋나므로 커밋하지 않는다.
기준선을 갱신할 때는 바뀐 화면의 PNG를 지우고 PR을 올리면, CI가 새로 찍은 이미지를
`visual-baseline-candidates` 아티팩트로 남긴다. 그 파일을 받아 커밋한다.
의도된 UI 변경과 깨짐을 아직 사람이 가려야 해서 CI의 시각 회귀 단계는
`continue-on-error`로 둔다.

### 컴포넌트 카탈로그 — `catalog/`

본체와 분리된 Storybook. 컴포넌트는 `app/components/`에서 그대로 가져오며
본체 번들·`package.json`에 영향을 주지 않는다. 자세한 내용은
[catalog/README.md](catalog/README.md) 참고.

```bash
npm ci --prefix catalog
npm run storybook --prefix catalog        # http://localhost:6006
npm run build-storybook --prefix catalog  # 정적 빌드: catalog/storybook-static/
```

## 화면 추가·수정 절차

기존 화면 수정은 해당 파일(`app/components/viewer-1208/pc-NN.vue`)만 고치면
`/service`와 `/1208`에 함께 반영된다. 제목을 바꾸면 레지스트리
(`app/data/viewer-screens.ts`)의 `screenDefs` 제목도 바꾼다.
태블릿·모바일 배치는 같은 파일 안에서 반응형으로 처리한다
([doc/ui-button-card-guide.md](doc/ui-button-card-guide.md)의 반응형 기준).

새 화면 번호를 추가할 때(예: 48번)는 다음을 한 번에 맞춘다.

1. `app/components/viewer-1208/pc-48.vue` 생성
   (공통 본문은 `app/components/`의 공통 컴포넌트로 빼고 화면 파일은 얇게)
2. `app/data/viewer-screens.ts`에 import와 `screenDefs` 항목을 추가하고 `SCREEN_COUNT` 갱신
3. `scripts/check.mjs`의 `SCREEN_COUNT`와 화면 파일명 정규식(`4[0-7]`), `tests/screens.test.mjs`의 `COUNT` 갱신
4. `npm run check` 통과 확인. 필요하면 시각 회귀 대표 화면
   (`visual-tests/tests/service-screens.spec.ts`)과 axe 대상(`scripts/axe.mjs`)에도 추가

## 디렉토리 구조

```
app/
  pages/            라우트: index(/→/service), service, 1208, admin(→s=47), legal/open-source
  components/
    viewer-1208/    화면 47개 (pc-01~47.vue)
    common/         X* 공통 컴포넌트 (접두사 없이 <XButton>으로 사용)
    admin/ blocking/ blocks/ landing/ lists/ menus/ tools/
                    화면별·기능별 하위 컴포넌트
    ui/             shadcn-vue 기초 컴포넌트
    *.vue           공통 화면 컴포넌트 (가이드·허브·요금·MCP·에이전트 패널 등)
  data/             정본 데이터: viewer-screens(레지스트리), models·pricing(모델·단가),
                    qna(노션 동기화 결과), hub/guide-content, binary-assets 등
  composables/      기기 판별, 음성 입력·명령, Flex/Blocking 연동, 투어, 분석 등
  stores/           Pinia 스토어
  plugins/          분석·진행바·투어 플러그인
  locales/          en/ja/zh 번역 (키 집합 동일 유지 — lint 검사)
  assets/css/       디자인 토큰·전역 CSS (tailwind.css가 토큰 정본)
catalog/            Storybook 컴포넌트 카탈로그 (본체와 분리)
visual-tests/       Playwright 시각 회귀 + Lost Pixel + CDP 기준선
scripts/            check.mjs(lint), typecheck.mjs, axe.mjs, check-layout.mjs,
                    sync-notion-qna.mjs
tests/              node --test 단위 테스트
doc/                UI 규칙 문서
docs/               화면 정렬표·핸드오프 리뷰·UX 점검표
public/             정적 파일 (_redirects, manifest, sw.js, 다운로드 zip 등)
.github/workflows/  ci.yml(PR 검사), deploy.yml(Cloudflare Pages 배포)
```

## CI

PR마다 `.github/workflows/ci.yml`이 돈다:
`npm ci` → 노션 Q&A 노출 후보 출력(토큰이 있을 때만, 파일은 안 씀) → lint → typecheck →
test → `nuxt generate` → axe(critical 게이트) → 화면 위치 검사 →
시각 회귀(`continue-on-error`, 결과물은 아티팩트로 7일 보관). 배포는 하지 않는다.
