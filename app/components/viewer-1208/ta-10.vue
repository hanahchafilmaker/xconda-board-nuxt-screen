<!-- 10 태블릿 · S-15 이미지 생성 — 공용 구현은 tools/ToolScreenShell.vue (tool="image") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="screen-ta-10" class="screen x-polish flex flex-col" data-title="10 태블릿 · S-15 이미지 생성" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ToolScreenShell device="ta" tool="image" />
  </section>
</template>
