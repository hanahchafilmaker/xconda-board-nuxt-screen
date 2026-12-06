import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2025-09-12',
  // 테스트 화면이라 일단 클라이언트 전용으로 둔다.
  // three.js / canvas 같은 브라우저 전용 작업이 붙을 수 있어서 SSR을 끈 상태로 시작하고,
  // 나중에 필요하면 ssr: true 로 뒤집으면 된다.
  ssr: false,
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
})
