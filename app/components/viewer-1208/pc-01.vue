<!-- 01 PC · S-00 랜딩(로그인 전) — 공용 구현은 landing/LandingScreen.vue -->
<script setup>
import LandingScreen from '~/components/landing/LandingScreen.vue'
</script>

<template>
  <section id="screen-01" class="screen x-polish flex flex-col" data-title="01 PC · S-00 랜딩(로그인 전)" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <LandingScreen device="pc" />
  </section>
</template>
