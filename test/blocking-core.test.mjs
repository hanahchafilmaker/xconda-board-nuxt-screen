/* Differential verification: ported TS (shared/blocking-core) vs the original
   JS in hanahchafilmaker/xconda-board, commit 9c9c3642589d9363c25e04341f93f523e24c96d2.
   Fixtures are the source repo's own test/blocking-core.js cases, plus a
   minimal Video IR fixture for promptCompiler.compile.
   The originals are loaded from fetched copies under /tmp/bb-src (read-only
   scratch — the repo itself is never touched). The port is loaded as TS via
   Node 24's built-in type stripping.
   Run: node test/blocking-core.test.mjs */
import { createRequire } from 'node:module'
import assert from 'node:assert'

const require = createRequire(import.meta.url)
const ORIG = '/tmp/bb-src'
const PI = require(`${ORIG}/js/core/prop-interactions.js`)
const FC = require(`${ORIG}/js/prompt/furniture-counts.js`)
const SP = require(`${ORIG}/js/video/seedance-parts.js`)
const PK = require(`${ORIG}/js/video/seedance-package.js`)
const SA = require(`${ORIG}/js/core/seat-approach.js`)
const WP = require(`${ORIG}/js/core/walk-pace.js`)
const OM = require(`${ORIG}/js/viewer/ops-motion.js`)
const PC = require(`${ORIG}/js/video/video_ir_prompt_compiler.js`)

const core = await import('../shared/blocking-core/index.ts')

let n = 0
const ok = (c, m) => { assert.ok(c, m); n++ }
const same = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++ }
const clone = (v) => JSON.parse(JSON.stringify(v))

/* --- facing seats --- */
const scene = () => [
  { id: 7, type: 'prop', kind: '테이블', name: '테이블', x: 590, y: 430, w: 48, h: 32, angle: 0 },
  { id: 8, type: 'prop', kind: '의자', name: '의자', x: 590, y: 472, w: 20, h: 20, angle: 0 },
  { id: 10, type: 'prop', kind: '테이블', name: '테이블', x: 780, y: 440, w: 48, h: 32, angle: 0 },
  { id: 11, type: 'prop', kind: '의자', name: '의자', x: 780, y: 482, w: 20, h: 20, angle: 0 },
  { id: 14, type: 'actor', name: '현우', x: 600, y: 505 },
  { id: 15, type: 'actor', name: '지은', x: 780, y: 482, pose: '앉다' }]
const acts = [
  { type: 'action', who: '지은', text: '지은은 의자에 앉아 있다', range: [0, 4] },
  { type: 'action', who: '현우', text: '현우는 테이블 쪽으로 걸어온다.', range: [0, 4] },
  { type: 'action', who: '현우', text: '현우는 의자에 앉는다', range: [4, 8] }]
const runFacing = (lib) => {
  const items = scene()
  const tl = lib.normalizeTimeline(clone(acts), items)
  let id = 100
  const r = lib.resolveFacingSeats(tl, items, { inventSeat: true, newId: () => id++ })
  return { tl, items, r }
}
same(runFacing(core), runFacing(PI), 'facing seats: port == original')
ok(runFacing(core).tl[2].targetId === 100, 'port seats 현우 across 지은')

/* --- furniture counts --- */
const txt = '카페, 오후. 테이블 하나와 의자 두 개.'
same([...core.presetFurnitureCounts(txt)], [...FC.presetFurnitureCounts(txt)], 'furniture counts')
const preset = [['테이블', 0, 0, 0], ['의자', 0, 40, 0], ['의자', 0, -40, 180], ['테이블', 200, 0, 0], ['의자', 200, 40, 0]]
same(core.trimPresetToCounts(preset, core.presetFurnitureCounts(txt)),
  FC.trimPresetToCounts(preset, FC.presetFurnitureCounts(txt)), 'trim preset')

/* --- seedance prompts / warnings --- */
const pr = 'Reference bindings: 현우 → @Image1 (image); 지은 → @Image2 (image)\n\nCafe. 현우 walks in. @Image1 @Image2'
same(core.promptForSource(pr, 'ALL', { people: ['현우', '지은'] }).prompt,
  PK.promptForSource(pr, 'ALL', { people: ['현우', '지은'] }).prompt, 'mannequin prompt')
