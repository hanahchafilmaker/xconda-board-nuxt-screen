// 컷 편집(카드) 상태와 Vibe AI 목업 흐름. CardEditScreen(편집)과 CutVibePanel(패널)이 같은 상태를 쓴다.
// 프로젝트마다 한 번 만들어 두므로 패널이나 편집 화면을 닫았다 열어도 편집과 작업이 이어진다(새로고침하면 처음으로).
// 흐름: 러프 첨부 → 레퍼런스(빈 컷) → 되묻기 → 계획·견적(10분) → 승인 → 컷별 생성 → 받기/되돌리기.
import { computed, effectScope, reactive, ref } from 'vue'
import { VIDEO_MODELS, videoPrice } from '~/data/models'
import { QUOTE_BUFFER_SECONDS, QUOTE_TTL } from '~/data/vibe-panel'
import { CREDIT_BALANCE } from '~/data/wallet'
import {
  CUT_TODO_LABEL, MAX_BLANK, MIN_CUT, cutLength, parseCutCommand, planCuts, round1, secLabel, totalLength,
} from '~/data/cut-edit'
import type { Cut, CutTodo, PlanItem } from '~/data/cut-edit'

export interface CutClip { name: string, thumb: string, sec: number }
export type JobStage = 'reading' | 'reference' | 'ask' | 'quote' | 'expired' | 'running' | 'done'
export interface CutJob {
  id: number
  stage: JobStage
  /** 맡긴 순간의 편집 버전. 지금 버전과 다르면 계획이 오래된 것 */
  version: number
  rough: Cut[]
  answer: string
  reference: '' | 'cut' | 'frame'
  items: PlanItem[]
  left: number
  failNext: boolean
}
export interface CutMessage { role: 'user' | 'agent', text: string }

/** 이번 작업 한도 기본값 — 명세 미정 항목(확인 필요) */
const DEFAULT_LIMIT = 1000
/** 첫 프레임 1장 = Seedream 5.5 */
const FIRST_FRAME_CREDIT = 13
const seedance = VIDEO_MODELS.find(m => m.id === 'seedance-2.5')!
const price480 = (seconds: number) =>
  videoPrice(seedance, '480p', seconds, { audio: true, refVideoSec: 0, refImages: 0, hasVideoRef: false }) ?? 0

