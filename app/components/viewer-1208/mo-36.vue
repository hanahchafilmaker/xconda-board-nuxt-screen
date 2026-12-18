<!-- 36 모바일 · S-16 영상 생성 — 생성 중 (PC 35 기반) — 공용 구현은 VideoGenScreen.vue (영상 생성 공통) -->
<script setup>
import VideoGenScreen from '~/components/VideoGenScreen.vue'
</script>

<template>
  <section id="mo-36" class="screen" data-title="36 모바일 · S-16 영상 생성 — 생성 중 (PC 35 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <VideoGenScreen device="mo" state="generating" />
  </section>
</template>
