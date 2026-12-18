<!-- XButton.vue — 공통 버튼 (높이 4단계 고정). docs/BUTTON-SPEC.md 참고.
     - 높이는 size로만 정한다: xs 28 / sm 32 / md 36(기본) / lg 40.
     - 화면에서 class로 h-숫자, min-h, py-숫자를 넘기지 않는다 (scripts/check-button-height.sh가 잡아냄).
     - 색은 --x-* 토큰만 사용. variant 위계: primary(노랑, 구역당 1개) > secondary > ghost.
     - 의존: lib/utils.ts의 cn() (clsx + tailwind-merge). -->
<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '~/lib/utils'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'link'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  as?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  class?: string
}>(), { variant: 'secondary', size: 'md', as: 'button', type: 'button', disabled: false })

const SIZE = {
  xs: 'h-7 px-2.5 text-[12px] gap-1.5',   // 28px — 툴바·칩형 보조
  sm: 'h-8 px-3 text-[13px] gap-1.5',     // 32px — 카드 안 버튼
  md: 'h-9 px-4 text-[13px] gap-2',       // 36px — 기본
  lg: 'h-10 px-5 text-[14px] gap-2',      // 40px — 화면의 주요 행동
} as const

const VARIANT = {
  primary: 'bg-[var(--x-brand)] text-[var(--x-on-brand)] font-bold hover:bg-[var(--x-brand-hover)]',
  secondary: 'bg-[var(--x-elevated)] text-[var(--x-text)] border border-[var(--x-border-strong)] hover:bg-[var(--x-hover)]',
  ghost: 'bg-transparent text-[var(--x-text-2)] hover:bg-[var(--x-hover)] hover:text-[var(--x-text)]',
  danger: 'bg-[var(--x-error-bg)] text-[var(--x-error-soft)] border border-[var(--x-error)] hover:bg-[var(--x-error)] hover:text-[var(--x-white)]',
  link: 'bg-transparent text-[var(--x-link)] underline-offset-4 hover:underline h-auto px-0',
} as const

const classes = computed(() => cn(
  'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--x-radius-md)] font-medium',
  'transition-[background-color,color,transform] duration-[var(--x-dur-press)] ease-[var(--x-ease-out)] active:scale-[0.98]',
  'disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--x-brand)]',
  SIZE[props.size],
  VARIANT[props.variant],
  props.class,
))
</script>

<template>
  <component :is="as" :type="as === 'button' ? type : undefined" :disabled="as === 'button' ? disabled : undefined" :aria-disabled="disabled || undefined" :class="classes">
    <slot />
  </component>
</template>
