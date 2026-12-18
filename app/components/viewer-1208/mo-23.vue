<!-- 23 모바일 · 로그인 후 홈 (PC 03 기반) — Figma 1:227 · static mock UI (no logic, no API). Text kept exactly as designed. PC sidebar is a collapsed "메뉴 찾기" details block; PC 3-col studio cards and 5-col asset grid stack to 1 / 2 columns; "더 많은 도구" 22개 = 스튜디오 3 + 이미지 생성/영상 생성 + 17개 도구 카드. -->
<script setup>
import { Ellipsis, Folder, House, Image as ImageIcon, Menu, Play } from '@lucide/vue'
import BlocksAssetCardGrid from '~/components/blocks/AssetCardGrid.vue'
import BlocksScreenSection from '~/components/blocks/ScreenSection.vue'
import BlocksToolCardGrid from '~/components/blocks/ToolCardGrid.vue'

// 공통 블록 데이터 (docs/common-blocks.md) — 마크업 대신 데이터만 둔다.
const recentAssets = [
  { kind: "인물", name: "아빠", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-06" }] },
  { kind: "인물", name: "엄마", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-06" }] },
  { kind: "인물", name: "아들", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-06" }] },
  { kind: "인물", name: "아기", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-06" }] },
  { kind: "배경", name: "집 앞 정면", meta: "안3 가족 SUV 광고 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-06" }] },
  { kind: "배경", name: "차 실내 전체", meta: "안3 가족 SUV 광고 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-06" }] },
  { kind: "배경", name: "차 실내 운전석", meta: "프로젝트 없음", actions: [{ label: "프로젝트로 옮기기", href: "#mo-11" }, { label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-06" }] },
  { kind: "소품", name: "아기 카시트·쪽쪽이", meta: "안3 가족 SUV 광고 › 소품", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-06" }] },
  { kind: "배경", name: "소금 사막 · 흩날리는 사진(가로)", nameClass: "mb-0 mt-1 text-[13px] font-bold", meta: "Seedream 배너 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-06" }] },
  { kind: "배경", name: "소금 사막 · 흩날리는 사진(세로)", nameClass: "mb-0 mt-1 text-[13px] font-bold", meta: "Seedream 배너 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-06" }] },
]
const moreTools = [
  { tool: "이미지 생성", title: "이미지 생성", description: "Seedream 5.5 · GPT Image 2 · Nano Banana 등", href: "#mo-05" },
  { tool: "Director's Cut", title: "Director's Cut", description: "그림체 + 대본 → 9컷 스토리보드", href: "#mo-05" },
  { tool: "Art Director Pro", title: "Art Director Pro", description: "이미지 1장에서 키프레임 6장", href: "#mo-05" },
  { tool: "SceneSnap", title: "SceneSnap", description: "모든 컷에서 같은 인물", href: "#mo-05" },
  { tool: "YouTube Ref", title: "YouTube Ref", description: "유튜브 영상의 느낌으로 스토리보드", href: "#mo-05" },
  { tool: "Director's Sequence", title: "Director's Sequence", description: "키프레임 + 줄거리 → 8장면", href: "#mo-05" },
  { tool: "Face Swap", title: "Face Swap", description: "원래 얼굴을 다른 얼굴로 정확히", href: "#mo-27" },
  { tool: "Expression Transformer", title: "Expression Transformer", description: "표정·시점·크기를 바꿔요", href: "#mo-27" },
  { tool: "ClothSwap", title: "ClothSwap", description: "옷 부분을 칠하면 참고 옷으로", href: "#mo-27" },
  { tool: "이미지 업스케일", title: "이미지 업스케일", description: "저화질 사진 → 4K (Topaz)", href: "#mo-27" },
  { tool: "배경 지우기", title: "배경 지우기", description: "인물만 남기고 배경은 투명하게", href: "#mo-27" },
  { tool: "CineGrade · AI 색보정", title: "CineGrade · AI 색보정", description: "영화 장면의 색을 AI가 그대로", href: "#mo-27" },
  { tool: "Cinematic Image Blender", title: "Cinematic Image Blender", description: "인물 + 배경 합치기", href: "#mo-27" },
  { tool: "Auto Angle Generator", title: "Auto Angle Generator", description: "이미지 1장에서 최대 34각도", href: "#mo-27" },
  { tool: "SpinAngle", title: "SpinAngle", description: "원 위에서 카메라 자리 고르기", href: "#mo-27" },
  { tool: "Arrow View", title: "Arrow View", description: "화살표를 그리면 그 시점으로", href: "#mo-27" },
  { tool: "영상 생성", title: "영상 생성", description: "Seedance 2.5 · Kling 4.0 · Veo 3.1 등", href: "#mo-06" },
  { tool: "Lip Sync", title: "Lip Sync", description: "어떤 목소리에도 입 모양 맞추기", href: "#mo-09" },
  { tool: "SeedAudio", title: "SeedAudio", description: "스튜디오 · 보이스 · 드라마 · 템플릿", href: "#mo-10" },
]
</script>