function createCutEdit(thumbs: string[]) {
  let uid = 0
  const makeCut = (clip: CutClip, over: Partial<Cut> = {}): Cut => ({
    id: ++uid, name: clip.name, thumb: clip.thumb, src: clip.sec, start: 0, end: clip.sec,
    todo: 'memo', memo: '', sound: true, take: 1, blank: false, ...over,
  })
  const blankCut = (over: Partial<Cut> = {}) =>
    makeCut({ name: '새 장면', thumb: '', sec: 3 }, { blank: true, todo: 'make', ...over })
  const pic = (i: number) => thumbs[i % Math.max(1, thumbs.length)] ?? ''
  const sampleCuts = () => [
    makeCut({ name: '오프닝 — 전경', thumb: pic(0), sec: 5 }, { todo: 'trim', memo: '첫 장면이 길어요. 뒤 1초만 줄여 주세요' }),
    makeCut({ name: '주인공 등장', thumb: pic(1), sec: 4 }, { todo: 'redo', memo: '여기서 숨 고르듯 천천히' }),
    makeCut({ name: '제품 클로즈업', thumb: pic(2), sec: 5 }, { todo: 'keep' }),
    blankCut({ name: '사용 장면', memo: '제품을 처음 써 보고 놀라는 표정' }),
    makeCut({ name: '반응 컷', thumb: pic(4), sec: 3 }),
    makeCut({ name: '엔딩 카드', thumb: pic(5), sec: 4 }, { todo: 'keep' }),
  ]

  // ---- 편집 ----
  const cuts = ref<Cut[]>(sampleCuts())
  const selectedId = ref(cuts.value[0]?.id ?? 0)
  const note = ref('')
  const version = ref(0)
  const undoStack = ref<string[]>([])
  const redoStack = ref<string[]>([])
  const selected = computed(() => cuts.value.find(c => c.id === selectedId.value))
  const selectedIndex = computed(() => cuts.value.findIndex(c => c.id === selectedId.value))
  const total = computed(() => totalLength(cuts.value))
  const numberOf = (id: number) => cuts.value.findIndex(c => c.id === id) + 1

  const snapshot = () => JSON.stringify([cuts.value, selectedId.value, note.value])
  const contents = (s: string) => { const [c, , n] = JSON.parse(s); return JSON.stringify([c, n]) }
  /** 되돌리기 한 칸으로 묶어 바꾼다. 내용이 그대로면 기록하지 않는다. */
  function commit(change: () => void) { const before = snapshot(); change(); record(before) }
  function record(before: string) {
    if (contents(before) === contents(snapshot())) return
    undoStack.value = [...undoStack.value.slice(-59), before]
    redoStack.value = []
    version.value++
  }
  function travel(from: typeof undoStack, to: typeof undoStack) {
    const last = from.value.at(-1)
    if (!last) return
    to.value = [...to.value, snapshot()]
    from.value = from.value.slice(0, -1)
    ;[cuts.value, selectedId.value, note.value] = JSON.parse(last)
    version.value++
  }
  const undo = () => travel(undoStack, redoStack)
  const redo = () => travel(redoStack, undoStack)

  function patch(change: Partial<Cut>) { commit(() => { if (selected.value) Object.assign(selected.value, change) }) }
  function moveTo(id: number, to: number) {
    commit(() => {
      const next = [...cuts.value]
      const from = next.findIndex(c => c.id === id)
      if (from < 0 || to < 0 || to >= next.length) return
      next.splice(to, 0, ...next.splice(from, 1))
      cuts.value = next
      selectedId.value = id
    })
  }
  /** 쓸 구간 바꾸기 (기록은 부르는 쪽이 record로 한 번에) */
  function setRange(edge: 'start' | 'end', value: number) {
    const c = selected.value
    if (!c || !Number.isFinite(value)) return
    if (c.blank) c.end = c.src = round1(Math.min(MAX_BLANK, Math.max(1, value)))
    else if (edge === 'start') c.start = round1(Math.max(0, Math.min(value, c.end - MIN_CUT)))
    else c.end = round1(Math.min(c.src, Math.max(value, c.start + MIN_CUT)))
  }
  function removeSelected() {
    commit(() => {
      const i = selectedIndex.value
      cuts.value = cuts.value.filter(c => c.id !== selectedId.value)
      selectedId.value = (cuts.value[i] ?? cuts.value[i - 1])?.id ?? 0
    })
  }
  function addClips(list: CutClip[]) {
    commit(() => {
      const added = list.map(c => makeCut(c))
      cuts.value = [...cuts.value, ...added]
      selectedId.value = added.at(-1)?.id ?? selectedId.value
    })
  }
  function addBlank() { commit(() => { const c = blankCut(); cuts.value = [...cuts.value, c]; selectedId.value = c.id }) }
  function replaceSelected(clip: CutClip) {
    const todo: CutTodo = selected.value?.todo === 'make' ? 'memo' : selected.value?.todo ?? 'memo'
    patch({ name: clip.name, thumb: clip.thumb, src: clip.sec, start: 0, end: clip.sec, take: 1, blank: false, todo })
  }
  function loadSample() { commit(() => { cuts.value = sampleCuts(); selectedId.value = cuts.value[0]!.id }) }

  // ---- Vibe AI (목업) ----
  const panelOpen = ref(false)
  const messages = ref<CutMessage[]>([])
  const job = ref<CutJob | null>(null)
  const balance = ref(CREDIT_BALANCE)
  const limit = ref(DEFAULT_LIMIT)
  const view = ref<'mine' | 'proposal'>('mine')
  let jobSeq = 0
  let quoteTimer: ReturnType<typeof setInterval> | undefined

  const say = (role: CutMessage['role'], text: string) => { messages.value = [...messages.value, { role, text }] }
  const picked = computed(() => job.value?.items.filter(i => i.picked) ?? [])
  const quote = computed(() => picked.value.reduce((sum, i) => sum + i.credits, 0))
  const stale = computed(() => job.value?.stage === 'quote' && job.value.version !== version.value)
  const shortBy = computed(() => Math.max(0, quote.value - balance.value))
  const overBy = computed(() => Math.max(0, quote.value - limit.value))
  const canApprove = computed(() =>
    job.value?.stage === 'quote' && !stale.value && picked.value.length > 0 && !shortBy.value && !overBy.value)
  const undecided = computed(() => job.value?.items.filter(i => i.status === 'done' && !i.decision) ?? [])
  /** 이후(제안)로 이어 볼 때의 컷 */
  const proposal = computed(() => cuts.value.map(c => undecided.value.find(i => i.id === c.id)?.after ?? c))
  const sequence = computed(() => (view.value === 'proposal' ? proposal.value : cuts.value))

  /** 작업이 바뀌었으면(새 대화·다시 전달) 예약한 단계는 버린다. */
  function later(id: number, ms: number, run: (j: CutJob) => void) {
    setTimeout(() => { if (job.value?.id === id) run(job.value) }, ms)
  }
  function handOver() {
    if (!cuts.value.length) return
    if (job.value?.stage === 'running') return
    clearInterval(quoteTimer)
    panelOpen.value = true
    view.value = 'mine'
    const id = ++jobSeq
    job.value = {
      id, stage: 'reading', version: version.value, rough: JSON.parse(JSON.stringify(cuts.value)),
      answer: '', reference: '', items: [], left: QUOTE_TTL, failNext: false,
    }
    say('user', '이 러프대로 맡길게요')
    later(id, 900, advance)
  }
  /** 아직 필요한 답이 있으면 묻고, 없으면 계획을 만든다. */
  function advance(j: CutJob) {
    const working = j.rough.filter(c => c.todo !== 'keep')
    if (!j.reference && working.some(c => c.blank && (c.todo === 'make' || c.memo.trim()))) { j.stage = 'reference'; return }
    if (!j.answer && working.some(c => c.todo !== 'trim' && /천천/.test(c.memo))) { j.stage = 'ask'; return }
    j.items = planCuts(j.rough, {
      price: price480, buffer: QUOTE_BUFFER_SECONDS, answer: j.answer,
      firstFrame: j.reference === 'frame' ? FIRST_FRAME_CREDIT : 0,
      thumbFor: cut => pic(j.rough.findIndex(c => c.id === cut.id) + 3),
    })
    if (!j.items.some(i => i.picked)) {
      job.value = null
      say('agent', '바꿀 컷이 없어요. 할 일을 고르거나 메모를 적어 주세요.')
      return
    }
    j.stage = 'quote'
    startQuoteClock(j)
  }
  function startQuoteClock(j: CutJob) {
    clearInterval(quoteTimer)
    j.left = QUOTE_TTL
    const until = Date.now() + QUOTE_TTL * 1000
    quoteTimer = setInterval(() => {
      if (job.value?.id !== j.id || job.value.stage !== 'quote') { clearInterval(quoteTimer); return }
      job.value.left = Math.max(0, Math.round((until - Date.now()) / 1000))
      if (!job.value.left) { job.value.stage = 'expired'; clearInterval(quoteTimer) }
    }, 1000)
  }
  function giveReference(value: 'cut' | 'frame') {
    const j = job.value
    if (j?.stage !== 'reference') return
    j.reference = value
    say('user', value === 'cut' ? '다른 컷에서 가져올게요' : '첫 프레임부터 만들어 주세요')
    advance(j)
  }
  function giveAnswer(value: string) {
    const j = job.value
    if (j?.stage !== 'ask') return
    j.answer = value
    say('user', value)
    advance(j)
  }
  function approve() {
    const j = job.value
    if (!j || !canApprove.value) return false
    balance.value -= quote.value
    j.items.forEach((i) => { if (i.picked) i.status = i.kind === 'trim' ? 'done' : 'wait' })
    j.stage = 'running'
    clearInterval(quoteTimer)
    runNext(j)
    return true
  }
  function runNext(j: CutJob) {
    const next = j.items.find(i => i.status === 'wait')
    if (!next) { j.stage = 'done'; return }
    next.status = 'running'
    later(j.id, 2200, (now) => {
      const item = now.items.find(i => i.id === next.id)!
      item.status = now.failNext ? 'failed' : 'done'
      if (now.failNext) { balance.value += item.credits; now.failNext = false }
      runNext(now)
    })
  }
  /** 남은 작업만 취소한다. 만드는 중인 컷은 끝까지 만든다. */
  function stop() { job.value?.items.forEach((i) => { if (i.status === 'wait') i.status = 'stopped' }) }
  function rerun(id: number) {
    const j = job.value
    const item = j?.items.find(i => i.id === id)
    if (!j || !item || item.credits > balance.value) return false
    balance.value -= item.credits
    item.status = 'wait'
    if (j.stage === 'done') { j.stage = 'running'; runNext(j) }
    return true
  }
  /** 받은 컷만 내 편집에 넣는다. 그사이 바꾼 순서·메모는 지킨다. 반영한 개수를 돌려준다. */
  function accept(ids: number[]) {
    let applied = 0
    commit(() => {
      for (const item of undecided.value.filter(i => ids.includes(i.id))) {
        const at = cuts.value.findIndex(c => c.id === item.id)
        item.decision = at < 0 ? 'rejected' : 'accepted'
        if (at < 0) continue
        const { name, memo, sound } = cuts.value[at]!
        cuts.value[at] = { ...item.after!, name, memo, sound }
        applied++
      }
    })
    if (!undecided.value.length) view.value = 'mine'
    return applied
  }
  function reject(id: number) {
    const item = undecided.value.find(i => i.id === id)
    if (item) item.decision = 'rejected'
    if (!undecided.value.length) view.value = 'mine'
  }
  function newChat() {
    if (job.value?.stage === 'running') return false
    clearInterval(quoteTimer)
    messages.value = []
    job.value = null
    view.value = 'mine'
    return true
  }

  /** 말로 지시: 순서·길이는 바로 카드에, 크레딧이 드는 일은 계획·승인으로. 되돌릴 수 있는 변경이면 알림 문구를 돌려준다. */
  function command(raw: string): string {
    const text = raw.trim()
    if (!text) return ''
    panelOpen.value = true
    say('user', text)
    if (!cuts.value.length) {
      if (!/러프|초안|짜/.test(text)) { say('agent', '아직 컷이 없어요. “러프 짜 줘”라고 말하면 초안을 만들어요.'); return '' }
      loadSample()
      say('agent', `컷 ${cuts.value.length}개, 총 ${secLabel(total.value)}로 짰어요. 카드에서 순서와 메모를 고친 뒤 맡겨 주세요.`)
      return '러프를 짰어요'
    }
    const cmd = parseCutCommand(text, cuts.value.length, selectedIndex.value)
    if (cmd.type === 'approve') {
      if (!approve()) say('agent', quote.value && !stale.value ? '크레딧이나 한도가 부족해서 시작하지 못했어요.' : '승인할 견적이 없어요. 먼저 러프를 맡겨 주세요.')
      return ''
    }
    if (cmd.type === 'missing') { say('agent', '어느 컷인지 못 찾았어요. “3번 컷 재생성”처럼 말해 주세요.'); return '' }
    const n = cmd.index + 1
    const cut = cuts.value[cmd.index]!
    selectedId.value = cut.id
    if (cmd.type === 'move') {
      const to = cmd.index + cmd.dir
      if (to < 0 || to >= cuts.value.length) { say('agent', '더 옮길 수 없는 자리예요.'); return '' }
      moveTo(cut.id, to)
      say('agent', `${n}번 컷을 ${to + 1}번 자리로 옮겼어요.`)
      return '순서를 바꿨어요'
    }
    if (cmd.type === 'length') {
      const before = cutLength(cut)
      commit(() => setRange('end', cut.start + (cmd.target ?? before + (cmd.delta ?? 0))))
      const after = cutLength(cut)
      if (after === before) { say('agent', `${n}번 컷은 원본 안에서 더 바꿀 수 없어요. 더 길게 하려면 다시 만들어야 해요.`); return '' }
      say('agent', `${n}번 컷을 ${secLabel(after)}로 바꿨어요. 총 ${secLabel(total.value)}예요.`)
      return '길이를 바꿨어요'
    }
    if (cmd.type === 'redo') {
      if (job.value?.stage === 'running') { say('agent', '지금 만드는 작업이 끝나면 맡길 수 있어요.'); return '' }
      commit(() => { cut.todo = cut.blank ? 'make' : 'redo'; if (cmd.memo) cut.memo = cmd.memo })
      say('agent', `${n}번 컷의 할 일을 「${CUT_TODO_LABEL[cut.todo]}」로 바꿨어요. 크레딧이 들어서 견적부터 보여 드릴게요.`)
      handOver()
      return ''
    }
    commit(() => { cut.memo = cmd.memo; if (cut.todo === 'keep') cut.todo = 'memo' })
    say('agent', `${n}번 컷 메모에 적어 뒀어요. 맡기면 계획에 반영할게요.`)
    return '메모를 적었어요'
  }

  return reactive({
    cuts, selectedId, selected, selectedIndex, note, total, version, undoStack, redoStack, numberOf,
    snapshot, record, commit, undo, redo, patch, moveTo, setRange, removeSelected, addClips, addBlank, replaceSelected, loadSample,
    panelOpen, messages, job, balance, limit, view, quote, stale, shortBy, overBy, canApprove, undecided, sequence,
    handOver, giveReference, giveAnswer, approve, stop, rerun, accept, reject, newChat, command,
  })
}

export type CutEdit = ReturnType<typeof createCutEdit>
const sessions = new Map<string, CutEdit>()

/** 프로젝트 이름마다 하나. 브라우저에서 편집 화면을 열 때만 부른다. */
export function useCutEdit(project: string, thumbs: string[]): CutEdit {
  let session = sessions.get(project)
  if (!session) {
    session = effectScope(true).run(() => createCutEdit(thumbs))!
    sessions.set(project, session)
  }
  return session
}
