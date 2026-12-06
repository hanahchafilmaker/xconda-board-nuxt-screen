/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* NOTE: only the framework-free numeric part is ported (gait, idle,
   pose blend, motion registry, foot lock). The three.js part
   (prepareFigure/drive/legIK/footPlant/bone drivers) is NOT ported. */
/* 운영(xconda-fullstack) 3D 사람 동작 방식 이식 — 2026-11-29.
   기획 의도 기준은 운영 레포다. 이 파일은 운영 코드의 아래 부분을 그대로 옮긴다.
     · app/components/bb/viewport/pose.client.ts   — 자세표 JOINT_POSES 5종, 계산식 걷기, poseFigureAt
     · shared/blocking-board/evaluate/gait.ts       — GAIT 상수, 보폭, 걷기 위상
     · shared/blocking-board/evaluate/actor.ts      — 자세 전환 창 0.6초(smoothstep)
     · shared/blocking-board/catalog/motions.ts     — 모션 등록부 8종
     · shared/blocking-board/evaluate/motion-clip.ts — 모션 섞기 0.2초, 걷거나 서기가 아니면 모션 0
     · app/components/bb/viewport/actor-glb.client.ts — 관절 드라이버, 팔 내리기 86°, 뼈 이름 리타겟
   사람 GLB(Xbot/Ybot)는 이 모듈만으로 움직인다. 모캡 리그·오르기 자세는 화면에 쓰지 않는다. */
/* 운영(xconda-fullstack) 3D 사람 동작 방식 이식 — 2026-11-29.
 기획 의도 기준은 운영 레포다. 이 파일은 운영 코드의 아래 부분을 그대로 옮긴다.
   · app/components/bb/viewport/pose.client.ts   — 자세표 JOINT_POSES 5종, 계산식 걷기, poseFigureAt
   · shared/blocking-board/evaluate/gait.ts       — GAIT 상수, 보폭, 걷기 위상
   · shared/blocking-board/evaluate/actor.ts      — 자세 전환 창 0.6초(smoothstep)
   · shared/blocking-board/catalog/motions.ts     — 모션 등록부 8종
   · shared/blocking-board/evaluate/motion-clip.ts — 모션 섞기 0.2초, 걷거나 서기가 아니면 모션 0
   · app/components/bb/viewport/actor-glb.client.ts — 관절 드라이버, 팔 내리기 86°, 뼈 이름 리타겟
 사람 GLB(Xbot/Ybot)는 이 모듈만으로 움직인다. 모캡 리그·오르기 자세는 화면에 쓰지 않는다. */

/* ── gait.ts ── */
export const GAIT = Object.freeze({
  bipedStrideFactor: 0.8, walkAmpDeg: 25, runAmpDeg: 40,
  fullAmpSpeedMps: 1.3, runSpeedMps: 2.5, movingMinMps: 0.05
});
export const strideLengthM = (heightM?: any) => GAIT.bipedStrideFactor * Math.max(0.1, +heightM || 1.7);
export const gaitPhaseAt = (travelM?: any, strideM?: any) => (((travelM / strideM) % 1) + 1) % 1;

/* ── pose.client.ts ── 관절 rotation.z 표(도). 양수 = 앞으로 굽힘, spine은 음수가 앞으로 숙임 */
export const JOINT_POSES = Object.freeze({
  stand:  { hip: 0,   knee: 0,    ankle: 0,   spine: 0,   shoulder: 0,  elbow: 0 },
  sit:    { hip: 90,  knee: -90,  ankle: 0,   spine: 0,   shoulder: 30, elbow: 60 },
  kneel:  { hip: 0,   knee: -90,  ankle: -90, spine: 0,   shoulder: 10, elbow: 20 },
  crouch: { hip: 100, knee: -130, ankle: 30,  spine: -20, shoulder: 40, elbow: 40 },
  lie:    { hip: 0,   knee: 0,    ankle: 0,   spine: 0,   shoulder: 0,  elbow: 0 }
});
const rad = (deg?: any) => deg * Math.PI / 180;
const smoothstep = (x?: any) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

