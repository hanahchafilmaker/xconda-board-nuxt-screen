<!-- 공통 푸터 셸. 푸터 고정 금지 — 스크롤 콘텐츠 맨 끝에 둔다.
     variant="plain": 기존 법적 푸터 블록을 모양 변경 없이 공통 푸터로 옮길 때
     쓴다 — x-footer 기본 스타일을 얹지 않고 넘긴 class만 적용한다. -->
<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'default' | 'plain', class?: string }>(), { variant: 'default' })
</script>

<template>
  <footer :class="variant === 'plain' ? $props.class : ['x-footer', $props.class]">
    <slot />
  </footer>
</template>
