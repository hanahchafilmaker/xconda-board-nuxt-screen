/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* NOTE: only the warning helpers are ported (CUT_RULES, cutRuleWarnings,
   editIntentWarnings). Part planning (planParts/sliceCompiled/partPrompts/
   uploadGuide/reportLines/cutRows/limits) is NOT ported. */
/* ============================================================
   js/video/seedance-parts.js — 30초 파트 분할 (씬 → Part A/B/C)
   ------------------------------------------------------------
   왜 필요한가:
   글콘티를 그대로 ✦ 1-Click 에 넣으면 씬 한 벌이 나오는데, 씨댄스 2.5 는
   **단일 패스 4–30초**(seedance-request.js 의 SEEDANCE_INPUT_LIMITS)라 30초를 넘는
   보드는 그대로는 못 만든다. Claude 스킬이 씬을 Part A/B/C 로 나눠 주던 일을
   보드가 스스로 한다 — 컷 경계에서만 자르고, 파트마다 **파트 로컬 시간**으로
   다시 기준한 프롬프트를 낸다.

     shots[] (절대 마스터 시간)  ──planParts──▶  parts[] (≤30초 창)
     compiled (씬 전체 프롬프트)  ──sliceCompiled──▶ 파트 프롬프트(0초 기준)
                                                    └──partPrompts──▶ T0·F1·V1·R1·ALL

   규칙 (사용자 확정 · 2026-10-01):
     · 컷 경계에서 자른다 — 컷을 가로지르는 파트를 만들지 않는다.
     · 한 컷이 30초를 넘으면 **막는다**(CUT_TOO_LONG_FOR_PART). 보드에서 컷을
       먼저 나눠야 한다 — 임의로 잘라 반쪽 컷을 만들지 않는다.
     · 파트가 4초 미만이면 가능한 한 앞 파트와 합치고, 정말 안 되면 경고로 남긴다
       (조용히 넘기지 않는다).
     · 레퍼런스 헤더는 **그 파트가 쓰는 태그의 줄만** 남긴다(v9.6 규칙) —
       안 쓰는 레퍼런스를 파트에 올리면 모델이 그 구도를 따라 그린다.

   이 모듈은 순수 계산만 한다(DOM 없음 · Node/CommonJS 양쪽 지원).
   파일 이름·ZIP 조립은 `js/io/zip-store.js` 와 `js/ui/seedance-package-ui.js` 가 맡는다.
   계약: test/seedance-parts.js
   ============================================================ */
/* ============================================================
 js/video/seedance-parts.js — 30초 파트 분할 (씬 → Part A/B/C)
 ------------------------------------------------------------
 왜 필요한가:
 글콘티를 그대로 ✦ 1-Click 에 넣으면 씬 한 벌이 나오는데, 씨댄스 2.5 는
 **단일 패스 4–30초**(seedance-request.js 의 SEEDANCE_INPUT_LIMITS)라 30초를 넘는
 보드는 그대로는 못 만든다. Claude 스킬이 씬을 Part A/B/C 로 나눠 주던 일을
 보드가 스스로 한다 — 컷 경계에서만 자르고, 파트마다 **파트 로컬 시간**으로
 다시 기준한 프롬프트를 낸다.

   shots[] (절대 마스터 시간)  ──planParts──▶  parts[] (≤30초 창)
   compiled (씬 전체 프롬프트)  ──sliceCompiled──▶ 파트 프롬프트(0초 기준)
                                                  └──partPrompts──▶ T0·F1·V1·R1·ALL

 규칙 (사용자 확정 · 2026-10-01):
   · 컷 경계에서 자른다 — 컷을 가로지르는 파트를 만들지 않는다.
   · 한 컷이 30초를 넘으면 **막는다**(CUT_TOO_LONG_FOR_PART). 보드에서 컷을
     먼저 나눠야 한다 — 임의로 잘라 반쪽 컷을 만들지 않는다.
   · 파트가 4초 미만이면 가능한 한 앞 파트와 합치고, 정말 안 되면 경고로 남긴다
     (조용히 넘기지 않는다).
   · 레퍼런스 헤더는 **그 파트가 쓰는 태그의 줄만** 남긴다(v9.6 규칙) —
     안 쓰는 레퍼런스를 파트에 올리면 모델이 그 구도를 따라 그린다.

 이 모듈은 순수 계산만 한다(DOM 없음 · Node/CommonJS 양쪽 지원).
 파일 이름·ZIP 조립은 `js/io/zip-store.js` 와 `js/ui/seedance-package-ui.js` 가 맡는다.
 계약: test/seedance-parts.js
 ============================================================ */


