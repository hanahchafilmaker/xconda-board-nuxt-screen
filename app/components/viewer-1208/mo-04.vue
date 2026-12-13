<!-- 04 모바일 · S-14 Turn — source: parts/screens-mo-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<script setup>
import { ArrowLeft, Ellipsis, Folder, House, Image as ImageIcon, Play, GraduationCap } from '@lucide/vue'
</script>

<template>
<section id="mo-04" class="screen" data-title="04 모바일 · S-14 Turn" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5">
<Button as="a" href="#mo-03" variant="outline" aria-label="뒤로" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><ArrowLeft :size="15" /></Button>
<strong class="ml-2 whitespace-nowrap text-[14px]">Turn</strong>
<span class="flex-1" />
<Button as="a" href="#mo-31" variant="outline" aria-label="사용법" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><GraduationCap :size="18" aria-hidden="true" class="shrink-0" /></Button>
<span class="flex h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-3 text-[13px] text-(--x-text)">✦ 52,587</span>
</header>
<main class="flex flex-1 flex-col px-4 pb-16 pt-5">
<p class="mb-1.5 text-[13px] text-(--x-text-3)">사진 1장으로 360° 공간</p>
<h1 class="mb-0 text-[20px] font-extrabold leading-tight tracking-[-0.3px]">끌어서 둘러보기</h1>
<FreeToolNotice />
<div class="relative mt-4 min-h-[240px] flex-1 overflow-hidden rounded-(--x-radius-lg)"><img src="~/assets/img/1208/50385cce466b035cb986148ed7bcae6792645b85.webp" alt="360° 공간 이미지" class="absolute inset-0 h-full w-full object-cover" style="height:100%" loading="eager" decoding="async"><span class="absolute left-3 top-3 whitespace-nowrap rounded-full bg-black/60 px-2.5 py-1 text-xs text-white">0° · 정면</span><span class="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip)/90 px-3 py-1 text-xs text-(--x-text)">← 끌어서 돌리기 →</span></div>
<div class="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="시점 방향">
<Button as="a" href="#mo-04" variant="outline" aria-pressed="true" class="h-11 justify-center whitespace-nowrap rounded-xl border-(--x-brand) border border-(--x-border) bg-transparent/10 px-0 text-sm font-semibold text-(--x-text) hover:border border-(--x-border) bg-transparent/15 hover:text-(--x-text)">앞</Button>
<Button as="a" href="#mo-04" variant="outline" aria-pressed="false" class="h-11 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-chip) px-0 text-sm text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">오른쪽</Button>
<Button as="a" href="#mo-04" variant="outline" aria-pressed="false" class="h-11 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-chip) px-0 text-sm text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">뒤</Button>
<Button as="a" href="#mo-04" variant="outline" aria-pressed="false" class="h-11 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-chip) px-0 text-sm text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">왼쪽</Button>
</div>
<div class="mt-2.5 flex gap-2">
<Button as="a" href="#mo-11" variant="outline" class="h-[52px] flex-1 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-chip) text-[14px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">이 시점 저장</Button>
<Button as="a" href="#mo-06" class="h-[52px] flex-1 justify-center whitespace-nowrap rounded-xl bg-(--x-brand) text-[14px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">영상으로 →</Button>
</div>
<p class="mb-0 mt-3 text-center text-xs text-(--x-text-3)">Gemini 크레딧 확인 중 × 호출</p>
</main>
<nav class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-12 flex-1 flex-col gap-1 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><House :size="18" /><span>스튜디오</span></Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-1 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><ImageIcon :size="18" /><span>이미지</span></Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-1 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Play :size="18" /><span>영상</span></Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-12 flex-1 flex-col gap-1 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Folder :size="18" /><span>프로젝트</span></Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-12 flex-1 flex-col gap-1 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Ellipsis :size="18" /><span>더보기</span></Button>
</nav>
</div>
</section>
</template>
