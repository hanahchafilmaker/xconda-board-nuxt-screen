<!-- 요금 화면 본문 — 20 요금제 · 21 결제 확인 · 37 승인 실패가 모두 이 한 페이지다 (Cha 2026-12-20 통합).
     상태(state)는 처음 열리는 모달만 다르고, 기기(device)는 링크 번호와 여백만 다르다.
     가격·크레딧·인원·단가·FAQ·비교표는 app/data/pricing.ts 정본에서 온다. -->
<script setup>
import { computed } from 'vue'
import PlanCalculator from '~/components/PlanCalculator.vue'
import PricingOrgCompare from '~/components/PricingOrgCompare.vue'
import { usePricingState } from '~/composables/usePricingState'
import { ORG_BILLING_NOTICE, ORG_BILLING_READY } from '~/data/pricing'

const props = defineProps({
  device: { type: String, default: 'pc' }, // 'pc' | 'ta' | 'mo'
  state: { type: String, default: 'pricing' }, // 'pricing' | 'checkout' | 'pay-failed'
})
const { planTab, recommended, billing, plans, packs, fmt, secs, rates, showPay, showFail, payMode, selected, payAmount, renewDate, openPay } = usePricingState(props.state)

// 기기별 화면 번호 (모바일은 번호 체계가 다르다: 요금 12 · 결제 29)
const href = computed(() => {
  if (props.device === 'mo') return { pricing: '#mo-12', pay: '#mo-29', apply: '#mo-46', afterPay: '#mo-06' }
  const p = props.device === 'ta' ? '#screen-ta-' : '#screen-'
  return { pricing: `${p}20`, pay: `${p}21`, apply: `${p}46`, afterPay: `${p}13` }
})
</script>

