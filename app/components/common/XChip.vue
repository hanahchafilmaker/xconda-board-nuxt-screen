<!-- 공통 칩: active=브랜드 면(상태 배지), selected=브랜드 테두리·옅은 면(고르는 칩), 기본은 chip 면. -->
<script setup lang="ts">
withDefaults(defineProps<{ active?: boolean, selected?: boolean, as?: string, class?: string }>(), { as: 'span' })
</script>

<template>
  <component :is="as" :class="['x-chip-common', { 'x-chip-common--active': active, 'x-chip-common--selected': selected }, $props.class]">
    <slot />
  </component>
</template>


