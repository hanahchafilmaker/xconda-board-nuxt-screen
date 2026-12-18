<!-- 34 모바일 · S-17 프로젝트 — 생성 기록 불러오기 실패 (PC 33 기반) — 공용 구현은 ProjectStateScreen.vue (프로젝트 빈 상태 공통) -->
<script setup>
import ProjectStateScreen from '~/components/ProjectStateScreen.vue'
</script>

<template>
  <section id="mo-34" class="screen" data-title="34 모바일 · S-17 프로젝트 — 생성 기록 불러오기 실패 (PC 33 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ProjectStateScreen device="mo" state="load-failed" />
  </section>
</template>
