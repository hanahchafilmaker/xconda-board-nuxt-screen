<!-- 12 PC · 이미지 도구 — 공용 구현은 lists/ListScreenShell.vue (screen="image-tools") -->
<script setup>
import ListScreenShell from '~/components/lists/ListScreenShell.vue'
</script>

<template>
  <section id="screen-12" class="screen x-polish" data-title="12 PC · 이미지 도구" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ShellStudioModeBar studio="image-polish" />
    <ListScreenShell device="pc" screen="image-tools" />
  </section>
</template>
