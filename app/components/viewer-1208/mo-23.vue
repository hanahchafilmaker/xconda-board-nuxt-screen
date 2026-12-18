<!-- 23 모바일 · 로그인 후 홈 (PC 03 기반) — 공용 구현은 lists/ListScreenShell.vue (screen="home") -->
<script setup>
import ListScreenShell from '~/components/lists/ListScreenShell.vue'
</script>

<template>
  <section id="mo-23" class="screen x-polish" data-title="23 모바일 · 로그인 후 홈 (PC 03 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md)">
    <ListScreenShell device="mo" screen="home" />
  </section>
</template>
