<!-- 20 PC · S-04 요금제 — Figma 1208_대표공지_VIVE_AI 1:11029 · rebuilt as shadcn-vue + Tailwind flex/grid · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { Compass, Globe } from '@lucide/vue'
import { ref } from 'vue'

const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const sidebarCollapsed = ref(false)
const planTab = ref('sub')
const recommended = ref('Pro')
const billingCycle = ref('monthly')
const plans = [
  { name: 'Lite', price: 9900, credits: 2000 },
  { name: 'Plus', price: 24900, credits: 5100, popular: true },
  { name: 'Pro', price: 49900, credits: 10500 },
  { name: 'Studio', price: 99900, credits: 22500 },
  { name: 'Max', price: 199000, credits: 46800 },
]
// 조직 구독 워크스페이스 인원 (비교표 기준)
const orgSeats = { Lite: 1, Plus: 3, Pro: 5, Studio: 10, Max: 20 }
const packs = [
  { name: 'Starter V1', credits: 2020, price: 10450 },
  { name: 'Starter V2', credits: 6200, price: 31350 },
  { name: 'Pro V1', credits: 10500, price: 52250 },
  { name: 'Pro V2', credits: 21500, price: 99000 },
]
const fmt = (n) => n.toLocaleString('ko-KR')
const secs = (credits, rate) => Math.floor(credits / rate)

</script>
<template>
<section id="screen-20" class="screen x-polish" data-title="20 PC · S-04 요금제" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6">
    <a href="#screen-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="studioOpen = !studioOpen">스튜디오 ▾</Button><div v-show="studioOpen" @click="studioOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="imageOpen = !imageOpen">이미지 ▾</Button><div v-show="imageOpen" @click="imageOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="videoOpen = !videoOpen">영상 ▾</Button><div v-show="videoOpen" @click="videoOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-13" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">영상 생성</a><a href="#screen-16" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">립싱크</a></div></div>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3 text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">이용 신청</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent w-9 px-0 justify-center text-[12px] text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
    <Button as="a" href="#screen-20" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 29</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[13px] text-(--x-text)">J</div></a>
  </div>
  <div class="flex" style="height:830px">
  <aside v-show="!sidebarCollapsed" class="flex w-[206px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <Input placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-[33px] shrink-0 border-(--x-border) bg-white/[0.03] text-[12px] text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="shrink-0 px-2 x-aux">홈</p>
    <Button as="a" href="#screen-03" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">홈</Button>
    <Button as="a" href="#screen-18" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">프로젝트<span class="ml-auto text-[12px] text-(--x-text-3)">29</span></Button>
    <p class="shrink-0 px-2 x-aux">스튜디오</p>
    <Button as="a" href="#screen-06" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">어떻게 시작할까요?</Button>
    <p class="shrink-0 px-2 x-aux">인물·공간 준비</p>
    <Button as="a" href="#screen-09" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Turn</Button>
    <p class="shrink-0 px-2 x-aux">연출 — 둘 중 하나</p>
    <Button as="a" href="#screen-41" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Flex Board</Button>
    <Button as="a" href="#screen-42" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Blocking Board</Button>
    <p class="shrink-0 px-2 x-aux">이미지</p>
    <Button as="a" href="#screen-10" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 생성</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 업스케일</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">배경 지우기</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">옷 바꾸기</Button>
    <p class="shrink-0 px-2 x-aux">영상</p>
    <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">영상 생성</Button>
    <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">립싱크</Button>
    <p class="shrink-0 px-2 x-aux">오디오 · 커뮤니티</p>
    <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">전체 도구 보기</Button>
    <Button variant="ghost" class="mt-auto h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)" @click="sidebarCollapsed = !sidebarCollapsed">« 메뉴 접기</Button>
  </aside>
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-[14px] text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="min-w-0 flex-1 overflow-y-auto x-page-pc pt-10 pb-16">
    <div class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-1.5"><p class="x-eyebrow shrink-0">요금제</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><h1 class="x-h1">모든 기능을 하나의 구독으로</h1></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" @click="planTab = 'sub'" :class="{ 'toggle-active': planTab === 'sub' }">구독</Button>
        <Button variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" @click="planTab = 'pack'" :class="{ 'toggle-active': planTab === 'pack' }">크레딧 팩</Button>
        <Button variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" @click="planTab = 'org'" :class="{ 'toggle-active': planTab === 'org' }">조직 요금제</Button>
      </div>
      <p class="x-subtitle w-full max-w-[720px]">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" @click="billingCycle = 'monthly'" :class="{ 'toggle-active': billingCycle === 'monthly' }">월간 결제</Button>
        <Button variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" @click="billingCycle = 'yearly'" :class="{ 'toggle-active': billingCycle === 'yearly' }">연간 결제</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 leading-relaxed x-aux">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</p></div>
      <PlanCalculator v-model:recommended="recommended" />
      <div v-show="planTab === 'sub'" class="mt-4 grid shrink-0 grid-cols-3 gap-5">
