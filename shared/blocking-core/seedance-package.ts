/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* NOTE: only the prompt/header helpers are ported (up to promptForSource).
   Catalog/package assembly (catalogByTag/resolveReferences/packageFiles/
   cutTimeRange/buildCutPackages/cutCountOf/reportLines) is NOT ported. */
/* ============================================================
   js/video/seedance-package.js — 컷 단위 SeaDance 패키지 (2단계)
   ------------------------------------------------------------
   목적:
   `seedance-request.js`(1단계)가 **한 컷의 요청 본문**을 만든다면, 이 파일은
   **여러 컷을 각각 하나의 패키지로 떼어낸다** — 컷 1개 = 요청 JSON 1개 +
   프레임 2장 + 클립 1개. 지금은 손으로 모아야 하는 것을 한 번에 묶는다.

   1단계 실측이 남긴 두 구멍을 여기서 막는다:

   ① **절대 마스터 시간** — 컴파일된 프롬프트의 시간은 씬 전체 기준이다
      (`From 7s to 12s`). 그 컷만 5초로 생성하면 지시가 프레임 밖이다.
      → 컷 시작만큼 빼서 컷 로컬로 재기준한다(`From 0s to 5s`).

   ② **헤더 유실** — 컷만 떼면 `Reference bindings:` 헤더가 사라져
      프롬프트가 `@Image1` 을 안 쓰는 것처럼 보인다(REFERENCE_TAG_UNUSED).
      → 헤더를 컷 앞에 다시 붙이되, **그 컷이 쓰는 태그의 줄만** 남긴다
        (프롬프트가 언급한 태그 ∪ 첨부에 성공한 태그). 안 그러면 반대 사고가 난다 —
        안 붙인 `@Image2`·`@Audio1` 을 헤더가 언급해 REFERENCE_TAG_UNBOUND
        (= 모델이 엉뚱한 슬롯을 찾음)로 막힌다. 파일을 못 찾아 첨부하지 못한
        태그라도 프롬프트가 언급했으면 남긴다 — 사람이 "어느 태그에 어떤 파일을
        올려야 하는지" 를 그 오류와 함께 봐야 하기 때문이다.
        뺀 줄은 조용히 사라지지 않고 `REFERENCE_HEADER_TRIMMED` 로 보고한다.

   이 모듈이 지키는 계약:
     · **첨부는 프롬프트가 결정한다** — 컷 프롬프트가 `@ImageN` 을 쓰면 그 태그를
       카탈로그에서 찾아 붙인다. 안 쓰는 레퍼런스는 붙이지 않는다(자리 낭비·오지시).
     · **애매하면 멈춘다** — 한 태그를 두 자산이 선언하면(예제의 `office` /
       `office_plate` 둘 다 `@Image2`) 임의로 고르지 않고 그 컷을 막는다.
     · **레퍼런스 번호 = 패스 순서** — 정렬은 `seedance-request.js` 가 소유한다.
       여기서는 태그를 모으기만 한다.
     · **프레임이 없으면 패키지가 아니다** — 첫·끝 프레임이 빠진 자리를 `required`
       로 표시하고 그 컷을 실패로 보고한다. 프리비즈 클립(타이밍 채널)이 비면
       실패까지는 아니지만 `PACKAGE_PREVIZ_MISSING` 경고로 남는다 — 타이밍을
       문장에만 의존한다는 사실이 조용히 넘어가면 안 된다.

   의존성: `seedance-request.js`(요청 본문 조립)만 쓴다. 전역 없음
   (Node/CommonJS 양쪽 지원). DOM 접근 없음 — 파일 쓰기는 `files[]` 서술까지다.
   ============================================================ */
import * as req from './seedance-request.ts'

