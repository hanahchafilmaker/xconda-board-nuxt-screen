<!-- 43 모바일 · MCP 소개 — Figma MCP UI 반영, 공용 구현은 McpIntroScreen.vue -->
<script setup>
import McpIntroScreen from '~/components/McpIntroScreen.vue'
</script>

<template>
  <section id="mo-43" class="screen" data-title="43 모바일 · MCP 소개" style="position:relative;display:flex;flex-direction:column;width:390px;height:844px;max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden;background:var(--x-bg);color:var(--x-text)">
    <McpIntroScreen device="mo" />
  </section>
</template>
