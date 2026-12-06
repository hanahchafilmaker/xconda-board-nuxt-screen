/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* ============================================================
   js/motion/motion-vocabulary.js — Blocking Board Motion Core 9 (정식 어휘)
   ------------------------------------------------------------
   Motion 8개는 "행동의 의미(의도)"만 담는다.
   기존 Motion 20종에서 세부 방향·속도·부위별 차이를 파라미터(target, direction,
   speed, duration)로 흡수하여 8종 핵심 체계로 압축하였다.

     IDLE     : 대기 / 자세 유지 (기존 IDLE + HOLD 통합)
     MOVE     : 일반 이동 (기존 WALK + RUN 통합, 속도 파라미터로 구분)
     NAVIGATE : 목표 지향 이동 (기존 APPROACH + MOVE_AWAY + ENTER + EXIT + FOLLOW 통합)
     STOP     : 이동 정지 (이동 감속 종료, rootMotion: false)
     ORIENT   : 시선 및 방향 전환 (기존 LOOK + TURN 통합)
     POSTURE  : 기본 자세 전환 (기존 SIT + STAND 통합)
     INTERACT : 대상 조작 및 상호작용 (기존 REACH + TAKE + PUT 통합)
     REACT    : 반응 (기존 REACT 분리, 짧은 1회 동작, 속도 입력 허용)
     GESTURE  : 손짓·말·상체 표현 (기존 SPEAK + GESTURE 통합, 속도 고정)

     Motion → Parameter → Animation/Interpolation → Three.js
            → Camera-relative Analysis → Prompt Compiler → Seedance 2.5

   이 파일이 소유하는 것:
     · MOTIONS      8종 정식 집합 (id · 분류 · 파라미터 계약 · 기본 클립 · 마스크)
     · DIRECTIONS   방향 어휘 (월드 상대 + 카메라 상대)
     · SPEEDS       속도 밴드 (m/s 실측 기준 — 모션 칩과 같은 값)
     · resolve()    기존 20종 모션·actionType·의도 id·자연어 → 정식 Motion 8종 중 1종

   호환 원칙: **8종이 정식(canonical) 집합이고, 기존 20종 및 레거시 actionType
   값은 aliases를 통해 투명하게 매핑된다.** 기존 데이터·대본 파서는 전혀 깨지지 않는다.

   의존성 없음. 브라우저는 window.MotionVocabulary, Node 는 require.
   ============================================================ */

/* ------------------------------------------------------------
   골격 그룹 — data/motion_index.json 의 16관절 이름 체계를 따른다.
   animation.mask 가 "이 모션이 실제로 건드리는 관절"을 고른다.
   ------------------------------------------------------------ */
export const JOINT_GROUPS: any = Object.freeze({
  root: Object.freeze(['Pelvis']),
  spine: Object.freeze(['SpineLower', 'SpineMid', 'SpineUpper']),
  head: Object.freeze(['Neck']),
  arms: Object.freeze(['Shoulders', 'LeftUpperArm', 'LeftLowerArm', 'RightUpperArm', 'RightLowerArm']),
  legs: Object.freeze(['LeftUpperLeg', 'LeftLowerLeg', 'LeftFoot', 'RightUpperLeg', 'RightLowerLeg', 'RightFoot'])
});
export const GROUP_NAMES = Object.freeze(Object.keys(JOINT_GROUPS));
export const FULL_BODY = Object.freeze(['root', 'spine', 'head', 'arms', 'legs']);

/* 속도 밴드 — script-blocking / motion-chips 와 같은 실측 m/s 기준. */
export const SPEEDS: any = Object.freeze([
  Object.freeze({ id: 'still', ko: '정지', en: 'still', mps: 0.05, band: Object.freeze([0, 0.15]) }),
  Object.freeze({ id: 'slow', ko: '천천히', en: 'slow', mps: 0.7, band: Object.freeze([0.15, 1.05]) }),
  Object.freeze({ id: 'walk', ko: '걷기', en: 'walking', mps: 1.5, band: Object.freeze([1.05, 2.4]) }),
  Object.freeze({ id: 'run', ko: '뛰기', en: 'running', mps: 3.6, band: Object.freeze([2.4, Infinity]) })
]);

