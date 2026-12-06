/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* ============================================================
   js/core/seat-approach.js — 걸어와 앉는 동선 계획 (2026-11-30 actor-physics.js 에서 분리)
   ------------------------------------------------------------
   「테이블 쪽으로 걸어온다 → 4초에 의자에 앉는다」처럼 나중 비트에 좌석에 앉는 인물에게, 좌석 옆·앞까지 걸어와
   발 자리에 서서 돌아선 뒤 엉덩이만 뒤로 내려앉는 시간표 동선(path)을 만든다.
   보드 전역 상태(state)·화면을 쓰지 않는다 — 보드({ items, actionTimeline })와 옵션을 넘겨받아 그 안의 인물을 고친다.
   그래서 공용 꾸러미(packages/blocking-core)로 운영(Vue)에서도 그대로 쓴다.
   옵션: cutLen(초) · pxPerM(기본 40) · seatFeetForwardM(0.37) · actorRadius(actor)→px ·
         routeLength(from, to, actor, tNorm, solids)→px|Infinity (가구를 돌아가는 실제 길 길이; 없으면 직선)
   반환: 동선을 만든 인물 수
   ============================================================ */
import * as PI from './prop-interactions.ts'

/* 내려앉기 구간을 자세 섞기(ops-motion poseBlendAt: 0.6초 smoothstep)와 같은 곡선으로 나눈 경유점 */
function sitDownEase(from?: any, to?: any, t0?: any, t1?: any, L?: any) {
  const n = 8, out = [];
  for (let k = 1; k <= n; k++) {
    const u = k / n, e = u * u * (3 - 2 * u);
    out.push({ x: Math.round((from.x + (to.x - from.x) * e) * 100) / 100, y: Math.round((from.y + (to.y - from.y) * e) * 100) / 100,
      t: (t0 + (t1 - t0) * u) / L, ...(k < n ? { sitEase: true } : {}) });
  }
  return out;
}
/* 2026-12-02 (BB-SEAT5) 여럿이 앉는 가구(벤치·소파) — 한 가구에 두 사람 이상이 앉으면 자리를 나눠 준다.
   예전엔 둘 다 가구 가운데에 앉아 한 몸으로 겹쳤다(bench: 지은 옆에 앉는다). actor.seatSlot = { seatId, s }
   s = 가구 국부 x(좌석 각 방향) 쪽으로 가운데에서 떨어진 거리(px). 재생(playback 좌석 자세)·3D 자세가 같은 값을 쓴다. */