<Card v-for="p in plans" :key="p.name" class="flex flex-col gap-3 rounded-2xl bg-(--x-card) p-6 text-(--x-text)" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
<div class="flex flex-wrap items-center gap-1.5"><span class="text-[20px] font-bold tracking-[-0.2px] text-(--x-text-strong)">{{ p.name }}</span><span v-if="p.popular" class="x-eyebrow ml-auto">가장 많이 고름</span></div>
<div class="flex flex-wrap items-baseline gap-1.5"><span class="text-[32px] font-extrabold leading-none tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(billingCycle === 'yearly' ? p.price * 12 : p.price) }}</span><span class="leading-relaxed x-aux">{{ billingCycle === 'yearly' ? '/년' : '/월' }}</span></div>
<div class="flex flex-wrap items-center gap-1.5"><span class="leading-relaxed x-aux">부가세 포함</span></div>
<div class="flex flex-wrap items-center gap-1.5"><span class="text-[14px] font-semibold text-(--x-text)">매달 {{ fmt(p.credits) }} 크레딧</span></div>
<div class="flex flex-wrap items-center justify-between gap-1.5"><span class="text-[12px] leading-relaxed">Seedance 2.5 · 480p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 41)) }}초</span></div>
<div class="flex flex-wrap items-center justify-between gap-1.5"><span class="text-[12px] leading-relaxed">Seedance 2.5 · 720p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 92)) }}초</span></div>
<div class="flex flex-wrap items-center justify-between gap-1.5"><span class="text-[12px] leading-relaxed">Seedance 2.5 · 1080p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
<Button as="a" href="#screen-21" class="mt-2 h-12 w-full shrink-0 whitespace-nowrap text-[14px] font-bold" :class="p.popular ? 'bg-(--x-brand) text-black hover:bg-(--x-brand)/90' : 'border border-(--x-border-strong) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)'">{{ p.name }} 시작하기</Button>
</Card></div>
<div v-show="planTab === 'org'" class="mt-4 grid shrink-0 grid-cols-3 gap-5">
<Card v-for="p in plans" :key="'org-' + p.name" class="flex flex-col gap-3 rounded-2xl border-(--x-border) bg-(--x-card) p-6 text-(--x-text)">
<div class="flex flex-wrap items-center gap-1.5"><span class="text-[20px] font-bold tracking-[-0.2px] text-(--x-text-strong)">{{ p.name }}</span><span class="x-eyebrow ml-auto">워크스페이스 {{ orgSeats[p.name] }}명</span></div>
<div class="flex flex-wrap items-baseline gap-1.5"><span class="text-[32px] font-extrabold leading-none tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(p.price * 12) }}</span><span class="leading-relaxed x-aux">/년 · 연 1회 일시불</span></div>
<div class="flex flex-wrap items-center gap-1.5"><span class="leading-relaxed x-aux">부가세 포함 · 월 요금 × 12</span></div>
<div class="flex flex-wrap items-center gap-1.5"><span class="text-[14px] font-semibold text-(--x-text)">매달 {{ fmt(p.credits) }} 크레딧 지급 (지급일부터 1년)</span></div>
<Button as="a" href="#screen-21" class="mt-2 h-12 w-full shrink-0 whitespace-nowrap border border-(--x-border-strong) bg-(--x-elevated) text-[14px] font-bold text-(--x-text) hover:bg-(--x-hover)">조직 연간 결제</Button>
</Card></div>
<div v-show="planTab === 'pack'" class="mt-4 grid shrink-0 grid-cols-2 gap-5">
<Card v-for="p in packs" :key="p.name" class="flex flex-col gap-3 rounded-2xl border-(--x-border) bg-(--x-card) p-6 text-(--x-text)">
<div class="flex flex-wrap items-center gap-1.5"><span class="text-[20px] font-bold tracking-[-0.2px] text-(--x-text-strong)">{{ p.name }}</span></div>
<div class="flex flex-wrap items-baseline gap-1.5"><span class="text-[32px] font-extrabold leading-none tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(p.price) }}</span></div>
<div class="flex flex-wrap items-center gap-1.5"><span class="leading-relaxed x-aux">부가세 포함</span></div>
<div class="flex flex-wrap items-center gap-1.5"><span class="text-[14px] font-semibold text-(--x-text)">{{ fmt(p.credits) }} 크레딧</span></div>
<div class="flex flex-wrap items-center justify-between gap-1.5"><span class="text-[12px] leading-relaxed">Seedance 2.5 · 1080p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
<Button as="a" href="#screen-21" class="mt-2 h-12 w-full shrink-0 whitespace-nowrap border border-(--x-border-strong) bg-(--x-elevated) text-[14px] font-bold text-(--x-text) hover:bg-(--x-hover)">구매하기</Button>
</Card>
<p class="col-span-2 w-full leading-relaxed x-aux">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
</div>
<p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">예상치예요. 실제 차감은 생성 화면에 표시돼요.</p>
      <h2 class="x-h2">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</h2>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">480p 초안으로 먼저 확인하세요. </p>
      <div class="flex flex-wrap items-center gap-1.5"><h2 class="x-h2 mt-8 shrink-0">워크스페이스</h2></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">조직 구독·Enterprise 전용이에요.</p>
      <div class="w-full shrink-0 rounded-xl border border-(--x-border) bg-(--x-card) px-4 py-3 text-[12px] leading-relaxed text-(--x-text)"><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) pb-2"><span></span><span>개인 구독<br><span class="text-(--x-text-3)">워크스페이스 없음</span></span><span>조직 구독<br><span class="text-(--x-text-3)">연간 계약 · 연 1회 일시불</span></span><span>Enterprise<br><span class="text-(--x-text-3)">신청 후 심사</span></span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>워크스페이스 인원(본인 포함)</span><span>—</span><span>Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</span><span>무제한</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>멤버 초대</span><span>✕</span><span>Plus 이상</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>조직 프로젝트별 크레딧 배분·회수</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>조직 프로젝트 예산 요청·승인</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>내 크레딧을 워크스페이스로 옮기기</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>만료 예정 크레딧 확인·7일 전 알림</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>크레딧 추가 요청</span><span>✕</span><span>✕</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>크레딧 기한</span><span>다음 결제일에 사라짐</span><span>지급일부터 1년</span><span>별도 협의</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>가격</span><span>₩9,900 / 월부터</span><span>플랜별 월 요금 × 12 / 년(연 1회 일시불)</span><span>별도 협의</span></div></div>
      <p class="w-full leading-relaxed x-aux">신청 후 심사해 안내해요.</p>
      <Button as="a" href="#screen-46" class="h-11 shrink-0 whitespace-nowrap rounded-xl bg-(--x-brand) px-5 text-[13px] font-bold text-black hover:bg-(--x-brand)/90">이용 신청</Button>
      <div class="flex flex-wrap items-center gap-1.5"><h2 class="x-h2 mt-8 shrink-0">기능별 단가</h2></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 영상 길이별 차감 크레딧이에요.</p></div>
      <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)"><div class="flex flex-wrap items-center gap-1.5"><span class="text-[12px] leading-relaxed">해상도</span><span class="text-[12px] leading-relaxed">1초</span><span class="text-[12px] leading-relaxed">5초</span><span class="text-[12px] leading-relaxed">10초</span><span class="text-[12px] leading-relaxed">15초</span><span class="text-[12px] leading-relaxed">영상 레퍼런스 입력 시 1초</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-[12px] leading-relaxed">480p</span><span class="text-[12px] leading-relaxed">41</span><span class="text-[12px] leading-relaxed">205</span><span class="text-[12px] leading-relaxed">410</span><span class="text-[12px] leading-relaxed">615</span><span class="text-[12px] leading-relaxed">24</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-[12px] leading-relaxed">720p</span><span class="text-[12px] leading-relaxed">92</span><span class="text-[12px] leading-relaxed">460</span><span class="text-[12px] leading-relaxed">920</span><span class="text-[12px] leading-relaxed">1,380</span><span class="text-[12px] leading-relaxed">55</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-[12px] leading-relaxed">1080p</span><span class="text-[12px] leading-relaxed">226</span><span class="text-[12px] leading-relaxed">1,130</span><span class="text-[12px] leading-relaxed">2,260</span><span class="text-[12px] leading-relaxed">3,390</span><span class="text-[12px] leading-relaxed">135</span></div></Card>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">영상 레퍼런스 할인 단가 적용</p>
      <div class="flex flex-wrap items-center gap-1.5"><h2 class="x-h2 mt-8 shrink-0">자주 묻는 것</h2></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[14px] font-semibold text-(--x-text-strong)">▼ 남은 크레딧은 다음 달로 넘어가나요?</p></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[14px] font-semibold text-(--x-text-strong)">▶ 요금제마다 쓸 수 있는 모델이 다른가요?</p></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[14px] font-semibold text-(--x-text-strong)">▶ 생성이 실패하면 크레딧은요?</p></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[14px] font-semibold text-(--x-text-strong)">▶ 환불은 어떻게 하나요?</p></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">결제 후 7일 이내라면, 사용하지 않은 크레딧만큼 부분 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[14px] font-semibold text-(--x-text-strong)">▶ 해지하면 어떻게 되나요?</p></div>
      <p class="x-body-sm w-full max-w-[860px] text-(--x-text-2)">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요. </p>
    </div>
  </div>
  </div>
</section>
</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