/* ============================================================
 js/video/seedance-package.js — 컷 단위 SeaDance 패키지 (2단계)
 ------------------------------------------------------------
 목적:
 `seedance-request.js`(1단계)가 **한 컷의 요청 본문**을 만든다면, 이 파일은
 **여러 컷을 각각 하나의 패키지로 떼어낸다** — 컷 1개 = 요청 JSON 1개 +
 프레임 2장 + 클립 1개. 지금은 손으로 모아야 하는 것을 한 번에 묶는다.

 1단계 실측이 남긴 두 구멍을 여기서 막는다:

 ① **절대 마스터 시간** — 컴파일된 프롬프트의 시간은 씬 전체 기준이다
    (`From 7s to 12s`). 그 컷만 5초로 생성하면 지시가 프레임 밖이다.
    → 컷 시작만큼 빼서 컷 로컬로 재기준한다(`From 0s to 5s`).

 ② **헤더 유실** — 컷만 떼면 `Reference bindings:` 헤더가 사라져
    프롬프트가 `@Image1` 을 안 쓰는 것처럼 보인다(REFERENCE_TAG_UNUSED).
    → 헤더를 컷 앞에 다시 붙이되, **그 컷이 쓰는 태그의 줄만** 남긴다
      (프롬프트가 언급한 태그 ∪ 첨부에 성공한 태그). 안 그러면 반대 사고가 난다 —
      안 붙인 `@Image2`·`@Audio1` 을 헤더가 언급해 REFERENCE_TAG_UNBOUND
      (= 모델이 엉뚱한 슬롯을 찾음)로 막힌다. 파일을 못 찾아 첨부하지 못한
      태그라도 프롬프트가 언급했으면 남긴다 — 사람이 "어느 태그에 어떤 파일을
      올려야 하는지" 를 그 오류와 함께 봐야 하기 때문이다.
      뺀 줄은 조용히 사라지지 않고 `REFERENCE_HEADER_TRIMMED` 로 보고한다.

 이 모듈이 지키는 계약:
   · **첨부는 프롬프트가 결정한다** — 컷 프롬프트가 `@ImageN` 을 쓰면 그 태그를
     카탈로그에서 찾아 붙인다. 안 쓰는 레퍼런스는 붙이지 않는다(자리 낭비·오지시).
   · **애매하면 멈춘다** — 한 태그를 두 자산이 선언하면(예제의 `office` /
     `office_plate` 둘 다 `@Image2`) 임의로 고르지 않고 그 컷을 막는다.
   · **레퍼런스 번호 = 패스 순서** — 정렬은 `seedance-request.js` 가 소유한다.
     여기서는 태그를 모으기만 한다.
   · **프레임이 없으면 패키지가 아니다** — 첫·끝 프레임이 빠진 자리를 `required`
     로 표시하고 그 컷을 실패로 보고한다. 프리비즈 클립(타이밍 채널)이 비면
     실패까지는 아니지만 `PACKAGE_PREVIZ_MISSING` 경고로 남는다 — 타이밍을
     문장에만 의존한다는 사실이 조용히 넘어가면 안 된다.

 의존성: `seedance-request.js`(요청 본문 조립)만 쓴다. 전역 없음
 (Node/CommonJS 양쪽 지원). DOM 접근 없음 — 파일 쓰기는 `files[]` 서술까지다.
 ============================================================ */

const PACKAGE_VERSION = 'XCONDA_SEEDANCE_PACKAGE_v1';
const HEADER_PREFIX = 'Reference bindings:';
const HEADER_TAG = /→\s*(@(?:Image|Video|Audio)\s*\d+)/i;
/* 프롬프트 복사 시 선택할 입력 구성. CLI preflight 의 T0/F1/V1/R1/ALL 과 같은
   계약이며, 선택에 따라 프롬프트의 태그·참조 지시도 함께 맞춘다. */
export const PROMPT_SOURCE_ARMS: Record<string, { frames: boolean; references: boolean; previz: boolean; ko: string; en: string }> = Object.freeze({
  T0: Object.freeze({ frames: false, references: false, previz: false,
    ko: '텍스트만 (베이스라인)', en: 'Text only (baseline)' }),
  F1: Object.freeze({ frames: true, references: false, previz: false,
    ko: '첫·끝 프레임 쌍', en: 'First/last frame pair' }),
  V1: Object.freeze({ frames: false, references: false, previz: true,
    ko: '무채색 프리비즈 (타이밍)', en: 'Greyscale previz (timing)' }),
  R1: Object.freeze({ frames: false, references: true, previz: false,
    ko: '이미지·영상 레퍼런스', en: 'Image/video references' }),
  ALL: Object.freeze({ frames: true, references: true, previz: true,
    ko: '전체 소스 (운용 구성)', en: 'All sources (production setup)' })
});
/* 컴파일러가 찍는 두 가지 시간 표기 (video_ir_prompt_compiler.js formatTime):
     영어  From 7s to 12s: 이현우 walks…
     한국어 7–12초: 이현우가 걷는다            (en dash U+2013) */