const SHARED_SEAT = /벤치|소파|bench|sofa|couch/i;
export function slotOffset(seat?: any, actor?: any) {
  const sl = actor && actor.seatSlot;
  if (!sl || !seat || String(sl.seatId) !== String(seat.id) || !(+sl.s)) return null;
  const a = (+seat.angle || 0) * Math.PI / 180;
  return { x: Math.cos(a) * +sl.s, y: Math.sin(a) * +sl.s };
}
/* 기하 계산용 좌석 — 자리를 나눴으면 내 자리 가운데·폭으로 본다(id는 그대로) */
function slotted(seat?: any, actor?: any) {
  const o = slotOffset(seat, actor);
  if (!o) return seat;
  const n = Math.max(2, +(actor.seatSlot.n) || 2);
  return { ...seat, x: (+seat.x || 0) + o.x, y: (+seat.y || 0) + o.y, w: (+seat.w || 20) / n };
}
export function assignSeatSlots(board?: any, options?: any) {
  const opt = options && typeof options === 'object' ? options : {};
  const PX_PER_M = Number.isFinite(+opt.pxPerM) && +opt.pxPerM > 0 ? +opt.pxPerM : 40;
  const state = board || {};
  if (!PI || !Array.isArray(state.actionTimeline) || !Array.isArray(state.items)) return 0;
  const L = Math.max(.001, +opt.cutLen || 1);
  const actors = state.items.filter((it?: any) => it.type === 'actor');
  const bySeat = new Map();
  for (const actor of actors) {
    if (actor.presetBinding) continue;
    const sits = state.actionTimeline.filter((a?: any) => PI.actionActorMatches(a, actor))
      .map((a?: any) => ({ a, r: PI.rangeOf(a, L), target: PI.propForAction(a, state) }))
      .filter((row?: any) => row.target && PI.kindOf(row.target) === 'seat' && PI.verbKind(row.a, 'seat') === 'sit')
      .sort((x?: any, y?: any) => x.r[0] - y.r[0]);
    const seen = new Set();
    for (const row of sits) {
      const id = String(row.target.id);
      if (seen.has(id)) continue; seen.add(id);
      if (!bySeat.has(id)) bySeat.set(id, { seat: row.target, list: [] });
      bySeat.get(id).list.push({ actor, t: row.r[0] });
    }
  }
  let count = 0;
  for (const { seat, list } of bySeat.values()) {
    if (list.length < 2 || !SHARED_SEAT.test(String(seat.kind || seat.name || ''))) continue;
    const w = +seat.w || 0, n = Math.min(list.length, Math.max(2, Math.floor(w / (0.5 * PX_PER_M))));
    if (w < 1.0 * PX_PER_M) continue;
    list.sort((a?: any, b?: any) => a.t - b.t);
    const a = (+seat.angle || 0) * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
    const slots = Array.from({ length: n }, (_?: any, k?: any) => (k - (n - 1) / 2) * w / n);
    /* 나중에 오는 사람이 출발 자리에서 가까운 쪽에 앉게 — 먼저 앉은 사람은 그 반대쪽으로 비켜 앉는다 */
    const free = slots.slice();
    const late = list.slice(1).map((e?: any) => e.actor);
    const startOf = (act?: any) => (Array.isArray(act.path) && act.path.length ? act.path[0] : act);
    const sideOf = (act?: any) => ((+startOf(act).x || 0) - (+seat.x || 0)) * ux + ((+startOf(act).y || 0) - (+seat.y || 0)) * uy;
    const want = late.length ? Math.sign(sideOf(late[0])) || 1 : 1;
    free.sort((p?: any, q?: any) => want * (p - q));   // 먼저 앉은 사람: 나중 사람 반대쪽부터
    const order = list.slice(0, n);
    for (const e of order) {
      const s = e === order[0] ? free.shift() : free.sort((p?: any, q?: any) => Math.abs(p - sideOf(e.actor)) - Math.abs(q - sideOf(e.actor))).shift();
      if (s == null) break;
      const prevS = e.actor.seatSlot && String(e.actor.seatSlot.seatId) === String(seat.id) ? +e.actor.seatSlot.s || 0 : 0;
      e.actor.seatSlot = { seatId: seat.id, s: Math.round(s * 100) / 100, n };
      /* 이미 좌석 가운데에 앉혀 둔 사람(bindSeatedActorSupports)은 자리째 옮긴다 */
      if (String(e.actor.seatId) === String(seat.id) && !(Array.isArray(e.actor.path) && e.actor.path.length)) {
        const dx = ux * (s - prevS), dy = uy * (s - prevS);
        e.actor.x = (+e.actor.x || 0) + dx; e.actor.y = (+e.actor.y || 0) + dy;
        if (Array.isArray(e.actor.keys)) for (const k of e.actor.keys) { k.x = (+k.x || 0) + dx; k.y = (+k.y || 0) + dy; }
      }
      count++;
    }
  }
  return count;
}
export function planSeatApproaches(board?: any, options?: any) {
  const opt = options && typeof options === 'object' ? options : {};
  const PX_PER_M = Number.isFinite(+opt.pxPerM) && +opt.pxPerM > 0 ? +opt.pxPerM : 40;
  const SEAT_FEET_FORWARD_M = Number.isFinite(+opt.seatFeetForwardM) ? +opt.seatFeetForwardM : 0.37;
  const actorCollisionRadius = typeof opt.actorRadius === 'function' ? opt.actorRadius
    : ((it?: any) => Math.max(5, 20 * ((it && it.scale) ?? 1)));
  const state = board || {};
  const len = opt.cutLen;

  if (!PI || !Array.isArray(state.actionTimeline) || !Array.isArray(state.items)) return 0;
  const L = Math.max(.001, +len || 1);
  const SPEED = 1.2 * PX_PER_M;
  let count = 0;
  for (const actor of state.items.filter((it?: any) => it.type === 'actor')) {
    if (Array.isArray(actor.keys) && actor.keys.length >= 2) continue;
    if (actor.ride || actor.vehicle != null || actor.presetBinding) continue;
    const rows = state.actionTimeline.filter((a?: any) => PI.actionActorMatches(a, actor))
      .map((a?: any) => ({ a, r: PI.rangeOf(a, L), target: PI.propForAction(a, state) }))
      .sort((x?: any, y?: any) => x.r[0] - y.r[0]);
    const sit = rows.find((row?: any) => row.target && PI.kindOf(row.target) === 'seat'
      && PI.verbKind(row.a, 'seat') === 'sit');
      if (!sit || sit.r[0] <= 0.05) continue;
    /* 2026-12-02 (BB-SEAT5) 규칙표('intent')가 앉는 문장에서 좌석 앞까지만 그어 둔 동선(앉는 구간 안의 점만, 끝이 좌석
       2m 안)은 걸어가 앉는 동선으로 바꾼다 — 예전엔 동선이 있다고 건너뛰어, 「벤치로 걸어가 지은 옆에 앉는다」에서
       1.5초에 벤치로 순간이동해 지은과 겹쳐 앉았다. 손으로 그린 동선·앞선 비트 동선은 그대로 둔다. */
    if (actor.path && actor.path.length) {
      const last = actor.path[actor.path.length - 1];
      /* 2026-12-03 (BB-SEAT7) 앞 비트 「소파 쪽으로 걸어간다」(규칙표·대본 동선, 끝이 좌석 2m 안) + 다음 비트 「소파에 앉는다」도
         한 번의 걸어가 앉기로 — 예전엔 걸어간 끝이 좌석 앞이 아니라(가구 여유 안이라 길찾기가 비껴 감) 앉는 순간
         소파로 1.8m 순간이동했다(sofa). 출발점 말고 좌석 2m 밖에 들르는 점이 있으면(다른 곳 경유) 그대로 둔다 */
      const near = (q?: any) => Math.hypot((+q.x || 0) - (+sit.target.x || 0), (+q.y || 0) - (+sit.target.y || 0)) <= 2 * PX_PER_M;
      const own = (actor.pathSource === 'intent' || actor.pathSource === 'prompt') && near(last)
        && (actor.path.every((q?: any) => (+q.t || 0) * L >= sit.r[0] - 0.05)
          || (actor.path.every((q?: any) => (+q.t || 0) * L <= sit.r[0] + 0.05) && actor.path.slice(1).every(near)));
      if (!own) continue;
      actor.path = [];
    }
    /* 도착점은 좌석 옆·뒤 가운데 가구에 막히지 않은 곳(가까운 순). 좌석 정면은 대개 테이블 밑이라 쓰지 않는다. */
    const seatP = sit.target, seat = slotted(seatP, actor), ang = (+seat.angle || 0) * Math.PI / 180, co = Math.cos(ang), si = Math.sin(ang);
    const rad = actorCollisionRadius(actor) + 4;
    /* 컴파일 시점이라 재생용 충돌 목록(actorSolidProps) 대신 소품 사각형으로 직접 본다 */
    const inside = (p?: any, pr?: any) => {
      const a = -(+pr.angle || 0) * Math.PI / 180, dx = p.x - (+pr.x || 0), dy = p.y - (+pr.y || 0);
      const lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
      return Math.abs(lx) < (+pr.w || 0) / 2 + rad - 4 && Math.abs(ly) < (+pr.h || 0) / 2 + rad - 4;
    };
    const solids = state.items.filter((pr?: any) => pr.type === 'prop' && pr !== seatP && pr.carriedBy == null
      && !/문|door/i.test(String(pr.kind || '')) && !/창|window/i.test(String(pr.kind || '')));
    /* 앉은 사람이 바라보는 쪽 = 좌석 각 − 90°(actorAtUnresolved 좌석 자세와 같다). 2026-11-29: 예전 후보의
       '앞'(국부 +y)은 실제로는 등받이 뒤였다. 다가갈 자리 = 좌석 양옆 또는 바라보는 쪽 앞. */
    const face = ((+seat.angle || 0) - 90) * Math.PI / 180, fx = Math.cos(face), fy = Math.sin(face);
    /* 2026-11-30 의자를 돌려도 등받이를 뚫고 지나가지 않게: ① 옆쪽 다가갈 자리를 '앉을 때 발 자리'와 같은 높이
       (좌석 앞쪽 옆)에 둬서 마지막엔 의자 앞에서 옆으로 한 걸음만 들어서게 하고 ② 출발점→다가갈 자리 직선이
       의자(몸 반지름만큼 부푼 상자)를 지나면 의자 모서리를 돌아가는 경유점을 넣는다 */
    const sc = Math.abs(+actor.scale || 1) || 1;
    const feet = Math.max((+seat.h || 20) / 2, SEAT_FEET_FORWARD_M * sc * PX_PER_M);
    const hw = (+seat.w || 20) / 2 + rad, hd = (+seat.h || 20) / 2 + rad;
    const toLocal = (q?: any) => { const dx = q.x - (+seat.x || 0), dy = q.y - (+seat.y || 0); return { s: -dx * fy + dy * fx, f: dx * fx + dy * fy }; };
    const toWorld = (sv?: any, fv?: any) => ({ x: Math.round((+seat.x || 0) + fv * fx - sv * fy), y: Math.round((+seat.y || 0) + fv * fy + sv * fx) });
    const hitsSeat = (A?: any, B?: any) => { for (let k = 0; k <= 24; k++) { const u = k / 24, l = toLocal({ x: A.x + (B.x - A.x) * u, y: A.y + (B.y - A.y) * u });
      if (Math.abs(l.s) < hw - 1 && Math.abs(l.f) < hd - 1) return true; } return false; };
    const corners = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, b]: any) => toWorld(a * (hw + 4), b * (hd + 4)));
    const len = (pts?: any) => { let d = 0; for (let k = 1; k < pts.length; k++) d += Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y); return d; };
    const around = (A?: any, B?: any) => {
      if (!hitsSeat(A, B)) return [];
      let best = null;
      const okC = (c?: any) => typeof freeAt !== 'function' || freeAt(c);
      for (let i = 0; i < 4; i++) {
        if (!okC(corners[i])) continue;
        const one = [corners[i]];
        if (!hitsSeat(A, corners[i]) && !hitsSeat(corners[i], B) && (!best || len([A, ...one, B]) < len([A, ...best, B]))) best = one;
        for (const j of [(i + 1) % 4, (i + 3) % 4]) {
          if (!okC(corners[j])) continue;
          const two = [corners[i], corners[j]];
          if (!hitsSeat(A, corners[i]) && !hitsSeat(corners[j], B) && (!best || len([A, ...two, B]) < len([A, ...best, B]))) best = two;
        }
      }
      return best || [];
    };
    const start0 = { x: +actor.x || 0, y: +actor.y || 0 };
    /* 방 벽에 붙은 자리도 못 쓴다(길찾기가 닿지 못해 출발점에 서 있다가 의자를 가로질렀다) */
    const roomR = state.items.find((it?: any) => it.type === 'room');
    const inRoom = (p?: any) => !roomR || (Math.abs(p.x - (+roomR.x || 0)) <= (+roomR.w || 0) / 2 - rad && Math.abs(p.y - (+roomR.y || 0)) <= (+roomR.h || 0) / 2 - rad);
    const freeAt = (p?: any) => inRoom(p) && !solids.some((pr?: any) => inside(p, pr));
    /* 옆자리는 발 자리 높이가 막혔으면(의자를 테이블에 넣어 둔 경우) 좌석 바로 옆으로 물린다 */
    const sideAt = (sgn?: any) => [feet, feet / 2, 0].map((f?: any) => toWorld(sgn * hw, f)).find(freeAt);
    /* 2026-12-03 (BB-SEAT7) 폭 1m 넘는 좌석(소파·벤치)은 옆에서 들어서지 않고 정면에서만 — 옆자리에서 좌석 앞 가장자리를 따라
       걸어 들어와 몸이 소파 팔걸이·방석을 통과했다(sofa). 의자처럼 좁은 좌석만 옆에서 한 걸음 들어선다 */
    const wideSeat = (+seatP.w || 0) >= 1.0 * PX_PER_M;
    /* 소파 앞에 탁자가 있으면(거실) 정면 자리가 막힌다 — 그땐 소파와 탁자 사이 틈 가운데 줄로 옆에서 들어선다
       (사람들도 그렇게 들어가 앉는다). 틈 가운데 = 좌석 앞면에서 min(몸 반지름, 틈/2) 앞 */
    let gapLine = feet;
    if (wideSeat) {
      const h2 = (+seat.h || 20) / 2;
      let obs = Infinity;
      for (let f2 = h2 + 1; f2 <= h2 + 2 * PX_PER_M; f2 += 1) {
        const hit = [-0.4, 0, 0.4].some((k?: any) => { const q = toWorld(k * (+seat.w || 20), f2); return solids.some((pr?: any) => {
          const a = -(+pr.angle || 0) * Math.PI / 180, dx = q.x - (+pr.x || 0), dy = q.y - (+pr.y || 0);
          return Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) < (+pr.w || 0) / 2 && Math.abs(dx * Math.sin(a) + dy * Math.cos(a)) < (+pr.h || 0) / 2; }); });
        if (hit) { obs = f2; break; }
      }
      /* 틈 가운데까지는 가지 않는다 — 발 자리에서 0.12m만 앞(뒤로 물러서는 걸음이 길면 걸음 모양이 앞으로 걷는 모양이라
         발이 끌렸다: 0.25m 물러서기 45cm). 몸 앞뒤 두께(0.15m)만큼만 방석 앞에 서는 셈 */
      gapLine = Math.max(feet, Math.min(h2 + Math.min(rad, (obs - h2) / 2), feet + 0.12 * PX_PER_M));
    }
    const sideAtW = (sgn?: any) => [gapLine, feet].map((f2?: any) => toWorld(sgn * hw, f2)).find(freeAt);
    const pickFront = (from?: any) => (wideSeat ? [toWorld(0, hd), sideAtW(1), sideAtW(-1)] : [toWorld(0, hd), sideAt(1), sideAt(-1)])
      .filter((p?: any) => p && freeAt(p))
      .map((p?: any) => ({ ...p, cost: len([from, ...around(from, p), p]) }))
      .sort((p?: any, q?: any) => p.cost - q.cost)[0];
    let front: any = pickFront(start0);
      if (!front) continue;
    if (Math.hypot((+seat.x || 0) - (+actor.x || 0), (+seat.y || 0) - (+actor.y || 0)) < 4) continue;
    /* 2026-12-01 (BB-WALK5) 「1~9초 테이블을 돌아 맞은편 의자로 걸어가 앉는다」처럼 앉는 문장 안에 걷기가 있으면
       그 구간 동안 걸어가 끝 무렵에 앉는다 — 예전엔 구간 시작(1초)에 0.1초 만에 의자에 도착했다 */
    const selfWalk = sit.r[1] - sit.r[0] >= 2.4 && /걸어|다가|돌아|walks?\b|walking|approach/i.test(PI.actionText(sit.a));
    /* 2026-12-01 (BB-WALK11) 걸을 길이 짧으면 보통 걸음(초속 1m)으로 가서 일찍 앉는다 — 예전엔 늘 구간 끝 1.2초 전에
       도착하게 해서, 「테이블 앞에 서 있다」 자리(1.3m)에서 6초 동안 아주 천천히 걷거나(발 끌림), 그걸 피하려고
       출발 자리를 테이블 동쪽 4m로 옮겼다(around) */
    let arrive = selfWalk ? Math.max(sit.r[0] + 1.2, sit.r[1] - 1.2) : sit.r[0];
    if (selfWalk) {
      let len = Math.hypot(front.x - (+actor.x || 0), front.y - (+actor.y || 0));
      if (typeof opt.routeLength === 'function') {
        try { const d = opt.routeLength({ x: +actor.x || 0, y: +actor.y || 0 }, front, actor, sit.r[0] / L, solids); if (Number.isFinite(d) && d > 0) len = d; } catch (e) {}
      }
      const need = len / PX_PER_M / 0.8 + 2.0;   // 걷기(초속 0.8m) + 좌석 앞 돌아서기·들어서기·앉기 여유 2초 — 1.2초면 좁은 틈에서 서둘러 발이 끌렸다(around 23.8cm)
      arrive = Math.min(arrive, Math.max(sit.r[0] + 1.2, sit.r[0] + need));
    }
    const walk = selfWalk ? { a: sit.a, r: [sit.r[0], arrive], target: sit.target } : rows.find((row?: any) => row.r[0] < arrive - 1e-6 && row !== sit
      && /approach|walk|move|enter|걸어|다가/i.test(PI.verbKind(row.a, row.target && PI.kindOf(row.target)) + ' ' + PI.actionText(row.a)));
    /* 2026-11-29 (BB-WALK1) 글이 '0~4초 걸어온다'인데 자리 배치가 처음부터 좌석 옆에 세웠으면 걸을 거리가 없어
       마지막 0.6초만 움직였다. 걷는 구간을 보통 걸음(1.0m/s, 1.2~3.5m)으로 채울 만큼 뒤에서 출발하게
       방 안 빈 자리(가구·다른 인물과 안 겹치고, 좌석 옆까지 직선이 막히지 않는 곳)로 시작점을 옮긴다. */
    if (walk && arrive - walk.r[0] >= 1.2) {
      const want = Math.min(3.5, Math.max(1.2, 1.0 * (arrive - walk.r[0] - 0.6))) * PX_PER_M;
      const have = Math.hypot(front.x - (+actor.x || 0), front.y - (+actor.y || 0));
      const room = state.items.find((it?: any) => it.type === 'room');
      /* 2026-11-30 마주 앉기로 좌석이 바뀌면 출발점이 너무 멀어(5m를 3초) 걸음이 뛰듯 빨라졌다 — 너무 멀어도 옮긴다 */
      /* 2026-12-02 (BB-WALK14) 대본이 출발 자리를 말했으면(「문 앞에 서 있다」「소파 뒤에 서 있다」) 옮기지 않는다 —
         걷는 시간이 모자라면 BOARD_WALK_TOO_FAST 경고가 대본을 고치라고 알린다 */
      if ((have < want * 0.5 || have > want * 1.3) && room && !actor.startAuthored) {
        const PAD = 0.3 * PX_PER_M;
        const rx0 = (+room.x || 0) - (+room.w || 0) / 2 + PAD, rx1 = (+room.x || 0) + (+room.w || 0) / 2 - PAD;
        const ry0 = (+room.y || 0) - (+room.h || 0) / 2 + PAD, ry1 = (+room.y || 0) + (+room.h || 0) / 2 - PAD;
        const others = state.items.filter((it?: any) => it.type === 'actor' && it !== actor).map((o?: any) => {
          const p0 = Array.isArray(o.path) && o.path.length ? o.path[0] : o; return [+p0.x || 0, +p0.y || 0];
        });
        const blocked = (x?: any, y?: any) => solids.some((pr?: any) => inside({ x, y }, pr));
        const free = (x?: any, y?: any) => x >= rx0 && x <= rx1 && y >= ry0 && y <= ry1 && !blocked(x, y)
          && others.every(([px, py]: any) => Math.hypot(x - px, y - py) >= 0.7 * PX_PER_M);
        const clearLine = (x?: any, y?: any) => { for (let k = 1; k < 12; k++) { const u = k / 12; if (blocked(x + (front.x - x) * u, y + (front.y - y) * u)) return false; } return true; };
        const away = Math.hypot((+actor.x || 0) - front.x, (+actor.y || 0) - front.y) > 1
          ? Math.atan2((+actor.y || 0) - front.y, (+actor.x || 0) - front.x)
          : Math.atan2(front.y - (+seat.y || 0), front.x - (+seat.x || 0));
        /* 실제로 걸을 길(가구를 돌아가는 우회로) 길이로 고른다 — 직선만 보면 테이블을 크게 돌아 2초에 8m(초속 5m)를
           뛰는 시작점이 골렸다. 걷는 시간 동안 초속 0.8~1.4m가 되는 가까운 자리부터. */
        const walkSec = Math.max(0.6, arrive - walk.r[0] - 0.6 - 0.5);
        /* 걸을 길 길이 — 앱은 재생과 같은 우회 길을 넘겨 준다(options.routeLength). 없으면 직선 */
        const routeTn = Math.min(1, (walk.r[0] + arrive) / 2 / L);
        const routeLen = (x?: any, y?: any, to?: any) => {
          if (typeof opt.routeLength !== 'function') return Math.hypot(to.x - x, to.y - y);
          const d = opt.routeLength({ x, y }, to, actor, routeTn, solids);
          return typeof d === 'number' && !Number.isNaN(d) ? d : Math.hypot(to.x - x, to.y - y);
        };
        let spot = null, spotFront = null, best = Infinity;
        for (let r = want; r >= 1.2 * PX_PER_M - 1e-6; r -= 0.3 * PX_PER_M)
          for (let k = 0; k <= 24; k++) {
            const a2 = away + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 12;
            const x = Math.round(front.x + r * Math.cos(a2)), y = Math.round(front.y + r * Math.sin(a2));
            if (!free(x, y)) continue;
            /* 2026-11-30 다가갈 자리는 이 출발점에서 가까운 쪽(좌석 양옆·앞)으로 — 걸을 거리도 그 자리까지로 잰다 */
            const to = pickFront({ x, y }) || front;
            if (Math.hypot(to.x - x, to.y - y) < 1.2 * PX_PER_M - 1e-6) continue;
            const speed = routeLen(x, y, to) / PX_PER_M / walkSec;
            /* 등받이 뒤에서 출발하면 의자를 빙 돌아 마지막에 크게 돈다 — 좌석이 바라보는 쪽·옆 출발을 우선 */
            const behind = (x - (+seat.x || 0)) * fx + (y - (+seat.y || 0)) * fy < -0.3 * PX_PER_M;
            const score = Math.abs(speed - 1.1) + (clearLine(x, y) ? 0 : 0.3) + (behind ? 0.6 : 0);
            if (speed <= 1.5 && score < best) { best = score; spot = { x, y }; spotFront = to; }
          }
        if (spot) { actor.x = spot.x; actor.y = spot.y; actor.walkStartMoved = true;
          /* 2026-11-30 출발점을 옮겼으면 다가갈 자리(좌석 양옆·앞)도 새 출발점에서 가까운 쪽으로 다시 고른다 */
          front = spotFront || front;
          /* 출발할 때 이미 걸어갈 쪽을 보고 서 있게 — 첫 걸음에 몸을 돌리며 발이 끌렸다 */
          actor.angle = Math.round(Math.atan2(front.y - spot.y, front.x - spot.x) * 180 / Math.PI); }
      }
    }
    const dist = Math.hypot(front.x - (+actor.x || 0), front.y - (+actor.y || 0));
    const nearSeat = dist < 8;   // 이미 좌석 옆이면 옮겨 앉는 구간만 만든다
    const depart = Math.max(0, Math.min(arrive - 0.3, walk ? walk.r[0] : arrive - dist / SPEED));
    /* 좌석 옆에 도착한 뒤 → 좌석 앞 가장자리(앉기 직전 서는 자리)까지 걷고 → 마지막 0.6초(운영 자세 섞기 창)에
       뒤로 0.25m 내려앉는다. 2026-11-29: 예전엔 좌석 옆에서 좌석 가운데까지 0.6초에 1m를 미끄러지며 앉았다. */
    /* 앉기 직전 서는 자리 = 앉았을 때 발이 놓일 자리(좌석 가운데에서 앞으로 0.37m). 거기서 0.5초 돌아선 뒤
       0.6초에 엉덩이만 뒤로 내려앉으면 발이 제자리에 있다. */
    /* 2026-11-30 실측: 기본 마네킹이 앉으면 발목이 엉덩이(좌석 가운데)보다 0.37m 앞(키 1.7m 기준). 0.45m로 두면
       앉는 동안 발이 8cm 앞으로 끌려 나갔다 */
    const edge = { x: Math.round((+seat.x || 0) + feet * fx), y: Math.round((+seat.y || 0) + feet * fy) };
    /* 2026-12-03 (BB-SEAT7) 넓은 좌석에 옆에서 들어서면 틈 가운데 줄로 좌석 앞까지 온 뒤 뒤로 한 걸음(발 자리) — 앞 가장자리를
       비스듬히 가로질러 몸이 방석에 반쯤 들어갔다 */
    const gapMid = wideSeat && Math.abs(toLocal(front).s) > 4 ? toWorld(0, gapLine) : null;
    const edgeLen = gapMid ? Math.hypot(gapMid.x - front.x, gapMid.y - front.y) + Math.hypot(edge.x - gapMid.x, edge.y - gapMid.y)
      : Math.hypot(edge.x - front.x, edge.y - front.y);
    const edgeSec = edgeLen / (0.9 * PX_PER_M);
    /* 2026-12-03 (BB-SEAT7) 틈으로 옆에서 들어서 돌아서 앉을 땐(gapMid) 돌아서기 0.5초를 꼭 남긴다 — 앞 비트에 걸어가고 다음 비트에
       앉으면 걷기 비트 안에 다 끝내려다 돌아설 틈이 없어 몸이 홱 돌았다. 모자라면 앉는 비트 안에서 1.5초까지 늦게 앉는다 */
    if (gapMid && !selfWalk) {
      const walkLen = (nearSeat ? 0 : len([{ x: +actor.x || 0, y: +actor.y || 0 }, ...around({ x: +actor.x || 0, y: +actor.y || 0 }, front), front])) / PX_PER_M;
      const need = walkLen / 1.1 + edgeSec + 0.5 + 0.6;
      if (arrive - depart < need) arrive = Math.min(sit.r[1] - 0.5, sit.r[0] + 1.5, depart + need);
    }
    const settle = gapMid ? Math.min(Math.max(0.2, arrive - depart - 0.3), 0.6 + 0.5 + edgeSec)
      : Math.min(Math.max(0.2, (arrive - depart) / 2), 0.6 + 0.5 + edgeSec);
    const sitDown = Math.min(0.6, settle), turnHold = Math.max(0, Math.min(0.5, settle - sitDown - edgeSec));
    /* 출발점(시작점을 옮겼으면 옮긴 자리)에서 다가갈 자리까지 의자를 돌아가는 경유점 — 걷는 시간은 거리 비율로 나눈다 */
    const st0 = { x: +actor.x || 0, y: +actor.y || 0 };
    const via = nearSeat ? [] : around(st0, front);
    const legs = [st0, ...via, front], legLen = len(legs);
    let acc = 0;
    const viaPts = via.map((q?: any, k?: any) => { acc += Math.hypot(q.x - legs[k].x, q.y - legs[k].y);
      return { x: q.x, y: q.y, t: (depart + (arrive - settle - depart) * (legLen > 0 ? acc / legLen : 0)) / L }; });
    actor.path = [{ x: +actor.x || 0, y: +actor.y || 0, t: (nearSeat ? arrive - settle : depart) / L },
      ...viaPts,
      ...(nearSeat ? [] : [{ x: front.x, y: front.y, t: (arrive - settle) / L }]),
      /* 틈 가운데에 와서 좌석을 등지고 돌아선(turnHold) 뒤 뒤로 한 걸음(backStep — 그동안 몸은 좌석 방향을 본다) */
      ...(gapMid && settle - sitDown > 0.05 ? (() => { const tm = arrive - settle + (settle - sitDown - turnHold)
        * Math.hypot(gapMid.x - front.x, gapMid.y - front.y) / Math.max(1, edgeLen);
        return [{ x: gapMid.x, y: gapMid.y, t: tm / L }, ...(turnHold > 0.05 ? [{ x: gapMid.x, y: gapMid.y, t: (tm + turnHold) / L }] : []),
          { x: edge.x, y: edge.y, t: (arrive - sitDown) / L, backStep: true }]; })() : []),
      ...(!gapMid && settle - sitDown > 0.05 ? [{ x: edge.x, y: edge.y, t: (arrive - sitDown - turnHold) / L }] : []),
      ...(!gapMid && turnHold > 0.05 ? [{ x: edge.x, y: edge.y, t: (arrive - sitDown) / L }] : []),
      /* 2026-11-30 (BB-MOV5) 내려앉는 0.6초: 엉덩이 이동을 자세 섞기와 같은 곡선(smoothstep)으로 — 예전엔 엉덩이는
         같은 속도로, 자세는 천천히→빠르게→천천히 바뀌어 그 차이만큼 발이 바닥을 쓸었다(앉기 미끄러짐 20cm 중 16cm) */
      ...sitDownEase(edge, { x: +seat.x || 0, y: +seat.y || 0 }, arrive - sitDown, arrive, L)];
    actor.pathSource = actor.pathSource || 'prompt';
    actor.seatApproach = { seatId: seat.id, arriveSec: arrive, settleSec: +settle.toFixed(3), feet: { x: edge.x, y: edge.y } };
    count++;
  }
  return count;
}


