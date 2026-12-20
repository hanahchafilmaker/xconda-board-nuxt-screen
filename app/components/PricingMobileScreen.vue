<!-- 요금·결제 모바일 화면 (mo-12·29·38) — PricingScreen에서 분리 (5단계 lint 클릭 상한).
     상태·데이터는 usePricingState/app/data/pricing 공통, 본문 마크업은 원문 그대로. -->
<script setup>
import { ref } from 'vue'
import { Clapperboard, Ellipsis, Folder, House, Image as ImageIcon, Menu } from '@lucide/vue'
import { usePricingState } from '~/composables/usePricingState'

const props = defineProps({
  state: { type: String, required: true }, // 'pricing' | 'checkout' | 'pay-failed'
})
const wsTab = ref('org')
const { planTab, recommended, billing, plans, packs, fmt, secs, showPay, showFail, payMode, selected, payAmount, renewDate, openPay } = usePricingState(props.state)
// 조직 구독 워크스페이스 인원 (비교표 기준, 조직 요금제 탭)
const orgSeats = { Lite: 1, Plus: 3, Pro: 5, Studio: 10, Max: 20 }
</script>

<template>
  <template v-if="state === 'pricing'">
<XHeader device="mo" class="h-[72px] gap-2 border-(--x-elevated)">
<XButton as="a" href="#mo-05" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 text-(length:--x-text-xl) text-(--x-text) hover:bg-(--x-elevated)">‹</XButton>
<strong class="ml-2 whitespace-nowrap text-(length:--x-text-sm)">요금제</strong>
<span class="flex-1" />
<XChip class="px-3 py-1.5 text-(length:--x-text-sm)"><XCreditBadge variant="balance" /></XChip>
</XHeader>
<main class="x-page-mo pb-10 pt-6">
<p class="x-eyebrow">요금제</p>
<h1 class="x-h1 mb-2 mt-2">모든 기능을 하나의 구독으로</h1>
<p class="x-subtitle mb-6">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
<div role="tablist" aria-label="요금제 종류" class="mb-3.5 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<XButton variant="outline" role="tab" :aria-selected="planTab === 'sub'" @click="planTab = 'sub'" class="h-11 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm)" :class="planTab === 'sub' ? 'border-(--x-brand) bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">구독</XButton>
<XButton variant="outline" role="tab" :aria-selected="planTab === 'pack'" @click="planTab = 'pack'" class="h-11 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm)" :class="planTab === 'pack' ? 'border-(--x-brand) bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">크레딧 팩</XButton>
<XButton variant="outline" role="tab" :aria-selected="planTab === 'org'" @click="planTab = 'org'" class="h-11 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm)" :class="planTab === 'org' ? 'border-(--x-brand) bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">조직 요금제</XButton>
</div>
<div role="tablist" aria-label="결제 주기" class="mb-4 flex w-full gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<XButton role="tab" :aria-selected="billing === 'monthly'" @click="billing = 'monthly'" class="h-11 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm)" :class="billing === 'monthly' ? 'border border-(--x-border-strong) bg-(--x-chip) font-bold text-(--x-text-strong)' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">월간 결제</XButton>
<XButton role="tab" :aria-selected="billing === 'yearly'" @click="billing = 'yearly'" class="h-11 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm)" :class="billing === 'yearly' ? 'border border-(--x-border-strong) bg-(--x-chip) font-bold text-(--x-text-strong)' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">연간 결제</XButton>
</div>
<p class="mb-4 text-(length:--x-text-sm) text-(--x-text-2)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</p>
<div v-show="planTab === 'sub'">
<PlanCalculator v-model:recommended="recommended" class="mb-4" />
<XCard v-for="p in plans" :key="p.name" class="mb-4 gap-0 rounded-2xl p-5 shadow-none" :class="[p.popular ? 'border-(--x-brand)' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
<CardHeader class="gap-0 p-0">
<div class="flex items-center justify-between"><CardTitle class="text-(length:--x-text-xl) font-bold">{{ p.name }}</CardTitle><XChip active v-if="p.popular" class="px-2.5 py-0.5 text-(length:--x-text-xs) font-bold">가장 많이 고름</XChip></div>
</CardHeader>
<CardContent class="p-0">
<p class="mt-1"><strong class="text-[32px] font-extrabold tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }}</strong> <span class="text-(length:--x-text-sm) text-(--x-text-2)">{{ billing === 'yearly' ? '/년' : '/월' }}</span></p>
<p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">부가세 포함</p>
<p class="mb-4 mt-2 text-(length:--x-text-sm)"><strong>매달 {{ fmt(p.credits) }} 크레딧</strong></p>
<div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">Seedance 2.5 · 480p</span><strong class="whitespace-nowrap text-(length:--x-text-sm)">약 {{ fmt(secs(p.credits, 41)) }}초</strong></div>
<div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">Seedance 2.5 · 720p</span><strong class="whitespace-nowrap text-(length:--x-text-sm)">약 {{ fmt(secs(p.credits, 92)) }}초</strong></div>
<div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">Seedance 2.5 · 1080p</span><strong class="whitespace-nowrap text-(length:--x-text-sm)">약 {{ fmt(secs(p.credits, 226)) }}초</strong></div>
<UButton href="#mo-21" block :color="p.popular ? 'primary' : 'neutral'" class="mt-5 h-12 w-full whitespace-nowrap rounded-(--x-radius-lg) text-(length:--x-text-sm) font-bold" :class="p.popular ? 'bg-(--x-brand) text-black [&_*]:text-black hover:bg-(--x-brand)/90' : 'bg-(--x-elevated) text-(--x-text) [&_*]:text-(--x-text)'">{{ p.name }} 시작하기</UButton>
</CardContent>
</XCard>
</div>
<div v-show="planTab === 'org'">
<XCard v-for="p in plans" :key="'org-' + p.name" class="mb-4 gap-0 rounded-2xl p-5 shadow-none border-(--x-border)">
<CardHeader class="gap-0 p-0">
<div class="flex items-center justify-between"><CardTitle class="text-(length:--x-text-xl) font-bold">{{ p.name }}</CardTitle><span class="x-eyebrow">워크스페이스 {{ orgSeats[p.name] }}명</span></div>
</CardHeader>
<CardContent class="p-0">
<p class="mt-1"><strong class="text-[32px] font-extrabold tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(p.price * 12) }}</strong> <span class="text-(length:--x-text-sm) text-(--x-text-2)">/년 · 연 1회 일시불</span></p>
<p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">부가세 포함 · 월 요금 × 12</p>
<p class="mb-4 mt-2 text-(length:--x-text-sm)"><strong>매달 {{ fmt(p.credits) }} 크레딧 지급 (지급일부터 1년)</strong></p>
<XButton as="a" href="#mo-21" class="mt-5 h-12 w-full whitespace-nowrap rounded-(--x-radius-lg) border border-(--x-border-strong) bg-(--x-elevated) text-(length:--x-text-sm) font-bold text-(--x-text) hover:bg-(--x-hover)">조직 연간 결제</XButton>
</CardContent>
</XCard>
</div>
<div v-show="planTab === 'pack'">
<XCard v-for="p in packs" :key="p.name" class="mb-4 gap-0 rounded-2xl p-5 shadow-none">
<CardHeader class="gap-0 p-0"><CardTitle class="text-(length:--x-text-xl) font-bold">{{ p.name }}</CardTitle></CardHeader>
<CardContent class="p-0">
<p class="mt-1"><strong class="text-[32px] font-extrabold tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(p.price) }}</strong></p>
<p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">부가세 포함</p>
<p class="mb-4 mt-2 text-(length:--x-text-sm)"><strong>{{ fmt(p.credits) }} 크레딧</strong></p>
<div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">Seedance 2.5 · 1080p</span><strong class="whitespace-nowrap text-(length:--x-text-sm)">약 {{ fmt(secs(p.credits, 226)) }}초</strong></div>
<UButton href="#mo-21" block color="neutral" class="mt-5 h-12 w-full whitespace-nowrap rounded-(--x-radius-lg) text-(length:--x-text-sm) font-bold text-(--x-text)">구매하기</UButton>
</CardContent>
</XCard>
<p class="mb-6 text-(length:--x-text-sm) leading-[1.6] text-(--x-text-2)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
</div>

