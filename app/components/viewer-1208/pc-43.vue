<!-- 43 PC · MCP 소개 — Figma MCP UI 반영, 공용 구현은 McpIntroScreen.vue -->
<script setup>
import McpIntroScreen from '~/components/McpIntroScreen.vue'
</script>

<template>
  <section id="screen-43" class="screen x-polish" data-title="43 PC · MCP 소개" style="position:relative;display:flex;flex-direction:column;width:1440px;height:890px;overflow:hidden;background:var(--x-bg);color:var(--x-text)">
    <McpIntroScreen device="pc" />
  </section>
</template>
