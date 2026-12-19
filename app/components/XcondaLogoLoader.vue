<!-- 로딩 상태 로고 인디케이터: 화면 전환·생성 진행 중 X 마크가 펄스한다. -->
<template>
  <span class="xconda-logo-loader" role="status" :aria-label="label">
    <XcondaLogoMark :size="size" loading />
    <span v-if="showLabel" class="xconda-logo-loader-label">{{ label }}</span>
  </span>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  size?: number
  label?: string
  showLabel?: boolean
}>(), { size: 28, label: '불러오는 중', showLabel: false })
</script>

<style scoped>
.xconda-logo-loader { display: inline-flex; align-items: center; gap: 8px; }
.xconda-logo-loader-label { font-size: var(--x-text-sm); color: var(--x-text-2); }
</style>