<p class="mb-1 text-(length:--x-text-sm) leading-[1.6] text-(--x-text-2)">예상치예요. 실제 차감은 생성 화면에 표시돼요.</p>
<p class="mb-6 text-(length:--x-text-sm)">개인 구독은 매월 자동 결제돼요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요</p>

<h2 class="x-h2 mb-1">워크스페이스</h2>
<p class="mb-2.5 text-(length:--x-text-sm) text-(--x-text-soft)">팀과 함께 쓰는 작업 공간이에요. 조직 구독과 Enterprise에서 써요.</p>
<div role="tablist" aria-label="워크스페이스 종류" class="mb-3 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<XButton variant="outline" role="tab" :aria-selected="wsTab === 'personal'" @click="wsTab = 'personal'" class="h-10 w-[100px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm)" :class="wsTab === 'personal' ? 'border-(--x-brand) bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">개인</XButton>
<XButton variant="outline" role="tab" :aria-selected="wsTab === 'org'" @click="wsTab = 'org'" class="h-10 w-[100px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm)" :class="wsTab === 'org' ? 'border-(--x-brand) bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">조직</XButton>
<XButton variant="outline" role="tab" :aria-selected="wsTab === 'ent'" @click="wsTab = 'ent'" class="h-10 w-[140px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm)" :class="wsTab === 'ent' ? 'border-(--x-brand) bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">Enterprise</XButton>
</div>
<XCard v-show="wsTab === 'org'" class="mb-6 gap-0 p-5 shadow-none">
<CardContent class="p-0">
<p class="mb-1 text-(length:--x-text-sm) text-(--x-text-2)">조직 구독 연간 계약 · 연 1회 일시불</p>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">워크스페이스 인원(본인 포함)</span><strong class="text-right text-(length:--x-text-sm)">Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">멤버 초대</span><strong class="whitespace-nowrap text-right text-(length:--x-text-sm)">Plus 이상</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">조직 프로젝트별 크레딧 배분·회수</span><strong class="text-(length:--x-text-sm)">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">조직 프로젝트 예산 요청·승인</span><strong class="text-(length:--x-text-sm)">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">내 크레딧을 워크스페이스로 옮기기</span><strong class="text-(length:--x-text-sm)">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">만료 예정 크레딧 확인·7일 전 알림</span><strong class="text-(length:--x-text-sm)">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">크레딧 추가 요청</span><strong class="text-(length:--x-text-sm) text-(--x-text-2)">✕</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">크레딧 기한</span><strong class="whitespace-nowrap text-right text-(length:--x-text-sm)">지급일부터 1년</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">가격</span><strong class="text-right text-(length:--x-text-sm)">플랜별 월 요금 × 12 / 년(연 1회 일시불)</strong></div>
</CardContent>
</XCard>
<XCard v-show="wsTab === 'personal'" class="mb-6 gap-0 p-5 shadow-none">
<CardContent class="p-0">
<p class="mb-1 text-(length:--x-text-sm) text-(--x-text-2)">개인 구독 · 매월 자동 결제</p>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">워크스페이스</span><strong class="text-right text-(length:--x-text-sm)">없음</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">멤버 초대</span><strong class="text-(length:--x-text-sm)">✕</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">크레딧 기한</span><strong class="text-right text-(length:--x-text-sm)">다음 결제일에 사라짐</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">가격</span><strong class="text-right text-(length:--x-text-sm)">₩9,900 / 월부터</strong></div>
</CardContent>
</XCard>
<XCard v-show="wsTab === 'ent'" class="mb-6 gap-0 p-5 shadow-none">
<CardContent class="p-0">
<p class="mb-1 text-(length:--x-text-sm) text-(--x-text-2)">Enterprise · 신청 후 심사</p>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">워크스페이스 인원(본인 포함)</span><strong class="text-right text-(length:--x-text-sm)">무제한</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">멤버 초대</span><strong class="text-(length:--x-text-sm)">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">크레딧 추가 요청</span><strong class="text-(length:--x-text-sm)">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">크레딧 기한</span><strong class="text-right text-(length:--x-text-sm)">별도 협의</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-(length:--x-text-sm) text-(--x-text-soft)">가격</span><strong class="text-right text-(length:--x-text-sm)">별도 협의</strong></div>
</CardContent>
</XCard>
<XButton as="a" href="#mo-46" class="mb-6 h-12 w-full whitespace-nowrap text-(length:--x-text-sm) font-bold">이용 신청</XButton>

