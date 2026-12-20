<!-- 요금·결제 공통 화면 — 20·21·37 (모바일 mo-12·29·38), 결제 창 상태는 state prop, 기기는 device prop.
     PC 본문은 이 파일, 태블릿·모바일 본문은 PricingTabletScreen/PricingMobileScreen
     (5단계 lint 클릭 파일당 상한으로 분리). 상태·데이터는 usePricingState 공통. -->
<script setup>
import { ref } from 'vue'
import { Compass, Globe } from '@lucide/vue'
import PricingTabletScreen from '~/components/PricingTabletScreen.vue'
import PricingMobileScreen from '~/components/PricingMobileScreen.vue'
import { usePricingState } from '~/composables/usePricingState'

const props = defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
  state: { type: String, required: true }, // 'pricing' | 'checkout' | 'pay-failed'
})

// 크롬 상태 (원본 화면별 변수 그대로)
const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const sidebarCollapsed = ref(false)
const sidebarOpen = ref(true)
const { planTab, recommended, billing, plans, packs, fmt, secs, showPay, showFail, payMode, selected, payAmount, renewDate, openPay } = usePricingState(props.state)
// 조직 구독 워크스페이스 인원 (비교표 기준, 4cb9603 조직 요금제 탭 재반영)
const orgSeats = { Lite: 1, Plus: 3, Pro: 5, Studio: 10, Max: 20 }

// PC 결제 확인 화면 FAQ (원본 그대로)
const faqOpen = ref(0)
function onFaqClick(e) {
  const el = e.target.closest('[data-faq]')
  if (el) faqOpen.value = Number(el.dataset.faq)
}
</script>

<template>
  <template v-if="device === 'pc' && state === 'pricing'">
  <XHeader device="pc" variant="plain" class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6">
    <a href="#screen-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="studioOpen = !studioOpen">스튜디오 ▾</XButton><div v-show="studioOpen" @click="studioOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="imageOpen = !imageOpen">이미지 ▾</XButton><div v-show="imageOpen" @click="imageOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="videoOpen = !videoOpen">영상 ▾</XButton><div v-show="videoOpen" @click="videoOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-13" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">영상 생성</a><a href="#screen-16" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">립싱크</a></div></div>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap w-9 px-0 justify-center text-(length:--x-text-sm) text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
    <XButton as="a" href="#screen-20" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <div class="flex" style="height:830px">
  <aside v-show="!sidebarCollapsed" class="flex w-[206px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-8 shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="shrink-0 px-2 x-aux">홈</p>
    <XButton as="a" href="#screen-03" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
    <XButton as="a" href="#screen-18" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
    <p class="shrink-0 px-2 x-aux">스튜디오</p>
    <XButton as="a" href="#screen-06" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="shrink-0 px-2 x-aux">인물·공간 준비</p>
    <XButton as="a" href="#screen-09" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
    <p class="shrink-0 px-2 x-aux">보드</p>
    <XButton as="a" href="#screen-41" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-42" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
    <p class="shrink-0 px-2 x-aux">이미지</p>
    <XButton as="a" href="#screen-10" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
    <p class="shrink-0 px-2 x-aux">영상</p>
    <XButton as="a" href="#screen-13" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-16" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
    <p class="shrink-0 px-2 x-aux">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-17" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
    <XButton variant="ghost" class="mt-auto h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)" @click="sidebarCollapsed = !sidebarCollapsed">« 메뉴 접기</XButton>
  </aside>
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="min-w-0 flex-1 overflow-y-auto">
    <div class="x-page flex flex-col gap-4">
      <div class="x-page-head mb-4!"><!-- flex gap 16 + 16 = 머리말→본문 32 -->
        <p class="x-eyebrow">요금제</p>
        <h1 class="x-h1">모든 기능을 하나의 구독으로</h1>
        <p class="x-subtitle max-w-[720px]">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
      </div>
      <!-- F6: 탭·결제 주기를 한 줄로 (첫 화면에서 계산기와 추천 버튼이 보이게) -->
      <div class="flex max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="planTab = 'sub'" :class="{ 'toggle-active': planTab === 'sub' }">구독</XButton>
        <XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="planTab = 'pack'" :class="{ 'toggle-active': planTab === 'pack' }">크레딧 팩</XButton>
        <XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="planTab = 'org'" :class="{ 'toggle-active': planTab === 'org' }">조직 요금제</XButton>
        <template v-if="planTab === 'sub'">
          <span class="mx-1 h-5 w-px bg-(--x-border)" aria-hidden="true" />
          <XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="billing = 'monthly'" :class="{ 'toggle-active': billing === 'monthly' }">월간 결제</XButton>
          <XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="billing = 'yearly'" :class="{ 'toggle-active': billing === 'yearly' }">연간 결제</XButton>
          <XHint text="연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)" side="bottom" />
        </template>
      </div>
      <PlanCalculator v-show="planTab === 'sub'" v-model:recommended="recommended" cta />
      <div v-show="planTab === 'sub'" class="mt-4 grid shrink-0 grid-cols-3 gap-5">
