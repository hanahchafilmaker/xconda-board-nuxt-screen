<!-- 01 모바일 · S-00 홈(로그인 전) — 공용 구현은 landing/LandingScreen.vue -->
<script setup>
import LandingScreen from '~/components/landing/LandingScreen.vue'
</script>

<template>
  <section id="mo-01" class="screen" data-title="01 모바일 · S-00 홈(로그인 전)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <LandingScreen device="mo" />
  </section>
</template>