<h2 class="x-h2 mb-2">자주 묻는 질문</h2>
<details class="border-t border-(--x-border) py-4">
<summary class="flex cursor-pointer items-center justify-between text-(length:--x-text-sm) font-bold">환불받을 수 있나요?<span class="faq-chevron text-(--x-text-2)">›</span></summary>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-[1.6] text-(--x-text-soft)">결제 후 7일 이내라면, 미사용 크레딧은 전액 환불돼요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
</details>
<details class="border-t border-(--x-border) py-4">
<summary class="flex cursor-pointer items-center justify-between text-(length:--x-text-sm) font-bold">조직 연간 계약은 할부로 낼 수 있나요?<span class="faq-chevron text-(--x-text-2)">›</span></summary>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-[1.6] text-(--x-text-soft)">연간 계약은 연 1회 일시불이에요. 카드 할부는 카드사에서 나누는 거라 Xconda 청구는 일시불로 나가요. 환불은 결제 후 7일 이내, 미사용 크레딧은 전액 환불돼요.</p>
</details>
<details class="border-t border-(--x-border) py-4">
<summary class="flex cursor-pointer items-center justify-between text-(length:--x-text-sm) font-bold">개인 구독을 해지하면?<span class="faq-chevron text-(--x-text-2)">›</span></summary>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-[1.6] text-(--x-text-soft)">다음 결제일부터 자동 결제가 멈춰요. 일할 환불은 없어요.</p>
</details>
<details class="border-b border-t border-(--x-border) py-4">
<summary class="flex cursor-pointer items-center justify-between text-(length:--x-text-sm) font-bold">조직 플랜을 중도 해지하면?<span class="faq-chevron text-(--x-text-2)">›</span></summary>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-[1.6] text-(--x-text-soft)">해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요.</p>
</details>
<p class="mt-3 text-(length:--x-text-sm)">생성이 실패하면 쓴 크레딧은 자동으로 돌아와요(결제 환불과 별개).</p>
</main>
<nav aria-label="하단 메뉴" class="flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><House :size="18" /></span>스튜디오</XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><ImageIcon :size="18" /></span>이미지</XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><Clapperboard :size="18" /></span>영상</XButton>
<XButton as="a" href="#mo-18" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><Folder :size="18" /></span>프로젝트</XButton>
<XButton as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-(length:--x-text-xl) leading-none"><Ellipsis :size="18" /></span>더보기</XButton>
</nav>
  </template>
  <template v-else-if="state === 'checkout'">