const TIME_EN = /\bFrom\s+(\d+(?:\.\d+)?)\s*s\s+to\s+(\d+(?:\.\d+)?)\s*s/gi;
const TIME_KO = /(\d+(?:\.\d+)?)\s*(?:–|—|~)\s*(\d+(?:\.\d+)?)\s*초/g;
const KIND_BY_SLOT: Record<string, string> = { Image: 'image', Video: 'video', Audio: 'audio' };

/* ---------- 소형 헬퍼 ---------- */
function text(value?: any) { return value == null ? '' : String(value).trim(); }
function finite(value?: any, fallback?: any) {
  return value !== null && value !== '' && Number.isFinite(+value) ? +value : fallback;
}
/** 5 → '5', 5.5 → '5.5', 5.04 → '5.04' (컴파일러 formatTime 과 같은 눈금) */
function formatSeconds(value?: any) {
  return Number(value).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}
/** '@video1' → '@Video1' — 표기가 달라도 같은 태그로 본다 */
function normalizeTag(value?: any) {
  const m = text(value).match(/^@(Image|Video|Audio)\s*(\d+)$/i);
  if (!m) return text(value);
  const slot = m[1][0].toUpperCase() + m[1].slice(1).toLowerCase();
  return '@' + slot + Number(m[2]);
}
function kindOfTag(tag?: any) {
  const m = normalizeTag(tag).match(/^@(Image|Video|Audio)\d+$/);
  return m ? KIND_BY_SLOT[m[1]] : null;
}
/** 자산 입력(문자열 경로 · {url} · {path} · {dataUri})에서 '사람이 아는 위치'를 뽑는다. */
function assetPath(asset?: any) {
  if (asset == null) return null;
  if (typeof asset === 'string') return text(asset) || null;
  if (typeof asset !== 'object') return null;
  return text(asset.path || asset.url || asset.dataUri) || null;
}
function assetPresent(asset?: any) {
  if (asset == null) return false;
  if (typeof asset === 'string') return Boolean(text(asset));
  if (typeof asset !== 'object') return false;
  return Boolean(text(asset.url || asset.dataUri || asset.path));
}

/* ---------- ① 시간 재기준 ---------- */
/** 절대 마스터 시간 표기를 컷 시작 기준으로 옮긴다.
    offsetSec = 컷의 시작 시각(초). 반환값의 text 가 새 프롬프트이고,
    clamped 는 컷 시작보다 앞선 시각이 0으로 잘린 횟수다(경고로 보고한다). */
export function rebasePromptTimes(prompt?: any, offsetSec?: any) {
  const offset = finite(offsetSec, 0);
  const source = text(prompt);
  if (!source || !offset) return { text: source, offsetSec: offset, rebased: 0, clamped: 0 };
  let rebased = 0, clamped = 0;
  const move = (value?: any) => {
    const next = value - offset;
    if (next < -0.0005) clamped++;
    return Math.max(0, Math.round(next * 1000) / 1000);
  };
  const en = new RegExp(TIME_EN.source, 'gi');
  const ko = new RegExp(TIME_KO.source, 'g');
  let out = source.replace(en, (match?: any, a?: any, b?: any) => {
    rebased++;
    return 'From ' + formatSeconds(move(+a)) + 's to ' + formatSeconds(move(+b)) + 's';
  });
  out = out.replace(ko, (match?: any, a?: any, b?: any) => {
    rebased++;
    return formatSeconds(move(+a)) + '–' + formatSeconds(move(+b)) + '초';
  });
  return { text: out, offsetSec: offset, rebased, clamped };
}

