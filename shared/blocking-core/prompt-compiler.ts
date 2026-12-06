/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* Cut Plan -> coordinate-free shot IR -> bilingual SeaDance 2.5 prompt. */
import * as shotIntents from './shot-intent-resolver.ts'
import * as motionVocabulary from './motion-vocabulary.ts'
import * as actorIdentity from './actor-identity.ts'

/* Motion 20 정식 어휘는 선택적 의존성이다. 있으면 알 수 없는 actionType 을
   "동작을 한다 / performs the specified action" 로 뭉개지 않고 의미 있는
   동사로 푼다. 없으면 기존 표로 그대로 동작한다. */

export const EPSILON = 0.001;
/* Seedance가 긴 프리핸드 한 번보다 짧은 단일 비트 + 끝→첫 프레임 체인에서
   안정적이라는 제작 규칙. 자동으로 원본 컷을 쪼개지는 않고 명시 경고를 낸다. */
export const MAX_RELIABLE_CUT_SEC = 5;
export const MAX_RELIABLE_TIMELINE_SEC = 20;
/* Bindings may be positional (@Image1) or stable symbolic handles
   (@Image_hyunwoo). Use one grammar for warnings and serialization. */
const validReferenceTag = (value?: any) => /^@(?:Image|Video)(?:\d+|_[A-Za-z][A-Za-z0-9_-]*)$/i.test(String(value || ''));
export const SHOT_LABELS: Record<string, string> = Object.freeze({
  wide:'WIDE', full:'FULL', medium:'MEDIUM', close_up:'CLOSE-UP',
  extreme_close:'EXTREME CLOSE-UP', insert:'INSERT'
});
const NODE_SEMANTICS = Object.freeze([
  { match:/(?:^|[\/_:.])(?:hand[_-]?r|right[_-]?hand)$/i, ko:'오른손', en:'right hand' },
  { match:/(?:^|[\/_:.])(?:hand[_-]?l|left[_-]?hand)$/i, ko:'왼손', en:'left hand' },
  { match:/(?:^|[\/_:.])(?:eye[_-]?r|right[_-]?eye)$/i, ko:'오른쪽 눈', en:'right eye' },
  { match:/(?:^|[\/_:.])(?:eye[_-]?l|left[_-]?eye)$/i, ko:'왼쪽 눈', en:'left eye' },
  { match:/(?:^|[\/_:.])(?:door[_-]?(?:knob|handle)|(?:knob|handle)[_-]?door)$/i, ko:'문고리', en:'door handle' },
  { match:/(?:^|[\/_:.])(?:head|face)$/i, ko:'얼굴', en:'face' },
  { match:/(?:^|[\/_:.])(?:foot[_-]?r|right[_-]?foot)$/i, ko:'오른발', en:'right foot' },
  { match:/(?:^|[\/_:.])(?:foot[_-]?l|left[_-]?foot)$/i, ko:'왼발', en:'left foot' }
]);

function finite(value?: any, fallback: any = NaN) {
  return value !== null && value !== '' && Number.isFinite(+value) ? +value : fallback;
}

function fail(code?: any, message?: any) {
  const error: any = new Error(message); error.code = code; throw error;
}

function rangeOf(item?: any, totalDuration?: any) {
  const range = Array.isArray(item && item.range) ? item.range : [];
  const start = finite(item && item.expandedStart,
    finite(item && item.inTime,
      finite(item && item.in,
        finite(item && item.startTime,
          finite(item && item.start, finite(range[0], 0))))));
  const explicitOut = finite(item && item.expandedEnd,
    finite(item && item.outTime,
      finite(item && item.out,
        finite(item && item.endTime,
          finite(item && item.end, finite(range[1]))))));
  const duration = finite(item && item.expandedDuration, finite(item && item.duration));
  const out = Number.isFinite(explicitOut) ? explicitOut
    : Number.isFinite(duration) ? start + duration : finite(totalDuration, start);
  return { in:start, out, duration:out - start };
}

function normalizeShotType(value?: any) {
  const raw = String(value || 'medium').trim().toLowerCase().replace(/[\s-]+/g, '_');
  if (['wide', 'ws', 'wide_shot', 'long_shot'].includes(raw)) return 'wide';
  if (['full', 'fs', 'full_shot'].includes(raw)) return 'full';
  if (['medium', 'ms', 'medium_shot'].includes(raw)) return 'medium';
  if (['closeup', 'close_up', 'cu'].includes(raw)) return 'close_up';
  if (['extreme_close', 'extreme_close_up', 'ecu'].includes(raw)) return 'extreme_close';
  return raw === 'insert' ? 'insert' : 'medium';
}

