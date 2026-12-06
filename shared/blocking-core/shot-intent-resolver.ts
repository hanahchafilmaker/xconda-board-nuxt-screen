/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* Deterministic shot-intent inference for authored and legacy camera cuts. */

export const EPSILON = 0.001;
const REACTION_ACTIONS = /react|reaction|recoil|freeze|hesitat|pause|look|stare|flinch|surpris|놀라|멈추|바라|쳐다|주저|얼어/iu;
const DETAIL_ACTIONS = /hand|finger|touch|grip|pick|open|close|write|phone|key|손|손가락|잡|쥐|꺼내|열|닫|버튼|열쇠/iu;

function finite(value?: any, fallback: any = NaN) {
  return value !== null && value !== '' && Number.isFinite(+value) ? +value : fallback;
}

function clean(value?: any) {
  return String(value == null ? '' : value).replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

function rangeOf(item?: any, fallbackStart: any = 0, fallbackEnd: any = Infinity) {
  const range = Array.isArray(item && item.range) ? item.range : [];
  const start = finite(item && item.in, finite(item && item.start,
    finite(item && item.startTime, finite(range[0], fallbackStart))));
  const explicitEnd = finite(item && item.out, finite(item && item.end,
    finite(item && item.endTime, finite(range[1]))));
  const duration = finite(item && item.duration);
  const end = Number.isFinite(explicitEnd) ? explicitEnd
    : Number.isFinite(duration) ? start + duration : fallbackEnd;
  return { start, end };
}

function overlaps(item?: any, start?: any, end?: any) {
  const range = rangeOf(item);
  return range.start < end - EPSILON && range.end > start + EPSILON;
}

function referenceOf(value?: any) {
  return String(value == null ? '' : value).replace(/^character_/, '');
}

function actorFor(reference?: any, actors?: any) {
  const ref = referenceOf(reference);
  return (actors || []).find((actor?: any) => referenceOf(actor && actor.id) === ref
    || clean(actor && actor.name) === clean(reference)) || null;
}

function displayName(reference?: any, actors?: any, fallback: any = '대상') {
  const actor = actorFor(reference, actors);
  return clean(actor && actor.name || reference || fallback);
}

function sameActor(left?: any, right?: any, actors?: any) {
  const leftActor = actorFor(left, actors);
  const rightActor = actorFor(right, actors);
  if (leftActor && rightActor) return referenceOf(leftActor.id) === referenceOf(rightActor.id);
  return referenceOf(left) === referenceOf(right);
}

function subjectReference(coverage?: any, cut?: any) {
  const source = coverage || {};
  return source.subject && source.subject.targetId != null ? source.subject.targetId
    : source.subjectId != null ? source.subjectId
    : cut && cut.subjectId != null ? cut.subjectId : '';
}

function authoredIntent(cut?: any, coverage?: any) {
  for (const source of [cut, coverage]) {
    if (!source) continue;
    const value = source.shotIntent != null ? source.shotIntent
      : source.intentDescription != null ? source.intentDescription : source.purpose;
    const description = clean(value && typeof value === 'object' ? value.description || value.label : value);
    if (!description) continue;
    const type = clean(source.intentType || value && value.type || 'authored').toLowerCase();
    const intentSource = clean(source.intentSource || value && value.source || 'authored').toLowerCase();
    const confidence = finite(source.intentConfidence, finite(value && value.confidence,
      intentSource === 'authored' ? 1 : .8));
    return {
      shotIntent:description,
      intentType:type || 'authored',
      intentSource:intentSource || 'authored',
      intentConfidence:confidence,
      isClear:source.intentClear != null ? !!source.intentClear
        : intentSource === 'authored' || !['unclear', 'subject_continuity'].includes(type)
    };
  }
  return null;
}

export function normalizeShotType(value?: any) {
  const raw = clean(value || 'medium').toLowerCase().replace(/[\s-]+/g, '_');
  if (['wide', 'wide_shot', 'ws', 'two_shot', 'master'].includes(raw)) return 'wide';
  if (['full', 'full_shot', 'fs'].includes(raw)) return 'full';
  if (['closeup', 'close_up', 'cu'].includes(raw)) return 'close_up';
  if (['extreme_close', 'extreme_close_up', 'ecu'].includes(raw)) return 'extreme_close';
  return raw === 'insert' ? 'insert' : 'medium';
}

function eventActor(event?: any) {
  return event && (event.actorId || event.subject || event.who || event.actor);
}

function actionText(action?: any) {
  return clean(action && (action.intent || action.goal || action.actionText || action.text
    || action.actionType || action.action || action.type));
}

function dialogueText(dialogue?: any) {
  return clean(dialogue && (dialogue.line || dialogue.text));
}

function result(type?: any, description?: any, confidence?: any, isClear: any = true) {
  return {
    shotIntent:clean(description), intentType:type, intentSource:'derived',
    intentConfidence:confidence, isClear
  };
}

export function resolve(input: any = {}) {
  const cut = input.cut || {};
  const coverage = input.coverage || {};
  const explicit = authoredIntent(cut, coverage);
  if (explicit) return explicit;

  const inferredRange = rangeOf(cut, rangeOf(coverage).start, rangeOf(coverage).end);
  const start = finite(input.start, inferredRange.start);
  const end = finite(input.end, inferredRange.end);
  const totalDuration = finite(input.totalDuration);
  const actors = input.actors || [];
  const subjectRef = subjectReference(coverage, cut);
  const subjectName = displayName(subjectRef, actors);
  const shotType = normalizeShotType(coverage.shotType || coverage.type || cut.shotType);
  const beatRows = input.beats || [];
  const beatEvents = beatRows.flatMap((beat?: any) => (beat && beat.sub || []).map((event?: any) => ({ ...event,
    range:[finite(event.g0, finite(beat.start, start)), finite(event.g1, finite(beat.end, end))] })));
  const withMasterRange = (event?: any) => {
    if (!event || Array.isArray(event.range) || event.start != null || event.startTime != null || event.in != null)
      return event;
    if (Number.isFinite(totalDuration) && event.t0 != null) return { ...event,
      range:[finite(event.t0, 0) * totalDuration, finite(event.t1, finite(event.t0, 0)) * totalDuration] };
    return event;
  };
  const actions = [...(input.actions || []).filter((event?: any) => event && event.type !== 'dialogue'
    && event.kind !== 'dialogue' && event.type !== 'pause' && event.kind !== 'pause'),
    ...beatEvents.filter((event?: any) => event.kind === 'action')].map(withMasterRange)
    .filter((action?: any) => overlaps(action, start, end));
  const dialogues = [...(input.dialogues || []), ...beatEvents.filter((event?: any) => event.kind === 'dialogue')]
    .map(withMasterRange)
    .filter((dialogue?: any) => overlaps(dialogue, start, end));
  const beat = input.beat || beatRows.find((row?: any) => overlaps(row, start, end)) || null;

  if (shotType === 'insert' || coverage.subject && coverage.subject.nodePath) {
    const detailAction = actions.find((action?: any) => DETAIL_ACTIONS.test(actionText(action))) || actions[0];
    const detail = actionText(detailAction);
    return result('reveal_detail', detail
      ? subjectName + '의 세부 동작을 강조한다: ' + detail
      : subjectName + '의 중요한 디테일을 강조해 보여준다.', detail ? .92 : .78);
  }

  if (dialogues.length) {
    const dialogue = dialogues[0];
    const speakerRef = eventActor(dialogue);
    const speakerName = displayName(speakerRef, actors, '화자');
    const line = dialogueText(dialogue);
    if (subjectRef && !sameActor(subjectRef, speakerRef, actors)) {
      return result('show_reaction', speakerName + '의 대사에 대한 ' + subjectName + '의 반응을 포착한다'
        + (line ? ': “' + line + '”' : '.') , .94);
    }
    return result('deliver_dialogue', speakerName + '의 대사 전달과 감정 변화를 포착한다'
      + (line ? ': “' + line + '”' : '.'), .94);
  }

  const subjectAction = actions.find((action?: any) => !subjectRef
    || sameActor(eventActor(action), subjectRef, actors)) || actions[0];
  if (subjectAction) {
    const detail = actionText(subjectAction) || '행동';
    const type = REACTION_ACTIONS.test(detail) ? 'show_reaction' : 'follow_action';
    return result(type, subjectName + '의 ' + detail + (type === 'show_reaction'
      ? ' 순간의 반응을 포착한다.' : ' 행동의 시작과 결과를 따라간다.'), .9);
  }

  const beatText = clean(beat && (beat.intent || beat.goal || beat.label || beat.raw));
  if (beatText) return result('follow_beat', subjectName + '을 중심으로 장면 비트를 보여준다: ' + beatText, .82);

  if (shotType === 'wide' || shotType === 'full') {
    const visible = Array.isArray(coverage.visibleHumanIds) ? coverage.visibleHumanIds
      .map((id?: any) => displayName(id, actors, '')).filter(Boolean) : [];
    const names = visible.length ? visible.join(', ') : subjectName;
    return result('establish_context', '공간과 ' + names + '의 위치 관계를 명확히 설정한다.', .72);
  }

  if (subjectRef) return result('subject_continuity', subjectName
    + '을 계속 보여주지만, 이 순간을 찍는 구체적인 행동·감정 목적은 지정되지 않았다.', .45, false);
  return result('unclear', '촬영 대상과 행동·감정·서사 목적이 지정되지 않았다.', .2, false);
}

export function englishDescription(intent?: any) {
  const type = intent && intent.intentType;
  const descriptions: Record<string, string> = {
    reveal_detail:'Emphasize the decisive visual detail and the action it reveals.',
    show_reaction:'Prioritize the subject reaction and its emotional change.',
    deliver_dialogue:'Prioritize the speaker, line delivery, and emotional shift.',
    follow_action:'Follow the subject action clearly from initiation to result.',
    follow_beat:'Show the authored actor action and its result without adding a new beat.',
    establish_context:'Establish the spatial relationship between the setting and the subjects.',
    subject_continuity:'Keep the subject visually continuous; define a more specific dramatic purpose.',
    unclear:'The shot needs a specific subject, action, emotion, or story purpose.'
  };
  return descriptions[type] || ('Directorial intent: ' + clean(intent && intent.shotIntent));
}

export function shortLabel(intent?: any, maxLength: any = 46) {
  const text = clean(intent && intent.shotIntent);
  return text.length > maxLength ? text.slice(0, Math.max(1, maxLength - 1)) + '…' : text;
}
