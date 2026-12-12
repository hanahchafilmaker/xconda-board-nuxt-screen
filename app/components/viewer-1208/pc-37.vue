<!-- 37 PC · S-04 결제 — 승인 실패 — Figma 1208_대표공지_VIVE_AI 2556:4853 · rebuilt with shadcn-vue + Tailwind flex/grid 2026-12-10 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { Compass, Globe } from '@lucide/vue'
import { ref } from 'vue'

// 결제 승인 실패 모달: 이 화면 자체가 실패 상태라 기본 표시. 파일 안에 여는 버튼 없음.
const showPayFail = ref(true)
const billingPeriod = ref('yearly')
const recommended = ref('Pro')
const plans = [
  { name: 'Lite', price: 9900, credits: 2000 },
  { name: 'Plus', price: 24900, credits: 5100, popular: true },
  { name: 'Pro', price: 49900, credits: 10500 },
  { name: 'Studio', price: 99900, credits: 22500 },
  { name: 'Max', price: 199000, credits: 46800 },
]
const packs = [
  { name: 'Starter V1', credits: 2020, price: 10450 },
  { name: 'Starter V2', credits: 6200, price: 31350 },
  { name: 'Pro V1', credits: 10500, price: 52250 },
  { name: 'Pro V2', credits: 21500, price: 99000 },
]
const fmt = (n) => n.toLocaleString('ko-KR')
const secs = (credits, rate) => Math.floor(credits / rate)

const planTab = ref('sub')
</script>

<template>
<section id="screen-37" class="screen x-polish" data-title="37 PC · S-04 결제 — 승인 실패" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
<header class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) bg-(--x-panel) px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-xs">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-xs">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-xs">영상 ▾</Button>
    <a href="#screen-17" class="contents"><span class="shrink-0 whitespace-nowrap px-1 text-xs text-(--x-text)">오디오</span></a>
    <a href="#screen-22" class="contents"><span class="shrink-0 whitespace-nowrap px-1 text-xs text-(--x-text)">커뮤니티</span></a>
    <Button as="a" href="#screen-23" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-[12px]">AI에게 물어보기</Button>
    <Button as="a" href="#screen-13" class="h-9 border border-(--x-brand)/60 bg-transparent text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90 border-transparent shrink-0 whitespace-nowrap px-2.5 text-[12px]">AI에게 제작 맡기기</Button>
    <div class="ml-auto flex shrink-0 items-center gap-2">
      <div class="flex shrink-0 items-center gap-2">
      <a href="#screen-45" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">Workspace</span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="whitespace-nowrap text-[13px] text-(--x-text)">Hub</span></a>
      <a href="#screen-20" class="contents"><span class="whitespace-nowrap text-[12px] text-(--x-text)">요금</span></a>
      <a href="#screen-43" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">MCP</span></a>
    <a href="#screen-46" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">이용 신청</span></a>
      </div>
      <Button as="a" href="#screen-04" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-[12px]" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
      <Button as="a" href="#screen-37" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-xs"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
      <Button as="a" href="#screen-18" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-xs">프로젝트 29</Button>
      <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-[12px]">새 소식</Button>
      <a href="#screen-20" class="contents"><span class="whitespace-nowrap text-sm text-(--x-text)">개인 ✦ 52,587</span></a>
      <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-white/[0.03] text-[13px] text-(--x-text)">J</span></a>
    </div>
  </header>
  <div class="flex">
<aside class="flex w-[206px] shrink-0 flex-col gap-0.5 overflow-hidden border-r border-(--x-border) bg-(--x-panel) px-2.5 py-2.5">
    <span class="px-2 pt-1.5 text-[10px] text-(--x-text-3)">메뉴 찾기</span>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">홈</span>
    <Button as="a" href="#screen-03" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">홈</Button>
    <Button as="a" href="#screen-18" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">프로젝트<span class="ml-auto text-xs text-(--x-text-3)">29</span></Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">스튜디오</span>
    <Button as="a" href="#screen-06" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">어떻게 시작할까요?</Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">인물·공간 준비</span>
    <Button as="a" href="#screen-09" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">Turn</Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">연출 — 둘 중 하나</span>
    <Button as="a" href="#screen-41" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">Flex Board</Button>
    <Button as="a" href="#screen-42" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">Blocking Board</Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">이미지</span>
    <Button as="a" href="#screen-10" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">이미지 생성</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">이미지 업스케일</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">배경 지우기</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">옷 바꾸기</Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">영상</span>
    <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">영상 생성</Button>
    <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">립싱크</Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">오디오 · 커뮤니티</span>
    <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">오디오</Button>
    <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">커뮤니티</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">전체 도구 보기</Button>
    <div class="mt-auto pt-2">
    <Button as="a" href="#screen-37" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">« 메뉴 접기</Button>
    </div>
  </aside>
