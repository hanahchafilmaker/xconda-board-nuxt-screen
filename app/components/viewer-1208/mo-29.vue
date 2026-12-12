<!-- 29 모바일 · S-04 결제 확인 창 (PC 21 기반) — Figma 1:11557 · static mock UI (no logic, no API). Text kept exactly as designed. pc-21.vue에 없던 Figma 하단 섹션(워크스페이스 비교표·기능별 단가·자주 묻는 것)도 Figma 원문 그대로 포함. PC 3열 요금제 카드는 1단으로 쌓고, 결제 확인 모달은 하단 시트로 재현. -->
<script setup>
import { computed, onMounted, ref } from 'vue'
import { Menu } from '@lucide/vue'
const planTab = ref('sub')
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

const payMode = ref('org')
const selected = ref(plans[1])
const today = ref(null)
onMounted(() => { today.value = new Date() })
const payAmount = computed(() => (payMode.value === 'org' ? selected.value.price * 12 : selected.value.price))
const renewDate = computed(() => {
  if (!today.value) return ''
  const d = new Date(today.value)
  if (payMode.value === 'org') d.setFullYear(d.getFullYear() + 1)
  else d.setMonth(d.getMonth() + 1)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
})
const openPay = (p) => { selected.value = p; showPay.value = true }

