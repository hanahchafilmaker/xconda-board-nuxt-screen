<!-- 08 PC · S-38 배경 시트(차기) — 공용 구현은 tools/ToolScreenShell.vue (tool="background") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="screen-08" class="screen x-polish" data-title="08 PC · S-38 배경 시트(차기)" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ShellStudioModeBar studio="sheet" current="background" />
    <ToolScreenShell device="pc" tool="background" />
  </section>
</template>
