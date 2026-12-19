<!-- 프로젝트 — 18 생성 기록/19 에셋 PC/태블릿 · mo-11 모바일(탭 전환)
     목록·카드 공통 틀(lists/ListScreenShell.vue)이 device prop으로 이 본문을 고른다.
     기기별 본문은 원문 그대로 보존했고(이름 충돌만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { ref } from 'vue'
import { Pencil, Compass, Globe, Menu, Clapperboard, Ellipsis, Folder, GraduationCap, House, Image as ImageIcon, Play } from '@lucide/vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
  tab: { type: String, default: 'history' }, // 'history'(18) | 'assets'(19), 모바일 mo-11은 생성 기록으로 시작해 탭 전환
})

// ── pc-18 (pc) ──
const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const sidebarCollapsed = ref(false)
const projectTab = ref('history')
const assetFilter = ref('all')
</script>

<template>
  <template v-if="device === 'pc'">
  <XHeader device="pc" variant="plain" class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6">
    <a href="#screen-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="studioOpen = !studioOpen">스튜디오 ▾</XButton><div v-show="studioOpen" @click="studioOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="imageOpen = !imageOpen">이미지 ▾</XButton><div v-show="imageOpen" @click="imageOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="videoOpen = !videoOpen">영상 ▾</XButton><div v-show="videoOpen" @click="videoOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-13" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">영상 생성</a><a href="#screen-16" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">립싱크</a></div></div>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap w-9 px-0 justify-center text-(length:--x-text-sm) text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
    <XButton as="a" :href="tab === 'assets' ? '#screen-19' : '#screen-18'" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <div class="flex" style="height:830px">
  <aside v-show="!sidebarCollapsed" class="flex w-[206px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-8 shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="shrink-0 px-2 x-aux">홈</p>
    <XButton as="a" href="#screen-03" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
    <XButton as="a" href="#screen-18" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
    <p class="shrink-0 px-2 x-aux">스튜디오</p>
    <XButton as="a" href="#screen-06" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="shrink-0 px-2 x-aux">인물·공간 준비</p>
    <XButton as="a" href="#screen-09" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
    <p class="shrink-0 px-2 x-aux">보드</p>
    <XButton as="a" href="#screen-41" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-42" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
    <p class="shrink-0 px-2 x-aux">이미지</p>
    <XButton as="a" href="#screen-10" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
    <p class="shrink-0 px-2 x-aux">영상</p>
    <XButton as="a" href="#screen-13" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-16" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
    <p class="shrink-0 px-2 x-aux">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-17" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
    <XButton variant="ghost" class="mt-auto h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)" @click="sidebarCollapsed = !sidebarCollapsed">« 메뉴 접기</XButton>
  </aside>
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <AssetLibrary device="pc" :initial-tab="tab" />
  </div>
  </template>
  <template v-else-if="device === 'ta'">
  <XHeader device="ta" variant="plain" class="flex h-[56px] shrink-0 items-center gap-2 border-b border-(--x-border) px-8">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <details class="relative shrink-0">
      <summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)"><Menu :size="14" /></summary>
      <div class="absolute left-0 top-[40px] z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-lg border border-(--x-border) bg-(--x-card) p-2 shadow-xl">
        <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="mb-2 h-8 w-full shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">홈</p>
        <XButton as="a" href="#screen-ta-03" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
        <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">스튜디오</p>
        <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">인물·공간 준비</p>
        <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">보드</p>
        <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
        <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">이미지</p>
        <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">영상</p>
        <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
        <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">오디오 · 커뮤니티</p>
        <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
        <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
      </div>
    </details>
    <div class="flex-1" />
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-ta-05" class="contents"><div class="flex size-8 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <nav class="flex h-[48px] shrink-0 items-center gap-2 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-45" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-ta-20" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-ta-43" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-ta-46" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <XButton as="a" href="#screen-ta-04" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</XButton>
    <XButton as="a" :href="tab === 'assets' ? '#screen-ta-19' : '#screen-ta-18'" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <AssetLibrary device="ta" :initial-tab="tab" />
  </template>
  <template v-else-if="device === 'mo'">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="h-[72px] gap-2 border-(--x-elevated) px-3.5">
<XButton as="a" href="#mo-06" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 px-0 text-(length:--x-text-xl) text-(--x-text) hover:bg-transparent">‹</XButton>
<strong class="ml-2 whitespace-nowrap text-(length:--x-text-base) font-bold tracking-[-0.2px]">프로젝트</strong>
<span class="flex-1" />
<XButton as="a" href="#mo-26" variant="ghost" aria-label="사용법" class="h-11 w-11 shrink-0 px-0 text-lg text-(--x-text) hover:bg-transparent"><GraduationCap :size="18" /></XButton>
<XChip class="px-3 py-1.5 text-(length:--x-text-sm)"><XCreditBadge variant="balance" /></XChip>
</XHeader>
<AssetLibrary device="mo" initial-tab="history" />
<nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><House :size="18" /></span>스튜디오</XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><ImageIcon :size="18" /></span>이미지</XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Clapperboard :size="18" /></span>영상</XButton>
<XButton as="a" href="#mo-18" variant="ghost" aria-current="page" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-lg leading-none"><Folder :size="18" /></span>프로젝트</XButton>
<XButton as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Ellipsis :size="18" /></span>더보기</XButton>
</nav>
</div>
  </template>
</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