/* 방향 어휘 — 월드 상대(배우 자신 기준)와 카메라 상대를 한 표에 둔다.
   카메라 상대 값은 Camera-relative Analysis 단계가 채운다. */
export const DIRECTIONS: any = Object.freeze([
  Object.freeze({ id: 'forward', ko: '앞으로', en: 'forward', space: 'actor' }),
  Object.freeze({ id: 'back', ko: '뒤로', en: 'backward', space: 'actor' }),
  Object.freeze({ id: 'left', ko: '왼쪽으로', en: 'to the left', space: 'actor' }),
  Object.freeze({ id: 'right', ko: '오른쪽으로', en: 'to the right', space: 'actor' }),
  Object.freeze({ id: 'up', ko: '위로', en: 'upward', space: 'actor' }),
  Object.freeze({ id: 'down', ko: '아래로', en: 'downward', space: 'actor' }),
  Object.freeze({ id: 'frame_left', ko: '화면 왼쪽으로', en: 'to frame left', space: 'camera' }),
  Object.freeze({ id: 'frame_right', ko: '화면 오른쪽으로', en: 'to frame right', space: 'camera' }),
  Object.freeze({ id: 'toward_camera', ko: '카메라 쪽으로', en: 'toward camera', space: 'camera' }),
  Object.freeze({ id: 'away_from_camera', ko: '카메라에서 멀어지며', en: 'away from camera', space: 'camera' })
]);

/* ------------------------------------------------------------
   Motion Core 8 — 정식 집합.

     id         대문자 정식 이름 (저장·교환 값)
     cls        state | locomotion | orientation | posture | manipulation | expression
     rootMotion 골반이 실제로 공간을 이동하는가 (경로·동선 계산의 근거)
     params     이 모션에서 의미를 갖는 파라미터. required 는 없으면 검증 실패.
     speed      기본 속도 밴드
     mask       실행 계층이 건드리는 골격 그룹 (animation.mask 기본값)
     interp     기본 보간 — 회전은 전부 쿼터니언 slerp, 진입/이탈 이징만 다르다
     clips      대표 모캡 클립 (data/motion_index.json · MOCAP_FULL 에 실재하는 id)
     aliases    기존 20종 모션 id · 기존 actionType · 의도 id · 다른 표기
     match      자연어 키워드 (한/영) — actionType 이 없을 때만 쓴다
     keyPri     자연어 매칭 우선순위. 큰 값을 먼저 본다.
   ------------------------------------------------------------ */