<XCard v-for="p in plans" :key="p.name" class="flex flex-col gap-3 rounded-2xl p-5" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
<div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-xl) font-bold tracking-[-0.2px] text-(--x-text-strong)">{{ p.name }}</span><span v-if="p.popular" class="x-eyebrow ml-auto">가장 많이 고름</span></div>
<div class="flex flex-wrap items-baseline gap-2"><span class="text-[32px] font-extrabold leading-none tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }}</span><span class="leading-relaxed x-aux">{{ billing === 'yearly' ? '/년' : '/월' }}</span></div>
<div class="flex flex-wrap items-center gap-2"><span class="leading-relaxed x-aux">부가세 포함</span></div>
<div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-sm) font-semibold text-(--x-text)">매달 {{ fmt(p.credits) }} 크레딧</span></div>
<div class="flex flex-wrap items-center justify-between gap-2"><span class="text-(length:--x-text-xs) leading-relaxed">Seedance 2.5 · 480p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 41)) }}초</span></div>
<div class="flex flex-wrap items-center justify-between gap-2"><span class="text-(length:--x-text-xs) leading-relaxed">Seedance 2.5 · 720p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 92)) }}초</span></div>
<div class="flex flex-wrap items-center justify-between gap-2"><span class="text-(length:--x-text-xs) leading-relaxed">Seedance 2.5 · 1080p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
<XButton as="a" href="#screen-21" class="mt-2 h-12 w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold" :class="recommended === p.name ? 'border border-(--x-brand)/60 bg-(--x-brand)/10 text-(--x-brand) hover:bg-(--x-brand)/15' : 'border border-(--x-border-strong) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)'">{{ p.name }} 시작하기</XButton>
</XCard></div>
<p v-show="planTab === 'org'" class="x-notice">조직 결제는 준비 중이에요. 조직 소유자만 결제할 수 있고, 관리자는 결제 상태만 볼 수 있어요.</p>
<div v-show="planTab === 'org'" class="mt-4 grid shrink-0 grid-cols-3 gap-5">
<XCard v-for="p in plans" :key="'org-' + p.name" class="flex flex-col gap-3 rounded-2xl p-5 border-(--x-border)">
<div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-xl) font-bold tracking-[-0.2px] text-(--x-text-strong)">{{ p.name }}</span><span class="x-eyebrow ml-auto">워크스페이스 {{ orgSeats[p.name] }}명</span></div>
<div class="flex flex-wrap items-baseline gap-2"><span class="text-[32px] font-extrabold leading-none tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(p.price * 12) }}</span><span class="leading-relaxed x-aux">/년 · 연 1회 일시불</span></div>
<div class="flex flex-wrap items-center gap-2"><span class="leading-relaxed x-aux">부가세 포함 · 월 요금 × 12</span></div>
<div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-sm) font-semibold text-(--x-text)">매달 {{ fmt(p.credits) }} 크레딧 지급 (지급일부터 1년)</span></div>
<XButton as="a" href="#screen-21" class="mt-2 h-12 w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold border border-(--x-border-strong) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)">조직 연간 결제</XButton>
</XCard></div>
<div v-show="planTab === 'pack'" class="mt-4 grid shrink-0 grid-cols-2 gap-5">
<XCard v-for="p in packs" :key="p.name" class="flex flex-col gap-3 rounded-2xl p-5">
<div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-xl) font-bold tracking-[-0.2px] text-(--x-text-strong)">{{ p.name }}</span></div>
<div class="flex flex-wrap items-baseline gap-2"><span class="text-[32px] font-extrabold leading-none tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(p.price) }}</span></div>
<div class="flex flex-wrap items-center gap-2"><span class="leading-relaxed x-aux">부가세 포함</span></div>
<div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-sm) font-semibold text-(--x-text)">{{ fmt(p.credits) }} 크레딧</span></div>
<div class="flex flex-wrap items-center justify-between gap-2"><span class="text-(length:--x-text-xs) leading-relaxed">Seedance 2.5 · 1080p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
<XButton as="a" href="#screen-21" class="mt-2 h-12 w-full shrink-0 whitespace-nowrap border border-(--x-border-strong) bg-(--x-elevated) text-(length:--x-text-sm) font-bold text-(--x-text) hover:bg-(--x-hover)">구매하기</XButton>
</XCard>
<p class="col-span-2 w-full leading-relaxed x-aux">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
</div>
<p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">예상치예요. 실제 차감은 생성 화면에 표시돼요.</p>
      <p class="x-notice max-w-[860px]">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">480p 초안으로 먼저 확인하세요. </p>
      <div class="flex flex-wrap items-center gap-2"><h2 class="x-h2 mt-8 shrink-0">워크스페이스</h2></div>
      <p class="x-subtitle w-full max-w-[860px]">조직 구독·Enterprise 전용이에요.</p>
      <div class="w-full shrink-0 x-table rounded-xl border border-(--x-border) bg-(--x-card) p-5"><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) pb-2"><span></span><span>개인 구독<br><span class="text-(--x-text-3)">워크스페이스 없음</span></span><span>조직 구독<br><span class="text-(--x-text-3)">연간 계약 · 연 1회 일시불</span></span><span>Enterprise<br><span class="text-(--x-text-3)">신청 후 심사</span></span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>워크스페이스 인원(본인 포함)</span><span>—</span><span>Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</span><span>무제한</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>멤버 초대</span><span>✕</span><span>Plus 이상</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>조직 프로젝트별 크레딧 배분·회수</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>조직 프로젝트 예산 요청·승인</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>내 크레딧을 워크스페이스로 옮기기</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>만료 예정 크레딧 확인·7일 전 알림</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>크레딧 추가 요청</span><span>✕</span><span>✕</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>크레딧 기한</span><span>다음 결제일에 사라짐</span><span>지급일부터 1년</span><span>별도 협의</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>가격</span><span>₩9,900 / 월부터</span><span>플랜별 월 요금 × 12 / 년(연 1회 일시불)</span><span>별도 협의</span></div></div>
      <p class="w-full leading-relaxed x-aux">신청 후 심사해 안내해요.</p>
      <XButton as="a" href="#screen-46" class="h-11 shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm) font-bold">이용 신청</XButton>
      <div class="flex flex-wrap items-center gap-2"><h2 class="x-h2 mt-8 shrink-0">기능별 단가</h2></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 영상 길이별 차감 크레딧이에요.</p></div>
      <XCard class="w-full shrink-0 gap-2 p-5"><div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-xs) leading-relaxed">해상도</span><span class="text-(length:--x-text-xs) leading-relaxed">1초</span><span class="text-(length:--x-text-xs) leading-relaxed">5초</span><span class="text-(length:--x-text-xs) leading-relaxed">10초</span><span class="text-(length:--x-text-xs) leading-relaxed">15초</span><span class="text-(length:--x-text-xs) leading-relaxed">영상 레퍼런스 입력 시 1초</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-xs) leading-relaxed">480p</span><span class="text-(length:--x-text-xs) leading-relaxed">41</span><span class="text-(length:--x-text-xs) leading-relaxed">205</span><span class="text-(length:--x-text-xs) leading-relaxed">410</span><span class="text-(length:--x-text-xs) leading-relaxed">615</span><span class="text-(length:--x-text-xs) leading-relaxed">24</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-xs) leading-relaxed">720p</span><span class="text-(length:--x-text-xs) leading-relaxed">92</span><span class="text-(length:--x-text-xs) leading-relaxed">460</span><span class="text-(length:--x-text-xs) leading-relaxed">920</span><span class="text-(length:--x-text-xs) leading-relaxed">1,380</span><span class="text-(length:--x-text-xs) leading-relaxed">55</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-xs) leading-relaxed">1080p</span><span class="text-(length:--x-text-xs) leading-relaxed">226</span><span class="text-(length:--x-text-xs) leading-relaxed">1,130</span><span class="text-(length:--x-text-xs) leading-relaxed">2,260</span><span class="text-(length:--x-text-xs) leading-relaxed">3,390</span><span class="text-(length:--x-text-xs) leading-relaxed">135</span></div></XCard>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">영상 레퍼런스 할인 단가 적용</p>
      <div class="flex flex-wrap items-center gap-2"><h2 class="x-h2 mt-8 shrink-0">자주 묻는 것</h2></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) font-semibold text-(--x-text-strong)">▼ 남은 크레딧은 다음 달로 넘어가나요?</p></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) font-semibold text-(--x-text-strong)">▶ 요금제마다 쓸 수 있는 모델이 다른가요?</p></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) font-semibold text-(--x-text-strong)">▶ 생성이 실패하면 크레딧은요?</p></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) font-semibold text-(--x-text-strong)">▶ 환불은 어떻게 하나요?</p></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">결제 후 7일 이내라면, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) font-semibold text-(--x-text-strong)">▶ 해지하면 어떻게 되나요?</p></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요. </p>
    </div>
  </div>
  </div>
  </template>
  <template v-else-if="device === 'pc' && state === 'checkout'">
  <XHeader device="pc" class="h-16 shrink-0 gap-2" style="white-space:nowrap">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <nav class="flex items-center gap-1 text-(length:--x-text-xs)">
      <a href="#screen-06" class="contents"><span class="rounded-md px-2 py-1.5">스튜디오 ▾</span></a>
      <a href="#screen-10" class="contents"><span class="rounded-md px-2 py-1.5">이미지 ▾</span></a>
      <a href="#screen-13" class="contents"><span class="rounded-md px-2 py-1.5">영상 ▾</span></a>
      <a href="#screen-17" class="contents"><span class="rounded-md px-2 py-1.5">오디오</span></a>
      <a href="#screen-22" class="contents"><span class="rounded-md px-2 py-1.5">커뮤니티</span></a>
    </nav>
    <nav class="flex items-center gap-2 text-(length:--x-text-sm)">
      <a href="#screen-45" class="contents"><span class="px-0.5">Workspace</span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="px-1">Hub</span></a>
      <a href="#screen-20" class="contents"><span class="px-2 text-(length:--x-text-xs)">요금</span></a>
      <a href="#screen-43" class="contents"><span class="px-2">MCP</span></a>
    <a href="#screen-46" class="contents"><span class="px-2">이용 신청</span></a>
    </nav>
    <div class="ml-auto flex items-center gap-2">
      <XButton as="a" href="#screen-04" variant="outline" class="h-9 bg-white/[0.03] px-3 text-(length:--x-text-sm)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
      <XButton as="a" href="#screen-21" variant="outline" class="h-9 bg-white/[0.03] px-3 text-(length:--x-text-sm)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
      <a href="#screen-18" class="contents"><span class="flex h-9 items-center gap-2 rounded-md border border-(--x-border) bg-white/[0.03] px-4 text-(length:--x-text-xs)">프로젝트 <span>29</span></span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="flex h-9 items-center rounded-md border border-(--x-border) bg-white/[0.03] px-3 text-(length:--x-text-xs)">새 소식</span></a>
      <a href="#screen-20" class="contents"><span class="flex h-9 items-center px-4 text-(length:--x-text-sm)"><XCreditBadge /></span></a>
      <a href="#screen-05" class="contents"><span class="flex h-9 w-9 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm)">J</span></a>
    </div>
  </XHeader>
  <div class="flex">
    <aside class="flex w-[206px] shrink-0 flex-col overflow-hidden border-r border-(--x-border) px-2.5 py-3 text-(length:--x-text-sm)" v-show="sidebarOpen">
      <div class="px-2 py-1 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</div>
      <div class="px-2 pb-0.5 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">홈</div>
      <a href="#screen-03" class="contents"><div class="rounded-md px-2.5 py-1.5">홈</div></a>
      <a href="#screen-18" class="contents"><div class="flex items-center justify-between rounded-md px-2.5 py-1.5"><span>프로젝트</span><span class="text-(length:--x-text-xs)">29</span></div></a>
      <div class="px-2 pb-0.5 pt-3 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</div>
      <a href="#screen-06" class="contents"><div class="rounded-md px-2.5 py-1.5">어떻게 시작할까요?</div></a>
      <div class="px-2 pb-0.5 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</div>
      <a href="#screen-09" class="contents"><div class="rounded-md px-2.5 py-1.5">Turn</div></a>
      <div class="px-2 pb-0.5 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">보드</div>
      <a href="#screen-41" class="contents"><div class="rounded-md px-2.5 py-1.5">Flex Board</div></a>
      <a href="#screen-42" class="contents"><div class="rounded-md px-2.5 py-1.5">Blocking Board</div></a>
      <div class="px-2 pb-0.5 pt-3 text-(length:--x-text-xs) text-(--x-text-3)">이미지</div>
      <a href="#screen-10" class="contents"><div class="rounded-md px-2.5 py-1.5">이미지 생성</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">이미지 업스케일</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">배경 지우기</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">옷 바꾸기</div></a>
      <div class="px-2 pb-0.5 pt-3 text-(length:--x-text-xs) text-(--x-text-3)">영상</div>
      <a href="#screen-13" class="contents"><div class="rounded-md px-2.5 py-1.5">영상 생성</div></a>
      <a href="#screen-16" class="contents"><div class="rounded-md px-2.5 py-1.5">립싱크</div></a>
      <div class="px-2 pb-0.5 pt-3 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</div>
      <a href="#screen-17" class="contents"><div class="rounded-md px-2.5 py-1.5">오디오</div></a>
      <a href="#screen-22" class="contents"><div class="rounded-md px-2.5 py-1.5">커뮤니티</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">전체 도구 보기</div></a>
      <div class="cursor-pointer rounded-md px-2.5 py-1.5 text-(length:--x-text-xs)" @click="sidebarOpen = false">« 메뉴 접기</div>
    </aside>
    <main class="x-page min-w-0 flex-1">
      <div class="mb-8 flex items-end justify-between gap-4">
        <div class="x-page-head mb-0!">
          <p class="x-eyebrow">요금제</p>
          <h1 class="x-h1">모든 기능을 하나의 구독으로</h1>
          <p class="x-subtitle">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
        </div>
        <div class="flex shrink-0 items-center text-(length:--x-text-sm)">
          <div class="flex h-[40px] w-[139px] items-center gap-0.5 rounded-full border border-(--x-border) bg-white/[0.03] p-1">
            <span class="flex h-9 w-[52px] cursor-pointer items-center justify-center rounded-full" :class="planTab === 'sub' ? 'bg-white/[0.08] font-medium' : 'text-(--x-text-3)'" @click="planTab = 'sub'">구독</span>
            <span class="flex h-9 w-[79px] cursor-pointer items-center justify-center rounded-full" :class="planTab === 'pack' ? 'bg-white/[0.08] font-medium' : 'text-(--x-text-3)'" @click="planTab = 'pack'">크레딧 팩</span>
          </div>
        </div>
      </div>
      <div class="mt-4 flex items-center text-(length:--x-text-sm)">
        <div class="ml-28 flex h-[32px] w-[142px] items-center gap-0.5 rounded-full border border-(--x-border) bg-white/[0.03] p-1">
          <span class="flex h-[26px] w-[67px] cursor-pointer items-center justify-center rounded-full" :class="billing === 'monthly' ? 'bg-white/[0.08] font-medium' : 'text-(--x-text-3)'" @click="billing = 'monthly'">월간 결제</span>
          <span class="flex h-[26px] w-[67px] cursor-pointer items-center justify-center rounded-full" :class="billing === 'yearly' ? 'bg-white/[0.08] font-medium' : 'text-(--x-text-3)'" @click="billing = 'yearly'">연간 결제</span>
        </div>
        <span class="ml-3 text-(length:--x-text-xs) text-(--x-text-3)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</span>
      </div>
      <PlanCalculator v-model:recommended="recommended" class="mt-6" />
      <div v-show="planTab === 'sub'" class="mt-6 grid grid-cols-3 gap-4">
        <XCard v-for="p in plans" :key="p.name" class="relative gap-2 px-5 py-5" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
          <XChip active v-if="p.popular" class="absolute -top-[9px] left-1/2 flex h-[23px] -translate-x-1/2 items-center px-2 text-(length:--x-text-xs) font-semibold">가장 많이 고름</XChip>
          <CardHeader class="gap-2 px-0">
            <CardTitle class="text-(length:--x-text-xl) leading-[30px]">{{ p.name }}</CardTitle>
            <p class="text-(length:--x-text-xl) font-semibold leading-[42px]">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }} <span class="text-(length:--x-text-sm) font-normal text-(--x-text-3)">{{ billing === 'yearly' ? '/년' : '/월' }}</span></p>
            <CardDescription class="text-(--x-text-3) leading-[24px]">부가세 포함</CardDescription>
          </CardHeader>
          <CardContent class="flex flex-col gap-2 px-0 text-(length:--x-text-sm)">
            <p class="leading-[21px]">매달 {{ fmt(p.credits) }} 크레딧</p>
            <div class="flex flex-col gap-2">
            <div class="flex h-[34.5px] items-center justify-between border-t border-(--x-border) pt-2"><span>Seedance 2.5 · 480p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 41)) }}초</span></div>
            <div class="flex h-[34.5px] items-center justify-between"><span>Seedance 2.5 · 720p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 92)) }}초</span></div>
            <div class="flex h-[34.5px] items-center justify-between"><span>Seedance 2.5 · 1080p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
            </div>
          </CardContent>
          <CardFooter class="px-0"><XButton class="h-10 w-full font-bold" :class="p.popular ? 'bg-(--x-brand) text-black hover:bg-(--x-brand)/90' : 'border border-(--x-border) bg-white/[0.03] text-(--x-text) hover:bg-white/[0.06]'" @click="openPay(p)">{{ p.name }} 시작하기</XButton></CardFooter>
        </XCard>
      </div>
      <div v-show="planTab === 'pack'" class="mt-6 grid grid-cols-2 gap-4">
        <XCard v-for="p in packs" :key="p.name" class="gap-2 px-5 py-5">
          <CardHeader class="gap-2 px-0">
            <CardTitle class="text-(length:--x-text-xl) leading-[30px]">{{ p.name }}</CardTitle>
            <p class="text-(length:--x-text-xl) font-semibold leading-[42px]">₩{{ fmt(p.price) }}</p>
            <CardDescription class="text-(--x-text-3) leading-[24px]">부가세 포함</CardDescription>
          </CardHeader>
          <CardContent class="flex flex-col gap-2 px-0 text-(length:--x-text-sm)">
            <p class="leading-[21px]">{{ fmt(p.credits) }} 크레딧</p>
            <div class="flex h-[34.5px] items-center justify-between border-t border-(--x-border) pt-2"><span>Seedance 2.5 · 1080p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
          </CardContent>
          <CardFooter class="px-0"><XButton class="h-10 w-full border bg-(--x-elevated) font-bold text-(--x-text) hover:bg-(--x-hover)" @click="showPay = true">구매하기</XButton></CardFooter>
        </XCard>
        <p class="col-span-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
      </div>
      <p class="w-full break-keep text-center text-(length:--x-text-xs) text-(--x-text-3)">예상치예요. 실제 차감은 생성 화면에 표시돼요.</p>
      <p class="w-full break-keep text-(length:--x-text-xs) text-(--x-text-3)">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
      <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">480p 초안으로 먼저 확인하세요.</p>
      <h2 class="pt-6 text-(length:--x-text-sm) font-medium leading-[26px] text-(--x-text)">워크스페이스</h2>
      <p class="text-(length:--x-text-xs) text-(--x-text-3)">조직 구독·Enterprise 전용이에요.</p>
      <XCard class="gap-0 p-0">
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) pb-5 pt-4">
          <div></div>
          <div>
            <p class="px-3 text-(length:--x-text-sm) text-(--x-text)">개인 구독</p>
            <p class="mt-1 px-3 text-xs text-(--x-text)">Lite</p>
            <p class="mt-1 px-3 text-(length:--x-text-xs) text-(--x-text-3)">워크스페이스 없음</p>
          </div>
          <div>
            <p class="px-3 text-(length:--x-text-sm) text-(--x-text)">조직 구독</p>
            <p class="mt-1 px-3 text-(length:--x-text-sm) text-(--x-text)">Plus</p>
            <p class="mt-1 px-3 text-(length:--x-text-xs) text-(--x-text-3)">연간 계약 · 연 1회 일시불</p>
          </div>
          <div>
            <p class="px-3 text-(length:--x-text-sm) text-(--x-text)">Enterprise</p>
            <p class="mt-1 px-3 text-(length:--x-text-xs) text-(--x-text-3)">신청 후 심사</p>
            <div class="mt-2 px-3">
              <XButton as="a" href="#screen-46" variant="outline" class="h-8 whitespace-nowrap px-4 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
            </div>
          </div>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">워크스페이스 인원(본인 포함)</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">—</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">무제한</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">멤버 초대</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">Plus 이상</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">조직 프로젝트별 크레딧 배분·회수</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✓</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">조직 프로젝트 예산 요청·승인</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✓</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">내 크레딧을 워크스페이스로 옮기기</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✓</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">만료 예정 크레딧 확인·7일 전 알림</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✓</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">크레딧 추가 요청</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">크레딧 기한</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">다음 결제일에 사라짐</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">지급일부터 1년</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">별도 협의</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">가격</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">₩9,900 / 월부터</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">플랜별 월 요금 × 12 / 년(연 1회 일시불)</p>
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">별도 협의</p>
        </div>
      </XCard>
      <p class="w-full break-keep text-(length:--x-text-xs) text-(--x-text-3)">신청 후 심사해 안내해요.</p>
      <h2 class="pt-6 text-(length:--x-text-sm) font-medium leading-[26px] text-(--x-text)">기능별 단가</h2>
      <p class="text-xs text-(--x-text-3)">Seedance 영상 길이별 차감 크레딧이에요.</p>
      <XCard class="gap-0 p-0">
