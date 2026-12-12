<!-- 12 모바일 · S-04 요금제 — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { Clapperboard, Ellipsis, Folder, House, Image as ImageIcon } from '@lucide/vue'

const recommended = ref('Pro')
const planTab = ref('sub')
const billing = ref('monthly')
const wsTab = ref('org')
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

</script>

<template>
<section id="mo-12" class="screen x-polish" data-title="12 모바일 · S-04 요금제" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-elevated) px-4">
<Button as="a" href="#mo-14" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 text-[20px] text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)">‹</Button>
<strong class="ml-2 whitespace-nowrap text-[14px]">요금제</strong>
<span class="flex-1" />
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-[13px]">✦ 52,587</span>
</header>
<main class="x-page-mo pb-10 pt-6">
<p class="x-eyebrow">요금제</p>
<h1 class="x-h1 mb-2 mt-2">모든 기능을 하나의 구독으로</h1>
<p class="x-subtitle mb-6">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
<div role="tablist" aria-label="요금제 종류" class="mb-3.5 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<Button role="tab" :aria-selected="planTab === 'sub'" @click="planTab = 'sub'" class="h-11 flex-1 whitespace-nowrap rounded-(--x-radius-md) px-0 text-[13px]" :class="planTab === 'sub' ? 'border-(--x-brand) bg-(--x-brand) font-bold text-black hover:bg-(--x-brand)/90' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">구독</Button>
<Button role="tab" :aria-selected="planTab === 'pack'" @click="planTab = 'pack'" class="h-11 flex-1 whitespace-nowrap rounded-(--x-radius-md) px-0 text-[13px]" :class="planTab === 'pack' ? 'border-(--x-brand) bg-(--x-brand) font-bold text-black hover:bg-(--x-brand)/90' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">크레딧 팩</Button>
</div>
<div role="tablist" aria-label="결제 주기" class="mb-4 flex w-full gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<Button role="tab" :aria-selected="billing === 'monthly'" @click="billing = 'monthly'" class="h-11 flex-1 whitespace-nowrap rounded-(--x-radius-md) px-0 text-[13px]" :class="billing === 'monthly' ? 'border border-(--x-border-strong) bg-(--x-chip) font-bold text-(--x-text-strong)' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">월간 결제</Button>
<Button role="tab" :aria-selected="billing === 'yearly'" @click="billing = 'yearly'" class="h-11 flex-1 whitespace-nowrap rounded-(--x-radius-md) px-0 text-[13px]" :class="billing === 'yearly' ? 'border border-(--x-border-strong) bg-(--x-chip) font-bold text-(--x-text-strong)' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">연간 결제</Button>
</div>
<p class="mb-[16px] text-[13px] text-(--x-text-2)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</p>
<div v-show="planTab === 'sub'">
<PlanCalculator v-model:recommended="recommended" class="mb-4" />
<Card v-for="p in plans" :key="p.name" class="mb-4 gap-0 rounded-2xl bg-(--x-card) p-5 text-(--x-text) shadow-none" :class="[p.popular ? 'border-(--x-brand)' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
<CardHeader class="gap-0 p-0">
<div class="flex items-center justify-between"><CardTitle class="text-[20px] font-bold">{{ p.name }}</CardTitle><span v-if="p.popular" class="whitespace-nowrap rounded-full bg-(--x-brand) px-2.5 py-0.5 text-[12px] font-bold text-black">가장 많이 고름</span></div>
</CardHeader>
<CardContent class="p-0">
<p class="mt-1"><strong class="text-[32px] font-extrabold tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }}</strong> <span class="text-[14px] text-(--x-text-2)">{{ billing === 'yearly' ? '/년' : '/월' }}</span></p>
<p class="mt-0 text-[12px] text-(--x-text-3)">부가세 포함</p>
<p class="mb-[16px] mt-2 text-[14px]"><strong>매달 {{ fmt(p.credits) }} 크레딧</strong></p>
<div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">Seedance 2.5 · 480p</span><strong class="whitespace-nowrap text-[13px]">약 {{ fmt(secs(p.credits, 41)) }}초</strong></div>
<div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">Seedance 2.5 · 720p</span><strong class="whitespace-nowrap text-[13px]">약 {{ fmt(secs(p.credits, 92)) }}초</strong></div>
<div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">Seedance 2.5 · 1080p</span><strong class="whitespace-nowrap text-[13px]">약 {{ fmt(secs(p.credits, 226)) }}초</strong></div>
<a href="#mo-29" class="contents"><UButton block :color="p.popular ? 'primary' : 'neutral'" class="mt-5 h-12 w-full whitespace-nowrap rounded-(--x-radius-lg) text-[14px] font-bold" :class="p.popular ? 'text-black hover:bg-(--x-brand)/90' : 'text-(--x-text)'">{{ p.name }} 시작하기</UButton></a>
</CardContent>
</Card>
</div>
<div v-show="planTab === 'pack'">
<Card v-for="p in packs" :key="p.name" class="mb-4 gap-0 rounded-2xl border-(--x-border) bg-(--x-card) p-5 text-(--x-text) shadow-none">
<CardHeader class="gap-0 p-0"><CardTitle class="text-[20px] font-bold">{{ p.name }}</CardTitle></CardHeader>
<CardContent class="p-0">
<p class="mt-1"><strong class="text-[32px] font-extrabold tracking-[-0.8px] text-(--x-text-strong)">₩{{ fmt(p.price) }}</strong></p>
<p class="mt-0 text-[12px] text-(--x-text-3)">부가세 포함</p>
<p class="mb-[16px] mt-2 text-[14px]"><strong>{{ fmt(p.credits) }} 크레딧</strong></p>
<div class="flex items-center justify-between border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">Seedance 2.5 · 1080p</span><strong class="whitespace-nowrap text-[13px]">약 {{ fmt(secs(p.credits, 226)) }}초</strong></div>
<a href="#mo-29" class="contents"><UButton block color="neutral" class="mt-5 h-12 w-full whitespace-nowrap rounded-(--x-radius-lg) text-[14px] font-bold text-(--x-text)">구매하기</UButton></a>
</CardContent>
</Card>
<p class="mb-[24px] text-[13px] leading-[1.6] text-(--x-text-2)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
</div>

