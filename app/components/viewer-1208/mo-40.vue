<!-- 40 모바일 · S-16 영상 생성 — 삭제 완료 (PC 40 기반) — 공용 구현은 VideoGenScreen.vue (영상 생성 공통) -->
<script setup>
import VideoGenScreen from '~/components/VideoGenScreen.vue'
</script>

<template>
  <section id="mo-40" class="screen" data-title="40 모바일 · S-16 영상 생성 — 삭제 완료 (PC 40 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <VideoGenScreen device="mo" state="deleted" />
  </section>
</template>