export const MOTIONS: any[] = [
  {
    id: 'IDLE', ko: '대기 / 유지', en: 'idle / hold', cls: 'state', rootMotion: false, keyPri: 0,
    params: { target: 'ignored', direction: 'ignored', speed: 'fixed:still', duration: 'optional' },
    speed: 'still', mask: FULL_BODY, interp: 'slerp', loop: true,
    clips: ['140_07', '140_06', '111_28', '77_02'],
    aliases: ['idle', 'hold', 'hold_pose', 'stand_by', 'standby', 'neutral', 'default', 'none',
      'sustain', 'maintain', 'keep', 'wait', 'waits', 'hesitate', 'lean', 'still', 'motionless'],
    match: /\b(?:idles?|idling|stands? by|neutral pose)\b|\bholds? (?:the )?(?:pose|position|still)\b|\bwaits?\b|\bhesitates?\b|\bremains? (?:still|motionless)\b|\bleans?\b|대기(?:한다|하고|하며)?|가만히 (?:있|서)|평상시|자세를? 유지|기다린(?:다)?|망설(?:인|이)|그대로 (?:있|둔)|기대(?:어|선)/i
  },
  {
    id: 'MOVE', ko: '이동', en: 'move', cls: 'locomotion', rootMotion: true, keyPri: 1,
    params: { target: 'optional', direction: 'optional', speed: 'optional', duration: 'required' },
    speed: 'walk', mask: FULL_BODY, interp: 'slerp', loop: true,
    clips: ['08_05', '78_06', '104_02', '141_19', '81_04', '104_37', '16_08'],
    aliases: ['move', 'walk', 'walking', 'stride', 'pass_by', 'cross', 'travel', 'wander', 'march',
      'run', 'running', 'sprint', 'dash', 'jog', 'rush', 'flee'],
    match: /\bwalks?\b|\bstrides?\b|\bcrosses to\b|\bpass(?:es|ed|ing)? by\b|\bruns?\b|\bsprints?\b|\bdashes\b|\bjogs?\b|걷(?:는다|고|다|어)|걸어(?:간|온|서)|성큼성큼|지나친다|가로질러|달린다|뛰어(?:간|온|나)|내달리|질주/i
  },
  {
    id: 'NAVIGATE', ko: '목표 이동', en: 'navigate', cls: 'locomotion', rootMotion: true, keyPri: 4,
    params: { target: 'optional', direction: 'derived', speed: 'optional', duration: 'required' },
    speed: 'walk', mask: FULL_BODY, interp: 'slerp', loop: false,
    clips: ['08_05', '104_57', '36_09', '09_12', '141_19', '54_20', '81_04'],
    aliases: ['navigate', 'approach', 'approaches', 'come_closer', 'walk_to', 'walk_up', 'step_up', 'advance', 'close_in',
      'move_away', 'retreat', 'back_away', 'back_off', 'withdraw', 'step_back', 'recoil_step', 'distance',
      'enter', 'enters', 'enter_scene', 'entrance', 'come_in', 'walk_in', 'appear',
      'exit', 'exits', 'exit_scene', 'leave', 'leaves', 'walk_out', 'depart',
      'follow', 'follows', 'trail', 'tail', 'chase', 'accompany', 'tag_along'],
    match: /\bapproach(?:es|ed|ing)?\b|\bwalks? (?:up|over|toward|to)\b|\bcomes? (?:up|over|closer)\b|\bsteps? (?:up|forward)\b|\bmoves? away\b|\bbacks? (?:away|off|up)\b|\bretreats?\b|\bwithdraws?\b|\bsteps? back\b|\benters?\b|\bwalks? in\b|\bcomes? in(?:to)?\b|\bexits?\b|\bleaves? (?:the )?(?:room|frame|shot)\b|\bwalks? out\b|\bfollows?\b|\btrails?\b|\bchases?\b|다가(?:간|가|온|와|서)|앞으로 나(?:선|서)|물러(?:난|서|선|난다)|뒷걸음|멀어(?:진|져)|들어(?:온|와|선|간다)|등장(?:한다)?|진입|나간(?:다)?|빠져나|퇴장|이탈|따라(?:간다|가|온다|나선)|뒤따|쫓(?:는다|아)/i
  },
  {
    id: 'STOP', ko: '이동 정지', en: 'stop', cls: 'locomotion', rootMotion: false, keyPri: 4,
    params: { target: 'ignored', direction: 'ignored', speed: 'fixed:still', duration: 'required' },
    speed: 'still', mask: FULL_BODY, interp: 'ease-out', loop: false,
    clips: ['104_57', '16_33', '104_56'],
    aliases: ['stop', 'stops', 'halt', 'halts', 'come_to_stop', 'stop_walking', 'pause_walk', 'arrive'],
    match: /\bstops?\b|\bhalts?\b|\bcomes? to a (?:stop|halt)\b|멈춘(?:다)?|멈춰 ?선|멈추고|멈췄|정지(?:한다)?|걸음을? 멈/i
  },
  {
    id: 'ORIENT', ko: '시선 / 방향', en: 'orient', cls: 'orientation', rootMotion: false, keyPri: 3,
    params: { target: 'optional', direction: 'optional', speed: 'fixed:still', duration: 'required' },
    speed: 'still', mask: ['head', 'spine', 'root'], interp: 'slerp', loop: false,
    clips: ['77_04', '139_26', '91_56', '91_55', '69_16'],
    aliases: ['orient', 'look', 'look_at', 'look_up', 'look_down', 'looks', 'gaze', 'glance', 'glance_back',
      'turn_head', 'observe', 'watch', 'read', 'stare', 'eyeline',
      'turn', 'turns', 'turn_around', 'pivot', 'spin', 'face', 'turn_body', 'rotate'],
    match: /\blooks?\b|\bglances?\b|\bgazes?\b|\bwatch(?:es|ing)?\b|\breads?\b|\bstares?\b|\bturns?\b|\bpivots?\b|\bspins?\b|\bfaces? (?:the|toward|around)\b|본다|바라(?:본|보)|쳐다본|내려다|올려다|살핀|읽는다|시선|돌아(?:선|서|본다)|방향을? (?:튼|바꾸)|뒤돈다|몸을? 돌/i
  },
  {
    id: 'POSTURE', ko: '자세 전환', en: 'posture', cls: 'posture', rootMotion: false, keyPri: 4,
    params: { target: 'optional', direction: 'ignored', speed: 'fixed:slow', duration: 'required' },
    speed: 'slow', mask: FULL_BODY, interp: 'slerp', loop: false,
    clips: ['114_05', '14_31', '13_05', '113_15', '82_05'],
    aliases: ['posture', 'sit', 'sits', 'sit_down', 'seated', 'crouch', 'squat', 'kneel', 'take_a_seat',
      'stand', 'stands', 'stand_up', 'rise', 'get_up', 'stands_up', 'straighten'],
    match: /\bsits?\b|\bsit(?:s|ting)? down\b|\bcrouch(?:es|ing)?\b|\bsquats?\b|\bkneels?\b|\bstands? up\b|\brises?\b|\bgets? up\b|\bstraightens?\b|앉(?:는다|았|아|는)|착석|웅크(?:린|리)|쭈그|일어(?:선|서|나|난|섰)|몸을? 일으|기립|기대(?:어|선|고) 서/i
  },
  {
    id: 'INTERACT', ko: '조작 / 상호작용', en: 'interact', cls: 'manipulation', rootMotion: false, keyPri: 4,
    params: { target: 'optional', direction: 'optional', speed: 'fixed:slow', duration: 'required' },
    speed: 'slow', mask: ['arms', 'spine'], interp: 'slerp', loop: false,
    clips: ['26_09', '69_68', '15_06', '15_07', '26_10', '02_06', '69_72', '22_13', '13_10'],
    aliases: ['interact', 'reach', 'reaches', 'reach_for', 'extend_hand', 'offer_hand', 'stretch_out', 'point_toward',
      'take', 'takes', 'pick_up', 'pickup', 'grab', 'grasp', 'lift', 'collect', 'receive', 'accept',
      'put', 'puts', 'put_down', 'place', 'set_down', 'drop', 'release', 'hand_over', 'give', 'deliver'],
    match: /\breach(?:es|ed|ing)? (?:for|out|toward)?\b|\bextends? (?:a |the |his |her )?hand\b|\btakes?\b|\bpicks? up\b|\bgrabs?\b|\bgrasps?\b|\blifts?\b|\breceives?\b|\bputs? (?:down|it|the)\b|\bplaces?\b|\bsets? down\b|\bdrops?\b|\bhands? (?:over|it|the)\b|\bgives?\b|손을? (?:뻗|내민|내밀)|팔을? 뻗|집(?:는다|어|는)|줍(?:는|고)|주워|챙(?:긴|겨)|든다|들어 올|받아(?:든|들|낸)|잡는다|놓는다|내려놓|건넨(?:다)?|건네|넘겨 ?준|전해 ?준/i
  },
  {
    /* 2026-11: 기존 EXPRESS 를 반응(REACT)과 손짓·말(GESTURE)로 나눴다.
       반응은 한 번 나가는 짧은 동작이라 loop 를 끄고, 속도는 고정하지 않는다(still 기본, 입력 허용). */
    id: 'REACT', ko: '반응', en: 'react', cls: 'expression', rootMotion: false, keyPri: 4,
    params: { target: 'optional', direction: 'ignored', speed: 'optional', duration: 'required' },
    speed: 'still', mask: ['head', 'arms', 'spine'], interp: 'slerp', loop: false,
    clips: ['79_73', '120_16', '79_70'],
    aliases: ['react', 'reacts', 'reaction', 'startle', 'startled', 'flinch', 'recoil', 'freeze',
      'surprise', 'surprised', 'laugh', 'cry', 'clear_throat', 'shiver'],
    match: /\breacts?\b|\bflinch(?:es|ed)?\b|\bstartles?\b|\brecoils?\b|\bfreezes?\b|\blaughs?\b|\bcries\b|놀란|흠칫|움찔|몸서리|얼어붙|반응(?:한다)?|헛기침|웃는다|운다/i
  },
  {
    /* GESTURE: 손짓·인사·가리키기·말하기(상체 표현). 속도는 고정(still).
       기존 'express' 별칭은 호환을 위해 여기로 묶는다. */
    id: 'GESTURE', ko: '손짓 / 소통', en: 'gesture', cls: 'expression', rootMotion: false, keyPri: 4,
    params: { target: 'optional', direction: 'ignored', speed: 'fixed:still', duration: 'required' },
    speed: 'still', mask: ['head', 'arms', 'spine'], interp: 'slerp', loop: true,
    clips: ['18_08', '13_28', '111_37', '19_08', '22_21', '143_25'],
    aliases: ['express', 'gesture', 'gestures', 'wave', 'wave_off', 'dismiss_wave', 'point', 'point_at', 'nod',
      'shake_head', 'greet', 'bow_greet', 'bow', 'salute', 'shrug', 'handshake', 'clap', 'beckon',
      'speak', 'speaks', 'talk', 'talks', 'say', 'says', 'dialogue', 'line', 'tell',
      'ask', 'answer', 'report', 'converse', 'explain'],
    match: /\bgestures?\b|\bwaves?\b|\bpoints? (?:at|to|toward)\b|\bnods?\b|\bbows?\b|\bshrugs?\b|\bsalutes?\b|\bclaps?\b|\bspeaks?\b|\btalks?\b|\bsays?\b|\basks?\b|\banswers?\b|\bexplains?\b|\breports?\b|손짓|손을? 흔든|가리(?:킨|키)|고개를? 끄덕|으쓱|인사(?:한다)?|목례|악수|손사래|말한다|말하며|이야기(?:한다)?|대답(?:한다)?|보고(?:한다)?|묻는다/i
  }
];

