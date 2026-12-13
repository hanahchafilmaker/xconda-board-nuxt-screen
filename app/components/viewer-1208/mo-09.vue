<!-- 09 모바일 · 영상 편집 — source: parts/screens-mo-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { Folder, House, Image as ImageIcon, Play, Ellipsis } from '@lucide/vue'
import resultPoster from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

const rangeEditor = ref(null)
const editorWrap = ref(null)
function openMode(m) {
  rangeEditor.value?.setMode(m)
  editorWrap.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
<section id="mo-09" class="screen" data-title="09 모바일 · 영상 편집" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="bg-(--x-bg) font-['Noto_Sans_KR',sans-serif]">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-border) px-3.5">
<Button as="a" href="#mo-06" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 rounded-xl px-0 text-[20px] text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)">‹</Button>
<span class="ml-2 min-w-0 flex-1 whitespace-nowrap text-[14px] font-extrabold text-(--x-text-strong)">영상 편집</span>
<span class="flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-(--x-border) bg-(--x-elevated) px-[12px] text-[13px] text-(--x-text-strong)">✦ 52,587</span>
</header>
<div class="px-4 pb-5 pt-4">
<div ref="editorWrap" class="overflow-hidden rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated)">
<VideoRangeEditor ref="rangeEditor" :poster="resultPoster" compact />
</div>
<p class="mb-0 mt-3 px-1 text-[13px] font-bold text-(--x-text-strong)">다른 편집 도구</p>
<div class="mt-[8px] flex flex-col gap-2">
<Button as="a" href="#mo-09" variant="ghost" class="flex h-auto min-h-[90px] w-full items-center gap-3 whitespace-normal rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-3 text-left text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">
<img src="~/assets/img/1208/dd2564ca46659b79241cad80e13f180dbd120107.webp" alt="립싱크 일러스트" class="h-[54px] w-[72px] shrink-0 object-cover" loading="lazy" decoding="async">
<span class="min-w-0 flex-1"><strong class="block text-[14px]">립싱크</strong><span class="mt-[4px] block text-[12px] leading-6 text-(--x-text-2)">오디오에 입 모양 맞추기 · 크레딧 확인 중 × 오디오 초(최대 30초)</span></span>
<span class="shrink-0 text-lg text-(--x-text-2)">›</span>
</Button>
<Button variant="ghost" class="flex h-auto min-h-[67px] w-full items-center gap-3 whitespace-normal rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-3 text-left text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)" @click="openMode('edit')">
<span class="min-w-0 flex-1"><strong class="block text-[14px]">일부 고치기 · 영상 편집</strong><span class="mt-[4px] block text-[12px] leading-6 text-(--x-text-2)">원본 영상의 일부만 다시 만들기</span></span>
<span class="shrink-0 text-lg text-(--x-text-2)">›</span>
</Button>
<Button variant="ghost" class="flex h-auto min-h-[67px] w-full items-center gap-3 whitespace-normal rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-3 text-left text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)" @click="openMode('extend')">
<span class="min-w-0 flex-1"><strong class="block text-[14px]">뒤로 늘리기 · 영상 늘리기</strong><span class="mt-[4px] block text-[12px] leading-6 text-(--x-text-2)">원본 영상 뒤를 이어서 만들기</span></span>
<span class="shrink-0 text-lg text-(--x-text-2)">›</span>
</Button>
</div>
</div>
<nav aria-label="하단 메뉴" class="flex border-t border-(--x-border) px-0.5 py-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><House :size="18" /></span>스튜디오</Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><ImageIcon :size="18" /></span>이미지</Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><Play :size="18" /></span>영상</Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><Folder :size="18" /></span>프로젝트</Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><Ellipsis :size="18" aria-hidden="true" class="mx-auto shrink-0" /></span>더보기</Button>
</nav>
</div>
</section>
</template>
