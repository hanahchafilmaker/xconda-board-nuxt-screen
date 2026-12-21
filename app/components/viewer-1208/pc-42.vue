<!-- 42 PC · Blocking Board — 운영레포 UI 구조 재구현 (list/start/workbench + 내보내기 서랍, 계산 로직 없음) -->
<script setup>
import BlockingBoardWorkbench from '~/components/blocking/BlockingBoardWorkbench.vue'
</script>

<template>
  <section id="screen-42" class="screen flex flex-col" data-title="42 PC · Blocking Board" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ShellStudioModeBar studio="board" current="blocking" />
    <BlockingBoardWorkbench device="pc" />
  </section>
</template>
