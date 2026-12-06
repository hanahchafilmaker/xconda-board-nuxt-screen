/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* ============================================================
   js/prompt/furniture-counts.js — 글에 적힌 가구 개수로 장소 기본 세트 줄이기 (2026-11-30)
   ------------------------------------------------------------
   auto-placement-commit.js 에서 떼어 냈다 — 화면·보드 상태(state)를 쓰지 않는 순수 계산이라
   공용 꾸러미(packages/blocking-core)로 운영(Vue)에서도 그대로 불러 쓴다.
   ============================================================ */
/* 글에 적힌 가구 개수 — 한국어 수사·숫자·영어. 장면 설명 줄(SCENE CONTEXT 등)만 보면 좋지만 머리글 형식이 여러 가지라
   원문 전체에서 '가구 이름 + 개수' 꼴만 찾는다(「의자에 앉는다」처럼 개수 없는 언급은 세지 않는다). */
export function presetFurnitureCounts(raw?: any) {
  const NUM: Record<string, number> = { '하나': 1, '한': 1, '둘': 2, '두': 2, '셋': 3, '세': 3, '넷': 4, '네': 4, '다섯': 5,
    one: 1, a: 1, an: 1, single: 1, two: 2, three: 3, four: 4, five: 5 };
  const KIND: any[] = [['테이블', /테이블|탁자|식탁/, /\btables?\b/i], ['의자', /의자/, /\bchairs?\b/i], ['책상', /책상/, /\bdesks?\b/i],
    ['소파', /소파/, /\bsofas?\b|\bcouch(?:es)?\b/i], ['벤치', /벤치/, /\bbench(?:es)?\b/i],
    /* 2026-12-01 (BB-SET2) 책장·침대·선반도 센다 — 「책장 두 개가 마주 서 있다」 */
    ['책장', /책장|서가/, /\bbookshel(?:f|ves)\b|\bbookcases?\b/i], ['침대', /침대/, /\bbeds?\b/i], ['선반', /선반/, /\bshel(?:f|ves)\b/i]];
  const out = new Map();
  const text = String(raw || '');
  for (const [kind, ko, en] of KIND) {
    const koRe = new RegExp('(?:' + ko.source + ')\\s*(?:이|가|은|는)?\\s*(?:(하나|둘|셋|넷|다섯)(?=[와과만이가,.\\s]|$)|(한|두|세|네|\\d+)\\s*(?:개|대))', 'g');
    const enRe = new RegExp('\\b(one|a|an|single|two|three|four|five|\\d+)\\s+(?:\\w+\\s+)?(?:' + en.source.replace(/\\b/g, '') + ')', 'gi');
    let m;
    while ((m = koRe.exec(text))) { const w = m[1] || m[2]; const v = NUM[w] || +w; if (v > 0 && v < 20) { out.set(kind, v); break; } }
    if (!out.has(kind)) while ((m = enRe.exec(text))) {
      const w = m[1].toLowerCase(); if ((w === 'a' || w === 'an') && !/\b(?:and|with)\b/i.test(text.slice(m.index, m.index + 80))) continue;
      const v = NUM[w] || +w; if (v > 0 && v < 20) { out.set(kind, v); break; }
    }
  }
  return out;
}
/* 기본 세트에서 개수만큼 남긴다 — 테이블은 앞에서부터, 의자는 남긴 테이블에 딸린 것부터 */
export function trimPresetToCounts(preset?: any, counts?: any) {
  const rows = (preset || []).map((row?: any, i?: any) => ({ row, i, kind: row[0] }));
  const keep = new Set(rows.map((r?: any) => r.i));
  const tableKinds = ['테이블', '책상'];
  for (const tk of tableKinds) {
    if (!counts.has(tk)) continue;
    const list = rows.filter((r?: any) => r.kind === tk);
    list.slice(counts.get(tk)).forEach((r?: any) => keep.delete(r.i));
  }
  const keptTables = rows.filter((r?: any) => tableKinds.includes(r.kind) && keep.has(r.i));
  for (const ck of ['의자', '소파', '벤치']) {
    if (!counts.has(ck)) {
      /* 의자 개수를 안 말했어도 테이블을 줄였으면 없어진 테이블에 딸린 의자는 뺀다 */
      if (ck === '의자' && tableKinds.some((tk?: any) => counts.has(tk))) {
        for (const r of rows.filter((q?: any) => q.kind === ck)) {
          const near = rows.filter((q?: any) => tableKinds.includes(q.kind)).sort((a?: any, b?: any) => Math.hypot(a.row[1] - r.row[1], a.row[2] - r.row[2]) - Math.hypot(b.row[1] - r.row[1], b.row[2] - r.row[2]))[0];
          if (near && !keep.has(near.i)) keep.delete(r.i);
        }
      }
      continue;
    }
    const dist = (r?: any) => keptTables.length ? Math.min(...keptTables.map((t?: any) => Math.hypot(t.row[1] - r.row[1], t.row[2] - r.row[2]))) : 0;
    const list = rows.filter((r?: any) => r.kind === ck).sort((a?: any, b?: any) => dist(a) - dist(b) || a.i - b.i);
    list.slice(counts.get(ck)).forEach((r?: any) => keep.delete(r.i));
  }
  const out = rows.filter((r?: any) => keep.has(r.i)).map((r?: any) => r.row);
  /* 2026-12-01 (BB-SET1) 글이 말한 의자 수가 기본 세트보다 많으면(식당 기본 세트는 테이블 1·의자 1) 남긴 테이블의
     반대편에 마주 보게 더한다 — 예전엔 「테이블 하나와 의자 두 개」에서 의자가 하나뿐이라 '맞은편 의자로' 갈 데가 없었다 */
  if (counts.has('의자')) {
    const tables = out.filter((r?: any) => tableKinds.includes(r[0]));
    let chairs = out.filter((r?: any) => r[0] === '의자');
    for (let guard = 0; chairs.length < counts.get('의자') && tables.length && guard < 8; guard++) {
      let added = null;
      for (const c of chairs.length ? chairs : []) {
        const t = tables.slice().sort((a?: any, b?: any) => Math.hypot(a[1] - c[1], a[2] - c[2]) - Math.hypot(b[1] - c[1], b[2] - c[2]))[0];
        const m = [c[0], 2 * t[1] - c[1], 2 * t[2] - c[2], ((+c[3] || 0) + 180) % 360];
        if (!out.some((r?: any) => r[0] === '의자' && Math.hypot(r[1] - m[1], r[2] - m[2]) < 20)) { added = m; break; }
      }
      if (!added) { const t = tables[0]; added = ['의자', t[1], t[2] + 40 + 20 * guard, 180]; }
      out.push(added); chairs = out.filter((r?: any) => r[0] === '의자');
    }
  }
  return out;
}