/* 테스트 레포의 한국어 자세 이름 → 운영 자세 5종. 모르는 자세는 stand(운영 resolvePoseName과 같다). */
export function poseNameOf(pose?: any) {
  const p = String(pose || '').toLowerCase();
  if (/눕|엎드|lie|lying|prone|supine/.test(p)) return 'lie';
  if (/웅크|crouch|squat/.test(p)) return 'crouch';
  if (/무릎|kneel/.test(p)) return 'kneel';
  if (/앉|걸터|sit|seated/.test(p)) return 'sit';
  return 'stand';
}

export function gaitAmplitudeDeg(speedMps?: any) {
  if (speedMps <= GAIT.movingMinMps) return 0;
  if (speedMps >= GAIT.runSpeedMps) return GAIT.runAmpDeg;
  return GAIT.walkAmpDeg * Math.min(1, speedMps / GAIT.fullAmpSpeedMps);
}

/* 엉덩이는 위상에 맞춰 반대로 흔들리고, 무릎은 다리가 앞으로 나가는 반주기에만 굽는다.
   팔은 반대쪽 다리와 같은 위상으로 흔든다. */
export function humanoidGaitAngles(phase?: any, speedMps?: any) {
  const a = gaitAmplitudeDeg(speedMps);
  const s = Math.sin(2 * Math.PI * phase), c = Math.cos(2 * Math.PI * phase);
  const hipL = a * s, hipR = -hipL;
  return {
    hipL, hipR,
    kneeL: -1.2 * a * Math.max(0, c), kneeR: -1.2 * a * Math.max(0, -c),
    shoulderL: -0.6 * hipL, shoulderR: -0.6 * hipR,
    elbowL: 0.6 * a, elbowR: 0.6 * a
  };
}

/* ── 2026-11-29 자연스러운 움직임 (테스트 레포 개선안 — 운영 반영 전 검증용) ──
   ① 서 있을 때 숨쉬기·체중 이동·팔꿈치 이완  ② 걸음: 속도에 맞춘 보폭, 디딘 발이 미끄러지지 않는
   엉덩이 궤적(디딤 반주기 동안 발이 등속으로 뒤로), 발바닥 평평, 상체 역회전, 앞으로 기울기.
   값은 전부 장면 시각의 함수라 스크럽해도 같다. */
export const NATURAL = Object.freeze({
  legH: 0.49,                 // 다리 길이 ≈ 0.49·키 (운영 bob 계수와 같은 값)
  strideAtWalk: 0.8,          // 1.3m/s에서 한 사이클 보폭 = 0.8·키 (운영 bipedStrideFactor)
  strideMin: 0.3, strideMax: 1.25,
  kneeSwing: 1.35,            // 흔드는 다리 무릎 = 1.35 × 엉덩이 최대각
  chestTwistDeg: 7, leanDeg: 4,
  breathSec: 4.2, breathSpineDeg: 1.1, breathShoulderDeg: 1.2,
  shiftSec: 7.3, shiftKneeDeg: 7, shiftHipDeg: 3,
  lookSec: 9.1, lookDeg: 4,
  relaxElbowDeg: 12
});
/* 2026-12-04 (BB-RUN1) 뛰기 — 초속 1.9m부터 섞기 시작해 2.8m에서 완전히 뛴다 */
const RUN = Object.freeze({ fromMps: 1.9, fullMps: 2.8, kneeSwing: 2.6, elbowDeg: 85, leanDeg: 10, flightDuty: 0.15 });
const runAmount = (v?: any) => smoothstep(((+v || 0) - RUN.fromMps) / (RUN.fullMps - RUN.fromMps));
/* 다리 하나의 디딤 비율(걷기 0.5 → 뛰기 0.35) */
const stanceFrac = (v?: any) => 0.5 - RUN.flightDuty * runAmount(v);
/* 속도(m/s) → 한 사이클 보폭 / 키. 사람은 느리게 걸을 때 보폭을 줄인다(√ 비례) */
export function strideRatioAt(speedMps?: any) {
  const v = Math.max(0, +speedMps || 0);
  return Math.max(NATURAL.strideMin, Math.min(NATURAL.strideMax, NATURAL.strideAtWalk * Math.sqrt(v / GAIT.fullAmpSpeedMps)));
}
/* 다리 하나의 위상 s(0~1): 앞 반(0~0.5)은 흔들기(발이 뒤→앞, 부드럽게),
   뒤 반(0.5~1)은 디딤(발 앞→뒤 등속 — 몸이 같은 속도로 지나가므로 발이 땅에 붙어 있다). */
