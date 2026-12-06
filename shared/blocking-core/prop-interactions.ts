/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* ============================================================
   js/core/prop-interactions.js — 인물 ↔ 가구/개구부 상호작용
   ------------------------------------------------------------
   의자·테이블·문·창문을 단순 장애물로만 두지 않고, 타임라인 action의
   targetId와 연결한다. 원본 path/좌표는 고치지 않고 재생 시점에만 앵커
   포즈를 계산한다. 따라서 스크럽·되감기·저장/복원이 모두 결정론적이다.

   공개 API: window.XcondaPropInteractions
     normalizeTimeline(actions, items)  — 자연어/기존 action을 대상 소품에 결속
     seatBindingAt(actor, t, state, cutLen)
     poseAt(actor, t, basePose, state, cutLen, options)
     openingAt(prop, t, state, cutLen) — 문/창문 개폐 진행도
   Node에서도 require() 할 수 있어, 파서·런타임 규칙은 브라우저 없이 검증한다.
   ============================================================ */

const finite = (value?: any, fallback: any = 0) => Number.isFinite(+value) ? +value : fallback;
const id = (value?: any) => String(value == null ? '' : value);
const clean = (value?: any) => String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
const esc = (value?: any) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const clamp = (value?: any) => Math.max(0, Math.min(1, finite(value)));

export function kindOf(prop?: any) {
  const raw = clean(prop && (prop.kind || prop.category || prop.objectKind));
  const name = clean(prop && prop.name);
  const text = `${raw} ${name}`;
  if (/(?:의자|좌석|벤치|소파|chair|seat|bench|sofa)/i.test(text)) return 'seat';
  if (/(?:테이블|책상|식탁|table|desk)/i.test(text)) return 'table';
  // 창문은 문보다 먼저 — '창문' 안에 '문'이 들어 있어 순서가 중요하다.
  if (/(?:전면유리창|창문|유리창|window|glass\s*wall)/i.test(text)) return 'window';
  if (/(?:자동차|승합차|차량|차에서|차에|차량에서|car|van|vehicle)/i.test(text)) return 'vehicle';
  // '문' 단독도 문으로 인식. 창문은 이미 위에서 걸렀으므로 안전하다.
  if (/(?:현관문|유리문|출입문|방문|문짝|문|door)/i.test(text)) return 'door';
  return 'other';
}

export function actionText(action?: any) {
  return clean([
    action && action.actionType, action && action.action, action && action.movementAction,
    action && action.text, action && action.intent, action && action.goal,
    action && action.targetName, action && action.target
  ].filter(Boolean).join(' '));
}