<main class="min-w-0 flex-1 px-[56px] pb-10 pt-6">
      <p class="text-xs text-(--x-text-3)">요금제</p>
      <h1 class="mt-2 text-xl font-medium text-(--x-text)">모든 기능을 하나의 구독으로</h1>
      <p class="mt-2 text-[11px] text-(--x-text-3)">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
      <div class="mt-[32px] flex items-center gap-2">
        <Button variant="outline" class="h-[34px] border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) whitespace-nowrap px-2.5 text-xs" :class="planTab === 'sub' ? 'border-(--x-brand) bg-white/[0.06]' : ''" @click="planTab = 'sub'">구독</Button>
        <Button variant="outline" class="h-[34px] border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) whitespace-nowrap px-2.5 text-[11px]" :class="planTab === 'pack' ? 'border-(--x-brand) bg-white/[0.06]' : ''" @click="planTab = 'pack'">크레딧 팩</Button>
      </div>
      <div class="flex h-[50px] items-center gap-3 pt-[20px]">
        <div class="ml-auto flex items-center gap-2">
          <Button variant="outline" class="h-[26px] border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) whitespace-nowrap px-2.5 text-[10px]" :class="billingPeriod === 'monthly' ? 'border-(--x-brand) bg-white/[0.06]' : ''" @click="billingPeriod = 'monthly'">월간 결제</Button>
          <Button variant="outline" class="h-[26px] border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) whitespace-nowrap px-2.5 text-[10px]" :class="billingPeriod === 'yearly' ? 'border-(--x-brand) bg-white/[0.06]' : ''" @click="billingPeriod = 'yearly'">연간 결제</Button>
        </div>
        <span class="whitespace-nowrap text-[10px] text-(--x-text-3)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</span>
      </div>
      <div v-show="planTab === 'sub'" class="grid grid-cols-3 gap-[16px]">
<Card v-for="p in plans" :key="p.name" class="relative gap-0 bg-(--x-card) p-[20px] text-(--x-text)" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
        <span v-if="p.popular" class="absolute -top-[9px] left-[44px] block h-[17px] text-[10px] font-medium text-(--x-brand)">가장 많이 고름</span>
        <p class="text-[17px] text-(--x-text)">{{ p.name }}</p>
        <p class="mt-[8px]"><span class="text-[26px] text-(--x-text)">₩{{ fmt(billingPeriod === 'yearly' ? p.price * 12 : p.price) }}</span><span class="text-[10px] text-(--x-text-3)"> {{ billingPeriod === 'yearly' ? '/년' : '/월' }}</span></p>
        <p class="mt-[8px] text-[10px] text-(--x-text-3)">부가세 포함</p>
        <p class="mt-[8px] text-xs text-(--x-text)">매달 {{ fmt(p.credits) }} 크레딧</p>
        <div class="mt-[8px] flex flex-col gap-[8px]">
          <div class="flex items-center justify-between border-t border-(--x-border) py-[8px]"><span class="text-xs text-(--x-text)">Seedance 2.5 · 480p</span><span class="text-xs font-bold text-(--x-text)">약 {{ fmt(secs(p.credits, 41)) }}초</span></div>
          <div class="flex items-center justify-between border-t border-(--x-border) py-[8px]"><span class="text-xs text-(--x-text)">Seedance 2.5 · 720p</span><span class="text-xs font-bold text-(--x-text)">약 {{ fmt(secs(p.credits, 92)) }}초</span></div>
          <div class="flex items-center justify-between border-t border-(--x-border) py-[8px]"><span class="text-xs text-(--x-text)">Seedance 2.5 · 1080p</span><span class="text-xs font-bold text-(--x-text)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
        </div>
        <Button as="a" href="#screen-21" class="mt-[8px] h-[41px] w-full whitespace-nowrap font-semibold" :class="p.popular ? 'bg-(--x-brand) text-black hover:bg-(--x-brand)/90' : 'border border-(--x-border) bg-white/[0.03] text-(--x-text) hover:bg-white/[0.06]'">{{ p.name }} 시작하기</Button>
      </Card>
      </div>
      <div v-show="planTab === 'pack'" class="grid grid-cols-2 gap-[16px]">
