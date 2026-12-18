<!-- 29 모바일 · S-04 결제 확인 창 (PC 21 기반) — 공용 구현은 PricingScreen.vue (요금·결제 공통) -->
<script setup>
import PricingScreen from '~/components/PricingScreen.vue'
</script>

<template>
  <section id="mo-29" class="screen" data-title="29 모바일 · S-04 결제 확인 창 (PC 21 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md)">
    <PricingScreen device="mo" state="checkout" />
  </section>
</template>
