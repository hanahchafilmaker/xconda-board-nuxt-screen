<!-- 공통 칩: 선택 상태는 브랜드 면, 기본은 chip 면. -->
<script setup lang="ts">
withDefaults(defineProps<{ active?: boolean, as?: string, class?: string }>(), { as: 'span' })
</script>

<template>
  <component :is="as" :class="['x-chip-common', { 'x-chip-common--active': active }, $props.class]">
    <slot />
  </component>
</template>


