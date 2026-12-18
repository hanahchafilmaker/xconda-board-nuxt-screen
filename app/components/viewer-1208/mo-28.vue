<!-- 28 모바일 · S-16 조직 결제 보류 (PC 15 기반) — 공용 구현은 VideoGenScreen.vue (영상 생성 공통) -->
<script setup>
import VideoGenScreen from '~/components/VideoGenScreen.vue'
</script>

<template>
  <section id="mo-28" class="screen" data-title="28 모바일 · S-16 조직 결제 보류 (PC 15 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md)">
    <VideoGenScreen device="mo" state="org-hold" />
  </section>
</template>