/* ---------- ② 레퍼런스 헤더 ---------- */
/** 컴파일된 프롬프트에서 `Reference bindings:` 헤더와 본문을 가른다.
    헤더가 첫 줄이 아니면(이미 컷 단위로 떼어낸 프롬프트) 헤더 없음으로 본다. */
export function splitReferenceHeader(prompt?: any) {
  const source = text(prompt);
  if (source.indexOf(HEADER_PREFIX) !== 0) return { header: '', lines: [], body: source };
  const brk = source.indexOf('\n\n');
  const header = (brk < 0 ? source.slice(HEADER_PREFIX.length) : source.slice(HEADER_PREFIX.length, brk)).trim();
  const body = brk < 0 ? '' : source.slice(brk + 2);
  return { header, lines: header.split(';').map((line?: any) => line.trim()).filter(Boolean), body };
}

/** 헤더 줄에서 태그를 뽑는다 — `방대한 → @Image1 (image)` → `@Image1`.
    기호형 슬롯(`@Image_hyunwoo`)은 wire 태그가 아니므로 null 이다. */
function headerLineTag(line?: any) {
  const m = text(line).match(HEADER_TAG);
  return m ? normalizeTag(m[1]) : null;
}

/** 헤더 줄 중 이 컷이 실제로 쓰는 태그의 줄만 남긴다.
    keepTags = 컷 프롬프트가 언급한 태그 ∪ 첨부에 성공한 태그. 파일을 못 찾아
    첨부하지 못했어도 프롬프트가 언급한 태그는 남긴다 — 그래야 사람이 어느 태그에
    어떤 파일을 올려야 하는지 (REFERENCE_TAG_UNBOUND 와 함께) 볼 수 있다.
    태그가 없는 줄(사람 이름만 있는 선언)은 첨부와 무관하므로 유지한다. */
export function selectReferenceHeader(header?: any, keepTags?: any) {
  const lines = Array.isArray(header) ? header.map(text).filter(Boolean)
    : text(header).split(';').map((line?: any) => line.trim()).filter(Boolean);
  const attached = new Set((keepTags || []).map(normalizeTag));
  const kept = [], dropped = [];
  for (const line of lines) {
    const tag = headerLineTag(line);
    if (!tag || attached.has(tag)) kept.push(line);
    else dropped.push({ line, tag });
  }
  const droppedTags = [];
  /* 같은 태그를 두 자산이 선언했으면 줄은 둘이어도 표기는 하나다 — 보고도 하나로 센다 */
  for (const item of dropped) if (droppedTags.indexOf(item.tag) < 0) droppedTags.push(item.tag);
  return {
    lines: kept,
    dropped,
    text: kept.length ? HEADER_PREFIX + ' ' + kept.join('; ') : '',
    droppedTags
  };
}

/* ---------- ②-b 소스 선택에 맞춘 복사 프롬프트 ---------- */
const PROMPT_CONTINUITY = [
  /FIRST\s+FRAME\s+CONTINUITY\s*—[^.]*\.\s*/gi,
  /첫\s*프레임\s*연속성\s*—[^.]*\.\s*/g
];
const PROMPT_IDENTITY = [
  /^REFERENCE ORDER\s*—[^\n]*(?:\n|$)/gim,
  /^레퍼런스 순서\s*—[^\n]*(?:\n|$)/gm,
  /FIRST\s+FRAME\s+IDENTITY\s*—[^.]*\.\s*(?:Match each face[^.]*\.\s*)?/gi,
  /첫\s*프레임\s*인물\s*레퍼런스\s*—[^.]*\.\s*(?:각 인물의[^.]*\.\s*)?/g
];
const PROMPT_TAG = /@(?:Image|Video|Audio)\s*\d+\s*/gi;

function stripPromptPattern(prompt?: any, patterns?: any) {
  let out = text(prompt);
  for (const re of patterns) out = out.replace(re, '');
  return out.trim();
}

