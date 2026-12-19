<!-- Blocking Board 타임라인 도크 — 하단 플로팅. 맨 위 플렉스 연계 컷 링크 스트립(컷 이름·길이, 재생 막대 위),
     재생바(처음/이전 프레임/재생/다음 프레임/끝·시계·파트·스크럽·컷 길이),
     탭 🎬컷·액션|⏱마스터 타임라인, 세부 트랙 토글, 샷 리스트(컷 목록), 트랙(행동·대사·컷 행·키 다이아몬드). 목업만, @click 위임 1개. -->
<script setup>
import { computed } from 'vue'
import { Pause, Play, Plus, SkipBack, SkipForward, StepBack, StepForward, Trash2 } from '@lucide/vue'

const props = defineProps({
  device: { type: String, default: 'pc' },
  s: { type: Object, required: true },
})
const s = props.s
const ctl = props.device === 'mo' ? 'h-11' : 'h-8'
const iconBtn = 'flex items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)'
const TOTAL = 30
const cuts = [14, 16, 20, 14, 14, 22] // 컷 폭(%) = 시간 비율 목업
const starts = cuts.reduce((acc, w, i) => [...acc, (acc.at(-1) ?? 0) + (i ? cuts[i - 1] : 0)], [])
const clock = computed(() => {
  const sec = Math.floor((s.playhead / 100) * TOTAL)
  return `0:${String(sec).padStart(2, '0')} / 0:${TOTAL}`
})
const tracks = [
  { label: '행동', color: 'var(--x-track-actor)', bars: [[8, 34], [52, 26]], keys: [8, 42, 78] },
  { label: '대사', color: 'var(--x-warning)', bars: [[18, 22], [58, 18]], keys: [18, 58] },
  { label: '컷', color: 'var(--x-track-camera)', bars: [[0, 30], [30, 20], [50, 36]], keys: [0, 30, 50, 86] },
]
const shots = [
  { cam: 1, lens: '35mm', move: '돌리 인' },
  { cam: 2, lens: '50mm', move: '고정' },
  { cam: 1, lens: '35mm', move: '팬' },
  { cam: 1, lens: '24mm', move: '트래킹' },
  { cam: 2, lens: '85mm', move: '고정' },
  { cam: 1, lens: '35mm', move: '돌리 아웃' },
]
const cameraTracks = [
  { label: '카메라', color: 'var(--x-track-camera)', bars: [[10, 25], [45, 20]], keys: [10, 35, 65] },
  { label: '렌즈', color: 'var(--x-link)', bars: [[0, 50], [50, 50]], keys: [0, 50] },
  { label: '무빙', color: 'var(--x-tool-blocking)', bars: [[16, 30], [60, 24]], keys: [16, 46, 84] },
]
const masterTracks = [
  { label: '카메라', color: 'var(--x-track-camera)', bars: [[10, 25], [45, 20]], keys: [10, 35, 65] },
  { label: '타이밍', color: 'var(--x-track-actor)', bars: [[0, 100]], keys: [0, 50, 100] },
  { label: '모션', color: 'var(--x-tool-blocking)', bars: [[16, 30], [60, 24]], keys: [16, 46, 84] },
  { label: '대사', color: 'var(--x-warning)', bars: [[18, 22], [58, 18]], keys: [18, 58] },
]

function seek(pct) {
  s.playhead = Math.min(100, Math.max(0, pct))
  let n = cuts.length
  for (let i = 0; i < cuts.length; i++) {
    if (s.playhead < starts[i] + cuts[i]) { n = i + 1; break }
  }
  s.selectedCut = n
}
function onClick(e) {
  const el = e.target.closest('[data-act]')
  if (!el) return
  e.stopPropagation()
  const a = el.dataset.act
  const v = el.dataset.val
  if (a === 'tab') s.dockTab = v
  else if (a === 'shot-list') s.shotListOpen = !s.shotListOpen
  else if (a === 'play') { if (s.playhead >= 100) seek(0); s.playing = !s.playing }
  else if (a === 'seek') seek(Number(v))
  else if (a === 'step') seek(s.playhead + Number(v))
  else if (a === 'cut') { s.selectedCut = Number(v); s.playhead = starts[Number(v) - 1] }
  else if (a === 'key-add') s.keyframes += 1
  else if (a === 'key-del') s.keyframes = Math.max(0, s.keyframes - 1)
  else if (a === 'capsule') s.timelineOpen = false
}
function onInput(e) {
  if (e.target.dataset?.scrub !== undefined) { e.stopPropagation(); seek(Number(e.target.value)) }
}
</script>

