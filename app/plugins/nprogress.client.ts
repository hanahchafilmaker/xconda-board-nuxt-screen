// 화면 전환 진행 바(NProgress) — 노랑 var(--x-brand).
// /service는 쿼리(s·device·lang)만 바뀌는 전환이라 라우터 가드로 잡는다.
// 전환이 즉시 끝나는 프로토타입에서도 바가 눈에 보이게 최소 표시 시간을 둔다.
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

export default defineNuxtPlugin(() => {
  NProgress.configure({
    showSpinner: false, minimum: 0.18, speed: 320, trickleSpeed: 120,
    barSelector: '[role="progressbar"]',
    // 기본 템플릿의 role="bar"는 유효하지 않은 ARIA라 progressbar로 교체 (axe critical)
    template: '<div class="bar" role="progressbar" aria-label="화면 전환 중"><div class="peg"></div></div>',
  })

  const style = document.createElement('style')
  style.dataset.nprogressTheme = 'xconda'
  style.textContent = `
    #nprogress { pointer-events: none; }
    #nprogress .bar {
      background: var(--x-brand) !important;
      height: 3px !important;
      z-index: 9999 !important;
    }
    #nprogress .peg {
      box-shadow: 0 0 10px var(--x-brand), 0 0 5px var(--x-brand) !important;
    }
    @media (prefers-reduced-motion: reduce) {
      #nprogress .bar { transition: none !important; }
    }
  `
  document.head.appendChild(style)

  const router = useRouter()
  let startedAt = 0
  let doneTimer: ReturnType<typeof setTimeout> | null = null

  function start() {
    if (doneTimer) { clearTimeout(doneTimer); doneTimer = null }
    startedAt = performance.now()
    NProgress.start()
  }
  function done() {
    // 너무 빨리 사라지면 전환 피드백이 안 되므로 최소 280ms는 보여준다.
    const wait = Math.max(0, 280 - (performance.now() - startedAt))
    if (doneTimer) clearTimeout(doneTimer)
    doneTimer = setTimeout(() => { NProgress.done(); doneTimer = null }, wait)
  }

  router.beforeEach((to, from) => {
    if (to.fullPath !== from.fullPath) start()
  })
  router.afterEach(() => done())
  router.onError(() => done())

  // 첫 진입 로딩 표시
  start()
  requestAnimationFrame(() => done())
})
