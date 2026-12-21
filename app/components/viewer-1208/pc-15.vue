<!-- 15 PC · S-16 조직 결제 보류 — 공용 구현은 VideoGenScreen.vue (영상 생성 공통) -->
<script setup>
import VideoGenScreen from '~/components/VideoGenScreen.vue'
import { ORG_BILLING_NOTICE } from '~/data/pricing'
</script>

<template>
  <section id="screen-15" class="screen x-polish" data-title="15 PC · S-16 조직 결제 보류" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <p class="service-org-billing-notice">{{ ORG_BILLING_NOTICE }}</p>
    <VideoGenScreen device="pc" state="org-hold" />
  </section>
</template>
