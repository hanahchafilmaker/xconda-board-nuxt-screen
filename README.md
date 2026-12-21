# Xconda UI 프로토타입 (ui-preview)

Xconda 새 화면의 Nuxt 프로토타입. **47화면**을 한 레포에서 다룬다. 2026-12-19부터 태블릿·모바일 전용 화면은 없애고
PC 화면 하나를 반응형으로 기기 3종(PC·태블릿·모바일)에 함께 쓴다(47번은 어드민). 백엔드·실 API 없이 정적 목업과 프런트 동작(전환·계산·상태)까지만
구현하며, 정책 단가·문구는 데이터 파일(`app/data/`)이 정본이다.

## 경로

| 경로 | 내용 |
|---|---|
| `/service?s=<1~47>&device=<pc\|ta\|mo>` | 실제 서비스처럼 동작하는 프로토타입. 새로고침·딥링크·뒤로가기가 화면을 복원한다 |
| `/1208` | 개발자 핸드오프 뷰어. 47화면을 나열하고 "크게 보기" 오버레이를 제공한다 |
| `/labs` | 신규 라이브러리 시험 화면. 본체 번들과 분리(동적 import) |
| `/catalog/` | 컴포넌트 카탈로그(Storybook) 정적 빌드. 본체 라우트가 아니라 배포 시 함께 얹는다 (아래 참고) |
| `/` | `/1208`로 리다이렉트 |
| `/admin` | 어드민 화면(`/service?s=47&device=pc`)으로 리다이렉트 |

화면 번호·제목은 `app/data/viewer-screens.ts`의 `screenDefs`가 정본이다. 번호는 기기 공통이고,
`device`는 같은 PC 화면을 어느 폭으로 보여 줄지만 정한다.
[docs/screen-alignment-20261212.md](docs/screen-alignment-20261212.md)는 기기별 전용 화면이 있던
시절의 정렬표라 참고용이다.

## 실행

요구 사항: Node.js 22 이상 (단위 테스트가 TS 파일을 직접 import하므로 22.18+ 권장).

```bash
npm ci
npm run dev        # 개발 서버 (기본 http://localhost:3000)
```

환경변수는 선택이다. 키가 없으면 해당 연동은 완전히 비활성(전송 없음)이다.

- `NUXT_PUBLIC_POSTHOG_KEY` / `NUXT_PUBLIC_POSTHOG_HOST` — PostHog 분석
- `NUXT_PUBLIC_SENTRY_DSN` — Sentry 오류 수집

## 빌드·배포

```bash
npm run generate   # 정적 산출물: .output/public/
npm run preview    # 빌드 결과 미리보기
```

- 배포 대상은 `.output/public/`이다. `nuxt build`만으로는 루트 `index.html`과
  프리렌더 페이지가 생기지 않으므로, 정적 배포 전에는 반드시 `generate`로 빌드한다.
- 카탈로그를 함께 올릴 때는 Storybook 정적 빌드를 `.output/public/catalog/`로
  복사한 뒤 업로드하면 `/catalog/`로 서빙된다.

  ```bash
  cd catalog && npm ci && npm run build-storybook && cd ..
  cp -r catalog/storybook-static .output/public/catalog
  ```

- 업로드는 Cloudflare Pages Direct Upload 방식이다
  (예: `npx wrangler pages deploy .output/public --project-name <프로젝트명>`).
  실제 프로젝트명·계정은 운영 담당에게 확인할 것.
- 이 레포의 CI(`.github/workflows/ci.yml`)는 검사만 하고 배포하지 않는다.
- 배포는 `.github/workflows/deploy.yml`이 맡는다. `main`에 푸시(머지)되면
  본체 + 카탈로그를 빌드해 Cloudflare Pages `xconda-ui-preview`에 올린다.
  Actions 탭에서 수동 실행(workflow_dispatch)도 된다. 저장소 Secrets에
  `CLOUDFLARE_API_TOKEN`(Pages: Edit 권한), `CLOUDFLARE_ACCOUNT_ID`가 필요하다.

## UI 규칙 문서

새 화면을 만들거나 고치기 전에 읽는다. 이 문서대로 쓰면 디자인 검수 없이 같은 모양이 나온다.

