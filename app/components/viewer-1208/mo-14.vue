<!-- 14 모바일 · 더보기 — 공용 구현은 menus/MenuScreenShell.vue (screen="profile") -->
<script setup>
import MenuScreenShell from '~/components/menus/MenuScreenShell.vue'
</script>

<template>
  <section id="mo-14" class="screen relative" data-title="14 모바일 · 더보기" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <MenuScreenShell device="mo" screen="profile" />
  </section>
</template>
