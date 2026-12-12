<!-- ta-23 · 허브 외부 링크 화면 (정책 제49조 — 인앱 허브 없음). -->
<script setup>
import { ref } from 'vue'
import { ArrowUpRight, Menu, Compass, Globe } from '@lucide/vue'
const navOpen = ref(true)
import HubExternalPanel from '~/components/HubExternalPanel.vue'
</script>

<template>
<section id="screen-ta-23" class="screen x-polish flex flex-col" data-title="23 태블릿 · 허브(외부 링크)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <header class="flex h-14 shrink-0 items-center gap-2 border-b border-(--x-border) bg-(--x-panel) px-[32px]" style="white-space:nowrap">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 border border-(--x-brand)/60 bg-transparent text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-ta-23" variant="ghost" class="h-[41px] shrink-0 text-[12px]">AI에게 물어보기</Button>
    <span class="flex-1" />
    <Button as="a" href="#screen-ta-02" variant="outline" class="h-[41px] shrink-0 border-(--x-border) bg-white/[0.03] text-[12px]">로그인</Button>
    <details class="relative shrink-0">
      <summary class="flex h-9 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[16px]"><Menu :size="16" /></summary>
      <div class="absolute right-0 top-11 z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-lg border border-(--x-border) bg-(--x-card) p-3 text-[13px] shadow-xl">
        <p class="px-2 py-1 text-[11px] text-(--x-text-3)">스튜디오 ▾</p>
        <a href="#screen-ta-06" class="contents"><p class="rounded-md px-2 py-1.5">작품 만들기</p></a>
        <a href="#screen-ta-41" class="contents"><p class="rounded-md px-2 py-1.5">Flex Board</p></a>
        <a href="#screen-ta-42" class="contents"><p class="rounded-md px-2 py-1.5">Blocking Board</p></a>
        <a href="#screen-ta-09" class="contents"><p class="rounded-md px-2 py-1.5">Turn</p></a>
        <p class="rounded-md px-2 py-1.5">이미지 ▾</p>
        <p class="rounded-md px-2 py-1.5">영상 ▾</p>
        <a href="#screen-ta-17" class="contents"><p class="rounded-md px-2 py-1.5">오디오</p></a>
        <a href="#screen-ta-22" class="contents"><p class="rounded-md px-2 py-1.5">커뮤니티</p></a>
        <div class="mt-2 grid grid-cols-2 gap-1.5">
          <a href="#screen-ta-45" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">Workspace</span></a>
          <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">Hub</span></a>
          <a href="#screen-ta-20" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">요금</span></a>
          <a href="#screen-ta-43" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">MCP</span></a>
    <a href="#screen-ta-46" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">이용 신청</span></a>
        </div>
        <div class="mt-2 flex flex-wrap gap-1.5 text-[12px]">
          <a href="#screen-ta-18" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">프로젝트 <span>29</span></span></a>
          <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">새 소식</span></a>
          <a href="#screen-ta-20" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">개인 ✦ 52,587</span></a>
          <a href="#screen-ta-05" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">J</span></a>
          <a href="#screen-ta-04" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5"><Compass :size="15" aria-hidden="true" class="shrink-0 mr-1" />페이지 네비게이션</span></a>
          <a href="#screen-ta-23" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5"><Globe :size="15" aria-hidden="true" class="shrink-0 mr-1" />KO</span></a>
        </div>
        <div class="mt-2 flex justify-center gap-2 text-[12px] text-(--x-text-3)"><a href="https://www.xconda.ai/legal/terms" class="contents" target="_blank" rel="noopener"><span>이용약관</span></a><a href="https://www.xconda.ai/legal/privacy" class="contents" target="_blank" rel="noopener"><span>개인정보 처리방침</span></a></div>
      </div>
    </details>
  </header>
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-[32px] py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <span v-show="navOpen" class="contents">
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">메뉴 찾기</p>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">홈</p>
    <Button as="a" href="#screen-ta-03" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">홈</Button>
    <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] justify-between whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">스튜디오</p>
    <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">어떻게 시작할까요?</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">인물·공간 준비</p>
    <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">Turn</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">연출 — 둘 중 하나</p>
    <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Flex Board</Button>
    <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">Blocking Board</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">이미지</p>
    <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 생성</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 업스케일</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 지우기</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[11px] text-(--x-text)">옷 바꾸기</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">영상</p>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[11px] text-(--x-text)">영상 생성</Button>
    <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">오디오 · 커뮤니티</p>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[11px] text-(--x-text)">전체 도구 보기</Button>
    </span>
    <Button @click="navOpen = !navOpen" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[10px] text-(--x-text-3)">« 메뉴 접기</Button>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <main class="min-h-0 min-w-0 flex-1 overflow-y-auto px-[32px] py-6">
<HubExternalPanel />
</main>
</section>
</template>
