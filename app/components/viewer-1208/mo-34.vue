<!-- 34 모바일 · S-17 프로젝트 — 생성 기록 불러오기 실패 (PC 33 기반) — Figma 2556:1367 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { Clapperboard, Ellipsis, Folder, House, Image as ImageIcon, Menu } from '@lucide/vue'
const tab = ref('history')
</script>
<template>
<section id="mo-34" class="screen" data-title="34 모바일 · S-17 프로젝트 — 생성 기록 불러오기 실패 (PC 33 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-23" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 rounded-xl px-0 text-[20px] text-(--x-text) hover:bg-transparent hover:text-(--x-text)">‹</Button>
<strong class="whitespace-nowrap text-[14px]">프로젝트</strong>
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
<h1 class="mb-1.5 mt-3 text-[20px] font-extrabold tracking-[-0.3px]">프로젝트</h1>
<p class="mb-4 text-[13px] leading-relaxed text-(--x-text-3)">만든 결과가 날짜별로 모여요. 다시 로그인해도 그대로 있어요.</p>
<div role="tablist" aria-label="프로젝트 보기" class="mb-3 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<Button @click="tab = 'history'" role="tab" :aria-selected="tab === 'history'" :class="tab === 'history' ? 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-0 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-transparent px-0 text-[13px] text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">생성 기록 –</Button>
<Button @click="tab = 'asset'" variant="ghost" role="tab" :aria-selected="tab === 'asset'" :class="tab === 'asset' ? 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-0 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-transparent px-0 text-[13px] text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">에셋</Button>
</div>
<div class="mb-5 flex flex-wrap gap-1.5">
<span class="whitespace-nowrap rounded-full border border-(--x-brand) bg-(--x-brand)/10 px-3 py-1.5 text-[12px] text-(--x-text)">전체 29</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-[12px] text-(--x-text-3)">인물 11</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-[12px] text-(--x-text-3)">배경 11</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-[12px] text-(--x-text-3)">소품 5</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-[12px] text-(--x-text-3)">영상 2</span>
</div>
<Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-5 text-center text-(--x-text) shadow-none">
<div class="img-ph mx-auto mb-4 h-[120px] w-full">생성 기록 불러오기 실패</div>
<p class="text-[14px] font-bold text-(--x-error)">생성 기록을 불러오지 못했어요</p>
<p class="mb-4 mt-1.5 text-[13px] leading-relaxed text-(--x-text-3)">연결 상태를 확인한 뒤 다시 시도해 주세요.</p>
<Button as="a" href="#mo-34" class="h-[46.5px] w-full justify-center whitespace-nowrap bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">다시 불러오기</Button>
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
