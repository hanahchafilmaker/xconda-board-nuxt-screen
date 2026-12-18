<!-- 33 모바일 · S-17 프로젝트 — 에셋 검색 결과 없음 (PC 32 기반) — 공용 구현은 ProjectStateScreen.vue (프로젝트 빈 상태 공통) -->
<script setup>
import ProjectStateScreen from '~/components/ProjectStateScreen.vue'
</script>

<template>
  <section id="mo-33" class="screen" data-title="33 모바일 · S-17 프로젝트 — 에셋 검색 결과 없음 (PC 32 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ProjectStateScreen device="mo" state="asset-empty" />
  </section>
</template>