export function verbKind(action?: any, targetKind?: any) {
  const type = clean(action && (action.actionType || action.action || action.movementAction)).toLowerCase();
  const text = `${type} ${actionText(action)}`;
  if (/^(?:open_door|door_open)$/.test(type)) return 'open_door';
  if (/^(?:close_door|door_close)$/.test(type)) return 'close_door';
  if (/^(?:open_window|window_open)$/.test(type)) return 'open_window';
  if (/^(?:close_window|window_close)$/.test(type)) return 'close_window';
  if (/^(?:exit_vehicle|get_out|alight|vehicle_exit)$/.test(type)) return 'exit_vehicle';
  if (/^(?:enter_vehicle|board_vehicle|vehicle_enter)$/.test(type)) return 'enter_vehicle';
  if (/^(?:sit|sitting|seated|sit_down)$/.test(type)
    || /\b(?:sit|sits|sitting|take a seat)\b|(?:의자|좌석|소파|벤치)[^.!?\n]{0,40}(?:앉|걸터)|(?:앉|걸터)[^.!?\n]{0,40}(?:의자|좌석|소파|벤치)/i.test(text)) return 'sit';
  /* 2026-12-01 (BB-LIE1) 눕기 — 앉아 있던 좌석 결속을 푼다(좌석에 묶여 있으면 '앉다'로 덮여 눕지 못했다) */
  if (/^(?:lie|lie_down|lying)$/.test(type) || /\b(?:lies|lie down|lying down)\b|(?:눕|누워|누운|드러눕)/i.test(text)) return 'lie';
  if (/^(?:stand|stand_up|get_up|rise)$/.test(type)
    || /\b(?:stand(?:s)? up|get(?:s)? up|rise(?:s)?)\b|(?:일어|일어서|기립)/i.test(text)) return 'stand';

  const mentionsVehicle = /(?:자동차|승합차|차량|차에서|차에|차량에서|car|van|vehicle)/i.test(text);
  const mentionsDoor = /(?:출입문|현관문|유리문|방문|문짝|문|door)/i.test(text) && !/(?:창문|유리창|window)/i.test(text);
  const mentionsWindow = /(?:전면유리창|창문|유리창|window)/i.test(text);
  const mentionsTable = /(?:책상|테이블|식탁|table|desk)/i.test(text);

  if (mentionsVehicle && /(?:내리|내려|내린|내립|하차|gets? out|get out|exits? (?:the )?vehicle|alight)/i.test(text)) return 'exit_vehicle';
  if (mentionsVehicle && /(?:타|탑승|오르|board|enter (?:the )?vehicle|gets? in)/i.test(text)) return 'enter_vehicle';

  if (/\b(?:close|shut)\b|(?:닫|닫히)/i.test(text)) {
    if (targetKind === 'door' || mentionsDoor) return 'close_door';
    if (targetKind === 'window' || mentionsWindow) return 'close_window';
  }
  if (/\b(?:open|opens|opening)\b|(?:열|연|열리|열어)/i.test(text)) {
    if (targetKind === 'door' || mentionsDoor) return 'open_door';
    if (targetKind === 'window' || mentionsWindow) return 'open_window';
    if (mentionsDoor) return 'open_door';
    if (mentionsWindow) return 'open_window';
  }
  // 테이블 상호작용 — 팔/팔꿈치/올리다 등 책상 위 동작까지 포괄
  if (targetKind === 'table' || mentionsTable) {
    if (/\b(?:use|uses|touch|touches|lean|leans|place|places|put|puts|write|writes|read|reads|work|works|inspect|inspects|look(?:s)? at|rest|elbow|arm)\b|(?:테이블|책상|식탁)[^.!?\n]{0,60}(?:사용|만지|짚|기대|올려놓|올려|올리|놓|쓰|읽|살피|바라|팔|팔꿈치|기대|엎드|숙이)|(?:사용|만지|짚|기대|올려놓|올려|올리|놓|쓰|읽|살피|팔|팔꿈치)[^.!?\n]{0,60}(?:테이블|책상|식탁)/i.test(text)) return 'table_interact';
    if (/\b(?:walk|move|approach|head|step)\b|(?:걸어|이동|다가|향해)/i.test(text)) return 'approach_table';
  }
  return clean(action && action.actionType) || 'act';
}


export function propMatchesRef(prop?: any, value?: any) {
  if (value == null || value === '') return false;
  const ref = id(value);
  return [prop && prop.id, prop && prop.sourceId, prop && prop.propId, prop && prop.name]
    .some((candidate?: any) => id(candidate) === ref);
}

function mentionsProp(text?: any, prop?: any) {
  const source = clean(text);
  if (!source) return false;
  const name = clean(prop && prop.name);
  if (name && name.length > 1 && new RegExp(`(?:^|[^가-힣A-Za-z0-9])${esc(name)}(?:$|[^가-힣A-Za-z0-9])`, 'i').test(source)) return true;
  const kind = kindOf(prop);
  const terms: Record<string, RegExp> = {
    seat: /(?:의자|좌석|벤치|소파|chair|seat|bench|sofa)/i,
    table: /(?:테이블|책상|식탁|table|desk)/i,
    door: /(?:현관문|유리문|출입문|방문|문짝|문|door)/i,
    window: /(?:전면유리창|창문|유리창|window)/i,
    vehicle: /(?:자동차|승합차|차량|차|car|van|vehicle)/i
  };
  return !!terms[kind] && terms[kind].test(source);
}

function actorFor(action?: any, items?: any) {
  const ref = action && (action.actorId ?? action.actor ?? action.who);
  return (items || []).find((item?: any) => item && item.type === 'actor'
    && [item.id, item.sourceId, item.actorId, item.name].some((value?: any) => id(value) === id(ref))) || null;
}

