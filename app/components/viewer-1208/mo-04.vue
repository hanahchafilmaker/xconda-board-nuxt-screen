<!-- 04 모바일 · S-14 Turn — 공용 구현은 tools/ToolScreenShell.vue (tool="turn") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="mo-04" class="screen" data-title="04 모바일 · S-14 Turn" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ToolScreenShell device="mo" tool="turn" />
  </section>
</template>
