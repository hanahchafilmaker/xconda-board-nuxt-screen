<!-- 44 PC · MCP 연결 관리 — Figma MCP UI 반영, 공용 구현은 McpManageScreen.vue -->
<script setup>
import McpManageScreen from '~/components/McpManageScreen.vue'
</script>

<template>
  <section id="screen-44" class="screen x-polish" data-title="44 PC · MCP 연결 관리" style="position:relative;display:flex;flex-direction:column;width:1440px;height:890px;overflow:hidden;background:var(--x-bg);color:var(--x-text)">
    <McpManageScreen device="pc" />
  </section>
</template>
