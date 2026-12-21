<!-- 랜딩(로그인 전) — 01 PC/태블릿 · mo-01 모바일
     viewer-1208 래퍼(section 껍데기 유지)가 device prop으로 이 본문을 고른다.
     기기별 헤더·푸터·제목은 원문 그대로 보존했고, 진입 카드는
     blocks/StartCardGrid, 히어로 공개 컷은 blocks/HeroCutCard 공통 블록이다.
     (홈 lists/HomeScreen.vue와 같은 진입 카드 블록을 공유한다) -->
<script setup>
import { Play } from '@lucide/vue'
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
</script>

<template>
  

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


</template>