function nearestToActor(candidates?: any, action?: any, items?: any) {
  const actor = actorFor(action, items);
  if (!actor) return candidates.slice().sort((a?: any, b?: any) => id(a.id).localeCompare(id(b.id)))[0] || null;
  return candidates.slice().sort((a?: any, b?: any) => {
    const da = Math.hypot(finite(a.x) - finite(actor.x), finite(a.y) - finite(actor.y));
    const db = Math.hypot(finite(b.x) - finite(actor.x), finite(b.y) - finite(actor.y));
    return da - db || id(a.id).localeCompare(id(b.id));
  })[0] || null;
}

export function targetFor(action?: any, items?: any) {
  const props = (items || []).filter((item?: any) => item && item.type === 'prop');
  const explicit = action && (action.targetId ?? action.objectId ?? action.targetPropId ?? action.target);
  const exact = props.find((prop?: any) => propMatchesRef(prop, explicit));
  if (exact) return exact;
  const text = actionText(action);
  const named = props.filter((prop?: any) => {
    const name = clean(prop.name);
    /* Korean object names are routinely followed by a particle ("창문을").
       A Latin-word boundary would reject that valid mention, so names use a
       direct normalized substring while generic kind words stay conservative. */
    return name.length > 1 && clean(text).toLocaleLowerCase().includes(name.toLocaleLowerCase());
  });
  if (named.length) return nearestToActor(named, action, items);
  const typed = props.filter((prop?: any) => mentionsProp(text, prop));
  return typed.length ? nearestToActor(typed, action, items) : null;
}

export function normalizeAction(action?: any, items?: any) {
  const source = action && typeof action === 'object' ? action : {};
  const target = targetFor(source, items);
  const targetKind = target ? kindOf(target) : null;
  const actionType = verbKind(source, targetKind);
  const out = { ...source, actionType };
  if (target) {
    out.targetId = target.id;
    out.targetKind = targetKind;
    if (targetKind === 'seat' && actionType === 'sit') out.targetChairId = target.id;
  }
  return out;
}

export function normalizeTimeline(actions?: any, items?: any) {
  return (actions || []).map((action?: any) => normalizeAction(action, items));
}

export function rangeOf(action?: any, cutLen?: any) {
  if (Array.isArray(action && action.range) && action.range.length >= 2)
    return [finite(action.range[0]), finite(action.range[1])];
  const start = finite(action && (action.start ?? action.startTime ?? action.g0));
  const end = Number.isFinite(+(action && (action.end ?? action.endTime ?? action.g1)))
    ? +(action.end ?? action.endTime ?? action.g1) : start + finite(action && action.duration);
  return [start, end];
}

export function actionActorMatches(action?: any, actor?: any) {
  if (!action || !actor) return false;
  const refs = [action.actorId, action.actor, action.who, action.subjectId].filter((value?: any) => value != null).map(id);
  return refs.some((ref?: any) => [actor.id, actor.sourceId, actor.actorId, actor.name].some((value?: any) => id(value) === ref));
}

export function propForAction(action?: any, state?: any) {
  const items = state && state.items || [];
  const ref = action && (action.targetId ?? action.objectId ?? action.targetPropId ?? action.target);
  return items.find((item?: any) => item && item.type === 'prop' && propMatchesRef(item, ref)) || null;
}

