<!-- 44 모바일 · MCP 연결 관리 — Figma MCP UI 반영, 공용 구현은 McpManageScreen.vue -->
<script setup>
import McpManageScreen from '~/components/McpManageScreen.vue'
</script>

<template>
  <section id="mo-44" class="screen" data-title="44 모바일 · MCP 연결 관리" style="position:relative;display:flex;flex-direction:column;width:390px;height:844px;max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden;background:var(--x-bg);color:var(--x-text)">
    <McpManageScreen device="mo" />
  </section>
</template>
