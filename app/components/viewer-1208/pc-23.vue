<!-- pc-23 · 허브 외부 링크 화면 (정책 제49조 — 인앱 허브 없음). -->
<script setup>
import { ref } from 'vue'
import { ArrowUpRight, Compass, Globe } from '@lucide/vue'

const sidebarOpen = ref(true)
import HubExternalPanel from '~/components/HubExternalPanel.vue'
</script>

<template>
<section id="screen-23" class="screen x-polish flex flex-col" data-title="23 PC · 허브(외부 링크)" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <header class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6" style="white-space:nowrap">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover"></a>
    <nav class="flex items-center gap-1 text-[12px]">
      <a href="#screen-06" class="contents"><span class="rounded-md px-2 py-1.5">스튜디오 ▾</span></a>
      <a href="#screen-10" class="contents"><span class="rounded-md px-2 py-1.5">이미지 ▾</span></a>
      <a href="#screen-13" class="contents"><span class="rounded-md px-2 py-1.5">영상 ▾</span></a>
      <a href="#screen-17" class="contents"><span class="rounded-md px-2 py-1.5">오디오</span></a>
      <a href="#screen-22" class="contents"><span class="rounded-md px-2 py-1.5">커뮤니티</span></a>
    </nav>
    <Button as="a" href="#screen-23" variant="ghost" class="h-9 px-[12px] text-[12px]">AI에게 물어보기</Button>
    <Button as="a" href="#screen-13" class="h-9 border border-(--x-brand)/60 bg-transparent px-[12px] text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <nav class="flex items-center gap-2 text-[13px]">
      <a href="#screen-45" class="contents"><span class="px-[2.5px]">Workspace</span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="px-[4px]">Hub</span></a>
      <a href="#screen-20" class="contents"><span class="px-[8px] text-[12px]">요금</span></a>
      <a href="#screen-43" class="contents"><span class="px-[7.5px]">MCP</span></a>
    <a href="#screen-46" class="contents"><span class="px-[7.5px]">이용 신청</span></a>
    </nav>
    <div class="ml-auto flex items-center gap-2">
      <Button as="a" href="#screen-04" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] px-[12px] text-[12px]" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
      <Button as="a" href="#screen-23" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] px-[12px] text-[12px]"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
      <a href="#screen-18" class="contents"><span class="flex h-9 items-center gap-2 rounded-md border border-(--x-border) bg-white/[0.03] px-[16px] text-[12px]">프로젝트 <span>29</span></span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="flex h-9 items-center rounded-md border border-(--x-border) bg-white/[0.03] px-[12px] text-[12px]">새 소식</span></a>
      <a href="#screen-20" class="contents"><span class="flex h-9 items-center px-[16px] text-[13px]">개인 ✦ 52,587</span></a>
      <a href="#screen-05" class="contents"><span class="flex h-9 w-9 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[13px]">J</span></a>
    </div>
  </header>
  <div class="flex min-h-0 flex-1">
    <aside class="flex w-[206px] shrink-0 flex-col overflow-hidden border-r border-(--x-border) px-2.5 py-3 text-[13px]" v-show="sidebarOpen">
      <div class="px-2 py-1 text-[11px] text-(--x-text-3)">메뉴 찾기</div>
      <div class="px-2 pb-0.5 pt-2 text-[11px] text-(--x-text-3)">홈</div>
      <a href="#screen-03" class="contents"><div class="rounded-md px-2.5 py-1.5">홈</div></a>
      <a href="#screen-18" class="contents"><div class="flex items-center justify-between rounded-md px-2.5 py-1.5"><span>프로젝트</span><span class="text-[12px]">29</span></div></a>
      <div class="px-2 pb-0.5 pt-3 text-[11px] text-(--x-text-3)">스튜디오</div>
      <a href="#screen-06" class="contents"><div class="rounded-md px-2.5 py-1.5">어떻게 시작할까요?</div></a>
      <div class="px-2 pb-0.5 pt-2 text-[11px] text-(--x-text-3)">인물·공간 준비</div>
      <a href="#screen-09" class="contents"><div class="rounded-md px-2.5 py-1.5">Turn</div></a>
      <div class="px-2 pb-0.5 pt-2 text-[11px] text-(--x-text-3)">연출 — 둘 중 하나</div>
      <a href="#screen-41" class="contents"><div class="rounded-md px-2.5 py-1.5">Flex Board</div></a>
      <a href="#screen-42" class="contents"><div class="rounded-md px-2.5 py-1.5">Blocking Board</div></a>
      <div class="px-2 pb-0.5 pt-3 text-[11px] text-(--x-text-3)">이미지</div>
      <a href="#screen-10" class="contents"><div class="rounded-md px-2.5 py-1.5">이미지 생성</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">이미지 업스케일</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">배경 지우기</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">옷 바꾸기</div></a>
      <div class="px-2 pb-0.5 pt-3 text-[11px] text-(--x-text-3)">영상</div>
      <a href="#screen-13" class="contents"><div class="rounded-md px-2.5 py-1.5">영상 생성</div></a>
      <a href="#screen-16" class="contents"><div class="rounded-md px-2.5 py-1.5">립싱크</div></a>
      <div class="px-2 pb-0.5 pt-3 text-[11px] text-(--x-text-3)">오디오 · 커뮤니티</div>
      <a href="#screen-17" class="contents"><div class="rounded-md px-2.5 py-1.5">오디오</div></a>
      <a href="#screen-22" class="contents"><div class="rounded-md px-2.5 py-1.5">커뮤니티</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">전체 도구 보기</div></a>
      <div class="cursor-pointer rounded-md px-2.5 py-1.5 text-[12px]" @click="sidebarOpen = false">« 메뉴 접기</div>
    </aside>
    <main class="min-w-0 flex-1 overflow-y-auto px-[56px] pb-10 pt-7">
<HubExternalPanel />
</main>
  </div>
</section>
</template>