export function seatBindingAt(actor?: any, t?: any, state?: any, cutLen?: any) {
  const seconds = clamp(t) * Math.max(.001, finite(cutLen, 1));
  let resolved = false, seatId = null, event = null, lying = false;
  const actions = (state && state.actionTimeline || []).slice().sort((a?: any, b?: any) => rangeOf(a, cutLen)[0] - rangeOf(b, cutLen)[0]);
  for (const action of actions) {
    if (!actionActorMatches(action, actor)) continue;
    const [start] = rangeOf(action, cutLen);
    if (start > seconds + 1e-9) break;
    const target = propForAction(action, state);
    const type = verbKind(action, target && kindOf(target));
    if (type === 'sit' && target && kindOf(target) === 'seat') {
      /* 2026-12-01 (BB-WALK5) 걸어가 앉는 구간이면 좌석 도착 시각 전에는 아직 앉지 않았다 */
      const ap = actor && actor.seatApproach;
      if (ap && String(ap.seatId) === String(target.id) && Number.isFinite(+ap.arriveSec) && seconds < +ap.arriveSec - 1e-6 && +ap.arriveSec > start + 1e-6) {
        resolved = true; seatId = null; event = action; continue;
      }
      resolved = true; seatId = target.id; event = action;
    } else if (type === 'lie' && target && kindOf(target) === 'seat' && /소파|침대|벤치|sofa|couch|bed|bench/i.test(String(target.kind || target.name || ''))) {
      /* 2026-12-01 (BB-LIE1) 소파·침대·벤치에 눕기 — 그 가구를 받침으로 계속 쓰고(밀려나지 않게) 자세만 눕는다 */
      resolved = true; seatId = target.id; event = action; lying = true;
    } else if (type === 'stand' || type === 'lie') {
      resolved = true; seatId = null; event = action; lying = type === 'lie';
    }
    if (type === 'sit' || type === 'stand') lying = false;
  }
  return { resolved, active:resolved && seatId != null, seatId, event, lying };
}

export function currentInteraction(actor?: any, t?: any, state?: any, cutLen?: any) {
  const seconds = clamp(t) * Math.max(.001, finite(cutLen, 1));
  const active = (state && state.actionTimeline || []).filter((action?: any) => {
    const [start, end] = rangeOf(action, cutLen);
    return actionActorMatches(action, actor) && seconds >= start - 1e-9 && seconds < end - 1e-9;
  }).sort((a?: any, b?: any) => rangeOf(a, cutLen)[0] - rangeOf(b, cutLen)[0]);
  const action = active.at ? active.at(-1) : active[active.length - 1];
  if (!action) return null;
  const target = propForAction(action, state);
  const targetKind = target && kindOf(target);
  const type = verbKind(action, targetKind);
  if (!target || !['table_interact', 'approach_table', 'open_door', 'close_door', 'open_window', 'close_window'].includes(type)) return null;
  return { action, target, targetKind, type };
}

function propPose(prop?: any, t?: any, options?: any) {
  if (options && typeof options.getPropPose === 'function') {
    const pose = options.getPropPose(prop, t);
    if (pose) return { ...prop, ...pose };
  }
  return prop || {};
}

function interactionAnchor(base?: any, target?: any, radius?: any) {
  const angle = finite(target.angle) * Math.PI / 180;
  const co = Math.cos(angle), si = Math.sin(angle);
  const dx = finite(base.x) - finite(target.x), dy = finite(base.y) - finite(target.y);
  const lx = dx * co + dy * si, ly = -dx * si + dy * co;
  const hw = Math.max(1, finite(target.w, 20) / 2), hh = Math.max(1, finite(target.h, 20) / 2);
  let ax, ay;
  if (Math.abs(lx / hw) >= Math.abs(ly / hh)) {
    ax = (lx < 0 ? -1 : 1) * (hw + radius + 5); ay = 0;
  } else {
    ax = 0; ay = (ly < 0 ? -1 : 1) * (hh + radius + 5);
  }
  const x = finite(target.x) + ax * co - ay * si;
  const y = finite(target.y) + ax * si + ay * co;
  return { x, y, angle:Math.atan2(finite(target.y) - y, finite(target.x) - x) * 180 / Math.PI };
}

function routeMovesDuring(actor?: any, t0?: any, t1?: any) {
  const seq = actor && Array.isArray(actor.keys) && actor.keys.length >= 2 ? actor.keys
    : actor && Array.isArray(actor.path) && actor.path.length && actor.path.every((q?: any) => Number.isFinite(+q.t))
      ? [{ x: actor.x, y: actor.y, t: 0 }, ...actor.path] : null;
  if (!seq) return false;
  const pts = seq.map((q?: any) => ({ x: finite(q.x), y: finite(q.y), t: finite(q.t) })).sort((a?: any, b?: any) => a.t - b.t);
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    if (Math.hypot(b.x - a.x, b.y - a.y) > 1 && b.t > t0 + 1e-6 && a.t < t1 - 1e-6) return true;
  }
  return false;
}

