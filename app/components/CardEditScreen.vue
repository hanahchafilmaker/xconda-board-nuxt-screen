<!-- 컷 편집(카드) — 컷 카드로 러프(순서·쓸 구간·할 일·메모)를 정하고 Vibe AI 패널에 맡긴다.
     타임라인 편집기가 아니다. 순서·길이는 바로 반영하고, 영상을 새로 만드는 일은 패널에서 계획·견적·승인을 거친다.
     상태·목업 흐름은 useCutEdit, 규칙은 data/cut-edit.ts, 패널은 CutVibePanel. 프로젝트 원본은 서버 라이브러리. -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useEventListener, useOnline, useWindowSize } from '@vueuse/core'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Download, MessageSquare, Pause, Play, Plus, Redo2, Trash2, Undo2, Volume2, VolumeX, X } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { CUT_TODO_LABEL, MAX_BLANK, cutLength, secLabel, todosFor, totalLength } from '~/data/cut-edit'
import { useCutEdit } from '~/composables/useCutEdit'
import type { CutClip } from '~/composables/useCutEdit'

const props = withDefaults(defineProps<{
  project: string
  kind?: string
  /** 프로젝트에 있는 영상 (컷 추가·교체에서 고른다) */
  clips?: CutClip[]
  /** 샘플 컷에 쓸 그림 (목업) */
  thumbs?: string[]
  device?: string
}>(), { kind: '영상', clips: () => [], thumbs: () => [], device: 'pc' })
const emit = defineEmits<{ close: [] }>()

const edit = useCutEdit(props.project, props.thumbs)
const online = useOnline()
const { width } = useWindowSize()
const isMo = computed(() => props.device === 'mo' || width.value < 768)
// 패널을 옆에 붙일 자리가 없으면 편집 화면 위에 띄운다.
const docked = computed(() => !isMo.value && width.value >= 1280)
const wide = computed(() => width.value - (docked.value && edit.panelOpen ? 440 : 0) >= 900)

const sheetOpen = ref(false)
const showMemo = ref(true)
const root = ref<HTMLElement | null>(null)

// 패널이 오른쪽에 붙어 있을 때는 알림이 입력칸을 가리지 않게 왼쪽에 띄운다.
function undoToast(text: string) { toast(text, { position: docked.value ? 'bottom-left' : undefined, action: { label: '되돌리기', onClick: () => edit.undo() } }) }

// ---- 이어 보기 ----
const time = ref(0)
const playing = ref(false)
let frame = 0
let last = 0
const total = computed(() => totalLength(edit.sequence))
const current = computed(() => {
  let from = 0
  for (const cut of edit.sequence) {
    const len = cutLength(cut)
    if (time.value < from + len - 0.001) return { cut, offset: time.value - from }
    from += len
  }
  const cut = edit.sequence.at(-1)
  return cut ? { cut, offset: cutLength(cut) } : null
})
const marks = computed(() => {
  let at = 0
  return edit.sequence.slice(0, -1).map((c) => { at += cutLength(c); return at / total.value * 100 })
})
const isProposal = computed(() => edit.view === 'proposal' && edit.undecided.some(i => i.id === current.value?.cut.id))
function startOf(id: number) {
  let at = 0
  for (const c of edit.sequence) { if (c.id === id) return at; at += cutLength(c) }
  return 0
}
function pause() { playing.value = false; cancelAnimationFrame(frame) }
function tick(now: number) {
  time.value += (now - last) / 1000
  last = now
  if (time.value >= total.value) { time.value = total.value; pause(); return }
  frame = requestAnimationFrame(tick)
}
function play() {
  if (!total.value) return
  if (time.value >= total.value - 0.05) time.value = 0
  playing.value = true
  last = performance.now()
  frame = requestAnimationFrame(tick)
}
const togglePlay = () => (playing.value ? pause() : play())
onBeforeUnmount(pause)
watch(total, t => { time.value = Math.min(time.value, t) })
const seek = (e: Event) => { pause(); time.value = Number((e.target as HTMLInputElement).value) }
function setView(v: string) { pause(); edit.view = v as 'mine' | 'proposal'; time.value = 0 }
function compare() { setView('proposal'); if (!docked.value) edit.panelOpen = false; play() }

