<!-- 42 모바일 · Blocking Board — 운영 구조 모바일 적응(list/start/workbench + 내보내기 서랍, 세로 쌓기, 무대 최소 360px), 계산 로직 없음 -->
<script setup>
import BlockingBoardWorkbench from '~/components/blocking/BlockingBoardWorkbench.vue'
</script>

<template>
  <section id="mo-42" class="screen" data-title="42 모바일 · Blocking Board" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
    <div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-panel)">
      <BlockingBoardWorkbench device="mo" />
    </div>
  </section>
</template>