- [doc/ui-typography-guide.md](doc/ui-typography-guide.md) — 텍스트 위계(눈썹·제목·부제·본문). `<h1>`은 lint가 강제
- [`doc/ui-layout-guide.md`](doc/ui-layout-guide.md) — 화면 위치 기준(제목 위치·틀 폭·여백). `npm run check:layout`으로 검사
- [doc/ui-button-card-guide.md](doc/ui-button-card-guide.md) — 버튼·카드
- [doc/ui-notice.md](doc/ui-notice.md) — 안내문

## 검사 스크립트

```bash
npm run check      # lint + typecheck + test 한 번에
npm run lint       # 정적 검사 (scripts/check.mjs)
npm run typecheck  # 타입 검사 (scripts/typecheck.mjs)
npm test           # 단위 테스트 (node --test, tests/)
npm run axe        # 접근성 검사 (generate + Playwright 필요, 아래 참고)
```

### lint — `scripts/check.mjs`

새 의존성 없이 Node만으로 도는 레포 규칙 검사다.

- **오류(실패)**: 화면 파일이 pc-01~47이 아닐 때, 레지스트리
  (`app/data/viewer-screens.ts`) import·목록·제목 정합이 깨졌을 때, `<img>`에 `alt`가 없을 때, 아이콘만 있는 버튼에
  `aria-label`/`title`이 없을 때, `<h1>`에 `x-h1`/`x-display` 클래스가 없을 때, 로케일(en/ja/zh) 키 집합이 다를 때
- **경고(통과)**: 하드코딩 hex 색상(토큰 `--x-*` 사용 권장), `console.log`.
  CSS 파일(`app/assets/css/*`)은 토큰 정의처라 제외한다.
  `node scripts/check.mjs --strict`를 주면 경고도 실패로 친다.
  기존 하드코딩 색상 291건(9개 파일, 2026-12-21 기준·그중 `blocking/BbStage.vue` 208건)이 남아 있어 기본값은 경고이며,
  토큰으로 옮길 때마다 수가 줄어드는 래칫으로 쓴다.

### typecheck — `scripts/typecheck.mjs`

- `vue-tsc`가 설치돼 있으면(현재 기본, devDependency) `nuxt typecheck`로 전체(.vue 포함)를 검사한다.
- 없으면 기존 `typescript`만으로
  [tsconfig.check.json](tsconfig.check.json) 범위의 순수 TS 파일
  (모델·지갑·가이드 데이터, `app/lib/utils.ts`, 음성 명령 파서)을 strict 검사한다.
  Nuxt 자동 임포트·.vue·이미지 import에 기대지 않는 파일이 늘면 include에 추가한다.

### test — `tests/`

`node --test` 단위 테스트 46개. 모델 데이터 정합·단가 계산(미확인 단가는
`null`이어야 한다는 규칙 포함), 화면 47개·레지스트리 정합, 가이드 링크,
로케일 키, 블렌더 브리지, 음성 명령 파서를 검증한다.

### axe — `scripts/axe.mjs`

axe-core를 실제 브라우저에 주입해 대표 화면 5개(PC 랜딩·스튜디오·요금제·Flex,
모바일 홈)를 검사한다. 전제: `npm run generate` 완료 + Playwright 브라우저.

```bash
npm ci --prefix visual-tests
npx --prefix visual-tests playwright install chromium
npm run axe                          # critical 위반에서 실패 (기본 게이트)
npm run axe -- --fail-on=serious     # serious 이상에서 실패
CHROME_PATH=/path/to/chrome npm run axe   # 로컬 Chrome 지정
```

2026-12-21 실측: critical 0 · serious 1노드
(`label-content-name-mismatch`, 가이드 영상 버튼) · moderate 1노드
(2026-12-13 baseline은 serious 6 · moderate 9). 남은 노드를 정리한 뒤
게이트를 `--fail-on=serious`로 올릴 것.

### 시각 회귀 — `visual-tests/`

Playwright 스크린샷 비교(대표 화면 × 기기 3종)와 Lost Pixel(Storybook 스토리)이
있다. 전제: 본체 `npm run generate` 완료.

```bash
cd visual-tests
npm ci
npx playwright install chromium
npx playwright test                    # 비교
npx playwright test --update-snapshots # 기준선 생성·갱신
```

