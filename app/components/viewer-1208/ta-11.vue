<!-- 11 태블릿 · S-15 이미지 결과 편집 탭 — 공용 구현은 tools/ToolScreenShell.vue (tool="image-edit") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="screen-ta-11" class="screen x-polish flex flex-col" data-title="11 태블릿 · S-15 이미지 결과 편집 탭" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ToolScreenShell device="ta" tool="image-edit" />
  </section>
</template>