<div class="relative rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="gap-2 px-3.5 py-3">
<XButton as="a" href="#mo-04" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><Menu :size="15" /></XButton>
<strong class="ml-1 whitespace-nowrap text-(length:--x-text-sm)">요금제</strong>
<span class="flex-1" />
<a href="#mo-20" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
<a href="#mo-05" class="contents"><span class="flex h-9 w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
</XHeader>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="16" aria-hidden="true" class="shrink-0 mr-1" />메뉴 찾기</summary>
<div class="pb-2 pt-1">
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">홈 · 프로젝트 29</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">스튜디오 — 어떻게 시작할까요?</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">인물·공간 준비 — 캐릭터 시트 · 배경 시트 · Turn</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">연출 — 둘 중 하나 — Flex Board · Blocking Board</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">이미지 — 이미지 생성 · 이미지 업스케일 · 배경 지우기 · 옷 바꾸기</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">영상 — 영상 생성 · 립싱크</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">오디오 · 커뮤니티 — 오디오 · 커뮤니티</p>
<p class="m-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">전체 도구 보기 · « 메뉴 접기</p>
</div>
</details>
<p class="mb-0 text-(length:--x-text-xs) text-(--x-text-3)">요금제</p>
<h1 class="mb-0 mt-1 text-(length:--x-text-xl) font-extrabold leading-tight tracking-[-0.3px]">모든 기능을 하나의 구독으로</h1>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
<div class="mt-4 flex items-center gap-2">
<span @click="planTab = 'sub'" :class="planTab === 'sub' ? 'rounded-md border border-(--x-border) bg-white/[0.03] px-3 py-1.5 text-(length:--x-text-sm) font-medium' : 'rounded-md px-3 py-1.5 text-(length:--x-text-sm) text-(--x-text-3)'">구독</span>
<span @click="planTab = 'pack'" :class="planTab === 'pack' ? 'rounded-md border border-(--x-border) bg-white/[0.03] px-3 py-1.5 text-(length:--x-text-sm) font-medium' : 'rounded-md px-3 py-1.5 text-(length:--x-text-sm) text-(--x-text-3)'">크레딧 팩</span>
</div>
<div class="mt-4 flex flex-wrap items-center gap-3 text-(length:--x-text-sm)">
<span @click="billing = 'monthly'" :class="billing === 'monthly' ? 'font-medium' : 'text-(--x-text-3)'">월간 결제</span>
<span @click="billing = 'yearly'" :class="billing === 'yearly' ? 'font-medium' : 'text-(--x-text-3)'">연간 결제</span>
<span class="text-(length:--x-text-xs) text-(--x-text-3)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</span>
</div>
<PlanCalculator v-model:recommended="recommended" class="mt-5" />
<div v-show="planTab === 'sub'" class="mt-4 flex flex-col gap-3">
<XCard v-for="p in plans" :key="p.name" class="relative gap-0 rounded-2xl p-5 shadow-none" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
<XChip active v-if="p.popular" class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-(length:--x-text-xs) font-semibold">가장 많이 고름</XChip>
<CardTitle class="text-(length:--x-text-xl) text-(--x-text)">{{ p.name }}</CardTitle>
<p class="mb-0 mt-1 text-(length:--x-text-xl) font-bold">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }} <span class="text-(length:--x-text-sm) font-normal text-(--x-text-3)">{{ billing === 'yearly' ? '/년' : '/월' }}</span></p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">부가세 포함</p>
<p class="mb-0 mt-3 text-(length:--x-text-sm)">매달 {{ fmt(p.credits) }} 크레딧</p>
<div class="mt-3 space-y-2 border-t border-(--x-border) pt-3 text-(length:--x-text-sm)">
<div class="flex justify-between"><span>Seedance 2.5 · 480p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 41)) }}초</span></div>
<div class="flex justify-between"><span>Seedance 2.5 · 720p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 92)) }}초</span></div>
<div class="flex justify-between"><span>Seedance 2.5 · 1080p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
</div>
<XButton @click="openPay(p)" class="mt-4 h-10 w-full justify-center whitespace-nowrap text-(length:--x-text-sm) font-bold" :class="p.popular ? 'bg-(--x-brand) text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'border border-(--x-border) bg-white/[0.03] text-(--x-text) hover:bg-white/[0.06]'">{{ p.name }} 시작하기</XButton>
</XCard>
</div>
<div v-show="planTab === 'pack'" class="mt-4 flex flex-col gap-3">
<XCard v-for="p in packs" :key="p.name" class="gap-0 rounded-2xl p-5 shadow-none">
<CardTitle class="text-(length:--x-text-xl) text-(--x-text)">{{ p.name }}</CardTitle>
<p class="mb-0 mt-1 text-(length:--x-text-xl) font-bold">₩{{ fmt(p.price) }}</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">부가세 포함</p>
<p class="mb-0 mt-3 text-(length:--x-text-sm)">{{ fmt(p.credits) }} 크레딧</p>
<div class="mt-3 space-y-2 border-t border-(--x-border) pt-3 text-(length:--x-text-sm)">
<div class="flex justify-between"><span>Seedance 2.5 · 1080p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
</div>
<XButton @click="showPay = true" class="mt-4 h-10 w-full justify-center whitespace-nowrap border bg-(--x-elevated) text-(length:--x-text-sm) font-bold text-(--x-text) hover:bg-(--x-hover)">구매하기</XButton>
</XCard>
<p class="mb-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
</div>
<p class="mb-0 mt-4 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">예상치예요. 실제 차감은 생성 화면에 표시돼요.</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
<p class="mb-0 mt-3 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">480p 초안으로 먼저 확인하세요.</p>
<h2 class="mb-1 mt-8 text-base font-bold">워크스페이스</h2>
<p class="mb-0 mt-0 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">조직 구독·Enterprise 전용이에요.</p>
<div class="mt-3 flex flex-col gap-2">
<XCard class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<p class="m-0 text-(length:--x-text-sm) font-bold">개인 구독 · Lite</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">워크스페이스 없음</p>
<div class="mt-3 space-y-2 border-t border-(--x-border) pt-3 text-(length:--x-text-sm)">
<div class="flex justify-between"><span>워크스페이스 인원(본인 포함)</span><span>1</span></div>
<div class="flex justify-between"><span>멤버 초대</span><span>✕</span></div>
<div class="flex justify-between"><span>조직 프로젝트별 크레딧 배분·회수</span><span>✕</span></div>
<div class="flex justify-between"><span>조직 프로젝트 예산 요청·승인</span><span>✕</span></div>
<div class="flex justify-between"><span>내 크레딧을 워크스페이스로 옮기기</span><span>✕</span></div>
<div class="flex justify-between"><span>만료 예정 크레딧 확인·7일 전 알림</span><span>✕</span></div>
<div class="flex justify-between"><span>크레딧 추가 요청</span><span>✕</span></div>
<div class="flex justify-between"><span>크레딧 기한</span><span class="text-right">다음 결제일에 사라짐</span></div>
<div class="flex justify-between"><span>가격</span><span>₩9,900 / 월부터</span></div>
</div>
</XCard>
<XCard class="gap-0 rounded-2xl border-(--x-brand)/60 bg-(--x-card-muted) p-5 shadow-none">
<p class="m-0 text-(length:--x-text-sm) font-bold">조직 구독 · Plus</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">연간 계약 · 연 1회 일시불</p>
<div class="mt-3 space-y-2 border-t border-(--x-border) pt-3 text-(length:--x-text-sm)">
<div class="flex justify-between gap-3"><span>워크스페이스 인원(본인 포함)</span><span class="text-right">Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</span></div>
<div class="flex justify-between"><span>멤버 초대</span><span>Plus 이상</span></div>
<div class="flex justify-between"><span>조직 프로젝트별 크레딧 배분·회수</span><span>✓</span></div>
<div class="flex justify-between"><span>조직 프로젝트 예산 요청·승인</span><span>✓</span></div>
<div class="flex justify-between"><span>내 크레딧을 워크스페이스로 옮기기</span><span>✓</span></div>
<div class="flex justify-between"><span>만료 예정 크레딧 확인·7일 전 알림</span><span>✓</span></div>
<div class="flex justify-between"><span>크레딧 추가 요청</span><span>✕</span></div>
<div class="flex justify-between"><span>크레딧 기한</span><span>지급일부터 1년</span></div>
<div class="flex justify-between gap-3"><span>가격</span><span class="text-right">플랜별 월 요금 × 12 / 년(연 1회 일시불)</span></div>
</div>
</XCard>
<XCard class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<p class="m-0 text-(length:--x-text-sm) font-bold">Enterprise</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">신청 후 심사 · 이용 신청</p>
<div class="mt-3 space-y-2 border-t border-(--x-border) pt-3 text-(length:--x-text-sm)">
<div class="flex justify-between"><span>워크스페이스 인원(본인 포함)</span><span>무제한</span></div>
<div class="flex justify-between"><span>멤버 초대</span><span>✓</span></div>
<div class="flex justify-between"><span>조직 프로젝트별 크레딧 배분·회수</span><span>✓</span></div>
<div class="flex justify-between"><span>조직 프로젝트 예산 요청·승인</span><span>✓</span></div>
<div class="flex justify-between"><span>내 크레딧을 워크스페이스로 옮기기</span><span>✓</span></div>
<div class="flex justify-between"><span>만료 예정 크레딧 확인·7일 전 알림</span><span>✓</span></div>
<div class="flex justify-between"><span>크레딧 추가 요청</span><span>✓</span></div>
<div class="flex justify-between"><span>크레딧 기한</span><span>별도 협의</span></div>
<div class="flex justify-between"><span>가격</span><span>별도 협의</span></div>
</div>
</XCard>
</div>
<p class="mb-0 mt-3 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">신청 후 심사해 안내해요.</p>
<h2 class="mb-1 mt-8 text-base font-bold">기능별 단가</h2>
<p class="mb-0 mt-0 text-(length:--x-text-sm) text-(--x-text-3)">Seedance 영상 길이별 차감 크레딧이에요.</p>
<div class="mt-3 overflow-x-auto rounded-xl border border-(--x-border)">
<table class="w-full border-collapse text-(length:--x-text-xs)">
<thead><tr class="bg-(--x-card) text-left text-(--x-text-3)"><th class="px-3 py-2 font-normal">해상도</th><th class="px-3 py-2 font-normal">1초</th><th class="px-3 py-2 font-normal">5초</th><th class="px-3 py-2 font-normal">10초</th><th class="px-3 py-2 font-normal">15초</th><th class="px-3 py-2 font-normal">영상 레퍼런스 입력 시 1초</th></tr></thead>
<tbody>
<tr class="border-t border-(--x-border)"><td class="px-3 py-2">480p</td><td class="px-3 py-2">41</td><td class="px-3 py-2">205</td><td class="px-3 py-2">410</td><td class="px-3 py-2">615</td><td class="px-3 py-2">24</td></tr>
<tr class="border-t border-(--x-border)"><td class="px-3 py-2">720p</td><td class="px-3 py-2">92</td><td class="px-3 py-2">460</td><td class="px-3 py-2">920</td><td class="px-3 py-2">1,380</td><td class="px-3 py-2">55</td></tr>
<tr class="border-t border-(--x-border)"><td class="px-3 py-2">1080p</td><td class="px-3 py-2">226</td><td class="px-3 py-2">1,130</td><td class="px-3 py-2">2,260</td><td class="px-3 py-2">3,390</td><td class="px-3 py-2">135</td></tr>
</tbody>
</table>
</div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">영상 레퍼런스 할인 단가 적용</p>
<h2 class="mb-3 mt-8 text-base font-bold">자주 묻는 것</h2>
<div class="flex flex-col gap-2">
<details open class="rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="tree-summary cursor-pointer py-1.5 text-sm font-bold">남은 크레딧은 다음 달로 넘어가나요?</summary>
<p class="mb-0 mt-1 pb-1 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.</p>
</details>
<details class="rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="tree-summary cursor-pointer py-1.5 text-sm font-bold">요금제마다 쓸 수 있는 모델이 다른가요?</summary>
<p class="mb-0 mt-1 pb-1 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
</details>
<details class="rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="tree-summary cursor-pointer py-1.5 text-sm font-bold">생성이 실패하면 크레딧은요?</summary>
<p class="mb-0 mt-1 pb-1 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
</details>
<details class="rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="tree-summary cursor-pointer py-1.5 text-sm font-bold">환불은 어떻게 하나요?</summary>
<p class="mb-0 mt-1 pb-1 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">결제 후 7일 이내라면, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
</details>
<details class="rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="tree-summary cursor-pointer py-1.5 text-sm font-bold">해지하면 어떻게 되나요?</summary>
<p class="mb-0 mt-1 pb-1 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요.</p>
</details>
</div>
</main>
<XModal v-show="showPay" @close="showPay = false" >
<div role="dialog" aria-modal="true" aria-label="구독 결제" class="x-modal sticky top-4 w-full rounded-t-(--x-radius-lg) bg-(--x-card-muted) px-4 pb-6 pt-4">
<div class="flex items-center justify-between gap-2">
<strong class="whitespace-nowrap text-(length:--x-text-xl)">{{ selected.name }} 구독</strong>
<button type="button" @click="showPay = false" class="min-h-10 shrink-0 cursor-pointer px-3 text-(length:--x-text-sm) text-(--x-text-3)">닫기</button>
</div>
<div class="mt-4 space-y-3 text-(length:--x-text-sm)">
<div class="flex gap-2">
        <XButton variant="outline" class="h-9 flex-1 bg-white/[0.03] text-(length:--x-text-sm)" :class="{ 'border-(--x-brand) text-(--x-brand)': payMode === 'personal' }" @click="payMode = 'personal'">개인 월간</XButton>
        <XButton variant="outline" class="h-9 flex-1 bg-white/[0.03] text-(length:--x-text-sm)" :class="{ 'border-(--x-brand) text-(--x-brand)': payMode === 'org' }" @click="payMode = 'org'">조직 연간</XButton>
      </div>
      <div class="flex items-center justify-between gap-2"><span class="text-(--x-text-3)">이번 결제</span><span>₩{{ fmt(payAmount) }} · 부가세 포함{{ payMode === 'org' ? ' · 연 1회 일시불' : ' · 매월 자동결제' }}</span></div>
      <div class="flex items-center justify-between gap-2"><span class="text-(--x-text-3)">크레딧 지급</span><span v-if="payMode === 'org'">매월 {{ fmt(selected.credits) }} 크레딧 지급(지급일부터 1년)</span><span v-else>결제 즉시 {{ fmt(selected.credits) }} 크레딧 · 이월 없음</span></div>
      <div class="flex items-center justify-between gap-2"><span class="text-(--x-text-3)">{{ payMode === 'org' ? '다음 갱신일' : '다음 결제일' }}</span><span>{{ renewDate }}</span></div>
      <div class="flex items-start justify-between gap-4"><span class="shrink-0 text-(--x-text-3)">해지하면</span><span v-if="payMode === 'org'" class="text-right">해지한 달 말일까지 유지되고 그 뒤 종료돼요</span><span v-else class="text-right">다음 결제일부터 자동 결제가 멈춰요 · 일할 환불은 없어요 · 쓰지 않은 크레딧은 다음 결제일에 사라져요</span></div>
      <p class="border-t border-(--x-border) pt-3 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><span v-if="payMode === 'org'">계약 총액: ₩{{ fmt(payAmount) }} (연간 일시불) 실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 크레딧은 매월 지급되고 지급일부터 1년 동안 쓸 수 있어요. 다음 갱신일: {{ renewDate }} 환불 조건: 결제 후 7일 이내, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</span><span v-else>실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 매월 자동결제돼요. 다음 결제일: {{ renewDate }} 쓰지 않은 구독 크레딧은 다음 결제일에 사라지고 이월되지 않아요. 환불 조건: 결제 후 7일 이내, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요.</span></p>
      <p v-if="payMode === 'personal'" class="text-(length:--x-text-sm) text-(--x-brand)">요금제를 바꾸면 지금 남은 구독 크레딧 <XCreditBadge variant="amount" />개는 사라져요</p>
