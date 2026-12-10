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

## 계산 로직 — 이식 완료 (`shared/blocking-core/`, 2026-12-06)

`xconda-board` 레포의 `packages/blocking-core` **0.3.1**
(커밋 `9c9c3642589d9363c25e04341f93f523e24c96d2`)을 이 스켈레톤의
`shared/blocking-core/`로 TypeScript로 이식했습니다. 원본 JS의 동작을
그대로 옮긴 순수 계산만 있고, Vue/Pinia import는 없습니다.

이식한 것 (`shared/blocking-core/index.ts`가 타입 있는 공개 표면):

- 좌석·동선: `resolveFacingSeats`, `normalizeTimeline`, `propKindOf`,
  `actionVerbKind`, `seatBindingAt`, `planSeatApproaches`, `planStretchFastWalks`
- 움직임 숫자: `GAIT`, `strideLengthM`, `strideRatioAt`, `gaitPhaseAt`,
  `humanoidGaitAngles`, `naturalGaitAngles`, `idleOffsets`, `poseBlendAt`,
  `poseNameOf`, `FOOT_LOCK`, `footLockMode`, `footLockPre`, `footLockPost`
- 가구: `presetFurnitureCounts`, `trimPresetToCounts`
- Seedance 프롬프트: `promptForSource`, `mannequinPromptLines`,
  `personImageTags`, `PROMPT_SOURCE_ARMS`, `editIntentWarnings`,
  `cutRuleWarnings`, `CUT_RULES`, `promptCompiler`(`compile` 포함)
- 그 외 순수 헬퍼(상위 꾸러미 공개 표면 밖이라 `index.ts` 하단 "Extras"로
  따로 표기): `poseAt`, `openingAt`, `planStandUps`, `standUpEase`,
  `assignSeatSlots`, `slotOffset`, `gaitAmplitudeDeg`, `motionIdOf`,
  `motionLocalSec`, `motionBlendWeight`, `effectiveMotionWeight`,
  `motionSampleAt`, `SEEDANCE_INPUT_LIMITS`, `collectReferenceTags`,
  `parseReferenceTag`, `formatReferenceTag`, `kindOfSlot`, `promptTimeSpan`,
  `rebasePromptTimes`, `splitReferenceHeader`, `selectReferenceHeader`,
  `promptReferenceRows`, `nextPromptVideoTag`, `timingReferencePromptLine`

Vue에서 쓰는 법:

```ts
import { resolveFacingSeats, promptCompiler } from '#shared/blocking-core'
// 또는
const core = useBlockingCore() // app/composables/useBlockingCore.ts
```

검증: `node test/blocking-core.test.mjs` — 원본 JS와 이식본을 같은 입력으로
비교하는 차이 테스트 41건 통과(좌석 마주 앉히기·가구 개수·프롬프트·컷 경고·
동선·걷기 속도·디딘 발 고정·보행 수학·컴파일러 포함). `npm run build`도 통과.

### 일부러 안 가져온 것

- DOM·UI 로직: `js/ui/`(33개), `js/timeline/`, `js/flow/` — 화면·이벤트 결합
- three.js 3D: `js/viewer/`(22개) — `ops-motion.js`는 순수 숫자 부분(보행·
  발 고정·포즈 블렌드)만 가져오고 본 드라이버·IK·GLTF는 제외
- 물리 엔진: `js/physics/`(rapier), `js/mocap/`
- FlexBoard 연동: `js/flex/`(6개), `js/io/`(20개), `js/llm/`, `js/media/`
- 나머지 `js/core/`·`js/prompt/`·`js/motion/`·`js/video/`·`js/report/`·
  `js/vendor/` — AI API·파일 형식·모션 클립·서버 결합. 단, 컴파일러가
  안에서 쓰는 순수 의존성 3개(`shot_intent_resolver`, `motion-vocabulary`,
  `actor-identity`)만 내부 모듈로 함께 이식했습니다.
- `packages/blocking-core`의 조립 함수(`buildCutPackages`, `planParts`,
  `buildRequest` 등)는 API·파일 조립이라 제외 — 경고·태그·시간 헬퍼만
  가져왔습니다.

자세한 파일별 출처는 `shared/blocking-core/README.md`를 참고하세요.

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
