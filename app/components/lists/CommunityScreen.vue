<!-- 커뮤니티 — 22 PC/태블릿 · mo-30 모바일
     목록·카드 공통 틀(lists/ListScreenShell.vue)이 device prop으로 이 본문을 고른다.
     기기별 본문은 원문 그대로 보존했고(이름 충돌만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { ref } from 'vue'
import { Compass, Globe } from '@lucide/vue'
import CommunityMeme from '~/components/CommunityMeme.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// ── pc-22 (pc) ──
const sidebarOpen = ref(true)

// ── ta-22 (ta) ──
</script>

<template>
  
  <XHeader device="pc" class="h-16 shrink-0 gap-2" style="white-space:nowrap">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <nav class="flex items-center gap-1 text-(length:--x-text-xs)">
      <a href="#screen-06" class="contents"><span class="rounded-md px-2 py-1.5">스튜디오 ▾</span></a>
      <a href="#screen-10" class="contents"><span class="rounded-md px-2 py-1.5">이미지 ▾</span></a>
      <a href="#screen-13" class="contents"><span class="rounded-md px-2 py-1.5">영상 ▾</span></a>
      <a href="#screen-17" class="contents"><span class="rounded-md px-2 py-1.5">오디오</span></a>
      <a href="#screen-22" class="contents"><span class="rounded-md px-2 py-1.5">커뮤니티</span></a>
    </nav>
    <nav class="flex items-center gap-2 text-(length:--x-text-sm)">
      <a href="#screen-45" class="contents"><span class="px-0.5">Workspace</span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="px-1">Hub</span></a>
      <a href="#screen-20" class="contents"><span class="px-2 text-(length:--x-text-xs)">요금</span></a>
      <a href="#screen-43" class="contents"><span class="px-2">MCP</span></a>
    <a href="#screen-46" class="contents"><span class="px-2">이용 신청</span></a>
    </nav>
    <div class="ml-auto flex items-center gap-2">
      <XButton as="a" href="#screen-04" variant="outline" class="h-9 bg-white/[0.03] px-3 text-(length:--x-text-sm)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
      <XButton as="a" href="#screen-22" variant="outline" class="h-9 bg-white/[0.03] px-3 text-(length:--x-text-sm)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
      <a href="#screen-18" class="contents"><span class="flex h-9 items-center gap-2 rounded-md border border-(--x-border) bg-white/[0.03] px-4 text-(length:--x-text-xs)">프로젝트 <span>29</span></span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="flex h-9 items-center rounded-md border border-(--x-border) bg-white/[0.03] px-3 text-(length:--x-text-xs)">새 소식</span></a>
      <a href="#screen-20" class="contents"><span class="flex h-9 items-center px-4 text-(length:--x-text-sm)"><XCreditBadge /></span></a>
      <a href="#screen-05" class="contents"><span class="flex h-9 w-9 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm)">J</span></a>
    </div>
  </XHeader>
  <div class="flex min-h-0 flex-1">
    <XSideNav v-show="sidebarOpen" />
    <main class="min-w-0 flex-1 overflow-y-auto px-10 pb-10">
      <CommunityMeme device="pc" />
    </main>
  </div>

</template>
