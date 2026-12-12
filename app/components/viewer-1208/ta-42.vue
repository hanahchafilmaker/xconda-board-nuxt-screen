<!-- 42 태블릿 · Blocking Board — 운영 UI 구조 재현 워크벤치 (계산 로직 없음) -->
<script setup>
import BlockingBoardWorkbench from '~/components/blocking/BlockingBoardWorkbench.vue'
</script>

<template>
<section id="screen-ta-42" class="screen flex flex-col" data-title="42 태블릿 · Blocking Board" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <BlockingBoardWorkbench device="ta" />
</section>
</template>
