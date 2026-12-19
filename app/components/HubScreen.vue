<!-- 허브(외부 링크) — 23 PC·태블릿 · 31 모바일 공용 구현 (정책 제49조 — 인앱 허브 없음).
     viewer-1208 래퍼(pc-23/ta-23/mo-31)에 <section> 껍데기(id·class·data-title·style)를 남기고,
     기기별 본문 마크업은 원문 그대로 아래 device 분기에 보존했다.
     본문 패널은 HubExternalPanel 공용. -->
<script setup>
import { ref } from 'vue'
import { ArrowUpRight, Clapperboard, Compass, Ellipsis, Folder, Globe, House, Image as ImageIcon, Library, Menu } from '@lucide/vue'
import HubExternalPanel from '~/components/HubExternalPanel.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

const sidebarOpen = ref(true) // pc 사이드바 접기 전용
const navOpen = ref(true) // ta 가로 메뉴 접기 전용
</script>

<template>
  <template v-if="device === 'pc'">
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
      <XButton as="a" href="#screen-23" variant="outline" class="h-9 bg-white/[0.03] px-3 text-(length:--x-text-sm)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
      <a href="#screen-18" class="contents"><span class="flex h-9 items-center gap-2 rounded-md border border-(--x-border) bg-white/[0.03] px-4 text-(length:--x-text-xs)">프로젝트 <span>29</span></span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="flex h-9 items-center rounded-md border border-(--x-border) bg-white/[0.03] px-3 text-(length:--x-text-xs)">새 소식</span></a>
      <a href="#screen-20" class="contents"><span class="flex h-9 items-center px-4 text-(length:--x-text-sm)"><XCreditBadge /></span></a>
      <a href="#screen-05" class="contents"><span class="flex h-9 w-9 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm)">J</span></a>
    </div>
  </XHeader>
  <div class="flex min-h-0 flex-1">
    <aside class="flex w-[206px] shrink-0 flex-col overflow-hidden border-r border-(--x-border) px-2.5 py-3 text-(length:--x-text-sm)" v-show="sidebarOpen">
      <div class="px-2 py-1 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</div>
      <div class="px-2 pb-0.5 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">홈</div>
      <a href="#screen-03" class="contents"><div class="rounded-md px-2.5 py-1.5">홈</div></a>
      <a href="#screen-18" class="contents"><div class="flex items-center justify-between rounded-md px-2.5 py-1.5"><span>프로젝트</span><span class="text-(length:--x-text-xs)">29</span></div></a>
      <div class="px-2 pb-0.5 pt-3 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</div>
      <a href="#screen-06" class="contents"><div class="rounded-md px-2.5 py-1.5">어떻게 시작할까요?</div></a>
      <div class="px-2 pb-0.5 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</div>
      <a href="#screen-09" class="contents"><div class="rounded-md px-2.5 py-1.5">Turn</div></a>
      <div class="px-2 pb-0.5 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">보드</div>
      <a href="#screen-41" class="contents"><div class="rounded-md px-2.5 py-1.5">Flex Board</div></a>
      <a href="#screen-42" class="contents"><div class="rounded-md px-2.5 py-1.5">Blocking Board</div></a>
      <div class="px-2 pb-0.5 pt-3 text-(length:--x-text-xs) text-(--x-text-3)">이미지</div>
      <a href="#screen-10" class="contents"><div class="rounded-md px-2.5 py-1.5">이미지 생성</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">이미지 업스케일</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">배경 지우기</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">옷 바꾸기</div></a>
      <div class="px-2 pb-0.5 pt-3 text-(length:--x-text-xs) text-(--x-text-3)">영상</div>
      <a href="#screen-13" class="contents"><div class="rounded-md px-2.5 py-1.5">영상 생성</div></a>
      <a href="#screen-16" class="contents"><div class="rounded-md px-2.5 py-1.5">립싱크</div></a>
      <div class="px-2 pb-0.5 pt-3 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</div>
      <a href="#screen-17" class="contents"><div class="rounded-md px-2.5 py-1.5">오디오</div></a>
      <a href="#screen-22" class="contents"><div class="rounded-md px-2.5 py-1.5">커뮤니티</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">전체 도구 보기</div></a>
      <div class="cursor-pointer rounded-md px-2.5 py-1.5 text-(length:--x-text-xs)" @click="sidebarOpen = false">« 메뉴 접기</div>
    </aside>
    <main class="min-w-0 flex-1 overflow-y-auto px-14 pb-10 pt-8">
