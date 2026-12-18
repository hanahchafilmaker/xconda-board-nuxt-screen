<!-- 04 태블릿 · 공통 메뉴(스튜디오 ▾ 열림) — 공용 구현은 menus/MenuScreenShell.vue (screen="common-menu") -->
<script setup>
import MenuScreenShell from '~/components/menus/MenuScreenShell.vue'
</script>

<template>
  <section id="screen-ta-04" class="screen x-polish flex flex-col" data-title="04 태블릿 · 공통 메뉴(스튜디오 ▾ 열림)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <MenuScreenShell device="ta" screen="common-menu" />
  </section>
</template>
