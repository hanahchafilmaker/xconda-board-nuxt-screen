<!-- 42 PC · Blocking Board — 운영 UI 구조 재현 워크벤치 (계산 로직 없음) -->
<script setup>
import BlockingBoardWorkbench from '~/components/blocking/BlockingBoardWorkbench.vue'
</script>

<template>
<section id="screen-42" class="screen flex flex-col" data-title="42 PC · Blocking Board" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <BlockingBoardWorkbench device="pc" />
</section>
</template>
<style scoped>
/* 툴바가 좁아져도 화면 밖으로 나가지 않게 줄바꿈 */
:deep(main[aria-label="무대"] > div:first-child) { flex-wrap: wrap; row-gap: 6px; }
</style>
