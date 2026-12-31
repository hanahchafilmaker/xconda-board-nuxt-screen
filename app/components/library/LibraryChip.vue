<!-- 라이브러리 공용 칩 — 선택 강조는 중립(노란 강조는 선택된 탭 하나만).
     색·모서리·높이는 토큰 정본(--x-*)만 쓴다. 카탈로그: 컴포넌트/라이브러리 상단 -->
<script setup>
defineProps({
  selected: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: '' },
})
defineEmits(['click'])
</script>

<template>
  <button
    type="button"
    :aria-pressed="selected"
    :aria-label="label || undefined"
    :disabled="disabled"
    class="flex h-(--x-touch-min) shrink-0 items-center gap-(--x-space-8) rounded-(--x-radius-pill) border px-(--x-space-14) text-(length:--x-text-sm) font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) disabled:cursor-not-allowed disabled:opacity-40"
    :class="selected
      ? 'border-(--x-border-strong) bg-(--x-hover) text-(--x-text)'
      : 'border-(--x-border) bg-(--x-elevated) text-(--x-text-soft) hover:bg-(--x-hover)'"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>