/* 2026-12-01 (BB-MOV7) 앉아 있다가 일어서기 — 컷 시작에 앉아 있던 인물이 일어서서 걸어가면, 예전엔 출발 자리가
   의자가 아니라 자동 배치된 자리(문 앞 등)라 일어서는 순간 그 자리로 순간이동했다(4.7m). 이제 일어서는 0.6초 동안
   좌석 가운데 → 발 자리(앞 0.37m)로 부드럽게 나오고, 그 뒤 원래 동선을 이어 걷는다. */
export function standUpEase(from?: any, to?: any, t0?: any, t1?: any, L?: any) {
  const n = 8, out = [];
  for (let k = 0; k <= n; k++) {
    const u = k / n, e = u * u * (3 - 2 * u);
    out.push({ x: Math.round((from.x + (to.x - from.x) * e) * 100) / 100, y: Math.round((from.y + (to.y - from.y) * e) * 100) / 100,
      t: (t0 + (t1 - t0) * u) / L, ...(k > 0 && k < n ? { standEase: true } : {}) });
  }
  return out;
}
export function planStandUps(board?: any, options?: any) {
  const opt = options && typeof options === 'object' ? options : {};
  const PX_PER_M = Number.isFinite(+opt.pxPerM) && +opt.pxPerM > 0 ? +opt.pxPerM : 40;
  const FEET = Number.isFinite(+opt.seatFeetForwardM) ? +opt.seatFeetForwardM : 0.37;
  const RISE = Number.isFinite(+opt.standSec) ? +opt.standSec : 0.6;
  const state = board || {};
  if (!PI || !Array.isArray(state.actionTimeline) || !Array.isArray(state.items)) return 0;
  const L = Math.max(.001, +opt.cutLen || 1);
  let count = 0;
  for (const actor of state.items.filter((it?: any) => it.type === 'actor')) {
    if (actor.ride || actor.vehicle != null || actor.presetBinding || actor.standUp) continue;
    const rows = state.actionTimeline.filter((a?: any) => PI.actionActorMatches(a, actor))
      .map((a?: any) => ({ a, r: PI.rangeOf(a, L), target: PI.propForAction(a, state) }))
      .sort((x?: any, y?: any) => x.r[0] - y.r[0]);
    const sit = rows.find((row?: any) => row.target && PI.kindOf(row.target) === 'seat' && PI.verbKind(row.a, 'seat') === 'sit');
    if (!sit || sit.r[0] > 0.05) continue;   // 컷 시작부터 앉아 있던 사람만
    const stand = rows.find((row?: any) => row.r[0] > sit.r[0] + 1e-6 && PI.verbKind(row.a, null) === 'stand');
    if (!stand) continue;
    const seatP = sit.target, seat = slotted(seatP, actor), sc = Math.abs(+actor.scale || 1) || 1;
    const face = ((+seat.angle || 0) - 90) * Math.PI / 180, fx = Math.cos(face), fy = Math.sin(face);
    const feet = Math.max((+seat.h || 20) / 2, FEET * sc * PX_PER_M);
    const center = { x: +seat.x || 0, y: +seat.y || 0 };
    /* 일어선 자리 = 앉았을 때 발 자리(앞 0.37m). 다만 앞 가구(의자를 넣어 둔 테이블)와 0.35m는 떨어지게 — 의자를 조금
       빼고 일어서는 셈. 예전엔 테이블 앞면 11cm 앞에 서서, 돌아설 때 손가락이 테이블을 쓸었다 */
    const frontGap = (() => {
      let best = Infinity;
      for (const pr of state.items.filter((q?: any) => q.type === 'prop' && q !== seatP && !/문|door|창|window/i.test(String(q.kind || '')))) {
        for (let d = 0; d <= 1.2 * PX_PER_M; d += 2) {
          const p = { x: center.x + d * fx, y: center.y + d * fy };
          const a = -(+pr.angle || 0) * Math.PI / 180, dx = p.x - (+pr.x || 0), dy = p.y - (+pr.y || 0);
          const lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
          if (Math.abs(lx) <= (+pr.w || 0) / 2 && Math.abs(ly) <= (+pr.h || 0) / 2) { best = Math.min(best, d); break; }
        }
      }
      return best;
    })();
    const standF = Math.max((+seat.h || 20) / 2, Math.min(feet, frontGap - 0.25 * PX_PER_M));
    const edge = { x: Math.round(center.x + standF * fx), y: Math.round(center.y + standF * fy) };
    const t0 = stand.r[0], t1 = t0 + RISE;
    const first = Array.isArray(actor.path) && actor.path.length ? actor.path[0] : null;
    /* 원래 동선의 첫 점은 자동 배치된 출발 자리 — 버리고 발 자리에서 이어 걷는다 */
    let tail = (Array.isArray(actor.path) ? actor.path : []).filter((q?: any) => q !== first && (+q.t || 0) * L > t1 + 1e-6);
    /* 일어선 뒤 의자 옆으로 한 걸음 빠져나온다 — 의자는 대개 테이블에 붙어 있어 앞(테이블)이나 뒤(의자)로는 못 간다.
       다음 목적지에 가까운 쪽 옆. 옆이 막혔으면(벽·가구) 반대쪽, 둘 다 막혔으면 발 자리에서 바로 걷는다. */
    const rad = 20 * sc + 4;
    const hw = (+seat.w || 20) / 2 + rad;
    const room = state.items.find((it?: any) => it.type === 'room');
    const solids = state.items.filter((pr?: any) => pr.type === 'prop' && pr !== seatP && !/문|door|창|window/i.test(String(pr.kind || '')));
    const inside = (p?: any, pr?: any) => {
      const a = -(+pr.angle || 0) * Math.PI / 180, dx = p.x - (+pr.x || 0), dy = p.y - (+pr.y || 0);
      const lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
      return Math.abs(lx) < (+pr.w || 0) / 2 + rad - 4 && Math.abs(ly) < (+pr.h || 0) / 2 + rad - 4;
    };
    const inRoom = (p?: any) => !room || (Math.abs(p.x - (+room.x || 0)) <= (+room.w || 0) / 2 - rad && Math.abs(p.y - (+room.y || 0)) <= (+room.h || 0) / 2 - rad);
    const freeAt = (p?: any) => inRoom(p) && !solids.some((pr?: any) => inside(p, pr));
    /* 2026-12-01 (BB-MOV9) 일어서며 의자를 뒤로 0.3m 빼고, 선 자리에서 옆으로 곧장 한 걸음 — 예전엔 의자 앞에서
       의자 옆구리(좌판 가운데 줄)로 비스듬히 나가 몸통·왼손이 의자 등받이를 뚫었다. 의자를 뺄 자리가 없거나
       이미 움직이는 의자면 예전 방식. */
    const bodyR = 0.25 * sc * PX_PER_M;
    const backM = 0.3 * PX_PER_M;
    const chairTo = { x: Math.round(center.x - backM * fx), y: Math.round(center.y - backM * fy) };
    const chairFree = seat === seatP && !(Array.isArray(seat.keys) && seat.keys.length) && !(Array.isArray(seat.path) && seat.path.length)
      && (!room || inRoom(chairTo)) && !solids.some((pr?: any) => {
        const a = -(+pr.angle || 0) * Math.PI / 180, dx = chairTo.x - (+pr.x || 0), dy = chairTo.y - (+pr.y || 0);
        const lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
        return Math.abs(lx) < (+pr.w || 0) / 2 + (+seat.w || 20) / 2 && Math.abs(ly) < (+pr.h || 0) / 2 + (+seat.h || 20) / 2;
      });
    const hwStep = (+seat.w || 20) / 2 + bodyR + 0.1 * PX_PER_M;
    const freeStep = (p?: any) => inRoom(p) && !solids.some((pr?: any) => {
      const a = -(+pr.angle || 0) * Math.PI / 180, dx = p.x - (+pr.x || 0), dy = p.y - (+pr.y || 0);
      const lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
      return Math.abs(lx) < (+pr.w || 0) / 2 + bodyR && Math.abs(ly) < (+pr.h || 0) / 2 + bodyR - 2;
    });
    const sideStep = (sgn?: any) => { const p = { x: Math.round(edge.x - sgn * hwStep * fy), y: Math.round(edge.y + sgn * hwStep * fx) }; return freeStep(p) ? p : null; };
    const side = (sgn?: any) => (chairFree && sideStep(sgn))
      || [feet, feet / 2, 0].map((f?: any) => ({ x: Math.round(center.x + f * fx - sgn * hw * fy), y: Math.round(center.y + f * fy + sgn * hw * fx) })).find(freeAt);
    const goal = tail.length ? tail[0] : null;
    const exits = [side(1), side(-1)].filter(Boolean)
      .sort((a?: any, b?: any) => goal ? Math.hypot(a.x - goal.x, a.y - goal.y) - Math.hypot(b.x - goal.x, b.y - goal.y) : 0);
    let exit = exits[0] || null;
    /* 2026-12-01 빠져나온 자리→다음 목적지 직선이 테이블 같은 고체(재생 길찾기 여유 = 몸 반지름+2px)에 걸리면
       그 여유 밖까지 옆걸음을 늘린다(최대 1.2m) — 예전엔 여유 안에 서서 길찾기가 뒤로 물러났다 앞으로 꺾어
       standup(북쪽 문)에서 155cm/s 미끄러졌다 */
    if (exit && goal) {
      const padP = (typeof (globalThis as any).actorCollisionRadius === 'function' ? (globalThis as any).actorCollisionRadius(actor) : 20 * sc) + 2;
      const inPad = (p?: any, pd?: any) => solids.some((pr?: any) => pr !== seat && String(pr.id) !== String(seat.id) && (() => {
        const a = -(+pr.angle || 0) * Math.PI / 180, dx = p.x - (+pr.x || 0), dy = p.y - (+pr.y || 0);
        const lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
        return Math.abs(lx) < (+pr.w || 0) / 2 + pd && Math.abs(ly) < (+pr.h || 0) / 2 + pd;
      })());   // 자기 의자는 뒤로 빼므로 빼고 본다
      /* 직선이 가구 몸통(+몸 반지름)을 지나는지 — 출발점은 늘 테이블 여유 안이라 처음 10%는 빼고 본다 */
      const segHit = (A?: any, B?: any) => { for (let k = 2; k <= 20; k++) { const u = k / 20; if (inPad({ x: A.x + (B.x - A.x) * u, y: A.y + (B.y - A.y) * u }, bodyR + 4)) return true; } return false; };
      if (segHit(exit, goal)) {
        const clear = (A?: any, B?: any) => !segHit(A, B) && !inPad(A, padP - 1);
        const L0 = Math.hypot(exit.x - edge.x, exit.y - edge.y) || 1, ux = (exit.x - edge.x) / L0, uy = (exit.y - edge.y) / L0;
        for (let d = L0 + 4; d <= L0 + 1.2 * PX_PER_M; d += 4) {
          const q = { x: Math.round(edge.x + ux * d), y: Math.round(edge.y + uy * d) };
          if (!freeStep(q)) break;
          if (clear(q, goal)) { exit = q; break; }
        }
      }
    }
    const stepSec = exit ? Math.max(0.5, Math.hypot(exit.x - edge.x, exit.y - edge.y) / (0.8 * PX_PER_M)) : 0;
    /* 일어선 뒤 빠져나갈 쪽으로 제자리에서 돌아설 시간(각도 비례 0.35~0.8초), 그리고 대본의 다음 이동 비트가
       늦게 시작하면 그때까지 선 채로 기다린다(예전엔 일어서자마자 0.3초에 90°를 돌며 걸어 발이 끌렸다) */
    const exitHd = exit ? Math.atan2(exit.y - edge.y, exit.x - edge.x) : face;
    const turnDeg = Math.abs((((exitHd - face) * 180 / Math.PI) + 540) % 360 - 180);
    const turnSec = exit ? Math.max(0.35, Math.min(0.8, turnDeg / 180 * 1.2)) : 0;
    const nextMove = rows.find((row?: any) => row.r[0] > t0 + 1e-6 && row !== stand && PI.verbKind(row.a, null) !== 'stand'
      && PI.verbKind(row.a, row.target && PI.kindOf(row.target)) !== 'sit');
    const go = Math.max(t1 + turnSec, nextMove ? Math.min(nextMove.r[0], t1 + 2) : t1 + turnSec);
    const tExit = go + stepSec;
    /* 빠져나온 뒤 남은 동선 — 원래 시각이 빠듯하면(옆으로 나오느라 늦어졌으면) 보통 걸음(1.1m/s)으로 늦춘다 */
    /* 옆으로 빠져나온 자리에서 다음 목적지로 꺾을 때 모퉁이를 둥글게(최대 0.35m) — 제자리에서 90° 홱 돌며 발이 끌렸다 */
    let corner = null;
    if (exit && goal) {
      const L1 = Math.hypot(exit.x - edge.x, exit.y - edge.y), L2 = Math.hypot(goal.x - exit.x, goal.y - exit.y);
      if (L1 > 1 && L2 > 1) {
        const d1 = { x: (exit.x - edge.x) / L1, y: (exit.y - edge.y) / L1 }, d2 = { x: (goal.x - exit.x) / L2, y: (goal.y - exit.y) / L2 };
        const turn = Math.acos(Math.max(-1, Math.min(1, d1.x * d2.x + d1.y * d2.y)));
        if (turn > 0.5) {
          const r = Math.min(0.35 * PX_PER_M, 0.45 * L1, 0.45 * L2);
          const A = { x: Math.round(exit.x - d1.x * r), y: Math.round(exit.y - d1.y * r) };
          const B = { x: Math.round(exit.x + d2.x * r), y: Math.round(exit.y + d2.y * r) };
          const M = { x: Math.round((A.x + 2 * exit.x + B.x) / 4), y: Math.round((A.y + 2 * exit.y + B.y) / 4) };
          const tA = tExit - stepSec * r / L1;
          const arc = Math.hypot(M.x - A.x, M.y - A.y) + Math.hypot(B.x - M.x, B.y - M.y);
          const v = 0.7 * PX_PER_M;   // 꺾는 동안은 조금 느리게
          /* 2026-12-01 모퉁이 경유점(M·B)이 테이블 같은 고체에 걸리면 둥글리지 않는다 — 재생 길찾기가 B를 피해
             0.1초 만에 25px 우회해 758cm/s로 미끄러졌다(standup: 북쪽 문으로 테이블을 돌아 나갈 때) */
          if (freeStep(M) && freeStep(B)) corner = { A, M, B, tA, tM: tA + Math.hypot(M.x - A.x, M.y - A.y) / v, tB: tA + arc / v };
        }
      }
    }
    if (exit) {
      const from = corner ? corner.B : exit, out = [];
      let prev = from, tPrev = corner ? corner.tB : tExit;
      for (const q of (goal ? (Array.isArray(actor.path) ? actor.path : []).filter((q?: any) => q !== first && (+q.t || 0) * L > t1 + 1e-6) : [])) {
        const need = tPrev + Math.hypot(q.x - prev.x, q.y - prev.y) / (1.1 * PX_PER_M);
        const tq = Math.max((+q.t || 0) * L, need);
        out.push({ ...q, t: Math.min(L, tq) / L });
        prev = q; tPrev = tq;
      }
      tail = out;
    }
    actor.x = edge.x; actor.y = edge.y;
    actor.path = [...standUpEase(center, edge, t0, t1, L),
      ...(exit && go > t1 + 0.05 ? [{ x: edge.x, y: edge.y, t: go / L }] : []),
      ...(corner ? [{ x: corner.A.x, y: corner.A.y, t: corner.tA / L }, { x: corner.M.x, y: corner.M.y, t: Math.min(L, corner.tM) / L }, { x: corner.B.x, y: corner.B.y, t: Math.min(L, corner.tB) / L }]
        : exit ? [{ x: exit.x, y: exit.y, t: tExit / L }] : []), ...tail];
    if (actor.path.length < 2) actor.path = [];
    actor.pathSource = actor.pathSource || 'prompt';
    const pushed = !!(exit && chairFree && Math.abs((exit.x - edge.x) * fx + (exit.y - edge.y) * fy) < 1.5);
    if (pushed) {
      const ang = +seat.angle || 0;
      seat.keys = [{ t: t0 / L, x: center.x, y: center.y, angle: ang }, { t: t1 / L, x: chairTo.x, y: chairTo.y, angle: ang }];
      seat.keyInterp = 'smooth';
    }
    actor.standUp = { seatId: seat.id, standSec: t0, riseSec: RISE, feet: edge, exit, clearSec: exit ? tExit : t1, chairPushed: pushed ? chairTo : null };
    /* 처음 상태가 '앉아 있다'로 남으면 동선이 끝난 뒤 그 자리(바닥)에 다시 앉았다 — 일어선 뒤 기본 자세는 서기 */
    if (/앉|걸터|sit|seated/i.test(String(actor.pose || ''))) actor.pose = '서다';
    count++;
  }
  return count;
}
