<!-- 20 PC · S-04 요금제 — 공용 구현은 PricingScreen.vue (요금·결제 공통) -->
<script setup>
import PricingScreen from '~/components/PricingScreen.vue'
</script>

<template>
  <section id="screen-20" class="screen x-polish" data-title="20 PC · S-04 요금제" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <PricingScreen device="pc" state="pricing" />
  </section>
</template>