<p class="mb-1 text-[13px] leading-[1.6] text-(--x-text-2)">카드의 양은 크레딧을 그 기능에만 다 썼을 때의 예상치예요(Seedance는 1080p 기준). 실제 차감은 생성 화면에 표시돼요.</p>
<p class="mb-[24px] text-[13px]">개인 구독은 매월 자동 결제돼요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요</p>

<h2 class="x-h2 mb-1">워크스페이스</h2>
<p class="mb-2.5 text-[13px] text-(--x-text-soft)">팀과 함께 쓰는 작업 공간이에요. 조직 구독과 Enterprise에서 써요.</p>
<div role="tablist" aria-label="워크스페이스 종류" class="mb-3 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<Button role="tab" :aria-selected="wsTab === 'personal'" @click="wsTab = 'personal'" class="h-10 w-[100px] shrink-0 whitespace-nowrap rounded-(--x-radius-md) px-0 text-[13px]" :class="wsTab === 'personal' ? 'border-(--x-brand) bg-(--x-brand) font-bold text-black hover:bg-(--x-brand)/90' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">개인</Button>
<Button role="tab" :aria-selected="wsTab === 'org'" @click="wsTab = 'org'" class="h-10 w-[100px] shrink-0 whitespace-nowrap rounded-(--x-radius-md) px-0 text-[13px]" :class="wsTab === 'org' ? 'border-(--x-brand) bg-(--x-brand) font-bold text-black hover:bg-(--x-brand)/90' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">조직</Button>
<Button role="tab" :aria-selected="wsTab === 'ent'" @click="wsTab = 'ent'" class="h-10 w-[140px] shrink-0 whitespace-nowrap rounded-(--x-radius-md) px-0 text-[13px]" :class="wsTab === 'ent' ? 'border-(--x-brand) bg-(--x-brand) font-bold text-black hover:bg-(--x-brand)/90' : 'bg-transparent text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text)'">Enterprise</Button>
</div>
<Card v-show="wsTab === 'org'" class="mb-[24px] gap-0 border-(--x-border) bg-(--x-card) p-4 text-(--x-text) shadow-none">
<CardContent class="p-0">
<p class="mb-1 text-[13px] text-(--x-text-2)">조직 구독 연간 계약 · 연 1회 일시불</p>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">워크스페이스 인원(본인 포함)</span><strong class="text-right text-[13px]">Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">멤버 초대</span><strong class="whitespace-nowrap text-right text-[13px]">Plus 이상</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">조직 프로젝트별 크레딧 배분·회수</span><strong class="text-[13px]">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">조직 프로젝트 예산 요청·승인</span><strong class="text-[13px]">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">내 크레딧을 워크스페이스로 옮기기</span><strong class="text-[13px]">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">만료 예정 크레딧 확인·7일 전 알림</span><strong class="text-[13px]">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">크레딧 추가 요청</span><strong class="text-[13px] text-(--x-text-2)">✕</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">크레딧 기한</span><strong class="whitespace-nowrap text-right text-[13px]">지급일부터 1년</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">가격</span><strong class="text-right text-[13px]">플랜별 월 요금 × 12 / 년(연 1회 일시불)</strong></div>
</CardContent>
</Card>
<Card v-show="wsTab === 'personal'" class="mb-[24px] gap-0 border-(--x-border) bg-(--x-card) p-4 text-(--x-text) shadow-none">
<CardContent class="p-0">
<p class="mb-1 text-[13px] text-(--x-text-2)">개인 구독 · 매월 자동 결제</p>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">워크스페이스</span><strong class="text-right text-[13px]">없음</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">멤버 초대</span><strong class="text-[13px]">✕</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">크레딧 기한</span><strong class="text-right text-[13px]">다음 결제일에 사라짐</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">가격</span><strong class="text-right text-[13px]">₩9,900 / 월부터</strong></div>
</CardContent>
</Card>
<Card v-show="wsTab === 'ent'" class="mb-[24px] gap-0 border-(--x-border) bg-(--x-card) p-4 text-(--x-text) shadow-none">
<CardContent class="p-0">
<p class="mb-1 text-[13px] text-(--x-text-2)">Enterprise · 신청 후 심사</p>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">워크스페이스 인원(본인 포함)</span><strong class="text-right text-[13px]">무제한</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">멤버 초대</span><strong class="text-[13px]">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">크레딧 추가 요청</span><strong class="text-[13px]">✓</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">크레딧 기한</span><strong class="text-right text-[13px]">별도 협의</strong></div>
<div class="flex items-center justify-between gap-3 border-t border-(--x-border) py-2"><span class="text-[13px] text-(--x-text-soft)">가격</span><strong class="text-right text-[13px]">별도 협의</strong></div>
</CardContent>
</Card>
<Button as="a" href="#mo-46" class="mb-[24px] h-12 w-full whitespace-nowrap rounded-(--x-radius-lg) bg-(--x-brand) text-[14px] font-bold text-black hover:bg-(--x-brand)/90">이용 신청</Button>

