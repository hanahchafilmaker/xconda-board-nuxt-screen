<!-- 09 PC · S-14 Turn — 공용 구현은 tools/ToolScreenShell.vue (tool="turn") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="screen-09" class="screen x-polish" data-title="09 PC · S-14 Turn" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ShellStudioModeBar studio="sheet" current="turn" />
    <ToolScreenShell device="pc" tool="turn" />
  </section>
</template>
