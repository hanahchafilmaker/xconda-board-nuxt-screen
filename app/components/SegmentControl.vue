<!-- 2지선다(또는 소수 선택) 세그먼트/칩 라디오 컨트롤.
     variant=segment: 배경 트랙 + 선택 표시가 미끄러져 이동. variant=chips: 칩 라디오 그룹.
     role=radiogroup/radio + aria-checked + 방향키 이동. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Component } from 'vue'
import { toast } from 'vue-sonner'

export interface SegmentOption {
  value: string
  label: string
  icon?: Component
}

const props = withDefaults(defineProps<{
  modelValue: string
  options: SegmentOption[]
  ariaLabel?: string
  variant?: 'segment' | 'chips'
  /** segment 선택 표시 색: yellow(브랜드) / neutral(회색) */
  tone?: 'yellow' | 'neutral'
  size?: 'md' | 'sm'
  /** 비활성: 선택은 보이되 바꿀 수 없음 (예: 소리 상시 생성 모델).
   *  disabled 속성 대신 aria-disabled를 써서 탭이 죽지 않고 이유를 알린다. */
  disabled?: boolean
  /** 비활성 상태에서 눌렀을 때 토스트로 알릴 이유 (예: '이 모델은 소리가 항상 함께 생성돼요') */
  disabledReason?: string
}>(), { variant: 'segment', tone: 'yellow', size: 'md', disabled: false })

const emit = defineEmits<{ 'update:modelValue': [value: string], 'disabled-click': [] }>()
const shaking = ref(false)

const activeIndex = computed(() => Math.max(0, props.options.findIndex((o) => o.value === props.modelValue)))
const rootRef = ref<HTMLElement | null>(null)

function pick(value: string) {
  if (props.disabled) {
    // 죽은 탭 방지: 흔들림 + 이유 토스트로 "왜 안 움직이는지"를 바로 알린다.
    shaking.value = false
    requestAnimationFrame(() => { shaking.value = true })
    if (props.disabledReason) toast(props.disabledReason)
    emit('disabled-click')
    return
  }
  if (value !== props.modelValue) emit('update:modelValue', value)
}

function onKeydown(e: KeyboardEvent) {
  if (props.disabled) return
  const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1
    : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
  if (!dir) return
  e.preventDefault()
  const next = (activeIndex.value + dir + props.options.length) % props.options.length
  const nextOption = props.options[next]
  if (!nextOption) return
  pick(nextOption.value)
  rootRef.value?.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus()
}
</script>

<template>
  <!-- 세그먼트: 트랙 안에서 선택 표시 이동 -->
  <div
    v-if="variant === 'segment'"
    ref="rootRef"
    role="radiogroup"
    :aria-label="ariaLabel"
    :aria-disabled="disabled || undefined"
    :title="disabled ? disabledReason : undefined"
    class="relative flex rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) p-1"
    :class="{ 'opacity-50': disabled, 'segment-shake': shaking }" @animationend="shaking = false"
    @keydown="onKeydown"
  >
    <span
      aria-hidden="true"
      class="absolute bottom-[3px] top-[3px] rounded-(--x-radius-md) transition-transform duration-200 ease-out"
      :class="tone === 'yellow' ? 'bg-(--x-brand)' : 'bg-(--x-border)'"
      :style="{
        backgroundColor: tone === 'yellow' ? 'var(--x-brand)' : undefined,
        left: '3px',
        width: `calc((100% - 6px) / ${options.length})`,
        transform: `translateX(${activeIndex * 100}%)`,
      }"
    />
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      role="radio"
      :aria-checked="opt.value === modelValue"
      :tabindex="!disabled && opt.value === modelValue ? 0 : -1"
      :aria-disabled="disabled || undefined"
      :title="disabled ? disabledReason : undefined"
      class="relative z-[1] flex min-w-0 flex-1 flex-col items-center justify-center gap-0 overflow-hidden whitespace-nowrap rounded-(--x-radius-md) px-1 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand) active:brightness-125"
      :class="[
        disabled ? 'cursor-not-allowed' : '',
        size === 'sm' ? 'h-11 text-(length:--x-text-xs)' : 'h-11 text-(length:--x-text-xs)',
        opt.value === modelValue
          ? (tone === 'yellow' ? 'font-bold text-(--x-on-brand)' : 'font-semibold text-(--x-text)')
          : 'font-normal text-(--x-text-2) hover:text-(--x-text)',
      ]"
      @click="pick(opt.value)"
    >
      <component :is="opt.icon" v-if="opt.icon" :size="20" />
      <span class="max-w-full truncate">{{ opt.label }}</span>
    </button>
  </div>

  <!-- 칩 라디오 그룹 -->
  <div
    v-else
    ref="rootRef"
    role="radiogroup"
    :aria-label="ariaLabel"
    :aria-disabled="disabled || undefined"
    :title="disabled ? disabledReason : undefined"
    class="flex flex-wrap items-center gap-2"
    :class="{ 'opacity-50': disabled, 'segment-shake': shaking }" @animationend="shaking = false"
    @keydown="onKeydown"
  >
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      role="radio"
      :aria-checked="opt.value === modelValue"
      :tabindex="!disabled && opt.value === modelValue ? 0 : -1"
      :aria-disabled="disabled || undefined"
      :title="disabled ? disabledReason : undefined"
      class="flex min-h-10 items-center whitespace-nowrap rounded-full border px-3 py-1.5 text-(length:--x-text-xs) outline-none transition-colors focus-visible:ring-2 focus-visible:ring-(--x-brand) focus-visible:ring-offset-2 focus-visible:ring-offset-(--x-bg) active:brightness-125"
      :class="[disabled ? 'cursor-not-allowed' : '', opt.value === modelValue
        ? 'border-(--x-brand) bg-(--x-brand)/10 font-semibold text-(--x-brand)'
        : 'border-(--x-border) bg-(--x-chip) text-(--x-text) hover:bg-(--x-border)']"
      @click="pick(opt.value)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<style scoped>
/* 비활성 토글을 눌렀을 때의 거부 피드백. 상태는 안 바뀌고 이유 토스트와 함께 흔들린다. */
@keyframes segment-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-3px); }
  55% { transform: translateX(3px); }
  80% { transform: translateX(-2px); }
}
.segment-shake { animation: segment-shake 240ms ease-out; }
@media (prefers-reduced-motion: reduce) {
  .segment-shake { animation: none; }
}
</style>