<div class="grid grid-cols-[165.1px_132.9px_132.9px_134.8px_134.8px_417.4px] border-b border-(--x-border) pb-3 pt-2">
          <p class="pl-4 text-(length:--x-text-xs) text-(--x-text-3)">해상도</p>
          <p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text-3)">1초</p>
          <p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text-3)">5초</p>
          <p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text-3)">10초</p>
          <p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text-3)">15초</p>
          <p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text-3)">영상 레퍼런스 입력 시 1초</p>
        </div>
<div class="grid grid-cols-[165.1px_132.9px_132.9px_134.8px_134.8px_417.4px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">480p</p>
          <p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">41</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">205</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">410</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">615</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">24</p>
        </div>
<div class="grid grid-cols-[165.1px_132.9px_132.9px_134.8px_134.8px_417.4px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">720p</p>
          <p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">92</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">460</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">920</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">1,380</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">55</p>
        </div>
<div class="grid grid-cols-[165.1px_132.9px_132.9px_134.8px_134.8px_417.4px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-4 text-(length:--x-text-xs) text-(--x-text)">1080p</p>
          <p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">226</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">1,130</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">2,260</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">3,390</p><p class="pr-4 text-right text-(length:--x-text-xs) text-(--x-text)">135</p>
        </div>
      </XCard>
      <p class="w-full break-keep text-(length:--x-text-sm) text-(--x-text-3)">영상 레퍼런스 할인 단가 적용</p>
      <h2 class="pt-6 text-sm font-medium leading-[26px] text-(--x-text)">자주 묻는 것</h2>
      <div class="flex w-[760px] flex-col gap-2 pb-4 pt-3" @click="onFaqClick">
