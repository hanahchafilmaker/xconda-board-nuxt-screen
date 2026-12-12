<!-- 43 태블릿 · MCP 소개 — Figma MCP UI 반영, 공용 구현은 McpIntroScreen.vue -->
<script setup>
import McpIntroScreen from '~/components/McpIntroScreen.vue'
</script>

<template>
  <section id="screen-ta-43" class="screen x-polish" data-title="43 태블릿 · MCP 소개" style="position:relative;display:flex;flex-direction:column;width:768px;height:1024px;overflow:hidden;background:var(--x-bg);color:var(--x-text)">
    <McpIntroScreen device="ta" />
  </section>
</template>