// ---- 고르기 ----
function select(id: number) {
  pause()
  edit.view = 'mine'
  edit.selectedId = id
  time.value = startOf(id)
  if (isMo.value) sheetOpen.value = true
}
const cardEl = (id: number) => root.value?.querySelector<HTMLElement>(`[data-cut="${id}"]`)
const reveal = (id: number) => nextTick(() => cardEl(id)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }))
function jump(id: number) {
  if (!edit.numberOf(id)) { toast('목록에서 뺀 컷이에요'); return }
  select(id)
  sheetOpen.value = false
  if (!docked.value) edit.panelOpen = false
  reveal(id)
}
/** 패널에서 러프를 고치러 올 때: 그 컷의 메모로 바로 간다. */
function rewrite(id: number) {
  if (edit.numberOf(id)) select(id)
  if (!docked.value) edit.panelOpen = false
  focusMemo()
}
const focusMemo = () => nextTick(() => root.value?.querySelector<HTMLTextAreaElement>('#cut-memo')?.focus())
function move(id: number, dir: number) { edit.moveTo(id, edit.numberOf(id) - 1 + dir); reveal(id) }
function handOver() {
  pause()
  sheetOpen.value = false
  if (edit.job?.stage === 'running') edit.panelOpen = true
  else edit.handOver()
}

// ---- 끌어서 순서 바꾸기 ----
const dragId = ref(0)
const overId = ref(0)
function drop(id: number) {
  if (dragId.value && dragId.value !== id) edit.moveTo(dragId.value, edit.numberOf(id) - 1)
  dragId.value = overId.value = 0
}

// ---- 쓸 구간·메모: 끌거나 쓰는 동안은 바로 보이고, 끝나면 되돌리기 한 칸으로 남긴다 ----
let before = ''
const begin = () => { before ||= edit.snapshot() }
const end = () => { if (before) edit.record(before); before = '' }
const track = ref<HTMLElement | null>(null)
let edge: 'start' | 'end' | '' = ''
function setEdge(which: 'start' | 'end', value: number) {
  pause()
  edit.view = 'mine'
  edit.setRange(which, value)
  const cut = edit.selected
  if (cut) time.value = startOf(cut.id) + (which === 'start' ? 0 : Math.max(0, cutLength(cut) - 0.02))
}
function dragStart(which: 'start' | 'end', e: PointerEvent) {
  begin()
  edge = which
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}
function dragMove(e: PointerEvent) {
  const box = track.value?.getBoundingClientRect()
  if (edge && box && edit.selected) setEdge(edge, (e.clientX - box.left) / box.width * edit.selected.src)
}
function dragEnd() { edge = ''; end() }
function nudge(which: 'start' | 'end', dir: number) {
  if (!edit.selected) return
  begin()
  setEdge(which, edit.selected[which] + dir * 0.1)
  end()
}
function typeEdge(which: 'start' | 'end', e: Event) {
  const el = e.target as HTMLInputElement
  begin()
  setEdge(which, Number(el.value))
  end()
  if (edit.selected) el.value = String(edit.selected[which]) // 범위를 넘게 쓴 숫자를 실제 값으로 되돌린다
}
const pct = (n: number) => `${n / (edit.selected?.src || 1) * 100}%`

// ---- 컷 추가·교체 ----
const picker = ref<'' | 'add' | 'swap'>('')
const chosen = ref<number[]>([])
function openPicker(mode: 'add' | 'swap') { pause(); chosen.value = []; picker.value = mode }
function choose(i: number) {
  if (picker.value === 'swap') chosen.value = [i]
  else chosen.value = chosen.value.includes(i) ? chosen.value.filter(x => x !== i) : [...chosen.value, i]
}
function confirmPick() {
  const list = chosen.value.map(i => props.clips[i]!)
  if (picker.value === 'swap') edit.replaceSelected(list[0]!)
  else edit.addClips(list)
  picker.value = ''
  reveal(edit.selectedId)
}
function addBlank() {
  edit.addBlank()
  picker.value = ''
  if (isMo.value) sheetOpen.value = true
  reveal(edit.selectedId)
  setTimeout(focusMemo) // 모달이 포커스를 돌려준 다음
}
function remove() {
  edit.removeSelected()
  sheetOpen.value = false
  undoToast('목록에서 뺐어요. 원본은 프로젝트에 있어요')
}

