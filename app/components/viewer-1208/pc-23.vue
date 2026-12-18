<!-- 23 PC · 허브(외부 링크) — 공용 구현은 HubScreen.vue (device="pc") -->
<script setup>
import HubScreen from '~/components/HubScreen.vue'
</script>

<template>
  <section id="screen-23" class="screen x-polish flex flex-col" data-title="23 PC · 허브(외부 링크)" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <HubScreen device="pc" />
  </section>
</template>