<template>
<section id="mo-23" class="screen x-polish" data-title="23 모바일 · 로그인 후 홈 (PC 03 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md)">
<div class="rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<strong class="ml-1 whitespace-nowrap text-[14px]">홈</strong>
<span class="flex-1" />
<a href="#mo-12" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
<a href="#mo-14" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
</header>
<main class="x-page-mo pb-10 pt-6">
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
<div class="flex flex-wrap items-center gap-x-3 gap-y-2">
<h1 class="x-h1">무엇을 만들까요?</h1>
<Button as="a" href="#mo-15" variant="outline" class="h-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">▶ 사용법 따라 하기</Button>
</div>
<p class="x-subtitle mb-6 mt-2">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>
<div class="flex flex-col gap-3">
<a href="#mo-41" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-5 text-(--x-text) shadow-none"><ToolIcon tool="Flex Board" /><p class="x-eyebrow m-0 mt-3">01 · 스토리보드</p><CardTitle class="mt-1.5 text-[20px] font-bold tracking-[-0.3px] text-(--x-text-strong)">Flex Board</CardTitle><p class="mb-0 mt-2 text-[13px] leading-relaxed text-(--x-text-2)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p></Card></a>
<a href="#mo-42" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-5 text-(--x-text) shadow-none"><ToolIcon tool="Blocking Board" /><p class="x-eyebrow m-0 mt-3">02 · 3D 리허설</p><CardTitle class="mt-1.5 text-[20px] font-bold tracking-[-0.3px] text-(--x-text-strong)">Blocking Board</CardTitle><p class="mb-0 mt-2 text-[13px] leading-relaxed text-(--x-text-2)">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</p></Card></a>
<a href="#mo-04" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-5 text-(--x-text) shadow-none"><ToolIcon tool="Turn" /><p class="x-eyebrow m-0 mt-3">03 · 가상 세트</p><CardTitle class="mt-1.5 text-[20px] font-bold tracking-[-0.3px] text-(--x-text-strong)">Turn</CardTitle><p class="mb-0 mt-2 text-[13px] leading-relaxed text-(--x-text-2)">사진 한 장으로 360° 세트를 만듭니다.</p></Card></a>
</div>
<BlocksScreenSection title="프로젝트 · 최근 에셋" head-class="x-section-head mb-4 mt-10">
<template #action>
<Button as="a" href="#mo-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">모두 보기 →</Button>
</template>
</BlocksScreenSection>
<BlocksAssetCardGrid :items="recentAssets" grid-class="grid grid-cols-2 gap-3" card-class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-3 text-(--x-text) shadow-none" content-class="" kind-class="m-0 text-[12px] text-(--x-text-3)" name-class="mb-0 mt-1 text-[14px] font-bold" meta-class="mb-0 mt-1 text-[12px] text-(--x-text-3)" actions-class="mt-3 flex flex-col gap-1.5" action-class="h-8 whitespace-nowrap border-(--x-border) bg-(--x-elevated) px-2 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)" pencil-class="ml-0.5 shrink-0 text-(--x-text-3)" />
<h2 class="x-h2 mb-4 mt-10">모든 컷을 연출하세요</h2>
<p class="mb-3 mt-0 text-[13px] text-(--x-text-3)">컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다.</p>
<div class="flex flex-col gap-3">
<a href="#mo-41" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-5 text-(--x-text) shadow-none"><ToolIcon tool="Flex Board" /><div class="flex items-center gap-2"><CardTitle class="text-[14px] text-(--x-text)">Flex Board</CardTitle><span class="flex-1" /><span class="text-[12px]">열기 →</span></div><p class="mb-0 mt-2 text-[13px] italic text-(--x-text-3)">시나리오 → 6~36컷 스토리보드</p></Card></a>
<a href="#mo-42" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-5 text-(--x-text) shadow-none"><ToolIcon tool="Blocking Board" /><div class="flex items-center gap-2"><CardTitle class="text-[14px] text-(--x-text)">Blocking Board</CardTitle><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">BETA</span><span class="flex-1" /><span class="text-[12px]">열기 →</span></div><p class="mb-0 mt-2 text-[13px] italic text-(--x-text-3)">동선을 그리고 3D로 미리 보기</p></Card></a>
<a href="#mo-04" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-5 text-(--x-text) shadow-none"><ToolIcon tool="Turn" /><div class="flex items-center gap-2"><CardTitle class="text-[14px] text-(--x-text)">Turn</CardTitle><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">신규</span><span class="flex-1" /><span class="text-[12px]">열기 →</span></div><p class="mb-0 mt-2 text-[13px] italic text-(--x-text-3)">사진 한 장 → 360° 세트</p></Card></a>
</div>
<BlocksScreenSection title="더 많은 도구" description="이미지·영상·오디오 도구 19개" layout="stacked" head-class="mb-3 mt-7 flex items-start justify-between gap-3" description-class="m-0 mt-1 text-[12px] leading-[17px] text-(--x-text-3)">
<template #action>
<Button as="a" href="#mo-27" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) px-3 text-[12px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">전체 도구 보기 →</Button>
</template>
</BlocksScreenSection>
<BlocksToolCardGrid :items="moreTools" grid-class="grid grid-cols-2 gap-3" card-class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-3 text-(--x-text) shadow-none" content-class="" title-class="m-0 text-[13px] font-bold" description-class="mb-0 mt-1 text-[12px] italic text-(--x-text-3)" />
</main>
<nav class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><House :size="12" /><span>스튜디오</span></Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><ImageIcon :size="12" /><span>이미지</span></Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Play :size="12" /><span>영상</span></Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Folder :size="12" /><span>프로젝트</span></Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Ellipsis :size="12" /><span>더보기</span></Button>
</nav>
</div>
</section>
</template>