function cleanText(value?: any) {
  return String(value == null ? '' : value).replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

export function semanticNode(nodePath?: any) {
  const raw = cleanText(nodePath);
  if (!raw) return null;
  const known = NODE_SEMANTICS.find((entry?: any) => entry.match.test(raw));
  return known ? { ko:known.ko, en:known.en } : { ko:'지정된 세부 부위', en:'the designated visual detail' };
}

function actorFor(reference?: any, actors?: any) {
  if (actorIdentity && typeof actorIdentity.resolve === 'function') {
    const resolved = actorIdentity.resolve(reference, actors || []);
    if (resolved) return resolved;
  }
  const ref = String(reference == null ? '' : reference);
  const bareRef = ref.replace(/^character_/, '');
  return (actors || []).find((actor?: any) => {
    const id = String(actor.id);
    return id === ref || id.replace(/^character_/, '') === bareRef
      || cleanText(actor.name) === cleanText(reference);
  }) || null;
}

function actorSummary(actor?: any) {
  return { actorId:String(actor.id), name:cleanText(actor.displayName || actor.name || actor.id),
    ...(actor.referenceTag ? { referenceTag:cleanText(actor.referenceTag) } : {}) };
}

function visibleActorsFor(coverage?: any, actors?: any) {
  let references;
  if (Object.prototype.hasOwnProperty.call(coverage, 'visibleHumanIds')) references = coverage.visibleHumanIds || [];
  else if (Array.isArray(coverage.subjectIds)) references = coverage.subjectIds;
  else references = [coverage.subject && coverage.subject.targetId].filter(Boolean);
  const seen = new Set();
  return references.map((reference?: any) => actorFor(reference, actors)).filter((actor?: any) => {
    if (!actor || seen.has(String(actor.id))) return false;
    seen.add(String(actor.id)); return true;
  }).map(actorSummary);
}

function normalizeDialogues(temporal?: any, totalDuration?: any) {
  const sources = temporal && Array.isArray(temporal.expandedDialogues)
    ? temporal.expandedDialogues : [
      ...((temporal && temporal.dialogue) || []),
      ...((temporal && temporal.actionTimeline) || []).filter((item?: any) => item && item.type === 'dialogue')
    ];
  const byKey = new Map();
  for (const source of sources) {
    const text = cleanText(source.line || source.text);
    const who = cleanText(source.who || source.actorId || source.actor);
    if (!text || !who) continue;
    const range = rangeOf(source, totalDuration);
    if (!(range.out > range.in)) continue;
    const mode = String(source.dialogueMode || source.mode || 'concurrent').toLowerCase() === 'blocking'
      ? 'blocking' : 'concurrent';
    const key = [who, text, range.in, range.out].join('|');
    const previous = byKey.get(key);
    if (!previous || mode === 'blocking') byKey.set(key, {
      who, text, dialogueMode:mode, placeholderDialogue:dialoguePlaceholder(text), ...range });
  }
  return [...byKey.values()].sort((a?: any, b?: any) => a.in - b.in || a.out - b.out);
}

export function dialoguePlaceholder(text?: any) {
  const value = cleanText(text);
  if (!value) return false;
  return /(?:first|second|third|next|previous)\s+line\s+only|line\s*\d+\s+only|only\s+[A-Za-z가-힣 .'-]+(?:'s)?\s+mouth\s+moves?|대사\s*(?:첫|둘|셋|\d+)\s*번째|입만\s*움직/i.test(value);
}

function normalizeActions(temporal?: any, actors?: any, totalDuration?: any) {
  const source = temporal && Array.isArray(temporal.expandedActions)
    ? temporal.expandedActions : (temporal && temporal.actions) || [];
  return source.filter((action?: any) => action && action.source !== 'derived').map((action?: any) => {
    const range = rangeOf(action, totalDuration);
    const actor = actorFor(action.subject || action.actorId || action.actor || action.who, actors);
    const actionText = cleanText(action.actionText || action.intent || action.goal || action.text || '');
    const actionTextEn = cleanText(action.actionTextEn || '');
    return {
      actorId: actor ? String(actor.id) : String(action.subject || action.actorId || action.who || ''),
      name: cleanText(actor && (actor.displayName || actor.name) || action.actor || action.who || action.subject || ''),
      actionType: cleanText(action.actionType || action.type || action.action || ''),
      actionText,
      actionTextEn,
      targetName:(typeof action.target === 'string' || typeof action.target === 'number')
        ? cleanText((actorFor(action.target, actors) || {}).name || '') : '',
      tempo:cleanText(action.speed || action.tempo || ''),
      placeholderDialogue:dialoguePlaceholder(actionTextEn || actionText),
      offscreen:action.offscreen === true || String(action.visibility || '').toLowerCase() === 'offscreen'
        || /\boff[- ]screen\b|화면\s*밖/.test(actionTextEn + ' ' + actionText),
      ...(typeof action.rootMotion === 'boolean' ? {rootMotion:action.rootMotion} : {}),
      actionClass:cleanText(action.actionClass || ''),
      nodePath:cleanText(action.nodePath || action.subjectBinding && action.subjectBinding.nodePath || ''),
      dialogueMode:String(action.dialogueMode || action.mode || ''),
      isInterrupted:action.isInterrupted === true,
      pauseSegments:(action.pauseSegments || []).map((segment?: any) => ({ ...segment })),
      ...range
    };
  }).filter((action?: any) => action.name && action.actionType && action.out > action.in);
}

function validateAndSortCuts(ir?: any) {
  const cutPlan = ir && ir.cinematic && ir.cinematic.cutPlan;
  const sourceCuts = Array.isArray(cutPlan) ? cutPlan : cutPlan && cutPlan.cuts;
  if (!Array.isArray(sourceCuts) || !sourceCuts.length)
    fail('MISSING_CUT_PLAN', 'SeaDance 프롬프트를 만들 Cut Plan이 없습니다.');
  const totalDuration = finite(ir && ir.scene && ir.scene.duration,
    finite(ir && ir.temporal && ir.temporal.duration));
  if (!Number.isFinite(totalDuration) || totalDuration <= 0)
    fail('INVALID_TOTAL_DURATION', 'Video IR 장면 길이가 올바르지 않습니다.');
  const cuts = sourceCuts.map((source?: any, index?: any) => {
    const range = rangeOf(source, totalDuration);
    if (range.in < 0 || range.out <= range.in || range.out > totalDuration + EPSILON)
      fail('INVALID_CUT_RANGE', 'Cut ' + (index + 1) + '의 시간 범위가 올바르지 않습니다.');
    return { source, sourceIndex:index, ...range };
  }).sort((a?: any, b?: any) => a.in - b.in || a.out - b.out || a.sourceIndex - b.sourceIndex);
  if (cuts[0].in > EPSILON) fail('INCOMPLETE_CUT_PLAN', 'Cut Plan 시작 부분에 Gap이 남아 있습니다.');
  for (let index = 1; index < cuts.length; index++) {
    const delta = cuts[index].in - cuts[index - 1].out;
    if (delta > EPSILON) fail('INCOMPLETE_CUT_PLAN', 'Cut Plan 중간에 Gap이 남아 있습니다.');
    if (delta < -EPSILON) fail('OVERLAPPING_CUT_PLAN', 'Cut Plan에 겹치는 컷이 있습니다.');
  }
  if (totalDuration - cuts[cuts.length - 1].out > EPSILON)
    fail('INCOMPLETE_CUT_PLAN', 'Cut Plan 끝부분에 Gap이 남아 있습니다.');
  return { cuts, totalDuration };
}

export function serializeCutPlan(ir?: any) {
  const { cuts, totalDuration } = validateAndSortCuts(ir);
  const actors = (ir && ir.spatial && ir.spatial.subjects || []).filter((actor?: any) => actor && actor.id != null);
  const coverage = ir && ir.cinematic && ir.cinematic.coverage || [];
  const dialogues = normalizeDialogues(ir && ir.temporal, totalDuration);
  const actions = normalizeActions(ir && ir.temporal, actors, totalDuration);
  const defaultLens = finite(ir && ir.cinematic && ir.cinematic.lens && ir.cinematic.lens.mm,
    finite(ir && ir.cinematic && ir.cinematic.camera && ir.cinematic.camera.lens));
  const warnings = [];
  if (totalDuration > MAX_RELIABLE_TIMELINE_SEC + EPSILON) warnings.push({
    code:'TIMELINE_CHAINING_REQUIRED', duration:totalDuration,
    message:'Timeline exceeds the reliable single-pass window; generate short cuts and chain each approved last frame into the next first frame.'
  });
  const shots = cuts.map((cut?: any, index?: any) => {
    const source = cut.source;
    const foundCoverage = coverage.find((item?: any) => String(item.coverageId || item.id) === String(source.coverageId));
    if (!foundCoverage) fail('MISSING_COVERAGE', 'Cut ' + (index + 1) + '이 참조하는 커버리지를 찾을 수 없습니다.');
    const visibleActors = visibleActorsFor(foundCoverage, actors);
    const visibleIds = new Set(visibleActors.map((actor?: any) => actor.actorId));
    const shotDialogues = dialogues.filter((line?: any) => line.in < cut.out - EPSILON && line.out > cut.in + EPSILON)
      .map((line?: any) => {
        const actor = actorFor(line.who, actors);
        return { actorId:actor ? String(actor.id) : line.who,
          name:cleanText(actor && (actor.displayName || actor.name) || line.who),
          text:line.text, dialogueMode:line.dialogueMode,
          placeholderDialogue:line.placeholderDialogue === true,
          sourceTimeRange:{ in:line.in, out:line.out },
          timeRange:{ in:Math.max(cut.in,line.in), out:Math.min(cut.out,line.out) } };
      });
    const shotActions = actions.filter((action?: any) => action.in < cut.out - EPSILON && action.out > cut.in + EPSILON)
      .map((action?: any) => {
        const pauseSegments = action.pauseSegments.filter((pause?: any) =>
          finite(pause.pauseStart, 0) < cut.out - EPSILON && finite(pause.pauseEnd, 0) > cut.in + EPSILON)
          .map((pause?: any) => ({ dialogueId:pause.dialogueId,
            pauseStart:Math.max(cut.in, finite(pause.pauseStart, cut.in)),
            pauseEnd:Math.min(cut.out, finite(pause.pauseEnd, cut.out)),
            pauseDuration:Math.max(0, Math.min(cut.out, finite(pause.pauseEnd, cut.out))
              - Math.max(cut.in, finite(pause.pauseStart, cut.in))) }));
        return { actorId:action.actorId, name:action.name, actionType:action.actionType,
          offscreen:action.offscreen === true, placeholderDialogue:action.placeholderDialogue === true,
          ...(typeof action.rootMotion === 'boolean' ? {rootMotion:action.rootMotion} : {}),
          timeRange:{ in:Math.max(cut.in, action.in), out:Math.min(cut.out, action.out) },
          isInterrupted:pauseSegments.length > 0,
          pauseSegments,
          ...(action.actionClass ? { actionClass:action.actionClass } : {}),
          ...(action.nodePath ? { nodePath:action.nodePath } : {}),
          ...(action.dialogueMode ? { dialogueMode:action.dialogueMode } : {}),
          ...(action.actionText ? { actionText:action.actionText } : {}),
          ...(action.actionTextEn ? { actionTextEn:action.actionTextEn } : {}),
          ...(action.targetName ? { targetName:action.targetName } : {}) };
      });
    /* 행동 주체는 offscreen으로 명시되지 않은 한 화면에 있어야 한다. 이 규칙이
       subject="Lee" / action actor="Hyun-woo"처럼 같은 배우가 서로 반대 지시를
       받는 출력을 막는다. 카메라 메타데이터를 고치되 원본 IR은 변경하지 않는다. */
    const requiredVisibleIds = new Set(shotActions.filter((action?: any) => !action.offscreen && !action.placeholderDialogue)
      .map((action?: any) => action.actorId).filter(Boolean));
    requiredVisibleIds.forEach((actorId?: any) => {
      const actor = actorFor(actorId, actors);
      if (!actor || visibleIds.has(String(actor.id))) return;
      visibleIds.add(String(actor.id));
      visibleActors.push(actorSummary(actor));
      warnings.push({ code:'VISIBILITY_RECONCILED', shotId:'SHOT_' + String(index + 1).padStart(2, '0'),
        actorId:String(actor.id), message:'An on-screen action actor was missing from camera visibility and was restored to the frame.' });
    });
    const unobservedActors = actors.filter((actor?: any) => !visibleIds.has(String(actor.id))).map(actorSummary);
    visibleActors.filter((actor?: any) => !validReferenceTag(actor.referenceTag)).forEach((actor?: any) => {
      warnings.push({ code:'MISSING_ACTOR_REFERENCE', shotId:'SHOT_' + String(index + 1).padStart(2, '0'),
        actorId:actor.actorId,
        message:'Visible actor has no @Image/@Video identity binding for this cut first frame.' });
    });
    const placeholderActors = new Set();
    const resolvedDialogues = shotDialogues.filter((dialogue?: any) => {
      if (!dialogue.placeholderDialogue) return true;
      placeholderActors.add(dialogue.actorId || dialogue.name || 'unknown'); return false;
    }).map((dialogue?: any) => ({ ...dialogue, offscreen:!visibleIds.has(String(dialogue.actorId)) }));
    const resolvedActions = shotActions.filter((action?: any) => {
      if (!action.placeholderDialogue) return true;
      placeholderActors.add(action.actorId || action.name || 'unknown'); return false;
    });
    placeholderActors.forEach((actorId?: any) => warnings.push({
      code:'DIALOGUE_TEXT_REQUIRED', shotId:'SHOT_' + String(index + 1).padStart(2, '0'), actorId,
      message:'A mouth/line placeholder was removed. Add the actual dialogue text and speaker timing.'
    }));
    if (cut.duration > MAX_RELIABLE_CUT_SEC + EPSILON) warnings.push({
      code:'LONG_CUT_REVIEW', shotId:'SHOT_' + String(index + 1).padStart(2, '0'), duration:cut.duration,
      message:'Cut exceeds the reliable single-beat window; split it and chain the approved last frame into the next first frame.'
    });
    const shotType = normalizeShotType(foundCoverage.shotType || foundCoverage.type);
    const lensMm = finite(foundCoverage.lensMm, finite(foundCoverage.lens, defaultLens));
    const cutId = cleanText(source.segmentId || source.cutId || ('CUT ' + formatTime(cut.in) + '-' + formatTime(cut.out)));
    const intent = shotIntents.resolve({ cut:source, coverage:foundCoverage, actors,
      actions:actions.filter((action?: any) => !action.placeholderDialogue),
      dialogues:dialogues.filter((dialogue?: any) => !dialogue.placeholderDialogue), start:cut.in, end:cut.out });
    const subjectBinding = foundCoverage.subject || {};
    const focusActor = actorFor(subjectBinding.targetId, actors);
    const focusSemantic = semanticNode(subjectBinding.nodePath);
    const coverageStart = finite(foundCoverage.resolvedInTime,
      finite(foundCoverage.resolvedIn, rangeOf(foundCoverage,totalDuration).in));
    return {
      shotId:'SHOT_' + String(index + 1).padStart(2, '0'),
      cutId,
      ...(ir.semantic?.sceneIR ? {authoredTiming:true} : {}),
      timeRange:{ in:cut.in, out:cut.out },
      chainFromPrevious:index > 0,
      camera:{
        cameraId:String(source.cameraId || foundCoverage.cameraId || ''),
        coverageId:String(foundCoverage.coverageId || foundCoverage.id || ''),
        coverageType:shotType,
        resolvedStart:coverageStart,
        localTimeRange:{ in:cut.in-coverageStart, out:cut.out-coverageStart },
        /* 2026-09-26: cameraMove/verticalAngle/ots가 sceneSubjects 배열의 존재에
           묶여 있으면, 프레이밍 데이터가 없는 컷은 카메라 스펙을 전부 잃고
           "authored on the board" 폴백으로 떨어졌다. 필드별로 분리한다. */
        ...(foundCoverage.composition ? {
          ...(Array.isArray(foundCoverage.composition.sceneSubjects) ? {
            framing:foundCoverage.composition.sceneSubjects.map((subject?: any) =>({...subject,
              name:cleanText(actorFor(subject.actorId,actors)?.name||subject.actorId)}))
          } : {}),
          ...(foundCoverage.composition.cameraMove ? {movement:foundCoverage.composition.cameraMove} : {}),
          ...(foundCoverage.composition.verticalAngle ? {verticalAngle:foundCoverage.composition.verticalAngle} : {}),
          ...(foundCoverage.composition.ots === true ? {ots:true} : {})
        } : {}),
        ...(foundCoverage.subject && foundCoverage.subject.nodePath
          ? { nodePath:cleanText(foundCoverage.subject.nodePath) } : {}),
        ...(Number.isFinite(lensMm) ? { lensMm } : {})
      },
      ...(focusSemantic ? { focusBinding:{
        targetId:String(subjectBinding.targetId || ''),
        targetName:cleanText(focusActor && focusActor.name || ''),
        nodePath:cleanText(subjectBinding.nodePath),
        semantic:focusSemantic
      } } : {}),
      visibleActors,
      unobservedActors,
      dialogues:resolvedDialogues,
      dialogueMode:resolvedDialogues.length === 1 ? resolvedDialogues[0].dialogueMode
        : [...new Set(resolvedDialogues.map((line?: any) => line.dialogueMode))],
      actions:resolvedActions,
      intent:{ type:intent.intentType, description:intent.shotIntent,
        source:intent.intentSource, confidence:intent.intentConfidence, clear:intent.isClear }
    };
  });
  /* 대사 무결성 — 어느 컷에도 못 들어간 대사를 드러낸다.
     2026-10-06 S#8 실측: blocking 대사 누적 확장이 마지막 대사를 34.5–37s
     (클립 24.5s)로 밀자 '{확인해 봐야지.}'가 컷 다섯 개 어디에도 없이 사라지고
     그 자리는 앞 대사(14–24s)가 채웠다. 컷 경계를 넘는 대사 자체는 정상이다
     (line 이 두 클립에서 들리는 것이 맞다 — 복제를 막지 않는다). 조용히
     사라지는 것만 막는다. */
  dialogues.forEach((line?: any) => {
    const covering = shots.filter((shot?: any) => line.in < shot.timeRange.out - EPSILON
      && line.out > shot.timeRange.in + EPSILON);
    if (!covering.length) warnings.push({ code:'DIALOGUE_OUTSIDE_CUTS',
      actorId:line.who, text:line.text, in:line.in, out:line.out,
      message:'대사가 어느 컷에도 들어가지 않아 프롬프트에서 사라진다 — 클립 길이 밖으로 밀렸는지 확인.' });
  });
  return { version:'XCONDA_SHOT_PROMPT_IR_v1', target:'SeaDance 2.5',
    sceneId:String(ir && ir.scene && ir.scene.id || 'scene_001'), totalDuration, shots, warnings };
}

function formatTime(value?: any) {
  return Number(value).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}

function joinNames(actors?: any, language?: any) {
  const names = actors.map((actor?: any) => cleanText(actor.name)).filter(Boolean);
  if (!names.length) return '';
  if (names.length === 1) return names[0];
  return language === 'ko' ? names.join(', ') : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
}

function firstFrameIdentitySentence(shot?: any, language?: any) {
  const tagged = (shot.visibleActors || []).filter((actor?: any) => validReferenceTag(actor.referenceTag));
  if (!tagged.length) return '';
  const bindings = tagged.map((actor?: any) => actor.referenceTag + ' ' + actor.name).join('; ');
  return language === 'ko'
    ? '첫 프레임 인물 레퍼런스 — ' + bindings + '. 각 인물의 얼굴·체형·의상을 해당 태그와 일치시킨다.'
    : 'FIRST FRAME IDENTITY — ' + bindings + '. Match each face, body, and wardrobe to its tagged reference.';
}

const TEMPO_WORDS: Record<string, { ko: string; en: string }> = Object.freeze({
  /* still 은 넣지 않는다: 의도 표 대부분이 still 이라 "미세하게"가 붙으면 동작이 더 줄어든다. */
  slow: { ko: '천천히 ', en: 'slowly ' }
});

function actionSentence(action?: any, language?: any) {
  const type = String(action.actionType || '').toLowerCase();
  const ko: Record<string, string> = { walk:'걷는다', walking:'걷는다', run:'달린다', running:'달린다', sit:'앉는다',
    stand:'일어선다', look_at:'바라본다', hesitate:'머뭇거린다', enter:'들어온다', exit:'나간다' };
  const en: Record<string, string> = { walk:'walks', walking:'walks', run:'runs', running:'runs', sit:'sits down',
    stand:'stands up', look_at:'looks toward the target', hesitate:'hesitates', enter:'enters', exit:'exits' };
  /* 2026-11-30 (BB-FIX3) 테이블로 걸어오기·끄덕이기가 'moves'·'gestures'로 뭉개졌다. 이미 앉아 있는 상태(「앉아 있다」)는
     앉는 동작('sits down')이 아니라 상태로 쓴다 — 그래야 모델이 첫 프레임부터 앉혀 둔다 */
  Object.assign(ko, { approach_table:'테이블 쪽으로 걸어온다', approach:'다가온다', nod:'고개를 끄덕인다', shake_head:'고개를 젓는다' });
  Object.assign(en, { approach_table:'walks over to the table', approach:'walks over', nod:'nods', shake_head:'shakes their head' });
  const seatedState = type === 'sit' && /앉아\s*(?:있|있는)|(?:is|remains?|stays?)\s+(?:seated|sitting)|\bseated\b/i.test(String(action.actionText || ''));
  if (seatedState) { ko.sit = '이미 의자에 앉아 있다'; en.sit = 'is already seated'; }
  const focus = semanticNode(action.nodePath);
  /* 이동 동사에 목적지(target)가 있으면 "진아 쪽으로 걸어간다"로 말한다.
     원문 동작 문장(actionText, 예: "walk")보다 목적지가 우선한다. (2026-11-30) */
  const MOVE_DEST: Record<string, { ko: string; en: string }> = { walk:{ ko:'걸어간다', en:'walks' }, walking:{ ko:'걸어간다', en:'walks' },
    run:{ ko:'달려간다', en:'runs' }, running:{ ko:'달려간다', en:'runs' }, move:{ ko:'간다', en:'moves' } };
  const dest = action.targetName && MOVE_DEST[type]
    ? { ko: action.targetName + ' 쪽으로 ' + MOVE_DEST[type].ko, en: MOVE_DEST[type].en + ' toward ' + action.targetName }
    : null;
  const timed = typeof action.rootMotion === 'boolean' && action.timeRange;
  const prefix = timed ? (language === 'ko' ? formatTime(timed.in)+'–'+formatTime(timed.out)+'초: '
    : 'From '+formatTime(timed.in)+'s to '+formatTime(timed.out)+'s: ') : '';
  /* 기존 표(ko/en)가 먼저다 — 지금까지 나가던 문장을 바꾸지 않는다.
     표에 없을 때만 Motion 20 어휘로 의미를 찾는다. */
  const canonical = !ko[type] && motionVocabulary
    ? motionVocabulary.get(motionVocabulary.resolve(
      { actionType: action.actionType, text: action.actionText, rootMotion: action.rootMotion },
      { fallback: false }).id) : null;
  /* 속도 단어는 수치가 아니라 말로 넣는다 — sanitizePrompt가 수치(m/s)를 지우기 때문이다. */
  const tempo = TEMPO_WORDS[String(action.tempo || '').toLowerCase()] || null;
  if (language === 'ko') return prefix + action.name + '가 '
    + (tempo ? tempo.ko : '')
    + (dest ? dest.ko : ((seatedState ? ko.sit : action.actionText) || ko[type] || (canonical && canonical.ko + '(으)로 움직인다') || type.replace(/_/g, ' ') + ' 동작을 한다'))
    + (focus ? ' — ' + focus.ko + '의 움직임을 명확히 보여준다' : '') + '.';
  const englishText = seatedState ? en.sit : action.actionTextEn || (!/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(action.actionText || '') ? action.actionText : '');
  return prefix + action.name + ' '
    + (tempo ? tempo.en : '')
    + (dest ? dest.en : (englishText || en[type] || (canonical && canonical.en + 's') || 'performs the specified action'))
    + (focus ? ', clearly showing the ' + focus.en : '') + '.';
}

const NUMBER_TOKEN = '[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?';
const INTERNAL_FIELDS = 'position|coordinates|distance_m|speed_mps|targetId|nodePath|subjectBinding|actorId|coverageId|cameraId|hdg|rawStartTime|rawDuration|expandedStart|expandedEnd|expandedDuration';
function coordinateArray(flags?: any) {
  return new RegExp('\\[\\s*'+NUMBER_TOKEN+'(?:\\s*,\\s*'+NUMBER_TOKEN+'){1,3}\\s*\\]',flags+'i');
}
function internalAssignment(flags?: any) {
  return new RegExp('\\b(?:'+INTERNAL_FIELDS+')"?\\s*[:=]\\s*(?:\\{[^{}]*\\}|\\[[^\\]]*\\]|"[^"]*"|[^,;}\\n]*)',flags);
}
export function sanitizePrompt(text?: any) {
  return cleanText(text)
    .replace(internalAssignment('gi'), '')
    .replace(coordinateArray('g'), '')
    .replace(new RegExp('\\b[xyz]"?\\s*[:=]\\s*'+NUMBER_TOKEN,'gi'), '')
    .replace(new RegExp(NUMBER_TOKEN+'\\s*(?:m(?:/s)?\\b|미터(?:/초|/s)?)','gi'), '')
    .replace(/\[\s*-?\d+(?:\.\d+)?\s*,\s*-?\d+(?:\.\d+)?\s*,\s*-?\d+(?:\.\d+)?\s*\]/g, '')
    .replace(/"?(?:position|coordinates|distance_m|speed_mps)"?\s*:\s*\{?[^,;}\n]*/gi, '')
    .replace(/"?(?:targetId|nodePath|subjectBinding|actorId|coverageId|cameraId)"?\s*[:=]\s*[^,;}\n]*/gi, '')
    .replace(/"?[xyz]"?\s*[:=]\s*-?\d+(?:\.\d+)?/gi, '')
    .replace(/-?\d+(?:\.\d+)?\s*m(?:\/s)?\b/gi, '')
    .replace(/-?\d+(?:\.\d+)?\s*미터(?:\/초|\/s)?/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+([,.])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function focusSentence(shot?: any, language?: any) {
  const binding = shot.focusBinding;
  if (!binding || !binding.semantic) return '';
  const name = cleanText(binding.targetName);
  if (language === 'ko') return (name ? name + '의 ' : '') + binding.semantic.ko
    + '을 정밀하게 포착하는 초점 구도를 사용한다.';
  return 'Use precise focused framing on ' + (name ? name + "'s " : '') + binding.semantic.en + '.';
}

/* A4 컷별 카메라 역할 한 줄 — 관찰자로 머무는지, 동행·추적하는지를 선언한다.
   composition.cameraMove(locked/faint_handheld + 보드 무빙 어휘)가 있으면 따르고,
   없으면 인서트·초점 유무로 관찰자/세부 관찰자를 가른다. 좌표·숫자·내부 키 없음. */
export function cameraRoleSentence(shot?: any, language?: any) {
  const ko = language === 'ko';
  const movement = String((shot.camera && shot.camera.movement) || '').toLowerCase();
  const fixed = /lock|static|fix/.test(movement);
  const handheld = /handheld/.test(movement);
  const follow = /track|follow|truck|dolly|pull|orbit|arc|spiral|crane|pan|tilt|whip|mov/.test(movement);
  const detailMove = /zoom|macro/.test(movement);
  const detailShot = detailMove || shot.camera.coverageType === 'insert'
    || shot.camera.coverageType === 'extreme_close' || !!shot.focusBinding;
  /* 2026-11-30 (BB-FIX3) 밀고 들어가기·빠지기는 '따라간다'가 아니라 그 무빙 그대로 쓴다 */
  if (/dolly[-_ ]?in|push[-_ ]?in|zoom[-_ ]?in/.test(movement)) return ko ? '카메라가 인물 쪽으로 천천히 밀고 들어간다(push-in).'
    : 'The camera slowly pushes in toward the subject.';
  if (/dolly[-_ ]?out|pull[-_ ]?(?:back|out)|zoom[-_ ]?out/.test(movement)) return ko ? '카메라가 천천히 뒤로 빠진다(pull-back).'
    : 'The camera slowly pulls back from the subject.';
  if (handheld) return ko ? '카메라는 미세한 흔들림으로 현장에 동행한다.'
    : 'The camera accompanies the moment with subtle handheld motion.';
  if (follow) return ko ? '카메라는 인물을 따라가며 동행한다.'
    : 'The camera travels with the subject and follows the action.';
  if (fixed) return ko ? '카메라 위치와 구도를 고정한다.'
    : 'Lock the camera in a static position and hold the framing steady.';
  if (detailShot) return ko ? '결정적 세부 부위에 초점과 구도를 고정한다.'
    : 'Lock focus and framing on the decisive visual detail.';
  /* 폴백도 모델이 실행 가능한 지시로 — "보드"는 모델이 모르는 대상이다.
     무빙 데이터가 없으면 보드의 기본 의도는 정지 구도다. (2026-09-26) */
  return ko ? '카메라 위치와 구도를 처음부터 끝까지 유지한다.'
    : 'Keep the camera position and framing steady from the first frame to the last.';
}

/* 카메라 기준 배치 문장. IR 의 spatial.relationships(horizontal 단어)만 쓴다.
   좌표·미터 값은 여기서도 나가지 않는다. (2026-11-30) */
/* 카메라 기준 프레임 좌표: lateral(+오른쪽), depth(+앞). 보드 좌표계 그대로 쓴다. */
function frameOf(cam?: any, p?: any) {
  const h = (+cam.heading || 0) * Math.PI / 180;
  const dx = (+p.x || 0) - (+cam.x || 0), dy = (+p.y || 0) - (+cam.y || 0);
  const lateral = dx * Math.cos(h) + dy * Math.sin(h);
  const depth = -dx * Math.sin(h) + dy * Math.cos(h);
  const side = lateral > 1 ? 'right' : (lateral < -1 ? 'left' : 'center');
  const plane = depth < 0 ? 'behind' : (depth < 1 ? 'foreground' : (depth > 6 ? 'background' : 'midground'));
  return { side, plane };
}
const SIDE_KO: Record<string, string> = { right:'오른쪽', left:'왼쪽', center:'중앙' };
const PLANE_KO: Record<string, string> = { foreground:'전경', midground:'중경', background:'후경', behind:'카메라 뒤' };
function setLayoutSentence(shot?: any, language?: any) {
  const pieces = shot.setPieces || [];
  const near = (shot.visibleActors || []).filter((actor?: any) => actor.near);
  if (!pieces.length && !near.length) return '';
  if (language === 'ko') {
    const parts = pieces.map((p?: any) => p.name + ': 화면 ' + SIDE_KO[p.side] + ' ' + PLANE_KO[p.plane])
      .concat(near.map((a?: any) => a.name + ': ' + a.near + ' 옆'));
    return '배치 — ' + parts.join('; ') + '.';
  }
  const parts = pieces.map((p?: any) => p.name + ': frame-' + p.side + ', ' + p.plane)
    .concat(near.map((a?: any) => a.name + ': beside ' + a.near));
  return 'SET LAYOUT — ' + parts.join('; ') + '.';
}
const HORIZONTAL_KO: Record<string, string> = { 'directly ahead':'정면', 'to the right':'오른쪽', 'to the left':'왼쪽', 'behind':'뒤' };
function spatialSentence(shot?: any, language?: any) {
  const parts = (shot.visibleActors || [])
    .filter((actor?: any) => actor.spatial && actor.spatial.horizontal)
    .map((actor?: any) => {
      const h = String(actor.spatial.horizontal);
      return language === 'ko'
        ? actor.name + ': ' + (HORIZONTAL_KO[h] || h)
        : actor.name + ': ' + h;
    });
  if (!parts.length) return '';
  return language === 'ko'
    ? '카메라 기준 배치 — ' + parts.join(', ') + '.'
    : 'CAMERA-RELATIVE LAYOUT — ' + parts.join(', ') + '.';
}

export function compileShot(shot?: any, language?: any) {
  const type = SHOT_LABELS[shot.camera.coverageType] || 'MEDIUM';
  const visible = joinNames(shot.visibleActors, language);
  const unobserved = joinNames(shot.unobservedActors, language);
  const lines = [];
  const actionLine = (action?: any) => {
    const offscreen = action.offscreen === true
      || !shot.visibleActors.some((actor?: any) =>actor.actorId===action.actorId);
    return (offscreen ? (language==='ko'?'화면 밖 행동: ':'Off-screen action: '):'')
      + actionSentence(action,language);
  };
  const dialogueTiming = (dialogue?: any) => !shot.authoredTiming ? '' : language==='ko'
    ? formatTime(dialogue.timeRange.in)+'–'+formatTime(dialogue.timeRange.out)+'초: '
    : 'From '+formatTime(dialogue.timeRange.in)+'s to '+formatTime(dialogue.timeRange.out)+'s: ';
  if (language === 'ko') {
    lines.push('[' + shot.cutId + ' | ' + type + ']');
    if (shot.chainFromPrevious) lines.push('첫 프레임 연속성 — 직전 컷의 승인된 마지막 프레임을 이 컷의 시작 프레임으로 사용한다.');
    const identity = firstFrameIdentitySentence(shot, 'ko');
    if (identity) lines.push(identity);
    lines.push('촬영 의도: ' + shot.intent.description);
    lines.push(cameraRoleSentence(shot, 'ko'));
    lines.push(visible ? '화면에 보이는 인물: ' + visible + '.' : '인물 없이 환경 구도를 유지한다.');
    const layoutKo = spatialSentence(shot, 'ko');
    if (layoutKo) lines.push(layoutKo);
    const setKo = setLayoutSentence(shot, 'ko');
    if (setKo) lines.push(setKo);
    /* 화면 밖 인물은 라벨만 나열하면 모델이 그 인물을 프레임 안에 렌더링할 수 있다.
       "절대 안 보임 + 보이는 흔적(소리·빛·그림자·공기)"으로만 전달한다. (2026-09-26) */
    if (unobserved) lines.push('OFF-SCREEN — ' + unobserved + ': 절대 프레임 안에 보이지 않는다. '
      + unobserved + '의 신체·얼굴·실루엣은 렌더링하지 말고, 존재감은 소리나 기존 빛·그림자·공기의 미세한 변화만으로 전달한다.');
    shot.actions.forEach((action?: any) => lines.push(actionLine(action)));
    shot.actions.filter((action?: any) => action.isInterrupted).forEach(() =>
      lines.push('해당 동작은 대사 구간 동안 잠시 멈췄다가 이어진다.'));
    shot.dialogues.forEach((dialogue?: any) => {
      /* 대사는 "대사 — 화자: {대사}" 라벨 줄에 한 번만 쓴다 (model-profile.md §대사 표기).
         연출 설명 줄에는 대사 원문을 다시 쓰지 않는다. (2026-11-30) */
      lines.push('대사 — ' + dialogue.name + ': {' + dialogue.text + '}');
      lines.push(dialogueTiming(dialogue) + (dialogue.offscreen
        ? dialogue.name + '의 입은 화면에 나오지 않으며 화면 안 인물은 이 대사에 립싱크하지 않는다. 대사는 화면 밖 목소리다.'
        : '이 대사 동안 ' + dialogue.name + '의 입만 움직인다.'));
      lines.push(dialogue.dialogueMode === 'blocking' ? '대사 중 해당 배우의 이동을 멈춘다.' : shot.authoredTiming
        ? '명시된 동작·정지 상태를 유지하며 대사한다. 추가 이동은 만들지 않는다.' : '대사와 동작을 동시에 이어간다.');
    });
    if (shot.focusBinding) lines.push(focusSentence(shot, 'ko'));
    lines.push(type + ' 구도' + (shot.camera.lensMm ? ', ' + shot.camera.lensMm + 'mm 렌즈 스타일' : '')
      + ', 시네마틱 라이팅과 24fps 영화적 무드.');
  } else {
    lines.push('[' + shot.cutId + '] ' + type + ' shot.');
    if (shot.chainFromPrevious) lines.push("FIRST FRAME CONTINUITY — Use the previous cut's approved last frame as this cut's opening frame.");
    const identity = firstFrameIdentitySentence(shot, 'en');
    if (identity) lines.push(identity);
    lines.push(shotIntents.englishDescription({ intentType:shot.intent.type,
      shotIntent:shot.intent.description }));
    lines.push(cameraRoleSentence(shot, 'en'));
    lines.push(visible ? 'VISIBLE IN FRAME — ' + visible + '.' : 'ENVIRONMENT FRAME — no actor is visible.');
    const layoutEn = spatialSentence(shot, 'en');
    if (layoutEn) lines.push(layoutEn);
    const setEn = setLayoutSentence(shot, 'en');
    if (setEn) lines.push(setEn);
    /* Label lists invite the model to render the named character. State the
       negative explicitly and restrict its presence to visible cues. (2026-09-26) */
    if (unobserved) lines.push('OFF-SCREEN — ' + unobserved + ', never visible in frame. Do not render any body, face, or silhouette of '
      + unobserved + '; its presence is felt only through sound and subtle changes in the existing light, shadow, or air.');
    shot.actions.forEach((action?: any) => lines.push(actionLine(action)));
    shot.actions.filter((action?: any) => action.isInterrupted).forEach(() =>
      lines.push('Pause the performance while the line is delivered, then resume the action naturally.'));
    shot.dialogues.forEach((dialogue?: any) => {
      /* Dialogue label line, written once (model-profile.md). The direction line does not repeat the text. */
      lines.push('Dialogue — ' + dialogue.name + ': {' + dialogue.text + '}');
      lines.push(dialogueTiming(dialogue) + (dialogue.offscreen
        ? 'The line is an off-screen voice: keep ' + dialogue.name + "'s mouth out of frame; no on-screen character lip-syncs this line."
        : 'Only ' + dialogue.name + "'s mouth moves for this line."));
      lines.push(dialogue.dialogueMode === 'blocking' ? 'Pause that actor\'s movement while the line is delivered.'
        : shot.authoredTiming ? 'Deliver concurrently with the specified action or hold; do not add travel.'
        : 'Continue the physical action while delivering the line.');
    });
    if (shot.focusBinding) lines.push(focusSentence(shot, 'en'));
    lines.push((shot.camera.lensMm ? shot.camera.lensMm + 'mm lens style, ' : '')
      + 'authored lighting, 24fps film motion; preserve face, wardrobe, screen direction, and set continuity.');
  }
  /* 카메라 스펙 라인은 프레이밍 데이터가 없어도 나간다 — 이전에는
     sceneSubjects 배열이 있어야만 "Locked camera."가 찍혔다. (2026-09-26) */
  const index=language==='ko'?0:1;
  let framingLines=0;
  if (Array.isArray(shot.camera.framing)) {
    const positions: Record<string, string[]> = {left:['왼쪽','left'],center:['중앙','center'],right:['오른쪽','right']};
    const depths: Record<string, string[]> = {foreground:['전경','foreground'],midground:['중경','midground'],background:['후경','background'],far_background:['원경','far background']};
    for(const subject of shot.camera.framing.filter((subject?: any) =>subject.visibility!=='offscreen')) {
      const position=positions[subject.framePosition]?.[index],depth=depths[subject.frameDepth]?.[index];
      if(position||depth){framingLines++;
        lines.push(language==='ko'?'카메라 프레이밍: '+subject.name+' — '+[position,depth].filter(Boolean).join(', ')+'.'
          :'Camera framing: '+subject.name+' — '+[position,depth].filter(Boolean).join(', ')+'.');}
    }
  }
  const moves: Record<string, string[]> = {locked:['고정 카메라','Locked camera'],faint_handheld:['미세한 핸드헬드','Subtle handheld camera']};
  const angles: Record<string, string[]> = {eye_level:['눈높이 앵글','Eye-level angle'],low_angle:['로우 앵글','Low angle'],high_angle:['하이 앵글','High angle']};
  const movementKey=String(shot.camera.movement||'').toLowerCase();
  if(moves[movementKey])lines.push(moves[movementKey][index]+'.');
  if(angles[shot.camera.verticalAngle])lines.push(angles[shot.camera.verticalAngle][index]+'.');
  if(shot.camera.ots)lines.push(language==='ko'?'오버숄더 구도.':'Over-the-shoulder framing.');
  if(framingLines)lines.push(language==='ko'?'화면 내 위치는 카메라 구도이며 추가 동선 지시가 아니다.'
    :'Screen positions describe camera composition, not additional actor travel.');
  return sanitizePrompt(lines.join(' '));
}

export function promptLeaks(prompt?: any, nodePaths: any = []) {
  const checks = [
    coordinateArray(''),
    internalAssignment('i'),
    new RegExp('\\b[xyz]"?\\s*[:=]\\s*'+NUMBER_TOKEN,'i'),
    new RegExp(NUMBER_TOKEN+'\\s*(?:m(?:/s)?\\b|미터(?:/초|/s)?)','i'),
    /\[\s*-?\d+(?:\.\d+)?\s*,\s*-?\d+(?:\.\d+)?\s*,\s*-?\d+(?:\.\d+)?\s*\]/,
    /"?(?:position|coordinates|distance_m|speed_mps)"?\s*:/i,
    /"?[xyz]"?\s*[:=]\s*-?\d/i,
    /-?\d+(?:\.\d+)?\s*m(?:\/s)?\b/i,
    /-?\d+(?:\.\d+)?\s*미터(?:\/초|\/s)?/,
    /\b(?:targetId|nodePath|subjectBinding|actorId|coverageId|cameraId)\b/i,
    ...nodePaths.filter(Boolean).map((value?: any) => new RegExp(String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'))
  ];
  return checks.filter((pattern?: any) => pattern.test(prompt)).map((pattern?: any) => String(pattern));
}

export function compile(ir?: any, options: any = {}) {
  const shotIR = serializeCutPlan(ir);
  /* IR 의 관계(카메라 기준 horizontal)를 보이는 인물에 붙인다. (2026-11-30) */
  const relationById = new Map((ir.spatial && ir.spatial.relationships || [])
    .map((rel?: any) => [String(rel.id), rel.spatialRelation]));
  shotIR.shots.forEach((shot?: any) => (shot.visibleActors || []).forEach((actor?: any) => {
    const spatial = relationById.get(String(actor.actorId));
    if (spatial) actor.spatial = spatial;
  }));
  /* 장소(소품) 배치: 카메라 기준 좌우·전후와, 가까운 인물 옆 관계를 IR 좌표에서 계산한다.
     좌표는 문장에 나가지 않는다. (2026-11-30) */
  const cam = (ir.cinematic && ir.cinematic.camera) || {};
  const subjectById: Map<string, any> = new Map((ir.spatial && ir.spatial.subjects || []).map((s?: any) => [String(s.id), s]));
  const setPieces = (ir.spatial && ir.spatial.landmarks || [])
    .filter((l?: any) => l && l.name && l.kind !== 'location').slice(0, 6);
  shotIR.shots.forEach((shot?: any) => {
    shot.setPieces = setPieces.map((l?: any) => ({ name: cleanText(l.name), ...frameOf(cam, l.position || {}) }));
    (shot.visibleActors || []).forEach((actor?: any) => {
      const s = subjectById.get(String(actor.actorId));
      if (!s) return;
      let best = null;
      for (const l of setPieces) {
        const p: any = l.position || {};
        const d = Math.hypot((+s.x || 0) - (+p.x || 0), (+s.y || 0) - (+p.y || 0));
        if (d <= 2.5 && (!best || d < best.d)) best = { name: cleanText(l.name), d };
      }
      if (best) actor.near = best.name;
    });
  });
  const koSegments = shotIR.shots.map((shot?: any) => compileShot(shot, 'ko'));
  const enSegments = shotIR.shots.map((shot?: any) => compileShot(shot, 'en'));
  const referenceLines=[];
  const referencePairs=new Set();
  const bindings=ir.semantic?.sceneIR?.referenceBindings;
  if(bindings)for(const [id, binding] of Object.entries(bindings) as [string, any][]) {
    const name=actorFor(id,ir.spatial.subjects)?.name||id;
    const slot=cleanText(binding && binding.slot);
    /* 같은 인물·같은 태그는 한 번만 — 선언(referenceBindings)과 배우 태그
       (referenceTag)가 모두 있으면 헤더에 중복 줄이 생긴다. (2026-09-26) */
    if(slot)referencePairs.add(name+' → '+slot);
    referenceLines.push(name+' → '+slot+' ('+(binding && binding.type)+')');
  }
  for (const actor of ir.spatial?.subjects || []) {
    if (!validReferenceTag(actor.referenceTag)) continue;
    const pair=(actor.displayName || actor.name || actor.id)+' → '+actor.referenceTag;
    if (referencePairs.has(pair)) continue;
    const line=pair+' (identity)';
    if (!referenceLines.includes(line)) referenceLines.push(line);
  }
  const referenceHeader=referenceLines.length?sanitizePrompt('Reference bindings: '+referenceLines.join('; '))+'\n\n':'';
  const promptKo = referenceHeader+koSegments.join('\n\n');
  const promptEn = referenceHeader+enSegments.join('\n\n');
  const nodePaths = shotIR.shots.flatMap((shot?: any) => [
    shot.camera && shot.camera.nodePath,
    ...(shot.actions || []).map((action?: any) => action.nodePath)
  ]);
  const leaks = [...promptLeaks(promptKo, nodePaths), ...promptLeaks(promptEn, nodePaths)];
  if (leaks.length) fail('PROMPT_COORDINATE_LEAK', '최종 프롬프트에 좌표 또는 미터 값이 남아 있습니다.');
  /* 무결성 검사 (lint_prompt.py 의 bad-range · unbalanced-dialogue · placeholder 에 대응, 2026-11-30).
     조용히 버려지던 경우를 경고로 드러낸다. */
  const integrityWarnings = [];
  for (const a of (ir.temporal && ir.temporal.actions) || []) {
    if (!a || a.source === 'derived') continue;
    const r = rangeOf(a, ir.scene && ir.scene.duration);
    if (!(r.out > r.in)) integrityWarnings.push({ code:'ACTION_ZERO_DURATION',
      actorId:String(a.subject || a.actor || ''),
      message:'액션의 시작·끝 시간이 같거나 거꾸로라 프롬프트에서 빠졌다. 시간 필드(start/end 또는 duration)를 확인하라.' });
  }
  for (const [language, text] of [['ko', promptKo], ['en', promptEn]]) {
    const open = (String(text).match(/\{/g) || []).length;
    const close = (String(text).match(/\}/g) || []).length;
    if (open !== close) integrityWarnings.push({ code:'UNBALANCED_DIALOGUE_BRACES', language,
      message:'대사 중괄호 {} 짝이 맞지 않는다. 대사 원문에 중괄호가 섞였는지 확인하라.' });
  }
  if (/needs a specific subject|performs the specified action/.test(promptEn + ' ' + promptKo)) {
    integrityWarnings.push({ code:'PLACEHOLDER_TEXT_LEAK',
      message:'자리 채우기 문장이 최종 프롬프트에 남아 있다. 샷 의도나 동작 문장을 보드에 직접 적어라.' });
  }
  return {
    version:'XCONDA_SEADANCE_PROMPT_v1', target:options.target || 'SeaDance 2.5',
    warnings:[...(shotIR.warnings || []), ...integrityWarnings,
      ...enSegments.map((segment?: any, i?: any)=>segment.includes('performs the specified action')
        ? {code:'ACTION_TEXT_MISSING',shotId:shotIR.shots[i].shotId,
           message:'An action fell back to "performs the specified action"; the model has no content for it. Author an explicit actionText/actionTextEn on the board.'}
        : null).filter(Boolean),
      ...shotIR.shots.flatMap((shot?: any) => shot.actions.filter((action?: any) =>
      /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(action.actionText || '') && !action.actionTextEn)
      .map((action?: any) => ({code:'ACTION_TRANSLATION_REQUIRED',shotId:shot.shotId,actorId:action.actorId,
        message:'English action uses the action-type summary; supply actionTextEn for full detail.'})))],
    shotIR, koSegments, enSegments, promptKo, promptEn,
    bilingualPrompt:'[한국어 확인용]\n' + promptKo + '\n\n[English · SeaDance 2.5 input]\n' + promptEn,
    coordinateFree:true
  };
}