<template>
  <div class="rounded-(--x-radius-md) border border-(--x-border) bg-(--x-elevated)/95 px-3 pb-2.5 pt-2 shadow-[var(--x-shadow-pop)]" aria-label="타임라인 도크" @click="onClick" @input="onInput">
    <!-- 플렉스 연계 컷 링크 스트립 (재생 막대 위) -->
    <div aria-label="Flex 연계 컷">
      <div class="flex items-baseline gap-2">
        <b class="text-(length:--x-text-xs) font-bold text-(--x-text)">Flex 연계 컷</b>
        <span class="text-(length:--x-text-xs) tabular-nums text-(--x-text-3)">{{ cuts.length }}컷 · {{ TOTAL.toFixed(1) }}초</span>
      </div>
      <div class="mt-1 flex gap-1" role="listbox" aria-label="Flex 연계 컷 시간표">
        <button v-for="(w, i) in cuts" :key="i" type="button" role="option" :aria-selected="s.selectedCut === i + 1" :title="shots[i].move === '고정' ? '카메라 고정' : undefined" class="flex min-w-0 items-center justify-center gap-1 truncate rounded-sm border px-1 text-(length:--x-text-xs) tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :style="{ flexGrow: w }" :class="[device === 'mo' ? 'h-11' : 'h-7', s.selectedCut === i + 1 ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-3) hover:text-(--x-text)']" data-act="cut" :data-val="i + 1">
          <span class="truncate">S#{{ String(i + 1).padStart(2, '0') }}</span><span v-if="device !== 'mo'" class="shrink-0">{{ (w * TOTAL / 100).toFixed(1) }}초</span><span v-if="shots[i].move === '고정'" aria-hidden="true" class="shrink-0">●</span>
        </button>
      </div>
    </div>

    <!-- 재생바 -->
    <div class="flex flex-wrap items-center gap-x-2 gap-y-1.5">
      <div class="flex items-center gap-0.5" aria-label="재생 컨트롤">
        <button type="button" aria-label="처음으로" :class="[iconBtn, device === 'mo' ? 'h-11 w-11' : 'h-7 w-7']" data-act="seek" data-val="0"><SkipBack :size="14" /></button>
        <button type="button" aria-label="이전 프레임" :class="[iconBtn, device === 'mo' ? 'h-11 w-11' : 'h-7 w-7']" data-act="step" data-val="-2"><StepBack :size="14" /></button>
        <button type="button" :aria-label="s.playing ? '일시정지' : '재생'" class="flex items-center justify-center rounded-md bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" :class="device === 'mo' ? 'h-11 w-11' : 'h-7 w-9'" data-act="play"><Pause v-if="s.playing" :size="14" /><Play v-else :size="14" /></button>
        <button type="button" aria-label="다음 프레임" :class="[iconBtn, device === 'mo' ? 'h-11 w-11' : 'h-7 w-7']" data-act="step" data-val="2"><StepForward :size="14" /></button>
        <button type="button" aria-label="끝으로" :class="[iconBtn, device === 'mo' ? 'h-11 w-11' : 'h-7 w-7']" data-act="seek" data-val="100"><SkipForward :size="14" /></button>
      </div>
      <span class="whitespace-nowrap text-(length:--x-text-xs) tabular-nums text-(--x-text-3)" aria-label="재생 시간">{{ clock }}</span>
      <label class="flex items-center gap-1 text-(length:--x-text-xs) text-(--x-text-3)">파트
        <select v-model="s.part" aria-label="파트 선택" class="rounded-md border border-(--x-border) bg-(--x-card-muted) px-1.5 text-(length:--x-text-xs) text-(--x-text)" :class="ctl">
          <option>파트 1</option><option>파트 2</option><option>파트 3</option>
        </select>
      </label>
      <input :value="s.playhead" type="range" min="0" max="100" step="0.5" aria-label="스크럽" data-scrub class="min-w-[80px] flex-1 accent-(--x-brand)">
      <label class="flex items-center gap-1 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text-3)">컷 길이
        <select v-model.number="s.cutLen" aria-label="컷 길이" class="rounded-md border border-(--x-border) bg-(--x-card-muted) px-1.5 text-(length:--x-text-xs) text-(--x-text)" :class="ctl">
          <option v-for="n in [3, 4, 5, 6, 8, 10]" :key="n" :value="n">{{ n }}초</option>
        </select>
      </label>
    </div>

    <!-- 탭 + 세부 트랙 토글 -->
    <div class="mt-1.5 flex flex-wrap items-center gap-2">
      <div class="flex rounded-lg border border-(--x-border) bg-(--x-card-muted) p-0.5" role="tablist" aria-label="타임라인 탭">
        <button v-for="t in [{ v: 'actor', label: '배우 (모션)' }, { v: 'camera', label: '카메라' }, { v: 'master', label: '마스터 (컷편집)' }]" :key="t.v" type="button" role="tab" :aria-selected="s.dockTab === t.v" class="rounded-sm px-2.5 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctl, s.dockTab === t.v ? 'bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:text-(--x-text)']" data-act="tab" :data-val="t.v">{{ t.label }}</button>
      </div>
      <label class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text)"><input v-model="s.detail" type="checkbox" class="h-4 w-4 accent-(--x-brand)">세부 트랙</label>
      <button type="button" :aria-pressed="s.shotListOpen" class="rounded-md border px-2.5 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctl, s.shotListOpen ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) text-(--x-text-3) hover:text-(--x-text)']" data-act="shot-list">샷 리스트</button>
      <span class="text-(length:--x-text-xs) text-(--x-text-3)">선택 컷 {{ s.selectedCut }} · ◆ 키프레임 {{ s.keyframes }}개</span>
      <button type="button" class="flex items-center gap-1 rounded-md border border-(--x-border) px-2.5 text-(length:--x-text-xs) text-(--x-text) hover:text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="key-add"><Plus :size="13" />키프레임 넣기</button>
      <button type="button" class="flex items-center gap-1 rounded-md border border-(--x-border) px-2.5 text-(length:--x-text-xs) text-(--x-text) hover:text-(--x-error-soft) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="key-del"><Trash2 :size="13" />키프레임 삭제</button>
      <div class="flex-1" />
      <button v-if="device === 'pc'" type="button" class="rounded-full border border-(--x-border) px-3 text-(length:--x-text-xs) text-(--x-text-3) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="capsule">캡슐로 접기</button>
    </div>

    <!-- 샷 리스트 (컷 목록) -->
    <div v-if="s.shotListOpen" class="mt-1.5 max-h-44 overflow-y-auto rounded-md border border-(--x-border) bg-(--x-card-muted)/60 p-1" role="listbox" aria-label="샷 리스트">
      <button v-for="(shot, i) in shots" :key="i" type="button" role="option" :aria-selected="s.selectedCut === i + 1" class="flex w-full items-center gap-2 rounded-sm px-2 text-left text-(length:--x-text-xs) tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[device === 'mo' ? 'h-11' : 'h-8', s.selectedCut === i + 1 ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text) hover:bg-(--x-chip)']" data-act="cut" :data-val="i + 1">
        <span class="shrink-0 font-bold">컷 {{ i + 1 }}</span>
        <span class="min-w-0 flex-1 truncate">카메라 {{ shot.cam }} · {{ shot.lens }} · {{ shot.move }}</span>
        <span class="shrink-0 text-(--x-text-3)">{{ (cuts[i] * TOTAL / 100).toFixed(1) }}초</span>
      </button>
    </div>

    <!-- 컷 행 + 트랙 -->
    <div class="relative mt-1.5">
      <div class="ml-14 flex gap-1" role="listbox" aria-label="컷 목록">
        <button v-for="(w, i) in cuts" :key="i" type="button" role="option" :aria-selected="s.selectedCut === i + 1" class="flex min-w-0 items-center justify-center truncate rounded-md border px-1 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :style="{ width: `${w}%` }" :class="[device === 'mo' ? 'h-11' : 'h-8', s.selectedCut === i + 1 ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-3) hover:text-(--x-text)']" data-act="cut" :data-val="i + 1">컷 {{ i + 1 }}</button>
      </div>
      <div v-if="s.detail" class="mt-1 flex flex-col gap-1 text-(length:--x-text-xs)">
        <div v-for="t in (s.dockTab === 'actor' ? tracks : s.dockTab === 'camera' ? cameraTracks : masterTracks)" :key="t.label" class="flex items-center gap-2">
          <span class="w-12 shrink-0 text-right text-(--x-text-3)">{{ t.label }}</span>
          <div class="relative h-4 flex-1 rounded-sm bg-(--x-card-muted)">
            <span v-for="([left, width], bi) in t.bars" :key="bi" class="absolute top-[3px] h-[10px] rounded-sm" :style="{ left: `${left}%`, width: `${width}%`, background: t.color }" />
            <span v-for="k in t.keys" :key="k" aria-hidden="true" class="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-(--x-panel) bg-(--x-brand)" :style="{ left: `${k}%` }" />
          </div>
        </div>
      </div>
      <span aria-hidden="true" class="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-(--x-brand)" :style="{ left: `calc(56px + (100% - 56px) * ${s.playhead / 100})` }" />
    </div>
  </div>
</template>