same(core.editIntentWarnings('the set is rebuilt', 'R1'),
  SP.editIntentWarnings('the set is rebuilt', 'R1'), 'edit-intent warning')
same(core.cutRuleWarnings([{ cutLabel: 'CUT 1', durationSec: 1.5, cameraMoving: false }], []),
  SP.cutRuleWarnings([{ cutLabel: 'CUT 1', durationSec: 1.5, cameraMoving: false }], []), 'cut rules')
ok(typeof core.promptCompiler.compile === 'function', 'compiler exported')
same(core.personImageTags(['현우 → @Image1 (image)', '지은 → @Image2 (image)'], ['현우', '지은']),
  PK.personImageTags(['현우 → @Image1 (image)', '지은 → @Image2 (image)'], ['현우', '지은']), 'person image tags')
same(core.collectReferenceTags('A @Image1 and @Video2, @Audio1 again @Image1'),
  PK.promptForSource && require(`${ORIG}/js/video/seedance-request.js`).collectReferenceTags('A @Image1 and @Video2, @Audio1 again @Image1'),
  'collect reference tags')

/* --- promptCompiler.compile: minimal valid Video IR --- */
const videoIR = () => ({
  scene: { id: 'scene_001', duration: 5 },
  temporal: {
    duration: 5,
    actions: [
      { subject: 'hyunwoo', actionType: 'walk', start: 0, end: 4, actionText: '현우가 테이블 쪽으로 걸어간다', actionTextEn: 'Hyun-woo walks toward the table' },
    ],
    dialogue: [],
  },
  spatial: {
    subjects: [{ id: 'hyunwoo', displayName: '현우', name: '현우', referenceTag: '@Image1', x: 0, y: 0 }],
    relationships: [],
    landmarks: [],
  },
  cinematic: {
    camera: {},
    cutPlan: [{ coverageId: 'cov1', start: 0, end: 5, cameraId: 'cam1' }],
    coverage: [{ coverageId: 'cov1', id: 'cov1', shotType: 'medium', cameraId: 'cam1', subject: { targetId: 'hyunwoo' } }],
  },
})
const compiledPort = core.promptCompiler.compile(videoIR())
const compiledOrig = PC.compile(videoIR())
same(compiledPort, compiledOrig, 'promptCompiler.compile: port == original')
ok(compiledPort.promptKo.includes('현우') && compiledPort.promptEn.includes('Hyun-woo'), 'compiled prompts carry the actor')
ok(compiledPort.version === 'XCONDA_SEADANCE_PROMPT_v1', 'compiled version tag')

/* --- seat approach --- */
const walkBoard = () => {
  const items = [
    { id: 1, type: 'room', x: 640, y: 360, w: 400, h: 320, angle: 0 },
    { id: 4, type: 'prop', kind: '테이블', name: '테이블', x: 700, y: 300, w: 48, h: 32, angle: 0 },
    { id: 5, type: 'prop', kind: '의자', name: '의자', x: 700, y: 342, w: 20, h: 20, angle: 0 },
    { id: 6, type: 'prop', kind: '의자', name: '의자', x: 700, y: 258, w: 20, h: 20, angle: 180 },
    { id: 9, type: 'actor', name: '현우', x: 546, y: 287, angle: 0, pose: '서다' },
    { id: 10, type: 'actor', name: '지은', x: 700, y: 342, angle: -90, pose: '앉다', seatId: 5 }]
  const actionTimeline = PI.normalizeTimeline([
    { type: 'action', who: '지은', text: '지은은 의자에 앉아 있다', range: [0, 4] },
    { type: 'action', who: '현우', text: '현우는 테이블 쪽으로 걸어온다.', range: [0, 4] },
    { type: 'action', who: '현우', text: '현우는 의자에 앉는다', range: [4, 8] }], items)
  let id = 50
  PI.resolveFacingSeats(actionTimeline, items, { inventSeat: false, newId: () => id++ })
  return { items, actionTimeline }
}
const b1 = walkBoard(), b2 = walkBoard()
const n1 = core.planSeatApproaches(b1, { cutLen: 8 }), n2 = SA.planSeatApproaches(b2, { cutLen: 8 })
same(b1.items, b2.items, 'seat approach: port == original')
const hw = b1.items.find((i) => i.name === '현우')
ok(n1 === 1 && hw.seatApproach && hw.seatApproach.seatId === 6 && hw.path.length >= 3, 'walk-in path to the chair across: ' + JSON.stringify(hw.seatApproach))
ok(Math.abs(hw.path.at(-1).x - 700) < 1 && Math.abs(hw.path.at(-1).y - 258) < 1 && Math.abs(hw.path.at(-1).t - 0.5) < 1e-6, 'ends on the seat at 4s')

