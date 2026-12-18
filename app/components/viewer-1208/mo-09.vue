<!-- 09 모바일 · 영상 다듬기 — 공용 구현은 tools/ToolScreenShell.vue (tool="video-polish") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="mo-09" class="screen" data-title="09 모바일 · 영상 다듬기" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ToolScreenShell device="mo" tool="video-polish" />
  </section>
</template>