/* 흔들기 궤적: 발 위치 p(-1 뒤 → +1 앞)를 3차 에르미트로 — 떼는 순간과 닿는 순간의 발 속도를
   디딤 때와 같게(몸 기준 뒤로 = 땅 기준 0) 맞춰, 발이 땅에 닿으며 미끄러지지(스케이트) 않는다. */
function swingP(x?: any) { return -8 * x * x * x + 12 * x * x - 2 * x - 1; }
function legAngles(s?: any, kMax?: any, thetaMax?: any, tilt?: any, run?: any) {
  /* 2026-12-04 (BB-RUN1) 뛰기: 디딤 구간을 0.5에서 0.35까지 줄여 두 발이 다 뜨는 구간을 만든다. 디딤 동안 발이 몸 기준으로
     움직이는 거리도 같은 비율(A)로 줄여, 디딘 발은 여전히 몸과 같은 빠르기로 뒤로 간다(땅에 붙음). run 0이면 예전 걷기와 같다 */
  const r = +run || 0, fs = 0.5 - RUN.flightDuty * r, A = 2 * fs, m = -2 * A * (1 - fs) / fs;
  let p, swing = 0;
  const sw = s < 1 - fs;
  if (sw) {
    const x = s / (1 - fs), x2 = x * x, x3 = x2 * x;
    p = (2 * x3 - 3 * x2 + 1) * -A + (x3 - 2 * x2 + x) * m + (-2 * x3 + 3 * x2) * A + (x3 - x2) * m;
    /* 뛰기는 무릎을 흔들기 앞쪽에 크게 접었다가 디디기 전(흔들기 마지막 15%)엔 펴 둔다 — 디디는 순간 무릎이 펴지며
       발이 앞으로 차여 미끄러지지 않게 */
    const x1 = Math.min(1, x / 0.93), bell = 0.5 - 0.5 * Math.cos(2 * Math.PI * x1);
    swing = Math.sin(Math.PI * x) * (1 - r) + bell * r;
  } else p = A - 2 * A * (s - (1 - fs)) / fs;
  /* 쉴 때 다리가 수직에서 tilt만큼 기울어 있으면(Xbot 약 −1.7°) 그만큼 빼서 발이 몸 아래를 대칭으로 지나게 */
  const hip = Math.asin(Math.max(-0.97, Math.min(0.97, p * kMax))) * 180 / Math.PI - tilt;
  const knee = -(NATURAL.kneeSwing + (RUN.kneeSwing - NATURAL.kneeSwing) * r) * thetaMax * swing;
  return { hip, knee, ankle: -(hip + tilt + knee) * (sw ? 0.6 : 1) + (sw ? 6 * swing : 0), stance: !sw,
    edgeAbs: Math.asin(Math.max(-0.97, Math.min(0.97, A * kMax))) * 180 / Math.PI };
}
/* legs = { ratio: 다리 길이/키, tiltL, tiltR(도) } — prepareFigure가 몸에서 잰다 */
export function naturalGaitAngles(phase?: any, speedMps?: any, legs?: any, runMps?: any, style?: any, strideMul?: any) {
  if (!(speedMps > GAIT.movingMinMps)) return null;
  const ratio = legs && legs.ratio > 0.3 ? legs.ratio : NATURAL.legH;
  /* 2026-12-05 (BB-GAIT1) 걸음 결의 보폭 배율 — 위상표(actorGaitTrack)도 같은 배율이라 발이 맞는다 */
  /* strideMul(위상표 칸 배율: 걸음 결 × 끝 맞춤)이 오면 그것을, 없으면 걸음 결 배율만 */
  const mul = strideMul > 0 ? strideMul : (style && style.stride > 0 ? style.stride : 1);
  const k = Math.min(0.85, strideRatioAt(speedMps) * mul / (4 * ratio));
  const theta = Math.asin(k) * 180 / Math.PI;
  const tL = legs ? legs.tiltL || 0 : 0, tR = legs ? legs.tiltR || 0 : 0;
  const run = runAmount(runMps != null ? runMps : speedMps);
  const L = legAngles(((phase + 0.25) % 1 + 1) % 1, k, theta, tL, run), R = legAngles(((phase + 0.75) % 1 + 1) % 1, k, theta, tR, run);
  const fast = Math.min(1, speedMps / GAIT.fullAmpSpeedMps);
  /* 두 발이 다 뜬 구간: 골반을 디딜 때 높이에서 가운데쯤 더 올렸다가(포물선) 다음 디딤 높이로 */
  let flightAbs = L.edgeAbs;
  if (!L.stance && !R.stance) {
    const fsN = 0.5 - RUN.flightDuty * run, sL = ((phase + 0.25) % 1 + 1) % 1, u = Math.min(1, (sL % 0.5) / Math.max(1e-3, 0.5 - fsN));
    flightAbs = L.edgeAbs * (1 - 0.8 * Math.sin(Math.PI * u));
  }
  const out = {
    hipL: L.hip, hipR: R.hip, kneeL: L.knee, kneeR: R.knee, ankleL: L.ankle, ankleR: R.ankle,
    shoulderL: -0.7 * (L.hip + tL), shoulderR: -0.7 * (R.hip + tR),
    elbowL: 0.5 * theta + (RUN.elbowDeg - 0.5 * theta) * run, elbowR: 0.5 * theta + (RUN.elbowDeg - 0.5 * theta) * run,
    chestYaw: NATURAL.chestTwistDeg * (((L.hip + tL) - (R.hip + tR)) / 2) / Math.max(1, theta),
    lean: -(NATURAL.leanDeg + (RUN.leanDeg - NATURAL.leanDeg) * run) * fast, run,
    /* 디딘 다리의 수직 대비 실제 각(쉴 때 기울기 포함) — 골반 높이 계산용 */
    /* 두 발이 다 뜬 구간(뛰기)은 골반을 디딜 때·뗄 때 높이로 유지 — 끊김 없이 다음 디딤으로 이어진다 */
    stanceAbs: L.stance ? L.hip + tL : R.stance ? R.hip + tR : flightAbs, stanceTilt: L.stance ? tL : R.stance ? tR : 0,
    thetaMax: theta, legRatio: ratio
  };
  const GS = style && (globalThis as any).XcondaGaitStyle !== undefined ? (globalThis as any).XcondaGaitStyle : null;
  return GS ? GS.shape(out, style, { L: L.stance, R: R.stance }) : out;
}
/* 서 있을 때의 미세 움직임. seed로 사람마다 위상이 달라 둘이 같이 숨 쉬지 않는다 */
export function idleOffsets(timeSec?: any, seed?: any) {
  const t = +timeSec || 0, sd = ((+seed || 0) * 0.6180339887) % 1;
  const breath = Math.sin(2 * Math.PI * (t / (NATURAL.breathSec * (0.92 + 0.16 * sd)) + sd));
  const shift = Math.sin(2 * Math.PI * (t / NATURAL.shiftSec + sd * 0.7));
  const look = Math.sin(2 * Math.PI * (t / NATURAL.lookSec + sd * 0.3)) * 0.7 + Math.sin(2 * Math.PI * (t / 3.7 + sd)) * 0.3;
  const relaxR = Math.max(0, shift), relaxL = Math.max(0, -shift);   // 짝다리: 힘 뺀 다리의 무릎을 살짝 굽힌다
  return {
    spine: NATURAL.breathSpineDeg * breath,
    shoulder: NATURAL.breathShoulderDeg * breath,
    hipL: NATURAL.shiftHipDeg * relaxL, hipR: NATURAL.shiftHipDeg * relaxR,
    kneeL: -NATURAL.shiftKneeDeg * relaxL, kneeR: -NATURAL.shiftKneeDeg * relaxR,
    ankleL: NATURAL.shiftKneeDeg * relaxL - NATURAL.shiftHipDeg * relaxL,
    ankleR: NATURAL.shiftKneeDeg * relaxR - NATURAL.shiftHipDeg * relaxR,
    headYaw: NATURAL.lookDeg * look, chestYaw: 0.8 * shift,
    elbow: NATURAL.relaxElbowDeg
  };
}

