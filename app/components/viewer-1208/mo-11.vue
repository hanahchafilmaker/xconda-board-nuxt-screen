<!-- 11 모바일 · S-17 프로젝트(생성 기록) — source: parts/screens-mo-11-15.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<script setup>
import { Clapperboard, Ellipsis, Folder, GraduationCap, House, Image as ImageIcon, Play } from '@lucide/vue'
</script>

<template>
<section id="mo-11" class="screen x-polish" data-title="11 모바일 · S-17 프로젝트(생성 기록)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-elevated) px-3.5">
<Button as="a" href="#mo-03" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 rounded-xl px-0 text-[20px] text-(--x-text) hover:bg-transparent hover:text-(--x-text)">‹</Button>
<strong class="ml-2 whitespace-nowrap text-[16px] font-bold tracking-[-0.2px]">프로젝트</strong>
<span class="flex-1" />
<Button as="a" href="#mo-15" variant="ghost" aria-label="사용법" class="h-11 w-11 shrink-0 rounded-xl px-0 text-lg text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><GraduationCap :size="18" /></Button>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-[13px]">✦ 52,587</span>
</header>
<AssetLibrary device="mo" initial-tab="history" />
<nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><House :size="18" /></span>스튜디오</Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><ImageIcon :size="18" /></span>이미지</Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Clapperboard :size="18" /></span>영상</Button>
<Button as="a" href="#mo-11" variant="ghost" aria-current="page" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-lg leading-none"><Folder :size="18" /></span>프로젝트</Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Ellipsis :size="18" /></span>더보기</Button>
</nav>
</div>
</section>
</template>
