<!-- 22 모바일 · 가입 창(가입 후 영상 만들기로) (PC 02 기반) — 공용 구현은 menus/MenuScreenShell.vue (screen="signup") -->
<script setup>
import MenuScreenShell from '~/components/menus/MenuScreenShell.vue'
</script>

<template>
  <section id="mo-22" class="screen" data-title="22 모바일 · 가입 창(가입 후 영상 만들기로) (PC 02 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <MenuScreenShell device="mo" screen="signup" />
  </section>
</template>