<Card v-for="p in packs" :key="p.name" class="gap-0 border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)">
        <p class="text-[17px] text-(--x-text)">{{ p.name }}</p>
        <p class="mt-[8px]"><span class="text-[26px] text-(--x-text)">₩{{ fmt(p.price) }}</span></p>
        <p class="mt-[8px] text-[10px] text-(--x-text-3)">부가세 포함</p>
        <p class="mt-[8px] text-xs text-(--x-text)">{{ fmt(p.credits) }} 크레딧</p>
        <div class="mt-[8px] flex items-center justify-between border-t border-(--x-border) py-[8px]"><span class="text-xs text-(--x-text)">Seedance 2.5 · 1080p</span><span class="text-xs font-bold text-(--x-text)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
        <Button as="a" href="#screen-21" class="mt-[8px] h-[41px] w-full whitespace-nowrap bg-(--x-brand) font-semibold text-black hover:bg-(--x-brand)/90">구매하기</Button>
      </Card>
      <p class="col-span-2 text-[12px] leading-relaxed text-(--x-text-3)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
      </div>
      <p class="text-center text-[13px] text-(--x-text-3)">카드의 양은 크레딧을 그 기능에만 다 썼을 때의 예상치예요(Seedance는 1080p 기준). 실제 차감은 생성 화면에 표시돼요.</p>
      <p class="text-[13px] text-(--x-text)">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
      <PlanCalculator v-model:recommended="recommended" class="mt-[24px]" />
      <p class="mt-2 text-[13px] text-(--x-text-3)">위 카드에 「내 사용량에 맞음」이 표시돼요. 480p 초안으로 먼저 확인하면 1080p를 아낄 수 있어요.</p>
      <h2 class="mt-[24px] text-[15px] font-medium text-(--x-text)">워크스페이스</h2>
      <p class="mt-3 text-[11px] text-(--x-text-3)">팀과 함께 쓰는 작업 공간이에요. 조직 구독(연간 계약 · 연 1회 일시불 결제 · 매월 크레딧 지급)과 Enterprise에서 쓸 수 있어요.</p>
      <Card class="gap-0 border-(--x-border) bg-(--x-card) px-[8px] py-[4px] text-(--x-text)">
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) pb-4">
          <div></div>
          <div>
            <p class="text-[13px] text-(--x-text)">개인 구독</p>
            <p class="mt-1 text-xs text-(--x-text)">Lite</p>
            <p class="mt-1 text-[10px] text-(--x-text-3)">워크스페이스 없음</p>
          </div>
          <div>
            <p class="text-[13px] text-(--x-text)">조직 구독</p>
            <p class="mt-1 text-[13px] text-(--x-text)">Plus</p>
            <p class="mt-1 text-[10px] text-(--x-text-3)">연간 계약 · 연 1회 일시불</p>
          </div>
          <div>
            <p class="text-[13px] text-(--x-text)">Enterprise</p>
            <p class="mt-1 text-[10px] text-(--x-text-3)">신청 후 심사</p>
            <div class="mt-2">
              <Button as="a" href="#screen-46" variant="outline" class="h-[34px] border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) whitespace-nowrap px-2.5 text-[11px]">이용 신청</Button>
            </div>
          </div>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">워크스페이스 인원(본인 포함)</p>
          <p class="text-[11px] text-(--x-text)">—</p>
          <p class="text-[11px] text-(--x-text)">Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</p>
          <p class="text-[11px] text-(--x-text)">무제한</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">멤버 초대</p>
          <p class="text-[11px] text-(--x-text)">✕</p>
          <p class="text-[11px] text-(--x-text)">Plus 이상</p>
          <p class="text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">조직 프로젝트별 크레딧 배분·회수</p>
          <p class="text-[11px] text-(--x-text)">✕</p>
          <p class="text-[11px] text-(--x-text)">✓</p>
          <p class="text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">조직 프로젝트 예산 요청·승인</p>
          <p class="text-[11px] text-(--x-text)">✕</p>
          <p class="text-[11px] text-(--x-text)">✓</p>
          <p class="text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">내 크레딧을 워크스페이스로 옮기기</p>
          <p class="text-[11px] text-(--x-text)">✕</p>
          <p class="text-[11px] text-(--x-text)">✓</p>
          <p class="text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">만료 예정 크레딧 확인·7일 전 알림</p>
          <p class="text-[11px] text-(--x-text)">✕</p>
          <p class="text-[11px] text-(--x-text)">✓</p>
          <p class="text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">크레딧 추가 요청</p>
          <p class="text-[11px] text-(--x-text)">✕</p>
          <p class="text-[11px] text-(--x-text)">✕</p>
          <p class="text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">크레딧 기한</p>
          <p class="text-[11px] text-(--x-text)">다음 결제일에 사라짐</p>
          <p class="text-[11px] text-(--x-text)">지급일부터 1년</p>
          <p class="text-[11px] text-(--x-text)">별도 협의</p>
        </div>