<HubExternalPanel />
</main>
  </div>
  </template>
  <template v-else-if="device === 'ta'">
  <XHeader device="ta" class="shrink-0 gap-2 px-8" style="white-space:nowrap">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <span class="flex-1" />
    <XButton as="a" href="#screen-ta-02" variant="outline" class="h-10 shrink-0 bg-white/[0.03] text-(length:--x-text-sm)">로그인</XButton>
    <details class="relative shrink-0">
      <summary class="flex h-9 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-base)"><Menu :size="16" /></summary>
      <div class="absolute right-0 top-11 z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-lg border border-(--x-border) bg-(--x-card) p-3 text-(length:--x-text-sm) shadow-xl">
        <p class="px-2 py-1 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오 ▾</p>
        <a href="#screen-ta-06" class="contents"><p class="rounded-md px-2 py-1.5">작품 만들기</p></a>
        <a href="#screen-ta-41" class="contents"><p class="rounded-md px-2 py-1.5">Flex Board</p></a>
        <a href="#screen-ta-42" class="contents"><p class="rounded-md px-2 py-1.5">Blocking Board</p></a>
        <a href="#screen-ta-09" class="contents"><p class="rounded-md px-2 py-1.5">Turn</p></a>
        <p class="rounded-md px-2 py-1.5">이미지 ▾</p>
        <p class="rounded-md px-2 py-1.5">영상 ▾</p>
        <a href="#screen-ta-17" class="contents"><p class="rounded-md px-2 py-1.5">오디오</p></a>
        <a href="#screen-ta-22" class="contents"><p class="rounded-md px-2 py-1.5">커뮤니티</p></a>
        <div class="mt-2 grid grid-cols-2 gap-2">
          <a href="#screen-ta-45" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">Workspace</span></a>
          <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">Hub</span></a>
          <a href="#screen-ta-20" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">요금</span></a>
          <a href="#screen-ta-43" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">MCP</span></a>
    <a href="#screen-ta-46" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">이용 신청</span></a>
        </div>
        <div class="mt-2 flex flex-wrap gap-2 text-(length:--x-text-xs)">
          <a href="#screen-ta-18" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">프로젝트 <span>29</span></span></a>
          <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">새 소식</span></a>
          <a href="#screen-ta-20" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5"><XCreditBadge /></span></a>
          <a href="#screen-ta-05" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">J</span></a>
          <a href="#screen-ta-04" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5"><Compass :size="15" aria-hidden="true" class="shrink-0 mr-1" />페이지 네비게이션</span></a>
          <a href="#screen-ta-23" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5"><Globe :size="15" aria-hidden="true" class="shrink-0 mr-1" />KO</span></a>
        </div>
        <div class="mt-2 flex justify-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><a href="https://www.xconda.ai/legal/terms" class="contents" target="_blank" rel="noopener"><span>이용약관</span></a><a href="https://www.xconda.ai/legal/privacy" class="contents" target="_blank" rel="noopener"><span>개인정보 처리방침</span></a></div>
      </div>
    </details>
  </XHeader>
  <nav class="flex h-[48px] shrink-0 items-center gap-2 overflow-x-auto border-b border-(--x-border) px-8 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <span v-show="navOpen" class="contents">
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</p>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">홈</p>
    <XButton as="a" href="#screen-ta-03" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">홈</XButton>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-between whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
    <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
    <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">옷 바꾸기</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">립싱크</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기</XButton>
    </span>
    <XButton @click="navOpen = !navOpen" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-3)">« 메뉴 접기</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <main class="min-h-0 min-w-0 flex-1 overflow-y-auto px-8 py-6">
<HubExternalPanel />
</main>
  </template>
  <template v-else-if="device === 'mo'">
<div class="rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="gap-2 px-3.5 py-3">
<XButton as="a" href="#mo-03" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 px-0 text-(length:--x-text-xl) text-(--x-text) hover:bg-transparent">‹</XButton>
<Library :size="18" aria-hidden="true" class="shrink-0 text-(--x-brand)" /><strong class="whitespace-nowrap text-(length:--x-text-sm)">허브</strong>
<span class="flex-1" />
<XButton as="a" href="#mo-04" variant="outline" aria-label="메뉴" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><Menu :size="15" /></XButton>
<a href="#mo-20" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-(length:--x-text-sm)"><strong><XCreditBadge /></strong> <span class="text-(--x-text-2)">크레딧</span></span></a>
</XHeader>
<main class="px-4 pb-24 pt-5">
<HubExternalPanel />
</main>
<nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><House :size="18" /></span>스튜디오</XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><ImageIcon :size="18" /></span>이미지</XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Clapperboard :size="18" /></span>영상</XButton>
<XButton as="a" href="#mo-18" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Folder :size="18" /></span>프로젝트</XButton>
<XButton as="a" href="#mo-05" variant="ghost" aria-current="page" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-lg leading-none"><Ellipsis :size="18" /></span>더보기</XButton>
</nav>
</div>
  </template>
</template>
