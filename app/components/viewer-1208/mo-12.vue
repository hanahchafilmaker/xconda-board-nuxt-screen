<!-- 12 모바일 · S-04 요금제 — 공용 구현은 PricingScreen.vue (요금·결제 공통) -->
<script setup>
import PricingScreen from '~/components/PricingScreen.vue'
</script>

<template>
  <section id="mo-12" class="screen x-polish" data-title="12 모바일 · S-04 요금제" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <PricingScreen device="mo" state="pricing" />
  </section>
</template>
