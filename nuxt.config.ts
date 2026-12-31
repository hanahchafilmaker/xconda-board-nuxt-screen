import tailwindcss from '@tailwindcss/vite'
import { defineNuxtConfig } from 'nuxt/config'
import { binaryAssets } from './app/data/binary-assets'
import { ossNoticesPlugin } from './scripts/vite-oss-notices.mjs'

// 바이너리 자산(webp·미디어)은 레포에 파일이 없어(UTF-8 스냅샷 푸시 한계)
// 클론 빌드가 참조에서 실패한다. ~/assets/img/1208/*.webp · ~/assets/media/*
// import를 app/data/binary-assets.ts의 data URI로 연결해 레포만으로 빌드되게 한다.
const binaryAssetPlugin = {
  name: 'xconda-binary-assets',
  enforce: 'pre' as const,
  resolveId(id: string) {
    const clean = (id.split('?')[0] ?? id).replace(/\\/g, '/')
    const key = clean.match(/assets\/(img\/1208\/[a-f0-9]+\.webp|media\/[\w.-]+\.(?:mp4|webm|mp3))$/)?.[1]
    if (key && binaryAssets[key]) return `\0binary-asset:${key}`
    return null
  },
  load(id: string) {
    if (!id.startsWith('\0binary-asset:')) return null
    const key = id.slice('\0binary-asset:'.length)
    return `export default ${JSON.stringify(binaryAssets[key])}`
  },
}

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
  // Nuxt UI(백오피스 대시보드 기준): 다크는 기존 html.dark 고정이라 color-mode·fonts 모듈은 끔.
  ui: {
    colorMode: false,
    fonts: false,
  },
  runtimeConfig: {
    // 캐릭터 시트 생성 (서버 전용, 클라이언트에 노출되지 않는다)
    // NUXT_REPLICATE_API_TOKEN — 과금은 모델별 정책 단가(별표5)로 서버가 계산한다.
    // 토큰이 없으면 생성 라우트는 유료 호출 없이 미연결 오류를 반환한다.
    replicateApiToken: '',
    public: {
      posthogKey: '',
      posthogHost: 'https://us.i.posthog.com',
    },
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
  // 공통 컴포넌트(components/common/X*.vue)는 접두사 없이 <XButton>으로 쓴다.
  // 기본 자동 임포트는 CommonXButton이라 <XButton>이 미해결 태그가 되는 것을 실측(2026-12-16).
  components: {
    dirs: [
      { path: '~/components/common', pathPrefix: false },
      { path: '~/components', pathPrefix: true, ignore: ['common/**'] },
    ],
  },
  vite: {
    plugins: [
      binaryAssetPlugin,
      tailwindcss(),
      // 오픈소스 고지 목록(/legal/open-source) — 클라이언트 번들의 패키지에서 자동 생성
      ossNoticesPlugin(),
    ],
  },
  // 오픈소스 고지는 서비스 셸 밖 정적 페이지라 링크 탐색에 걸리지 않아 직접 지정한다
  nitro: { prerender: { routes: ['/legal/open-source'] } },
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