/* ── evaluate/actor.ts resolvePoseBlend ── 자세 키 τ 앞 [τ − 0.6, τ]에서 smoothstep 전환.
   테스트 레포에는 운영 같은 자세 키 배열이 없어서, poseAt(초)를 1/30초 간격으로 앞쪽 0.6초만
   훑어 다음 바뀜 시각 τ를 찾는다. 같은 시각이면 항상 같은 값이라 스크럽해도 결과가 같다. */
export const POSE_BLEND_SEC = 0.6;
const POSE_SCAN_STEP = 1 / 30;
export function poseBlendAt(poseAt?: any, tSec?: any) {
  const cur = poseNameOf(poseAt(tSec));
  for (let dt = POSE_SCAN_STEP; dt <= POSE_BLEND_SEC + 1e-9; dt += POSE_SCAN_STEP) {
    const next = poseNameOf(poseAt(tSec + dt));
    if (next !== cur) {
      /* τ ≈ tSec + dt, 창 시작 w0 = τ − 0.6 → u = (t − w0) / 0.6 */
      return { from: cur, to: next, u: smoothstep((POSE_BLEND_SEC - dt) / POSE_BLEND_SEC) };
    }
  }
  return { from: cur, to: cur, u: 1 };
}

/* ── catalog/motions.ts ── 등록부 8종. durationSec = 30fps 프레임 수 / 30 */
export const MOTION_IDS = ['idle', 'talk', 'nod', 'bow', 'wave', 'point', 'pick-up', 'open-door'];
export const MOTION_REGISTRY: Record<string, { loop: boolean; durationSec: number }> = Object.freeze({
  idle:        { loop: true,  durationSec: 251 / 30 },
  talk:        { loop: true,  durationSec: 114 / 30 },
  nod:         { loop: false, durationSec: 79 / 30 },
  bow:         { loop: false, durationSec: 83 / 30 },
  wave:        { loop: true,  durationSec: 40 / 30 },
  point:       { loop: false, durationSec: 84 / 30 },
  'pick-up':   { loop: false, durationSec: 206 / 30 },
  'open-door': { loop: false, durationSec: 330 / 30 }
});
/* 운영은 actionType(nod·bow·wave·pick-up·open-door)으로 기본 모션을 고른다.
   테스트 레포 행동은 한국어 모션 이름·상호작용이라 같은 뜻의 낱말로 짝짓는다.
   idle·talk·point는 운영도 기본값이 아니므로(작가가 직접 지정) 여기서도 motionId 지정일 때만 쓴다. */
