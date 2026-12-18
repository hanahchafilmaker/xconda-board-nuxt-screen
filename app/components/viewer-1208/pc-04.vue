<!-- 04 PC · 공통 메뉴(스튜디오 ▾ 열림) — 공용 구현은 menus/MenuScreenShell.vue (screen="common-menu") -->
<script setup>
import MenuScreenShell from '~/components/menus/MenuScreenShell.vue'
</script>

<template>
  <section id="screen-04" class="screen x-polish" data-title="04 PC · 공통 메뉴(스튜디오 ▾ 열림)" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
    <MenuScreenShell device="pc" screen="common-menu" />
  </section>
</template>
