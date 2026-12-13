<!-- 03 모바일 · S-30 스튜디오 — source: parts/screens-mo-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<script setup>
import { ArrowLeft, Ellipsis, Folder, House, Image as ImageIcon, Play, GraduationCap } from '@lucide/vue'
</script>

<template>
<section id="mo-03" class="screen x-polish" data-title="03 모바일 · S-30 스튜디오" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-4">
<Button as="a" href="#mo-01" variant="outline" aria-label="뒤로" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><ArrowLeft :size="15" /></Button>
<strong class="ml-2 whitespace-nowrap text-[14px]">스튜디오</strong>
<span class="flex-1" />
<Button as="a" href="#mo-31" variant="outline" aria-label="사용법" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><GraduationCap :size="18" aria-hidden="true" /></Button>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-2.5 py-1.5 text-[13px] text-(--x-text)">✦ 52,587</span>
</header>
<main class="x-page-mo pb-10 pt-6">
<div class="mb-1 flex items-center justify-between gap-2"><p class="x-eyebrow">한 편을 처음부터 끝까지</p><button type="button" data-studio-tour-replay class="flex h-11 shrink-0 items-center rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-[12px] font-semibold text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">스튜디오 둘러보기</button></div>
<h1 data-tour="studio-start" class="x-h1 mb-5">어떻게 시작할까요?</h1>
<div class="mb-5 flex flex-wrap gap-2">
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-3 py-1.5 text-[13px] text-(--x-text)"><strong>1</strong>&nbsp; 대본</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-3 py-1.5 text-[13px] text-(--x-text)"><strong>2</strong>&nbsp; 인물 · 공간</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-3 py-1.5 text-[13px] text-(--x-text)"><strong>3</strong>&nbsp; 연출</span>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-3 py-1.5 text-[13px] text-(--x-text)"><strong>4</strong>&nbsp; 영상으로</span>
</div>
<div class="flex flex-col gap-3">
<Button as="a" href="#mo-41" data-tour="studio-flex" variant="ghost" class="flex h-auto min-h-[84px] w-full items-center gap-4 whitespace-normal rounded-2xl border border-(--x-border) bg-(--x-card-muted) p-4 text-left text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)">
<img src="~/assets/img/1208/dc6fd0a1d9c236caeea17caab072fe6226f9534f.webp" alt="대본 썸네일" class="h-[54px] w-[72px] shrink-0 object-cover" loading="lazy" decoding="async">
<span class="min-w-0 flex-1"><strong class="text-[14px] font-bold text-(--x-text-strong)">대본으로 시작 · Flex Board</strong><br><span class="text-[13px] font-normal leading-relaxed text-(--x-text-2)">대본을 컷으로 나누고 컷마다 그림</span></span>
<span aria-hidden="true" class="faq-chevron shrink-0">›</span>
</Button>
<Button as="a" href="#mo-42" data-tour="studio-blocking" variant="ghost" class="flex h-auto min-h-[84px] w-full items-center gap-4 whitespace-normal rounded-2xl border border-(--x-border) bg-(--x-card-muted) p-4 text-left text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)">
<img src="~/assets/img/1208/edc7b200596758c4c151c75b884ac739692ddaeb.webp" alt="동선 썸네일" class="h-[54px] w-[72px] shrink-0 object-cover" loading="lazy" decoding="async">
<span class="min-w-0 flex-1"><strong class="text-[14px] font-bold text-(--x-text-strong)">동선부터 · Blocking Board</strong><br><span class="text-[13px] font-normal leading-relaxed text-(--x-text-2)">인물 위치와 카메라를 3D로</span></span>
<span aria-hidden="true" class="faq-chevron shrink-0">›</span>
</Button>
<Button as="a" href="#mo-04" variant="ghost" class="flex h-auto min-h-[84px] w-full items-center gap-4 whitespace-normal rounded-2xl border border-(--x-border) bg-(--x-card-muted) p-4 text-left text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)">
<img src="~/assets/img/1208/19ca7127574dc76bb1c12afd682b9a26eaff5cfc.webp" alt="공간 썸네일" class="h-[54px] w-[72px] shrink-0 object-cover" loading="lazy" decoding="async">
<span class="min-w-0 flex-1"><strong class="text-[14px] font-bold text-(--x-text-strong)">공간부터 · Turn</strong><br><span class="text-[13px] font-normal leading-relaxed text-(--x-text-2)">사진 한 장으로 360° 세트</span></span>
<span aria-hidden="true" class="faq-chevron shrink-0">›</span>
</Button>
<Button as="a" href="#mo-24" variant="ghost" class="flex h-auto min-h-[84px] w-full items-center gap-4 whitespace-normal rounded-2xl border border-(--x-border) bg-(--x-card-muted) p-4 text-left text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)">
<img src="~/assets/img/1208/6b55265a06c091217ba1f4564caaecfe18f529a1.webp" alt="인물 썸네일" class="h-[54px] w-[72px] shrink-0 object-cover" loading="lazy" decoding="async">
<span class="min-w-0 flex-1"><strong class="text-[14px] font-bold text-(--x-text-strong)">인물부터 · 캐릭터 시트</strong> <span class="rounded-full border border-(--x-border) bg-(--x-chip) px-2 py-0.5 text-[11px] text-(--x-text)">차기</span><br><span class="text-[13px] font-normal leading-relaxed text-(--x-text-2)">얼굴 · 의상 · 소품을 시트로</span></span>
<span aria-hidden="true" class="faq-chevron shrink-0">›</span>
</Button>
<Button as="a" href="#mo-06" data-tour="studio-onecut" variant="ghost" class="flex h-auto min-h-[84px] w-full items-center gap-4 whitespace-normal rounded-2xl border border-(--x-border) bg-(--x-card-muted) p-4 text-left text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)">
<img src="~/assets/img/1208/ccf968fc78265488b2f8e98a173654ea8713604f.webp" alt="한 컷 썸네일" class="h-[54px] w-[72px] shrink-0 object-cover" loading="lazy" decoding="async">
<span class="min-w-0 flex-1"><strong class="text-[14px] font-bold text-(--x-text-strong)">바로 한 컷 → 영상 생성</strong><br><span class="text-[13px] font-normal leading-relaxed text-(--x-text-2)">참조 이미지와 설명으로 바로 생성</span></span>
<span aria-hidden="true" class="faq-chevron shrink-0">›</span>
</Button>
</div>
<div class="mb-[24px] mt-5 flex items-center justify-between">
<h2 data-tour="studio-projects" class="x-h3">내 프로젝트</h2>
<Button as="a" href="#mo-11" class="h-10 w-[101px] shrink-0 justify-center whitespace-nowrap bg-(--x-brand) px-0 font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">+ 새 프로젝트</Button>
</div>
<p class="m-0 text-sm leading-7 text-(--x-text-soft)">아직 프로젝트가 없어요.<br>[+ 새 프로젝트]로 이름과 에피소드 수만 정하면 폴더와 파일 이름이 자동으로 만들어져요.</p>
</main>
<nav class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><House :size="12" /><span>스튜디오</span></Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><ImageIcon :size="12" /><span>이미지</span></Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Play :size="12" /><span>영상</span></Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Folder :size="12" /><span>프로젝트</span></Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Ellipsis :size="12" /><span>더보기</span></Button>
</nav>
</div>
</section>
</template>
