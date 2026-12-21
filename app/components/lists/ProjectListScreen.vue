<!-- 프로젝트 — 18 생성 기록/19 에셋 PC/태블릿 · mo-11 모바일(탭 전환)
     목록·카드 공통 틀(lists/ListScreenShell.vue)이 device prop으로 이 본문을 고른다.
     기기별 본문은 원문 그대로 보존했고(이름 충돌만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { ref } from 'vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
  tab: { type: String, default: 'history' }, // 'history'(18) | 'assets'(19), 모바일 mo-11은 생성 기록으로 시작해 탭 전환
})

const sidebarCollapsed = ref(false)
</script>

<template>
  
  <div class="flex" style="height:830px">
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <AssetLibrary device="pc" :initial-tab="tab" />
  </div>

</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