<div class="pb-3 pt-3">
          <p class="cursor-pointer text-xs font-medium text-(--x-text)" data-faq="0">▼ 남은 크레딧은 다음 달로 넘어가나요?</p>
          <p v-show="faqOpen === 0" class="mt-2 text-sm leading-relaxed text-(--x-text-3)">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.</p>
        </div>
<div class="pb-3 pt-3">
          <p class="cursor-pointer text-xs font-medium text-(--x-text)" data-faq="1">▶ 요금제마다 쓸 수 있는 모델이 다른가요?</p>
          <p v-show="faqOpen === 1" class="mt-2 text-sm leading-relaxed text-(--x-text-3)">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
        </div>
<div class="pb-3 pt-3">
          <p class="cursor-pointer text-xs font-medium text-(--x-text)" data-faq="2">▶ 생성이 실패하면 크레딧은요?</p>
          <p v-show="faqOpen === 2" class="mt-2 text-sm leading-relaxed text-(--x-text-3)">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
        </div>
<div class="pb-3 pt-3">
          <p class="cursor-pointer text-xs font-medium text-(--x-text)" data-faq="3">▶ 환불은 어떻게 하나요?</p>
          <p v-show="faqOpen === 3" class="mt-2 text-sm leading-relaxed text-(--x-text-3)">결제 후 7일 이내라면, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
        </div>
