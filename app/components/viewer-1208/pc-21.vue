<!-- 21 PC · S-04 결제 확인 창 — 공용 구현은 PricingScreen.vue (요금·결제 공통) -->
<script setup>
import PricingScreen from '~/components/PricingScreen.vue'
</script>

<template>
  <section id="screen-21" class="screen x-polish flex flex-col" data-title="21 PC · S-04 결제 확인 창" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
    <PricingScreen device="pc" state="checkout" />
  </section>
</template>
