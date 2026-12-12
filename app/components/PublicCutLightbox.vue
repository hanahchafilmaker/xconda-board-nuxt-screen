<!-- 공개 컷 영상 라이트박스 — 홈 캐러셀 카드/예시 보기 클릭 시 샘플 영상을 재생한다.
     계약:
       <PublicCutLightbox v-model="playingCut" />
       playingCut: { title: string; sub?: string; poster?: string } | null (null=닫힘)
     열리면 ResultVideoPlayer(autoplay)로 바로 재생하고, Esc/배경 클릭/닫기 버튼으로 닫는다.
     포털은 셸(.service) 안에 넣어 service.vue의 i18n DOM 관찰 범위를 유지한다
     (.service가 없는 1208 뷰어에서는 body로 폴백). ReferenceLightbox와 같은 방식. -->
<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { X } from '@lucide/vue'
import ResultVideoPlayer from '~/components/ResultVideoPlayer.vue'

const props = defineProps({
  modelValue: { type: Object, default: null },
})
const emit = defineEmits(['update:modelValue'])

const teleportTarget = ref('body')
const dialogRef = ref(null)
let triggerEl = null
let savedBodyOverflow = ''
let scrollLocked = false

function close() {
  emit('update:modelValue', null)
}

function onKeydown(e) {
  if (!props.modelValue) return
  if (e.key === 'Escape') {
    e.preventDefault()
    e.stopPropagation()
    close()
  } else if (e.key === 'Tab') {
    // 포커스 트랩: 다이얼로그 안 컨트롤 사이에서만 순환한다.
    const focusables = [...(dialogRef.value?.querySelectorAll('button:not([disabled]), input:not([disabled])') ?? [])]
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
  if (value && !prev) {
    triggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null
    teleportTarget.value = document.querySelector('.service') ? '.service' : 'body'
    lockScroll()
    window.addEventListener('keydown', onKeydown, true)
    await nextTick()
    dialogRef.value?.focus()
  } else if (!value && prev) {
    unlockScroll()
    window.removeEventListener('keydown', onKeydown, true)
    const target = triggerEl
    triggerEl = null
    await nextTick()
    if (target && document.contains(target)) target.focus()
  }
})

onBeforeUnmount(() => {
  unlockScroll()
  window.removeEventListener('keydown', onKeydown, true)
})
</script>

<template>
  <Teleport :to="teleportTarget">
    <div
      v-if="modelValue"
      ref="dialogRef"
      role="dialog"
      aria-modal="true"
      :aria-label="`${modelValue.title} 영상 재생`"
      tabindex="-1"
      data-public-cut-lightbox
      class="x-fade-in fixed inset-0 z-[120] flex items-center justify-center bg-black/92 p-4 text-(--x-text) outline-none"
      @click.self="close"
    >
      <div class="w-full max-w-[960px]">
        <div class="mb-3 flex items-start gap-3">
          <div class="min-w-0 flex-1">
            <p class="m-0 truncate text-[16px] font-bold">{{ modelValue.title }}</p>
            <p v-if="modelValue.sub" class="m-0 mt-0.5 truncate text-[13px] text-(--x-text-3)">{{ modelValue.sub }}</p>
          </div>
          <button
            type="button"
            aria-label="닫기"
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-(--x-elevated)/90 text-(--x-text) transition hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            @click="close"
          >
            <X :size="18" />
          </button>
        </div>
        <ResultVideoPlayer
          :key="modelValue.title"
          :poster="modelValue.poster || ''"
          autoplay
          class="aspect-video w-full overflow-hidden rounded-(--x-radius-lg) border border-(--x-border)"
        />
      </div>
    </div>
  </Teleport>
</template>
