<!-- 20 태블릿 · S-04 요금제 — 공용 구현은 PricingScreen.vue (요금·결제 공통) -->
<script setup>
import PricingScreen from '~/components/PricingScreen.vue'
</script>

<template>
  <section id="screen-ta-20" class="screen x-polish flex flex-col" data-title="20 태블릿 · S-04 요금제" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <PricingScreen device="ta" state="pricing" />
  </section>
</template>
