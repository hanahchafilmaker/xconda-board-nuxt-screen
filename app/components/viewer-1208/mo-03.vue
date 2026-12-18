<!-- 03 모바일 · S-30 스튜디오 — 공용 구현은 lists/ListScreenShell.vue (screen="studio") -->
<script setup>
import ListScreenShell from '~/components/lists/ListScreenShell.vue'
</script>

<template>
  <section id="mo-03" class="screen x-polish" data-title="03 모바일 · S-30 스튜디오" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <ListScreenShell device="mo" screen="studio" />
  </section>
</template>