export function poseAt(actor?: any, t?: any, basePose?: any, state?: any, cutLen?: any, options: any = {}) {
  const current = currentInteraction(actor, t, state, cutLen);
  if (!current) return null;
  /* 2026-11-29 — 다가가기는 이미 동선이 있으면 동선이 맡는다. 앵커로 순간이동시키면 걸어오는 몸이
     테이블 가장자리로 튀었다가 돌아온다. */
  if (current.type === 'approach_table' && actor && Array.isArray(actor.path) && actor.path.length) return null;
  /* 2026-11-29 — 행동 구간 안에서 동선이 실제로 움직이면(걸어가며 문을 열고 들어오기 등) 자리는 동선이 맡는다.
     앵커는 '지금 위치에서 가장 가까운 면'이라, 걷는 동안 면이 바뀌며 2m씩 순간이동했다. */
  {
    const [s0, e0] = rangeOf(current.action, cutLen), L0 = Math.max(.001, finite(cutLen, 1));
    if (routeMovesDuring(actor, s0 / L0, e0 / L0)) return null;
  }
  const target = propPose(current.target, t, options);
  const radius = Math.max(5, finite(options.radius, 20));
  const anchor = interactionAnchor(basePose || actor || {}, target, radius);
  /* 2026-11-29 — 문·창·테이블 앞 자리로 '툭' 옮기지 않는다. 행동 구간의 처음·끝 0.6초(구간의 1/3 이하)에
     원래 동선 위치 ↔ 행동 자리를 부드럽게 오가고, 그 사이 이동은 걸음 위상표가 발걸음으로 받는다. */
  const L = Math.max(.001, finite(cutLen, 1)), sec = clamp(t) * L;
  const [start, end] = rangeOf(current.action, cutLen);
  const B = Math.min(0.6, Math.max(0.05, (end - start) / 3));
  const ramp = (x?: any) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); };
  /* 컷 처음부터·끝까지 이어지는 행동은 그쪽 끝에서 원래 동선으로 돌아가지 않는다 */
  const w = Math.min(start <= 0.05 ? 1 : ramp((sec - start) / B), end >= L - 0.05 ? 1 : ramp((end - sec) / B));
  const base = basePose || actor || {};
  const lerp = (p?: any, q?: any) => finite(p) + (finite(q) - finite(p)) * w;
  const da = ((finite(anchor.angle) - finite(base.angle) + 540) % 360 + 360) % 360 - 180;
  return { ...basePose, ...anchor, x:lerp(base.x, anchor.x), y:lerp(base.y, anchor.y), angle:finite(base.angle) + da * w,
    alt:finite(basePose && basePose.alt), interaction:current.type, interactionWeight:w,
    interactionTargetId:target.id, interactionAction:current.action };
}

export function openingAt(prop?: any, t?: any, state?: any, cutLen?: any) {
  const propKind = kindOf(prop);
  if (!['door', 'window'].includes(propKind)) return null;
  const seconds = clamp(t) * Math.max(.001, finite(cutLen, 1));
  const events = [];
  for (const event of state && state.propTimeline || []) {
    if (!propMatchesRef(prop, event && event.targetId)) continue;
    const type = clean(event.actionType).toLowerCase();
    if (!['open_door', 'close_door', 'open_window', 'close_window'].includes(type)) continue;
    events.push({ ...event, actionType:type, range:[finite(event.start), finite(event.end)] });
  }
  for (const action of state && state.actionTimeline || []) {
    const target = propForAction(action, state);
    if (!target || id(target.id) !== id(prop.id)) continue;
    const type = verbKind(action, propKind);
    if (!['open_door', 'close_door', 'open_window', 'close_window'].includes(type)) continue;
    events.push({ ...action, actionType:type, range:rangeOf(action, cutLen) });
  }
  let progress = null;
  for (const event of events.sort((a?: any, b?: any) => a.range[0] - b.range[0] || a.range[1] - b.range[1])) {
    const [start, end] = event.range;
    if (seconds < start) break;
    const u = clamp((seconds - start) / Math.max(.001, end - start));
    const ease = u * u * (3 - 2 * u);
    progress = /^open_/.test(event.actionType) ? ease : 1 - ease;
  }
  return progress;
}

