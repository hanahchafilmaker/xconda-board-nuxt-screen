/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* NOTE: only the pure tag/time helpers are ported (up to promptTimeSpan).
   Request assembly (buildRequest/validateRequest/resolveMode/readAsset is kept
   as an internal helper) is NOT ported. */
/* ============================================================
   js/video/seedance-request.js — 보드 산출물 → Seedance 2.5 요청 본문
   ------------------------------------------------------------
   목적:
   `seedance-generation.js`가 **응답 → GenerationIR**(추적)를 다룬다면, 이
   파일은 그 반대 방향 — **보드가 뽑은 재료(first/last frame PNG·프리비즈
   클립·레퍼런스 이미지) + 컴파일된 프롬프트 → 실제 API 요청 본문** — 을 만든다.

   2026-09-26 노트가 남긴 빈 구멍의 해제:
   "first-frame 이미지 첨부 — 이 레포의 GenerationIR는 firstFrame 필드로 추적만
   하고 실제 첨부 요청은 생성 플랫폼(Seedance 2.5 i2v)에서 처리한다."
   이 파일이 그 '첨부'를 수행한다.

   이 모듈이 지키는 계약 (셋 중 하나라도 어긋나면 실패로 알린다):

   ① **태그 번호 = 패스 순서**
      Seedance는 넘긴 순서대로 `@Image1·@Image2 …`를 붙인다. 즉 프롬프트의
      `@Image3`이 가리키는 파일은 "세 번째로 넘긴 이미지"다. 씬 데이터에는
      같은 슬롯을 두 사람이claiming하는 경우가 실제로 있다
      (examples/claude/xconda_scene_s8_v3.1.1.json — `office`와 `office_plate`가
      모두 `@Image2`). 이건 조용히 엉뚱한 사진을 가리키는 실패이므로 에러로 잡는다.

   ② **first/last frame은 레퍼런스 번호에 포함되지 않는다**
      frame은 `role: first_frame|last_frame`로 별도 자리Concepts에 들어가고
      `@ImageN` 번호는 레퍼런스 배열에서 다시 매겨진다. 프레이밍과 정체성을
      같은 채널에 섞지 않는 것이 이 구조의 핵심이다.

   ③ **텍스트 라인은 이미지가 없으면 no-op**
      "첫 프레임 연속성 …" 문장이 프롬프트에 있는데 first-frame 이미지가 없으면
      그 컷은 앞 컷과 이어지지 않는다. `FIRST_FRAME_MISSING` 으로 막는다.

   의존성: 전역 없음(Node/CommonJS 양쪽 지원). 스펙 상수는 이 파일이 소유한다 —
   `seedance-generation.js` 의 SEEDANCE_EXPORT_SPEC 은 "보드가 *내보내는* 프리비즈
   규격"이고, 여기 SEEDANCE_INPUT_LIMITS 는 "API가 *받는* 입력 규격"이라 서로
   다른 값이다(내보내기 게이트는 exportVideo → validateExportSpec 가 따로 건다).
   ============================================================ */
