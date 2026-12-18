<!-- 02 모바일 · 메뉴 — source: parts/screens-mo-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { AudioLines, Blocks, Box, Building2, ChevronDown, ChevronRight, Clapperboard, CreditCard, Film, FolderOpen, Globe, House, Image as ImageIcon, LayoutGrid, Menu, Orbit, Pencil, Play, Sparkles, Users, X, Library } from '@lucide/vue'
import hero0 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'
import still1 from '~/assets/img/1208/99a350d1c061e6026e116f75e7c93a15164f651a.webp'
import still2 from '~/assets/img/1208/140dad1b386b40821d359c9c9b679dba6affb8eb.webp'
import still3 from '~/assets/img/1208/a9680085997f8026930f94718d00afd099f6d694.webp'
import still4 from '~/assets/img/1208/7dec9d088a5406337ee1a69fba473e1136c14b55.webp'
import still5 from '~/assets/img/1208/43de9df10f32eba9d32cb5e93c18b1f9b234f2b5.webp'
const cutSlides = [
  { img: still1, alt: '목구령 포도청 스틸', title: '목구령 포도청', sub: '조선 괴담' },
  { img: still2, alt: 'COLD SIGHT 스틸', title: 'COLD SIGHT', sub: '설원 SF' },
  { img: still3, alt: 'Toy Farm 스틸', title: 'Toy Farm', sub: '펠트 스톱모션' },
  { img: still4, alt: '수묵 조선 액션 스틸', title: '수묵 조선 액션', sub: '수묵 액션' },
  { img: still5, alt: '이상한 나라의 이엘 스틸', title: '이상한 나라의 이엘', sub: '한강 야경 판타지' },
]
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
const playingCut = ref(null)
const heroCut = { title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', poster: hero0 }
const playCut = (slide) => { playingCut.value = { title: slide.title, sub: slide.sub, poster: slide.img } }
const { onDragPointerDown, onDragClickCapture } = useDragClickGuard()

// 메뉴 오버레이: 이 화면 자체가 메뉴라 기본 표시. 상단 메뉴 버튼으로 다시 열고, ×·배경 클릭으로 닫음.
const showMenu = ref(true)
// 언어 행: /service 셸의 언어 전환 FAB를 눌러 선택지를 연다 (/1208 뷰어에는 FAB가 없어 no-op)
function openLang() {
  document.querySelector('button[aria-label$=" Language"]')?.click()
}
</script>

<template>
<section id="mo-02" class="screen" data-title="02 모바일 · 메뉴" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="relative mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5">
<a href="#mo-01" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-[22px] w-[104px] shrink-0 object-cover" loading="eager" decoding="async"></a>
<span class="flex-1" />
<Button as="a" href="#mo-22" variant="outline" class="h-10 shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">로그인</Button>
<Button variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)" @click="showMenu = true"><Menu :size="15" /></Button>
</header>
<main class="px-4 pb-6 pt-4">
<p class="mb-0 text-[13px] text-(--x-text-3)">AI로 영상 한 컷부터 작품까지</p>
<h1 class="mb-0 text-[20px] font-extrabold tracking-[-0.3px]">무엇부터 만들까요?</h1>
<Button as="a" href="#mo-06" class="mb-2.5 mt-3 flex h-auto min-h-16 w-full items-center gap-2 whitespace-normal rounded-md bg-(--x-brand) px-4 py-3 text-left font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90"><span aria-hidden="true"><Play :size="15" /></span><span><strong class="text-[14px]">영상 한 컷 만들기</strong><br><span class="text-[12px] font-normal opacity-75">참조 이미지와 설명으로 바로 생성</span></span></Button>
<Button as="a" href="#mo-03" variant="outline" class="mb-2.5 flex h-auto min-h-16 w-full items-center gap-2 whitespace-normal rounded-md border-(--x-border) bg-(--x-chip) px-4 py-3 text-left text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><span aria-hidden="true"><Pencil :size="15" /></span><span><strong class="text-[14px]">작품 시작하기</strong><br><span class="text-[12px] font-normal text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</span></span></Button>
<Button as="a" href="#mo-05" variant="outline" class="flex h-12 w-full items-center gap-2 whitespace-normal rounded-md border-(--x-border) bg-(--x-chip) px-4 text-left text-[14px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><span aria-hidden="true"><ImageIcon :size="15" /></span><span>이미지 만들기</span></Button>
<div class="mb-0 mt-[16px] flex items-baseline justify-between">
<h2 class="text-base font-bold">Xconda로 만든 웹드라마</h2>
<span class="whitespace-nowrap text-[13px] text-(--x-text-3)">공개 컷</span>
</div>
<Card class="mt-2.5 gap-0 overflow-hidden rounded-lg border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<div class="relative h-[206px] overflow-hidden rounded-none border-0"><button type="button" aria-label="Division 0 영상 재생" class="block h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><img :src="hero0" alt="Division 0 장면" class="h-full w-full object-cover" draggable="false" loading="eager" decoding="async"></button><span class="pointer-events-none absolute left-2.5 top-2.5 rounded-full border border-(--x-border) bg-(--x-chip) px-2 py-0.5 text-xs text-(--x-text)">방송급 웹드라마</span><button type="button" aria-label="Division 0 영상 재생" class="absolute left-1/2 top-1/2 flex h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><Play :size="20" /></button></div>
<CardContent class="px-[16px] pb-3 pt-3">
<strong class="text-[14px]">Division 0</strong>
<p class="mb-2.5 mt-0 text-[13px] text-(--x-text-3)">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
<Button variant="outline" class="h-12 w-full justify-center whitespace-nowrap border-(--x-border) bg-(--x-chip) text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)" @click="playingCut = heroCut">▶&nbsp; 예시 보기</Button>
</CardContent>
</Card>
<div class="mt-3 flex gap-2.5 overflow-x-auto pb-1" @pointerdown="onDragPointerDown" @click.capture="onDragClickCapture">
<button v-for="slide in cutSlides" :key="slide.title" type="button" :aria-label="`${slide.title} 영상 재생`" class="w-[150px] shrink-0 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playCut(slide)">
<img :src="slide.img" :alt="slide.alt" class="block h-[83px] w-full object-cover" draggable="false" loading="lazy" decoding="async">
<p class="mb-0 mt-1.5 text-[13px] font-bold">{{ slide.title }}</p>
<p class="mb-0 mt-0.5 text-xs text-(--x-text-3)">{{ slide.sub }}</p>
</button>
<a href="#mo-30" class="flex w-[110px] shrink-0 items-center justify-center whitespace-nowrap text-[13px] text-(--x-text) no-underline">더 보기 →</a>
</div>
</main>
<div v-show="showMenu" class="x-scrim absolute inset-0 flex items-end bg-black/60" @click.self="showMenu = false">
<div role="dialog" aria-modal="true" aria-label="메뉴" class="x-sheet max-h-[92dvh] w-full overflow-y-auto rounded-t-(--x-radius-lg) bg-(--x-card-muted) px-4 pb-24 pt-3">
<div class="x-sheet-handle" aria-hidden="true" />
<div class="flex h-11 items-center justify-between">
<strong class="whitespace-nowrap text-[16px]">메뉴</strong>
<Button variant="outline" aria-label="닫기" class="h-10 w-10 shrink-0 rounded-full border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)" @click="showMenu = false"><X :size="16" /></Button>
</div>
<div class="flex gap-2 pt-2">
<Button as="a" href="#mo-22" variant="outline" class="h-11 flex-1 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-chip) text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">로그인</Button>
<Button as="a" href="#mo-22" class="h-11 flex-1 justify-center whitespace-nowrap rounded-xl border border-(--x-brand)/60 bg-transparent font-bold text-(--x-brand)">가입하기</Button>
</div>
<Button as="a" href="#mo-06" class="mt-2 flex h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-(--x-brand)/60 bg-transparent font-bold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90"><Sparkles :size="16" />AI에게 제작 맡기기</Button>
<nav class="mt-3">
<details open>
<summary class="flex min-h-[52px] cursor-pointer list-none items-center gap-3 rounded-xl px-2 text-[14px] font-semibold hover:bg-(--x-elevated)"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><House :size="18" /></span><span class="flex-1">스튜디오</span><ChevronDown :size="18" class="menu-chev shrink-0 text-(--x-text-dim)" /></summary>
<div class="menu-sub space-y-0.5 pb-2 pl-12 pr-1">
<a href="#mo-03" class="flex h-12 items-center gap-3 rounded-xl px-3 text-[14px] text-(--x-text) no-underline hover:bg-(--x-chip) active:bg-(--x-border)"><Clapperboard :size="18" class="shrink-0 text-(--x-text-2)" /><span class="flex-1">작품 만들기</span><ChevronRight :size="16" class="shrink-0 text-(--x-disabled)" /></a>
<a href="#mo-41" class="flex h-12 items-center gap-3 rounded-xl px-3 text-[14px] text-(--x-text) no-underline hover:bg-(--x-chip) active:bg-(--x-border)"><LayoutGrid :size="18" class="shrink-0 text-(--x-text-2)" /><span class="flex-1">Flex Board</span><ChevronRight :size="16" class="shrink-0 text-(--x-disabled)" /></a>
<a href="#mo-42" class="flex h-12 items-center gap-3 rounded-xl px-3 text-[14px] text-(--x-text) no-underline hover:bg-(--x-chip) active:bg-(--x-border)"><Box :size="18" class="shrink-0 text-(--x-text-2)" /><span class="flex-1">Blocking Board</span><ChevronRight :size="16" class="shrink-0 text-(--x-disabled)" /></a>
<a href="#mo-04" class="flex h-12 items-center gap-3 rounded-xl px-3 text-[14px] text-(--x-text) no-underline hover:bg-(--x-chip) active:bg-(--x-border)"><Orbit :size="18" class="shrink-0 text-(--x-text-2)" /><span class="flex-1">Turn</span><ChevronRight :size="16" class="shrink-0 text-(--x-disabled)" /></a>
</div>
</details>
<a href="#mo-05" class="flex min-h-[52px] items-center gap-3 rounded-xl px-2 text-[14px] font-semibold text-(--x-text) no-underline hover:bg-(--x-elevated)"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><ImageIcon :size="18" /></span><span class="flex-1">이미지</span><ChevronRight :size="18" class="shrink-0 text-(--x-text-dim)" /></a>
<a href="#mo-06" class="flex min-h-[52px] items-center gap-3 rounded-xl px-2 text-[14px] font-semibold text-(--x-text) no-underline hover:bg-(--x-elevated)"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><Film :size="18" /></span><span class="flex-1">영상</span><ChevronRight :size="18" class="shrink-0 text-(--x-text-dim)" /></a>
<a href="#mo-10" class="flex min-h-[52px] items-center gap-3 rounded-xl px-2 text-[14px] font-semibold text-(--x-text) no-underline hover:bg-(--x-elevated)"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><AudioLines :size="18" /></span><span class="flex-1">오디오</span><ChevronRight :size="18" class="shrink-0 text-(--x-text-dim)" /></a>
<a href="#mo-30" class="flex min-h-[52px] items-center gap-3 rounded-xl px-2 text-[14px] font-semibold text-(--x-text) no-underline hover:bg-(--x-elevated)"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><Users :size="18" /></span><span class="flex-1">커뮤니티</span><ChevronRight :size="18" class="shrink-0 text-(--x-text-dim)" /></a>
</nav>
<div class="mt-3 grid grid-cols-2 gap-2 border-t border-(--x-chip) pt-4">
<a href="#mo-11" class="flex h-[52px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-[14px] font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><FolderOpen :size="18" class="shrink-0 text-(--x-text-2)" />프로젝트</a>
<a href="#mo-12" class="flex h-[52px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-[14px] font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><CreditCard :size="18" class="shrink-0 text-(--x-text-2)" />요금제</a>
<a href="https://hub.xconda.ai" target="_blank" rel="noopener" class="flex h-[52px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-[14px] font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><Library :size="18" aria-hidden="true" class="shrink-0 text-(--x-text-2)" />허브</a>
<a href="#mo-06" class="flex h-[52px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-[14px] font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><Sparkles :size="18" class="shrink-0 text-(--x-text-2)" />무료 체험</a>
<a href="#mo-45" class="flex h-[52px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-[14px] font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><Building2 :size="18" class="shrink-0 text-(--x-text-2)" />워크스페이스</a>
<a href="#mo-43" class="flex h-[52px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-[14px] font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><Blocks :size="18" class="shrink-0 text-(--x-text-2)" />MCP 안내</a>
<a href="#mo-46" class="flex h-[52px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-[14px] font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><Building2 :size="18" class="shrink-0 text-(--x-text-2)" />이용 신청</a>
</div>
<button type="button" class="mt-2 flex min-h-[52px] w-full items-center gap-3 rounded-xl px-2 text-left text-[14px] font-semibold text-(--x-text) hover:bg-(--x-elevated)" @click="openLang"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><Globe :size="18" /></span><span class="flex-1">언어</span><span class="text-[13px] font-normal text-(--x-text-3)">한국어</span><ChevronRight :size="18" class="shrink-0 text-(--x-text-dim)" /></button>
<div class="flex justify-center gap-5 pt-4">
<a href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" class="py-1 text-[13px] text-(--x-text-3) no-underline">이용약관</a>
<a href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" class="py-1 text-[13px] text-(--x-text-3) no-underline">개인정보 처리방침</a>
</div>
</div>
</div>
</div>
<PublicCutLightbox v-model="playingCut" />
</section>
</template>

<style scoped>
.menu-chev { transition: transform .18s ease; }
details[open] > summary .menu-chev { transform: rotate(180deg); }
details[open] > .menu-sub { animation: menu-sub-in .18s ease; }
@keyframes menu-sub-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .menu-chev { transition: none; }
  details[open] > .menu-sub { animation: none; }
}
</style>
