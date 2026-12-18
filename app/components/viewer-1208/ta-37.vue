<!-- 37 태블릿 · S-04 결제 — 승인 실패 — 공용 구현은 PricingScreen.vue (요금·결제 공통) -->
<script setup>
import PricingScreen from '~/components/PricingScreen.vue'
</script>

<template>
  <section id="screen-ta-37" class="screen x-polish flex flex-col" data-title="37 태블릿 · S-04 결제 — 승인 실패" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <PricingScreen device="ta" state="pay-failed" />
  </section>
</template>