export function motionIdOf(action?: any, interaction?: any) {
  if (action && MOTION_IDS.includes(action.motionId)) return action.motionId;
  if (action && action.motionId === 'none') return null;
  if (/^open_door$/.test(String(interaction || ''))) return 'open-door';
  const m = action && action.motion || {};
  const words = [m.id, m.ko, m.en, m.cat, action && action.actionType].filter(Boolean).join(' ').toLowerCase();
  if (/끄덕|nod|agree/.test(words)) return 'nod';
  if (/인사|절하|bow/.test(words)) return 'bow';
  if (/손.?흔|흔들|wave/.test(words)) return 'wave';
  if (/줍|집어|들어\s*올|pick/.test(words)) return 'pick-up';
  if (/문.*열|open.?door/.test(words)) return 'open-door';
  return null;
}

/* ── evaluate/motion-clip.ts ── */
export const MOTION_BLEND_SEC = 0.2;
export function motionLocalSec(spec?: any, elapsedSec?: any) {
  return spec.loop ? elapsedSec % spec.durationSec : Math.min(elapsedSec, spec.durationSec);
}
export function motionBlendWeight(startSec?: any, endSec?: any, tSec?: any) {
  const len = endSec - startSec;
  if (!(len > 0)) return 0;
  const b = Math.min(MOTION_BLEND_SEC, len / 2);
  return Math.max(0, Math.min(1, Math.min((tSec - startSec) / b, (endSec - tSec) / b)));
}
/* 걷는 중이거나 자세가 서기가 아니면 모션 0 */
export function effectiveMotionWeight(weight?: any, ctx?: any) {
  if (ctx.speedMps > GAIT.movingMinMps) return 0;
  if (ctx.poseFrom !== 'stand' || ctx.poseTo !== 'stand') return 0;
  return weight;
}
export function motionSampleAt(action?: any, interaction?: any, tSec?: any) {
  const motionId = motionIdOf(action, interaction);
  if (!motionId) return null;
  const start = Number.isFinite(+action?.g0) ? +action.g0 : tSec;
  const end = Number.isFinite(+action?.g1) ? +action.g1 : start + MOTION_REGISTRY[motionId].durationSec;
  if (tSec < start || tSec >= end) return null;
  return {
    motionId,
    localSec: motionLocalSec(MOTION_REGISTRY[motionId], Math.max(0, tSec - start)),
    weight: motionBlendWeight(start, end, tSec)
  };
}
/* 2026-11-30 디딘 발 고정(foot lock) — 몸이 도는 동안 디딘 발을 축으로 돈다.
   디딘 발의 세계 위치를 디딤 시작 때 기억하고, 프레임마다 몸(model)을 그 차이만큼 옮겨 발을 그 자리에 둔다.
   옮긴 양(offset)은 동선에서 너무 멀어지지 않게 최대 FOOT_LOCK.maxM, 매초 decay 비율로 동선 쪽으로 돌아온다.
   시간이 거꾸로 가거나 0.1초 넘게 건너뛰면(타임라인 이동) 초기화한다 — 재생·내보내기는 순서대로 흐른다. */
