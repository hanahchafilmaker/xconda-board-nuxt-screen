<!-- 16 PC · 영상 다듬기(이어서 › 립싱크·업스케일) — 공용 구현은 tools/ToolScreenShell.vue (tool="video-polish") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="screen-16" class="screen x-polish" data-title="16 PC · 영상 다듬기(이어서 › 립싱크·업스케일)" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ShellStudioModeBar studio="post" />
    <ToolScreenShell device="pc" tool="video-polish" />
  </section>
</template>
