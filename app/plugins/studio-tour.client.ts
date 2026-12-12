// 스튜디오 첫 진입 시 온보딩 투어 자동 실행 + "스튜디오 둘러보기" 다시 보기 버튼 배선.
// 본 적 있으면(localStorage) 자동 실행하지 않는다. 다시 보기 버튼은 화면 안에 있고
// data-studio-tour-replay 속성으로 잡는다.
export default defineNuxtPlugin(() => {
  const router = useRouter()
  let autoTimer: ReturnType<typeof setTimeout> | null = null

  function currentContext() {
    const q = router.currentRoute.value.query
    const device = q.device === 'mo' || q.device === 'ta' ? q.device : 'pc'
    const screen = typeof q.s === 'string' ? Number(q.s) : 1
    const lang = q.lang === 'en' || q.lang === 'ja' || q.lang === 'zh' ? q.lang : 'ko'
    return { device, screen, lang } as const
  }
  function isStudio() {
    const { device, screen } = currentContext()
    return device === 'mo' ? screen === 3 : screen === 6
  }

  function maybeAutoStart() {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null }
    if (!isStudio() || studioTourSeen()) return
    // 화면 전환 애니메이션·언어 적용이 끝난 뒤 시작한다.
    autoTimer = setTimeout(() => {
      if (!isStudio() || studioTourSeen()) return
      const { device, lang } = currentContext()
      void startStudioTour(device, lang)
    }, 900)
  }

  router.afterEach(() => maybeAutoStart())
  maybeAutoStart()

  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest?.('[data-studio-tour-replay]')
    if (!btn) return
    e.preventDefault()
    const { device, lang } = currentContext()
    void startStudioTour(device, lang)
  }, { capture: true })
})
