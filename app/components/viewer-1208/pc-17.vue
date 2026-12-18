<!-- 17 PC · 오디오 — 공용 구현은 tools/ToolScreenShell.vue (tool="audio") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="screen-17" class="screen x-polish" data-title="17 PC · 오디오" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ToolScreenShell device="pc" tool="audio" />
  </section>
</template>
