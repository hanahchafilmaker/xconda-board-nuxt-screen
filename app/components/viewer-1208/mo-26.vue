<!-- 26 모바일 · S-15 이미지 결과 편집 탭 (PC 11 기반) — Figma 1:4130 · static mock UI (no logic, no API). Text kept exactly as designed; 잘린 프롬프트 원문은 그대로 둠. PC의 좌 폼 + 우 결과 2단 레이아웃을 1단으로 쌓음(폼 → 레이어 분해 → 생성 기록 7개). -->
<script setup>
import { ref } from 'vue'
import { sampleOcrInk } from '~/data/image-edit-sample'
import { Check, Ellipsis, Folder, House, Image as ImageIcon, Menu, Pencil, Play, Plus, Star, Trash2, Bell, Eye, EyeOff, Copy, Import, PenLine, RotateCcw } from '@lucide/vue'
const copyText = (t) => { navigator.clipboard?.writeText(t) }
// 레이어 표시 토글 (눈 아이콘). 표시=Eye 노랑, 숨김=EyeOff 흐리게.
const layerRows = ref([
  '웹사이트 · 레이어 12 · PNG · OCR', '전화번호 · 레이어 11 · PNG · OCR',
  '소셜 미디어 · 레이어 10 · PNG · OCR', '이메일 주소 · 레이어 9 · PNG · OCR',
  '화살표 · 레이어 8 · PNG', '수신자 · 레이어 7 · PNG · OCR',
  '발표자 · 레이어 6 · PNG · OCR', '부제목 · 레이어 5 · PNG · OCR',
  '시계탑 · 레이어 4 · PNG', '메인 제목 · 레이어 3 · PNG · OCR',
  '날짜 · 레이어 2 · PNG · OCR', '브랜드 로고 · 레이어 1 · PNG',
  '베이스 배경 · 베이스 · PNG',
].map((name) => ({ name, visible: true })))
</script>
<template>
<section id="mo-26" class="screen" data-title="26 모바일 · S-15 이미지 결과 편집 탭 (PC 11 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md)">
<div class="rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<strong class="ml-1 whitespace-nowrap text-[14px]">이미지 생성</strong>
<span class="flex-1" />
<a href="#mo-12" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
<a href="#mo-14" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
</header>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> 메뉴 찾기</summary>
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
<Button as="a" href="#mo-15" variant="outline" class="mb-3 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">▶ 사용법 따라 하기</Button>
<p class="mb-0 text-[12px] leading-relaxed text-(--x-text-3)">만들기 / 이미지 생성</p>
<p class="mb-3 mt-1 text-[12px] leading-relaxed text-(--x-text-3)">thank-you-poster.png · 1K · 최대 출력 15장 · 텍스트 인식 켜짐 · 프롬프트 없음 · [입력 설정으로]</p>
<h1 class="mb-0 text-[20px] font-extrabold tracking-[-0.3px]">이미지 생성</h1>
<h2 class="mb-0 mt-1 text-[20px] font-extrabold tracking-[-0.3px]">레이어 분해 완료</h2>
<p class="mb-0 mt-4 text-[13px]">모델</p>
<p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">전체 합성 · 선택 레이어 · 원본 · ✓ 선택 영역</p>
<Button as="a" href="#mo-26" variant="outline" class="mt-2 h-[41px] w-full justify-start whitespace-normal border-(--x-border) bg-(--x-chip) text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">Seedream 5.5 · 4K UHD까지 · 참조 이미지 10장 · 레이어 분리 · New</Button>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">참조 이미지 최대 10장 · 1K~4K UHD · 레이어 분리</p>
<Button as="a" href="#mo-11" variant="outline" class="mt-3 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">에셋 관리 ›</Button>
<div class="mt-4 flex items-center gap-2"><p class="m-0 text-[13px]">참조 이미지</p><span class="text-[12px] text-(--x-text-3)">0 / 10장</span></div>
<Card class="mt-2 gap-0 rounded-xl border-(--x-border) bg-(--x-card) p-3 text-(--x-text) shadow-none"><span class="text-[20px] font-semibold leading-tight">→</span></Card>
<div class="mt-2 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-11" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">+ @Image1 선택</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">+ @Image2 선택</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">+ @Image3 선택</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">+ @Image4 선택</Button>
</div>
<p class="mb-0 mt-2 text-[12px] leading-relaxed text-(--x-text-3)">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. 정적 PNG·JPE</p>
<div class="mt-2 flex gap-1.5">
<Button as="a" href="#mo-26" variant="outline" class="h-[32px] flex-1 whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">이번만 쓰기</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[32px] flex-1 whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">프로젝트에도 저장</Button>
</div>
<p class="mb-0 mt-3 text-[12px] text-(--x-text-3)">컴퓨터에서 올린 그림은</p>
<div class="mt-3 flex items-center gap-2"><p class="m-0 text-[13px]">프롬프트</p><span class="text-[12px] text-(--x-text-3)">@를 치면 내 에셋을 불러와요</span><span class="text-[13px]">13px</span></div>
<div class="mt-2 flex items-center gap-1.5">
<Button as="a" href="#mo-26" variant="outline" class="h-[32px] w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">A−</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[32px] w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">A+</Button>
</div>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p>
<p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">1366 × 768 · 전체 합성 · 13 / 13 표시 중</p>
<p class="mb-0 mt-3 text-[12px] leading-relaxed">메인 제목 · 텍스트 · [선택 PNG ↓] 1467x715 px · PNG · 투명 배경 인식된 텍스트 [복사] THANK YOU Arial · {{ sampleOcrInk }} · 굵게 인식된 글꼴·스타일은 유사값입니다.</p>
<p class="mb-0 mt-2 text-[12px] leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p>
<p class="mb-0 mt-1 text-right text-[12px] text-(--x-text-3)">695 / 32,000</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-26" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">16:9 ▾</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">2K ▾</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">배경: 자동 ▾</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">1장 ▾</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">바꾸기</Button>
</div>
<div class="mt-3 flex items-center gap-2"><p class="m-0 text-[12px] text-(--x-text-3)">저장 위치</p><p class="m-0 text-[12px] font-semibold">안3 가족 SUV 광고 › 집 앞 → 차 안</p></div>
<Button as="a" href="#mo-36" class="mt-3 h-[46.5px] w-full justify-center whitespace-nowrap bg-(--x-brand) text-[14px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">생성 · 1장 크레딧 확인 중</Button>
<div class="mt-3 flex flex-col items-center gap-1"><div class="h-[46px] w-full rounded-lg border border-(--x-border) bg-white/[0.03]"></div><span class="text-center text-[12px] text-(--x-text-3)"><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></span></div>
<p class="mb-0 mt-2 text-[12px]">개인 지갑 잔액 52,587</p>
<h2 class="mb-1 mt-7 text-base font-bold">레이어 분해 결과</h2>
<p class="mb-0 text-[12px] leading-relaxed text-(--x-text-3)">베이스 1 + 레이어 12 · [텍스트 정보 다운로드] · [전체 PNG 다운로드 ↓]</p>
<p class="mb-0 mt-2 text-[12px]">생성 기록 · 7개</p>
<p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">Layers 13 · [전체 표시] · 레퍼런스 크기</p>
<img src="~/assets/img/1208/dc2a47acb66531c78e3400c39895132d33ea5a39.webp" alt="전체 합성 미리보기" class="mt-3 h-[200px] w-full rounded-lg object-cover" loading="lazy" decoding="async">
<div class="mt-3 flex flex-col gap-0 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-1 text-[13px]">
<div v-for="(row, i) in layerRows" :key="row.name" class="flex items-center justify-between gap-2 py-2" :class="i < layerRows.length - 1 ? 'border-b border-(--x-border)' : ''"><span :class="row.visible ? '' : 'text-(--x-text-3) line-through'">{{ row.name }}</span><button type="button" :aria-pressed="row.visible" :aria-label="`${row.name} ${row.visible ? '숨기기' : '보이기'}`" class="flex shrink-0 items-center gap-1.5 rounded-lg px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="row.visible ? 'text-(--x-text)' : 'text-(--x-text-dim)'" @click="row.visible = !row.visible"><Eye v-if="row.visible" :size="18" :stroke-width="2" class="text-(--x-brand)" /><EyeOff v-else :size="18" :stroke-width="2" /><span>{{ row.visible ? '표시' : '숨김' }}</span></button></div>
</div>
<p class="mb-0 mt-2 text-[12px] leading-relaxed text-(--x-text-3)">눈 아이콘으로 표시를 바꾸세요.</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">자르기·회전 무료</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">밝기 무료</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">필터</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">색 보정</Button>
</div>
<p class="mb-0 mt-2 text-[12px] leading-relaxed text-(--x-text-3)">필터·색 보정 크레딧은 옵션을 고르면 표시돼요</p>
<div class="mt-4 flex items-center gap-2"><p class="m-0 text-[12px] text-(--x-text-3)">AI 편집</p><span class="text-[12px] text-(--x-text-3)">크레딧은 옵션을 고르면 표시</span></div>
<div class="mt-2 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">레이어 나누기 별도 개발</Button>
<Button as="a" href="#mo-27" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">글자 고치기</Button>
<Button as="a" href="#mo-27" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">바깥 늘리기</Button>
<Button as="a" href="#mo-27" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">업스케일</Button>
<Button as="a" href="#mo-27" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">배경 지우기</Button>
<Button as="a" href="#mo-27" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">디테일 보정</Button>
<Button as="a" href="#mo-27" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">조명 바꾸기</Button>
<Button as="a" href="#mo-27" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-chip) px-2 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">앵글 바꾸기</Button>
</div>
<h2 class="mb-3 mt-7 text-base font-bold">생성 기록 · 7개</h2>
<div class="flex flex-col gap-3">
<Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<div class="flex items-center gap-2"><strong class="text-[14px]">카드와 폰 1인칭</strong><span class="flex-1" /><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">정보</Button><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">편집</Button></div>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">바로 적용 · 크레딧 없음</p>
</Card>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<img src="~/assets/img/1208/06ff73056ba8fc50521c60223ba914608b0dacf9.webp" alt="회색 카드와 폰" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-[12px] text-(--x-text-3)">2K · 1장</p><span class="flex-1" /><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">정보</Button><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">편집</Button></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">회색 카드와 폰</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-[13px]"><Plus :size="13" /></span><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">Seedream 5.5 · 31자 · 오늘 10:05 시작 · 12초 · 12.5px</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진</p>
<Button as="a" href="#mo-26" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">참조 없이 글만으로 만들었어요</p>
<p class="mb-0 mt-1 text-[12px]">9:16 · 2K · 1장</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button @click="copyText(`축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<img src="~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp" alt="집 앞 정면 2K" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-[12px] text-(--x-text-3)">2K · 1장</p><span class="flex-1" /><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">정보</Button><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">편집</Button></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">집 앞 정면 2K</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-[13px]"><Check :size="13" /></span><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">GPT Image 2.5 Flare · 397자 · 11월 11일 10:41 시작 · 10초 · 12.5px</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Photorealistic exterior photograph, 16:9, eye leve</p>
<Button as="a" href="#mo-26" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">참조 없이 글만으로 만들었어요</p>
<p class="mb-0 mt-1 text-[12px]">16:9 · 2K · 1장</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button @click="copyText(`Photorealistic exterior photograph, 16:9, eye leve`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<img src="~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp" alt="차 실내 전체" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-[12px] text-(--x-text-3)">2K · 1장</p><span class="flex-1" /><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">정보</Button><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">편집</Button></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">차 실내 전체</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-[13px]"><Check :size="13" /></span><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">Nano Banana Pro · 445자 · 11월 11일 10:42 시작 · 11초 · 12.5px</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Photorealistic car interior, 16:9, 24 mm lens, see</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">. Beige leather seats, black dashboard, steering w</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed"><span>@Image1</span>, in the same morning light. No people, no text.</p>
<Button as="a" href="#mo-26" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px]">16:9 · 2K · 1장</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button @click="copyText(`Photorealistic car interior, 16:9, 24 mm lens, see. Beige leather seats, black dashboard, steering w @Image1, in the same morning light. No people, no text.`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<img src="~/assets/img/1208/fc44887f3f7f72a7e5000ec52a9d48ee639ef132.webp" alt="아기 카시트·쪽쪽이" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-[12px] text-(--x-text-3)">2K · 1장</p><span class="flex-1" /><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">정보</Button><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">편집</Button></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">아기 카시트·쪽쪽이</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-[13px]"><Check :size="13" /></span><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">Seedream 5.5 · 331자 · 11월 10일 10:43 시작 · 12초 · 12.5px</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Photorealistic close-up, 4:3, 50 mm lens. The grey</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">, shot from the open rear door. A light-blue pacif</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">@Image1</p>
<Button as="a" href="#mo-26" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px]">4:3 · 2K · 1장</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button @click="copyText(`Photorealistic close-up, 4:3, 50 mm lens. The grey, shot from the open rear door. A light-blue pacif @Image1`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<img src="~/assets/img/1208/f060d766a83cfa2d69749870a50667608bb4fdb3.webp" alt="배너 배경(가로)" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-[12px] text-(--x-text-3)">2K · 2장</p><span class="flex-1" /><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">정보</Button><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">편집</Button></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">배너 배경(가로)</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-[13px]"><Plus :size="13" /></span><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">Seedream 5.5 · 695자 · 11월 11일 10:41 시작 · 8초 · 12.5px</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p>
<Button as="a" href="#mo-26" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">참조 없이 글만으로 만들었어요</p>
<p class="mb-0 mt-1 text-[12px]">16:9 · 2K · 2장</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button @click="copyText(`Advertising banner photograph, 16:9, low angle, 35`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<img src="~/assets/img/1208/eee1cab2182107935c4b3071fdbb618aa7a7c7f1.webp" alt="배너 배경(세로)" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-[12px] text-(--x-text-3)">2K · 1장</p><span class="flex-1" /><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">정보</Button><Button as="a" href="#mo-26" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">편집</Button></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-[14px]">배너 배경(세로)</strong><span class="text-[13px] text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-[13px]"><Plus :size="13" /></span><span class="text-[13px]"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-[12px] text-(--x-text-3)">Seedream 5.5 · 363자 · 11월 11일 10:42 시작 · 9초 · 12.5px</p>
<p class="mb-0 mt-2 text-[13px] leading-relaxed">Same scene as</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">, recomposed as a vertical 9:16 mobile banner. Kee</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">@Image1</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">. The model is centred and fills the lower half; t</p>
<p class="mb-0 mt-1 text-[13px] leading-relaxed">@Image1</p>
<Button as="a" href="#mo-26" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">▼ 전체 프롬프트 보기</Button>
<p class="mb-0 mt-2 text-[12px]">9:16 · 2K · 1장</p>
<div class="mt-3 flex flex-wrap gap-1.5">
<Button as="a" href="#mo-26" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이어서 ▾</Button>
<Button as="a" href="#mo-39" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
<Button @click="copyText(`Same scene as, recomposed as a vertical 9:16 mobile banner. Kee @Image1. The model is centred and fills the lower half; t @Image1`)" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
<Button as="a" href="#mo-05" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">생성 기록 보기 →</Button>
</div>
</CardContent>
</Card>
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
