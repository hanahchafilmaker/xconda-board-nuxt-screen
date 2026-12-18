<!-- 25 모바일 · S-38 배경 시트(차기) (PC 08 기반) — Figma 1:2597 · static mock UI (no logic, no API). Text kept exactly as designed; Figma/PC 원문 자체가 잘린 설명("만든 시트")은 그대로 둠. PC 2단 폼은 1단으로 쌓고, 만든 시트 3장은 2열 그리드. -->
<script setup>
import { Ellipsis, Folder, House, Image as ImageIcon, Menu, Play } from '@lucide/vue'
</script>

<template>
<section id="mo-25" class="screen" data-title="25 모바일 · S-38 배경 시트(차기) (PC 08 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<strong class="ml-1 whitespace-nowrap text-[14px]">배경 시트</strong>
<span class="flex-1" />
<a href="#mo-12" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
<a href="#mo-14" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
</header>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="16" aria-hidden="true" class="shrink-0 mr-1" />메뉴 찾기</summary>
<div class="pb-2 pt-1">
<Button as="a" href="#mo-06" class="mb-2 flex h-[46.5px] w-full items-center justify-center whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[14px] font-bold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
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
<p class="mb-0 text-[12px] text-(--x-text-3)">스튜디오 / 이미지 생성 / 배경 시트</p>
<div class="mb-2 mt-2 flex items-center gap-2">
<h1 class="text-[20px] font-extrabold tracking-[-0.3px]">배경 시트</h1>
<span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">차기</span>
</div>
<p class="mb-0 mt-0 text-[13px] leading-relaxed text-(--x-text-3)">공간 사진과 위에서 본 배치로 여러 방향이 한 장에 담긴 배경 시트를 만들어요. 만든 시트</p>
<Card class="mt-5 gap-0 rounded-2xl border-(--x-border) bg-(--x-card) p-4 text-(--x-text) shadow-none">
<div class="flex h-[120px] items-center justify-center rounded-md border border-dashed border-(--x-border) bg-[rgba(255,255,255,0.03)]">
<Button as="a" href="#mo-25" variant="outline" class="h-[41px] whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">사진 넣기</Button>
</div>
<div class="mt-4 grid grid-cols-2 gap-3">
<div><p class="m-0 text-[13px]">위에서 본 배치 · 선택</p><Button as="a" href="#mo-11" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">+ 프로젝트에서</Button></div>
<div><p class="m-0 text-[13px]">참고 사진 · 선택</p><Button as="a" href="#mo-11" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">+ 프로젝트에서</Button></div>
</div>
<div class="mt-4"><label for="mo-25-name" class="block m-0 text-[13px]">이름</label><Input id="mo-25-name" placeholder="예) 집 앞 진입로 — 여름 아침" class="mt-2 h-[46.5px] border-(--x-border) bg-[rgba(255,255,255,0.03)] text-sm text-(--x-text) placeholder:text-(--x-text-3)" /></div>
<div class="mt-4 flex flex-wrap items-center gap-2"><p class="m-0 text-[13px]">저장 위치</p><p class="m-0 text-[13px] text-(--x-text-3)">안3 가족 SUV 광고 › 집 앞 → 차 안</p><Button as="a" href="#mo-11" variant="outline" class="h-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">바꾸기</Button></div>
<div class="mt-4 flex items-center gap-3">
<Button as="a" href="#mo-11" class="h-[46.5px] flex-1 whitespace-nowrap bg-(--x-brand) text-[14px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">배경 시트 만들기</Button>
<span class="shrink-0 whitespace-nowrap text-[13px] text-(--x-text-3)">크레딧 확인 중</span>
</div>
</Card>
<h2 class="mb-3 mt-7 text-base font-bold">만든 시트 · 3장</h2>
<div class="grid grid-cols-2 gap-2">
<Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-3 text-(--x-text) shadow-none"><img src="~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp" alt="집 앞 정면 시트" class="block h-[72px] w-full object-cover" loading="lazy" decoding="async"><p class="mb-0 mt-2 text-[14px] font-bold">집 앞 정면</p><p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">프로젝트 배경에 저장됨</p><div class="mt-3 flex flex-col gap-1.5"><Button as="a" href="#mo-41" variant="outline" class="h-8 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#mo-06" variant="outline" class="h-8 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">영상 @Image1로</Button></div></Card>
<Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-3 text-(--x-text) shadow-none"><img src="~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp" alt="차 실내 전체 시트" class="block h-[72px] w-full object-cover" loading="lazy" decoding="async"><p class="mb-0 mt-2 text-[14px] font-bold">차 실내 전체</p><p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">프로젝트 배경에 저장됨</p><div class="mt-3 flex flex-col gap-1.5"><Button as="a" href="#mo-41" variant="outline" class="h-8 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#mo-06" variant="outline" class="h-8 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">영상 @Image1로</Button></div></Card>
<Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-3 text-(--x-text) shadow-none"><div class="img-ph h-[72px]">차 실내 운전석 시트</div><p class="mb-0 mt-2 text-[14px] font-bold">차 실내 운전석</p><p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">프로젝트 배경에 저장됨</p><div class="mt-3 flex flex-col gap-1.5"><Button as="a" href="#mo-41" variant="outline" class="h-8 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#mo-06" variant="outline" class="h-8 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">영상 @Image1로</Button></div></Card>
</div>
</main>
<nav class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><House :size="12" /><span>스튜디오</span></Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><ImageIcon :size="12" /><span>이미지</span></Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Play :size="12" /><span>영상</span></Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Folder :size="12" /><span>프로젝트</span></Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Ellipsis :size="12" /><span>더보기</span></Button>
</nav>
</div>
</section>
</template>
