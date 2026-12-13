<!-- 08 모바일 · S-16 결과 카드 — source: parts/screens-mo-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<script setup>
import { ChevronDown, Folder, GraduationCap, House, Image as ImageIcon, Pencil, Play, Star, Clock, Download, Ellipsis, RotateCcw } from '@lucide/vue'
import resultPoster from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'
// 프롬프트 복사: 파일 안에 보이는 프롬프트 문구를 클립보드에 복사.
const promptText = "어두운 콘크리트 벽 앞, 남자가 오른손을 내밀고 손바닥 위에 작은 불씨가 피어오르는 첫 프"
function copyPrompt() { navigator.clipboard?.writeText(promptText) }
</script>

<template>
<section id="mo-08" class="screen" data-title="08 모바일 · S-16 결과 카드" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="bg-(--x-bg) font-['Noto_Sans_KR',sans-serif]">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-border) px-3.5">
<Button as="a" href="#mo-06" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 rounded-xl px-0 text-[20px] text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)">‹</Button>
<span class="ml-2 min-w-0 flex-1 whitespace-nowrap text-[14px] font-extrabold text-(--x-text-strong)">최근 작업</span>
<Button as="a" href="#mo-15" variant="ghost" aria-label="사용법" class="h-11 w-11 shrink-0 rounded-xl px-0 text-lg text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)"><GraduationCap :size="18" /></Button>
<Button as="a" href="#mo-12" variant="outline" class="flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-elevated) px-[12px] text-[13px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">✦ 52,587</Button>
</header>
<div class="px-4 pb-4 pt-2.5">
<div role="group" aria-label="필터" class="flex gap-1.5 overflow-x-auto pb-0.5">
<Button as="a" href="#mo-08" variant="outline" aria-pressed="true" class="h-9 shrink-0 whitespace-nowrap rounded-full border-(--x-border) bg-(--x-elevated) px-[12px] text-[13px] font-bold text-(--x-brand) hover:bg-(--x-hover) hover:text-(--x-brand)">전체</Button>
<Button as="a" href="#mo-08" variant="outline" aria-pressed="false" class="h-9 shrink-0 whitespace-nowrap rounded-full border-(--x-border) bg-(--x-elevated) px-[12px] text-[13px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">영상</Button>
<Button as="a" href="#mo-08" variant="outline" aria-pressed="false" class="h-9 shrink-0 whitespace-nowrap rounded-full border-(--x-border) bg-(--x-elevated) px-[12px] text-[13px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">이미지</Button>
<Button as="a" href="#mo-41" variant="outline" aria-pressed="false" class="h-9 shrink-0 whitespace-nowrap rounded-full border-(--x-border) bg-(--x-elevated) px-[12px] text-[13px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">Flex</Button>
<Button as="a" href="#mo-42" variant="outline" aria-pressed="false" class="h-9 shrink-0 whitespace-nowrap rounded-full border-(--x-border) bg-(--x-elevated) px-[12px] text-[13px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">Blocking</Button>
<Button as="a" href="#mo-08" variant="outline" aria-pressed="false" class="h-9 shrink-0 whitespace-nowrap rounded-full border-(--x-border) bg-(--x-elevated) px-[12px] text-[13px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)"><Star :size="15" aria-hidden="true" class="shrink-0" />즐겨찾기</Button>
</div>
<Card class="mt-3 gap-0 overflow-hidden rounded-(--x-radius-lg) border-(--x-border) bg-(--x-elevated) p-0 text-(--x-text) shadow-none">
<LazyVideoRangeEditor :poster="resultPoster" compact class="w-full" />
<CardContent class="px-[16px] pb-3.5 pt-3">
<div class="flex items-center gap-2">
<CardTitle class="min-w-0 flex-1 whitespace-nowrap text-[14px] font-bold text-(--x-text-strong)">영상_손_불덩이</CardTitle>
<Button as="a" href="#mo-08" variant="ghost" aria-label="이름 바꾸기" class="h-10 w-10 shrink-0 rounded-xl px-0 text-[16px] text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)"><Pencil :size="17" /></Button>
<Button as="a" href="#mo-08" variant="ghost" aria-label="즐겨찾기" class="h-10 w-10 shrink-0 rounded-xl px-0 text-[16px] text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)"><Star :size="17" /></Button>
<Button as="a" href="#mo-08" variant="ghost" aria-label="더보기" class="h-10 w-10 shrink-0 rounded-xl px-0 text-[16px] text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)"><Ellipsis :size="18" aria-hidden="true" class="mx-auto shrink-0" /></Button>
</div>
<p class="mb-0 mt-0 text-xs text-(--x-text-2)">Seedance 2.5 · 레퍼런스 · 16:9 · 5초 · 소리</p>
<p class="mb-0 mt-0.5 text-xs text-(--x-text-2)">Draft 480p · 1080p 전환 D-12</p>
<p class="mb-0 mt-0 text-xs text-(--x-text-2)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
<div class="mt-2.5 flex gap-2">
<Button as="a" href="#mo-11" variant="outline" class="h-12 flex-1 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-sm text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)"><Download :size="16" aria-hidden="true" class="shrink-0" />다운로드</Button>
<Button as="a" href="#mo-36" variant="outline" class="flex h-12 flex-1 flex-col gap-px whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)"><span class="block text-[13px] font-bold">1080p 만들기</span><span class="block text-[12px] text-(--x-text-2)">1,130 크레딧</span></Button>
</div>
<Button as="a" href="#mo-06" variant="outline" class="mt-2 h-12 w-full justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-sm text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">이 설정으로 다시 만들기 <span class="text-(--x-text-2)"><ChevronDown :size="14" /></span></Button>
<Button as="a" href="#mo-11" variant="outline" class="mt-2 h-12 w-full justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-sm text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)"><Clock :size="16" aria-hidden="true" class="shrink-0" />생성 기록 보기</Button>
<details class="mt-4">
<summary class="h-8 cursor-pointer text-[13px] leading-8 text-(--x-text-strong)">생성 정보 보기</summary>
<p class="mb-0 mt-0 text-[12px] leading-6 text-(--x-text-2)">Seedance 2.5 · 레퍼런스 · 16:9 · 480p · 5초 · 소리 켜짐</p>
<p class="mb-0 mt-2.5 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-2.5 text-[12px] leading-6 text-(--x-text-soft)">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서</p>
<img src="~/assets/img/1208/d7628ff5843fbaed2367b9511f610979c88ab072.webp" alt="참조 이미지" class="mt-2.5 h-[52px] w-[52px] object-cover" loading="lazy" decoding="async">
</details>
</CardContent>
</Card>
<Card class="mt-3 gap-0 overflow-hidden rounded-(--x-radius-lg) border-(--x-border) bg-(--x-elevated) p-0 text-(--x-text) shadow-none">
<img src="~/assets/img/1208/d7628ff5843fbaed2367b9511f610979c88ab072.webp" alt="이미지 썸네일 · 2K · 1장" class="block h-[200px] w-full rounded-none object-cover" loading="lazy" decoding="async">
<CardContent class="px-[16px] pb-3.5 pt-3">
<div class="flex items-baseline">
<CardTitle class="min-w-0 flex-1 whitespace-nowrap text-[14px] font-bold text-(--x-text-strong)">이미지_손_첫프레임</CardTitle>
<span class="whitespace-nowrap text-xs text-(--x-text-2)">2K · 1장</span>
</div>
<div class="mt-[16px] flex gap-1 px-[4px]">
<Button as="a" href="#mo-08" variant="outline" class="h-10 flex-1 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">정보</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-10 flex-1 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">편집</Button>
</div>
<div class="mt-5 flex flex-wrap gap-1.5">
<span class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-[4px] text-xs text-(--x-text-strong)">Seedream 5.5</span>
<span class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-[4px] text-xs text-(--x-text-strong)">16:9</span>
<span class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-[4px] text-xs text-(--x-text-strong)">2K</span>
<span class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-[4px] text-xs text-(--x-text-strong)">1장</span>
</div>
<p class="mb-0 mt-[4px] text-[12px] leading-6 text-(--x-text-soft)">어두운 콘크리트 벽 앞, 남자가 오른손을 내밀고 손바닥 위에 작은 불씨가 피어오르는 첫 프</p>
<div class="mt-2.5 grid grid-cols-2 gap-2">
<Button as="a" href="#mo-06" variant="outline" class="h-10 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">▶ 이 이미지로 영상</Button>
<Button as="a" href="#mo-08" variant="outline" class="h-10 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">이어서 ▾</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-10 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">다운로드</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-10 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">에셋으로 저장</Button>
<Button as="a" href="#mo-06" variant="outline" class="h-10 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button variant="outline" class="h-10 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)" @click="copyPrompt">프롬프트 복사</Button>
</div>
<Button as="a" href="#mo-11" variant="outline" class="mt-2 h-10 w-full justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">생성 기록 보기 →</Button>
</CardContent>
</Card>
<Card class="mt-3 gap-0 rounded-(--x-radius-lg) border-(--x-border) bg-(--x-elevated) p-0 text-(--x-text) shadow-none">
<CardContent class="flex items-center gap-3 px-[16px] py-3.5">
<div class="min-w-0 flex-1">
<p class="m-0 whitespace-nowrap text-sm font-bold text-(--x-text-strong)">Flex Board · Xconda 광고 S#01</p>
<p class="mb-0 mt-0 text-[12px] text-(--x-text-2)">작업물 열기 → 기존 화면</p>
</div>
<Button as="a" href="#mo-03" variant="outline" class="h-10 w-[51px] shrink-0 whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) px-0 text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">열기</Button>
</CardContent>
</Card>
<Card class="mt-3 gap-0 rounded-(--x-radius-lg) border-(--x-border) bg-(--x-elevated) p-0 text-(--x-text) shadow-none">
<CardContent class="flex items-center gap-3 px-[16px] py-3.5">
<div class="min-w-0 flex-1">
<p class="m-0 whitespace-nowrap text-sm font-bold text-(--x-text-strong)">Blocking Board · S07 동선</p>
<p class="mb-0 mt-0 text-[12px] text-(--x-text-2)">작업물 열기 → 기존 화면</p>
</div>
<Button as="a" href="#mo-03" variant="outline" class="h-10 w-[51px] shrink-0 whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-card-muted) px-0 text-[13px] text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">열기</Button>
</CardContent>
</Card>
</div>
<nav aria-label="하단 메뉴" class="flex border-t border-(--x-border) px-0.5 py-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><House :size="18" /></span>스튜디오</Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><ImageIcon :size="18" /></span>이미지</Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><Play :size="18" /></span>영상</Button>
<Button as="a" href="#mo-11" variant="ghost" aria-current="page" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-bold text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="block text-lg leading-[1.3]"><Folder :size="18" /></span>프로젝트</Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><Ellipsis :size="18" aria-hidden="true" class="mx-auto shrink-0" /></span>더보기</Button>
</nav>
</div>
</section>
</template>
