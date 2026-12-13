<!-- 42 모바일 · Blocking Board — 운영 구조 모바일 적응(패널 바텀시트·하단 탭), 계산 로직 없음 -->
<script setup>
import BlockingBoardWorkbench from '~/components/blocking/BlockingBoardWorkbench.vue'
</script>

<template>
<section id="mo-42" class="screen" data-title="42 모바일 · Blocking Board" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
  <div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-panel)">
    <BlockingBoardWorkbench device="mo" />
  </div>
</section>
</template>

<style scoped>
/* 상단 툴바·타임라인이 화면 밖으로 나가지 않게 줄바꿈 (layout-inspector offscreen 방지) */
:deep(.overflow-x-auto) { flex-wrap: wrap !important; overflow-x: visible !important; row-gap: 6px; }
:deep(main[aria-label="무대"] > div:first-child > .flex-1) { display: none; }
:deep(div.h-6) { height: auto !important; min-height: 24px; flex-wrap: wrap; white-space: normal !important; row-gap: 2px; padding-block: 4px; }
</style>
