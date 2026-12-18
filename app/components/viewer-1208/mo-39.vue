<!-- 39 모바일 · S-16 영상 생성 — 삭제 확인 (PC 38 기반) — 공용 구현은 VideoGenScreen.vue (영상 생성 공통) -->
<script setup>
import VideoGenScreen from '~/components/VideoGenScreen.vue'
</script>

<template>
  <section id="mo-39" class="screen" data-title="39 모바일 · S-16 영상 생성 — 삭제 확인 (PC 38 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <VideoGenScreen device="mo" state="delete-confirm" />
  </section>
</template>
