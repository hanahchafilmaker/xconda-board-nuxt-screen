<!-- 02 PC · 가입 창(가입 후 영상 만들기로) — 공용 구현은 menus/MenuScreenShell.vue (screen="signup") -->
<script setup>
import MenuScreenShell from '~/components/menus/MenuScreenShell.vue'
</script>

<template>
  <section id="screen-02" class="screen x-polish" data-title="02 PC · 가입 창(가입 후 영상 만들기로)" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <MenuScreenShell device="pc" screen="signup" />
  </section>
</template>
