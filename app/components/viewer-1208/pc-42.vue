<!-- 42 PC · Blocking Board — 운영레포 UI 구조 재구현 (목록/만들기/워크벤치/내보내기, 계산 로직 없음) -->
<script setup>
import BlockingBoardWorkbench from '~/components/blocking/BlockingBoardWorkbench.vue'
</script>

<template>
  <section id="screen-42" class="screen flex flex-col" data-title="42 PC · Blocking Board" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <BlockingBoardWorkbench device="pc" />
  </section>
</template>
