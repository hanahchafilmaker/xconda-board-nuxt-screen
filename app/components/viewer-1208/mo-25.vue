<!-- 25 모바일 · S-38 배경 시트(차기) (PC 08 기반) — 공용 구현은 tools/ToolScreenShell.vue (tool="background") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="mo-25" class="screen" data-title="25 모바일 · S-38 배경 시트(차기) (PC 08 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ToolScreenShell device="mo" tool="background" />
  </section>
</template>
