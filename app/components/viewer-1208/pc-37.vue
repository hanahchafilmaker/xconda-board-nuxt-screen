<!-- 37 PC · S-04 결제 — 승인 실패 — 공용 구현은 PricingScreen.vue (요금·결제 공통) -->
<script setup>
import PricingScreen from '~/components/PricingScreen.vue'
</script>

<template>
  <section id="screen-37" class="screen x-polish" data-title="37 PC · S-04 결제 — 승인 실패" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
    <PricingScreen device="pc" state="pay-failed" />
  </section>
</template>
