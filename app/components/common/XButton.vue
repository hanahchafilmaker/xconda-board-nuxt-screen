<!-- 공통 버튼 (2026-12-16 Cha "공통 컴포넌트로 묶어라").
     주 CTA(primary)=브랜드 노랑, 보조(secondary/outline)=elevated+테두리,
     ghost=투명, danger(destructive)=오류색. 화면은 variant만 고르고
     색·모서리·높이는 여기서 토큰으로 정한다. 기존 shadcn Button 위임.
     높이는 size로만 고른다 (2026-12-30): xs 28 · sm 32 · md 36(기본) · lg 40. 아이콘만 있으면 icon-xs·icon-sm·icon·icon-lg.
     class에 h-*를 쓰면 lint가 실패한다. 값: tailwind.css의 --x-btn-* 토큰. -->
<script setup lang="ts">
import Button from '~/components/ui/button/Button.vue'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'default' | 'outline' | 'destructive' | 'link'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'icon-xs' | 'icon-sm' | 'icon' | 'icon-lg'
  as?: string
  class?: string | string[]
}>(), { variant: 'primary', size: 'md', as: 'button' })

const mapped = computed(() => ({
  primary: 'default', default: 'default',
  secondary: 'outline', outline: 'outline',
  ghost: 'ghost', link: 'link',
  danger: 'destructive', destructive: 'destructive',
} as const)[props.variant])
// 서비스 셸(service-shell.css)과 토큰 파일이 이미 쓰는 클래스명(x-btn-primary 등)에 맞춘다.
const variantClass = computed(() => ({
  primary: 'x-btn-primary', default: 'x-btn-primary',
  secondary: 'x-btn-secondary', outline: 'x-btn--outline',
  ghost: 'x-btn-ghost', link: 'x-btn--link',
  danger: 'x-btn--danger', destructive: 'x-btn--danger',
}[props.variant]))
</script>

<template>
  <Button :as="as" :variant="mapped" :size="size" :class="['x-btn', `x-btn--${size}`, variantClass, props.class]">
    <slot />
  </Button>
</template>


