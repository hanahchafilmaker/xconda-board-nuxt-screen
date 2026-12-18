<!-- 07 태블릿 · S-36 캐릭터 시트(차기) — 공용 구현은 tools/ToolScreenShell.vue (tool="character") -->
<script setup>
import ToolScreenShell from '~/components/tools/ToolScreenShell.vue'
</script>

<template>
  <section id="screen-ta-07" class="screen x-polish flex flex-col" data-title="07 태블릿 · S-36 캐릭터 시트(차기)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
    <ToolScreenShell device="ta" tool="character" />
  </section>
</template>
