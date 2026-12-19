<!-- 레퍼런스 라이트박스 — 참조/컷 썸네일을 크게 보는 공용 오버레이.
     계약:
       <ReferenceLightbox v-model="lightboxIndex" :items="items" />
       lightboxIndex: number | null (null=닫힘, 숫자=열린 항목 인덱스)
       items: { src?: string; label: string; kind: string; meta?: string }[]
     src가 있으면 큰 이미지, 없으면 종류 아이콘+라벨 플레이스홀더 패널을 보여준다.
     휠/핀치 줌·드래그 팬(@panzoom/panzoom), 더블클릭/더블탭 줌 토글, ←/→·스와이프 이동
     (줌 상태에서는 팬 우선), Esc/배경 클릭/닫기 버튼으로 닫는다.
     포털은 셸(.service) 안에 넣어 service.vue의 i18n DOM 관찰 범위를 유지한다
     (.service가 없는 1208 뷰어에서는 body로 폴백). -->
<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import {
  AudioLines, Box, ChevronLeft, ChevronRight, File, Film,
  Image as ImageIcon, Layers, Mountain, RotateCcw, User, X,
} from '@lucide/vue'

const props = defineProps({
  // 열린 항목 인덱스. null이면 닫힘.
  modelValue: { type: Number, default: null },
  items: { type: Array, default: () => [] },
})
const emit = defineEmits(['update:modelValue'])

const open = computed(() =>
  props.modelValue !== null
  && props.modelValue >= 0
  && props.modelValue < props.items.length)
const current = computed(() => (open.value ? props.items[props.modelValue] : null))
const metaId = useId().replace(/[^a-zA-Z0-9_-]/g, '')

// 종류 문자열(한국어/영문 id 모두) → 플레이스홀더 아이콘.
const kindIcon = computed(() => {
  const kind = (current.value?.kind || '').toLowerCase()
  if (/영상|video|film|clapper/.test(kind)) return Film
  if (/오디오|audio|음성|music/.test(kind)) return AudioLines
  if (/캐릭터|인물|캐스트|character|cast|person/.test(kind)) return User
  if (/배경|background|장소/.test(kind)) return Mountain
  if (/공간|무대|도면|3d|stage|blocking/.test(kind)) return Box
  if (/소품|prop/.test(kind)) return Layers
  if (/이미지|image|사진|photo/.test(kind)) return ImageIcon
  return File
})

const teleportTarget = ref('body')
const dialogRef = ref(null)
const stageRef = ref(null)
const panRef = ref(null)
const scale = ref(1)
const zoomed = computed(() => scale.value > 1.01)

let panzoom = null
let triggerEl = null
let savedBodyOverflow = ''
let scrollLocked = false

function resolveTeleportTarget() {
  teleportTarget.value = document.querySelector('.service') ? '.service' : 'body'
}

function destroyPanzoom() {
  if (!panzoom) return
  try { panzoom.destroy() } catch { /* ignore */ }
  panzoom = null
}

async function initPanzoom() {
  destroyPanzoom()
  scale.value = 1
  const el = panRef.value
  if (!el || !open.value) return
  // @panzoom/panzoom은 SSR 프리렌더에서 default export를 못 찾아 동적 임포트한다.
  const { default: Panzoom } = await import('@panzoom/panzoom')
  if (!open.value || panRef.value !== el) return
  // canvas: 스테이지(부모) 어디서든 드래그/핀치가 걸린다.
  // panOnlyWhenZoomed: 배율 1에서는 팬이 안 걸려 스와이프 이동이 우선한다.
  panzoom = Panzoom(el, {
    canvas: true,
    maxScale: 4,
    minScale: 1,
    step: 0.35,
    panOnlyWhenZoomed: true,
    cursor: 'default',
  })
  el.addEventListener('panzoomchange', (e) => {
    const s = e.detail?.scale
    if (typeof s !== 'number') return
    scale.value = s
    panzoom?.setOptions({ cursor: s > 1.01 ? 'grab' : 'default' })
  })
}

function onWheel(e) {
  panzoom?.zoomWithWheel(e)
}
function resetZoom() {
  panzoom?.reset({ animate: false })
  if (panzoom) scale.value = panzoom.getScale()
}

function close() {
  emit('update:modelValue', null)
}
function step(dir) {
  if (!open.value || props.items.length < 2) return
  const n = props.items.length
  emit('update:modelValue', (props.modelValue + dir + n) % n)
}

