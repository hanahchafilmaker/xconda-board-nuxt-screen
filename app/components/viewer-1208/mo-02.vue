<!-- 02 모바일 · 메뉴 — 공용 구현은 menus/MenuScreenShell.vue (screen="common-menu") -->
<script setup>
import MenuScreenShell from '~/components/menus/MenuScreenShell.vue'
</script>

<template>
  <section id="mo-02" class="screen" data-title="02 모바일 · 메뉴" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <MenuScreenShell device="mo" screen="common-menu" />
  </section>
</template>