/* ============================================================
 js/video/seedance-request.js — 보드 산출물 → Seedance 2.5 요청 본문
 ------------------------------------------------------------
 목적:
 `seedance-generation.js`가 **응답 → GenerationIR**(추적)를 다룬다면, 이
 파일은 그 반대 방향 — **보드가 뽑은 재료(first/last frame PNG·프리비즈
 클립·레퍼런스 이미지) + 컴파일된 프롬프트 → 실제 API 요청 본문** — 을 만든다.

 2026-09-26 노트가 남긴 빈 구멍의 해제:
 "first-frame 이미지 첨부 — 이 레포의 GenerationIR는 firstFrame 필드로 추적만
 하고 실제 첨부 요청은 생성 플랫폼(Seedance 2.5 i2v)에서 처리한다."
 이 파일이 그 '첨부'를 수행한다.

 이 모듈이 지키는 계약 (셋 중 하나라도 어긋나면 실패로 알린다):

 ① **태그 번호 = 패스 순서**
    Seedance는 넘긴 순서대로 `@Image1·@Image2 …`를 붙인다. 즉 프롬프트의
    `@Image3`이 가리키는 파일은 "세 번째로 넘긴 이미지"다. 씬 데이터에는
    같은 슬롯을 두 사람이claiming하는 경우가 실제로 있다
    (examples/claude/xconda_scene_s8_v3.1.1.json — `office`와 `office_plate`가
    모두 `@Image2`). 이건 조용히 엉뚱한 사진을 가리키는 실패이므로 에러로 잡는다.

 ② **first/last frame은 레퍼런스 번호에 포함되지 않는다**
    frame은 `role: first_frame|last_frame`로 별도 자리Concepts에 들어가고
    `@ImageN` 번호는 레퍼런스 배열에서 다시 매겨진다. 프레이밍과 정체성을
    같은 채널에 섞지 않는 것이 이 구조의 핵심이다.

 ③ **텍스트 라인은 이미지가 없으면 no-op**
    "첫 프레임 연속성 …" 문장이 프롬프트에 있는데 first-frame 이미지가 없으면
    그 컷은 앞 컷과 이어지지 않는다. `FIRST_FRAME_MISSING` 으로 막는다.

 의존성: 전역 없음(Node/CommonJS 양쪽 지원). 스펙 상수는 이 파일이 소유한다 —
 `seedance-generation.js` 의 SEEDANCE_EXPORT_SPEC 은 "보드가 *내보내는* 프리비즈
 규격"이고, 여기 SEEDANCE_INPUT_LIMITS 는 "API가 *받는* 입력 규격"이라 서로
 다른 값이다(내보내기 게이트는 exportVideo → validateExportSpec 가 따로 건다).
 ============================================================ */

/* ---------- Seedance 2.5 입력 규격 ----------
   dreamina-seedance-2-5-260628 기준. 4-30s 단일 패스, 24fps,
   레퍼런스 이미지 30 · 영상 10 · 오디오 10, first/last frame 조건부. */
export const SEEDANCE_INPUT_LIMITS = Object.freeze({
  defaultModel: 'dreamina-seedance-2-5-260628',
  minDurationSec: 4,
  maxDurationSec: 30,
  resolutions: Object.freeze(['480p', '720p', '1080p']),
  aspectRatios: Object.freeze(['16:9', '9:16', '1:1', '4:3', '3:4', '21:9', 'adaptive']),
  outputFormats: Object.freeze(['mp4', 'mov']),
  referenceCounts: Object.freeze({ image: 30, video: 10, audio: 10 }),
  image: Object.freeze({ minSide: 300, maxSide: 6000, minAspect: 0.4, maxAspect: 2.5, maxBytes: 30 * 1024 * 1024 }),
  video: Object.freeze({ minDurationSec: 2, maxDurationSec: 30, minSide: 300, maxSide: 6000, maxBytes: 200 * 1024 * 1024 }),
  /* 공급사마다 프롬프트 상한이 다르다(5k자·20k자). 한계는 넉넉하게 잡고
     5k를 넘는 순간부터 경고로 알려 준다. */
  maxPromptChars: 20000,
  softPromptChars: 5000,
  styles: Object.freeze(['content', 'flat'])
});

const MODES = Object.freeze(['t2v', 'i2v_first', 'i2v_both', 'reference']);
const TAG_PATTERN = /^@(Image|Video|Audio)(\d+)$/i;
const TAG_KINDS = Object.freeze(['image', 'video', 'audio']);
const KIND_BY_SLOT: Record<string, string> = { Image: 'image', Video: 'video', Audio: 'audio' };
const CONTENT_TYPE = { image: 'image_url', video: 'video_url', audio: 'audio_url' };
const FRAME_ROLES = Object.freeze({ first: 'first_frame', last: 'last_frame' });
const REFERENCE_ROLE = { image: 'reference_image', video: 'reference_video', audio: 'reference_audio' };
/* 프롬프트 컴파일러(doc/notes/seedance-spatial-prompt-2026-09-26.md)가
   첫 컷 이외에 찍는 문구. 이미지가 없으면 무의미한 지시이므로 첨부를 요구한다. */
const FIRST_FRAME_CONTINUITY = /first[-\s]frame\s+continuity|첫\s*프레임\s*연속성/i;
const DURATION_SPAN = /from\s+([\d.]+)s?\s+to\s+([\d.]+)s?|([\d.]+)\s*[-–]\s*([\d.]+)\s*초/g;

