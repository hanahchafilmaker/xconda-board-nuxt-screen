<!-- 01 모바일 · S-00 홈(로그인 전) — source: parts/screens-mo-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { Image as ImageIcon, Menu, Pencil, Play } from '@lucide/vue'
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
const { emblaRef, selectedIndex, scrollSnaps, scrollTo, onDragPointerDown, onDragClickCapture } = useCutCarousel()
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
const playingCut = ref(null)
const heroCut = { title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', poster: hero0 }
const playCut = (slide) => { playingCut.value = { title: slide.title, sub: slide.sub, poster: slide.img } }
</script>

<template>
<section id="mo-01" class="screen" data-title="01 모바일 · S-00 홈(로그인 전)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex h-14 items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-4">
<a href="#mo-01" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-[22px] w-[104px] shrink-0 object-contain object-left" loading="eager" decoding="async"></a>
<span class="flex-1" />
<Button as="a" href="#mo-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">로그인</Button>
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴 열기" class="h-9 w-9 shrink-0 border-(--x-border) bg-transparent px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
</header>
<main class="px-5 pb-6 pt-6">
<p class="mb-0 text-[13px] text-(--x-text-3)">AI로 영상 한 컷부터 작품까지</p>
<h1 class="mb-0 mt-1 text-[24px] font-bold tracking-[-0.3px]">무엇부터 만들까요?</h1>
<Button as="a" href="#mo-22" class="mb-2.5 mt-6 flex h-auto min-h-[52px] w-full items-center justify-start gap-3 whitespace-normal rounded-xl bg-(--x-brand) px-4 py-3 text-left font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90"><span aria-hidden="true" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/10"><Play :size="18" /></span><span><strong class="text-[14px]">영상 한 컷 만들기</strong><br><span class="text-[13px] font-normal opacity-75">참조 이미지와 설명으로 바로 생성</span></span></Button>
<Button as="a" href="#mo-22" variant="outline" class="mb-2.5 flex h-auto min-h-[52px] w-full items-center justify-start gap-3 whitespace-normal rounded-xl border-(--x-border) bg-(--x-card) px-4 py-3 text-left text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><span aria-hidden="true" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--x-hover)"><Pencil :size="18" /></span><span><strong class="text-[14px]">작품 시작하기</strong><br><span class="text-[13px] font-normal text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</span></span></Button>
<Button as="a" href="#mo-05" variant="outline" class="flex min-h-[52px] w-full items-center justify-start gap-3 whitespace-normal rounded-xl border-(--x-border) bg-(--x-card) px-4 py-3 text-left text-[14px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><span aria-hidden="true" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--x-hover)"><ImageIcon :size="18" /></span><span>이미지 만들기</span></Button>
<div class="mb-0 mt-7 flex items-baseline justify-between">
<h2 class="text-base font-bold">Xconda로 만든 웹드라마</h2>
<span class="whitespace-nowrap text-[13px] text-(--x-text-3)">공개 컷</span>
</div>
<Card class="mt-2.5 gap-0 overflow-hidden rounded-lg border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<div class="relative h-[206px] overflow-hidden rounded-none border-0"><button type="button" aria-label="Division 0 영상 재생" class="block h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><img :src="hero0" alt="Division 0 장면" class="h-full w-full object-cover" draggable="false" loading="eager" decoding="async"></button><span class="pointer-events-none absolute left-2.5 top-2.5 rounded-full border border-(--x-border) bg-(--x-chip) px-2 py-0.5 text-xs text-(--x-text)">방송급 웹드라마</span><button type="button" aria-label="Division 0 영상 재생" class="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><Play :size="20" /></button></div>
<CardContent class="px-[16px] pb-3 pt-3">
<strong class="text-[14px]">Division 0</strong>
<p class="mb-2.5 mt-0 text-[13px] text-(--x-text-3)">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
<Button variant="outline" class="h-10 w-full justify-center whitespace-nowrap border-(--x-border) bg-transparent text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)" @click="playingCut = heroCut">▶&nbsp; 예시 보기</Button>
</CardContent>
</Card>
<div ref="emblaRef" class="mt-3 overflow-hidden" @pointerdown="onDragPointerDown" @click.capture="onDragClickCapture">
<div class="flex gap-2.5 pb-1">
<button v-for="slide in cutSlides" :key="slide.title" type="button" :aria-label="`${slide.title} 영상 재생`" class="w-[150px] shrink-0 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playCut(slide)">
<img :src="slide.img" :alt="slide.alt" class="block h-[83px] w-full object-cover" draggable="false" loading="lazy" decoding="async">
<p class="mb-0 mt-1.5 text-[13px] font-bold">{{ slide.title }}</p>
<p class="mb-0 mt-0.5 text-xs text-(--x-text-3)">{{ slide.sub }}</p>
</button>
<a href="#mo-30" class="flex w-[110px] shrink-0 items-center justify-center whitespace-nowrap text-[13px] text-(--x-text) no-underline">더 보기 →</a>
</div>
</div>
<div class="mt-2 flex justify-center gap-1.5">
<button v-for="(_, i) in scrollSnaps" :key="i" type="button" aria-label="슬라이드로 이동" class="flex h-6 items-center justify-center border-0 bg-transparent p-0" :class="i === selectedIndex ? 'w-8' : 'w-6'" @click="scrollTo(i)"><span class="block h-1.5 rounded-full transition-[width,background-color]" :class="i === selectedIndex ? 'w-4 bg-(--x-brand)' : 'w-1.5 bg-(--x-border-strong)'" /></button>
</div>
</main>
<footer class="mt-auto px-4 pb-6 pt-3.5 text-center">
<div class="mb-0 flex justify-center gap-4">
<Button as="a" href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" variant="ghost" class="h-8 p-0 text-[13px] text-(--x-text) hover:bg-transparent hover:text-(--x-text)">이용약관</Button>
<Button as="a" href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" variant="ghost" class="h-8 p-0 text-[13px] text-(--x-text) hover:bg-transparent hover:text-(--x-text)">개인정보 처리방침</Button>
</div>
<p class="m-0 text-xs leading-7 text-(--x-text-3)">주식회사 큐브베리 · 대표 Jin Seo Lee · 사업자등록번호 480-88-03079<br>전남광주통합특별시 동구 충장로 69-12, 2층 (충장로3가) (61482) · +82-70-8095-2302 · cubeberry@cuberry.kr · 업무 시간 10:00~17:00(한국 시간)</p>
</footer>
</div>
<PublicCutLightbox v-model="playingCut" />
</section>
</template>
