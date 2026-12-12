<!-- 44 태블릿 · MCP 연결 관리 — Figma MCP UI 반영, 공용 구현은 McpManageScreen.vue -->
<script setup>
import McpManageScreen from '~/components/McpManageScreen.vue'
</script>

<template>
  <section id="screen-ta-44" class="screen x-polish" data-title="44 태블릿 · MCP 연결 관리" style="position:relative;display:flex;flex-direction:column;width:768px;height:1024px;overflow:hidden;background:var(--x-bg);color:var(--x-text)">
    <McpManageScreen device="ta" />
  </section>
</template>