<div class="pb-3 pt-3">
          <p class="cursor-pointer text-xs font-medium text-(--x-text)" data-faq="4">▶ 해지하면 어떻게 되나요?</p>
          <p v-show="faqOpen === 4" class="mt-2 text-sm leading-relaxed text-(--x-text-3)">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요.</p>
        </div>
      </div>
    </main>
  </div>
  <XModal v-show="showPay" class="z-10" @close="showPay = false">
  <XCard role="dialog" aria-modal="true" aria-label="구독 결제" class="x-modal sticky top-6 z-20 mx-auto w-full max-w-[420px] gap-0 px-5 py-5 shadow-xl">
    <CardHeader class="flex h-10 flex-row items-center justify-between gap-2 px-0">
      <CardTitle class="text-(length:--x-text-xl) leading-[27px]">{{ selected.name }} 구독</CardTitle>
      <button type="button" class="flex h-10 w-[55px] shrink-0 cursor-pointer items-center justify-center text-(length:--x-text-sm) text-(--x-text-3)" @click="showPay = false">닫기</button>
    </CardHeader>
    <CardContent class="space-y-2 px-0 pt-4 text-(length:--x-text-sm)">
      <div class="flex gap-2">
        <XButton variant="outline" class="h-9 flex-1 bg-white/[0.03] text-(length:--x-text-sm)" :class="{ 'border-(--x-brand) text-(--x-brand)': payMode === 'personal' }" @click="payMode = 'personal'">개인 월간</XButton>
        <XButton variant="outline" class="h-9 flex-1 bg-white/[0.03] text-(length:--x-text-sm)" :class="{ 'border-(--x-brand) text-(--x-brand)': payMode === 'org' }" @click="payMode = 'org'">조직 연간</XButton>
      </div>
      <div class="pay-row"><span class="pay-row-label">이번 결제</span><span>₩{{ fmt(payAmount) }} · 부가세 포함{{ payMode === 'org' ? ' · 연 1회 일시불' : ' · 매월 자동결제' }}</span></div>
      <div class="pay-row"><span class="pay-row-label">크레딧 지급</span><span v-if="payMode === 'org'">매월 {{ fmt(selected.credits) }} 크레딧 지급(지급일부터 1년)</span><span v-else>결제 즉시 {{ fmt(selected.credits) }} 크레딧 · 이월 없음</span></div>
      <div class="pay-row"><span class="pay-row-label">{{ payMode === 'org' ? '다음 갱신일' : '다음 결제일' }}</span><span>{{ renewDate }}</span></div>
      <div class="pay-row"><span class="pay-row-label">해지하면</span><span v-if="payMode === 'org'" class="pay-row-value">해지한 달 말일까지 유지되고 그 뒤 종료돼요</span><span v-else class="pay-row-value">다음 결제일부터 자동 결제가 멈춰요 · 일할 환불은 없어요 · 쓰지 않은 크레딧은 다음 결제일에 사라져요</span></div>
      <p class="border-t border-(--x-border) pt-3 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><span v-if="payMode === 'org'">계약 총액: ₩{{ fmt(payAmount) }} (연간 일시불) 실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 크레딧은 매월 지급되고 지급일부터 1년 동안 쓸 수 있어요. 다음 갱신일: {{ renewDate }} 환불 조건: 결제 후 7일 이내, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</span><span v-else>실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 매월 자동결제돼요. 다음 결제일: {{ renewDate }} 쓰지 않은 구독 크레딧은 다음 결제일에 사라지고 이월되지 않아요. 환불 조건: 결제 후 7일 이내, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요.</span></p>
      <p v-if="payMode === 'personal'" class="text-(length:--x-text-sm) text-(--x-brand)">요금제를 바꾸면 지금 남은 구독 크레딧 <XCreditBadge variant="amount" />개는 사라져요</p>
    </CardContent>
    <CardFooter class="flex justify-end gap-2 px-0">
      <XButton variant="outline" class="h-10 bg-white/[0.03]" @click="showPay = false">취소</XButton>
      <XButton as="a" href="#screen-03" class="h-10 font-bold">결제하기</XButton>
    </CardFooter>
  </XCard>
  </XModal>
  </template>
  <template v-else-if="device === 'pc' && state === 'pay-failed'">