function stripPromptTimingReference(prompt?: any) {
  return text(prompt)
    .replace(/^\s*(?:TIMING\s+REFERENCE|BLOCKING\s+REFERENCE|STAND-IN\s+REMINDER|타이밍\s*레퍼런스)\s*[—–-][^\n]*(?:\n|$)/gim, '')
    .replace(/\n{3,}/g, '\n\n').trim();
}

function stripPromptReferenceTags(prompt?: any) {
  return text(prompt).replace(PROMPT_TAG, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\s+([.;,])/g, '$1')
    .replace(/\n{3,}/g, '\n\n').trim();
}

export function promptReferenceRows(prompt?: any) {
  const tags: any = req && typeof req.collectReferenceTags === 'function'
    ? req.collectReferenceTags(prompt)
    : { image: [], video: [], audio: [] };
  return ['image', 'video', 'audio'].flatMap((kind?: any) => tags[kind].map((index?: any) => ({
    tag: '@' + kind[0].toUpperCase() + kind.slice(1) + index, kind, index
  })));
}

export function nextPromptVideoTag(references?: any) {
  const used = new Set((references || []).filter((row?: any) => row.kind === 'video').map((row?: any) => row.index));
  let index = 1;
  while (used.has(index)) index++;
  return '@Video' + index;
}

export function timingReferencePromptLine(tag?: any) {
  /* 프리비즈의 인물은 거친 자리표시자라 몸짓이 굳어 있다. 블로킹·타이밍만 쓰고 몸 움직임은 복사하지 않게 막는다
     (레퍼런스 engine/cinematic 의 "do not copy the mannequins' body motion" 규칙을 따른다). */
  return 'TIMING REFERENCE — ' + tag + ' is a greyscale previz. Follow only its blocking, timing, and camera motion; '
    + 'never render its grey figures, shapes, floor grid, or labels. '
    + 'For people, use it only for where each person is, which way they move, and when each action happens; '
    + 'do not copy its body motion, which is a rough placeholder. Take each person\'s look from their reference image.';
}

/* 2026-11-30 (BB-CAP1 확정) 마네킹 가이드 + 인물 사진 — XCONDA 실생성 비교에서 마네킹 가이드는 동선을 가장 잘 따랐고,
   인물 사진을 함께 넣고 '마네킹은 대역' 문장을 앞뒤에 두면 마네킹이 화면에 남지 않았다(글만: 3회 중 1회 누출 → 0/2).
   인물 이름 → 사진 태그는 'Reference bindings:' 헤더 줄(`현우 → @Image1 (image)`)에서 읽는다.
   XCONDA는 edit·extend 계열 말을 보면 편집/연장 모드로 오인해 생성을 취소하므로 그런 말은 쓰지 않는다(BB-FIX4). */