<template>
  <div class="pp" :class="device === 'pc' ? 'x-page' : ''">
    <div class="x-page-head mb-4!">
      <p class="x-eyebrow">요금제</p>
      <h1 class="x-h1">모든 기능을 하나의 구독으로</h1>
      <p class="x-subtitle max-w-[720px]">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
    </div>
    <!-- 탭·결제 주기 한 줄 (F6) -->
    <div class="flex max-w-full shrink-0 flex-wrap items-center gap-2">
      <SegmentControl v-model="planTab" class="x-seg-keep w-[300px] max-w-full" aria-label="요금 종류" :options="[{ value: 'sub', label: '구독' }, { value: 'pack', label: '크레딧 팩' }, { value: 'org', label: '조직 요금제' }]" />
      <template v-if="planTab === 'sub'">
        <SegmentControl v-model="billing" tone="neutral" class="x-seg-keep w-[200px]" aria-label="결제 주기" :options="[{ value: 'monthly', label: '월간 결제' }, { value: 'yearly', label: '연간 결제' }]" />
        <XHint text="연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)" side="bottom" />
      </template>
    </div>

    <PlanCalculator v-show="planTab === 'sub'" v-model:recommended="recommended" cta />
    <div v-show="planTab === 'sub'" class="pp-grid">
      <XCard v-for="p in plans" :key="p.name" class="pp-card" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
        <div class="flex flex-wrap items-center gap-2"><span class="pp-name">{{ p.name }}</span><span v-if="p.popular" class="x-eyebrow ml-auto">가장 많이 고름</span></div>
        <div class="flex flex-wrap items-baseline gap-2"><span class="pp-price">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }}</span><span class="x-aux">{{ billing === 'yearly' ? '/년' : '/월' }}</span></div>
        <span class="x-aux">부가세 포함</span>
        <span class="pp-credits">매달 {{ fmt(p.credits) }} 크레딧</span>
        <div class="pp-rate"><span>Seedance 2.5 · 480p</span><strong>약 {{ fmt(secs(p.credits, rates.p480)) }}초</strong></div>
        <div class="pp-rate"><span>Seedance 2.5 · 720p</span><strong>약 {{ fmt(secs(p.credits, rates.p720)) }}초</strong></div>
        <div class="pp-rate"><span>Seedance 2.5 · 1080p</span><strong>약 {{ fmt(secs(p.credits, rates.p1080)) }}초</strong></div>
        <XButton class="pp-cta" :class="recommended === p.name ? 'pp-cta--rec' : ''" @click="openPay(p, 'personal')">{{ p.name }} 시작하기</XButton>
      </XCard>
    </div>

    <p v-show="planTab === 'org' && !ORG_BILLING_READY" class="x-notice">{{ ORG_BILLING_NOTICE }}</p>
    <div v-show="planTab === 'org'" class="pp-grid">
      <XCard v-for="p in plans" :key="'org-' + p.name" class="pp-card border-(--x-border)">
        <div class="flex flex-wrap items-center gap-2"><span class="pp-name">{{ p.name }}</span><span class="x-eyebrow ml-auto">워크스페이스 {{ p.seats }}명</span></div>
        <div class="flex flex-wrap items-baseline gap-2"><span class="pp-price">₩{{ fmt(p.price * 12) }}</span><span class="x-aux">/년 · 연 1회 일시불</span></div>
        <span class="x-aux">부가세 포함 · 월 요금 × 12</span>
        <span class="pp-credits">매달 {{ fmt(p.credits) }} 크레딧 지급 (지급일부터 1년)</span>
        <XButton class="pp-cta" :disabled="!ORG_BILLING_READY" @click="openPay(p, 'org')">조직 연간 결제</XButton>
      </XCard>
    </div>

    <div v-show="planTab === 'pack'" class="pp-grid pp-grid--2">
      <XCard v-for="p in packs" :key="p.name" class="pp-card">
        <span class="pp-name">{{ p.name }}</span>
        <span class="pp-price">₩{{ fmt(p.price) }}</span>
        <span class="x-aux">부가세 포함</span>
        <span class="pp-credits">{{ fmt(p.credits) }} 크레딧</span>
        <div class="pp-rate"><span>Seedance 2.5 · 1080p</span><strong>약 {{ fmt(secs(p.credits, rates.p1080)) }}초</strong></div>
        <XButton as="a" :href="href.pay" class="pp-cta">구매하기</XButton>
      </XCard>
      <p class="pp-span x-aux leading-relaxed">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
    </div>

    <p class="x-body-sm max-w-[860px] text-(--x-text-2)">예상치예요. 실제 차감은 생성 화면에 표시돼요.</p>
    <p class="x-notice max-w-[860px]">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
    <p class="x-body-sm max-w-[860px] text-(--x-text-2)">480p 초안으로 먼저 확인하세요.</p>

    <h2 class="x-h2 mt-8">워크스페이스</h2>
    <p class="x-subtitle max-w-[860px]">조직 구독·Enterprise 전용이에요.</p>
    <PricingOrgCompare />
    <p class="x-aux leading-relaxed">신청 후 심사해 안내해요.</p>
    <XButton as="a" :href="href.apply" class="h-11 self-start whitespace-nowrap px-4 text-(length:--x-text-sm) font-bold">이용 신청</XButton>
    <XFaq class="mt-10" />

    <!-- 결제 확인 (21) -->
    <XModal v-show="showPay" class="z-10" label="구독 결제" @close="showPay = false">
      <div class="pp-modal">
        <div class="flex items-center justify-between gap-2">
          <strong class="text-(length:--x-text-xl)">{{ selected.name }} 구독</strong>
          <XButton variant="ghost" class="h-10 px-3 text-(length:--x-text-sm) text-(--x-text-3)" @click="showPay = false">닫기</XButton>
        </div>
        <SegmentControl v-model="payMode" class="x-seg-keep mt-5 w-full" aria-label="결제 방식" :options="[{ value: 'personal', label: '개인 월간' }, { value: 'org', label: '조직 연간' }]" />
        <div class="pay-rows">
      <div class="pay-row"><span class="pay-row-label">이번 결제</span><span>₩{{ fmt(payAmount) }} · 부가세 포함{{ payMode === 'org' ? ' · 연 1회 일시불' : ' · 매월 자동결제' }}</span></div>
      <div class="pay-row"><span class="pay-row-label">크레딧 지급</span><span v-if="payMode === 'org'">매월 {{ fmt(selected.credits) }} 크레딧 지급(지급일부터 1년)</span><span v-else>결제 즉시 {{ fmt(selected.credits) }} 크레딧 · 이월 없음</span></div>
      <div class="pay-row"><span class="pay-row-label">{{ payMode === 'org' ? '다음 갱신일' : '다음 결제일' }}</span><span>{{ renewDate }}</span></div>
      <div class="pay-row"><span class="pay-row-label">해지하면</span><span v-if="payMode === 'org'" class="pay-row-value">해지한 달 말일까지 유지되고 그 뒤 종료돼요</span><span v-else class="pay-row-value">다음 결제일부터 자동 결제가 멈춰요 · 일할 환불은 없어요 · 쓰지 않은 크레딧은 다음 결제일에 사라져요</span></div>
        </div>
        <p class="m-0 mt-5 border-t border-(--x-border) pt-4 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><span v-if="payMode === 'org'">계약 총액: ₩{{ fmt(payAmount) }} (연간 일시불) 실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 크레딧은 매월 지급되고 지급일부터 1년 동안 쓸 수 있어요. 다음 갱신일: {{ renewDate }} 환불 조건: 결제 후 7일 이내, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</span><span v-else>실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 매월 자동결제돼요. 다음 결제일: {{ renewDate }} 쓰지 않은 구독 크레딧은 다음 결제일에 사라지고 이월되지 않아요. 환불 조건: 결제 후 7일 이내, 미사용 크레딧은 전액 환불돼요. 수수료는 없어요.</span></p>
        <p v-if="payMode === 'personal'" class="m-0 mt-3 text-(length:--x-text-sm) text-(--x-brand)">요금제를 바꾸면 지금 남은 구독 크레딧 <XCreditBadge variant="amount" />개는 사라져요</p>
        <div class="mt-6 flex justify-end gap-2">
          <XButton variant="outline" class="h-11 px-5" @click="showPay = false">취소</XButton>
          <XButton as="a" :href="href.afterPay" class="h-11 px-6 font-bold">결제하기</XButton>
        </div>
      </div>
    </XModal>

    <!-- 승인 실패 (37) -->
    <XModal v-show="showFail" class="z-10" label="결제를 승인하지 못했어요" @close="showFail = false">
      <div class="pp-modal">
        <div class="flex items-center justify-between gap-3">
          <strong class="text-(length:--x-text-base)">결제를 승인하지 못했어요</strong>
          <XButton variant="ghost" class="h-10 px-3 text-(length:--x-text-sm) text-(--x-text-3)" @click="showFail = false">닫기</XButton>
        </div>
        <p class="m-0 mt-4 text-(length:--x-text-sm) font-medium text-(--x-text)">카드 승인 거절</p>
        <p class="m-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">카드 정보나 결제 한도를 확인한 뒤 다시 결제해 주세요.</p>
        <div class="pay-rows">
          <div class="pay-row"><span class="pay-row-label">선택한 요금제</span><span>{{ selected.name }} · {{ payMode === 'org' ? '연간 일시불' : '월간 자동결제' }}</span></div>
          <div class="pay-row"><span class="pay-row-label">결제 예정 금액</span><span>₩{{ fmt(payAmount) }} · 부가세 포함</span></div>
        </div>
        <p class="m-0 mt-4 text-(length:--x-text-sm) text-(--x-text)">청구되지 않았고 기존 요금제와 크레딧은 그대로예요.</p>
        <!-- ORG-1212-01: 카드 등록 거절 안내·재시도 (문구 확정 DEC-1214-02 전 일반 문구) -->
        <div class="mt-3 rounded-(--x-radius-md) border border-(--x-border) bg-white/[0.03] p-3">
          <p class="m-0 text-(length:--x-text-sm) font-medium text-(--x-text)">카드 등록이 거절됐어요</p>
          <p class="m-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">카드사에서 등록을 승인하지 않았어요. 카드 정보와 한도를 확인한 뒤 다시 등록해 주세요. 등록만으로는 청구되지 않아요.</p>
        </div>
        <div class="mt-6 flex justify-end gap-2">
          <XButton variant="outline" class="h-11 px-5" @click="showFail = false">요금제 보기</XButton>
          <XButton class="h-11 px-6 font-bold" @click="showFail = false; showPay = true">결제 다시 시도</XButton>
        </div>
      </div>
    </XModal>
  </div>
