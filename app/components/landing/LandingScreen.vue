<!-- 랜딩(로그인 전) — 01 PC/태블릿 · mo-01 모바일
     viewer-1208 래퍼(section 껍데기 유지)가 device prop으로 이 본문을 고른다.
     기기별 헤더·푸터·제목은 원문 그대로 보존했고, 진입 카드는
     blocks/StartCardGrid, 히어로 공개 컷은 blocks/HeroCutCard 공통 블록이다.
     (홈 lists/HomeScreen.vue와 같은 진입 카드 블록을 공유한다) -->
<script setup>
import { Globe, Play } from '@lucide/vue'
import BlocksHeroCutCard from '~/components/blocks/HeroCutCard.vue'
import BlocksStartCardGrid from '~/components/blocks/StartCardGrid.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// 공통 블록 데이터 (docs/common-blocks.md) — 마크업 대신 데이터만 둔다.
// F8: 시작 행동은 '영상 한 컷 만들기' 하나를 주 버튼으로, 나머지 3개는 보조 카드
const pcStartCards = [
  { icon: 'sparkles', title: 'AI 제작 맡기기', description: '견적 확인 후 바로 생성', href: '#screen-13', riseIndex: 3 },
  { icon: 'pencil', title: '작품 시작하기', description: '시나리오부터 컷까지', href: '#screen-06', riseIndex: 4 },
  { icon: 'image', title: '이미지 만들기', description: '설명과 참조 이미지로', href: '#screen-10', riseIndex: 5 },
]
const taStartCards = [
  { title: 'AI 제작 맡기기', description: '말로 맡기면 계획과 견적부터 보여줘요', href: '#screen-ta-13', riseIndex: 1, linkClass: 'x-rise x-lift block min-w-0 flex-1 cursor-pointer', cardClass: 'gap-1 h-[76px] px-4 py-3.5' },
  { title: '영상 한 컷 만들기', description: '참조 이미지와 설명으로 바로 생성', href: '#screen-ta-13', riseIndex: 2, linkClass: 'x-rise x-lift block min-w-0 flex-1 cursor-pointer', cardClass: 'gap-1 h-[76px] px-4 py-3.5' },
  { title: '작품 시작하기', description: '시나리오부터 컷까지, 스튜디오에서', href: '#screen-ta-06', riseIndex: 3, linkClass: 'x-rise x-lift block cursor-pointer', cardClass: 'gap-1 h-[76px] w-full px-4 py-3.5' },
  { title: '이미지 만들기', description: '설명과 참조 이미지로 바로 생성', href: '#screen-ta-10', riseIndex: 4, linkClass: 'x-rise x-lift block cursor-pointer', cardClass: 'gap-1 h-[76px] px-4 py-3.5' },
]
const moStartCards = [
  { icon: 'play', title: '영상 한 컷 만들기', description: '참조 이미지와 설명으로 바로 생성', href: '#mo-02', buttonClass: 'mb-2.5 mt-6 flex h-auto min-h-[52px] w-full items-center justify-start gap-3 whitespace-normal px-4 py-3 text-left font-bold', iconWrapClass: 'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/10', descriptionClass: 'text-(length:--x-text-sm) font-normal opacity-75' },
  { icon: 'pencil', title: '작품 시작하기', description: '시나리오부터 컷까지, 스튜디오에서', href: '#mo-02', buttonVariant: 'outline', buttonClass: 'mb-2.5 flex h-auto min-h-[52px] w-full items-center justify-start gap-3 whitespace-normal bg-(--x-card) px-4 py-3 text-left text-(--x-text)', iconWrapClass: 'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--x-hover)', descriptionClass: 'text-(length:--x-text-sm) font-normal text-(--x-text-3)' },
  { icon: 'image', title: '이미지 만들기', href: '#mo-10', buttonVariant: 'outline', buttonClass: 'flex min-h-[52px] w-full items-center justify-start gap-3 whitespace-normal bg-(--x-card) px-4 py-3 text-left text-(length:--x-text-sm) text-(--x-text)', iconWrapClass: 'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--x-hover)' },
]
</script>

<template>
  
  <XHeader device="pc" class="mx-auto w-full max-w-[1280px] gap-1">
    <a href="#screen-01" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="mr-6 shrink-0" loading="eager" decoding="async"></a>
    <XButton as="a" href="#screen-06" variant="outline" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-10" variant="outline" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-13" variant="outline" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-17" variant="outline" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-45" variant="ghost" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="#screen-24" variant="ghost" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">가이드</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">허브</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-01" variant="outline" class="ml-2 h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" aria-label="KO 언어 선택"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-02" variant="outline" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">로그인</XButton>
    <XButton as="a" href="#screen-02" variant="outline" class="h-8 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold text-(--x-text)">가입하고 시작하기</XButton>
  </XHeader>

  <main class="landing-hero mx-auto flex w-full max-w-[1280px] flex-1 items-center gap-12 px-10 py-8">
    <div class="landing-hero-left flex w-[520px] shrink-0 flex-col">
      <p class="x-eyebrow x-rise" style="--i:0">AI로 영상 한 컷부터 작품까지</p>
      <h1 class="x-display x-rise mt-2" style="--i:1">무엇부터 만들까요?</h1>
      <XButton as="a" href="#screen-13" class="x-rise mt-8 h-14 w-full justify-center gap-2 text-(length:--x-text-base) font-bold" style="--i:2"><Play :size="18" aria-hidden="true" />영상 한 컷 만들기</XButton>
      <p class="x-aux mt-2">참조 이미지와 설명으로 바로 생성</p>
      <BlocksStartCardGrid variant="icon" :items="pcStartCards" grid-class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3" card-class="x-rise x-lift flex h-full min-h-[72px] flex-row items-center justify-start gap-3 px-4 py-3 text-left" title-class="text-(length:--x-text-sm) font-semibold" description-class="mt-0.5 text-(length:--x-text-xs) leading-snug text-(--x-text-3)" />
      <p class="x-aux x-rise pt-5" style="--i:6">만들기는 가입 후 바로 이어져요.</p>
    </div>

    <div class="landing-hero-right x-rise min-w-0 flex-1" style="--i:2">
      <BlocksHeroCutCard device="pc" />
    </div>
  </main>

  <XFooter variant="plain">
  <div class="mx-auto flex w-full max-w-[1280px] items-center gap-2 border-t border-(--x-border) px-10 pt-4">
    <XButton as="a" href="#screen-22" variant="outline" class="h-8 w-auto whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티 갤러리 →</XButton>
    <div class="flex-1" />
    <XButton as="a" href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" variant="ghost" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용약관</XButton>
    <XButton as="a" href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" variant="ghost" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">개인정보 처리방침</XButton>
  </div>
  <p class="mx-auto w-full max-w-[1280px] px-10 pt-3 pb-5 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee · 사업자등록번호 480-88-03079 · 통신판매업 2026-광주동구-0289<br>전남광주통합특별시 동구 충장로 69-12, 2층 (충장로3가) (61482) · +82-70-8095-2302 · cubeberry@cuberry.kr · 업무 시간 10:00~17:00(한국 시간)<br>Xconda는 주식회사 큐브베리가 개발·운영합니다.</p>
  </XFooter>

</template>
