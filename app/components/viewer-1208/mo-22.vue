<!-- 22 모바일 · 가입 창(가입 후 영상 만들기로) (PC 02 기반) — Figma 1:107 · static mock UI (no logic, no API). Text kept exactly as designed. PC top bar is not copied: mobile entry is the menu (mo-02 pattern); signup modal is a bottom sheet. -->
<script setup>
import { ref } from 'vue'
import { Menu, Play, X } from '@lucide/vue'
import hero0 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'
const showSignup = ref(true)
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
const playingCut = ref(null)
const heroCut = { title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', poster: hero0 }
</script>
<template>
<section id="mo-22" class="screen" data-title="22 모바일 · 가입 창(가입 후 영상 만들기로) (PC 02 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="relative mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<a href="#mo-01" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-[22px] w-[104px] shrink-0 object-cover" loading="eager" decoding="async"></a>
<span class="flex-1" />
<Button as="a" href="#mo-22" variant="outline" class="h-10 shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">로그인</Button>
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
</header>
<main class="px-4 pb-6 pt-4">
<p class="mb-1.5 text-[13px] text-(--x-text-3)">AI로 영상 한 컷부터 작품까지</p>
<h1 class="mb-4 text-[20px] font-extrabold tracking-[-0.3px]">무엇부터 만들까요?</h1>
<div class="flex flex-col gap-2">
<Button @click="showSignup = true" variant="ghost" class="flex h-auto min-h-[78px] w-full items-center gap-3 whitespace-normal rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-3 text-left text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)"><span class="min-w-0 flex-1"><strong class="text-sm">AI에게 제작 맡기기</strong></span><span aria-hidden="true" class="faq-chevron shrink-0">›</span></Button>
<Button @click="showSignup = true" variant="ghost" class="flex h-auto min-h-[78px] w-full items-center gap-3 whitespace-normal rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-3 text-left text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)"><span class="min-w-0 flex-1"><strong class="text-sm">영상 한 컷 만들기</strong><br><span class="text-[13px] font-normal text-(--x-text-3)">참조 이미지와 설명으로 바로 생성</span></span><span aria-hidden="true" class="faq-chevron shrink-0">›</span></Button>
<Button @click="showSignup = true" variant="ghost" class="flex h-auto min-h-[78px] w-full items-center gap-3 whitespace-normal rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-3 text-left text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)"><span class="min-w-0 flex-1"><strong class="text-sm">작품 시작하기</strong><br><span class="text-[13px] font-normal text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</span></span><span aria-hidden="true" class="faq-chevron shrink-0">›</span></Button>
<Button @click="showSignup = true" variant="ghost" class="flex h-auto min-h-[78px] w-full items-center gap-3 whitespace-normal rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-3 text-left text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)"><span class="min-w-0 flex-1"><strong class="text-sm">이미지 만들기</strong></span><span aria-hidden="true" class="faq-chevron shrink-0">›</span></Button>
</div>
<p class="mb-4 mt-3 text-[13px] text-(--x-text-3)">만들기는 가입 후 바로 이어져요.</p>
<Card class="gap-0 overflow-hidden rounded-2xl border-(--x-border) bg-(--x-card-muted) p-0 text-(--x-text) shadow-none">
<div class="relative">
<button type="button" aria-label="Division 0 영상 재생" class="block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><img :src="hero0" alt="Division 0 장면" class="h-[200px] w-full object-cover" draggable="false" loading="lazy" decoding="async"></button>
<span class="pointer-events-none absolute left-2.5 top-2.5 rounded bg-black/60 px-2 py-1 text-xs text-white">방송급 웹드라마</span>
<button type="button" aria-label="Division 0 영상 재생" class="absolute left-1/2 top-1/2 flex h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><Play :size="20" /></button>
</div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-3"><strong class="text-[14px]">Division 0</strong><span class="flex-1" /><Button variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[13px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)" @click="playingCut = heroCut">예시 보기</Button></div>
<p class="mb-3 mt-1 text-[13px] text-(--x-text-3)">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
<p class="mb-1 text-[13px] font-bold">이 컷의 설명</p>
<p class="m-0 text-[13px] leading-relaxed text-(--x-text-soft)">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서</p>
</CardContent>
</Card>
<div class="mt-5 flex items-center gap-2">
<Button as="a" href="#mo-30" variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[13px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">커뮤니티 갤러리 →</Button>
<span class="flex-1" />
<Button as="a" href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" variant="ghost" class="h-10 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text) hover:bg-transparent hover:text-(--x-text)">이용약관</Button>
<Button as="a" href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" variant="ghost" class="h-10 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text) hover:bg-transparent hover:text-(--x-text)">개인정보 처리방침</Button>
</div>
<p class="mt-4 text-[13px] leading-relaxed text-(--x-text-3)">Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee ·</p>
</main>
<div v-show="showSignup" @click.self="showSignup = false" class="x-scrim absolute inset-0 flex items-end bg-black/60">
<div role="dialog" aria-modal="true" aria-label="가입하고 시작하기" class="x-sheet w-full rounded-t-(--x-radius-lg) bg-(--x-card-muted) px-4 pb-6 pt-3">
<div class="x-sheet-handle" aria-hidden="true" />
<div class="flex items-start gap-3">
<strong class="whitespace-nowrap text-[16px]">가입하고 시작하기</strong>
<span class="flex-1" />
<Button @click="showSignup = false" variant="outline" aria-label="닫기" class="h-[41px] w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><X :size="15" /></Button>
</div>
<p class="mb-0 mt-3 text-[13px] text-(--x-text-3)">가입하면 고른 화면으로 바로 돌아가요.</p>
<p class="mb-0 mt-1.5 text-[13px] text-(--x-text-3)">웰컴 크레딧 지급은 현재 중단됐어요. 재개되면 공지로 알려 드려요.</p>
<div class="mt-5 flex flex-col gap-2">
<Button as="a" href="#mo-23" class="h-[41px] w-full justify-center whitespace-nowrap bg-(--x-brand) text-[14px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">가입하고 계속</Button>
<Button as="a" href="#mo-22" variant="outline" class="h-[41px] w-full justify-center whitespace-nowrap border-(--x-border) bg-(--x-chip) text-[14px] text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">이미 계정이 있어요</Button>
</div>
<p class="mb-0 mt-4 text-center text-[12px] text-(--x-text-3)">이용약관 · 개인정보 처리방침</p>
</div>
</div>
</div>
<PublicCutLightbox v-model="playingCut" />
</section>
</template>