// ---- 열기/닫기 부수효과: 포커스 이동·복귀, 스크롤 잠금, 키보드 ----
function onKeydown(e) {
  if (!open.value) return
  if (e.key === 'Escape') {
    e.preventDefault()
    e.stopPropagation()
    close()
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    step(-1)
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    step(1)
  } else if (e.key === 'Tab') {
    // 포커스 트랩: 다이얼로그 안 버튼들 사이에서만 순환한다.
    const focusables = [...(dialogRef.value?.querySelectorAll('button:not([disabled])') ?? [])]
    if (!focusables.length) return
    const idx = focusables.indexOf(document.activeElement)
    const next = e.shiftKey
      ? focusables[idx <= 0 ? focusables.length - 1 : idx - 1]
      : focusables[idx === focusables.length - 1 ? 0 : idx + 1]
    e.preventDefault()
    next.focus()
  }
}

function lockScroll() {
  if (scrollLocked) return
  savedBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  scrollLocked = true
}
function unlockScroll() {
  if (!scrollLocked) return
  document.body.style.overflow = savedBodyOverflow
  scrollLocked = false
}

watch(() => props.modelValue, async (value, prev) => {
  if (value !== null && prev === null) {
    // 열림: 트리거(열기 전 포커스)를 기억하고 포털 위치를 먼저 정한다.
    triggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null
    resolveTeleportTarget()
    lockScroll()
    window.addEventListener('keydown', onKeydown, true)
    await nextTick()
    initPanzoom()
    dialogRef.value?.focus()
  } else if (value === null && prev !== null) {
    // 닫힘: 정리하고 트리거로 포커스를 돌려준다.
    destroyPanzoom()
    unlockScroll()
    window.removeEventListener('keydown', onKeydown, true)
    const target = triggerEl
    triggerEl = null
    await nextTick()
    if (target && document.contains(target)) target.focus()
  } else if (value !== null && prev !== null) {
    // 항목 이동: 배율을 초기화하고 새 항목에 Panzoom을 다시 건다.
    await nextTick()
    initPanzoom()
  }
})

// 같은 인덱스에서 src만 바뀌는 경우(예: 42 도면 SVG를 그때 직렬화)도 다시 건다.
watch(() => current.value?.src, async () => {
  if (!open.value) return
  await nextTick()
  initPanzoom()
})

onMounted(async () => {
  // 처음부터 열린 상태로 마운트된 경우(계약상 가능)도 같은 부수효과를 적용한다.
  if (!open.value) return
  resolveTeleportTarget()
  lockScroll()
  window.addEventListener('keydown', onKeydown, true)
  await nextTick()
  initPanzoom()
  dialogRef.value?.focus()
})
onBeforeUnmount(() => {
  destroyPanzoom()
  unlockScroll()
  window.removeEventListener('keydown', onKeydown, true)
})

// ---- 스테이지 제스처: 배경 클릭 닫기 / 더블클릭·더블탭 줌 / 스와이프 이동 ----
// 클릭 지점이 이미지/패널이면 닫지 않는다(더블클릭 줌과 충돌 방지).
function onStageClick(e) {
  if (e.target === stageRef.value) close()
}

let lastDoubleTapAt = 0
function toggleZoom(point) {
  if (!panzoom) return
  if (zoomed.value) resetZoom()
  else panzoom.zoomToPoint(2.5, point, { animate: false })
}
function onStageDblClick(e) {
  if (e.target === stageRef.value) return
  // 더블탭으로 이미 처리한 경우 브라우저가 뒤이어 보내는 dblclick은 무시한다.
  if (Date.now() - lastDoubleTapAt < 500) return
  toggleZoom(e)
}

// 포인터 추적: 단일 포인터만 스와이프/더블탭 후보, 두 번째 포인터(핀치)가 오면 취소.
const pointers = new Map()
let gestureStart = null
let lastTap = null

function onPointerDown(e) {
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  gestureStart = pointers.size === 1
    ? { x: e.clientX, y: e.clientY, t: Date.now(), pointerId: e.pointerId }
    : null
}
function onPointerUp(e) {
  const wasSingle = pointers.size === 1
  pointers.delete(e.pointerId)
  if (!wasSingle || !gestureStart || gestureStart.pointerId !== e.pointerId) {
    gestureStart = null
    return
  }
  const dx = e.clientX - gestureStart.x
  const dy = e.clientY - gestureStart.y
  const dt = Date.now() - gestureStart.t
  gestureStart = null
  // 스와이프: 가로 이동이 크고 빠르면 이전/다음. 줌 상태에서는 팬이 우선이라 막는다.
  if (!zoomed.value && dt < 600 && Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    lastTap = null
    step(dx < 0 ? 1 : -1)
    return
  }
  // 더블탭: 짧은 탭 두 번(위치 근접)이면 줌 토글. 배경 탭은 닫기 몫이라 제외.
  if (dt < 300 && Math.abs(dx) < 12 && Math.abs(dy) < 12 && e.target !== stageRef.value) {
    const now = Date.now()
    if (lastTap && now - lastTap.t < 320
      && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 32) {
      lastTap = null
      lastDoubleTapAt = now
      toggleZoom(e)
    } else {
      lastTap = { x: e.clientX, y: e.clientY, t: now }
    }
  }
}
function onPointerCancel(e) {
  pointers.delete(e.pointerId)
  gestureStart = null
}
</script>