/* ---------- 소형 헬퍼 ---------- */
function text(value?: any) {
  return value == null ? '' : String(value).trim();
}
function finite(value?: any, fallback?: any) {
  return value !== null && value !== '' && Number.isFinite(+value) ? +value : fallback;
}
function isInline(url?: any) { return /^data:/i.test(url); }
function isRemote(url?: any) { return /^(https?:|asset:)/i.test(url); }
/** 첨부 자산 한 건을 {url, subject, width, height, bytes, state} 로 정규화.
    문자열은 그대로 url 로 본다 — 프로젝트 상대경로('frames/S08_C04_first.png')
    도 여기에 들어오고, 그 결과는 '미해결' 상태로 걸린다. */
function readAsset(value?: any) {
  if (value == null) return null;
  const raw: any = typeof value === 'string'
    ? { url: text(value) }
    : (typeof value === 'object' ? {
      url: text(value.url || value.dataUri || value.src || value.path || ''),
      subject: text(value.subject || value.label || '') || null,
      width: finite(value.width, null),
      height: finite(value.height, null),
      bytes: finite(value.bytes != null ? value.bytes : value.size, null)
    } : null);
  if (!raw) return null;
  if (!raw.subject) raw.subject = null;
  raw.state = !raw.url ? 'missing' : (isInline(raw.url) ? 'inline' : (isRemote(raw.url) ? 'remote' : 'unresolved'));
  return raw;
}

/** '@Image3' → {tag:'@Image3', kind:'image', index:3} */
export function parseReferenceTag(value?: any) {
  const m = text(value).match(TAG_PATTERN);
  if (!m) return null;
  const kind = kindOfSlot(m[1]);
  const index = Number(m[2]);
  /* 표기는 정규화한다 — '@video1' 로 들어와도 프롬프트의 '@Video1' 과 같은 태그다 */
  return { tag: formatReferenceTag(kind, index), kind, index };
}
/** 슬롯 이름('Image'|'Video'|'Audio', 대소문자 무관) → 종류 */
export function kindOfSlot(slot?: any) {
  const name = text(slot);
  if (!name) return null;
  const canonical = name[0].toUpperCase() + name.slice(1).toLowerCase();
  return KIND_BY_SLOT[canonical] || null;
}
export function formatReferenceTag(kind?: any, index?: any) {
  const slot = Object.keys(KIND_BY_SLOT).find((slotName?: any) => KIND_BY_SLOT[slotName] === kind);
  return '@' + (slot || kind) + index;
}
/** 프롬프트가 실제로 참조하는 태그를 종류별로 모은다. */
export function collectReferenceTags(prompt?: any) {
  const found: Record<string, any[]> = { image: [], video: [], audio: [] };
  const re = /@(Image|Video|Audio)\s*(\d+)/gi;
  const source = text(prompt);
  let m;
  while ((m = re.exec(source))) {
    const kind = kindOfSlot(m[1]);
    const index = Number(m[2]);
    if (kind && index > 0 && !found[kind].includes(index)) found[kind].push(index);
  }
  return { image: found.image.sort((a?: any, b?: any) => a - b), video: found.video.sort((a?: any, b?: any) => a - b), audio: found.audio.sort((a?: any, b?: any) => a - b) };
}

/** 컷 길이에서 프롬프트가 요구하는 구간들의 합집합 길이(초)를 잰다.
    duration 은 정수여야 하므로, "몇 초짜리 컷을 몇 초로 올릴지" 를 알려 준다. */
export function promptTimeSpan(prompt?: any) {
  const source = text(prompt);
  if (!source) return null;
  const re = new RegExp(DURATION_SPAN.source, 'gi');
  let m, start = Infinity, end = 0, hit = false;
  while ((m = re.exec(source))) {
    const a = finite(m[1] != null ? m[1] : m[3], null);
    const b = finite(m[2] != null ? m[2] : m[4], null);
    if (a == null || b == null) continue;
    hit = true;
    if (a < start) start = a;
    if (b > end) end = b;
  }
  return hit ? { start, end, span: end - start } : null;
}
