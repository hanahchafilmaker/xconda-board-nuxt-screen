<!-- 35 태블릿 · S-16 영상 생성 — 생성 중 — 공용 구현은 VideoGenScreen.vue (영상 생성 공통) -->
<script setup>
import VideoGenScreen from '~/components/VideoGenScreen.vue'
</script>

<template>
  <section id="screen-ta-35" class="screen x-polish flex flex-col" data-title="35 태블릿 · S-16 영상 생성 — 생성 중" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <VideoGenScreen device="ta" state="generating" />
  </section>
</template>
