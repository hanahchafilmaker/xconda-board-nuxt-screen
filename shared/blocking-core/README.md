# shared/blocking-core — ported `@xconda/blocking-core` 0.3.1

`hanahchafilmaker/xconda-board`의 `packages/blocking-core` 0.3.1
(커밋 `9c9c3642589d9363c25e04341f93f523e24c96d2`)을 TypeScript로 이식한 것입니다.
원본 JS의 로직은 그대로 옮겼습니다. 바뀐 것은 UMD 래퍼 → ESM import/export,
`require()` → 정적 import, 브라우저 전역(`root.X`) → `globalThis` 뿐입니다.

## 파일별 출처

| 이 파일 | 원본 (`xconda-board`) | 범위 |
| --- | --- | --- |
| `prop-interactions.ts` | `js/core/prop-interactions.js` | 전체 |
| `furniture-counts.ts` | `js/prompt/furniture-counts.js` | 전체 |
| `seat-approach.ts` | `js/core/seat-approach.js` | 전체 (`PIlib()` → 정적 import) |
| `walk-pace.ts` | `js/core/walk-pace.js` | 전체 |
| `ops-motion.ts` | `js/viewer/ops-motion.js` | 순수 숫자 부분만 (보행·idle·포즈 블렌드·모션 레지스트리·발 고정). three.js 부분 제외 |
| `motion-vocabulary.ts` | `js/motion/motion-vocabulary.js` | 전체 (컴파일러 내부 의존성) |
| `shot-intent-resolver.ts` | `js/video/shot_intent_resolver.js` | 전체 (컴파일러 내부 의존성) |
| `actor-identity.ts` | `js/video/actor-identity.js` | 전체 (컴파일러 내부 의존성) |
| `seedance-request.ts` | `js/video/seedance-request.js` | 태그·시간 헬퍼만 (`promptTimeSpan`까지) |
| `seedance-package.ts` | `js/video/seedance-package.js` | 프롬프트·헤더 헬퍼만 (`promptForSource`까지) |
| `seedance-parts.ts` | `js/video/seedance-parts.js` | 경고만 (`CUT_RULES`, `cutRuleWarnings`, `editIntentWarnings`) |
| `prompt-compiler.ts` | `js/video/video_ir_prompt_compiler.js` | 전체 (`promptCompiler` 객체) |
| `types.ts` | `packages/blocking-core/index.d.ts` | 공개 타입 (아래 "타입 표기" 참고) |
| `index.ts` | `packages/blocking-core/src/index.js` | 타입 있는 공개 표면 + Extras |

## 타입 표기

원본 JS는 타입이 없어서, 모듈 내부 함수는 매개변수를 `(x?: any)`로 표기했습니다
(JS가 인자 생략을 허용하므로 전부 optional). 타입 있는 공개 표면은 `index.ts`가
담당합니다 (`packages/blocking-core/index.d.ts`의 시그니처 기준).

상위 `index.d.ts`와 다른 점 3가지 (실제 런타임이 더 넓습니다):

- `FOOT_LOCK`은 11개 필드 전부 표기 (`maxM`, `maxFarM`, `farM`, `decayPerSec`,
  `settleMps`, `recoverPerSec`, `sitKeep`, `nearM`, `stepDrainM`,
  `seatedSettleMps`, `easeMps`) — 상위 정의는 3개만 적혀 있습니다.
- `PROMPT_SOURCE_ARMS` 값에 `ko`/`en`도 있습니다.
- `footLockMode`는 `'standingUp'`도 반환합니다.

## 의도적으로 바꾼 것 (동작 동일)

- `seat-approach.js`의 `actorCollisionRadius` 전역(원래 `actor-physics.js`가
  브라우저에 깔아 줌)은 `(globalThis as any).actorCollisionRadius`로 읽습니다.
  없으면 기본값(`20 * sc`)을 쓰는 동작은 원본과 같습니다.
- `promptForSource`가 읽던 `root.XcondaPills` / `root.XcondaBoxes` /
  `root.__lastVideoKind` / `root.state`도 `globalThis` 경유로 읽습니다.
  Node·브라우저 모두 없으면 마네킹 분기로 갑니다 (원본과 동일).
- `naturalGaitAngles`의 `XcondaGaitStyle` 전역도 `globalThis` 경유입니다.

## 검증

```bash
node test/blocking-core.test.mjs   # 원본 JS와 차이 테스트 41건
npm run build                      # Nuxt 빌드 (index.ts·composable 포함)
```

`test/`의 원본 비교 대상은 `/tmp/bb-src`에 받아 둔 소스 복사본입니다
(레포를 직접 건드리지 않습니다).