/* --- walk pace --- */
const paceBoard = () => ({
  beats: [{ start: 0, end: 6 }],
  items: [{ id: 1, type: 'actor', name: '현우', x: 0, y: 0,
    path: [{ x: 160, y: 0, t: 0.125 }, { x: 160, y: 0, t: 0.75 }] }],
})
const pb1 = paceBoard(), pb2 = paceBoard()
same([core.planStretchFastWalks(pb1, { cutLen: 8 }), pb1],
  [WP.planStretchFastWalks(pb2, { cutLen: 8 }), pb2], 'walk pace: port == original')
ok(Math.abs(pb1.items[0].path[0].t * 8 - 4 / 1.2) < 0.01, 'arrival slowed to 1.2 m/s: ' + (pb1.items[0].path[0].t * 8).toFixed(2) + 's')

/* --- foot lock --- */
const runLock = (lib) => {
  const st = { side: null, pos: null, off: { x: 0, z: 0 }, t: null }, log = []
  for (let f = 0; f < 40; f++) {
    const timeSec = f / 30, phase = (f / 30) * 1.6 % 1, walking = f < 30
    const pre = lib.footLockPre(st, { timeSec, blend: { from: 'stand', to: 'stand', u: 0 }, hasFeet: true, walking })
    if (pre.apply && pre.proceed) {
      const slip = 0.004 * f
      lib.footLockPost(st, {
        mode: pre.mode, walking, gaitPhase: phase, blendU: 0,
        footL: { x: slip + st.off.x, y: phase < 0.5 ? 0.02 : 0.1, z: st.off.z },
        footR: { x: 0.3 + slip + st.off.x, y: phase < 0.5 ? 0.1 : 0.02, z: st.off.z },
      })
    }
    log.push([+st.off.x.toFixed(5), +st.off.z.toFixed(5), st.side])
  }
  return log
}
const lockA = runLock(core), lockB = runLock(OM)
same(lockA, lockB, 'foot lock: port == original')
ok(lockA.some((r) => r[0] < -0.001) && lockA.every((r) => Math.hypot(r[0], r[1]) <= core.FOOT_LOCK.maxM + 1e-9), 'foot lock pulls the body back within maxM')
{
  const st = { side: 'R', pos: { x: 0, y: 0, z: 0 }, off: { x: 0.2, z: 0 }, t: 0, dt: 1 / 30 }
  const free = (x, z, extra) => x < 0.5 - (+extra || 0)
  const again = core.footLockPost(st, {
    mode: 'stand', walking: true, gaitPhase: 0.4, blendU: 0, body: { x: 0.1, z: 0 }, free,
    footL: { x: 0.3, y: 0.06, z: 0 }, footR: { x: 0.6, y: 0.02, z: 0 },
  })
  ok(again === true && Math.abs(st.off.x - (0.2 - core.FOOT_LOCK.stepDrainM)) < 1e-9 && st.side === 'L', 'foot lock drains near furniture only on a new plant')
  const st2 = { side: 'R', pos: { x: 0, y: 0, z: 0 }, off: { x: 0.2, z: 0 }, t: 0, dt: 1 / 30 }
  core.footLockPost(st2, {
    mode: 'stand', walking: true, gaitPhase: 0.4, blendU: 0, body: { x: 0.1, z: 0 }, free,
    footL: { x: 0.3, y: 0.02, z: 0 }, footR: { x: 0.6, y: 0.1, z: 0 },
  })
  ok(Math.abs(st2.off.x - 0.2) < 1e-9 && st2.side === 'L', 'foot lock keeps the offset when the new foot already touched down')
  const st3 = { side: 'L', pos: { x: 0.3, y: 0, z: 0 }, off: { x: 0.2, z: 0 }, t: 0, dt: 1 / 30 }
  core.footLockPost(st3, {
    mode: 'stand', walking: true, gaitPhase: 0.4, blendU: 0, body: { x: 0.35, z: 0 }, free,
    footL: { x: 0.3, y: 0.02, z: 0 }, footR: { x: 0.6, y: 0.1, z: 0 },
  })
  ok(Math.abs(st3.off.x - (0.2 - core.FOOT_LOCK.easeMps / 30)) < 1e-9 && st3.side === 'L', 'foot lock eases out of furniture while walking')
}
ok(core.footLockMode({ from: 'stand', to: 'sit' }) === 'sittingDown' && core.footLockMode({ from: 'sit', to: 'sit' }) === 'seated', 'foot lock modes')

