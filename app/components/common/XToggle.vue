<!-- 공통 토글 스위치 -->
<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
defineProps<{ label?: string, disabled?: boolean, class?: string }>()
</script>

<template>
  <button
    type="button" role="switch" :aria-checked="model" :aria-label="label" :disabled="disabled"
    :class="['x-toggle', { 'x-toggle--on': model }, $props.class]"
    @click="model = !model"
  >
    <span class="x-toggle-thumb" />
  </button>
</template>


