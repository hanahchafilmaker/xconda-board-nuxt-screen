<!-- 40 태블릿 · S-16 영상 생성 — 삭제 완룄 — 공용 구현은 VideoGenScreen.vue (영상 생성 공통) -->
<script setup>
import VideoGenScreen from '~/components/VideoGenScreen.vue'
</script>

<template>
  <section id="screen-ta-40" class="screen x-polish flex flex-col" data-title="40 태블릿 · S-16 영상 생성 — 삭제 완룄" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <VideoGenScreen device="ta" state="deleted" />
  </section>
</template>
