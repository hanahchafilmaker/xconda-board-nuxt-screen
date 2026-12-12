<!-- 33 모바일 · S-17 프로젝트 — 에셋 검색 결과 없음 (PC 32 기반) — Figma 2556:524 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { Clapperboard, Ellipsis, Folder, House, Image as ImageIcon, Menu, Star } from '@lucide/vue'
const tab = ref('asset')
</script>
<template>
<section id="mo-33" class="screen" data-title="33 모바일 · S-17 프로젝트 — 에셋 검색 결과 없음 (PC 32 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:8px;overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-23" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 rounded-xl px-0 text-[22px] text-(--x-text) hover:bg-transparent hover:text-(--x-text)">‹</Button>
<strong class="whitespace-nowrap text-[15px]">프로젝트</strong>
<span class="flex-1" />
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<a href="#mo-12" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-[13px]"><strong>개인 ✦ 52,587</strong> <span class="text-(--x-text-2)">크레딧</span></span></a>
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
<p class="text-[13px] text-(--x-text-3)">홈 / 프로젝트</p>
<p class="mt-2 text-[13px] font-medium text-(--x-brand)">▶ 사용법 따라 하기</p>
<h1 class="mb-1.5 mt-3 text-[22px] font-extrabold tracking-[-0.3px]">프로젝트</h1>
<p class="mb-4 text-[13px] leading-relaxed text-(--x-text-3)">한 번 올린 인물·배경·소품을 모든 도구에서 다시 씁니다. 어디서 올려도 여기 한 곳에 모…</p>
<div role="tablist" aria-label="프로젝트 보기" class="mb-3 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<Button @click="tab = 'history'" variant="ghost" role="tab" :aria-selected="tab === 'history'" :class="tab === 'history' ? 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-0 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-transparent px-0 text-[13px] text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">생성 기록 14</Button>
<Button @click="tab = 'asset'" role="tab" :aria-selected="tab === 'asset'" :class="tab === 'asset' ? 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-0 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-transparent px-0 text-[13px] text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">에셋</Button>
</div>
<div class="mb-3 flex flex-wrap gap-1.5">
<span class="whitespace-nowrap rounded-full border border-(--x-brand) bg-(--x-brand)/10 px-3 py-1.5 text-[12.5px] text-(--x-text)">전체 29</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-[12.5px] text-(--x-text-3)">인물 11</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-[12.5px] text-(--x-text-3)">배경 11</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-[12.5px] text-(--x-text-3)">소품 5</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-[12.5px] text-(--x-text-3)">영상 2</span>
</div>
<Input value="야경" readonly aria-label="에셋 검색" class="mb-3 h-11 rounded-xl border-(--x-border) bg-(--x-elevated) text-sm text-(--x-text) placeholder:text-(--x-text-3)" />
<div class="mb-5 flex flex-wrap gap-1.5">
<a href="#mo-33" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-brand) bg-(--x-brand)/10 px-3 py-1.5 text-[12.5px] text-(--x-text)">전체</span></a>
<a href="#mo-33" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-[12.5px] text-(--x-text-3)"><Star :size="15" aria-hidden="true" class="shrink-0 mr-1" />즐겨찾기만</span></a>
<a href="#mo-33" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-[12.5px] text-(--x-text-3)">썸네일</span></a>
</div>
<Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-5 text-center text-(--x-text) shadow-none">
<div class="img-ph mx-auto mb-4 h-[120px] w-full">에셋 검색 결과 없음</div>
<p class="text-[15px] font-bold">‘야경’에 맞는 에셋이 없어요</p>
<p class="mb-4 mt-1.5 text-[13px] leading-relaxed text-(--x-text-3)">다른 이름으로 검색하거나 검색어를 지워 전체 에셋을 다시 보세요.</p>
<Button as="a" href="#mo-33" variant="outline" class="h-[41px] w-full justify-center whitespace-nowrap border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">검색어 지우기</Button>
</Card>
</main>
<nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><House :size="18" /></span>스튜디오</Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><ImageIcon :size="18" /></span>이미지</Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Clapperboard :size="18" /></span>영상</Button>
<Button as="a" href="#mo-11" variant="ghost" aria-current="page" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-lg leading-none"><Folder :size="18" /></span>프로젝트</Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Ellipsis :size="18" /></span>더보기</Button>
</nav>
</div>
</section>
</template>