MOTIONS.forEach((motion?: any) => {
  motion.mask = Object.freeze([...motion.mask]);
  motion.clips = Object.freeze([...motion.clips]);
  motion.aliases = Object.freeze([...motion.aliases]);
  motion.params = Object.freeze({ ...motion.params });
  Object.freeze(motion);
});
Object.freeze(MOTIONS);

/* 자연어 매칭 순서 — 우선순위 내림차순, 같으면 선언 순서를 지킨다. */
const KEYWORD_ORDER = Object.freeze(MOTIONS
  .map((motion?: any, index?: any) => ({ motion, index }))
  .sort((left?: any, right?: any) => (right.motion.keyPri || 0) - (left.motion.keyPri || 0) || left.index - right.index)
  .map((entry?: any) => entry.motion));

export const IDS = Object.freeze(MOTIONS.map((motion?: any) => motion.id));
const BY_ID = new Map(MOTIONS.map((motion?: any) => [motion.id, motion]));
const SPEED_BY_ID = new Map(SPEEDS.map((speed?: any) => [speed.id, speed]));
const DIRECTION_BY_ID = new Map(DIRECTIONS.map((direction?: any) => [direction.id, direction]));

/* alias → 정식 id. 같은 alias 를 두 모션이 주장하면 로드 시점에 터뜨린다 —
   조용한 오분류보다 빌드 실패가 낫다. */
