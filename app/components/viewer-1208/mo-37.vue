<!-- 37 모바일 · S-16 영상 생성 — 최종 생성 크레딧 부족 (PC 36 기반) — Figma 2556:3865 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { Clapperboard, Ellipsis, Folder, House, Image as ImageIcon, Menu } from '@lucide/vue'
</script>

<template>
<section id="mo-37" class="screen" data-title="37 모바일 · S-16 영상 생성 — 최종 생성 크레딧 부족 (PC 36 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-06" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 rounded-xl px-0 text-[20px] text-(--x-text) hover:bg-transparent hover:text-(--x-text)">‹</Button>
<strong class="whitespace-nowrap text-[14px]">영상 생성</strong>
<span class="flex-1" />
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<a href="#mo-12" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-[13px]"><strong>✦ 1,200</strong> <span class="text-(--x-text-2)">크레딧</span></span></a>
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
<p class="text-[13px] text-(--x-text-3)">영상 / 영상 생성</p>
<p class="mt-2 text-[13px] text-(--x-text-3)">모델 · Seedance 2.5</p>
<h1 class="mb-4 mt-1.5 text-[20px] font-extrabold leading-snug tracking-[-0.3px]">레퍼런스로 영상 만들기 · 최대 30초 · 1080p</h1>
<div class="mb-2 flex items-center justify-between">
<strong class="text-sm">레퍼런스 입력</strong>
<span class="text-[13px] text-(--x-text-3)">3 / 30장</span>
</div>
<div class="mb-3 flex gap-2">
<img src="~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp" alt="@Image1 · 집 앞 정면" class="h-[64px] w-[64px] shrink-0 !min-h-[64px] rounded-lg object-cover" loading="lazy" decoding="async">
<img src="~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp" alt="@Image2 · 차 실내 전체" class="h-[64px] w-[64px] shrink-0 !min-h-[64px] rounded-lg object-cover" loading="lazy" decoding="async">
<span class="img-ph h-[64px] w-[64px] shrink-0 !min-h-[64px] p-1 text-xs">@Image3</span>
<span class="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-(--x-card-muted) text-[13px] text-(--x-text-3)">+ @Image4</span>
</div>
<strong class="text-sm">프롬프트</strong>
<Card class="mt-2 gap-0 rounded-xl border-(--x-border) bg-(--x-card-muted) p-3.5 text-(--x-text) shadow-none">
<p class="m-0 text-[13px] leading-relaxed">화창한 아침, 가족이 집을 나와 SUV로 걸어간다. @Image1의 집과 @Image2의 차 실내를 이어서 보여 준다. 자연광을 유지하고 카메라는 고정한다.</p>
</Card>
<p class="mb-4 mt-2 text-[12px] text-(--x-text-3)">작성한 프롬프트와 참조는 자동으로 저장돼요.</p>
<div class="mb-4 flex flex-wrap gap-1.5">
<span class="whitespace-nowrap rounded-md border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-[13px]">Draft</span>
<span class="whitespace-nowrap rounded-md border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-[13px]">480p</span>
<span class="whitespace-nowrap rounded-md border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-[13px]">16:9</span>
<span class="whitespace-nowrap rounded-md border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-[13px]">5초</span>
<span class="whitespace-nowrap rounded-md border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-[13px]">소리 켬</span>
</div>
<p class="text-[12px] text-(--x-text-3)">생성 전 점검</p>
<p class="mt-1 text-sm">필수 참조 이미지와 영상 길이가 설정됐어요.</p>
<p class="mt-3 text-[12px] text-(--x-text-3)">저장 위치 · 안3 가족 SUV 광고</p>
<Button as="a" href="#mo-36" class="mb-6 mt-4 h-[46.5px] w-full justify-center whitespace-nowrap bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">초안 만들기</Button>
<div class="mb-3 flex items-center justify-between">
<strong class="text-[14px]">생성 기록</strong>
<span class="text-[12px] text-(--x-text-3)">최신 작업</span>
</div>
<Card class="mb-3 gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<div class="flex items-center justify-between gap-3">
<strong class="text-sm">G1 파트1 4차 — 잘못 탄 가족</strong>
<span class="shrink-0 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-2.5 py-1 text-[12px] text-(--x-text)">480p 초안</span>
</div>
<p class="mb-1 mt-3 text-[14px] font-medium">초안은 계속 볼 수 있어요</p>
<p class="m-0 text-[13px] text-(--x-text-3)">Seedance 2.5 · 8초 · 16:9</p>
<Button as="a" href="#mo-11" variant="outline" class="mt-3 h-[32px] w-full justify-center whitespace-nowrap border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">초안 보기</Button>
</Card>
<Card class="gap-0 rounded-2xl border-(--x-brand)/40 bg-(--x-brand)/10 p-4 text-(--x-text) shadow-none">
<p class="text-[14px] font-bold text-(--x-brand)">최종 생성에 크레딧이 부족해요</p>
<p class="mb-4 mt-1.5 text-[13px] leading-relaxed text-(--x-text-3)">1080p 최종을 만들려면 608 크레딧이 더 필요해요.</p>
<div class="flex items-center justify-between border-b border-(--x-border) py-2 text-sm"><span class="text-(--x-text-3)">필요 크레딧</span><strong>1,808</strong></div>
<div class="flex items-center justify-between border-b border-(--x-border) py-2 text-sm"><span class="text-(--x-text-3)">현재 잔액</span><strong>1,200</strong></div>
<div class="flex items-center justify-between py-2 text-sm"><span class="text-(--x-text-3)">부족한 크레딧</span><strong class="text-(--x-brand)">608</strong></div>
<Button as="a" href="#mo-12" class="mt-3 h-[46.5px] w-full justify-center whitespace-nowrap bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">크레딧 구매</Button>
<Button as="a" href="#mo-36" variant="outline" class="mt-2 h-[32px] w-full justify-center whitespace-nowrap border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">1080p 최종 만들기</Button>
</Card>
</main>
<nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><House :size="18" /></span>스튜디오</Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><ImageIcon :size="18" /></span>이미지</Button>
<Button as="a" href="#mo-06" variant="ghost" aria-current="page" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-lg leading-none"><Clapperboard :size="18" /></span>영상</Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Folder :size="18" /></span>프로젝트</Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Ellipsis :size="18" /></span>더보기</Button>
</nav>
</div>
</section>
</template>
