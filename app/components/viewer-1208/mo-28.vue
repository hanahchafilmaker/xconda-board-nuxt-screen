<!-- 28 모바일 · S-16 조직 결제 보류 (PC 15 기반) — Figma 1:7478 · static mock UI (no logic, no API). Text kept exactly as designed; 잘린 프롬프트 원문은 그대로 둠. PC의 좌 폼 + 우 생성 기록 2단을 1단으로 쌓음(폼 → 생성 기록 5개). PC 상단 바의 다크 필 "AI에게 제작 맡기기"는 본문 노란 버튼으로 유지하고, 상단 바 자체는 모바일 메뉴 패턴으로 대체. -->
<script setup>
import { ref } from 'vue'
import { Ellipsis, Folder, House, Image as ImageIcon, Maximize2, Menu, Pencil, Play, Plus, Star, Bell, Copy, Import, Lock, RotateCcw, Trash2, TriangleAlert, Volume2 } from '@lucide/vue'
const copyText = (t) => { navigator.clipboard?.writeText(t) }
</script>
<template>
<section id="mo-28" class="screen" data-title="28 모바일 · S-16 조직 결제 보류 (PC 15 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md)">
<div class="rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<strong class="ml-1 whitespace-nowrap text-[14px]">영상 생성</strong>
<span class="flex-1" />
<a href="#mo-12" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
<a href="#mo-14" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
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
<p class="mb-0 text-[12px] text-(--x-text-3)">만들기 / 영상 생성</p>
<Button as="a" href="#mo-15" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">▶ 사용법 따라 하기</Button>
<h1 class="mb-0 mt-3 text-[20px] font-extrabold tracking-[-0.3px]">영상 생성</h1>
<p class="mb-0 mt-4 text-[13px]">모델</p>
<Button as="a" href="#mo-28" variant="outline" class="mt-2 h-[41px] w-full justify-start whitespace-normal border-(--x-border) bg-(--x-chip) text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">Seedance 2.5 · 최대 30초 · 1080p</Button>
<p class="mb-0 mt-2 text-[12px] leading-relaxed text-(--x-text-3)">글 · 첫/끝 프레임 · 레퍼런스 · 편집 · 늘리기 · 480p~1080p · 4~30초 · 초안 지원</p>
<p class="mb-0 mt-1 text-[11px] text-(--x-text-3)">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p>
<p class="mb-0 mt-4 text-[13px]">모드</p>
<div class="mt-2 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">텍스트로 영상 만들기</Button>
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">이미지로 영상 만들기</Button>
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-brand)/60 bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">레퍼런스로 영상 만들기</Button>
<Button as="a" href="#mo-09" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">영상 편집</Button>
<Button as="a" href="#mo-09" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">영상 늘리기</Button>
</div>
<Button as="a" href="#mo-11" variant="outline" class="mt-4 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">에셋 관리 ›</Button>
<div class="mt-4 flex items-center gap-2"><p class="m-0 text-[13px]">레퍼런스 입력</p><span class="text-[12px] text-(--x-text-3)">0 / 30장</span></div>
<Card class="mt-2 gap-0 rounded-xl border-(--x-border) bg-(--x-card) p-3 text-(--x-text) shadow-none"><span class="text-[20px] font-semibold leading-tight">→</span></Card>
<div class="mt-2 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-11" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">+ @Image1</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">+ @Image2 선택</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">+ @Image3 선택</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">+ @Image4 선택</Button>
</div>
<p class="mb-0 mt-2 text-[12px] font-bold">필수</p>
<p class="mb-0 mt-1 text-[12px] leading-relaxed text-(--x-text-3)">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p>
<div class="mt-4 flex items-center gap-2"><p class="m-0 text-[13px]">프롬프트</p><span class="text-[11px] text-(--x-text-3)">@를 치면 내 에셋을 불러와요</span><span class="text-[13px]">13px</span></div>
<div class="mt-2 flex items-center gap-1.5">
<Button as="a" href="#mo-28" variant="outline" class="h-[32px] w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">A−</Button>
<Button as="a" href="#mo-28" variant="outline" class="h-[32px] w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">A+</Button>
</div>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Family commercial, everyone in the right seat, 10</p>
<p class="mb-0 mt-2 text-[11px] leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-28" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">Draft</Button>
<Button as="a" href="#mo-28" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">480p<Lock :size="13" aria-hidden="true" class="shrink-0" /></Button>
<Button as="a" href="#mo-28" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">16:9 ▾</Button>
<Button as="a" href="#mo-28" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">5초 ▾</Button>
<Button as="a" href="#mo-28" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Volume2 :size="15" aria-hidden="true" class="shrink-0" />소리 켬</Button>
</div>
<Card class="mt-4 gap-0 rounded-2xl border-(--x-error)/50 bg-(--x-card) p-4 text-(--x-text) shadow-none">
<p class="m-0 text-[12px] font-bold">생성 전 점검</p>
<p class="mb-0 mt-2 text-[12px] leading-relaxed">✕ 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p>
<div class="mt-2 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-29" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">결제 수정하기 →</Button>
<Button as="a" href="#mo-12" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">추가하러 가기 →</Button>
</div>
<p class="mb-0 mt-3 text-[12px] leading-relaxed">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p>
<p class="mb-0 mt-2 text-[12px] leading-relaxed">✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 @Image1, @Image2, @Ima</p>
<p class="mb-0 mt-2 text-[12px] leading-relaxed">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p>
</Card>
<p class="mb-0 mt-3 text-[11px] leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p>
<p class="mb-0 mt-1 text-[11px] text-(--x-text-3)">초안 · 1일 간격 3회 재시도 후 15일 보류</p>
<p class="mb-0 mt-1 text-[11px] text-(--x-text-3)">초안 · 소유자만 수정할 수 있어요</p>
<div class="mt-3 flex flex-wrap items-center gap-2"><p class="m-0 text-[12px] text-(--x-text-3)">저장 위치</p><p class="m-0 text-[12px] font-semibold">안3 가족 SUV 광고 › 집 앞 → 차 안</p><Button as="a" href="#mo-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">바꾸기</Button></div>
<p class="mb-0 mt-3 text-[12px]">Draft · 5초 · 480p · 예상 차감 205 크레딧</p>
<Card class="mt-3 gap-0 rounded-2xl border-(--x-error)/50 bg-(--x-card) p-4 text-(--x-text) shadow-none"><p class="m-0 text-[13px] font-bold">조직 결제 보류 중</p></Card>
<div class="mt-3 flex flex-col items-center gap-1"><div class="h-[46px] w-full rounded-lg border border-(--x-border) bg-white/[0.03]"></div><span class="text-center text-[11px] text-(--x-text-3)">1080p 최종은 결과 카드에서 따로 · 1,130 크레딧</span></div>
<Button as="a" href="#mo-06" class="mt-3 h-[46.5px] w-full justify-center whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[14px] font-bold text-(--x-on-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
<div class="mt-3 flex flex-col items-center gap-1"><div class="h-[46px] w-full rounded-lg border border-(--x-border) bg-white/[0.03]"></div><span class="text-center text-[11px] text-(--x-text-3)"><Bell :size="14" aria-hidden="true" class="shrink-0 mr-1" />끝나면 알림</span></div>
<p class="mb-0 mt-2 text-[12px]">개인 지갑 잔액 52,587</p>
<h2 class="mb-3 mt-7 text-base font-bold">생성 기록 · 5개</h2>
<p class="mb-3 mt-0 text-[12px] text-(--x-text-3)">레퍼런스 크기</p>
<div class="flex flex-col gap-3">
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<div class="img-ph relative h-[150px] rounded-none border-0">G1 파트1 4차 영상<span class="absolute inset-0 flex items-center justify-center text-xl text-white"><Play :size="20" /></span><span class="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-px text-[11px] text-white">0:08</span></div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex flex-wrap items-center gap-1.5"><span class="rounded-full border border-(--x-border) bg-(--x-elevated) px-2 py-0.5 text-[11px]">1080p 최종</span><span class="rounded-full border border-(--x-border) bg-(--x-elevated) px-2 py-0.5 text-[11px]">480p 초안</span><span class="flex-1" /><span class="text-[13px]"><Plus :size="13" /></span><span class="text-[13px]"><Maximize2 :size="13" /></span><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">G1 파트1 4차 — 잘못 탄 가족</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span></div>
<p class="mb-0 mt-1 break-all text-[11px] text-(--x-text-3)">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">Seedance 2.5 · 레퍼런스로 영상 만들기 · 10,214자 · 11월 10일 14:02 시작 · 1분 48초 · 12.5px</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Family commercial, wrong seats, 8 seconds, one har</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">@Image1 is the house and driveway, @Image2 is the car interior seen from the passenger seat, @Image3 is the rear seat with the baby car seat, @Image4 is the dad, @Image5 is the mom, @Image6 is the son, @Image7 is the baby, @Image8 is the baby car seat and the pacifier. Characters.</p>
<Button as="a" href="#mo-28" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px]">1080p · 0:08 · 16:9</p>
<p class="mb-0 mt-2 text-[11px] leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button as="a" href="#mo-28" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button @click="copyText(`Family commercial, wrong seats, 8 seconds, one har @Image1 is the house and driveway, @Image2 is the car interior seen from the passenger seat, @Image3 is the rear seat with the baby car seat, @Image4 is the dad, @Image5 is the mom, @Image6 is the son, @Image7 is the baby, @Image8 is the baby car seat and the pacifier. Characters.`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<div class="img-ph relative h-[150px] rounded-none border-0">G2 파트2 바깥 4차 영상<span class="absolute inset-0 flex items-center justify-center text-xl text-white"><Play :size="20" /></span><span class="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-px text-[11px] text-white">0:10</span></div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex flex-wrap items-center gap-1.5"><span class="rounded-full border border-(--x-border) bg-(--x-elevated) px-2 py-0.5 text-[11px]">480p 초안</span><span class="rounded-full border border-(--x-border) bg-(--x-elevated) px-2 py-0.5 text-[11px]">1080p 최종</span><span class="flex-1" /><span class="text-[13px]"><Plus :size="13" /></span><span class="text-[13px]"><Maximize2 :size="13" /></span><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">G2 파트2 바깥 4차</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span></div>
<p class="mb-0 mt-1 break-all text-[11px] text-(--x-text-3)">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">Seedance 2.5 · 레퍼런스로 영상 만들기 · 10,401자 · 11월 10일 13:51 시작 · 2분 05초 · 12.5px</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Family commercial, everyone in the right seat, 10</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">@Image1 is the house, driveway and car seen from across th @Image2 is the son, @Image3 is the dad, @Image4 is the mom, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man</p>
<Button as="a" href="#mo-28" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px]">480p · 0:10 · 16:9</p>
<p class="mb-0 mt-2 text-[11px] leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button as="a" href="#mo-28" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button @click="copyText(`Family commercial, everyone in the right seat, 10 @Image1 is the house, driveway and car seen from across th @Image2 is the son, @Image3 is the dad, @Image4 is the mom, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-error)/50 bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<div class="img-ph relative h-[150px] rounded-none border-0">G3 파트2 실내 1차 영상<span class="absolute inset-0 flex items-center justify-center text-xl text-white"><Play :size="20" /></span><span class="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-px text-[11px] text-white">0:05</span></div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex flex-wrap items-center gap-1.5"><span class="rounded-full border border-(--x-border) bg-(--x-elevated) px-2 py-0.5 text-[11px]">480p 초안</span><span class="flex-1" /><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span><span class="text-[13px]"><Maximize2 :size="13" /></span></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">G3 파트2 실내 1차</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span></div>
<p class="mb-0 mt-1 break-all text-[11px] text-(--x-text-3)">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">Seedance 2.5 · 레퍼런스로 영상 만들기 · 10,207자 · 11월 10일 14:11 시작 · 실패 · 12.5px</p>
<p class="mb-0 mt-2 text-[12px]"><TriangleAlert :size="15" aria-hidden="true" class="shrink-0 mr-1 text-(--x-brand)" />생성 실패 · 서버 오류</p>
<p class="mb-0 mt-2 text-[12px] leading-relaxed">실패 → 돌려주는 중 → 돌려받음 · 205 크레딧</p>
<p class="mb-0 mt-1 text-[11px] text-(--x-text-3)">사용 내역에 + 로 남아요</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Family commercial, happy ending inside the car, 5</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">@Image1 is the full car interior seen from the dashboard l @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man</p>
<Button as="a" href="#mo-28" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px]">480p · 0:05 · 16:9</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button as="a" href="#mo-06" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">다른 모델로 시도 (Kling 4.0)</Button>
<Button as="a" href="#mo-28" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button @click="copyText(`Family commercial, happy ending inside the car, 5 @Image1 is the full car interior seen from the dashboard l @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<div class="img-ph relative h-[150px] rounded-none border-0">G3 파트2 실내 영상<span class="absolute inset-0 flex items-center justify-center text-xl text-white"><Play :size="20" /></span><span class="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-px text-[11px] text-white">0:05</span></div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex flex-wrap items-center gap-1.5"><span class="rounded-full border border-(--x-border) bg-(--x-elevated) px-2 py-0.5 text-[11px]">480p 초안</span><span class="flex-1" /><span class="text-[13px]"><Plus :size="13" /></span><span class="text-[13px]"><Maximize2 :size="13" /></span><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">G3 파트2 실내</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span></div>
<p class="mb-0 mt-1 break-all text-[11px] text-(--x-text-3)">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">Seedance 2.5 · 레퍼런스로 영상 만들기 · 10,207자 · 11월 10일 14:20 시작 · 1분 12초 · 12.5px</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Family commercial, happy ending inside the car, 5</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">@Image1 is the full car interior seen from the dashboard l @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man</p>
<Button as="a" href="#mo-28" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px]">480p · 0:05 · 16:9</p>
<Button as="a" href="#mo-36" variant="outline" class="mt-3 h-[32px] w-full justify-center whitespace-nowrap border-(--x-border) bg-(--x-elevated) text-[13px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">1080p 최종 만들기 · 1,130 크레딧</Button>
<p class="mb-0 mt-2 text-[11px] leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p>
<p class="mb-0 mt-1 text-[11px] italic text-(--x-text-3)">1080p 전환 가능 · D-11</p>
<p class="mb-0 mt-1 text-[11px] leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button as="a" href="#mo-28" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button @click="copyText(`Family commercial, happy ending inside the car, 5 @Image1 is the full car interior seen from the dashboard l @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<div class="img-ph relative h-[150px] rounded-none border-0">G2 파트2 바깥 3차 영상<span class="absolute inset-0 flex items-center justify-center text-xl text-white"><Play :size="20" /></span><span class="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-px text-[11px] text-white">0:10</span></div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex flex-wrap items-center gap-1.5"><span class="rounded-full border border-(--x-border) bg-(--x-elevated) px-2 py-0.5 text-[11px]">480p 초안</span><span class="flex-1" /><span class="text-[13px]"><Maximize2 :size="13" /></span><span class="text-[13px]"><Plus :size="13" /></span><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">G2 파트2 바깥 3차</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span></div>
<p class="mb-0 mt-1 break-all text-[11px] text-(--x-text-3)">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">Seedance 2.5 · 레퍼런스로 영상 만들기 · 10,401자 · 11월 9일 13:51 시작 · 2분 05초 · 12.5px</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Family commercial, everyone in the right seat, 10</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">@Image1 is the house, driveway and car seen from across th @Image2 is the son, @Image3 is the dad, @Image4 is the mom, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man</p>
<Button as="a" href="#mo-28" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px]">480p · 0:10 · 16:9</p>
<Button as="a" href="#mo-36" variant="outline" class="mt-3 h-[32px] w-full justify-center whitespace-nowrap border-(--x-border) bg-(--x-elevated) text-[13px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">1080p 최종 만들기 · 2,260 크레딧</Button>
<p class="mb-0 mt-2 text-[11px] leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p>
<p class="mb-0 mt-1 text-[11px] italic text-(--x-text-3)">1080p 전환 가능 · D-10</p>
<p class="mb-0 mt-1 text-[11px] leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button as="a" href="#mo-28" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button @click="copyText(`Family commercial, everyone in the right seat, 10 @Image1 is the house, driveway and car seen from across th @Image2 is the son, @Image3 is the dad, @Image4 is the mom, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
<Button as="a" href="#mo-06" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
</div>
</main>
<nav class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><House :size="12" /><span>스튜디오</span></Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><ImageIcon :size="12" /><span>이미지</span></Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><Play :size="12" /><span>영상</span></Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Folder :size="12" /><span>프로젝트</span></Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Ellipsis :size="12" /><span>더보기</span></Button>
</nav>
</div>
</section>
</template>
