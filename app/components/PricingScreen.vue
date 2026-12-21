<!-- 요금·결제 화면 — 20·21·37 (모바일 mo-12·29·38). 본문은 PricingPage 하나(Cha 2026-12-20 통합),
     이 파일은 겉틀(헤더·사이드바)만 둔다. 모든 기기가 이 PC 화면을 반응형으로 쓴다. -->
<script setup>
import { ref } from 'vue'
import PricingPage from '~/components/PricingPage.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
  state: { type: String, required: true }, // 'pricing' | 'checkout' | 'pay-failed'
})

const sidebarCollapsed = ref(false)
</script>

<template>
  <div class="flex" style="height:830px">
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="min-w-0 flex-1 overflow-y-auto">
    <PricingPage device="pc" :state="state" />
  </div>
  </div>
</template>