export function personImageTags(headerLines?: any, names?: any) {
  const out = [];
  for (const name of names || []) {
    const nm = text(name); if (!nm) continue;
    const line = (headerLines || []).find((l?: any) => text(l).indexOf(nm) === 0 || new RegExp('(^|\\s)' + nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*→').test(text(l)));
    const tag = line && /\(image\)|@Image/i.test(line) ? headerLineTag(line) : null;
    out.push({ name: nm, tag: tag && /^@Image/i.test(tag) ? tag : null });
  }
  return out;
}
export function mannequinPromptLines(tag?: any, people?: any) {
  const rows = (people || []).filter((p?: any) => p && p.name);
  const who = rows.length
    ? rows.map((p?: any) => p.name + ' is ' + (p.tag ? 'the person in ' + p.tag : 'the person described below')).join('; ') + '.'
    : 'Each person looks as described below.';
  const head = 'BLOCKING REFERENCE — ' + tag + ' is a grey mannequin blocking reference. Follow it for the camera '
    + '(position, movement, framing, shot size, cuts and their timing), for where each person stands and walks, the walking path, '
    + 'the timing, and the body motion (steps, turns, sitting down). Each mannequin is only a stand-in for a real person: ' + who + ' '
    + 'Never show a mannequin, grey figure, floor grid or label: every person on screen is the real person, '
    + 'and the grey set becomes a real, fully detailed location with the same layout.';
  const tail = 'STAND-IN REMINDER — the mannequins in ' + tag + ' only mark position, path and timing; no mannequin, doll or grey '
    + 'figure appears at any moment, and every person keeps the face, hair and clothing of their reference image.';
  return { head, tail };
}

/** 선택한 소스에 맞춘 복사 프롬프트와 수동 첨부 태그를 만든다.
    T0/F1 은 레퍼런스 태그·인물 정체성 지시를 빼고, 프레임이 없는 암은 연속성 지시를 뺀다.
    V1/ALL 은 프리비즈를 다음 빈 @VideoN 으로 붙이고 타이밍 전용 지시를 추가한다. */
export function promptForSource(prompt?: any, arm?: any, options?: any) {
  /* options.previz === false 면 프리비즈 클립이 없으므로 타이밍 줄과 @VideoN 참조를 넣지 않는다.
     클립 없이 참조만 남기면 모델이 존재하지 않는 참조를 받는다. */
  const hasPreviz = !(options && typeof options === 'object' && options.previz === false);
  const spec = PROMPT_SOURCE_ARMS[arm];
  if (!spec) throw new Error('Unknown Seedance prompt source: ' + arm);
  const split = splitReferenceHeader(prompt);
  let body = split.body || text(prompt);
  body = stripPromptTimingReference(body);
  if (!spec.frames) body = stripPromptPattern(body, PROMPT_CONTINUITY);
  if (!spec.references) body = stripPromptPattern(body, PROMPT_IDENTITY);

  const references = spec.references ? promptReferenceRows(body) : [];
  if (!spec.references) body = stripPromptReferenceTags(body);

  let previzTag = null;
  if (spec.previz && hasPreviz) {
    previzTag = nextPromptVideoTag(references);
    /* 2026-11-29 — 캡슐 대역으로 녹화했으면 캡슐↔사람 대응 문장(운영 레퍼런스 고정 문장)을 쓴다 */
    const pillLine = (globalThis as any).XcondaPills && (globalThis as any).XcondaPills.active() && (globalThis as any).state
      ? (globalThis as any).XcondaPills.promptLines((globalThis as any).state, previzTag) : '';
    /* 2026-12-05 (BB-FLEX3) 상자 대역 프리비즈로 녹화했으면 플렉스보드 3.0 의 상자↔사람 대응 문장을 쓴다 */
    const boxLine = (globalThis as any).XcondaBoxes && ((globalThis as any).XcondaBoxes.active() || (globalThis as any).__lastVideoKind === 'previz') && (globalThis as any).state
      ? (globalThis as any).XcondaBoxes.promptLines((globalThis as any).state, previzTag) : '';
    const mode = options && typeof options === 'object' && options.previzMode
      ? options.previzMode : (boxLine ? 'box' : pillLine ? 'capsule' : 'mannequin');
    if (mode === 'box' && boxLine) body = boxLine + '\n' + body;
    else if (mode === 'capsule' && pillLine) body = pillLine + '\n' + body;
    else if (mode === 'timing') body = timingReferencePromptLine(previzTag) + '\n' + body;
    else {
      const names = options && Array.isArray(options.people) ? options.people
        : ((globalThis as any).state && Array.isArray((globalThis as any).state.items)
          ? (globalThis as any).state.items.filter((it?: any) => it && it.type === 'actor' && it.name).map((it?: any) => it.name) : []);
      const lines = mannequinPromptLines(previzTag, personImageTags(split.lines, names));
      body = lines.head + '\n' + body.trim() + '\n' + lines.tail;
    }
  }

  const header = spec.references
    ? selectReferenceHeader(split.header, references.map((row?: any) => row.tag)).text : '';
  return {
    arm, spec, prompt: (header ? header + '\n\n' : '') + body.trim(),
    references, previzTag
  };
}

/* ---------- ③ 카탈로그 · 자산 ---------- */
/** 씬의 레퍼런스 선언을 태그 기준으로 펼친다.
    한 태그를 둘 이상이 선언하면(예제의 office/office_plate → @Image2)
    임의로 고르지 않고 ambiguous 로 표시한다 — 컷에서 이 태그를 쓰면 실패시킨다. */
