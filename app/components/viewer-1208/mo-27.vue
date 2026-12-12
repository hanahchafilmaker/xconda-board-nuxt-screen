<!-- 27 모바일 · 이미지 도구 (PC 12 기반) — Figma 1:5116 · static mock UI (no logic, no API). Text kept exactly as designed. Figma 기준 22개 도구 중 영상 업스케일 카드는 PC pc-12와 동일하게 숨김(12/4 결정) — 메뉴 문구에서도 제거. PC 2열 도구 목록은 카테고리별 1단 카드 목록으로 쌓음. -->
<script setup>
import { ref } from 'vue'
import { Ellipsis, Folder, House, Image as ImageIcon, Menu, Play } from '@lucide/vue'
const filter = ref('all')
</script>
<template>
<section id="mo-27" class="screen" data-title="27 모바일 · 이미지 도구 (PC 12 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<strong class="ml-1 whitespace-nowrap text-[14px]">전체 도구</strong>
<span class="flex-1" />
<a href="#mo-12" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
<a href="#mo-14" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
</header>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="16" aria-hidden="true" class="mr-1 inline shrink-0 align-[-3px]" />메뉴 찾기</summary>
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
<p class="mb-0 text-[12px] text-(--x-text-3)">전체 도구</p>
<h1 class="mb-0 mt-1 text-[20px] font-extrabold tracking-[-0.3px]">전체 도구</h1>
<p class="mb-0 mt-2 text-[13px] text-(--x-text-3)">22개 · 하고 싶은 일로 찾으세요</p>
<Input type="search" placeholder="예: 얼굴, 4K, 각도, 립싱크" aria-label="예: 얼굴, 4K, 각도, 립싱크" class="mb-3 mt-4 h-11 rounded-xl border-(--x-border) bg-(--x-elevated) text-sm text-(--x-text) placeholder:text-(--x-text-3)" />
<div class="mb-4 flex gap-1.5 overflow-x-auto pb-1">
<Button @click="filter = 'all'" :class="filter === 'all' ? 'h-[41px] shrink-0 whitespace-nowrap bg-(--x-brand) px-3 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) px-3 text-[13px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)'">전체</Button>
<Button @click="filter = 'studio'" variant="outline" :class="filter === 'studio' ? 'h-[41px] shrink-0 whitespace-nowrap bg-(--x-brand) px-3 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) px-3 text-[13px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)'">스튜디오</Button>
<Button @click="filter = 'image'" variant="outline" :class="filter === 'image' ? 'h-[41px] shrink-0 whitespace-nowrap bg-(--x-brand) px-3 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) px-3 text-[13px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)'">이미지</Button>
<Button @click="filter = 'video'" variant="outline" :class="filter === 'video' ? 'h-[41px] shrink-0 whitespace-nowrap bg-(--x-brand) px-3 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) px-3 text-[13px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)'">영상</Button>
<Button @click="filter = 'audio'" variant="outline" :class="filter === 'audio' ? 'h-[41px] shrink-0 whitespace-nowrap bg-(--x-brand) px-3 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) px-3 text-[13px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)'">오디오</Button>
</div>
<h2 class="mb-2 mt-7 text-base font-bold">스튜디오</h2>
<div class="flex flex-col gap-2">
<a href="#mo-41" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Flex Board" /><p class="mb-0 mt-1 text-[14px] font-bold">Flex Board</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">같은 인물·공간으로 컷마다 스토리보드</p></Card></a>
<a href="#mo-42" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Blocking Board" /><p class="mb-0 mt-1 text-[14px] font-bold">Blocking Board</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">프롬프트로 3D 동선·카메라, Seedance로 바로</p></Card></a>
<a href="#mo-04" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Turn" /><p class="mb-0 mt-1 text-[14px] font-bold">Turn</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">사진 1장으로 360° 가상 세트</p></Card></a>
</div>
<h2 class="mb-2 mt-7 text-base font-bold">이미지</h2>
<div class="flex flex-col gap-2">
<a href="#mo-05" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="이미지 생성" /><p class="mb-0 mt-1 text-[14px] font-bold">이미지 생성</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">Seedream 5.5 · GPT Image 2 · Nano Banana 등</p></Card></a>
<a href="#mo-05" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Director's Cut" /><p class="mb-0 mt-1 text-[14px] font-bold">Director's Cut</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">그림체 + 대본 → 9컷 스토리보드</p></Card></a>
<a href="#mo-05" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Art Director Pro" /><p class="mb-0 mt-1 text-[14px] font-bold">Art Director Pro</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">이미지 1장에서 키프레임 6장</p></Card></a>
<a href="#mo-05" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="SceneSnap" /><p class="mb-0 mt-1 text-[14px] font-bold">SceneSnap</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">모든 컷에서 같은 인물</p></Card></a>
<a href="#mo-05" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="YouTube Ref" /><p class="mb-0 mt-1 text-[14px] font-bold">YouTube Ref</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">유튜브 영상의 느낌으로 스토리보드</p></Card></a>
<a href="#mo-05" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Director's Sequence" /><p class="mb-0 mt-1 text-[14px] font-bold">Director's Sequence</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">키프레임 + 줄거리 → 8장면</p></Card></a>
<a href="#mo-26" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Face Swap" /><p class="mb-0 mt-1 text-[14px] font-bold">Face Swap</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">원래 얼굴을 다른 얼굴로 정확히</p></Card></a>
<a href="#mo-26" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Expression Transformer" /><p class="mb-0 mt-1 text-[14px] font-bold">Expression Transformer</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">표정·시점·크기를 바꿔요</p></Card></a>
<a href="#mo-26" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="ClothSwap" /><p class="mb-0 mt-1 text-[14px] font-bold">ClothSwap</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">옷 부분을 칠하면 참고 옷으로</p></Card></a>
<a href="#mo-26" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="이미지 업스케일" /><p class="mb-0 mt-1 text-[14px] font-bold">이미지 업스케일</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">저화질 사진 → 4K (Topaz)</p></Card></a>
<a href="#mo-26" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="배경 지우기" /><p class="mb-0 mt-1 text-[14px] font-bold">배경 지우기</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">인물만 남기고 배경은 투명하게</p></Card></a>
<a href="#mo-26" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="CineGrade · AI 색보정" /><p class="mb-0 mt-1 text-[14px] font-bold">CineGrade · AI 색보정</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">영화 장면의 색을 AI가 그대로</p></Card></a>
<a href="#mo-05" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Cinematic Image Blender" /><p class="mb-0 mt-1 text-[14px] font-bold">Cinematic Image Blender</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">인물 + 배경 합치기</p></Card></a>
<a href="#mo-26" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Auto Angle Generator" /><p class="mb-0 mt-1 text-[14px] font-bold">Auto Angle Generator</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">이미지 1장에서 최대 34각도</p></Card></a>
<a href="#mo-26" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="SpinAngle" /><p class="mb-0 mt-1 text-[14px] font-bold">SpinAngle</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">원 위에서 카메라 자리 고르기</p></Card></a>
<a href="#mo-26" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Arrow View" /><p class="mb-0 mt-1 text-[14px] font-bold">Arrow View</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">화살표를 그리면 그 시점으로</p></Card></a>
</div>
<h2 class="mb-2 mt-7 text-base font-bold">영상</h2>
<div class="flex flex-col gap-2">
<a href="#mo-06" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="영상 생성" /><p class="mb-0 mt-1 text-[14px] font-bold">영상 생성</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">Seedance 2.5 · Kling 4.0 · Veo 3.1 등</p></Card></a>
<a href="#mo-09" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="Lip Sync" /><p class="mb-0 mt-1 text-[14px] font-bold">Lip Sync</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">어떤 목소리에도 입 모양 맞추기</p></Card></a>

</div>
<h2 class="mb-2 mt-7 text-base font-bold">오디오</h2>
<div class="flex flex-col gap-2">
<a href="#mo-10" class="contents"><Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none"><ToolIcon tool="SeedAudio" /><p class="mb-0 mt-1 text-[14px] font-bold">SeedAudio</p><p class="mb-0 mt-1 text-[13px] text-(--x-text-3)">스튜디오 · 보이스 · 드라마 · 템플릿</p></Card></a>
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
