<!-- 26 모바일 · S-15 이미지 결과 편집 탭 (PC 11 기반) — 공용 구현은 tools/ToolScreenShell.vue (tool="image-edit") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="mo-26" class="screen" data-title="26 모바일 · S-15 이미지 결과 편집 탭 (PC 11 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md)">
    <ToolScreenShell device="mo" tool="image-edit" />
  </section>
</template>
