<!-- 11 PC · S-15 이미지 결과 편집 탭 — 공용 구현은 tools/ToolScreenShell.vue (tool="image-edit") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="screen-11" class="screen x-polish" data-title="11 PC · S-15 이미지 결과 편집 탭" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ToolScreenShell device="pc" tool="image-edit" />
  </section>
</template>
