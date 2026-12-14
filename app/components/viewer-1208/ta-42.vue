<!-- 42 태블릿 · Blocking Board — 운영레포 UI 구조 재구현 (list/start/workbench + 내보내기 서랍, 계산 로직 없음) -->
<script setup>
import BlockingBoardWorkbench from '~/components/blocking/BlockingBoardWorkbench.vue'
</script>

<template>
  <section id="screen-ta-42" class="screen flex flex-col" data-title="42 태블릿 · Blocking Board" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <BlockingBoardWorkbench device="ta" />
  </section>
</template>