export const FOOT_LOCK = { maxM: 0.25, maxFarM: 0.35, farM: 0.3, decayPerSec: 1.2, settleMps: 0.035, recoverPerSec: 6, sitKeep: 1, nearM: 0.25, stepDrainM: 0.08, seatedSettleMps: 0.2, easeMps: 0.6 };
/* 2026-11-30 발 고정의 숫자 계산만 떼어 냈다(three.js 없이 돈다) — 공용 꾸러미(@xconda/blocking-core)로 운영(Vue)도 쓴다.
   st = { side:'L'|'R'|null, pos:{x,y,z}|null, off:{x,z}, t:초|null } — 프레임마다 같은 객체를 넘긴다.
   ① footLockPre: 시간 간격 확인·자세 전환별로 옮긴 양(off)을 줄인다. 반환 { mode, apply, proceed }
      apply=false 면 몸 위치를 건드리지 않고 끝, proceed=false 면 off 를 몸에 적용만 하고 끝.
   ② (앱이 off 만큼 몸을 옮긴 뒤 두 발의 월드 위치를 잰다)
   ③ footLockPost: 디딘 발이 미끄러진 만큼 off 를 더하고 상한·가구 확인. 반환 true 면 off 를 다시 몸에 적용.
   모드: from/to 자세로 정한다 — stand(서기·걷기) · sittingDown(서기→앉기) · seated · other */
