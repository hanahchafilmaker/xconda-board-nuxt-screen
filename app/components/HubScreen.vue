<!-- 허브(외부 링크) — 23 PC·태블릿 · 31 모바일 공용 구현 (정책 제49조 — 인앱 허브 없음).
     viewer-1208 래퍼(pc-23/ta-23/mo-31)에 <section> 껍데기(id·class·data-title·style)를 남기고,
     기기별 본문 마크업은 원문 그대로 아래 device 분기에 보존했다.
     본문 패널은 HubExternalPanel 공용. -->
<script setup>
import HubExternalPanel from '~/components/HubExternalPanel.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

</script>

<template>
  
  <div class="flex min-h-0 flex-1">
    <main class="min-w-0 flex-1 overflow-y-auto px-14 pb-10 pt-8">
<HubExternalPanel />
</main>
  </div>

</template>
