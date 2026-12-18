<!-- 40 PC · S-16 영상 생성 — 삭제 완료 — 공용 구현은 VideoGenScreen.vue (영상 생성 공통) -->
<script setup>
import VideoGenScreen from '~/components/VideoGenScreen.vue'
</script>

<template>
  <section id="screen-40" class="screen x-polish" data-title="40 PC · S-16 영상 생성 — 삭제 완료" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <VideoGenScreen device="pc" state="deleted" />
  </section>
</template>
