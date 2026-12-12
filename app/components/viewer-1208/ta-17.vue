<!-- 17 태블릿 · 오디오 — Figma 1208_대표공지_VIVE_AI 1:9450 · tablet (768×1024) adaptation of pc-17 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { Menu, Compass, Globe } from '@lucide/vue'
</script>

<template>
<section id="screen-ta-17" class="screen x-polish flex flex-col" data-title="17 태블릿 · 오디오" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-[56px] shrink-0 items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <details class="relative shrink-0">
      <summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[14px] text-(--x-text)"><Menu :size="14" /></summary>
      <div class="absolute left-0 top-[40px] z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-md border border-(--x-border) bg-(--x-card) p-2 shadow-xl">
        <Input placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="mb-2 h-8 w-full shrink-0 border-(--x-border) bg-white/[0.03] text-[11px] text-(--x-text) placeholder:text-(--x-text-3)" />
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">홈</p>
        <Button as="a" href="#screen-ta-03" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">홈</Button>
        <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">프로젝트<span class="ml-auto text-[12px] text-(--x-text-3)">29</span></Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">스튜디오</p>
        <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">어떻게 시작할까요?</Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">인물·공간 준비</p>
        <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Turn</Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">연출 — 둘 중 하나</p>
        <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Flex Board</Button>
        <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Blocking Board</Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">이미지</p>
        <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 생성</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 업스케일</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">배경 지우기</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">옷 바꾸기</Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">영상</p>
        <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">영상 생성</Button>
        <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">립싱크</Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">오디오 · 커뮤니티</p>
        <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">오디오</Button>
        <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">커뮤니티</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">전체 도구 보기</Button>
      </div>
    </details>
    <div class="flex-1" />
    <Button as="a" href="#screen-ta-23" variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">AI에게 물어보기</Button>
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[11px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
    <a href="#screen-ta-05" class="contents"><div class="flex size-8 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[13px] text-(--x-text)">J</div></a>
  </div>
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-[32px] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-ta-45" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-ta-20" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-ta-43" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-ta-46" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이용 신청</Button>
    <Button as="a" href="#screen-ta-04" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</Button>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 29</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">새 소식</Button>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="min-h-0 flex-1 overflow-y-auto px-[32px] py-4">
<div class="w-full">
    <div class="flex flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">오디오</p></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-[20px] font-semibold leading-tight">오디오</h2></div>
      <p class="w-full text-[11px] leading-relaxed">음성·효과음·음악은 기존 SeedAudio에서 만들어요. 립싱크는 영상 › 편집에 있어요.</p>
      <Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><div class="flex flex-wrap items-center gap-2"><span class="text-xs leading-relaxed">SeedAudio</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed">스튜디오</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-[11px] leading-relaxed">장면에 맞는 소리를 한곳에서</span></div></Card>
      <Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><div class="flex flex-wrap items-center gap-2"><span class="text-xs leading-relaxed">SeedAudio</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed">보이스</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-[11px] leading-relaxed">대사·나레이션 목소리</span></div></Card>
      <Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><div class="flex flex-wrap items-center gap-2"><span class="text-xs leading-relaxed">SeedAudio</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed">드라마</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-[11px] leading-relaxed">여러 인물 대화</span></div></Card>
      <Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><div class="flex flex-wrap items-center gap-2"><span class="text-xs leading-relaxed">SeedAudio</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed">템플릿</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-[11px] leading-relaxed">자주 쓰는 소리 바로 쓰기</span></div></Card>
      <Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)">
        <p class="m-0 text-sm font-semibold leading-relaxed">미리듣기</p>
        <AudioWavePlayer />
      </Card>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">영상 › 립싱크로 가기 →</Button>
    </div>
  </div>
  </div>
</section>
</template>
