<!-- 20 태블릿 · S-04 요금제 — Figma 1208_대표공지_VIVE_AI 1:11029 · tablet (768×1024) adaptation of pc-20 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
const recommended = ref('Pro')
const planTab = ref('sub')
const billing = ref('monthly')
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

import { Menu, Compass, Globe } from '@lucide/vue'
</script>

<template>
<section id="screen-ta-20" class="screen x-polish flex flex-col" data-title="20 태블릿 · S-04 요금제" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-[56px] shrink-0 items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <details class="relative shrink-0">
      <summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[14px] text-(--x-text)"><Menu :size="14" /></summary>
      <div class="absolute left-0 top-[40px] z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-md border border-(--x-border) bg-(--x-card) p-2 shadow-xl">
        <Input placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="mb-2 h-8 w-full shrink-0 border-(--x-border) bg-white/[0.03] text-[11px] text-(--x-text) placeholder:text-(--x-text-3)" />
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">홈</p>
        <Button as="a" href="#screen-ta-03" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">홈</Button>
        <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">프로젝트<span class="ml-auto text-[12px] text-(--x-text-3)">29</span></Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">스튜디오</p>
        <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">어떻게 시작할까요?</Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">인물·공간 준비</p>
        <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Turn</Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">연출 — 둘 중 하나</p>
        <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Flex Board</Button>
        <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Blocking Board</Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">이미지</p>
        <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 생성</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 업스케일</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">배경 지우기</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">옷 바꾸기</Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">영상</p>
        <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">영상 생성</Button>
        <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">립싱크</Button>
        <p class="mt-3 px-2 text-[11px] text-(--x-text-3) first:mt-0">오디오 · 커뮤니티</p>
        <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">오디오</Button>
        <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">커뮤니티</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">전체 도구 보기</Button>
      </div>
    </details>
    <div class="flex-1" />
    <Button as="a" href="#screen-ta-23" variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">AI에게 물어보기</Button>
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[11px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
    <a href="#screen-ta-05" class="contents"><div class="flex size-8 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[13px] text-(--x-text)">J</div></a>
  </div>
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-[32px] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-ta-45" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-ta-20" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-ta-43" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-ta-46" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이용 신청</Button>
    <Button as="a" href="#screen-ta-04" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</Button>
    <Button as="a" href="#screen-ta-20" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 29</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">새 소식</Button>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="min-h-0 flex-1 overflow-y-auto px-[32px] py-4">
<div class="w-full">
    <div class="flex flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">요금제</p></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-[20px] font-semibold leading-tight">모든 기능을 하나의 구독으로</h2></div>
      <div class="flex gap-2" role="group" aria-label="요금 종류">
      <Button variant="outline" class="h-[40px] flex-1 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)" @click="planTab = 'sub'" :class="{ 'toggle-active': planTab === 'sub' }">구독</Button>
      <Button variant="outline" class="h-[40px] flex-1 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)" @click="planTab = 'pack'" :class="{ 'toggle-active': planTab === 'pack' }">크레딧 팩</Button>
      </div>
      <p class="w-full text-[11px] leading-relaxed">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
      <div class="flex gap-2" role="group" aria-label="결제 주기">
      <Button variant="outline" class="h-[40px] flex-1 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)" @click="billing = 'monthly'" :class="{ 'toggle-active': billing === 'monthly' }">월간 결제</Button>
      <Button variant="outline" class="h-[40px] flex-1 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)" @click="billing = 'yearly'" :class="{ 'toggle-active': billing === 'yearly' }">연간 결제</Button>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[11px] leading-relaxed text-(--x-text-3)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</p></div>
      <PlanCalculator v-model:recommended="recommended" />
      <div v-show="planTab === 'sub'" class="grid shrink-0 grid-cols-3 gap-3 [&>*]:min-w-0">
<Card v-for="p in plans" :key="p.name" class="flex flex-col gap-[8px] bg-(--x-card) p-4 text-(--x-text)" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
<div class="flex flex-wrap items-center gap-1.5"><span class="text-[16px] font-semibold leading-snug">{{ p.name }}</span><span v-if="p.popular" class="text-[11px] leading-relaxed text-(--x-brand)">가장 많이 고름</span></div>
<div class="flex flex-wrap items-baseline gap-1.5"><span class="text-[20px] font-semibold leading-tight">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }}</span><span class="text-[11px] leading-relaxed text-(--x-text-3)">{{ billing === 'yearly' ? '/년' : '/월' }}</span></div>
<div class="flex flex-wrap items-center gap-1.5"><span class="text-[11px] leading-relaxed text-(--x-text-3)">부가세 포함</span></div>
<div class="flex flex-wrap items-center gap-1.5"><span class="text-xs leading-relaxed">매달 {{ fmt(p.credits) }} 크레딧</span></div>
<div class="flex flex-wrap items-center justify-between gap-1.5"><span class="text-[11px] leading-relaxed">Seedance 2.5 · 480p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 41)) }}초</span></div>
<div class="flex flex-wrap items-center justify-between gap-1.5"><span class="text-[11px] leading-relaxed">Seedance 2.5 · 720p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 92)) }}초</span></div>
<div class="flex flex-wrap items-center justify-between gap-1.5"><span class="text-[11px] leading-relaxed">Seedance 2.5 · 1080p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
<Button as="a" href="#screen-ta-21" class="h-[46.5px] w-full shrink-0 whitespace-nowrap bg-(--x-brand) text-[12px] font-semibold text-black hover:bg-(--x-brand)/90">{{ p.name }} 시작하기</Button>
</Card></div>
<div v-show="planTab === 'pack'" class="grid shrink-0 grid-cols-2 gap-3 [&>*]:min-w-0">
<Card v-for="p in packs" :key="p.name" class="flex flex-col gap-[8px] border-(--x-border) bg-(--x-card) p-4 text-(--x-text)">
<div class="flex flex-wrap items-center gap-1.5"><span class="text-[16px] font-semibold leading-snug">{{ p.name }}</span></div>
<div class="flex flex-wrap items-baseline gap-1.5"><span class="text-[20px] font-semibold leading-tight">₩{{ fmt(p.price) }}</span></div>
<div class="flex flex-wrap items-center gap-1.5"><span class="text-[11px] leading-relaxed text-(--x-text-3)">부가세 포함</span></div>
<div class="flex flex-wrap items-center gap-1.5"><span class="text-xs leading-relaxed">{{ fmt(p.credits) }} 크레딧</span></div>
<div class="flex flex-wrap items-center justify-between gap-1.5"><span class="text-[11px] leading-relaxed">Seedance 2.5 · 1080p</span><span class="text-xs leading-relaxed font-semibold">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
<Button as="a" href="#screen-ta-21" class="h-[46.5px] w-full shrink-0 whitespace-nowrap bg-(--x-brand) text-[12px] font-semibold text-black hover:bg-(--x-brand)/90">구매하기</Button>
</Card>
<p class="col-span-2 w-full text-[11px] leading-relaxed text-(--x-text-3)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
</div>
<p class="w-full text-[13px] leading-relaxed">카드의 양은 크레딧을 그 기능에만 다 썼을 때의 예상치예요(Seedance는 1080p 기준). 실제 차감은 생성 화면에 표시돼요.</p>
      <h2 class="text-[20px] font-semibold leading-tight">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</h2>
      <p class="w-full text-[13px] leading-relaxed">위 카드에 「내 사용량에 맞음」이 표시돼요. 480p 초안으로 먼저 확인하면 1080p를 아낄 수 있어요. </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">워크스페이스</p></div>
      <p class="w-full text-[11px] leading-relaxed">팀과 함께 쓰는 작업 공간이에요. 조직 구독(연간 계약 · 연 1회 일시불 결제 · 매월 크레딧 지급)과 Enterprise에서 쓸 수 있어요.</p>
      <div class="w-full shrink-0 rounded-xl border border-(--x-border) bg-(--x-card) px-4 py-3 text-[12px] leading-relaxed text-(--x-text)"><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) pb-2"><span></span><span>개인 구독<br><span class="text-(--x-text-3)">워크스페이스 없음</span></span><span>조직 구독<br><span class="text-(--x-text-3)">연간 계약 · 연 1회 일시불</span></span><span>Enterprise<br><span class="text-(--x-text-3)">신청 후 심사</span></span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>워크스페이스 인원(본인 포함)</span><span>—</span><span>Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</span><span>무제한</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>멤버 초대</span><span>✕</span><span>Plus 이상</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>조직 프로젝트별 크레딧 배분·회수</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>조직 프로젝트 예산 요청·승인</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>내 크레딧을 워크스페이스로 옮기기</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>만료 예정 크레딧 확인·7일 전 알림</span><span>✕</span><span>✓</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>크레딧 추가 요청</span><span>✕</span><span>✕</span><span>✓</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>크레딧 기한</span><span>다음 결제일에 사라짐</span><span>지급일부터 1년</span><span>별도 협의</span></div><div class="grid grid-cols-[2fr_1fr_2fr_1fr] gap-3 border-b border-(--x-border) py-2 last:border-b-0"><span>가격</span><span>₩9,900 / 월부터</span><span>플랜별 월 요금 × 12 / 년(연 1회 일시불)</span><span>별도 협의</span></div></div>
      <p class="w-full text-[11px] leading-relaxed text-(--x-text-3)">Enterprise는 멤버 수와 생성 크레딧을 따로 정해요. 신청하면 심사 후 안내해 드려요.</p>
      <Button as="a" href="#screen-ta-46" class="h-11 shrink-0 whitespace-nowrap rounded-xl bg-(--x-brand) px-5 text-[13px] font-bold text-black hover:bg-(--x-brand)/90">이용 신청</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">기능별 단가</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 영상 길이별 차감 크레딧이에요.</p></div>
      <Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><div class="flex flex-wrap items-center gap-2"><span class="text-[11px] leading-relaxed">해상도</span><span class="text-[11px] leading-relaxed">1초</span><span class="text-[11px] leading-relaxed">5초</span><span class="text-[11px] leading-relaxed">10초</span><span class="text-[11px] leading-relaxed">15초</span><span class="text-[11px] leading-relaxed">영상 레퍼런스 입력 시 1초</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-[11px] leading-relaxed">480p</span><span class="text-[11px] leading-relaxed">41</span><span class="text-[11px] leading-relaxed">205</span><span class="text-[11px] leading-relaxed">410</span><span class="text-[11px] leading-relaxed">615</span><span class="text-[11px] leading-relaxed">24</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-[11px] leading-relaxed">720p</span><span class="text-[11px] leading-relaxed">92</span><span class="text-[11px] leading-relaxed">460</span><span class="text-[11px] leading-relaxed">920</span><span class="text-[11px] leading-relaxed">1,380</span><span class="text-[11px] leading-relaxed">55</span></div>
      <div class="flex flex-wrap items-center gap-2"><span class="text-[11px] leading-relaxed">1080p</span><span class="text-[11px] leading-relaxed">226</span><span class="text-[11px] leading-relaxed">1,130</span><span class="text-[11px] leading-relaxed">2,260</span><span class="text-[11px] leading-relaxed">3,390</span><span class="text-[11px] leading-relaxed">135</span></div></Card>
      <p class="w-full text-[13px] leading-relaxed">영상 레퍼런스를 넣으면 할인 단가가 출력 영상 길이에 적용돼요. 가격이 바뀌면 적용일 전에 미리 알려 드려요.</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">자주 묻는 것</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">▼ 남은 크레딧은 다음 달로 넘어가나요?</p></div>
      <p class="w-full text-sm leading-relaxed">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">▶ 요금제마다 쓸 수 있는 모델이 다른가요?</p></div>
      <p class="w-full text-[11px] leading-relaxed">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">▶ 생성이 실패하면 크레딧은요?</p></div>
      <p class="w-full text-[13px] leading-relaxed">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">▶ 환불은 어떻게 하나요?</p></div>
      <p class="w-full text-sm leading-relaxed">결제 후 7일 이내라면, 사용하지 않은 크레딧만큼 부분 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">▶ 해지하면 어떻게 되나요?</p></div>
      <p class="w-full text-sm leading-relaxed">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요. </p>
    </div>
  </div>
  </div>
</section>
</template>
<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