<div class="grid grid-cols-[390px_256px_271px_189px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">가격</p>
          <p class="text-[11px] text-(--x-text)">₩9,900 / 월부터</p>
          <p class="text-[11px] text-(--x-text)">플랜별 월 요금 × 12 / 년(연 1회 일시불)</p>
          <p class="text-[11px] text-(--x-text)">별도 협의</p>
        </div>
      </Card>
      <p class="text-[10px] text-(--x-text-3)">Enterprise는 멤버 수와 생성 크레딧을 따로 정해요. 신청하면 심사 후 안내해 드려요.</p>
      <h2 class="mt-[24px] text-[15px] font-medium text-(--x-text)">기능별 단가</h2>
      <p class="mt-3 text-xs text-(--x-text-3)">Seedance 영상 길이별 차감 크레딧이에요.</p>
      <Card class="gap-0 border-(--x-border) bg-(--x-card) p-px text-(--x-text)">
<div class="grid grid-cols-[165px_133px_133px_135px_135px_417px] gap-0 border-b border-(--x-border) py-[8px]">
          <p class="text-[11px] text-(--x-text-3)">해상도</p>
          <p class="text-[11px] text-(--x-text-3)">1초</p>
          <p class="text-[11px] text-(--x-text-3)">5초</p>
          <p class="text-[11px] text-(--x-text-3)">10초</p>
          <p class="text-[11px] text-(--x-text-3)">15초</p>
          <p class="text-[11px] text-(--x-text-3)">영상 레퍼런스 입력 시 1초</p>
        </div>
<div class="grid grid-cols-[165px_133px_133px_135px_135px_417px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">480p</p>
          <p class="text-[11px] text-(--x-text)">41</p><p class="text-[11px] text-(--x-text)">205</p><p class="text-[11px] text-(--x-text)">410</p><p class="text-[11px] text-(--x-text)">615</p><p class="text-[11px] text-(--x-text)">24</p>
        </div>
<div class="grid grid-cols-[165px_133px_133px_135px_135px_417px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">720p</p>
          <p class="text-[11px] text-(--x-text)">92</p><p class="text-[11px] text-(--x-text)">460</p><p class="text-[11px] text-(--x-text)">920</p><p class="text-[11px] text-(--x-text)">1,380</p><p class="text-[11px] text-(--x-text)">55</p>
        </div>
<div class="grid grid-cols-[165px_133px_133px_135px_135px_417px] gap-0 border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="text-[11px] text-(--x-text)">1080p</p>
          <p class="text-[11px] text-(--x-text)">226</p><p class="text-[11px] text-(--x-text)">1,130</p><p class="text-[11px] text-(--x-text)">2,260</p><p class="text-[11px] text-(--x-text)">3,390</p><p class="text-[11px] text-(--x-text)">135</p>
        </div>
      </Card>
      <p class="text-[13px] text-(--x-text-3)">영상 레퍼런스를 넣으면 할인 단가가 출력 영상 길이에 적용돼요. 가격이 바뀌면 적용일 전에 미리 알려 드려요.</p>
      <h2 class="mt-[24px] text-sm font-medium text-(--x-text)">자주 묻는 것</h2>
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
          <p class="mt-1 text-sm leading-relaxed text-(--x-text-3)">결제 후 7일 이내라면, 사용하지 않은 크레딧만큼 부분 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
        </div>