</template>

<style scoped>
.pp { display: flex; flex-direction: column; gap: 16px; }
.pp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 16px; }
.pp-grid--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.pp-span { grid-column: 1 / -1; margin: 0; }
.pp-card { display: flex; flex-direction: column; gap: 12px; border-radius: 16px; padding: 20px; }
.pp-name { font-size: var(--x-text-xl); font-weight: 700; letter-spacing: -0.2px; color: var(--x-text-strong); }
.pp-price { font-size: 32px; font-weight: 800; line-height: 1; letter-spacing: -0.8px; color: var(--x-text-strong); }
.pp-credits { font-size: var(--x-text-sm); font-weight: 600; color: var(--x-text); }
.pp-rate { display: flex; justify-content: space-between; gap: 8px; font-size: var(--x-text-xs); line-height: 1.6; }
.pp-rate strong { font-weight: 600; }
.pp-cta { margin-top: 8px; height: 48px; width: 100%; white-space: nowrap; font-size: var(--x-text-sm); font-weight: 700;
  border: 1px solid var(--x-border-strong); background: var(--x-elevated); color: var(--x-text); }
.pp-cta:hover { background: var(--x-hover); }
.pp-cta--rec { border-color: color-mix(in srgb, var(--x-brand) 60%, transparent); background: color-mix(in srgb, var(--x-brand) 10%, transparent); color: var(--x-brand); }
.pp-modal { width: 100%; }
.pay-rows { display: flex; flex-direction: column; gap: 10px; margin-top: 20px; font-size: var(--x-text-sm); }
.pay-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
.pay-row-label { flex-shrink: 0; color: var(--x-text-3); white-space: nowrap; }
.pay-row-value { text-align: right; }
@media (max-width: 1023px) { .pp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 639px) {
  .pp-grid, .pp-grid--2 { grid-template-columns: minmax(0, 1fr); }
  .pay-row { flex-direction: column; gap: 2px; }
  .pay-row-value { text-align: left; }
}
</style>
