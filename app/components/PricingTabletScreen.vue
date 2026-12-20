<!-- 요금·결제 태블릿 겉틀(헤더·메뉴)만 둔다. 본문은 PricingPage 하나를 PC·태블릿·모바일이 같이 쓴다. -->
<script setup>
import { Compass, Globe, Menu } from '@lucide/vue'
import PricingPage from '~/components/PricingPage.vue'

defineProps({
  state: { type: String, required: true }, // 'pricing' | 'checkout' | 'pay-failed'
})
</script>

<template>
  <XHeader device="ta" variant="plain" class="flex h-[56px] shrink-0 items-center gap-1.5 border-b border-(--x-border) px-8">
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
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
    <XButton as="a" href="#screen-ta-20" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="min-h-0 flex-1 overflow-y-auto px-8 py-4">
    <PricingPage device="ta" :state="state" />
  </div>
</template>
