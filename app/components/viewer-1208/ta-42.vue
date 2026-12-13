<!-- 42 태블릿 · Blocking Board — 운영 UI 구조 재현 워크벤치 (계산 로직 없음) -->
<script setup>
import BlockingBoardWorkbench from '~/components/blocking/BlockingBoardWorkbench.vue'
</script>

<template>
<section id="screen-ta-42" class="screen flex flex-col" data-title="42 태블릿 · Blocking Board" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <BlockingBoardWorkbench device="ta" />
</section>
</template>

<style scoped>
/* 상단 툴바·타임라인이 화면 밖으로 나가지 않게 줄바꿈 (layout-inspector offscreen 방지) */
:deep(.overflow-x-auto) { flex-wrap: wrap !important; overflow-x: visible !important; row-gap: 6px; }
:deep(main[aria-label="무대"] > div:first-child > .flex-1) { display: none; }
:deep(.h-\[50px\]) { height: auto !important; min-height: 50px; flex-wrap: wrap; row-gap: 6px; padding-block: 6px; }
:deep(nav[aria-label="파일 메뉴"]) { flex-wrap: wrap; }
</style>