useEventListener('keydown', (e: KeyboardEvent) => {
  if (picker.value) return
  const el = e.target as HTMLElement
  const typing = /INPUT|TEXTAREA|SELECT/.test(el.tagName)
  if (e.key === 'Escape') {
    if (sheetOpen.value) sheetOpen.value = false
    else if (edit.panelOpen) edit.panelOpen = false
    else return
    e.preventDefault()
  }
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) {
    e.preventDefault()
    if (e.shiftKey) edit.redo()
    else edit.undo()
  }
  else if (e.key === ' ' && !typing && !el.closest('button,a,[role="slider"]')) { e.preventDefault(); togglePlay() }
})

function exportPremiere() {
  // 서버 프로젝트 기준 프리미어 XML(xmeml) 내보내기 — 프리뷰에서는 목업 파일 생성. 빈 컷은 자리만 비운다.
  const esc = (s: string) => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)
  let at = 0
  const clips = edit.cuts.map((c, i) => {
    const from = at
    at += Math.round(cutLength(c) * 30)
    return c.blank ? '' : `      <clipitem id="clip-${i + 1}"><name>${esc(c.name)}</name><start>${from}</start><end>${at}</end><in>${Math.round(c.start * 30)}</in><out>${Math.round(c.end * 30)}</out></clipitem>`
  }).filter(Boolean).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<xmeml version="4"><sequence><name>${esc(props.project)}</name><rate><timebase>30</timebase></rate><media><video><track>\n${clips}\n</track></video></media></sequence></xmeml>`
  const url = URL.createObjectURL(new Blob([xml], { type: 'application/xml' }))
  const a = document.createElement('a')
  a.href = url; a.download = `${props.project}-premiere.xml`; a.click()
  URL.revokeObjectURL(url)
  toast.success('프리미어 프로젝트 파일(XML)을 내보냈어요 — 프리뷰 목업이에요')
}
</script>

<template>
  <div ref="root" class="fixed inset-0 z-[60] m-0! flex max-w-none! flex-col bg-(--x-bg)" role="dialog" aria-label="카드 편집" data-own-action data-cut-edit>
    <div data-cut-bar class="flex min-h-14 shrink-0 items-center gap-2 border-b border-(--x-border) px-4 py-1.5">
      <XButton variant="outline" size="icon" class="w-11 shrink-0" aria-label="라이브러리로 돌아가기" @click="emit('close')"><ArrowLeft :size="16" /></XButton>
      <div class="mr-auto min-w-0 pl-1">
        <p class="truncate text-(length:--x-text-base) font-bold text-(--x-text)">컷 편집</p>
        <p class="truncate text-(length:--x-text-xs) text-(--x-text-2)">{{ project }}</p>
      </div>
      <div v-if="!isMo || !online" class="min-w-0">
        <p class="truncate text-(length:--x-text-xs)" :class="online ? 'text-(--x-text-3)' : 'text-(--x-error-soft)'" role="status">{{ online ? '저장됐어요' : '저장하지 못했어요. 연결되면 다시 저장할게요' }}</p>
      </div>
      <XButton variant="outline" size="icon" class="w-11 shrink-0" aria-label="되돌리기" title="되돌리기 (Ctrl+Z)" :disabled="!edit.undoStack.length" @click="edit.undo()"><Undo2 :size="16" /></XButton>
      <XButton variant="outline" size="icon" class="w-11 shrink-0" aria-label="다시 하기" title="다시 하기 (Shift+Ctrl+Z)" :disabled="!edit.redoStack.length" @click="edit.redo()"><Redo2 :size="16" /></XButton>
      <XButton v-if="wide && !isMo" variant="outline" :disabled="!edit.cuts.length" @click="exportPremiere"><Download :size="15" />프리미어로 내보내기</XButton>
      <XButton v-if="!isMo" :variant="edit.panelOpen ? 'outline' : 'primary'" :disabled="!edit.cuts.length" @click="handOver">AI에게 맡기기</XButton>
    </div>

    <div class="relative flex min-h-0 flex-1">
      <!-- 빈 상태 -->
      <div v-if="!edit.cuts.length" class="flex min-w-0 flex-1 flex-col items-center justify-center gap-2 overflow-y-auto p-6 text-center">
        <div class="mb-4 flex w-full max-w-md gap-2" aria-hidden="true"><span v-for="n in 3" :key="n" class="aspect-video flex-1 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong)" /></div>
        <p class="text-(length:--x-text-xl) font-bold text-(--x-text)">컷을 넣어 러프 편집을 시작해 보세요</p>
        <p class="text-(length:--x-text-sm) text-(--x-text-2)">영상이 없어도 빈 컷으로 먼저 짜 볼 수 있어요.</p>
        <div class="mt-4 flex flex-wrap justify-center gap-2">
          <XButton @click="openPicker('add')">프로젝트에서 고르기</XButton>
          <XButton variant="outline" @click="edit.command('러프 짜 줘')">AI에게 초안 맡기기</XButton>
          <XButton variant="outline" @click="edit.loadSample()">샘플로 시작</XButton>
        </div>
      </div>

      <div v-else class="cut-main min-w-0 flex-1 overflow-y-auto" :class="isMo ? 'pb-4' : 'p-4'">
        <div class="grid items-start gap-4" :class="wide && !isMo ? 'grid-cols-[minmax(0,1fr)_--spacing(93)]' : 'grid-cols-1'">
          <div class="min-w-0">
            <section :class="isMo ? 'sticky top-0 z-10 border-b border-(--x-border) bg-(--x-bg) pb-1' : ''" aria-label="미리보기">
              <div class="cut-stage" :class="{ 'is-mo': isMo }">
                <template v-if="current">
                  <img v-if="current.cut.thumb" :src="current.cut.thumb" :alt="current.cut.name" :style="{ transform: `scale(${1.02 + (current.cut.start + current.offset) / current.cut.src * 0.08})` }">
                  <p v-else class="grid h-full place-items-center px-6 text-center text-(length:--x-text-base) text-(--x-text-2)">{{ `${current.cut.name} · 아직 영상이 없어요` }}</p>
                  <span class="cut-tag left-3 top-3">{{ `${edit.numberOf(current.cut.id)}번 컷` }}{{ isProposal ? ' · 제안' : '' }}</span>
                  <p v-if="showMemo && current.cut.memo" class="cut-caption">{{ current.cut.memo }}</p>
                </template>
              </div>
              <div class="mt-2 flex items-center gap-3" :class="isMo ? 'px-4' : ''">
                <XButton variant="outline" class="shrink-0" @click="togglePlay"><component :is="playing ? Pause : Play" :size="15" />{{ playing ? '일시정지' : '이어 보기' }}</XButton>
                <div class="cut-seek">
                  <input type="range" min="0" :max="total" step="0.1" :value="time" aria-label="재생 위치" :aria-valuetext="`${time.toFixed(1)}초`" :style="{ '--at': `${total ? time / total * 100 : 0}%` }" @input="seek">
                  <i v-for="m in marks" :key="m" :style="{ left: `${m}%` }" />
                </div>
                <span class="shrink-0 whitespace-nowrap text-(length:--x-text-xs) tabular-nums text-(--x-text-2)">{{ `${time.toFixed(1)} / ${total.toFixed(1)}` }}</span>
                <XButton v-if="!isMo" variant="outline" size="icon" class="w-11 shrink-0" :aria-pressed="showMemo" :aria-label="showMemo ? '메모 숨기기' : '메모 보기'" :title="showMemo ? '메모 숨기기' : '메모 보기'" :class="showMemo ? '' : 'opacity-50'" @click="showMemo = !showMemo"><MessageSquare :size="16" /></XButton>
              </div>
              <SegmentControl v-if="edit.undecided.length" class="mt-2 max-w-80" :class="isMo ? 'mx-4' : ''" aria-label="비교" :model-value="edit.view" :options="[{ value: 'mine', label: '이전 (내 러프)' }, { value: 'proposal', label: '이후 (제안)' }]" @update:model-value="setView" />
            </section>

            <div class="mb-2.5 mt-3 flex flex-wrap items-center gap-3" :class="isMo ? 'px-4' : ''">
              <p class="whitespace-nowrap text-(length:--x-text-base) font-bold text-(--x-text)">{{ `컷 ${edit.cuts.length}개 · ${secLabel(edit.total)}` }}</p>
              <XInput v-model="edit.note" class="min-w-44 flex-1" placeholder="전체 메모. 예: 전체적으로 담백하고 조용하게" aria-label="전체 메모" @focus="begin" @blur="end" />
            </div>

            <section class="cut-cards" :class="{ 'is-mo': isMo }" aria-label="컷 카드 목록">
              <article v-for="(cut, i) in edit.cuts" :key="cut.id" class="cut-card" draggable="true" :data-cut="cut.id"
                       :class="{ on: cut.id === edit.selectedId, blank: cut.blank, over: overId === cut.id && dragId !== cut.id }"
                       @dragstart="dragId = cut.id" @dragover.prevent="overId = cut.id" @dragend="dragId = overId = 0" @drop.prevent="drop(cut.id)">
                <XHitArea class="cut-pick" :aria-current="cut.id === edit.selectedId ? 'true' : undefined" @click="select(cut.id)">
                  <span class="cut-thumb">
                    <img v-if="cut.thumb" :src="cut.thumb" alt="" draggable="false">
                    <span v-else class="grid h-full place-items-center text-(length:--x-text-xs) text-(--x-text-2)">빈 컷</span>
                    <span class="cut-tag left-1.5 top-1.5">{{ i + 1 }}</span>
                    <span class="cut-tag bottom-1.5 right-1.5">{{ secLabel(cutLength(cut)) }}</span>
                  </span>
                  <span class="cut-text">
                    <b>{{ cut.name }}</b>
                    <span class="text-(--x-text)">{{ CUT_TODO_LABEL[cut.todo] }}</span>
                    <span>{{ cut.memo || '메모 없음' }}</span>
                  </span>
                </XHitArea>
                <div class="cut-move">
                  <XButton variant="ghost" size="icon" class="w-11 shrink-0" :aria-label="`${i + 1}번 컷 앞으로`" title="앞으로" :disabled="i === 0" @click="move(cut.id, -1)"><component :is="isMo ? ArrowUp : ArrowLeft" :size="16" /></XButton>
                  <XButton variant="ghost" size="icon" class="w-11 shrink-0" :aria-label="`${i + 1}번 컷 뒤로`" title="뒤로" :disabled="i === edit.cuts.length - 1" @click="move(cut.id, 1)"><component :is="isMo ? ArrowDown : ArrowRight" :size="16" /></XButton>
                </div>
              </article>
              <XTextButton class="cut-add" @click="openPicker('add')"><Plus :size="18" />컷 추가</XTextButton>
            </section>
          </div>

          <!-- 고른 컷 -->
          <section v-if="edit.selected && (!isMo || sheetOpen)" class="grid gap-4 border border-(--x-border) bg-(--x-card) p-4" :class="isMo ? 'fixed inset-x-0 bottom-0 z-20 max-h-[74dvh] overflow-y-auto rounded-t-(--x-radius-lg) shadow-2xl' : 'rounded-(--x-radius-lg)'" aria-label="고른 컷">
            <div class="flex items-start gap-2">
              <div class="min-w-0 flex-1">
                <p class="truncate text-(length:--x-text-base) font-bold text-(--x-text)">{{ `${edit.selectedIndex + 1}번 컷 · ${edit.selected.name}` }}</p>
                <p class="text-(length:--x-text-xs) text-(--x-text-2)">{{ edit.selected.blank ? '아직 영상이 없는 컷' : `원본 ${secLabel(edit.selected.src)} · 테이크 ${edit.selected.take}` }}</p>
              </div>
              <XButton v-if="isMo" variant="outline" size="icon" class="w-11 shrink-0" aria-label="컷 설정 닫기" @click="sheetOpen = false"><X :size="16" /></XButton>
            </div>

            <div>
              <p class="cut-label"><span>쓸 구간</span><span>{{ `${secLabel(cutLength(edit.selected))} 사용` }}</span></p>
              <div v-if="edit.selected.blank" class="flex items-center gap-2 text-(length:--x-text-sm)">
                <XInput :key="edit.selectedId" :model-value="edit.selected.end" type="number" min="1" :max="MAX_BLANK" step="0.5" class="w-20!" aria-label="빈 컷 길이(초)" @change="typeEdge('end', $event)" /><span>초</span>
              </div>
              <template v-else>
                <div ref="track" class="cut-trim">
                  <img v-for="n in 5" :key="n" :src="edit.selected.thumb" alt="" draggable="false">
                  <i class="shade" :style="{ left: 0, width: pct(edit.selected.start) }" />
                  <i class="shade" :style="{ right: 0, left: pct(edit.selected.end) }" />
                  <span v-for="which in (['start', 'end'] as const)" :key="which" role="slider" tabindex="0" class="cut-handle" :class="which"
                        :style="{ left: pct(edit.selected[which]) }" :aria-label="which === 'start' ? '쓸 구간 시작' : '쓸 구간 끝'"
                        aria-valuemin="0" :aria-valuemax="edit.selected.src" :aria-valuenow="edit.selected[which]" :aria-valuetext="secLabel(edit.selected[which])"
                        @pointerdown.prevent="dragStart(which, $event)" @pointermove="dragMove" @pointerup="dragEnd" @pointercancel="dragEnd"
                        @keydown.left.prevent="nudge(which, -1)" @keydown.right.prevent="nudge(which, 1)" />
                </div>
                <div class="mt-2 flex flex-wrap items-center gap-1.5 text-(length:--x-text-sm)">
                  <XInput :model-value="edit.selected.start" type="number" min="0" :max="edit.selected.src" step="0.1" class="w-18!" aria-label="시작(초)" @change="typeEdge('start', $event)" /><span>부터</span>
                  <XInput :model-value="edit.selected.end" type="number" min="0" :max="edit.selected.src" step="0.1" class="w-18!" aria-label="끝(초)" @change="typeEdge('end', $event)" /><span>초까지</span>
                  <XButton variant="ghost" class="ml-auto" :disabled="cutLength(edit.selected) === edit.selected.src" @click="edit.patch({ start: 0, end: edit.selected.src })">처음 길이로</XButton>
                </div>
              </template>
            </div>

            <div>
              <p class="cut-label"><span>할 일</span></p>
              <div class="flex flex-wrap gap-1.5" role="group" aria-label="할 일">
                <XChip v-for="k in todosFor(edit.selected)" :key="k" as="button" type="button" :selected="edit.selected.todo === k" :aria-pressed="edit.selected.todo === k" @click="edit.patch({ todo: k })">{{ CUT_TODO_LABEL[k] }}</XChip>
              </div>
            </div>

            <div>
              <label class="cut-label" for="cut-memo"><span>메모</span></label>
              <XTextarea id="cut-memo" :key="edit.selectedId" v-model="edit.selected.memo" rows="3" :placeholder="edit.selected.todo === 'keep' ? '그대로 두는 컷이라 메모가 없어도 돼요' : '예: 여기서 숨 고르듯 천천히'" @focus="begin" @blur="end" />
            </div>

            <div class="flex flex-wrap gap-2">
              <XButton variant="outline" :aria-pressed="edit.selected.sound" @click="edit.patch({ sound: !edit.selected.sound })"><component :is="edit.selected.sound ? Volume2 : VolumeX" :size="15" />{{ edit.selected.sound ? '소리 켜짐' : '소리 꺼짐' }}</XButton>
              <XButton variant="outline" @click="openPicker('swap')">컷 교체</XButton>
              <XButton variant="outline" @click="remove"><Trash2 :size="15" />목록에서 빼기</XButton>
            </div>
          </section>
        </div>
      </div>

      <CutVibePanel v-if="edit.panelOpen" :edit="edit" :compact="!docked" class="border-(--x-border)"
                    :class="docked ? 'w-110 shrink-0 border-l' : isMo ? 'fixed inset-0 z-30' : 'absolute inset-y-0 right-0 z-30 w-110 max-w-full border-l shadow-2xl'"
                    @close="edit.panelOpen = false" @jump="jump" @rewrite="rewrite" @compare="compare" @undoable="undoToast" />
    </div>

    <div v-if="isMo && edit.cuts.length && !edit.panelOpen && !sheetOpen" class="border-t border-(--x-border) p-3">
      <XButton class="w-full" @click="handOver">AI에게 맡기기</XButton>
    </div>

    <XModal v-if="picker" class="cut-picker" size="xl" sheet :title="picker === 'swap' ? '바꿀 영상을 골라 주세요' : '컷 추가'" :subtitle="picker === 'swap' ? '순서와 메모는 그대로 두고 쓸 구간만 처음으로 돌아가요.' : '프로젝트의 영상을 여러 개 고를 수 있어요.'" @close="picker = ''">
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <XHitArea v-for="(clip, i) in clips" :key="i" class="cut-clip" :class="{ on: chosen.includes(i) }" :aria-pressed="chosen.includes(i)" @click="choose(i)">
          <span class="cut-thumb"><img :src="clip.thumb" alt="" loading="lazy"><span class="cut-tag bottom-1.5 right-1.5">{{ secLabel(clip.sec) }}</span></span>
          <span class="block truncate p-2 text-(length:--x-text-sm)">{{ clip.name }}</span>
        </XHitArea>
      </div>
      <p v-if="!clips.length" class="py-6 text-center text-(length:--x-text-sm) text-(--x-text-2)">이 프로젝트에는 아직 영상이 없어요. 빈 컷으로 시작해 보세요.</p>
      <div class="mt-4 flex flex-wrap justify-end gap-2">
        <XButton v-if="picker === 'add'" variant="outline" @click="addBlank">빈 컷 넣기</XButton>
        <XButton :disabled="!chosen.length" @click="confirmPick">{{ picker === 'swap' ? '이 영상으로 교체' : chosen.length ? `영상 ${chosen.length}개 넣기` : '영상 넣기' }}</XButton>
      </div>
    </XModal>
  </div>
</template>

<style scoped>
.cut-picker { z-index:80 !important; }
.cut-stage { position:relative; aspect-ratio:16/9; max-width:100%; max-height:max(230px, calc(100dvh - 500px)); margin:0 auto; overflow:hidden; border-radius:var(--x-radius-lg); background:var(--x-card-muted); }
.cut-stage.is-mo { max-height:34dvh; border-radius:0; }
.cut-stage img { width:100%; height:100%; object-fit:cover; }
.cut-tag { position:absolute; border-radius:var(--x-radius-sm); background:rgba(0,0,0,.78); padding:1px 7px; font-size:var(--x-text-xs); font-weight:600; color:var(--x-text-strong); }
.cut-caption { position:absolute; bottom:14px; left:50%; width:max-content; max-width:88%; transform:translateX(-50%); border-radius:var(--x-radius-md); background:rgba(0,0,0,.78); padding:6px 14px; text-align:center; font-size:var(--x-text-base); color:var(--x-text-strong); }
.cut-seek { position:relative; min-width:0; flex:1; height:var(--x-touch-min); }
.cut-seek input { appearance:none; position:absolute; inset:0; width:100%; height:100%; margin:0; padding:0; border:0 !important; background:linear-gradient(to right, var(--x-brand) var(--at), var(--x-border-strong) var(--at)) center / 100% 6px no-repeat; cursor:pointer; }
.cut-seek input::-webkit-slider-thumb { appearance:none; width:16px; height:16px; border-radius:50%; background:var(--x-text-strong); }
.cut-seek input::-moz-range-thumb { width:16px; height:16px; border:0; border-radius:50%; background:var(--x-text-strong); }
.cut-seek i { position:absolute; top:calc(50% - 8px); width:2px; height:16px; background:var(--x-bg); pointer-events:none; }
.cut-cards { display:flex; gap:10px; overflow-x:auto; padding:2px 2px 12px; }
.cut-card { position:relative; flex:0 0 160px; display:flex; flex-direction:column; overflow:hidden; border:1px solid var(--x-border); border-radius:var(--x-radius-lg); background:var(--x-card); transition:border-color .15s ease; }
.cut-card:hover { border-color:var(--x-disabled); }
.cut-card.blank { border-style:dashed; border-color:var(--x-disabled); }
.cut-card.on { border-color:var(--x-brand); box-shadow:0 0 0 1px var(--x-brand); }
.cut-card.over::before { content:''; position:absolute; z-index:2; inset:0 auto 0 0; width:4px; background:var(--x-brand); }
.cut-pick { display:flex !important; flex-direction:column; align-items:stretch !important; justify-content:flex-start !important; flex:1; width:100%; min-width:0; text-align:left; }
.cut-pick:focus-visible { outline-offset:-3px; }
.cut-thumb { position:relative; display:block; flex:none; aspect-ratio:16/9; overflow:hidden; background:var(--x-elevated); }
.cut-thumb img { position:absolute; inset:0; width:100%; height:100% !important; object-fit:cover; }
.cut-text { display:block; min-width:0; padding:8px 10px 2px; font-size:var(--x-text-xs); line-height:1.6; color:var(--x-text-2); }
.cut-text > * { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.cut-text b { font-size:var(--x-text-sm); color:var(--x-text); }
.cut-move { display:flex; justify-content:space-between; padding:0 4px 4px; }
.cut-add { flex:0 0 104px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; border:1px dashed var(--x-border-strong); border-radius:var(--x-radius-lg); font-size:var(--x-text-sm); color:var(--x-text-2); }
.cut-add:hover { background:var(--x-card); color:var(--x-text); }
.cut-cards.is-mo { flex-direction:column; padding:0 16px; }
.is-mo .cut-card { flex:none; flex-direction:row; }
.is-mo .cut-pick { flex-direction:row; }
.is-mo .cut-thumb { flex:0 0 120px; aspect-ratio:auto; min-height:88px; }
.is-mo .cut-text { flex:1; }
.is-mo .cut-move { flex-direction:column; padding:0; }
.is-mo .cut-add { flex:none; flex-direction:row; min-height:56px; }
.cut-label { display:flex; align-items:baseline; justify-content:space-between; margin-bottom:6px; font-size:var(--x-text-sm); font-weight:600; color:var(--x-text); }
.cut-label span + span { font-weight:400; color:var(--x-text-2); }
.cut-trim { position:relative; display:flex; height:48px; margin:0 12px; background:var(--x-elevated); touch-action:none; }
.cut-trim img { min-width:0; flex:1; height:100%; object-fit:cover; }
.cut-trim .shade { position:absolute; top:0; bottom:0; background:rgba(0,0,0,.76); }
.cut-handle { position:absolute; top:0; bottom:0; width:14px; background:var(--x-brand); cursor:ew-resize; touch-action:none; }
.cut-handle.start { transform:translateX(-100%); border-radius:var(--x-radius-sm) 0 0 var(--x-radius-sm); }
.cut-handle.end { border-radius:0 var(--x-radius-sm) var(--x-radius-sm) 0; }
.cut-handle::before { content:''; position:absolute; inset:0 -8px; }
.cut-handle::after { content:''; position:absolute; left:6px; top:15px; width:2px; height:18px; background:var(--x-on-brand); }
.cut-clip { display:block; overflow:hidden; border:1px solid var(--x-border); border-radius:var(--x-radius-md); background:var(--x-card); text-align:left; color:var(--x-text); }
.cut-clip:hover { border-color:var(--x-text-3); }
.cut-clip.on { border-color:var(--x-brand); box-shadow:0 0 0 1px var(--x-brand); }
@media (prefers-reduced-motion: reduce) { .cut-card { transition:none; } }
</style>
