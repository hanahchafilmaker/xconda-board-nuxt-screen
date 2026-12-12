// PostHog 연동 자리 — 실제 키가 없으면 완전히 비활성이다(전송 없음).
// 키는 런타임 설정 public.posthogKey / public.posthogHost 로 주입한다.
//   NUXT_PUBLIC_POSTHOG_KEY=phc_... NUXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
// 키가 들어오기 전에는 track()이 no-op이라 사용자 데이터가 어디로도 나가지 않는다.
//
// 이벤트 설계 (유저플로우·이탈지점 문서의 8단계와 맞춤):
//   screen_view          화면 진입 (device, screen, lang)
//   signup_start        가입 시작 클릭
//   signup_complete     가입 완료
//   verify_start        본인인증(Verify) 시작
//   verify_complete     본인인증 완료 (웰컴 500 지급 시점)
//   create_start        생성 시작 (tool, model)
//   quote_shown         Vibe 견적 표시 (credits)
//   quote_approved      견적 승인 — 크레딧 차감 시점 (credits)
//   quote_expired       견적 만료 (10분)
//   generation_complete  생성 완료 (tool, model, credits)
//   generation_failed   생성 실패·환불 (tool, reason)
//   asset_reuse         라이브러리 에셋을 레퍼런스로 재사용 (tool)
//   application_submit  이용 신청 제출 (plan, headcount)
//   tour_start/tour_complete/tour_skip  온보딩 투어
//   dropoff              이탈 지점 후보 — 핵심 단계 화면에서 다음 단계로
//                        넘어가지 않고 떠날 때 (from_screen, stage)
import type { PostHog } from 'posthog-js'

export type AnalyticsEvent =
  | 'screen_view' | 'signup_start' | 'signup_complete'
  | 'verify_start' | 'verify_complete'
  | 'create_start' | 'quote_shown' | 'quote_approved' | 'quote_expired'
  | 'generation_complete' | 'generation_failed'
  | 'asset_reuse' | 'application_submit'
  | 'tour_start' | 'tour_complete' | 'tour_skip'
  | 'dropoff'

let client: PostHog | null = null
let initTried = false

export function useAnalytics() {
  const config = useRuntimeConfig()
  const key = (config.public as Record<string, unknown>)?.posthogKey as string | undefined
  const host = ((config.public as Record<string, unknown>)?.posthogHost as string | undefined)
    || 'https://us.i.posthog.com'
  const enabled = Boolean(key)

  async function ensureClient(): Promise<PostHog | null> {
    if (!enabled || typeof window === 'undefined') return null
    if (client) return client
    if (initTried) return null
    initTried = true
    try {
      const { default: posthog } = await import('posthog-js')
      posthog.init(key as string, {
        api_host: host,
        // 화면 전환은 쿼리 기반이라 자동 pageview를 끄고 screen_view로 직접 보낸다.
        capture_pageview: false,
        capture_pageleave: true,
        autocapture: false,
        persistence: 'localStorage+cookie',
      })
      client = posthog
      return client
    } catch {
      return null
    }
  }

  function track(event: AnalyticsEvent, props: Record<string, unknown> = {}) {
    if (!enabled) return
    void ensureClient().then((ph) => ph?.capture(event, props))
  }

  function identify(id: string, props: Record<string, unknown> = {}) {
    if (!enabled) return
    void ensureClient().then((ph) => ph?.identify(id, props))
  }

  return { enabled, track, identify }
}
