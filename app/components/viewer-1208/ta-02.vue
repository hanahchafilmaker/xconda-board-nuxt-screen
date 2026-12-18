<!-- 02 태블릿 · 가입 창(가입 후 영상 만들기로) — 공용 구현은 menus/MenuScreenShell.vue (screen="signup") -->
<script setup>
import MenuScreenShell from '~/components/menus/MenuScreenShell.vue'
</script>

<template>
  <section id="screen-ta-02" class="screen x-polish flex flex-col" data-title="02 태블릿 · 가입 창(가입 후 영상 만들기로)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <MenuScreenShell device="ta" screen="signup" />
  </section>
</template>
