<!-- 30 모바일 · 커뮤니티 (PC 22 기반) — 공용 구현은 lists/ListScreenShell.vue (screen="community") -->
<script setup>
import ListScreenShell from '~/components/lists/ListScreenShell.vue'
</script>

<template>
  <section id="mo-30" class="screen" data-title="30 모바일 · 커뮤니티 (PC 22 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ListScreenShell device="mo" screen="community" />
  </section>
</template>
