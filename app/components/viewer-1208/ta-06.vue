<!-- 06 태블릿 · S-30 스튜디오 — 공용 구현은 lists/ListScreenShell.vue (screen="studio") -->
<script setup>
import ListScreenShell from '~/components/lists/ListScreenShell.vue'
</script>

<template>
  <section id="screen-ta-06" class="screen x-polish flex flex-col" data-title="06 태블릿 · S-30 스튜디오" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ListScreenShell device="ta" screen="studio" />
  </section>
</template>
