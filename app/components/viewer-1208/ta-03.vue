<!-- 03 태블릿 · 로그인 후 홈 — 공용 구현은 lists/ListScreenShell.vue (screen="home") -->
<script setup>
import ListScreenShell from '~/components/lists/ListScreenShell.vue'
</script>

<template>
  <section id="screen-ta-03" class="screen x-polish flex flex-col" data-title="03 태블릿 · 로그인 후 홈" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ListScreenShell device="ta" screen="home" />
  </section>
</template>
