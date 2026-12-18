<!-- 10 모바일 · 오디오 — 공용 구현은 tools/ToolScreenShell.vue (tool="audio") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="mo-10" class="screen" data-title="10 모바일 · 오디오" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ToolScreenShell device="mo" tool="audio" />
  </section>
</template>
