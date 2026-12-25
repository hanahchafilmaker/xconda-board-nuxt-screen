// 컷 편집(카드) 규칙 — 화면과 떼어 둔 순수 함수. tests/cut-edit.test.mjs가 검사한다.
// 사람은 카드로 러프(순서·쓸 구간·할 일·메모)를 정하고, Vibe AI 패널이 컷별 계획과 견적으로 바꾼다.
// 순서·길이는 크레딧 없이 바로 반영하고, 영상을 새로 만드는 일은 계획·승인을 거친다.

export type CutTodo = 'memo' | 'trim' | 'redo' | 'make' | 'keep'
export const CUT_TODO_LABEL: Record<CutTodo, string> = {
  memo: '메모대로', trim: '줄이기', redo: '다시 만들기', make: '새로 만들기', keep: '그대로 두기',
}

export interface Cut {
  id: number
  name: string
  thumb: string
  /** 원본 길이(초) */
  src: number
  /** 쓸 구간(초) */
  start: number
  end: number
  todo: CutTodo
  memo: string
  sound: boolean
  take: number
  /** 아직 영상이 없는 컷 */
  blank: boolean
}

export type PlanStatus = 'idle' | 'wait' | 'running' | 'done' | 'failed' | 'stopped'
export interface PlanItem {
  id: number
  kind: 'keep' | 'trim' | 'generate'
  action: string
  note: string
  picked: boolean
  credits: number
  before: Cut
  after: Cut | null
  status: PlanStatus
  decision: '' | 'accepted' | 'rejected'
}

export const MIN_CUT = 0.5
export const MAX_BLANK = 15
/** Seedance 2.5 최소 생성 길이(초) */
export const MIN_GENERATION = 4

export const round1 = (n: number) => Math.round(n * 10) / 10
export const cutLength = (c: Cut) => round1(c.end - c.start)
export const totalLength = (cuts: Cut[]) => round1(cuts.reduce((sum, c) => sum + cutLength(c), 0))
export const secLabel = (n: number) => `${round1(n)}초`
export const todosFor = (c: Cut): CutTodo[] => (c.blank ? ['make', 'memo', 'keep'] : ['memo', 'trim', 'redo', 'keep'])

/** 메모에서 줄일 길이를 읽는다. "3초로"는 목표 길이, "1초만"은 줄일 길이, 숫자가 없으면 1초. */
export function trimByMemo(cut: Cut): { side: 'front' | 'back', seconds: number } {
  const len = cutLength(cut)
  const target = cut.memo.match(/(\d+(?:\.\d+)?)\s*초로/)
  const amount = cut.memo.match(/(\d+(?:\.\d+)?)\s*초/)
  const wanted = target ? len - Number(target[1]) : amount ? Number(amount[1]) : 1
  const side = /앞/.test(cut.memo) && !/뒤/.test(cut.memo) ? 'front' : 'back'
  return { side, seconds: round1(Math.max(0, Math.min(wanted, len - MIN_CUT))) }
}

export interface PlanOptions {
  /** 생성 길이(초) → 크레딧 */
  price: (seconds: number) => number
  /** 여유 구간(초). 청구는 여유를 포함한 실제 생성 길이 기준 */
  buffer: number
  /** 빈 컷마다 첫 프레임을 만들 때 더하는 크레딧 (안 만들면 0) */
  firstFrame: number
  /** 되묻기로 받은 답 ("카메라 움직임" 등) */
  answer: string
  /** 빈 컷 결과에 쓸 그림 (목업) */
  thumbFor: (cut: Cut) => string
}

export function planCuts(cuts: Cut[], o: PlanOptions): PlanItem[] {
  return cuts.map((cut) => {
    const item: PlanItem = {
      id: cut.id, kind: 'keep', action: CUT_TODO_LABEL.keep, note: '', picked: false, credits: 0,
      before: { ...cut }, after: null, status: 'idle', decision: '',
    }
    if (cut.todo === 'keep') return item
    if (cut.todo === 'memo' && !cut.memo.trim()) {
      return { ...item, action: '바꿀 내용 없음', note: '메모가 비어 있어서 그대로 둬요' }
    }
    const note = cut.memo.trim() ? `메모: ${cut.memo.trim()}` : ''
    if (!cut.blank && (cut.todo === 'trim' || /짧|줄여|줄이/.test(cut.memo) && cut.todo === 'memo')) {
      const { side, seconds } = trimByMemo(cut)
      if (!seconds) return { ...item, action: '바꿀 내용 없음', note: '이미 그 길이예요' }
      return {
        ...item, kind: 'trim', picked: true, note,
        action: `${side === 'front' ? '앞' : '뒤'} ${secLabel(seconds)} 줄이기`,
        after: {
          ...cut, todo: 'keep',
          start: side === 'front' ? round1(cut.start + seconds) : cut.start,
          end: side === 'front' ? cut.end : round1(cut.end - seconds),
        },
      }
    }
    const result = Math.max(MIN_GENERATION, Math.ceil(cut.blank ? cutLength(cut) : cut.src))
    return {
      ...item, kind: 'generate', picked: true,
      note: o.answer && /천천/.test(cut.memo) ? `${note} → ${o.answer}` : note,
      action: `${cut.blank ? '새로 만들기' : '다시 만들기'} · 결과 ${result}초`,
      credits: o.price(result + o.buffer) + (cut.blank ? o.firstFrame : 0),
      after: {
        ...cut, todo: 'keep', blank: false, src: result,
        thumb: cut.blank ? o.thumbFor(cut) : cut.thumb,
        take: cut.blank ? 1 : cut.take + 1,
      },
    }
  })
}

export type CutCommand =
  | { type: 'approve' }
  | { type: 'missing' }
  | { type: 'move', index: number, dir: -1 | 1 }
  | { type: 'length', index: number, delta?: number, target?: number }
  | { type: 'redo', index: number, memo: string }
  | { type: 'memo', index: number, memo: string }

/** 입력칸의 말을 카드 동작으로 바꾼다. 번호가 없으면 고른 컷(selected)에 적용한다. */
export function parseCutCommand(raw: string, count: number, selected: number): CutCommand {
  const text = raw.trim()
  if (/^(승인|진행)(할게|해|하|$)/.test(text)) return { type: 'approve' }
  const num = text.match(/(\d+)\s*번/)
  const index = num ? Number(num[1]) - 1 : selected
  if (index < 0 || index >= count) return { type: 'missing' }
  const body = text.replace(/^\s*\d+\s*번(째)?\s*(컷)?(은|는|을|를|에|만)?\s*/, '')
  const redo = /(재생성|다시\s*(만들|생성|뽑))\S*(\s*(줘|주세요))?/
  if (redo.test(body)) return { type: 'redo', index, memo: body.replace(redo, '').trim() }
  const dir = body.match(/(앞으로|위로|뒤로|아래로)\s*(옮|이동|보내|한\s*칸|$)/)
  if (dir) return { type: 'move', index, dir: /앞|위/.test(dir[1]!) ? -1 : 1 }
  const longer = /길게|늘려|늘이|늘리/.test(body)
  if (longer || /짧게|줄여|줄이/.test(body)) {
    const target = body.match(/(\d+(?:\.\d+)?)\s*초로/)
    if (target) return { type: 'length', index, target: Number(target[1]) }
    const amount = Number(body.match(/(\d+(?:\.\d+)?)\s*초/)?.[1] ?? 1)
    return { type: 'length', index, delta: longer ? amount : -amount }
  }
  return { type: 'memo', index, memo: body }
}