</div>
<div class="mt-5 flex justify-end gap-2">
<XButton @click="showPay = false" variant="outline" class="h-10 bg-white/[0.03] px-4 text-(length:--x-text-sm) text-(--x-text)">취소</XButton>
<XButton as="a" href="#mo-03" class="h-10 px-4 text-(length:--x-text-sm) font-bold">결제하기</XButton>
</div>
</div>
</XModal>
</div>
  </template>
  <template v-else-if="state === 'pay-failed'">
<div class="relative rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="gap-2 px-3.5 py-3">
<XButton as="a" href="#mo-20" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 px-0 text-(length:--x-text-xl) text-(--x-text) hover:bg-transparent">‹</XButton>
<strong class="whitespace-nowrap text-(length:--x-text-sm)">요금제</strong>
<span class="flex-1" />
<XButton as="a" href="#mo-04" variant="outline" aria-label="메뉴" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><Menu :size="15" /></XButton>
<a href="#mo-20" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-(length:--x-text-sm)"><strong><XCreditBadge /></strong> <span class="text-(--x-text-2)">크레딧</span></span></a>
</XHeader>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="16" aria-hidden="true" class="shrink-0 mr-1" />메뉴 찾기</summary>
<div class="pb-2 pt-1">
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">홈 · 프로젝트 29</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">스튜디오 — 어떻게 시작할까요?</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">인물·공간 준비 — 캐릭터 시트 · 배경 시트 · Turn</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">연출 — 둘 중 하나 — Flex Board · Blocking Board</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">이미지 — 이미지 생성 · 이미지 업스케일 · 배경 지우기 · 옷 바꾸기</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">영상 — 영상 생성 · 립싱크</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">오디오 · 커뮤니티 — 오디오 · 커뮤니티</p>
<p class="m-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">전체 도구 보기 · « 메뉴 접기</p>
</div>
</details>
<h1 class="text-(length:--x-text-xl) font-extrabold tracking-[-0.3px]">요금제</h1>
<p class="mb-1.5 mt-1 text-(length:--x-text-sm) font-medium">모든 기능을 하나의 구독으로</p>
<p class="mb-4 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
<div role="tablist" aria-label="결제 주기" class="mb-2 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<XButton @click="billing = 'monthly'" role="tab" :aria-selected="billing === 'monthly'" :class="billing === 'monthly' ? 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) font-bold hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">월간 결제</XButton>
<XButton @click="billing = 'yearly'" variant="ghost" role="tab" :aria-selected="billing === 'yearly'" :class="billing === 'yearly' ? 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) font-bold hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">연간 결제</XButton>
</div>
<p class="mb-4 text-(length:--x-text-xs) text-(--x-text-3)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</p>
<div role="tablist" aria-label="요금제 종류" class="mb-4 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<XButton @click="planTab = 'sub'" role="tab" :aria-selected="planTab === 'sub'" :class="planTab === 'sub' ? 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) font-bold hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">구독</XButton>
<XButton @click="planTab = 'pack'" variant="ghost" role="tab" :aria-selected="planTab === 'pack'" :class="planTab === 'pack' ? 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) font-bold hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">크레딧 팩</XButton>
</div>
<PlanCalculator v-model:recommended="recommended" class="mb-6" />
<div v-show="planTab === 'sub'">
<XCard v-for="p in plans" :key="p.name" class="mb-3 gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none" :class="[p.popular ? 'border-(--x-brand)' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
<div class="flex items-center justify-between">
<strong class="text-(length:--x-text-sm)">{{ p.name }}</strong>
<XChip active v-if="p.popular" class="px-2.5 py-1 text-(length:--x-text-xs) font-bold">가장 많이 고름</XChip>
</div>
<p class="mb-0.5 mt-2 text-(length:--x-text-xl) font-extrabold">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }} <span class="text-(length:--x-text-sm) font-normal text-(--x-text-3)">{{ billing === 'yearly' ? '/년' : '/월' }}</span></p>
<p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">부가세 포함</p>
<p class="mb-3 mt-2 text-sm font-medium">매달 {{ fmt(p.credits) }} 크레딧</p>
<div class="space-y-2 border-t border-(--x-border) pt-3 text-(length:--x-text-sm) text-(--x-text-3)">
<p class="m-0 flex justify-between"><span>Seedance 2.5 · 480p</span><strong class="text-(--x-text)">약 {{ fmt(secs(p.credits, 41)) }}초</strong></p>
<p class="m-0 flex justify-between"><span>Seedance 2.5 · 720p</span><strong class="text-(--x-text)">약 {{ fmt(secs(p.credits, 92)) }}초</strong></p>
<p class="m-0 flex justify-between"><span>Seedance 2.5 · 1080p</span><strong class="text-(--x-text)">약 {{ fmt(secs(p.credits, 226)) }}초</strong></p>
</div>
<XButton as="a" href="#mo-21" class="mt-4 h-10 w-full justify-center whitespace-nowrap font-bold" :class="p.popular ? 'bg-(--x-brand) text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'border border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)'">{{ p.name }} 시작하기</XButton>
</XCard>
</div>
<div v-show="planTab === 'pack'">
<XCard v-for="p in packs" :key="p.name" class="mb-3 gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<strong class="text-(length:--x-text-sm)">{{ p.name }}</strong>
<p class="mb-0.5 mt-2 text-(length:--x-text-xl) font-extrabold">₩{{ fmt(p.price) }}</p>
<p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">부가세 포함</p>
<p class="mb-3 mt-2 text-sm font-medium">{{ fmt(p.credits) }} 크레딧</p>
<div class="space-y-2 border-t border-(--x-border) pt-3 text-(length:--x-text-sm) text-(--x-text-3)">
<p class="m-0 flex justify-between"><span>Seedance 2.5 · 1080p</span><strong class="text-(--x-text)">약 {{ fmt(secs(p.credits, 226)) }}초</strong></p>
</div>
<XButton as="a" href="#mo-21" class="mt-4 h-10 w-full justify-center whitespace-nowrap border bg-(--x-elevated) font-bold text-(--x-text) hover:bg-(--x-hover)">구매하기</XButton>
</XCard>
<p class="mb-6 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
</div>
<p class="mb-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">예상치예요. 실제 차감은 생성 화면에 표시돼요.</p>
<p class="mb-6 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
<p class="mb-6 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">480p 초안으로 먼저 확인하세요.</p>
<h2 class="mb-1.5 text-(length:--x-text-base) font-bold">워크스페이스</h2>
<p class="mb-4 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">조직 구독·Enterprise 전용이에요.</p>
<XCard class="mb-3 gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<strong class="text-(length:--x-text-sm)">개인 구독</strong>
<p class="mb-3 mt-1 text-(length:--x-text-sm) text-(--x-text-3)">Lite · 워크스페이스 없음</p>
<div class="space-y-2 text-(length:--x-text-sm)">
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">워크스페이스 인원(본인 포함)</span><strong>1</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">멤버 초대</span><strong>✕</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">조직 프로젝트별 크레딧 배분·회수</span><strong>✕</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">조직 프로젝트 예산 요청·승인</span><strong>✕</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">내 크레딧을 워크스페이스로 옮기기</span><strong>✕</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">만료 예정 크레딧 확인·7일 전 알림</span><strong>✕</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">크레딧 추가 요청</span><strong>✕</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">크레딧 기한</span><strong>다음 결제일에 사라짐</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">가격</span><strong>₩9,900 / 월부터</strong></p>
</div>
</XCard>
<XCard class="mb-3 gap-0 rounded-2xl border-(--x-brand)/40 bg-(--x-card-muted) p-5 shadow-none">
<strong class="text-(length:--x-text-sm)">조직 구독</strong>
<p class="mb-3 mt-1 text-(length:--x-text-sm) text-(--x-text-3)">Plus · 연간 계약 · 연 1회 일시불</p>
<div class="space-y-2 text-(length:--x-text-sm)">
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">워크스페이스 인원(본인 포함)</span><strong class="text-right">Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">멤버 초대</span><strong>Plus 이상</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">조직 프로젝트별 크레딧 배분·회수</span><strong>✓</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">조직 프로젝트 예산 요청·승인</span><strong>✓</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">내 크레딧을 워크스페이스로 옮기기</span><strong>✓</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">만료 예정 크레딧 확인·7일 전 알림</span><strong>✓</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">크레딧 추가 요청</span><strong>✕</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">크레딧 기한</span><strong>지급일부터 1년</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">가격</span><strong class="text-right">플랜별 월 요금 × 12 / 년(연 1회 일시불)</strong></p>
</div>
</XCard>
<XCard class="mb-3 gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<strong class="text-(length:--x-text-sm)">Enterprise</strong>
<p class="mb-3 mt-1 text-(length:--x-text-sm) text-(--x-text-3)">신청 후 심사</p>
<div class="space-y-2 text-(length:--x-text-sm)">
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">워크스페이스 인원(본인 포함)</span><strong>무제한</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">멤버 초대</span><strong>✓</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">조직 프로젝트별 크레딧 배분·회수</span><strong>✓</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">조직 프로젝트 예산 요청·승인</span><strong>✓</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">내 크레딧을 워크스페이스로 옮기기</span><strong>✓</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">만료 예정 크레딧 확인·7일 전 알림</span><strong>✓</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">크레딧 추가 요청</span><strong>✓</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">크레딧 기한</span><strong>별도 협의</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">가격</span><strong>별도 협의</strong></p>
</div>
<XButton as="a" href="#mo-46" variant="outline" class="mt-4 h-8 w-full justify-center whitespace-nowrap bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)">이용 신청</XButton>
</XCard>
<p class="mb-6 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">신청 후 심사해 안내해요.</p>
<h2 class="mb-1.5 text-(length:--x-text-base) font-bold">기능별 단가</h2>
<p class="mb-4 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">Seedance 영상 길이별 차감 크레딧이에요.</p>
<p class="mb-2 text-(length:--x-text-xs) text-(--x-text-3)">해상도</p>
<XCard class="mb-2 gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<strong class="text-(length:--x-text-sm)">480p</strong>
<div class="mt-2 space-y-2 text-(length:--x-text-sm)">
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">1초</span><strong>41</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">5초</span><strong>205</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">10초</span><strong>410</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">15초</span><strong>615</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">영상 레퍼런스 입력 시 1초</span><strong>24</strong></p>
</div>
</XCard>
<XCard class="mb-2 gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<strong class="text-(length:--x-text-sm)">720p</strong>
<div class="mt-2 space-y-2 text-(length:--x-text-sm)">
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">1초</span><strong>92</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">5초</span><strong>460</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">10초</span><strong>920</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">15초</span><strong>1,380</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">영상 레퍼런스 입력 시 1초</span><strong>55</strong></p>
</div>
</XCard>
<XCard class="mb-3 gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<strong class="text-(length:--x-text-sm)">1080p</strong>
<div class="mt-2 space-y-2 text-(length:--x-text-sm)">
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">1초</span><strong>226</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">5초</span><strong>1,130</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">10초</span><strong>2,260</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">15초</span><strong>3,390</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">영상 레퍼런스 입력 시 1초</span><strong>135</strong></p>
</div>
</XCard>
<p class="mb-6 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">영상 레퍼런스 할인 단가 적용</p>
<h2 class="mb-3 text-(length:--x-text-base) font-bold">자주 묻는 것</h2>
<details class="border-b border-(--x-border) py-3" open>
<summary class="tree-summary cursor-pointer text-sm font-bold leading-relaxed">남은 크레딧은 다음 달로 넘어가나요?</summary>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.</p>
</details>
<details class="border-b border-(--x-border) py-3">
<summary class="tree-summary cursor-pointer text-sm font-bold leading-relaxed">요금제마다 쓸 수 있는 모델이 다른가요?</summary>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
</details>
<details class="border-b border-(--x-border) py-3">
<summary class="tree-summary cursor-pointer text-sm font-bold leading-relaxed">생성이 실패하면 크레딧은요?</summary>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
</details>
<details class="border-b border-(--x-border) py-3">
<summary class="tree-summary cursor-pointer text-sm font-bold leading-relaxed">환불은 어떻게 하나요?</summary>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">결제 후 7일 이내라면, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
</details>
<details class="border-b border-(--x-border) py-3">
<summary class="tree-summary cursor-pointer text-sm font-bold leading-relaxed">해지하면 어떻게 되나요?</summary>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요.</p>
</details>
</main>
<nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><House :size="18" /></span>스튜디오</XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><ImageIcon :size="18" /></span>이미지</XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Clapperboard :size="18" /></span>영상</XButton>
<XButton as="a" href="#mo-18" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Folder :size="18" /></span>프로젝트</XButton>
<XButton as="a" href="#mo-05" variant="ghost" aria-current="page" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-lg leading-none"><Ellipsis :size="18" /></span>더보기</XButton>
</nav>
<XModal v-show="showFail" @close="showFail = false" class="z-10">
<XCard role="dialog" aria-modal="true" aria-label="결제를 승인하지 못했어요" class="x-modal sticky top-4 w-full gap-0 rounded-b-none rounded-t-(--x-radius-lg) p-5 shadow-none">
<CardHeader class="p-0">
<div class="flex items-start justify-between gap-3">
<CardTitle class="text-(length:--x-text-xl) leading-snug text-(--x-text)">결제를 승인하지 못했어요</CardTitle>
<XButton @click="showFail = false" variant="outline" aria-label="닫기" class="h-10 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)">닫기</XButton>
</div>
<CardDescription class="mt-2 text-(length:--x-text-sm) text-(--x-text-3)"><span class="font-bold text-(--x-error)">카드 승인 거절</span><br>카드 정보나 결제 한도를 확인한 뒤 다시 결제해 주세요.</CardDescription>
</CardHeader>
<CardContent class="mt-4 p-0">
<div class="flex items-center justify-between gap-2 border-b border-(--x-border) py-2 text-sm"><span class="text-(--x-text-3)">선택한 요금제</span><strong>Plus · 연간 일시불</strong></div>
<div class="flex items-center justify-between gap-2 border-b border-(--x-border) py-2 text-sm"><span class="text-(--x-text-3)">결제 예정 금액</span><strong>₩298,800 · 부가세 포함</strong></div>
<p class="mb-0 mt-3 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">청구되지 않았고 기존 요금제와 크레딧은 그대로예요.</p>
</CardContent>
<CardFooter class="mt-4 gap-2 p-0">
<XButton as="a" href="#mo-20" @click="showFail = false" variant="outline" class="h-10 flex-1 justify-center whitespace-nowrap bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)">요금제 보기</XButton>
<XButton as="a" href="#mo-21" class="h-10 flex-1 justify-center whitespace-nowrap font-bold">결제 다시 시도</XButton>
</CardFooter>
</XCard>
</XModal>
</div>
  </template>
</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