export function footLockMode(blend?: any) {
  const from = blend && blend.from, to = blend && blend.to;
  if (from === 'stand' && to === 'stand') return 'stand';
  if (from === 'stand' && to === 'sit') return 'sittingDown';
  if (from === 'sit' && to === 'sit') return 'seated';
  if (from === 'sit' && to === 'stand') return 'standingUp';   // 2026-12-01 (BB-MOV7) 일어서기 — 앉기처럼 디딘 발 유지
  return 'other';
}
export function footLockPre(st?: any, f?: any) {
  const now = +f.timeSec;
  const dt = st.t == null ? -1 : now - st.t;
  st.t = now; st.dt = dt;
  const okDt = dt > 0 && dt <= 0.1;
  if (!st.off) st.off = { x: 0, z: 0 };
  if (!okDt || f.enabled === false) { st.off.x = 0; st.off.z = 0; st.side = null; st.pos = null; if (!okDt) return { dt, mode: null, apply: false, proceed: false }; }
  const mode = f.release ? 'release' : footLockMode(f.blend);   // 다리 IK가 두 발을 붙이는 동안 — 몸은 동선 자리로
  const settle = (mps?: any) => {
    const m0 = Math.hypot(st.off.x, st.off.z), step = Math.min(m0, (mps || FOOT_LOCK.settleMps) * dt);
    if (m0 > 1e-6 && step > 0) {
      const kx = -st.off.x / m0 * step, kz = -st.off.z / m0 * step;
      st.off.x += kx; st.off.z += kz;
      if (st.pos) { st.pos.x += kx; st.pos.z += kz; }
    }
  };
  /* 2026-12-02 (BB-SEAT6) 다 앉은 뒤에는 발 고정으로 밀려난 몸을 좌석 자리로 초속 0.2m로 되돌린다 — 예전엔 초속 3.5cm라
     좌석 앞에서 뒤돌며 밀려난 25cm가 앉은 뒤에도 남아 정한 자리에서 비켜 앉았다(bench 벤치 끝, behind 16cm) */
  if (mode === 'seated') { settle(FOOT_LOCK.seatedSettleMps); st.side = null; st.pos = null; return { dt, mode, apply: true, proceed: false }; }
  if ((mode !== 'stand' && mode !== 'sittingDown' && mode !== 'standingUp') || !f.hasFeet || f.enabled === false) {
    /* 일어서기·눕기 등 다른 전환 중엔 동선 자리로 돌려보낸다 */
    const k = Math.exp(-dt * 4); st.off.x *= k; st.off.z *= k; st.side = null; st.pos = null;
    return { dt, mode, apply: true, proceed: false };
  }
  /* 걷는 중엔 동선 쪽으로 천천히 돌아온다. 서 있을 땐(제자리 돌기·조금씩 옮기기 포함) 줄이지 않는다 */
  /* 앉기 직전 잔걸음 구간(recover)엔 동선 자리로 빨리 돌아온다 — 발을 디디는 중이라 미끄러짐으로 보이지 않는다 */
  if (f.walking) { const k = Math.exp(-dt * (f.recover ? FOOT_LOCK.recoverPerSec : FOOT_LOCK.decayPerSec)); st.off.x *= k; st.off.z *= k; }
  else if (mode !== 'sittingDown' && mode !== 'standingUp') settle();   // 멈춰 선 뒤엔 아주 천천히(초당 settleMps 이하) 감독이 찍은 자리로
  return { dt, mode, apply: true, proceed: true };
}
export function footLockPost(st?: any, f?: any) {
  const sittingDown = f.mode === 'sittingDown' || f.mode === 'standingUp';   // 일어서기도 디딘 발을 끝까지 유지
  const wL = f.footL, wR = f.footR;
  let side;
  if (f.walking && !sittingDown) {
    /* 2026-12-04 (BB-RUN1) 뛰기: 그 다리의 디딤 구간에서만 디딘 발 — 두 발이 다 뜬 구간엔 붙잡지 않는다 */
    const fs = stanceFrac(f.speedMps), sL = (((f.gaitPhase + 0.25) % 1) + 1) % 1, sR = (((f.gaitPhase + 0.75) % 1) + 1) % 1;
    if (fs < 0.499) {
      side = sL >= 1 - fs ? 'L' : sR >= 1 - fs ? 'R' : null;
      /* 디딤 박자는 끝났어도 디딘 발이 아직 땅(디딘 높이 1cm 안)에 있으면 계속 붙잡는다 — 빨라지며(걷기 → 뛰기) 디딤 비율이
         줄어드는 순간 발이 아직 땅에 있는데 놓아 버려 4~11cm 쓸렸다(turn 출발) */
      if (!side && st.side && st.pos) { const fp = st.side === 'L' ? wL : wR; if (fp.y < st.pos.y + 0.01) side = st.side; }
      if (!side) { st.side = null; st.pos = null; return false; }
    } else side = sL >= 0.5 ? 'L' : 'R';
  }
  else side = st.side || (wL.y <= wR.y ? 'L' : 'R');   // 걸음이 없거나 앉는 동안은 마지막 디딘 발을 축으로
  const foot = side === 'L' ? wL : wR;
  if (side !== st.side || !st.pos) {
    st.side = side; st.pos = { x: foot.x, y: foot.y, z: foot.z };
    /* 2026-11-30 (BB-MOV5) 가구에 가까워지면(옮긴 자리가 가구 25cm 안) 발을 새로 디디는 순간에만 옮김을 조금씩(한 걸음 8cm 이하) 푼다 —
       닿은 뒤에 디딘 채로 한 번에 반씩 줄이면 몸이 한 프레임에 확 돌아가 디딘 발이 튀었다(sit 최대 110cm/s @2.4초) */
    /* 2026-12-03 (BB-DESK1) 새로 디딘 발이 이미 바닥에 닿아 있으면(앞서 디딘 발보다 낮으면) 풀지 않는다 — 걸음 박자보다 먼저
       닿은 발이 몸과 함께 끌렸다(desk 오른발 11.7cm, 352cm/s @4.1초). 다음 걸음에 푼다 */
    const other = side === 'L' ? wR : wL, landing = foot.y > other.y - 0.01;
    if (landing && typeof f.free === 'function' && !sittingDown && f.body && f.free(f.body.x, f.body.z)
      && !f.free(f.body.x + st.off.x, f.body.z + st.off.z, FOOT_LOCK.nearM)) {
      const m1 = Math.hypot(st.off.x, st.off.z), step = Math.min(m1, FOOT_LOCK.stepDrainM);
      if (m1 > 1e-6 && step > 0) {
        const kx = -st.off.x / m1 * step, kz = -st.off.z / m1 * step;
        st.off.x += kx; st.off.z += kz; st.pos.x += kx; st.pos.z += kz;
        return true;
      }
    }
    return false;
  }
  st.off.x += st.pos.x - foot.x; st.off.z += st.pos.z - foot.z;
  /* 앉는 동안엔 허용 폭을 (1 − u)만큼 줄여 다 앉았을 땐 좌석 자리에 정확히 앉게 한다(남은 차이는 발이 조금 밀리는 것으로) */
  /* 2026-12-01 가구에서 0.3m 넘게 떨어져 걸을 때는 상한 0.35m — 멈추며 줄어드는 걸음이 몸보다 앞서 0.25m에 닿으면
     디딘 발이 끌려 왔다(standup 도착 15.7cm). 가구 가까이(일어서는 중 빼 둔 가구 포함)는 예전 0.25m */
  const far = !sittingDown && typeof f.free === 'function' && f.body
    && f.free(f.body.x + st.off.x, f.body.z + st.off.z, FOOT_LOCK.farM, true);
  const maxCap = far ? FOOT_LOCK.maxFarM : FOOT_LOCK.maxM;
  const cap = sittingDown ? FOOT_LOCK.maxM * (FOOT_LOCK.sitKeep + (1 - FOOT_LOCK.sitKeep) * Math.max(0, 1 - (+f.blendU || 0))) : maxCap;
  const m = Math.hypot(st.off.x, st.off.z);
  if (m > cap) { const k = cap / Math.max(m, 1e-9); st.off.x *= k; st.off.z *= k; }
  /* 2026-11-30 옮긴 몸이 가구(의자 등받이 등) 안으로 들어가면 옮김을 줄인다 */
  if (typeof f.free === 'function' && !sittingDown && f.body && f.free(f.body.x, f.body.z)) {
    let k = 0, tx = st.off.x, tz = st.off.z;
    while (k < 5 && !f.free(f.body.x + tx, f.body.z + tz)) { tx *= 0.5; tz *= 0.5; k++; }
    if (k === 5) { tx = 0; tz = 0; }
    /* 2026-12-03 (BB-DESK1) 한 프레임에 반씩 줄이면 몸이 7~12cm 튀었다 — 걷는 동안엔 초속 easeMps로만 줄이고
       디딘 발은 다리 IK(BB-STANCE1)가 붙잡는다(몸이 잠깐 가구에 몇 cm 걸칠 수 있다) */
    if (k && f.walking && st.pos) {
      const dx = tx - st.off.x, dz = tz - st.off.z, dm = Math.hypot(dx, dz), lim = FOOT_LOCK.easeMps * (st.dt > 0 ? st.dt : 1 / 30);
      const r = dm > lim ? lim / dm : 1;
      st.off.x += dx * r; st.off.z += dz * r; st.pos.x += dx * r; st.pos.z += dz * r;
    } else {
      st.off.x = tx; st.off.z = tz;
      if (k && st.pos) { st.side = null; st.pos = null; }   // 고정점을 새로 잡는다
    }
  }
  return true;
}
