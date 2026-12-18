<!-- 01 태블릿 · S-00 랜딩(로그인 전) — 공용 구현은 landing/LandingScreen.vue -->
<script setup>
import LandingScreen from '~/components/landing/LandingScreen.vue'
</script>

<template>
  <section id="screen-ta-01" class="screen x-polish flex flex-col" data-title="01 태블릿 · S-00 랜딩(로그인 전)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <LandingScreen device="ta" />
  </section>
</template>
