<!-- 영상 타임라인 구간 선택 + Video Edit/Extend 진입.
     결과 카드(mo-08)·영상 편집(mo-09·pc/ta-16)에서 공유한다.
     구간 핸들 드래그/키보드, 구간 반복 재생, 전체/구간 구분,
     선택 구간을 들고 편집·늘리기 모드 상태로 전환한다 (실제 생성 없음). -->
<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ChevronsLeftRight, Maximize, Pause, Play, Repeat, Scissors, StretchHorizontal, X } from '@lucide/vue'
import sampleVideoMp4 from '~/assets/media/sample-result.mp4'
import sampleVideoWebm from '~/assets/media/sample-result.webm'

const props = defineProps({
  poster: { type: String, default: '' },
  /** 모바일: 터치 핸들·하단 액션 바 패턴 */
  compact: { type: Boolean, default: false },
})
const emit = defineEmits(['mode-change'])

const videoSrc = ref(sampleVideoMp4)
const videoEl = ref(null)
const trackEl = ref(null)
const duration = ref(5)
const current = ref(0)
const playing = ref(false)
const started = ref(false)
const rangeStart = ref(0)
const rangeEnd = ref(5)
const loopRange = ref(false)
const mode = ref(null) // null | 'edit' | 'extend'
const extendDir = ref('back') // back: 뒤로 늘리기 / front: 앞으로 늘리기
const extendLength = ref('10')
const prompt = ref('')
const submitted = ref(false)

const MIN_RANGE = 0.5
const rangeLength = computed(() => Math.max(0, rangeEnd.value - rangeStart.value))
const isFull = computed(() => rangeStart.value <= 0.01 && rangeEnd.value >= duration.value - 0.01)
const startPct = computed(() => (rangeStart.value / duration.value) * 100)
const endPct = computed(() => (rangeEnd.value / duration.value) * 100)
const playPct = computed(() => Math.min(100, (current.value / duration.value) * 100))

