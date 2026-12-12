<!-- 30 모바일 · 커뮤니티 (PC 22 기반) — Figma 1:12118 · static mock UI (no logic, no API). Text kept exactly as designed; 잘린 갤러리 설명 원문은 그대로 둠. PC 3열 카드는 1단으로 쌓음. -->
<script setup>
import { Ellipsis, Folder, House, Image as ImageIcon, Menu, Play } from '@lucide/vue'
</script>

<template>
<section id="mo-30" class="screen" data-title="30 모바일 · 커뮤니티 (PC 22 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<strong class="ml-1 whitespace-nowrap text-[14px]">커뮤니티</strong>
<span class="flex-1" />
<a href="#mo-12" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
<a href="#mo-14" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
</header>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="16" aria-hidden="true" class="shrink-0 mr-1" />메뉴 찾기</summary>
<div class="pb-2 pt-1">
<Button as="a" href="#mo-06" class="mb-2 flex h-[46.5px] w-full items-center justify-center whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[14px] font-bold text-(--x-on-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
<p class="mb-0 mt-2 text-[12px] leading-6 text-(--x-text-3)">홈 · 프로젝트 29</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">스튜디오 — 어떻게 시작할까요?</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">인물·공간 준비 — 캐릭터 시트 · 배경 시트 · Turn</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">연출 — 둘 중 하나 — Flex Board · Blocking Board</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">이미지 — 이미지 생성 · 이미지 업스케일 · 배경 지우기 · 옷 바꾸기</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">영상 — 영상 생성 · 립싱크</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">오디오 · 커뮤니티 — 오디오 · 커뮤니티</p>
<p class="m-0 text-[12px] leading-6 text-(--x-text-3)">전체 도구 보기 · « 메뉴 접기</p>
</div>
</details>
<p class="mb-0 text-[12px] text-(--x-text-3)">커뮤니티</p>
<div class="mb-2 mt-2 flex items-center gap-3">
<h1 class="text-[20px] font-extrabold tracking-[-0.3px]">커뮤니티</h1>
<span class="shrink-0 rounded-full border border-(--x-border) bg-white/[0.03] px-2.5 py-1 text-[12px] text-(--x-text-3)">곧 출시</span>
</div>
<p class="mb-0 mt-0 text-[13px] leading-relaxed text-(--x-text-3)">다른 제작자의 작품을 보고, 챌린지에 참여하고, 캐릭터·배경·소품을 사고팔 수 있어요.</p>
<div class="mt-6 flex flex-col gap-3">
<a href="#mo-30" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card) p-4 text-(--x-text) shadow-none">
<div class="flex items-center justify-between gap-2">
<CardTitle class="text-[20px] text-(--x-text)">갤러리</CardTitle>
<span class="shrink-0 rounded-full border border-(--x-border) bg-white/[0.03] px-2.5 py-1 text-[12px] text-(--x-text-3)">곧 출시</span>
</div>
<p class="mb-0 mt-3 text-[14px] leading-relaxed text-(--x-text-3)">Xconda로 만든 작품을 보고 「이걸로 만들기」로 프롬프트·인물 시트·공간 시트를 그대로</p>
</Card></a>
<a href="#mo-30" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card) p-4 text-(--x-text) shadow-none">
<div class="flex items-center justify-between gap-2">
<CardTitle class="text-[20px] text-(--x-text)">챌린지</CardTitle>
<span class="shrink-0 rounded-full border border-(--x-border) bg-white/[0.03] px-2.5 py-1 text-[12px] text-(--x-text-3)">곧 출시</span>
</div>
<p class="mb-0 mt-3 text-[14px] leading-relaxed text-(--x-text-3)">주제별 챌린지에 작품을 올리고 함께 봐요</p>
</Card></a>
<a href="#mo-30" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card) p-4 text-(--x-text) shadow-none">
<div class="flex items-center justify-between gap-2">
<CardTitle class="text-[20px] text-(--x-text)">에셋 마켓</CardTitle>
<span class="shrink-0 rounded-full border border-(--x-border) bg-white/[0.03] px-2.5 py-1 text-[12px] text-(--x-text-3)">별도 개발</span>
</div>
<p class="mb-0 mt-3 text-[14px] leading-relaxed text-(--x-text-3)">캐릭터·배경(3D 포함)·소품을 사고팔아요. 가져온 에셋은 프로젝트로 들어가요</p>
</Card></a>
</div>
</main>
<nav class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><House :size="12" /><span>스튜디오</span></Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><ImageIcon :size="12" /><span>이미지</span></Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Play :size="12" /><span>영상</span></Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Folder :size="12" /><span>프로젝트</span></Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><Ellipsis :size="12" /><span>더보기</span></Button>
</nav>
</div>
</section>
</template>
