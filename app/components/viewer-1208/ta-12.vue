<!-- 12 태블릿 · 이미지 도구 — Figma 1208_대표공지_VIVE_AI 1:5116 · tablet (768×1024) adaptation of pc-12 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { Menu, Compass, Globe } from '@lucide/vue'
</script>

<template>
<section id="screen-ta-12" class="screen x-polish flex flex-col" data-title="12 태블릿 · 이미지 도구" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-[56px] shrink-0 items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <details class="relative shrink-0">
      <summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[14px] text-(--x-text)"><Menu :size="14" /></summary>
      <div class="absolute left-0 top-[40px] z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-md border border-(--x-border) bg-(--x-card) p-2 shadow-xl">
        <Input placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="mb-2 h-8 w-full shrink-0 border-(--x-border) bg-white/[0.03] text-[11px] text-(--x-text) placeholder:text-(--x-text-3)" />
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">홈</p>
        <Button as="a" href="#screen-ta-03" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">홈</Button>
        <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">프로젝트<span class="ml-auto text-[12px] text-(--x-text-3)">29</span></Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">스튜디오</p>
        <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">어떻게 시작할까요?</Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">인물·공간 준비</p>
        <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Turn</Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">연출 — 둘 중 하나</p>
        <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Flex Board</Button>
        <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Blocking Board</Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">이미지</p>
        <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 생성</Button>
        <Button as="a" href="#screen-ta-11" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 업스케일</Button>
        <Button as="a" href="#screen-ta-11" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">배경 지우기</Button>
        <Button as="a" href="#screen-ta-11" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">옷 바꾸기</Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">영상</p>
        <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">영상 생성</Button>
        <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">립싱크</Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">오디오 · 커뮤니티</p>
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
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 29</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">새 소식</Button>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="min-h-0 flex-1 overflow-y-auto px-[32px] py-4">
<div class="flex w-full flex-col gap-3">
    <div class="flex w-full flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[11px] leading-relaxed">전체 도구</p></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-[20px] font-semibold leading-tight">전체 도구</h2></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[11px] leading-relaxed">22개 · 하고 싶은 일로 찾으세요</p></div>
      <Button as="a" href="#screen-ta-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">전체</Button>
      <Button as="a" href="#screen-ta-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">스튜디오</Button>
      <Button as="a" href="#screen-ta-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이미지</Button>
      <Button as="a" href="#screen-ta-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상</Button>
      <Button as="a" href="#screen-ta-12" variant="outline" class="h-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">오디오</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[11px] leading-relaxed text-(--x-text-3)">예: 얼굴, 4K, 각도, 립싱크</p></div>
      <div class="grid w-full grid-cols-3 gap-3">
      <a href="#screen-ta-41" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Flex Board" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Flex Board</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">같은 인물·공간으로 컷마다 스토리보드</span></div></Card></a>
      <a href="#screen-ta-42" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Blocking Board" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Blocking Board</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">프롬프트로 3D 동선·카메라, Seedance로 바로</span></div></Card></a>
      <a href="#screen-ta-09" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Turn" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Turn</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">사진 1장으로 360° 가상 세트</span></div></Card></a>
      <a href="#screen-ta-10" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="이미지 생성" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">이미지 생성</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">Seedream 5.5 · GPT Image 2 · Nano Banana 등</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Director's Cut" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Director's Cut</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">그림체 + 대본 → 9컷 스토리보드</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Art Director Pro" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Art Director Pro</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">이미지 1장에서 키프레임 6장</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="SceneSnap" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">SceneSnap</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">모든 컷에서 같은 인물</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="YouTube Ref" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">YouTube Ref</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">유튜브 영상의 느낌으로 스토리보드</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Director's Sequence" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Director's Sequence</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">키프레임 + 줄거리 → 8장면</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Face Swap" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Face Swap</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">원래 얼굴을 다른 얼굴로 정확히</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Expression Transformer" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Expression Transformer</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">표정·시점·크기를 바꿔요</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="ClothSwap" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">ClothSwap</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">옷 부분을 칠하면 참고 옷으로</span></div></Card></a>
      <a href="#screen-ta-11" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="이미지 업스케일" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">이미지 업스케일</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">저화질 사진 → 4K (Topaz)</span></div></Card></a>
      <a href="#screen-ta-11" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="배경 지우기" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">배경 지우기</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">인물만 남기고 배경은 투명하게</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="CineGrade · AI 색보정" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">CineGrade · AI 색보정</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">영화 장면의 색을 AI가 그대로</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Cinematic Image Blender" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Cinematic Image Blender</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">인물 + 배경 합치기</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Auto Angle Generator" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Auto Angle Generator</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">이미지 1장에서 최대 34각도</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="SpinAngle" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">SpinAngle</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">원 위에서 카메라 자리 고르기</span></div></Card></a>
      <a href="#screen-ta-12" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Arrow View" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Arrow View</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">화살표를 그리면 그 시점으로</span></div></Card></a>
      <a href="#screen-ta-13" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="영상 생성" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">영상 생성</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">Seedance 2.5 · Kling 4.0 · Veo 3.1 등</span></div></Card></a>
      <a href="#screen-ta-16" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="Lip Sync" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">Lip Sync</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">어떤 목소리에도 입 모양 맞추기</span></div></Card></a>
      <a href="#screen-ta-17" class="contents"><Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><ToolIcon tool="SeedAudio" /><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed font-semibold">SeedAudio</span></div><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] leading-relaxed text-(--x-text-3)">스튜디오 · 보이스 · 드라마 · 템플릿</span></div></Card></a>
      </div>
    </div>
  </div>
  </div>
</section>
</template>