const PART_PLAN_VERSION = 'XCONDA_SEEDANCE_PARTS_v1';
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const FALLBACK_LIMITS = Object.freeze({ minDurationSec: 4, maxDurationSec: 30 });

function text(value?: any) { return value == null ? '' : String(value).trim(); }
function finite(value?: any, fallback?: any) {
  return value !== null && value !== '' && Number.isFinite(+value) ? +value : fallback;
}
function round3(value?: any) { return Math.round(Number(value) * 1000) / 1000; }
/** 5 → '5', 5.5 → '5.5' — seedance-package 의 formatSeconds 와 같은 눈금 */
function formatSeconds(value?: any) {
  return Number(value).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}
export const CUT_RULES = Object.freeze({ minCutSec: 2, nearLimitSec: 29 });
export function cutRuleWarnings(cuts?: any, parts?: any, options?: any) {
  const opts = options && typeof options === 'object' ? options : {};
  const minCut = finite(opts.minCutSec, CUT_RULES.minCutSec);
  const nearLimit = finite(opts.nearLimitSec, CUT_RULES.nearLimitSec);
  const out = [];
  for (const cut of Array.isArray(cuts) ? cuts : []) {
    if (!cut) continue;
    const label = text(cut.cutLabel) || 'CUT';
    const dur = finite(cut.durationSec, null);
    if (dur != null && dur < minCut - 0.0005) {
      out.push({ code: 'CUT_UNDER_2S', cutLabel: label,
        message: label + ' 컷이 ' + formatSeconds(dur) + '초예요 — ' + formatSeconds(minCut)
          + '초보다 짧으면 씨댄스가 이 컷을 다 그리기 전에 넘어가 앞뒤 컷과 섞이기 쉬워요. 컷을 늘리거나 옆 컷과 합치세요.' });
    }
    if (cut.cameraMoving === false) {
      out.push({ code: 'CUT_CAMERA_LOCKED', cutLabel: label,
        message: label + ' 컷은 카메라가 고정이에요 — 씨댄스는 카메라가 움직일 때 결과가 안정적이에요. 고정이면 정지 화면처럼 굳거나 모델이 임의로 움직일 수 있어요. 느린 밀기(push in)·좌우 이동을 넣거나, 일부러 고정이면 그대로 두세요.' });
    }
  }
  for (const part of Array.isArray(parts) ? parts : []) {
    if (part && finite(part.durationSec, 0) >= nearLimit - 0.0005) {
      out.push({ code: 'PART_NEAR_LIMIT', partId: part.partId || null,
        message: (part.label || 'Part') + ' 이 ' + formatSeconds(part.durationSec) + '초예요 — 한 번에 만드는 상한(30초)에 붙어 있어 끝 컷이 서두르거나 잘리기 쉬워요. 28초 이하가 되게 컷을 나누는 걸 권해요.' });
    }
  }
  return out;
}

/* 2026-11-30 (BB-FIX4) XCONDA는 프롬프트에 편집·연장 의도로 읽히는 말이 있으면 Edit/Extend 모드로 판단해,
   고른 모드(Ref-to-video 등)와 다르면 "The prompt's edit/extend intent didn't match the selected mode"로 생성을 취소한다.
   11/30 실생성에서 'rebuilt' 한 단어로 취소됐다. 내보내기 전에 그런 말을 찾아 알려 준다(자동으로 지우지는 않는다). */
const EDIT_INTENT_WORDS = /\b(?:edit(?:s|ed|ing)?|extend(?:s|ed|ing)?|extension|replac(?:e|es|ed|ing)|rebuil(?:d|ds|t|ding)|modif(?:y|ies|ied)|retouch(?:es|ed)?|inpaint(?:ing)?|outpaint(?:ing)?|continu(?:e|es|ed|ation))\b|편집|연장|교체|이어서|이어\s*붙|확장/gi;
export function editIntentWarnings(prompt?: any, where?: any) {
  const found: Set<string> = new Set();
  for (const m of text(prompt).matchAll(EDIT_INTENT_WORDS)) found.add(m[0].toLowerCase());
  if (!found.size) return [];
  const words = [...found].slice(0, 6).join(', ');
  return [{ code: 'PROMPT_EDIT_INTENT_WORD', where: where || null, words: [...found],
    message: (where ? where + ': ' : '') + '프롬프트에 편집·연장으로 읽히는 말(' + words + ')이 있어요 — XCONDA가 편집/연장 모드로 판단해 생성을 취소할 수 있어요(크레딧은 환불). 다른 말로 바꾸세요. 예: rebuilt → made, continues → keeps going' }];
}