function fmt(sec) {
  if (!Number.isFinite(sec) || sec < 0) sec = 0
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toFixed(1).padStart(4, '0')}`
}
function fmtShort(sec) {
  if (!Number.isFinite(sec) || sec < 0) sec = 0
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

onMounted(() => {
  const probe = document.createElement('video')
  if (!probe.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"')) {
    videoSrc.value = sampleVideoWebm
  }
})

function onMetadata() {
  const d = videoEl.value?.duration
  if (d && Number.isFinite(d)) {
    const wasFull = isFull.value
    duration.value = d
    if (wasFull) rangeEnd.value = d
    rangeStart.value = Math.min(rangeStart.value, d - MIN_RANGE)
    rangeEnd.value = Math.min(Math.max(rangeEnd.value, rangeStart.value + MIN_RANGE), d)
  }
}
function onTimeUpdate() {
  const v = videoEl.value
  if (!v) return
  current.value = v.currentTime
}
// timeupdate는 초당 ~4회뿐이라 재생 헤드가 뚝뚝 끊기고, 구간 끝이 영상 끝과
// 같으면 ended가 먼저 와서 구간 반복이 안 걸렸다. 재생 중에는 rAF로 매 프레임
// 위치를 읽고 구간 끝에 닿기 직전에 되돌린다.
let rafId = null
function stopRaf() { if (rafId) cancelAnimationFrame(rafId); rafId = null }
function tick() {
  const v = videoEl.value
  if (!v || v.paused) { stopRaf(); return }
  if (loopRange.value && v.currentTime >= rangeEnd.value - 0.05) {
    v.currentTime = rangeStart.value
    current.value = rangeStart.value
  } else {
    current.value = v.currentTime
  }
  rafId = requestAnimationFrame(tick)
}
function onPlay() {
  playing.value = true
  started.value = true
  stopRaf()
  rafId = requestAnimationFrame(tick)
}
function onPause() {
  playing.value = false
  stopRaf()
  if (videoEl.value) current.value = videoEl.value.currentTime
}
function onEnded() {
  const v = videoEl.value
  if (loopRange.value && v) {
    v.currentTime = rangeStart.value
    current.value = rangeStart.value
    v.play()?.catch(() => { playing.value = false })
    return
  }
  playing.value = false
  stopRaf()
}
onUnmounted(stopRaf)
function toggleLoop() {
  loopRange.value = !loopRange.value
  const v = videoEl.value
  if (loopRange.value && v && !v.paused && (v.currentTime < rangeStart.value || v.currentTime >= rangeEnd.value)) {
    v.currentTime = rangeStart.value
    current.value = rangeStart.value
  }
}
function togglePlay() {
  const v = videoEl.value
  if (!v) return
  if (v.paused) {
    if (loopRange.value && (v.currentTime < rangeStart.value || v.currentTime >= rangeEnd.value)) {
      v.currentTime = rangeStart.value
    } else if (v.ended) {
      v.currentTime = loopRange.value ? rangeStart.value : 0
    }
    v.play()?.catch(() => { playing.value = false })
  } else {
    v.pause()
  }
}
function seekTo(sec) {
  const v = videoEl.value
  const t = Math.min(Math.max(sec, 0), duration.value)
  current.value = t
  if (v) v.currentTime = t
}
function fullscreen() {
  videoEl.value?.requestFullscreen?.()
}

/* ---- 타임라인 포인터 조작: 핸들 드래그 / 구간 이동 / 재생 헤드 이동 ---- */
let drag = null
function timeAt(clientX) {
  const rect = trackEl.value.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  return ratio * duration.value
}
function onTrackPointerDown(e) {
  const t = timeAt(e.clientX)
  const rect = trackEl.value.getBoundingClientRect()
  const pxPerSec = rect.width / duration.value
  const nearStart = Math.abs(t - rangeStart.value) * pxPerSec <= 22
  const nearEnd = Math.abs(t - rangeEnd.value) * pxPerSec <= 22
  if (nearStart && (!nearEnd || t <= (rangeStart.value + rangeEnd.value) / 2)) {
    drag = { kind: 'start' }
  } else if (nearEnd) {
    drag = { kind: 'end' }
  } else if (t > rangeStart.value && t < rangeEnd.value && !isFull.value) {
    drag = { kind: 'move', offset: t - rangeStart.value, length: rangeLength.value }
  } else {
    drag = { kind: 'seek' }
    seekTo(t)
  }
  trackEl.value.setPointerCapture(e.pointerId)
  applyDrag(t)
}
function onTrackPointerMove(e) {
  if (!drag) return
  applyDrag(timeAt(e.clientX))
}
function onTrackPointerUp() {
  drag = null
}
function applyDrag(t) {
  if (!drag) return
  if (drag.kind === 'start') {
    rangeStart.value = Math.min(Math.max(t, 0), rangeEnd.value - MIN_RANGE)
    seekTo(rangeStart.value)
  } else if (drag.kind === 'end') {
    rangeEnd.value = Math.max(Math.min(t, duration.value), rangeStart.value + MIN_RANGE)
    seekTo(rangeEnd.value)
  } else if (drag.kind === 'move') {
    const start = Math.min(Math.max(t - drag.offset, 0), duration.value - drag.length)
    rangeStart.value = start
    rangeEnd.value = start + drag.length
  } else if (drag.kind === 'seek') {
    seekTo(t)
  }
  submitted.value = false
}

function onHandleKey(which, e) {
  const step = e.shiftKey ? 0.5 : 0.1
  let handled = true
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') adjust(which, -step)
  else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') adjust(which, step)
  else if (e.key === 'Home') adjust(which, which === 'start' ? -rangeStart.value : -(rangeEnd.value - rangeStart.value - MIN_RANGE))
  else if (e.key === 'End') adjust(which, which === 'start' ? rangeEnd.value - MIN_RANGE - rangeStart.value : duration.value - rangeEnd.value)
  else handled = false
  if (handled) {
    e.preventDefault()
    submitted.value = false
  }
}
function adjust(which, delta) {
  if (which === 'start') {
    rangeStart.value = Math.min(Math.max(rangeStart.value + delta, 0), rangeEnd.value - MIN_RANGE)
    seekTo(rangeStart.value)
  } else {
    rangeEnd.value = Math.max(Math.min(rangeEnd.value + delta, duration.value), rangeStart.value + MIN_RANGE)
    seekTo(rangeEnd.value)
  }
}
function selectFull() {
  rangeStart.value = 0
  rangeEnd.value = duration.value
  submitted.value = false
}

function setMode(next) {
  mode.value = mode.value === next ? null : next
  submitted.value = false
  emit('mode-change', mode.value)
}
defineExpose({ setMode: (m) => { mode.value = m; submitted.value = false; emit('mode-change', m) } })
</script>

<template>
  <div class="video-range-editor">
    <!-- 플레이어 -->
    <div class="relative overflow-hidden bg-black" :class="compact ? 'h-[200px]' : 'aspect-video max-h-[420px] w-full'">
      <video
        ref="videoEl"
        :src="videoSrc"
        :poster="poster || undefined"
        playsinline
        preload="metadata"
        class="absolute inset-0 h-full w-full object-cover"
        @loadedmetadata="onMetadata"
        @timeupdate="onTimeUpdate"
        @play="onPlay"
        @pause="onPause"
        @ended="onEnded"
      />
      <img
        v-if="poster && !started"
        :src="poster"
        alt=""
        class="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
      <button
        v-if="!playing"
        type="button"
        aria-label="재생"
        class="absolute inset-0 z-10 flex items-center justify-center bg-black/25"
        @click="togglePlay"
      >
        <span class="flex h-14 w-14 items-center justify-center rounded-full bg-(--x-brand) text-black shadow-lg">
          <Play :size="26" fill="currentColor" class="ml-0.5" />
        </span>
      </button>
      <div class="absolute inset-x-0 bottom-0 z-20 flex items-center gap-2 bg-gradient-to-t from-black/75 to-transparent px-3 pb-2 pt-6">
        <button
          type="button"
          :aria-label="playing ? '일시정지' : '재생'"
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          @click="togglePlay"
        >
          <Pause v-if="playing" :size="17" fill="currentColor" />
          <Play v-else :size="17" fill="currentColor" />
        </button>
        <input
          type="range"
          aria-label="재생 위치"
          min="0"
          :max="duration"
          step="0.01"
          :value="current"
          class="h-1 min-w-0 flex-1 cursor-pointer accent-(--x-brand)"
          @input="seekTo(Number($event.target.value))"
        >
        <span class="shrink-0 text-[11px] tabular-nums text-white/90">{{ fmtShort(current) }} / {{ fmtShort(duration) }}</span>
        <button
          type="button"
          aria-label="전체화면"
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          @click="fullscreen"
        >
          <Maximize :size="16" />
        </button>
      </div>
    </div>

    <!-- 타임라인 구간 선택 -->
    <div class="px-3.5 pb-3 pt-3">
      <div class="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span class="text-[13px] font-bold text-(--x-text-strong)"><span v-if="isFull">전체 영상</span><span v-else>선택 구간</span></span>
        <span class="text-[12px] tabular-nums text-(--x-text-2)">{{ fmt(rangeStart) }}–{{ fmt(rangeEnd) }} · {{ rangeLength.toFixed(1) }}<span>초</span></span>
        <span class="ml-auto flex items-center gap-1.5">
          <button
            v-if="!isFull"
            type="button"
            class="flex h-9 items-center gap-1 rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 text-[12px] text-(--x-text-strong) hover:bg-(--x-elevated) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            @click="selectFull"
          >
            <ChevronsLeftRight :size="14" />전체 선택
          </button>
          <button
            type="button"
            :aria-pressed="loopRange"
            class="flex h-9 items-center gap-1 rounded-full border px-3 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            :class="loopRange ? 'border-(--x-brand) bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-strong) hover:bg-(--x-elevated)'"
            @click="toggleLoop"
          >
            <Repeat :size="14" />구간 반복 재생
          </button>
        </span>
      </div>

      <div
        ref="trackEl"
        class="relative touch-none select-none overflow-visible rounded-(--x-radius-md) bg-(--x-card-muted)"
        :class="compact ? 'h-16' : 'h-14'"
        @pointerdown="onTrackPointerDown"
        @pointermove="onTrackPointerMove"
        @pointerup="onTrackPointerUp"
        @pointercancel="onTrackPointerUp"
      >
        <!-- 썸네일 스트립 -->
        <div class="absolute inset-0 flex overflow-hidden rounded-(--x-radius-md)">
          <img v-for="i in 10" :key="i" :src="poster" alt="" draggable="false" class="h-full min-w-0 flex-1 object-cover opacity-70">
        </div>
        <!-- 구간 밖 어둡게 -->
        <div class="absolute inset-y-0 left-0 rounded-l-[10px] bg-black/65" :style="{ width: startPct + '%' }" />
        <div class="absolute inset-y-0 right-0 rounded-r-[10px] bg-black/65" :style="{ width: (100 - endPct) + '%' }" />
        <!-- 선택 구간 테두리 -->
        <div
          class="pointer-events-none absolute inset-y-0 border-y-[3px] border-(--x-brand)"
          :style="{ left: startPct + '%', width: (endPct - startPct) + '%' }"
        />
        <!-- 재생 헤드 -->
        <div class="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-white shadow" :style="{ left: `calc(${playPct}% - 1px)` }">
          <span class="absolute -left-[5px] top-0 h-3 w-3 rounded-full bg-white shadow" />
        </div>
        <!-- 시작 핸들 -->
        <div
          role="slider"
          tabindex="0"
          aria-label="구간 시작"
          aria-valuemin="0"
          :aria-valuemax="duration"
          :aria-valuenow="Number(rangeStart.toFixed(1))"
          :aria-valuetext="fmt(rangeStart)"
          class="absolute inset-y-0 z-20 flex w-11 cursor-ew-resize items-center justify-center focus-visible:outline-none"
          :style="{ left: `calc(${startPct}% - 22px)` }"
          @keydown="onHandleKey('start', $event)"
        >
          <span class="flex h-full w-[14px] items-center justify-center rounded-l-[6px] bg-(--x-brand) text-black">
            <span class="block h-5 w-[3px] rounded bg-black/50" />
          </span>
        </div>
        <!-- 끝 핸들 -->
        <div
          role="slider"
          tabindex="0"
          aria-label="구간 끝"
          aria-valuemin="0"
          :aria-valuemax="duration"
          :aria-valuenow="Number(rangeEnd.toFixed(1))"
          :aria-valuetext="fmt(rangeEnd)"
          class="absolute inset-y-0 z-20 flex w-11 cursor-ew-resize items-center justify-center focus-visible:outline-none"
          :style="{ left: `calc(${endPct}% - 22px)` }"
          @keydown="onHandleKey('end', $event)"
        >
          <span class="flex h-full w-[14px] items-center justify-center rounded-r-[6px] bg-(--x-brand) text-black">
            <span class="block h-5 w-[3px] rounded bg-black/50" />
          </span>
        </div>
      </div>
      <div class="mt-1 flex justify-between text-[11px] tabular-nums text-(--x-text-3)">
        <span>{{ fmtShort(0) }}</span>
        <span>{{ fmtShort(duration) }}</span>
      </div>
      <p class="mb-0 mt-1 text-[12px] leading-5 text-(--x-text-3)">양쪽 손잡이를 끌어 구간을 고르세요. 구간을 끌면 통째로 움직여요.</p>

      <!-- 구간 액션 -->
      <div class="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          :aria-pressed="mode === 'edit'"
          class="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          :class="mode === 'edit' ? 'border-(--x-brand) bg-(--x-brand) text-black' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-strong) hover:bg-(--x-elevated)'"
          @click="setMode('edit')"
        >
          <span class="flex items-center gap-1.5 whitespace-nowrap font-bold" :class="compact ? 'text-[12px]' : 'text-[13px]'"><Scissors :size="15" />일부 고치기 · 영상 편집</span>
          <span class="text-[11px]" :class="mode === 'edit' ? 'text-black/70' : 'text-(--x-text-2)'">Video Edit</span>
        </button>
        <button
          type="button"
          :aria-pressed="mode === 'extend'"
          class="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          :class="mode === 'extend' ? 'border-(--x-brand) bg-(--x-brand) text-black' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-strong) hover:bg-(--x-elevated)'"
          @click="setMode('extend')"
        >
          <span class="flex items-center gap-1.5 whitespace-nowrap font-bold" :class="compact ? 'text-[12px]' : 'text-[13px]'"><StretchHorizontal :size="15" />영상 늘리기</span>
          <span class="text-[11px]" :class="mode === 'extend' ? 'text-black/70' : 'text-(--x-text-2)'">Extend</span>
        </button>
      </div>

      <!-- 모드 패널 -->
      <div v-if="mode" class="mt-3 rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-3.5">
        <div class="flex items-start gap-2">
          <div class="min-w-0 flex-1">
            <p class="m-0 text-[14px] font-bold text-(--x-text-strong)">
              <span v-if="mode === 'edit'">일부 고치기 · 영상 편집</span>
              <span v-else>영상 늘리기</span>
            </p>
            <p class="mb-0 mt-1 text-[12px] leading-5 text-(--x-text-2)">
              <span v-if="mode === 'edit'">선택한 구간만 다시 만들어요. 나머지 구간은 그대로 남아요.</span>
              <span v-else>선택한 구간의 끝에 새 장면을 이어 붙여요.</span>
            </p>
          </div>
          <button
            type="button"
            aria-label="닫기"
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-(--x-text-2) hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            @click="setMode(mode)"
          >
            <X :size="16" />
          </button>
        </div>

        <div class="mt-3 flex flex-wrap items-center gap-1.5">
          <span class="rounded-full border border-(--x-brand)/60 bg-(--x-brand)/10 px-2.5 py-1 text-[12px] font-bold tabular-nums text-(--x-brand)">
            <span v-if="isFull">전체 영상</span><span v-else>선택 구간</span>
            {{ fmt(rangeStart) }}–{{ fmt(rangeEnd) }} · {{ rangeLength.toFixed(1) }}<span>초</span>
          </span>
          <span v-if="mode === 'extend'" class="rounded-full border border-dashed border-(--x-border) px-2.5 py-1 text-[12px] tabular-nums text-(--x-text-2)">
            <span v-if="extendDir === 'back'">뒤에</span><span v-else>앞에</span>
            +{{ extendLength }}<span>초</span>
          </span>
        </div>

        <!-- Extend 방향·길이 -->
        <template v-if="mode === 'extend'">
          <p class="mb-1.5 mt-3.5 text-[12px] font-bold text-(--x-text-strong)">어느 쪽으로 늘릴까요?</p>
          <SegmentControl
            v-model="extendDir"
            aria-label="늘리는 방향"
            :options="[
              { value: 'back', label: '뒤로 늘리기' },
              { value: 'front', label: '앞으로 늘리기' },
            ]"
          />
          <p class="mb-1.5 mt-3.5 text-[12px] font-bold text-(--x-text-strong)">이어 붙일 길이</p>
          <SegmentControl
            v-model="extendLength"
            variant="chips"
            aria-label="이어 붙일 길이"
            :options="[
              { value: '4', label: '4초' },
              { value: '10', label: '10초' },
              { value: '15', label: '15초' },
              { value: '30', label: '30초' },
            ]"
          />
        </template>

        <label class="mb-1.5 mt-3.5 block text-[12px] font-bold text-(--x-text-strong)" :for="mode === 'edit' ? 'range-edit-prompt' : 'range-extend-prompt'">
          <span v-if="mode === 'edit'">이 구간을 어떻게 바꿀까요?</span>
          <span v-else>이어질 장면을 설명해 주세요</span>
        </label>
        <textarea
          :id="mode === 'edit' ? 'range-edit-prompt' : 'range-extend-prompt'"
          v-model="prompt"
          rows="2"
          class="w-full resize-none rounded-xl border border-(--x-border) bg-(--x-panel) p-3 text-[13px] leading-6 text-(--x-text-strong) placeholder:text-(--x-text-3) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          :placeholder="mode === 'edit' ? '예: 손바닥 위 불씨를 더 크게, 카메라는 천천히 다가가요' : '예: 불씨가 커지면서 남자가 고개를 들어 카메라를 봐요'"
        />

        <button
          type="button"
          class="mt-3 flex min-h-11 w-full items-center justify-center rounded-xl bg-(--x-brand) px-3 text-[14px] font-bold text-black hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) focus-visible:ring-offset-2 focus-visible:ring-offset-(--x-card-muted)"
          @click="submitted = true"
        >
          <span v-if="mode === 'edit'">선택 구간 편집 시작</span>
          <span v-else>선택 구간 늘리기 시작</span>
        </button>
        <p class="mb-0 mt-2 text-center text-[12px] leading-5 text-(--x-text-3)">크레딧은 시작 전에 확인해요.</p>
        <p v-if="submitted" role="status" class="mb-0 mt-2 rounded-(--x-radius-md) border border-(--x-brand)/50 bg-(--x-brand)/10 p-2.5 text-center text-[12px] leading-5 text-(--x-text-strong)">
          <span v-if="mode === 'edit'">선택 구간으로 편집을 시작할 준비가 됐어요.</span>
          <span v-else>선택 구간으로 늘리기를 시작할 준비가 됐어요.</span>
          {{ fmt(rangeStart) }}–{{ fmt(rangeEnd) }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.video-range-editor [role='slider']:focus-visible > span {
  outline: 2px solid var(--x-brand);
  outline-offset: 2px;
}
</style>