<template>
  <Teleport :to="teleportTarget">
    <div
      v-if="open && current"
      ref="dialogRef"
      role="dialog"
      aria-modal="true"
      aria-label="레퍼런스 크게 보기"
      :aria-describedby="metaId"
      tabindex="-1"
      class="x-fade-in fixed inset-0 z-[120] flex flex-col bg-black/92 text-(--x-text) outline-none"
      @click.stop
    >
      <!-- 상단 컨트롤: 배율 + 확대 초기화 + 닫기 -->
      <div class="flex h-14 shrink-0 items-center justify-end gap-2 px-3 sm:px-4">
        <span class="mr-1 text-(length:--x-text-xs) tabular-nums text-(--x-text-3)">{{ Math.round(scale * 100) }}%</span>
        <button
          type="button"
          class="flex h-10 items-center gap-2 rounded-lg border border-(--x-border) bg-(--x-elevated)/90 px-3 text-(length:--x-text-sm) text-(--x-text) transition hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          @click="resetZoom"
        >
          <RotateCcw :size="14" />확대 초기화
        </button>
        <button
          type="button"
          aria-label="닫기"
          class="flex h-10 w-10 items-center justify-center rounded-lg border border-(--x-border) bg-(--x-elevated)/90 text-(--x-text) transition hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          @click="close"
        >
          <X :size="17" />
        </button>
      </div>

      <!-- 스테이지: 휠 줌 / 핀치 / 팬 / 스와이프. 빈 배경 클릭 시 닫힘 -->
      <div
        ref="stageRef"
        class="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 sm:px-16"
        style="touch-action: none"
        @wheel.prevent="onWheel"
        @click="onStageClick"
        @dblclick="onStageDblClick"
        @pointerdown="onPointerDown"
        @pointerup="onPointerUp"
        @pointercancel="onPointerCancel"
      >
        <div :key="`${modelValue}-${current.src || current.label}`" ref="panRef" class="flex max-h-full max-w-full items-center justify-center">
          <img
            v-if="current.src"
            :src="current.src"
            :alt="current.label"
            draggable="false"
            class="max-h-[calc(100dvh-180px)] max-w-full select-none rounded-(--x-radius-md) object-contain shadow-2xl"
          >
          <div
            v-else
            class="flex h-[min(480px,62dvh)] w-[min(680px,88vw)] flex-col items-center justify-center gap-4 rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) px-6 text-center shadow-2xl"
          >
            <component :is="kindIcon" :size="72" :stroke-width="1.2" class="text-(--x-brand)" />
            <p class="m-0 max-w-full break-words text-(length:--x-text-xl) font-bold leading-snug">{{ current.label }}</p>
            <p class="m-0 text-(length:--x-text-sm) text-(--x-text-3)">{{ current.kind }}</p>
          </div>
        </div>

        <template v-if="items.length > 1">
          <button
            type="button"
            aria-label="이전 항목"
            class="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-(--x-border) bg-(--x-elevated)/85 text-(--x-text) transition hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) sm:left-4"
            @click.stop="step(-1)"
            @pointerdown.stop
            @dblclick.stop
          >
            <ChevronLeft :size="20" />
          </button>
          <button
            type="button"
            aria-label="다음 항목"
            class="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-(--x-border) bg-(--x-elevated)/85 text-(--x-text) transition hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) sm:right-4"
            @click.stop="step(1)"
            @pointerdown.stop
            @dblclick.stop
          >
            <ChevronRight :size="20" />
          </button>
        </template>
      </div>

      <!-- 하단 메타 바: 파일명 · 종류 · meta · 카운터 -->
      <div :id="metaId" class="flex min-h-16 shrink-0 items-center gap-3 px-4 py-3 sm:px-6">
        <div class="min-w-0 flex-1">
          <p class="m-0 truncate text-(length:--x-text-sm) font-semibold">{{ current.label }}</p>
          <p v-if="current.meta" class="m-0 mt-0.5 truncate text-(length:--x-text-xs) text-(--x-text-3)">{{ current.meta }}</p>
        </div>
        <XChip class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) text-(--x-text-soft)">{{ current.kind }}</XChip>
        <span class="shrink-0 text-(length:--x-text-xs) tabular-nums text-(--x-text-3)">{{ modelValue + 1 }} / {{ items.length }}</span>
      </div>
    </div>
  </Teleport>
</template>