const showPay = ref(true)
</script>
<template>
<section id="mo-29" class="screen" data-title="29 모바일 · S-04 결제 확인 창 (PC 21 기반)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md)">
<div class="relative rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5 py-3">
<Button as="a" href="#mo-02" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><Menu :size="15" /></Button>
<strong class="ml-1 whitespace-nowrap text-[14px]">요금제</strong>
<span class="flex-1" />
<a href="#mo-12" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
<a href="#mo-14" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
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
<p class="mb-0 text-[12px] text-(--x-text-3)">요금제</p>
<h1 class="mb-0 mt-1 text-[20px] font-extrabold leading-tight tracking-[-0.3px]">모든 기능을 하나의 구독으로</h1>
<p class="mb-0 mt-2 text-[13px] leading-relaxed text-(--x-text-3)">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
<div class="mt-4 flex items-center gap-2">
<span @click="planTab = 'sub'" :class="planTab === 'sub' ? 'rounded-md border border-(--x-border) bg-white/[0.03] px-3 py-1.5 text-[13px] font-medium' : 'rounded-md px-3 py-1.5 text-[13px] text-(--x-text-3)'">구독</span>
<span @click="planTab = 'pack'" :class="planTab === 'pack' ? 'rounded-md border border-(--x-border) bg-white/[0.03] px-3 py-1.5 text-[13px] font-medium' : 'rounded-md px-3 py-1.5 text-[13px] text-(--x-text-3)'">크레딧 팩</span>
</div>
<div class="mt-4 flex flex-wrap items-center gap-3 text-[13px]">
<span @click="billing = 'monthly'" :class="billing === 'monthly' ? 'font-medium' : 'text-(--x-text-3)'">월간 결제</span>
<span @click="billing = 'yearly'" :class="billing === 'yearly' ? 'font-medium' : 'text-(--x-text-3)'">연간 결제</span>
<span class="text-[12px] text-(--x-text-3)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</span>
</div>
<div v-show="planTab === 'sub'" class="mt-4 flex flex-col gap-3">
<Card v-for="p in plans" :key="p.name" class="relative gap-0 rounded-2xl bg-(--x-card) p-4 text-(--x-text) shadow-none" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
<span v-if="p.popular" class="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-(--x-brand) px-3 py-1 text-[12px] font-semibold text-black">가장 많이 고름</span>
<CardTitle class="text-[20px] text-(--x-text)">{{ p.name }}</CardTitle>
<p class="mb-0 mt-1 text-[20px] font-bold">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }} <span class="text-[13px] font-normal text-(--x-text-3)">{{ billing === 'yearly' ? '/년' : '/월' }}</span></p>
<p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">부가세 포함</p>
<p class="mb-0 mt-3 text-[13px]">매달 {{ fmt(p.credits) }} 크레딧</p>
<div class="mt-3 space-y-2 border-t border-(--x-border) pt-3 text-[13px]">
<div class="flex justify-between"><span>Seedance 2.5 · 480p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 41)) }}초</span></div>
<div class="flex justify-between"><span>Seedance 2.5 · 720p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 92)) }}초</span></div>
<div class="flex justify-between"><span>Seedance 2.5 · 1080p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
</div>
<Button @click="openPay(p)" class="mt-4 h-[41px] w-full justify-center whitespace-nowrap text-[14px] font-bold" :class="p.popular ? 'bg-(--x-brand) text-(--x-on-brand) hover:bg-(--x-brand)/90' : 'border border-(--x-border) bg-white/[0.03] text-(--x-text) hover:bg-white/[0.06]'">{{ p.name }} 시작하기</Button>
</Card>
</div>
<div v-show="planTab === 'pack'" class="mt-4 flex flex-col gap-3">
<Card v-for="p in packs" :key="p.name" class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card) p-4 text-(--x-text) shadow-none">
<CardTitle class="text-[20px] text-(--x-text)">{{ p.name }}</CardTitle>
<p class="mb-0 mt-1 text-[20px] font-bold">₩{{ fmt(p.price) }}</p>
<p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">부가세 포함</p>
<p class="mb-0 mt-3 text-[13px]">{{ fmt(p.credits) }} 크레딧</p>
<div class="mt-3 space-y-2 border-t border-(--x-border) pt-3 text-[13px]">
<div class="flex justify-between"><span>Seedance 2.5 · 1080p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
</div>
<Button @click="showPay = true" class="mt-4 h-[41px] w-full justify-center whitespace-nowrap bg-(--x-brand) text-[14px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">구매하기</Button>
</Card>
<p class="mb-0 text-[12px] leading-relaxed text-(--x-text-3)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
</div>
<p class="mb-0 mt-4 text-[12px] leading-relaxed text-(--x-text-3)">카드의 양은 크레딧을 그 기능에만 다 썼을 때의 예상치예요(Seedance는 1080p 기준). 실제 차감은 생성 화면에 표시돼요.</p>
<p class="mb-0 mt-1 text-[12px] leading-relaxed text-(--x-text-3)">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
<PlanCalculator v-model:recommended="recommended" class="mt-5" />
<p class="mb-0 mt-3 text-[12px] leading-relaxed text-(--x-text-3)">위 카드에 「내 사용량에 맞음」이 표시돼요. 480p 초안으로 먼저 확인하면 1080p를 아낄 수 있어요.</p>
<h2 class="mb-1 mt-7 text-base font-bold">워크스페이스</h2>
<p class="mb-0 mt-0 text-[13px] leading-relaxed text-(--x-text-3)">팀과 함께 쓰는 작업 공간이에요. 조직 구독(연간 계약 · 연 1회 일시불 결제 · 매월 크레딧 지급)과 Enterprise에서 쓸 수 있어요.</p>
<div class="mt-3 flex flex-col gap-2">
<Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<p class="m-0 text-[13px] font-bold">개인 구독 · Lite</p>
<p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">워크스페이스 없음</p>
<div class="mt-3 space-y-2 border-t border-(--x-border) pt-3 text-[13px]">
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
</Card>
<Card class="gap-0 rounded-2xl border-(--x-brand)/60 bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<p class="m-0 text-[13px] font-bold">조직 구독 · Plus</p>
<p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">연간 계약 · 연 1회 일시불</p>
<div class="mt-3 space-y-2 border-t border-(--x-border) pt-3 text-[13px]">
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
</Card>
<Card class="gap-0 rounded-2xl border-(--x-border) bg-(--x-card-muted) p-4 text-(--x-text) shadow-none">
<p class="m-0 text-[13px] font-bold">Enterprise</p>
<p class="mb-0 mt-1 text-[12px] text-(--x-text-3)">신청 후 심사 · 이용 신청</p>
<div class="mt-3 space-y-2 border-t border-(--x-border) pt-3 text-[13px]">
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
</Card>
</div>
<p class="mb-0 mt-3 text-[12px] leading-relaxed text-(--x-text-3)">Enterprise는 멤버 수와 생성 크레딧을 따로 정해요. 신청하면 심사 후 안내해 드려요.</p>
<h2 class="mb-1 mt-7 text-base font-bold">기능별 단가</h2>
<p class="mb-0 mt-0 text-[13px] text-(--x-text-3)">Seedance 영상 길이별 차감 크레딧이에요.</p>
<div class="mt-3 overflow-x-auto rounded-xl border border-(--x-border)">
<table class="w-full border-collapse text-[12px]">
<thead><tr class="bg-(--x-card) text-left text-(--x-text-3)"><th class="px-3 py-2 font-normal">해상도</th><th class="px-3 py-2 font-normal">1초</th><th class="px-3 py-2 font-normal">5초</th><th class="px-3 py-2 font-normal">10초</th><th class="px-3 py-2 font-normal">15초</th><th class="px-3 py-2 font-normal">영상 레퍼런스 입력 시 1초</th></tr></thead>
<tbody>
<tr class="border-t border-(--x-border)"><td class="px-3 py-2">480p</td><td class="px-3 py-2">41</td><td class="px-3 py-2">205</td><td class="px-3 py-2">410</td><td class="px-3 py-2">615</td><td class="px-3 py-2">24</td></tr>
<tr class="border-t border-(--x-border)"><td class="px-3 py-2">720p</td><td class="px-3 py-2">92</td><td class="px-3 py-2">460</td><td class="px-3 py-2">920</td><td class="px-3 py-2">1,380</td><td class="px-3 py-2">55</td></tr>
<tr class="border-t border-(--x-border)"><td class="px-3 py-2">1080p</td><td class="px-3 py-2">226</td><td class="px-3 py-2">1,130</td><td class="px-3 py-2">2,260</td><td class="px-3 py-2">3,390</td><td class="px-3 py-2">135</td></tr>
</tbody>
</table>
</div>
<p class="mb-0 mt-2 text-[12px] leading-relaxed text-(--x-text-3)">영상 레퍼런스를 넣으면 할인 단가가 출력 영상 길이에 적용돼요. 가격이 바뀌면 적용일 전에 미리 알려 드려요.</p>
<h2 class="mb-3 mt-7 text-base font-bold">자주 묻는 것</h2>
<div class="flex flex-col gap-2">
<details open class="rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="tree-summary cursor-pointer py-1.5 text-sm font-bold">남은 크레딧은 다음 달로 넘어가나요?</summary>
<p class="mb-0 mt-1 pb-1 text-[13px] leading-relaxed text-(--x-text-3)">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.</p>
</details>
<details class="rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="tree-summary cursor-pointer py-1.5 text-sm font-bold">요금제마다 쓸 수 있는 모델이 다른가요?</summary>
<p class="mb-0 mt-1 pb-1 text-[13px] leading-relaxed text-(--x-text-3)">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
</details>
<details class="rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="tree-summary cursor-pointer py-1.5 text-sm font-bold">생성이 실패하면 크레딧은요?</summary>
<p class="mb-0 mt-1 pb-1 text-[13px] leading-relaxed text-(--x-text-3)">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
</details>
<details class="rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="tree-summary cursor-pointer py-1.5 text-sm font-bold">환불은 어떻게 하나요?</summary>
<p class="mb-0 mt-1 pb-1 text-[13px] leading-relaxed text-(--x-text-3)">결제 후 7일 이내라면, 사용하지 않은 크레딧만큼 부분 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
</details>
<details class="rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="tree-summary cursor-pointer py-1.5 text-sm font-bold">해지하면 어떻게 되나요?</summary>
<p class="mb-0 mt-1 pb-1 text-[13px] leading-relaxed text-(--x-text-3)">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요.</p>
</details>
</div>
</main>
<div v-show="showPay" @click.self="showPay = false" class="x-scrim absolute inset-0 bg-black/60">
<div role="dialog" aria-modal="true" aria-label="구독 결제" class="x-modal sticky top-4 w-full rounded-t-(--x-radius-lg) bg-(--x-card-muted) px-4 pb-6 pt-4">
<div class="flex items-center justify-between gap-2">
<strong class="whitespace-nowrap text-[20px]">{{ selected.name }} 구독</strong>
<button type="button" @click="showPay = false" class="min-h-[41px] shrink-0 cursor-pointer px-2 text-[13px] text-(--x-text-3)">닫기</button>
</div>
<div class="mt-4 space-y-3 text-[13px]">
<div class="flex gap-2">
        <Button variant="outline" class="h-[34px] flex-1 border-(--x-border) bg-white/[0.03] text-[12px]" :class="{ 'border-(--x-brand) text-(--x-brand)': payMode === 'personal' }" @click="payMode = 'personal'">개인 월간</Button>
        <Button variant="outline" class="h-[34px] flex-1 border-(--x-border) bg-white/[0.03] text-[12px]" :class="{ 'border-(--x-brand) text-(--x-brand)': payMode === 'org' }" @click="payMode = 'org'">조직 연간</Button>
      </div>
      <div class="flex items-center justify-between gap-2"><span class="text-(--x-text-3)">이번 결제</span><span>₩{{ fmt(payAmount) }} · 부가세 포함{{ payMode === 'org' ? ' · 연 1회 일시불' : ' · 매월 자동결제' }}</span></div>
      <div class="flex items-center justify-between gap-2"><span class="text-(--x-text-3)">크레딧 지급</span><span v-if="payMode === 'org'">매월 {{ fmt(selected.credits) }} 크레딧 지급(지급일부터 1년)</span><span v-else>결제 즉시 {{ fmt(selected.credits) }} 크레딧 · 이월 없음</span></div>
      <div class="flex items-center justify-between gap-2"><span class="text-(--x-text-3)">{{ payMode === 'org' ? '다음 갱신일' : '다음 결제일' }}</span><span>{{ renewDate }}</span></div>
      <div class="flex items-start justify-between gap-4"><span class="shrink-0 text-(--x-text-3)">해지하면</span><span v-if="payMode === 'org'" class="text-right">해지한 달 말일까지 유지되고 그 뒤 종료돼요</span><span v-else class="text-right">다음 결제일부터 자동 결제가 멈춰요 · 일할 환불은 없어요 · 쓰지 않은 크레딧은 다음 결제일에 사라져요</span></div>
      <p class="border-t border-(--x-border) pt-3 text-[12px] leading-relaxed text-(--x-text-3)"><span v-if="payMode === 'org'">계약 총액: ₩{{ fmt(payAmount) }} (연간 일시불) 실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 크레딧은 매월 지급되고 지급일부터 1년 동안 쓸 수 있어요. 다음 갱신일: {{ renewDate }} 환불 조건: 결제 후 7일 이내, 미사용 크레딧만큼 부분 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</span><span v-else>실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 매월 자동결제돼요. 다음 결제일: {{ renewDate }} 쓰지 않은 구독 크레딧은 다음 결제일에 사라지고 이월되지 않아요. 환불 조건: 결제 후 7일 이내, 미사용 크레딧만큼 부분 환불돼요. 수수료는 없어요.</span></p>
      <p v-if="payMode === 'personal'" class="text-[13px] text-(--x-brand)">요금제를 바꾸면 지금 남은 구독 크레딧 52,587개는 사라져요</p>
</div>
<div class="mt-5 flex justify-end gap-2">
<Button @click="showPay = false" variant="outline" class="h-[41px] border-(--x-border) bg-white/[0.03] px-5 text-[14px] text-(--x-text)">취소</Button>
<Button as="a" href="#mo-23" class="h-[39px] bg-(--x-brand) px-5 text-[14px] font-bold text-black hover:bg-(--x-brand)/90">결제하기</Button>
</div>
</div>
</div>
</div>
</section>
</template>

<style>
/* mo-29 모달 시트 sticky 복구: pc-37과 같은 원인 — 1208.vue의 .screen-wrap{overflow-x:auto}가
   overflow-y를 auto로 계산하게 만들어 래퍼 자체가 스크롤 컨테이너가 되고,
   그 안의 sticky 시트는 스크롤되지 않는 래퍼에 붙어 섹션 상단에 고정된 채
   뷰포트와 함께 올라가 버린다. 1208.vue는 건드리지 않고 mo-29 래퍼만
   overflow-x:visible로 풀어 뷰포트가 sticky 기준이 되게 한다. fixed 미사용, 기존 sticky top-4 유지. */
.handoff .screen-wrap:has(> #mo-29) { overflow-x: visible; }
</style>
