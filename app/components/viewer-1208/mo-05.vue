<!-- 05 모바일 · S-15 이미지 생성 — 공용 구현은 tools/ToolScreenShell.vue (tool="image") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="mo-05" class="screen" data-title="05 모바일 · S-15 이미지 생성" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ToolScreenShell device="mo" tool="image" />
  </section>
</template>