<h2 class="x-h2 mb-2">자주 묻는 질문</h2>
<details class="border-t border-(--x-border) py-[16px]">
<summary class="flex cursor-pointer items-center justify-between text-[14px] font-bold">환불받을 수 있나요?<span class="faq-chevron text-(--x-text-2)">›</span></summary>
<p class="mb-0 mt-[4px] text-[13px] leading-[1.6] text-(--x-text-soft)">결제 후 7일 이내라면, 사용하지 않은 크레딧만큼 부분 환불돼요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
</details>
<details class="border-t border-(--x-border) py-[16px]">
<summary class="flex cursor-pointer items-center justify-between text-[14px] font-bold">조직 연간 계약은 할부로 낼 수 있나요?<span class="faq-chevron text-(--x-text-2)">›</span></summary>
<p class="mb-0 mt-[4px] text-[13px] leading-[1.6] text-(--x-text-soft)">연간 계약은 연 1회 일시불이에요. 카드 할부는 카드사에서 나누는 거라 Xconda 청구는 일시불로 나가요. 환불은 결제 후 7일 이내, 사용하지 않은 크레딧만큼 부분 환불돼요.</p>
</details>
<details class="border-t border-(--x-border) py-[16px]">
<summary class="flex cursor-pointer items-center justify-between text-[14px] font-bold">개인 구독을 해지하면?<span class="faq-chevron text-(--x-text-2)">›</span></summary>
<p class="mb-0 mt-[4px] text-[13px] leading-[1.6] text-(--x-text-soft)">다음 결제일부터 자동 결제가 멈춰요. 일할 환불은 없어요.</p>
</details>
<details class="border-b border-t border-(--x-border) py-[16px]">
<summary class="flex cursor-pointer items-center justify-between text-[14px] font-bold">조직 플랜을 중도 해지하면?<span class="faq-chevron text-(--x-text-2)">›</span></summary>
<p class="mb-0 mt-[4px] text-[13px] leading-[1.6] text-(--x-text-soft)">해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요.</p>
</details>
<p class="mt-[12px] text-[13px]">생성이 실패하면 쓴 크레딧은 자동으로 돌아와요(결제 환불과 별개).</p>
</main>
<nav aria-label="하단 메뉴" class="flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-[12px] text-(--x-text-2) hover:bg-transparent hover:text-(--x-text)"><span class="text-[20px] leading-none"><House :size="18" /></span>스튜디오</Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-[12px] text-(--x-text-2) hover:bg-transparent hover:text-(--x-text)"><span class="text-[20px] leading-none"><ImageIcon :size="18" /></span>이미지</Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-[12px] text-(--x-text-2) hover:bg-transparent hover:text-(--x-text)"><span class="text-[20px] leading-none"><Clapperboard :size="18" /></span>영상</Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-[12px] text-(--x-text-2) hover:bg-transparent hover:text-(--x-text)"><span class="text-[20px] leading-none"><Folder :size="18" /></span>프로젝트</Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-[12px] text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-[20px] leading-none"><Ellipsis :size="18" /></span>더보기</Button>
</nav>
</section>
</template>