const ALIASES = new Map();
const aliasKey = (value?: any) => String(value == null ? '' : value)
  .normalize('NFKC').trim().toLowerCase().replace(/[\s_-]+/g, '_');
MOTIONS.forEach((motion?: any) => {
  const own = [motion.id, motion.en, ...motion.aliases];
  own.forEach((alias?: any) => {
    const key = aliasKey(alias);
    if (!key) return;
    const existing = ALIASES.get(key);
    if (existing && existing !== motion.id) {
      throw new Error('[MotionVocabulary] alias 충돌: "' + alias + '" → ' + existing + ' / ' + motion.id);
    }
    ALIASES.set(key, motion.id);
  });
});

const clean = (value?: any) => String(value == null ? '' : value)
  .replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();

export function get(id?: any) {
  return BY_ID.get(String(id == null ? '' : id).trim().toUpperCase()) || null;
}

export function isMotion(id?: any) {
  return BY_ID.has(String(id == null ? '' : id).trim().toUpperCase());
}

/* 속도: 밴드 id 이거나 실측 m/s 숫자 → 밴드 */
export function speedOf(value?: any) {
  if (value == null || value === '') return null;
  const direct = SPEED_BY_ID.get(String(value).trim().toLowerCase());
  if (direct) return direct;
  const mps = Number(value);
  if (!Number.isFinite(mps) || mps < 0) return null;
  return SPEEDS.find((speed?: any) => mps >= speed.band[0] && mps < speed.band[1]) || SPEEDS[SPEEDS.length - 1];
}