/* 2026-11-30 마주 앉기 — 「지은은 의자에 앉아 있다. 현우는 테이블 쪽으로 걸어온다 → 현우는 의자에 앉는다」에서
   예전엔 현우가 '자기한테 가장 가까운' 테이블·의자로 가서 지은과 다른 테이블에 앉았다.
   먼저 앉아 있는 상대가 있고 ① 글에 상대 이름·맞은편/마주/앞자리/across/opposite/facing 같은 말이 있거나
   ② 같은 인물이 그 전에 이름 없는 '테이블 쪽으로' 걸어오면, 상대가 앉은 테이블의 빈 좌석 가운데
   상대와 가장 마주 보는 좌석으로 바꾼다. 그 테이블에 마주 볼 빈 좌석이 없고 inventSeat 이면
   상대 의자를 테이블 중심으로 뒤집은 자리에 의자를 하나 만든다(사용자가 준 공간이면 만들지 않음).
   반환: { retargeted, added:[새 의자] } — actions·items 는 제자리에서 고친다. */
const FACE_CUE = /(?:맞은\s*편|마주|건너\s*편|앞\s*자리|반대\s*편|across|opposite|facing|face\s*to\s*face)/i;
export function resolveFacingSeats(actions?: any, items?: any, options: any = {}) {
  const pxm = finite(options.pxPerM, 40) || 40;
  const out: { retargeted: number; added: any[] } = { retargeted: 0, added: [] };
  if (!Array.isArray(actions) || !Array.isArray(items)) return out;
  const props = () => items.filter((item?: any) => item && item.type === 'prop');
  const seats = () => props().filter((p?: any) => kindOf(p) === 'seat' && !/소파|벤치|sofa|bench/i.test(clean(p.kind) + ' ' + clean(p.name)));
  const tables = () => props().filter((p?: any) => kindOf(p) === 'table');
  const actors = items.filter((item?: any) => item && item.type === 'actor');
  const faceOf = (s?: any) => { const a = (finite(s.angle) - 90) * Math.PI / 180; return { x: Math.cos(a), y: Math.sin(a) }; };
  /* 좌석이 속한 테이블 = 좌석이 바라보는 쪽 0.9m 안에서 사각형 가장자리가 가장 가까운 테이블 */
  const edgeDist = (p?: any, t?: any) => {
    const a = -finite(t.angle) * Math.PI / 180, dx = finite(p.x) - finite(t.x), dy = finite(p.y) - finite(t.y);
    const lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
    return Math.hypot(Math.max(0, Math.abs(lx) - finite(t.w, 20) / 2), Math.max(0, Math.abs(ly) - finite(t.h, 20) / 2));
  };
  const tableOf = (s?: any) => {
    const f = faceOf(s);
    return tables().map((t?: any) => ({ t, d: edgeDist(s, t),
      dot: (finite(t.x) - finite(s.x)) * f.x + (finite(t.y) - finite(s.y)) * f.y }))
      .filter((row?: any) => row.d <= 0.9 * pxm && row.dot > -0.1 * pxm)
      .sort((a?: any, b?: any) => a.d - b.d)[0]?.t || null;
  };
  const sitRows = actions.map((a?: any) => ({ a, r: rangeOf(a), actor: actorFor(a, items) }))
    .filter((row?: any) => row.actor);
  const isSit = (row?: any) => verbKind(row.a, 'seat') === 'sit';
  const isStand = (row?: any) => verbKind(row.a, null) === 'stand';
  const seatOfRow = (row?: any) => { const t = props().find((p?: any) => propMatchesRef(p, row.a.targetId)); return t && kindOf(t) === 'seat' ? t : null; };
  /* 이름 없는 좌석 언급인지 — 글에 좌석 고유 이름(종류 말이 아닌 이름)이 있으면 손대지 않는다 */
  const namesSpecificSeat = (text?: any) => seats().some((s?: any) => {
    const name = clean(s.name); return name.length > 1 && name !== clean(s.kind) && !/^(?:의자|좌석|chair|seat)$/i.test(name)
      && clean(text).toLowerCase().includes(name.toLowerCase());
  });
  const namesSpecificTable = (text?: any) => tables().some((t?: any) => {
    const name = clean(t.name); return name.length > 1 && name !== clean(t.kind) && !/^(?:테이블|책상|식탁|table|desk)$/i.test(name)
      && clean(text).toLowerCase().includes(name.toLowerCase());
  });
  const seatedAt = (actor?: any, sec?: any) => {
    let seat = null;
    for (const row of sitRows.filter((r?: any) => r.actor === actor).sort((x?: any, y?: any) => x.r[0] - y.r[0])) {
      if (row.r[0] > sec + 1e-6) break;
      if (isSit(row)) seat = seatOfRow(row) || seat;
      else if (isStand(row)) seat = null;
    }
    if (!seat && actor.seatId != null) seat = props().find((p?: any) => id(p.id) === id(actor.seatId)) || null;
    return seat;
  };
  for (const row of sitRows.filter(isSit).sort((x?: any, y?: any) => x.r[0] - y.r[0])) {
    const me = row.actor, start = row.r[0], text = actionText(row.a);
    if (namesSpecificSeat(text)) continue;
    const partners = actors.filter((o?: any) => o !== me).map((o?: any) => ({ o, seat: seatedAt(o, start) }))
      .filter((p?: any) => p.seat && tableOf(p.seat));
    if (!partners.length) continue;
    const mine = sitRows.filter((r?: any) => r.actor === me && r.r[0] <= start + 1e-6 && r !== row);
    const ctx = [text, ...mine.map((r?: any) => actionText(r.a))].join(' ');
    const named = partners.filter((p?: any) => clean(p.o.name).length && ctx.includes(clean(p.o.name)));
    const cue = FACE_CUE.test(ctx);
    const approach = mine.filter((r?: any) => verbKind(r.a, 'table') === 'approach_table' && !namesSpecificTable(actionText(r.a)));
    let partner = null;
    if (named.length === 1) partner = named[0];
    else if ((cue || approach.length) && partners.length === 1) partner = partners[0];
    if (!partner) continue;
    const table = tableOf(partner.seat), pf = faceOf(partner.seat);
    const taken = new Set(actors.filter((o?: any) => o !== me).map((o?: any) => seatedAt(o, start)).filter(Boolean).map((s?: any) => id(s.id)));
    const facing = (s?: any) => { const f = faceOf(s); return f.x * pf.x + f.y * pf.y; };
    let seat = seats().filter((s?: any) => !taken.has(id(s.id)) && tableOf(s) === table && facing(s) < 0.5)
      .sort((a?: any, b?: any) => facing(a) - facing(b) || id(a.id).localeCompare(id(b.id)))[0] || null;
    if (!seat && options.inventSeat) {
      const x = 2 * finite(table.x) - finite(partner.seat.x), y = 2 * finite(table.y) - finite(partner.seat.y);
      const clear = props().every((p?: any) => p === table || Math.hypot(finite(p.x) - x, finite(p.y) - y) > 0.45 * pxm);
      if (clear && typeof options.newId === 'function') {
        seat = { id: options.newId(), type: 'prop', layer: partner.seat.layer || 'perf', kind: '의자', name: '의자',
          x: Math.round(x), y: Math.round(y), w: finite(partner.seat.w, 20), h: finite(partner.seat.h, 20),
          angle: (finite(partner.seat.angle) + 180) % 360, autoAcrossFor: id(partner.o.id) };
        items.push(seat); out.added.push(seat);
      }
    }
    if (!seat || id(row.a.targetId) === id(seat.id)) continue;
    row.a.targetId = seat.id; row.a.targetKind = 'seat'; row.a.targetChairId = seat.id;
    for (const r of approach) { r.a.targetId = table.id; r.a.targetKind = 'table'; }
    out.retargeted++;
  }
  /* 2026-12-01 (BB-SEAT3) "현우와 지은은 테이블에 마주 앉아 있다" — 앉는 대상이 테이블이면 의자 결속이 안 돼 현우는
     서 있고 지은은 엉뚱한 자리에 새 의자가 생겼다. 그 테이블의 빈 의자로 바꾼다: 이미 앉은 사람이 있으면 마주 보는 의자,
     없으면 그 사람이 있던 자리에서 가까운 의자. */
  for (const row of sitRows.filter(isSit).sort((x?: any, y?: any) => x.r[0] - y.r[0] || String(x.actor.name).localeCompare(String(y.actor.name)))) {
    const target = props().find((p?: any) => propMatchesRef(p, row.a.targetId));
    if (!target || kindOf(target) !== 'table') continue;
    const me = row.actor, start = row.r[0];
    const others = actors.filter((o?: any) => o !== me).map((o?: any) => ({ o, seat: seatedAt(o, start + 1e-3) })).filter((p?: any) => p.seat);
    const taken = new Set(others.map((p?: any) => id(p.seat.id)));
    const atTable = seats().filter((s?: any) => tableOf(s) === target && !taken.has(id(s.id)));
    if (!atTable.length) continue;
    const partner = others.find((p?: any) => tableOf(p.seat) === target);
    const pf = partner ? faceOf(partner.seat) : null;
    const dot = (s?: any) => { const f = faceOf(s); return pf ? f.x * pf.x + f.y * pf.y : 0; };
    const near = (s?: any) => Math.hypot(finite(s.x) - finite(me.x), finite(s.y) - finite(me.y));
    const seat = atTable.slice().sort((a?: any, b?: any) => dot(a) - dot(b) || near(a) - near(b) || id(a.id).localeCompare(id(b.id)))[0];
    row.a.targetId = seat.id; row.a.targetKind = 'seat'; row.a.targetChairId = seat.id;
    out.retargeted++;
  }
  /* 2026-12-01 한 의자에 두 사람 — "현우는 의자에 앉아 있다. 지은은 의자에 앉아 있다."처럼 이름 없는 의자를
     둘이 같은 때 고르면 둘 다 첫 의자에 겹쳐 앉았다. 이미 다른 사람이 앉은 의자면 빈 의자로 옮긴다:
     같은 테이블에서 그 사람과 마주 보는 의자 → 같은 테이블의 다른 의자 → 가장 가까운 빈 의자 순. */
  for (const row of sitRows.filter(isSit).sort((x?: any, y?: any) => x.r[0] - y.r[0] || String(x.actor.name).localeCompare(String(y.actor.name)))) {
    const me = row.actor, start = row.r[0], mySeat = seatOfRow(row);
    if (!mySeat || namesSpecificSeat(actionText(row.a))) continue;
    const others = actors.filter((o?: any) => o !== me).map((o?: any) => ({ o, seat: seatedAt(o, start + 1e-3) })).filter((p?: any) => p.seat);
    /* 이미 앉아 있는 사람이 다시 "의자에 앉아 있다"(이어지는 상태)면 지금 의자 그대로 — 다른 의자로 옮겨 앉지 않는다 */
    const already = seatedAt(me, start - 1e-3);
    if (already && id(already.id) !== id(mySeat.id) && !others.some((p?: any) => id(p.seat.id) === id(already.id))) {
      row.a.targetId = already.id; row.a.targetKind = 'seat'; row.a.targetChairId = already.id;
      out.retargeted++;
      continue;
    }
    const holder = others.find((p?: any) => id(p.seat.id) === id(mySeat.id));
    if (!holder) continue;
    const taken = new Set(others.map((p?: any) => id(p.seat.id)));
    const table = tableOf(mySeat), hf = faceOf(mySeat);
    const free = seats().filter((s?: any) => !taken.has(id(s.id)));
    const facing = (s?: any) => { const f = faceOf(s); return f.x * hf.x + f.y * hf.y; };
    const dist = (s?: any) => Math.hypot(finite(s.x) - finite(mySeat.x), finite(s.y) - finite(mySeat.y));
    const seat = (table && free.filter((s?: any) => tableOf(s) === table).sort((a?: any, b?: any) => facing(a) - facing(b) || dist(a) - dist(b))[0])
      || free.sort((a?: any, b?: any) => dist(a) - dist(b))[0] || null;
    if (!seat) continue;
    row.a.targetId = seat.id; row.a.targetKind = 'seat'; row.a.targetChairId = seat.id;
    out.retargeted++;
  }
  return out;
}