<XHeader device="pc" class="h-16 shrink-0 gap-2">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <XButton as="a" href="#screen-06" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-10" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-13" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">영상 ▾</XButton>
    <a href="#screen-17" class="contents"><span class="shrink-0 whitespace-nowrap px-1 text-xs text-(--x-text)">오디오</span></a>
    <a href="#screen-22" class="contents"><span class="shrink-0 whitespace-nowrap px-1 text-xs text-(--x-text)">커뮤니티</span></a>
    <div class="ml-auto flex shrink-0 items-center gap-2">
      <div class="flex shrink-0 items-center gap-2">
      <a href="#screen-45" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</span></a>
      <a href="#screen-20" class="contents"><span class="whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">요금</span></a>
      <a href="#screen-43" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</span></a>
    <a href="#screen-46" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</span></a>
      </div>
      <XButton as="a" href="#screen-04" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
      <XButton as="a" href="#screen-37" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
      <XButton as="a" href="#screen-18" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">프로젝트 29</XButton>
      <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">새 소식</XButton>
      <a href="#screen-20" class="contents"><span class="whitespace-nowrap text-sm text-(--x-text)"><XCreditBadge /></span></a>
      <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</span></a>
    </div>
  </XHeader>
  <div class="flex">
<aside class="flex w-[206px] shrink-0 flex-col gap-0.5 overflow-hidden border-r border-(--x-border) bg-(--x-panel) px-2.5 py-2.5">
    <span class="px-2 pt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</span>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">홈</span>
    <XButton as="a" href="#screen-03" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">홈</XButton>
    <XButton as="a" href="#screen-18" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">프로젝트<span class="ml-auto text-xs text-(--x-text-3)">29</span></XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</span>
    <XButton as="a" href="#screen-06" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">어떻게 시작할까요?</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</span>
    <XButton as="a" href="#screen-09" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">Turn</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">보드</span>
    <XButton as="a" href="#screen-41" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">Flex Board</XButton>
    <XButton as="a" href="#screen-42" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">Blocking Board</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">이미지</span>
    <XButton as="a" href="#screen-10" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">이미지 생성</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">배경 지우기</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">옷 바꾸기</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">영상</span>
    <XButton as="a" href="#screen-13" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">영상 생성</XButton>
    <XButton as="a" href="#screen-16" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">립싱크</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</span>
    <XButton as="a" href="#screen-17" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">커뮤니티</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">전체 도구 보기</XButton>
    <div class="mt-auto pt-2">
    <XButton as="a" href="#screen-37" variant="ghost" class="h-9 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">« 메뉴 접기</XButton>
    </div>
  </aside>
<main class="x-page min-w-0 flex-1">
      <div class="x-page-head">
        <p class="x-eyebrow">요금제</p>
        <h1 class="x-h1">모든 기능을 하나의 구독으로</h1>
        <p class="x-subtitle">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
      </div>
      <div class="flex items-center gap-2">
        <XButton variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)" :class="planTab === 'sub' ? 'border-(--x-brand) bg-white/[0.06]' : ''" @click="planTab = 'sub'">구독</XButton>
        <XButton variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)" :class="planTab === 'pack' ? 'border-(--x-brand) bg-white/[0.06]' : ''" @click="planTab = 'pack'">크레딧 팩</XButton>
      </div>
      <div class="flex min-h-[50px] flex-wrap items-center gap-3 pt-5">
        <div class="ml-auto flex items-center gap-2">
          <XButton variant="outline" class="h-8 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)" :class="billing === 'monthly' ? 'border-(--x-brand) bg-white/[0.06]' : ''" @click="billing = 'monthly'">월간 결제</XButton>
          <XButton variant="outline" class="h-8 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)" :class="billing === 'yearly' ? 'border-(--x-brand) bg-white/[0.06]' : ''" @click="billing = 'yearly'">연간 결제</XButton>
        </div>
        <span class="min-w-0 text-(length:--x-text-xs) text-(--x-text-3)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</span>
      </div>
      <PlanCalculator v-model:recommended="recommended" class="mt-6 mb-4" />
      <div v-show="planTab === 'sub'" class="grid grid-cols-3 gap-4">