<div>
          <p class="text-xs font-medium text-(--x-text)">▶ 해지하면 어떻게 되나요?</p>
          <p class="mt-1 text-sm leading-relaxed text-(--x-text-3)">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요. </p>
        </div>
      </div>
    </main>
  </div>
  <div v-show="showPayFail" class="x-scrim absolute inset-0 z-10 bg-black/60" @click.self="showPayFail = false">
    <Card role="dialog" aria-modal="true" aria-label="결제를 승인하지 못했어요" class="x-modal sticky top-6 mx-auto w-[420px] gap-[16px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)">
      <div class="flex items-center justify-between gap-3">
        <p class="text-[15px] font-medium text-(--x-text)">결제를 승인하지 못했어요</p>
        <Button variant="ghost" class="h-[40px] shrink-0 whitespace-nowrap px-2.5 font-normal text-xs text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text)" @click="showPayFail = false">닫기</Button>
      </div>
      <div class="flex h-[69px] items-center gap-3">
        <!-- Figma 오류 아이콘 44×44 자리 (에셋 없음) -->
        <div class="h-11 w-11 shrink-0"></div>
        <div>
          <p class="text-[15px] font-medium text-(--x-text)">카드 승인 거절</p>
          <p class="mt-1 text-[11px] text-(--x-text-3)">카드 정보나 결제 한도를 확인한 뒤 다시 결제해 주세요.</p>
        </div>
      </div>
      <div class="flex flex-col gap-2 border-t border-(--x-border) pt-[12px]">
        <div class="flex items-center justify-between text-[11px]">
          <span class="text-(--x-text-3)">선택한 요금제</span>
          <span class="text-(--x-text)">Plus · 연간 일시불</span>
        </div>
        <div class="flex items-center justify-between text-[11px]">
          <span class="text-(--x-text-3)">결제 예정 금액</span>
          <span class="text-(--x-text)">₩298,800 · 부가세 포함</span>
        </div>
      </div>
            <p class="text-sm text-(--x-text)">청구되지 않았고 기존 요금제와 크레딧은 그대로예요.</p>
      <!-- ORG-1212-01: 카드 등록 거절 안내·재시도 (문구 확정 DEC-1214-02 전 일반 문구) -->
      <div class="rounded-(--x-radius-md) border border-(--x-border) bg-white/[0.03] p-3">
        <p class="text-[13px] font-medium text-(--x-text)">카드 등록이 거절됐어요</p>
        <p class="mt-1 text-[11px] text-(--x-text-3)">카드사에서 등록을 승인하지 않았어요. 카드 정보와 한도를 확인한 뒤 다시 등록해 주세요. 등록만으로는 청구되지 않아요.</p>
      </div>
      <div class="flex justify-end gap-2">
        <Button as="a" href="#screen-20" variant="outline" class="h-[40px] border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) whitespace-nowrap" @click="showPayFail = false">요금제 보기</Button>
        <Button as="a" href="#screen-21" class="h-[38px] bg-(--x-brand) text-black hover:bg-(--x-brand)/90 border-transparent whitespace-nowrap" @click="showPayFail = false">결제 다시 시도</Button>
      </div>
    </Card>
  </div>
</section>
</template>

<style>
/* pc-37 모달 sticky 복구: 1208.vue의 .screen-wrap{overflow-x:auto}는
   overflow-y를 auto로 계산하게 만들어 래퍼 자체가 스크롤 컨테이너가 되고,
   그 안의 sticky 카드는 스크롤되지 않는 래퍼에 붙어 섹션 상단에 고정된 채
   뷰포트와 함께 올라가 버린다(제목·본문이 잘리고 버튼 하단만 보임).
   1208.vue는 건드리지 않고 pc-37 래퍼만 overflow-x:visible로 풀어
   뷰포트가 sticky 기준이 되게 한다. fixed 미사용, 기존 sticky top-6 유지. */
.handoff .screen-wrap:has(> #screen-37) { overflow-x: visible; }
</style>
