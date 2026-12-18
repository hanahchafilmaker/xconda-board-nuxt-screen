<!-- 05 PC · 프로필 메뉴 — 공용 구현은 menus/MenuScreenShell.vue (screen="profile") -->
<script setup>
import MenuScreenShell from '~/components/menus/MenuScreenShell.vue'
</script>

<template>
  <section id="screen-05" class="screen x-polish" data-title="05 PC · 프로필 메뉴" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
    <MenuScreenShell device="pc" screen="profile" />
  </section>
</template>