<XCard v-for="p in plans" :key="p.name" class="relative gap-0 p-5" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
        <span v-if="p.popular" class="absolute -top-[9px] left-[44px] block h-[17px] text-(length:--x-text-xs) font-medium text-(--x-brand)">가장 많이 고름</span>
        <p class="text-(length:--x-text-base) text-(--x-text)">{{ p.name }}</p>
        <p class="mt-2"><span class="text-(length:--x-text-2xl) text-(--x-text)">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }}</span><span class="text-(length:--x-text-xs) text-(--x-text-3)"> {{ billing === 'yearly' ? '/년' : '/월' }}</span></p>
        <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">부가세 포함</p>
        <p class="mt-2 text-xs text-(--x-text)">매달 {{ fmt(p.credits) }} 크레딧</p>
        <div class="mt-2 flex flex-col gap-2">
          <div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-xs text-(--x-text)">Seedance 2.5 · 480p</span><span class="text-xs font-bold text-(--x-text)">약 {{ fmt(secs(p.credits, 41)) }}초</span></div>
          <div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-xs text-(--x-text)">Seedance 2.5 · 720p</span><span class="text-xs font-bold text-(--x-text)">약 {{ fmt(secs(p.credits, 92)) }}초</span></div>
          <div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-xs text-(--x-text)">Seedance 2.5 · 1080p</span><span class="text-xs font-bold text-(--x-text)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
        </div>
        <XButton as="a" href="#screen-21" class="mt-2 h-10 w-full whitespace-nowrap font-bold" :class="p.popular ? 'bg-(--x-brand) text-black hover:bg-(--x-brand)/90' : 'border border-(--x-border) bg-white/[0.03] text-(--x-text) hover:bg-white/[0.06]'">{{ p.name }} 시작하기</XButton>
      </XCard>
      </div>
      <div v-show="planTab === 'pack'" class="grid grid-cols-2 gap-4">
<XCard v-for="p in packs" :key="p.name" class="gap-0 p-5">
        <p class="text-(length:--x-text-base) text-(--x-text)">{{ p.name }}</p>
        <p class="mt-2"><span class="text-(length:--x-text-2xl) text-(--x-text)">₩{{ fmt(p.price) }}</span></p>
        <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">부가세 포함</p>
        <p class="mt-2 text-xs text-(--x-text)">{{ fmt(p.credits) }} 크레딧</p>
        <div class="mt-2 flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-xs text-(--x-text)">Seedance 2.5 · 1080p</span><span class="text-xs font-bold text-(--x-text)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
        <XButton as="a" href="#screen-21" class="mt-2 h-10 w-full whitespace-nowrap border bg-(--x-elevated) font-bold text-(--x-text) hover:bg-(--x-hover)">구매하기</XButton>
      </XCard>
      <p class="col-span-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
      </div>
      <p class="text-center text-(length:--x-text-sm) text-(--x-text-3)">예상치예요. 실제 차감은 생성 화면에 표시돼요.</p>
      <p class="text-(length:--x-text-sm) text-(--x-text)">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
      <p class="mt-2 text-(length:--x-text-sm) text-(--x-text-3)">480p 초안으로 먼저 확인하세요.</p>
      <h2 class="mt-6 text-(length:--x-text-sm) font-medium text-(--x-text)">워크스페이스</h2>
      <p class="mt-3 text-(length:--x-text-xs) text-(--x-text-3)">조직 구독·Enterprise 전용이에요.</p>
      <XCard class="gap-0 p-0">
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) pb-4">
          <div></div>
          <div>
            <p class="text-(length:--x-text-sm) text-(--x-text)">개인 구독</p>
            <p class="mt-1 text-xs text-(--x-text)">Lite</p>
            <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">워크스페이스 없음</p>
          </div>
          <div>
            <p class="text-(length:--x-text-sm) text-(--x-text)">조직 구독</p>
            <p class="mt-1 text-(length:--x-text-sm) text-(--x-text)">Plus</p>
            <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">연간 계약 · 연 1회 일시불</p>
          </div>
          <div>
            <p class="text-(length:--x-text-sm) text-(--x-text)">Enterprise</p>
            <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">신청 후 심사</p>
            <div class="mt-2">
              <XButton as="a" href="#screen-46" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)">이용 신청</XButton>
            </div>
          </div>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">워크스페이스 인원(본인 포함)</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">—</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">무제한</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">멤버 초대</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">Plus 이상</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">조직 프로젝트별 크레딧 배분·회수</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✓</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">조직 프로젝트 예산 요청·승인</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✓</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">내 크레딧을 워크스페이스로 옮기기</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✓</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">만료 예정 크레딧 확인·7일 전 알림</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✓</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">크레딧 추가 요청</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✕</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">크레딧 기한</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">다음 결제일에 사라짐</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">지급일부터 1년</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">별도 협의</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">가격</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">₩9,900 / 월부터</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">플랜별 월 요금 × 12 / 년(연 1회 일시불)</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">별도 협의</p>
        </div>
      </XCard>
      <p class="text-(length:--x-text-xs) text-(--x-text-3)">신청 후 심사해 안내해요.</p>
      <h2 class="mt-6 text-(length:--x-text-sm) font-medium text-(--x-text)">기능별 단가</h2>
      <p class="mt-3 text-xs text-(--x-text-3)">Seedance 영상 길이별 차감 크레딧이에요.</p>
      <XCard class="gap-0 p-0">
<div class="grid grid-cols-[165px_133px_133px_135px_135px_417px] gap-0 border-b border-(--x-border) py-2">
          <p class="text-(length:--x-text-xs) text-(--x-text-3)">해상도</p>
          <p class="text-(length:--x-text-xs) text-(--x-text-3)">1초</p>
          <p class="text-(length:--x-text-xs) text-(--x-text-3)">5초</p>
          <p class="text-(length:--x-text-xs) text-(--x-text-3)">10초</p>
          <p class="text-(length:--x-text-xs) text-(--x-text-3)">15초</p>
          <p class="text-(length:--x-text-xs) text-(--x-text-3)">영상 레퍼런스 입력 시 1초</p>
        </div>
<div class="grid grid-cols-[165px_133px_133px_135px_135px_417px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">480p</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">41</p><p class="text-(length:--x-text-xs) text-(--x-text)">205</p><p class="text-(length:--x-text-xs) text-(--x-text)">410</p><p class="text-(length:--x-text-xs) text-(--x-text)">615</p><p class="text-(length:--x-text-xs) text-(--x-text)">24</p>
        </div>
<div class="grid grid-cols-[165px_133px_133px_135px_135px_417px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">720p</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">92</p><p class="text-(length:--x-text-xs) text-(--x-text)">460</p><p class="text-(length:--x-text-xs) text-(--x-text)">920</p><p class="text-(length:--x-text-xs) text-(--x-text)">1,380</p><p class="text-(length:--x-text-xs) text-(--x-text)">55</p>
        </div>
