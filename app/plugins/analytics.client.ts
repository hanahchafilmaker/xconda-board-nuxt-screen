// 분석 이벤트 자동 수집 자리 — PostHog 키가 없으면 전부 no-op이다.
// 화면 진입(screen_view)과 핵심 버튼 클릭(가입·인증·생성·승인)을
// 라벨 기준으로 잡아, 화면 컴포넌트를 건드리지 않고 퍼널을 측정한다.
export default defineNuxtPlugin(() => {
  const { enabled, track } = useAnalytics()
  if (!enabled) return

  const router = useRouter()

  function screenProps() {
    const q = router.currentRoute.value.query
    return {
      device: typeof q.device === 'string' ? q.device : 'pc',
      screen: typeof q.s === 'string' ? Number(q.s) : 1,
      lang: typeof q.lang === 'string' ? q.lang : 'ko',
    }
  }

  router.afterEach(() => track('screen_view', screenProps()))
  track('screen_view', screenProps())

  // 핵심 단계 버튼: 한국어 원문 + 번역 라벨을 함께 본다.
  const CLICK_EVENTS: { re: RegExp; event: Parameters<typeof track>[0] }[] = [
    { re: /가입하고 시작|가입하기|sign up/i, event: 'signup_start' },
    { re: /인증하기|verify/i, event: 'verify_start' },
    { re: /생성하기|만들기 시작|generate/i, event: 'create_start' },
    { re: /견적 승인|승인하고|approve/i, event: 'quote_approved' },
    { re: /레퍼런스로 쓰기|use as reference/i, event: 'asset_reuse' },
  ]
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest?.('button, a')
    const label = (btn?.textContent || '').replace(/\s+/g, ' ').trim()
    if (!label || label.length > 40) return
    for (const { re, event } of CLICK_EVENTS) {
      if (re.test(label)) {
        track(event, { ...screenProps(), label })
        break
      }
    }
  }, { capture: true, passive: true })

  // 이탈 지점 후보: 핵심 단계 화면을 떠날 때 마지막 화면을 남긴다.
  window.addEventListener('pagehide', () => {
    track('dropoff', screenProps())
  })
})