export function directionOf(value?: any) {
  if (value == null || value === '') return null;
  const key = String(value).trim().toLowerCase().replace(/[\s-]+/g, '_');
  return DIRECTION_BY_ID.get(key) || null;
}

/* 이 모션의 골격 마스크 → 실제 관절 이름 목록 */
export function jointsFor(id?: any) {
  const motion = get(id);
  if (!motion) return [];
  return motion.mask.flatMap((group?: any) => [...(JOINT_GROUPS[group] || [])]);
}

/* ------------------------------------------------------------
   resolve — 기존 20종 모션 및 레거시 actionType을 정식 Core 8 중 1종으로 옮긴다.

     입력: 문자열(actionType · 의도 id) 또는
           { actionType, action, intent, motion, text, description, pose, speed }
     출력: { id, motion, via, confidence, source } · 못 찾으면 via:'none'

     via: 'canonical' 정식 id 그대로
          'alias'     기존 20종 및 레거시 actionType·의도 id 매핑
          'keyword'   자연어 문장 매칭
          'fallback'  이동 여부만 보고 MOVE/IDLE 로 떨어뜨림
          'none'      판단 근거 없음 (호출자가 기존 값을 그대로 쓴다)
   ------------------------------------------------------------ */
export function resolve(input?: any, options?: any) {
  const opts = options || {};
  const source = input && typeof input === 'object' ? input : { actionType: input };
  const labels = [source.actionType, source.action, source.motionType, source.intentId, source.intent,
    typeof source.motion === 'string' ? source.motion : source.motion && source.motion.id, source.type]
    .map(clean).filter(Boolean);

  for (const label of labels) {
    const upper = label.trim().toUpperCase();
    if (BY_ID.has(upper)) {
      return { id: upper, motion: BY_ID.get(upper), via: 'canonical', confidence: 1, source: label };
    }
  }
  for (const label of labels) {
    const mapped = ALIASES.get(aliasKey(label));
    if (mapped) return { id: mapped, motion: BY_ID.get(mapped), via: 'alias', confidence: 0.9, source: label };
  }

  /* 자연어는 actionType 이 없거나 일반값('act' 등)일 때만 본다.
     구체적인 모션(NAVIGATE·STOP…)이 일반 이동(MOVE)보다 먼저 이긴다. */
  const text = clean(source.text || source.description || source.actionText || source.line || '');
  if (text) {
    for (const motion of KEYWORD_ORDER) {
      if (motion.match && motion.match.test(text)) {
        return { id: motion.id, motion, via: 'keyword', confidence: 0.7, source: text };
      }
    }
  }

  if (opts.fallback === false) return { id: null, motion: null, via: 'none', confidence: 0, source: labels[0] || '' };
  const moving = source.rootMotion === true
    || (source.rootMotion !== false && /\b(?:walk|run|move|enter|exit|travel)\b|걷|뛰|이동|들어|나가/i.test(labels.join(' ') + ' ' + text));
  const id = moving ? 'MOVE' : 'IDLE';
  return { id, motion: BY_ID.get(id), via: 'fallback', confidence: 0.3, source: labels[0] || text || '' };
}

