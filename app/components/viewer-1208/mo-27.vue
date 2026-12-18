<!-- 27 모바일 · 이미지 도구 (PC 12 기반) — 공용 구현은 lists/ListScreenShell.vue (screen="image-tools") -->
<script setup>
import ListScreenShell from '~/components/lists/ListScreenShell.vue'
</script>

<template>
  <section id="mo-27" class="screen" data-title="27 모바일 · 이미지 도구 (PC 12 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ListScreenShell device="mo" screen="image-tools" />
  </section>
</template>