/* --- gait math --- */
ok(core.strideRatioAt(1.3) === OM.strideRatioAt(1.3)
  && JSON.stringify(core.naturalGaitAngles(0.3, 1.2)) === JSON.stringify(OM.naturalGaitAngles(0.3, 1.2)), 'gait math same')
same(core.humanoidGaitAngles(0.25, 1.4), OM.humanoidGaitAngles(0.25, 1.4), 'humanoid gait angles')
same(core.idleOffsets(2.5, 7), OM.idleOffsets(2.5, 7), 'idle offsets')
same(core.strideLengthM(1.7), OM.strideLengthM(1.7), 'stride length')
same(core.gaitPhaseAt(3.2, 0.75), OM.gaitPhaseAt(3.2, 0.75), 'gait phase')
same(core.poseBlendAt((t) => (t < 2 ? 'stand' : 'sit'), 2.4), OM.poseBlendAt((t) => (t < 2 ? 'stand' : 'sit'), 2.4), 'pose blend')
same(core.poseNameOf('앉다'), OM.poseNameOf('앉다'), 'pose name')
same(core.GAIT, OM.GAIT, 'GAIT constants')
same(core.FOOT_LOCK, OM.FOOT_LOCK, 'FOOT_LOCK constants')
same(core.CUT_RULES, SP.CUT_RULES, 'CUT_RULES constants')
same(core.PROMPT_SOURCE_ARMS, PK.PROMPT_SOURCE_ARMS, 'PROMPT_SOURCE_ARMS constants')

/* --- misc pure helpers --- */
same(core.propKindOf({ kind: '의자' }), PI.kindOf({ kind: '의자' }), 'propKindOf')
same(core.actionVerbKind({ text: '현우는 의자에 앉는다' }, 'seat'), PI.verbKind({ text: '현우는 의자에 앉는다' }, 'seat'), 'actionVerbKind')
same(core.seatBindingAt(
  { id: 14, type: 'actor', name: '현우' }, 5,
  { actionTimeline: runFacing(core).tl, items: scene() }, 8),
  PI.seatBindingAt(
    { id: 14, type: 'actor', name: '현우' }, 5,
    { actionTimeline: runFacing(PI).tl, items: scene() }, 8), 'seatBindingAt')
same(core.promptTimeSpan('From 7s to 12s and 3–5초'), require(`${ORIG}/js/video/seedance-request.js`).promptTimeSpan('From 7s to 12s and 3–5초'), 'prompt time span')
same(core.rebasePromptTimes('From 7s to 12s walk', 7), PK.rebasePromptTimes('From 7s to 12s walk', 7), 'rebase prompt times')

ok(/^\d+\.\d+\.\d+$/.test(core.VERSION) && core.VERSION === '0.3.1', 'version 0.3.1')

console.log('blocking-core: ' + n + ' checks passed')
