/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* ============================================================
   js/core/walk-pace.js — 너무 빠른 걷기 늦추기 (2026-11-30 actor-physics.js 에서 분리)
   ------------------------------------------------------------
   컴파일러가 직선 거리로 도착 시각을 정해, 가구를 돌아가는 실제 길로는 초속 2.4m로 뛰는 구간이 생겼다
   ('3~5초 걸어간다' → 1초 만에 도착). 실제 우회 길이로 초속 1.5m를 넘으면, 도착 뒤 제자리에 서 있는 시간 안에서
   (그 대본 줄이 끝나기 전까지) 도착을 늦춰 초속 1.2m에 맞춘다.
   보드 전역 상태·화면을 쓰지 않는다 — 보드({ items, beats })와 옵션을 넘겨받아 인물 path 의 t 를 고친다.
   옵션: cutLen(초) · pxPerM(기본 40) · routePoints(actor)→[{x,y,t}] (재생과 같은 우회 길; 없으면 직선)
   반환: 늦춘 인물 수
   ============================================================ */
export function planStretchFastWalks(board?: any, options?: any) {
  const opt = options && typeof options === 'object' ? options : {};
  const PX_PER_M = Number.isFinite(+opt.pxPerM) && +opt.pxPerM > 0 ? +opt.pxPerM : 40;
  const state = board || {};
  if (!Array.isArray(state.items)) return 0;
  const L = Math.max(.001, +opt.cutLen || 1);
  const beats = Array.isArray(state.beats) ? state.beats : [];
  const beatEnd = (sec?: any) => { const b = beats.find((q?: any) => +q.start <= sec + 1e-6 && sec < +q.end - 1e-6); return b ? +b.end : L; };
  let count = 0;
  for (const actor of state.items.filter((it?: any) => it.type === 'actor')) {
    const path = Array.isArray(actor.path) ? actor.path : null;
    if (!path || !path.length || !path.every((q?: any) => Number.isFinite(+q.t)) || actor.ride || actor.seatApproach || actor.standUp) continue;
    const pts = [{ x: +actor.x || 0, y: +actor.y || 0, t: 0 }, ...path.map((q?: any) => ({ ...q }))].sort((a?: any, b?: any) => a.t - b.t);
    /* 재생과 같은 우회 길로 구간 길이를 잰다 — 앱이 넘겨 준다 */
    let rp = null;
    if (typeof opt.routePoints === 'function') { try { rp = opt.routePoints(actor); } catch (e) { rp = null; } }
    let changed = false;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const dPx = Math.hypot(b.x - a.x, b.y - a.y);
      if (dPx < 1 || !(b.t > a.t)) continue;
      let routePx = dPx;
      if (Array.isArray(rp)) {
        let acc = 0;
        for (let k = 1; k < rp.length; k++) if (rp[k].t > a.t + 1e-6 && rp[k].t <= b.t + 1e-6) acc += Math.hypot(rp[k].x - rp[k - 1].x, rp[k].y - rp[k - 1].y);
        if (acc > 0) routePx = Math.max(dPx, acc);
      }
      const sec = (b.t - a.t) * L, mps = routePx / PX_PER_M / sec;
      if (mps <= 1.5) continue;
      /* 도착 뒤 다음 출발(또는 컷 끝)까지 서 있는 시간, 그리고 이 걷기가 들어 있는 대본 줄의 끝 */
      const next = pts[i + 1], holdUntil = next && Math.hypot(next.x - b.x, next.y - b.y) < 1 ? next.t * L : (next ? b.t * L : L);
      const limit = Math.min(holdUntil, Math.max(b.t * L, beatEnd(a.t * L)));
      const want = a.t * L + routePx / PX_PER_M / 1.2;
      const newEnd = Math.min(limit, want);
      if (newEnd > b.t * L + 0.05) { b.t = newEnd / L; changed = true; }
    }
    if (changed) {
      const src = path.map((q?: any) => q);
      actor.path = pts.slice(1).map((q?: any, k?: any) => ({ ...src[k], ...q }));
      actor.walkStretched = true; count++;
    }
  }
  return count;
}