/* 파라미터 계약 검사 — Motion Node IR 검증이 이 결과를 그대로 쓴다. */
export function validateParams(id?: any, params?: any) {
  const motion = get(id);
  const issues: any[] = [];
  if (!motion) return [{ path: 'motion.type', code: 'UNKNOWN_MOTION', message: 'Unknown motion type: ' + id + '.' }];
  const given = params || {};
  for (const key of ['target', 'direction', 'speed', 'duration']) {
    const rule = motion.params[key] || 'optional';
    const value = given[key];
    const missing = value == null || value === '';
    if (rule === 'required' && missing) {
      issues.push({ path: 'motion.' + key, code: 'PARAM_REQUIRED', message: motion.id + ' requires ' + key + '.' });
    }
    if (rule.startsWith('fixed:') && !missing) {
      const fixed = rule.slice(6);
      const resolved = key === 'speed' ? (speedOf(value) || {}).id : String(value);
      if (resolved !== fixed) {
        issues.push({ path: 'motion.' + key, code: 'PARAM_FIXED',
          message: motion.id + ' fixes ' + key + ' to ' + fixed + ' but received ' + resolved + '.' });
      }
    }
  }
  if (given.direction != null && given.direction !== '' && !directionOf(given.direction)) {
    issues.push({ path: 'motion.direction', code: 'UNKNOWN_DIRECTION', message: 'Unknown direction: ' + given.direction + '.' });
  }
  if (given.speed != null && given.speed !== '' && !speedOf(given.speed)) {
    issues.push({ path: 'motion.speed', code: 'UNKNOWN_SPEED', message: 'Unknown speed: ' + given.speed + '.' });
  }
  return issues;
}

/* 기존 보드 액션 → 정식 Motion 분포. 가져오기 검수·UI 배지가 쓴다. */
export function summarize(actions?: any) {
  const counts = new Map(), unmapped = [];
  for (const action of actions || []) {
    const hit = resolve(action, { fallback: false });
    if (!hit.id) { unmapped.push(clean(action && (action.actionType || action.text)) || '(empty)'); continue; }
    counts.set(hit.id, (counts.get(hit.id) || 0) + 1);
  }
  return { counts: Object.fromEntries([...counts].sort((a?: any, b?: any) => b[1] - a[1])), unmapped };
}

 export const VERSION = 'motion-8-v1';
