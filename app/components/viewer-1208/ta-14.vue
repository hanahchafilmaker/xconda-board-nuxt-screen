<!-- 14 태블릿 · S-16 영상 생성(5초 선택 후) — 공용 구현은 VideoGenScreen.vue (영상 생성 공통) -->
<script setup>
import VideoGenScreen from '~/components/VideoGenScreen.vue'
</script>

<template>
  <section id="screen-ta-14" class="screen x-polish flex flex-col" data-title="14 태블릿 · S-16 영상 생성(5초 선택 후)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <VideoGenScreen device="ta" state="ready" />
  </section>
</template>