현재 기준선은 CDP 캡처본(`baseline-pages-cdp/`, `baseline-storybook-cdp/`)만 있고
Playwright 형식(`baseline-pages/`)은 저장소에 없다(2026-12-21 확인). 이 상태로
로컬에서 `npx playwright test`를 돌리면 없는 기준선을 새로 쓰고 통과로 나오므로
실제 비교는 일어나지 않는다. 그래서 CI의 시각 회귀 단계는 `continue-on-error`이며,
기준선을 생성·커밋하면 게이트로 승격한다.
로컬 stock Chrome을 쓸 때는 `CHROME_PATH` 환경변수로 경로를 넘긴다.

### 컴포넌트 카탈로그 — `catalog/`

본체와 분리된 Storybook. 컴포넌트는 `app/components/`에서 그대로 가져오며
본체 번들·`package.json`에 영향을 주지 않는다. 자세한 내용은
[catalog/README.md](catalog/README.md) 참고.

```bash
cd catalog
npm ci
npm run storybook        # http://localhost:6006
npm run build-storybook  # 정적 빌드: catalog/storybook-static/
```

## 화면 추가·수정 절차

기존 화면 수정은 해당 파일(`app/components/viewer-1208/pc-NN.vue`)만
고치면 `/service`와 `/1208`에 기기 3종 모두 반영된다. 태블릿·모바일 배치는 같은 파일의
반응형 스타일로 맞춘다. 제목을 바꾸면 레지스트리(`app/data/viewer-screens.ts`)의
`screenDefs` 제목을 같이 바꿔야 한다(lint가 검사).

새 화면 번호를 추가할 때(예: 48번)는 다음을 한 번에 맞춘다.

1. `app/components/viewer-1208/pc-48.vue` 생성
   (공통 본문은 `app/components/`의 공통 컴포넌트로 뺀다)
2. `app/data/viewer-screens.ts`에 import와 `screenDefs` 항목 추가,
   `SCREEN_COUNT`(현재 47) 갱신
3. `scripts/check.mjs`와 `tests/screens.test.mjs`의 화면 수 상수(47) 갱신
4. `npm run check` 통과 확인 후, 필요하면 시각 회귀 대표 화면
   (`visual-tests/tests/service-screens.spec.ts`)에도 추가

## 디렉토리 구조

```
app/
  pages/            라우트: index(/→/1208), service, 1208, labs, admin(→s=47)
  components/
    viewer-1208/    화면 47개 (pc-01~47.vue, 기기 3종 공용)
    blocking/       Blocking Board 워크벤치
    labs/           /labs 전용 컴포넌트
    ui/             shadcn-vue 기초 컴포넌트 (button·card·dialog·input)
    *.vue           공통 컴포넌트 (가이드·허브·계산기·에이전트 패널 등)
  data/             정본 데이터: viewer-screens(레지스트리), models(모델·단가),
                    hub-content, guide-content, library-assets,
                    blender-bridge, wallet, vibe-panel
  composables/      음성 입력·명령, Flex/Blocking 연동, 투어, 분석 등
  stores/           Pinia 스토어
  plugins/          분석·진행바·투어 플러그인
  locales/          en/ja/zh 번역 (키 집합 동일 유지 — lint 검사)
  assets/css/       디자인 토큰·전역 CSS (tailwind.css가 토큰 정본)
  assets/img/1208/  화면용 이미지
  lib/              공용 유틸 (cn 등)
catalog/            Storybook 컴포넌트 카탈로그 (본체와 분리)
visual-tests/       Playwright 시각 회귀 + Lost Pixel + CDP 기준선
scripts/            check.mjs(lint), typecheck.mjs, axe.mjs
tests/              node --test 단위 테스트
docs/               기기별 화면 정렬표 등
public/             정적 파일 (_redirects, manifest, 다운로드 zip 등)
.github/workflows/  CI (PR마다 lint→typecheck→test→generate→axe→시각 회귀)
```

## CI

PR마다 `.github/workflows/ci.yml`이 돈다:
`npm ci` → lint → typecheck → test → `nuxt generate` → axe(critical 게이트) →
시각 회귀(기준선 전까지 `continue-on-error`, 결과물은 아티팩트로 보관).
배포 단계는 없다.
