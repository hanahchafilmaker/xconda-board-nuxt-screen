<!-- 38 모바일 · S-04 결제 — 승인 실패 (PC 37 기반) — Figma 2556:4853 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { Clapperboard, Ellipsis, Folder, House, Image as ImageIcon, Menu } from '@lucide/vue'
const billing = ref('yearly')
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
const showFail = ref(true)
</script>
<template>
<section id="mo-38" class="screen" data-title="38 모바일 · S-04 결제 — 승인 실패 (PC 37 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:8px">
<div class="relative rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-12" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 rounded-xl px-0 text-[22px] text-(--x-text) hover:bg-transparent hover:text-(--x-text)">‹</Button>
<strong class="whitespace-nowrap text-[15px]">요금제</strong>
<span class="flex-1" />
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<a href="#mo-12" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-[13px]"><strong>개인 ✦ 52,587</strong> <span class="text-(--x-text-2)">크레딧</span></span></a>
</header>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="16" aria-hidden="true" class="shrink-0 mr-1" />메뉴 찾기</summary>
<div class="pb-2 pt-1">
<Button as="a" href="#mo-06" class="mb-2 flex h-[46.5px] w-full items-center justify-center whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[14px] font-bold text-(--x-on-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
<p class="mb-0 mt-2 text-[12px] leading-6 text-(--x-text-3)">홈 · 프로젝트 29</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">스튜디오 — 어떻게 시작할까요?</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">인물·공간 준비 — 캐릭터 시트 · 배경 시트 · Turn</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">연출 — 둘 중 하나 — Flex Board · Blocking Board</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">이미지 — 이미지 생성 · 이미지 업스케일 · 배경 지우기 · 옷 바꾸기</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">영상 — 영상 생성 · 립싱크</p>
<p class="mb-0 text-[12px] leading-6 text-(--x-text-3)">오디오 · 커뮤니티 — 오디오 · 커뮤니티</p>
<p class="m-0 text-[12px] leading-6 text-(--x-text-3)">전체 도구 보기 · « 메뉴 접기</p>
</div>
</details>
<h1 class="text-[22px] font-extrabold tracking-[-0.3px]">요금제</h1>
<p class="mb-1.5 mt-1 text-[15px] font-medium">모든 기능을 하나의 구독으로</p>
<p class="mb-4 text-[13px] leading-relaxed text-(--x-text-3)">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
<div role="tablist" aria-label="결제 주기" class="mb-2 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<Button @click="billing = 'monthly'" role="tab" :aria-selected="billing === 'monthly'" :class="billing === 'monthly' ? 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-0 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-transparent px-0 text-[13px] text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">월간 결제</Button>
<Button @click="billing = 'yearly'" variant="ghost" role="tab" :aria-selected="billing === 'yearly'" :class="billing === 'yearly' ? 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-0 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-transparent px-0 text-[13px] text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">연간 결제</Button>
</div>
<p class="mb-4 text-[12.5px] text-(--x-text-3)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</p>
<div role="tablist" aria-label="요금제 종류" class="mb-4 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<Button @click="planTab = 'sub'" role="tab" :aria-selected="planTab === 'sub'" :class="planTab === 'sub' ? 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-0 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-transparent px-0 text-[13px] text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">구독</Button>
<Button @click="planTab = 'pack'" variant="ghost" role="tab" :aria-selected="planTab === 'pack'" :class="planTab === 'pack' ? 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-0 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap rounded-(--x-radius-md) bg-transparent px-0 text-[13px] text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">크레딧 팩</Button>
</div>
<div v-show="planTab === 'sub'">
<Card v-for="p in plans" :key="p.name" class="mb-3 gap-0 rounded-2xl bg-(--x-card-muted) p-4 text-(--x-text) shadow-none" :class="[p.popular ? 'border-(--x-brand)' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
<div class="flex items-center justify-between">
<strong class="text-[15px]">{{ p.name }}</strong>
<span v-if="p.popular" class="whitespace-nowrap rounded-full bg-(--x-brand) px-2.5 py-1 text-[11px] font-bold text-black">가장 많이 고름</span>
</div>
<p class="mb-0.5 mt-2 text-[20px] font-extrabold">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }} <span class="text-[13px] font-normal text-(--x-text-3)">{{ billing === 'yearly' ? '/년' : '/월' }}</span></p>
<p class="m-0 text-[12.5px] text-(--x-text-3)">부가세 포함</p>
<p class="mb-3 mt-2 text-sm font-medium">매달 {{ fmt(p.credits) }} 크레딧</p>
<div class="space-y-2 border-t border-(--x-border) pt-3 text-[13px] text-(--x-text-3)">
<p class="m-0 flex justify-between"><span>Seedance 2.5 · 480p</span><strong class="text-(--x-text)">약 {{ fmt(secs(p.credits, 41)) }}초</strong></p>
<p class="m-0 flex justify-between"><span>Seedance 2.5 · 720p</span><strong class="text-(--x-text)">약 {{ fmt(secs(p.credits, 92)) }}초</strong></p>
<p class="m-0 flex justify-between"><span>Seedance 2.5 · 1080p</span><strong class="text-(--x-text)">약 {{ fmt(secs(p.credits, 226)) }}초</strong></p>
</div>
<Button as="a" href="#mo-29" class="mt-4 h-[41px] w-full justify-center whitespace-nowrap font-bold" :class="p.popular ? 'bg-(--x-brand) text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'border border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)'">{{ p.name }} 시작하기</Button>
</Card>
</div>
<div v-show="planTab === 'pack'">
<Card v-for="p in packs" :key="p.name" class="mb-3 gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<strong class="text-[15px]">{{ p.name }}</strong>
<p class="mb-0.5 mt-2 text-[20px] font-extrabold">₩{{ fmt(p.price) }}</p>
<p class="m-0 text-[12.5px] text-(--x-text-3)">부가세 포함</p>
<p class="mb-3 mt-2 text-sm font-medium">{{ fmt(p.credits) }} 크레딧</p>
<div class="space-y-2 border-t border-(--x-border) pt-3 text-[13px] text-(--x-text-3)">
<p class="m-0 flex justify-between"><span>Seedance 2.5 · 1080p</span><strong class="text-(--x-text)">약 {{ fmt(secs(p.credits, 226)) }}초</strong></p>
</div>
<Button as="a" href="#mo-29" class="mt-4 h-[41px] w-full justify-center whitespace-nowrap bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">구매하기</Button>
</Card>
<p class="mb-6 text-[12.5px] leading-relaxed text-(--x-text-3)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
</div>
<p class="mb-1 text-[12.5px] leading-relaxed text-(--x-text-3)">카드의 양은 크레딧을 그 기능에만 다 썼을 때의 예상치예요(Seedance는 1080p 기준). 실제 차감은 생성 화면에 표시돼요.</p>
<p class="mb-6 text-[12.5px] leading-relaxed text-(--x-text-3)">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
<PlanCalculator v-model:recommended="recommended" class="mb-6" />
<p class="mb-6 text-[12.5px] leading-relaxed text-(--x-text-3)">위 카드에 「내 사용량에 맞음」이 표시돼요. 480p 초안으로 먼저 확인하면 1080p를 아낄 수 있어요.</p>
<h2 class="mb-1.5 text-[17px] font-bold">워크스페이스</h2>
<p class="mb-4 text-[13px] leading-relaxed text-(--x-text-3)">팀과 함께 쓰는 작업 공간이에요. 조직 구독(연간 계약 · 연 1회 일시불 결제 · 매월 크레딧 지급)과 Enterprise에서 쓸 수 있어요.</p>
<Card class="mb-3 gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<strong class="text-[15px]">개인 구독</strong>
<p class="mb-3 mt-1 text-[13px] text-(--x-text-3)">Lite · 워크스페이스 없음</p>
<div class="space-y-2 text-[13px]">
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
</Card>
<Card class="mb-3 gap-0 rounded-2xl border-(--x-brand)/40 bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<strong class="text-[15px]">조직 구독</strong>
<p class="mb-3 mt-1 text-[13px] text-(--x-text-3)">Plus · 연간 계약 · 연 1회 일시불</p>
<div class="space-y-2 text-[13px]">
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
</Card>
<Card class="mb-3 gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<strong class="text-[15px]">Enterprise</strong>
<p class="mb-3 mt-1 text-[13px] text-(--x-text-3)">신청 후 심사</p>
<div class="space-y-2 text-[13px]">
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
<Button as="a" href="#mo-46" variant="outline" class="mt-4 h-[32px] w-full justify-center whitespace-nowrap border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이용 신청</Button>
</Card>
<p class="mb-6 text-[12.5px] leading-relaxed text-(--x-text-3)">Enterprise는 멤버 수와 생성 크레딧을 따로 정해요. 신청하면 심사 후 안내해 드려요.</p>
<h2 class="mb-1.5 text-[17px] font-bold">기능별 단가</h2>
<p class="mb-4 text-[13px] leading-relaxed text-(--x-text-3)">Seedance 영상 길이별 차감 크레딧이에요.</p>
<p class="mb-2 text-[12px] text-(--x-text-3)">해상도</p>
<Card class="mb-2 gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<strong class="text-[15px]">480p</strong>
<div class="mt-2 space-y-2 text-[13px]">
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">1초</span><strong>41</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">5초</span><strong>205</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">10초</span><strong>410</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">15초</span><strong>615</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">영상 레퍼런스 입력 시 1초</span><strong>24</strong></p>
</div>
</Card>
<Card class="mb-2 gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<strong class="text-[15px]">720p</strong>
<div class="mt-2 space-y-2 text-[13px]">
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">1초</span><strong>92</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">5초</span><strong>460</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">10초</span><strong>920</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">15초</span><strong>1,380</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">영상 레퍼런스 입력 시 1초</span><strong>55</strong></p>
</div>
</Card>
<Card class="mb-3 gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<strong class="text-[15px]">1080p</strong>
<div class="mt-2 space-y-2 text-[13px]">
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">1초</span><strong>226</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">5초</span><strong>1,130</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">10초</span><strong>2,260</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">15초</span><strong>3,390</strong></p>
<p class="m-0 flex justify-between gap-2"><span class="text-(--x-text-3)">영상 레퍼런스 입력 시 1초</span><strong>135</strong></p>
</div>
</Card>
<p class="mb-6 text-[12.5px] leading-relaxed text-(--x-text-3)">영상 레퍼런스를 넣으면 할인 단가가 출력 영상 길이에 적용돼요. 가격이 바뀌면 적용일 전에 미리 알려 드려요.</p>
<h2 class="mb-3 text-[17px] font-bold">자주 묻는 것</h2>
<details class="border-b border-(--x-border) py-3" open>
<summary class="tree-summary cursor-pointer text-sm font-bold leading-relaxed">남은 크레딧은 다음 달로 넘어가나요?</summary>
<p class="mb-0 mt-2 text-[13px] leading-relaxed text-(--x-text-3)">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.</p>
</details>
<details class="border-b border-(--x-border) py-3">
<summary class="tree-summary cursor-pointer text-sm font-bold leading-relaxed">요금제마다 쓸 수 있는 모델이 다른가요?</summary>
<p class="mb-0 mt-2 text-[13px] leading-relaxed text-(--x-text-3)">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
</details>
<details class="border-b border-(--x-border) py-3">
<summary class="tree-summary cursor-pointer text-sm font-bold leading-relaxed">생성이 실패하면 크레딧은요?</summary>
<p class="mb-0 mt-2 text-[13px] leading-relaxed text-(--x-text-3)">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
</details>
<details class="border-b border-(--x-border) py-3">
<summary class="tree-summary cursor-pointer text-sm font-bold leading-relaxed">환불은 어떻게 하나요?</summary>
<p class="mb-0 mt-2 text-[13px] leading-relaxed text-(--x-text-3)">결제 후 7일 이내라면, 사용하지 않은 크레딧만큼 부분 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
</details>
<details class="border-b border-(--x-border) py-3">
<summary class="tree-summary cursor-pointer text-sm font-bold leading-relaxed">해지하면 어떻게 되나요?</summary>
<p class="mb-0 mt-2 text-[13px] leading-relaxed text-(--x-text-3)">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요.</p>
</details>
</main>
<nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><House :size="18" /></span>스튜디오</Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><ImageIcon :size="18" /></span>이미지</Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Clapperboard :size="18" /></span>영상</Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Folder :size="18" /></span>프로젝트</Button>
<Button as="a" href="#mo-14" variant="ghost" aria-current="page" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-lg leading-none"><Ellipsis :size="18" /></span>더보기</Button>
</nav>
<div v-show="showFail" @click.self="showFail = false" class="x-scrim absolute inset-0 z-10 bg-black/60">
<Card role="dialog" aria-modal="true" aria-label="결제를 승인하지 못했어요" class="x-modal sticky top-4 w-full gap-0 rounded-b-none rounded-t-(--x-radius-lg) border-(--x-border) bg-(--x-card) p-5 text-(--x-text) shadow-none">
<CardHeader class="p-0">
<div class="flex items-start justify-between gap-3">
<CardTitle class="text-[19px] leading-snug text-(--x-text)">결제를 승인하지 못했어요</CardTitle>
<Button @click="showFail = false" variant="outline" aria-label="닫기" class="h-[41px] w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">닫기</Button>
</div>
<CardDescription class="mt-2 text-[14px] text-(--x-text-3)"><span class="font-bold text-(--x-error)">카드 승인 거절</span><br>카드 정보나 결제 한도를 확인한 뒤 다시 결제해 주세요.</CardDescription>
</CardHeader>
<CardContent class="mt-4 p-0">
<div class="flex items-center justify-between gap-2 border-b border-(--x-border) py-2 text-sm"><span class="text-(--x-text-3)">선택한 요금제</span><strong>Plus · 연간 일시불</strong></div>
<div class="flex items-center justify-between gap-2 border-b border-(--x-border) py-2 text-sm"><span class="text-(--x-text-3)">결제 예정 금액</span><strong>₩298,800 · 부가세 포함</strong></div>
<p class="mb-0 mt-3 text-[13px] leading-relaxed text-(--x-text-3)">청구되지 않았고 기존 요금제와 크레딧은 그대로예요.</p>
</CardContent>
<CardFooter class="mt-4 gap-2 p-0">
<Button as="a" href="#mo-12" @click="showFail = false" variant="outline" class="h-[41px] flex-1 justify-center whitespace-nowrap border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">요금제 보기</Button>
<Button as="a" href="#mo-29" class="h-[39px] flex-1 justify-center whitespace-nowrap bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">결제 다시 시도</Button>
</CardFooter>
</Card>
</div>
</div>
</section>
</template>

<style>
/* mo-38 모달 시트 sticky 복구: pc-37과 같은 원인 — 1208.vue의 .screen-wrap{overflow-x:auto}가
   overflow-y를 auto로 계산하게 만들어 래퍼 자체가 스크롤 컨테이너가 되고,
   그 안의 sticky 카드는 스크롤되지 않는 래퍼에 붙어 섹션 상단에 고정된 채
   뷰포트와 함께 올라가 버린다. 1208.vue는 건드리지 않고 mo-38 래퍼만
   overflow-x:visible로 풀어 뷰포트가 sticky 기준이 되게 한다. fixed 미사용, 기존 sticky top-4 유지. */
.handoff .screen-wrap:has(> #mo-38) { overflow-x: visible; }
</style>
