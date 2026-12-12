<!-- mo-31 · 허브 외부 링크 화면 (정책 제49조 — 인앱 허브 없음). -->
<script setup>
import { ArrowUpRight, Clapperboard, Ellipsis, Folder, House, Image as ImageIcon, Library, Menu } from '@lucide/vue'
import HubExternalPanel from '~/components/HubExternalPanel.vue'
</script>

<template>
<section id="mo-31" class="screen" data-title="31 모바일 · 허브(외부 링크) (PC 23 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md)">
<div class="rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-23" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 rounded-xl px-0 text-[20px] text-(--x-text) hover:bg-transparent hover:text-(--x-text)">‹</Button>
<Library :size="18" aria-hidden="true" class="shrink-0 text-(--x-brand)" /><strong class="whitespace-nowrap text-[14px]">허브</strong>
<span class="flex-1" />
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<a href="#mo-12" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-[13px]"><strong>개인 ✦ 52,587</strong> <span class="text-(--x-text-2)">크레딧</span></span></a>
</header>
<main class="px-4 pb-24 pt-5">
<HubExternalPanel />
</main>
<nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><House :size="18" /></span>스튜디오</Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><ImageIcon :size="18" /></span>이미지</Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Clapperboard :size="18" /></span>영상</Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Folder :size="18" /></span>프로젝트</Button>
<Button as="a" href="#mo-14" variant="ghost" aria-current="page" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-lg leading-none"><Ellipsis :size="18" /></span>더보기</Button>
</nav>
</div>
</section>
</template>
