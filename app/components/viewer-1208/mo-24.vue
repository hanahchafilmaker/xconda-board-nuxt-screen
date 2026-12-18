<!-- 24 모바일 · S-36 캐릭터 시트(차기) (PC 07 기반) — 공용 구현은 tools/ToolScreenShell.vue (tool="character") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="mo-24" class="screen" data-title="24 모바일 · S-36 캐릭터 시트(차기) (PC 07 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ToolScreenShell device="mo" tool="character" />
  </section>
</template>