<div class="grid grid-cols-[165px_133px_133px_135px_135px_417px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-(length:--x-text-xs) text-(--x-text)">1080p</p>
          <p class="text-(length:--x-text-xs) text-(--x-text)">226</p><p class="text-(length:--x-text-xs) text-(--x-text)">1,130</p><p class="text-(length:--x-text-xs) text-(--x-text)">2,260</p><p class="text-(length:--x-text-xs) text-(--x-text)">3,390</p><p class="text-(length:--x-text-xs) text-(--x-text)">135</p>
        </div>
      </XCard>
      <p class="text-(length:--x-text-sm) text-(--x-text-3)">영상 레퍼런스 할인 단가 적용</p>
      <h2 class="mt-6 text-sm font-medium text-(--x-text)">자주 묻는 것</h2>
      <div class="flex w-[760px] flex-col gap-2">
<div>
          <p class="text-xs font-medium text-(--x-text)">▼ 남은 크레딧은 다음 달로 넘어가나요?</p>
          <p class="mt-1 text-sm leading-relaxed text-(--x-text-3)">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.</p>
        </div>
<div>
          <p class="text-xs font-medium text-(--x-text)">▶ 요금제마다 쓸 수 있는 모델이 다른가요?</p>
          <p class="mt-1 text-sm leading-relaxed text-(--x-text-3)">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
        </div>
<div>
          <p class="text-xs font-medium text-(--x-text)">▶ 생성이 실패하면 크레딧은요?</p>
          <p class="mt-1 text-sm leading-relaxed text-(--x-text-3)">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
        </div>
<div>
          <p class="text-xs font-medium text-(--x-text)">▶ 환불은 어떻게 하나요?</p>
          <p class="mt-1 text-sm leading-relaxed text-(--x-text-3)">결제 후 7일 이내라면, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
        </div>
<div>
          <p class="text-xs font-medium text-(--x-text)">▶ 해지하면 어떻게 되나요?</p>
          <p class="mt-1 text-sm leading-relaxed text-(--x-text-3)">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요. </p>
        </div>
      </div>
    </main>
  </div>
  <XModal v-show="showFail" class="z-10" @close="showFail = false">
    <XCard role="dialog" aria-modal="true" aria-label="결제를 승인하지 못했어요" class="x-modal sticky top-6 mx-auto w-[420px] gap-4 p-5">
      <div class="flex items-center justify-between gap-3">
        <p class="text-(length:--x-text-sm) font-medium text-(--x-text)">결제를 승인하지 못했어요</p>
        <XButton variant="ghost" class="h-10 shrink-0 whitespace-nowrap px-3 font-medium text-(length:--x-text-sm) text-(--x-text) hover:bg-white/[0.06]" @click="showFail = false">닫기</XButton>
      </div>
      <div class="flex h-[72px] items-center gap-3">
        <!-- Figma 오류 아이콘 44×44 자리 (에셋 없음) -->
        <div class="h-11 w-11 shrink-0"></div>
        <div>
          <p class="text-(length:--x-text-sm) font-medium text-(--x-text)">카드 승인 거절</p>
          <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">카드 정보나 결제 한도를 확인한 뒤 다시 결제해 주세요.</p>
        </div>
      </div>
      <div class="flex flex-col gap-2 border-t border-(--x-border) pt-3">
        <div class="flex items-center justify-between text-(length:--x-text-xs)">
          <span class="text-(--x-text-3)">선택한 요금제</span>
          <span class="text-(--x-text)">Plus · 연간 일시불</span>
        </div>
        <div class="flex items-center justify-between text-(length:--x-text-xs)">
          <span class="text-(--x-text-3)">결제 예정 금액</span>
          <span class="text-(--x-text)">₩298,800 · 부가세 포함</span>
        </div>
      </div>
            <p class="text-sm text-(--x-text)">청구되지 않았고 기존 요금제와 크레딧은 그대로예요.</p>
      <!-- ORG-1212-01: 카드 등록 거절 안내·재시도 (문구 확정 DEC-1214-02 전 일반 문구) -->
      <div class="rounded-(--x-radius-md) border border-(--x-border) bg-white/[0.03] p-3">
        <p class="text-(length:--x-text-sm) font-medium text-(--x-text)">카드 등록이 거절됐어요</p>
        <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">카드사에서 등록을 승인하지 않았어요. 카드 정보와 한도를 확인한 뒤 다시 등록해 주세요. 등록만으로는 청구되지 않아요.</p>
      </div>
      <div class="flex justify-end gap-2">
        <XButton as="a" href="#screen-20" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap" @click="showFail = false">요금제 보기</XButton>
        <XButton as="a" href="#screen-21" class="h-10 whitespace-nowrap" @click="showFail = false">결제 다시 시도</XButton>
      </div>
    </XCard>
  </XModal>
  </template>
  <PricingTabletScreen v-else-if="device === 'ta'" :state="state" />
  <PricingMobileScreen v-else :state="state" />
</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
/* F5: 결제 확인 행 — PC는 라벨 왼쪽·값 오른쪽, 모바일은 라벨 위·값 아래 1열 */
.pay-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
.pay-row-label { flex-shrink: 0; color: var(--x-text-3); white-space: nowrap; }
.pay-row-value { text-align: right; }
@media (max-width: 639px) {
  .pay-row { flex-direction: column; gap: 2px; }
  .pay-row-value { text-align: left; }
}
</style>

<style>
/* 결제 모달 sticky 복구 (원본 pc-21·pc-37·mo-29·mo-38 전역 스타일 그대로):
   1208.vue의 .screen-wrap{overflow-x:auto}가 overflow-y를 auto로 계산하게 만들어
   래퍼 자체가 스크롤 컨테이너가 되고, 그 안의 sticky 카드가 섹션 상단에 고정된 채
   뷰포트와 함께 올라가 버린다. 해당 화면 래퍼만 overflow-x:visible로 풀어
   뷰포트가 sticky 기준이 되게 한다. fixed 미사용, 기존 sticky top 유지. */
.handoff .screen-wrap:has(> #screen-21) { overflow-x: visible; }
.handoff .screen-wrap:has(> #screen-37) { overflow-x: visible; }
.handoff .screen-wrap:has(> #mo-21) { overflow-x: visible; }
.handoff .screen-wrap:has(> #mo-37) { overflow-x: visible; }
</style>
