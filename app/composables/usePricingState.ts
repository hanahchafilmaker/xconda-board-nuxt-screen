// 요금·결제 공통 상태 (20 요금제 · 21 결제 확인 창 · 37 승인 실패).
// 기기별 하위 컴포넌트(PricingScreen pc · PricingTabletScreen · PricingMobileScreen)가
// 같은 초기값·계산으로 각자 인스턴스를 만든다 — 화면당 한 기기만 렌더되므로 동작은 같다.
import { computed, onMounted, ref } from 'vue'
import { CREDIT_PACKS, ORG_SEATS_LABEL, PRICE_FROM_LABEL, PRICING_PLANS, VIDEO_RATES, fmt, secs } from '~/data/pricing'

export function usePricingState(state: string) {
  // 요금 공통 상태: 기본 화면은 월간, 결제 확인·승인 실패 화면은 연간이 초기값 (원본 그대로)
  const planTab = ref('sub')
  // 다른 화면(워크스페이스 '플랜 업그레이드')에서 시작 탭을 넘겨받는다 (한 번 쓰고 지움)
  try {
    const tab = sessionStorage.getItem('xconda-pricing-tab')
    if (tab === 'org' || tab === 'pack' || tab === 'sub') planTab.value = tab
    sessionStorage.removeItem('xconda-pricing-tab')
  } catch { /* SSR·차단 환경은 기본 탭 */ }
  const recommended = ref('Pro')
  const billing = ref(state === 'pricing' ? 'monthly' : 'yearly')
  const plans = PRICING_PLANS
  const packs = CREDIT_PACKS

  // 결제 창 상태: 결제 확인 모달은 checkout, 승인 실패 모달은 pay-failed에서 로드 시 표시 (원본 그대로)
  const showPay = ref(state === 'checkout')
  const showFail = ref(state === 'pay-failed')
  const payMode = ref('org')
  const selected = ref(plans[1])
  const today = ref<Date | null>(null)
  onMounted(() => { today.value = new Date() })
  const payAmount = computed(() => (payMode.value === 'org' ? selected.value!.price * 12 : selected.value!.price))
  const renewDate = computed(() => {
    if (!today.value) return ''
    const d = new Date(today.value)
    if (payMode.value === 'org') d.setFullYear(d.getFullYear() + 1)
    else d.setMonth(d.getMonth() + 1)
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
  })
  const openPay = (p: typeof plans[number], mode?: 'personal' | 'org') => {
    selected.value = p
    if (mode) payMode.value = mode
    showPay.value = true
  }

  return {
    planTab, recommended, billing, plans, packs, fmt, secs,
    rates: VIDEO_RATES, priceFrom: PRICE_FROM_LABEL, orgSeatsLabel: ORG_SEATS_LABEL,
    showPay, showFail, payMode, selected, payAmount, renewDate, openPay,
  }
}
