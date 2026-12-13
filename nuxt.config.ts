import tailwindcss from '@tailwindcss/vite'
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2025-09-12',
  // 테스트 화면이라 일단 클라이언트 전용으로 둔다.
  // three.js / canvas 같은 브라우저 전용 작업이 붙을 수 있어서 SSR을 끈 상태로 시작하고,
  // 나중에 필요하면 ssr: true 로 뒤집으면 된다.
  ssr: true,
  devtools: { enabled: false },
  modules: ['@pinia/nuxt', 'shadcn-nuxt', '@vueuse/nuxt', '@nuxt/ui'],
  // PostHog: 키가 없으면 분석 연동은 완전히 비활성(전송 없음).
  // NUXT_PUBLIC_POSTHOG_KEY / NUXT_PUBLIC_POSTHOG_HOST 환경변수로 주입한다.
  runtimeConfig: {
    public: {
      posthogKey: '',
      posthogHost: 'https://us.i.posthog.com',
      // Sentry: DSN이 없으면 오류 수집은 완전히 비활성(전송 없음).
      sentryDsn: '',
    },
  },
  // Nuxt UI 시험 도입: 다크는 기존 html.dark 고정이라 color-mode·fonts 모듈은 끔.
  ui: {
    colorMode: false,
    fonts: false,
  },
  // shadcn-vue class 전략: <html class="dark">로 다크 테마 변수(.dark)를 원천 적용.
  // tailwind.css에 @custom-variant dark (&:is(.dark *))와 .dark 토큰이 이미 있음.
  app: {
    head: {
      title: 'Xconda',
      htmlAttrs: { class: 'dark', lang: 'ko' },
      // 모바일 브라우저 크롬 색 = 앱 배경(--x-bg). color-scheme: dark(tailwind.css)와 쌍.
      meta: [{ name: 'theme-color', content: '#0a0a0b' }],
    },
  },
  // tailwind.css = shadcn-vue 테마 변수, main.css = 뷰어·스켈레톤 기본.
  css: ['~/assets/css/tailwind.css', '~/assets/css/main.css', '~/assets/css/agent-fx.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  shadcn: {
    /**
     * Prefix for all the imported components.
     * '' = <Button> 처럼 이름 그대로 씀 (UiButton 아님).
     */
    prefix: '',
    /**
     * Directory that the components live in.
     */
    componentDir: '@/components/ui',
  },
})
