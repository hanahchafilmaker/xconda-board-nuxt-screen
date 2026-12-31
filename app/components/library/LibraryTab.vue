<!-- 라이브러리 공용 탭 버튼 — 생성 기록/에셋 전환. 선택 채움은 --x-brand 하나.
     카탈로그: 컴포넌트/라이브러리 상단 -->
<script setup>
defineProps({
  selected: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  count: { type: [Number, String], default: null },
  mobile: { type: Boolean, default: false },
})
defineEmits(['click'])
</script>

<template>
  <button
    type="button"
    role="tab"
    :aria-selected="selected"
    :disabled="disabled"
    class="flex h-(--x-touch-min) items-center justify-center gap-(--x-space-8) rounded-(--x-radius-md) px-(--x-space-16) text-(length:--x-text-sm) font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) disabled:cursor-not-allowed disabled:opacity-40"
    :class="[selected ? 'bg-(--x-brand) text-(--x-on-brand)' : 'text-(--x-text-2) hover:bg-(--x-elevated)', mobile ? 'flex-1' : '']"
    @click="$emit('click')"
  >
    <slot />
    <span v-if="count !== null" class="text-[11px] font-semibold opacity-70">{{ count }}</span>
  </button>
</template>
