<!-- 요금·결제 모바일 (mo-12·29·38) 겉틀(헤더·메뉴)만 둔다. 본문은 PricingPage 하나를 PC·태블릿·모바일이 같이 쓴다. -->
<script setup>
import { Clapperboard, Ellipsis, Folder, House, Image as ImageIcon } from '@lucide/vue'
import PricingPage from '~/components/PricingPage.vue'

defineProps({
  state: { type: String, required: true }, // 'pricing' | 'checkout' | 'pay-failed'
})
</script>

<template>
<XHeader device="mo" class="h-[72px] gap-2 border-(--x-elevated)">
<XButton as="a" href="#mo-05" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 text-(length:--x-text-xl) text-(--x-text) hover:bg-(--x-elevated)">‹</XButton>
<strong class="ml-2 whitespace-nowrap text-(length:--x-text-sm)">요금제</strong>
<span class="flex-1" />
<XChip class="px-3 py-1.5 text-(length:--x-text-sm)"><XCreditBadge variant="balance" /></XChip>
</XHeader>
<main class="x-page-mo pb-10 pt-6">
<PricingPage device="mo" :state="state" />
</main>
<nav aria-label="하단 메뉴" class="flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><House :size="18" /></span>스튜디오</XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><ImageIcon :size="18" /></span>이미지</XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><Clapperboard :size="18" /></span>영상</XButton>
<XButton as="a" href="#mo-18" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><Folder :size="18" /></span>프로젝트</XButton>
<XButton as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-(length:--x-text-xl) leading-none"><Ellipsis :size="18" /></span>더보기</XButton>
</nav>
</template>
