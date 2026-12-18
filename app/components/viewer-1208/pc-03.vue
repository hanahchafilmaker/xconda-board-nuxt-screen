<!-- 03 PC · 로그인 후 홈 — 공용 구현은 lists/ListScreenShell.vue (screen="home") -->
<script setup>
import ListScreenShell from '~/components/lists/ListScreenShell.vue'
</script>

<template>
  <section id="screen-03" class="screen x-polish" data-title="03 PC · 로그인 후 홈" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
    <ListScreenShell device="pc" screen="home" />
  </section>
</template>
