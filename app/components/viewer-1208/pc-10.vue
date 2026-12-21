<!-- 10 PC · S-15 이미지 생성 — 공용 구현은 tools/ToolScreenShell.vue (tool="image") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="screen-10" class="screen x-polish" data-title="10 PC · S-15 이미지 생성" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
    <ShellStudioModeBar studio="image-create" current="generate" />
    <ToolScreenShell device="pc" tool="image" />
  </section>
</template>
