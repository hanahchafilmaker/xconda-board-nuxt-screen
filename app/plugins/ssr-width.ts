import { provideSSRWidth } from '@vueuse/core'

// shadcn-vue 공식 문서의 선택 사항: 모바일에서 hydration 오류를 피하려고
// SSR 기준 너비를 알려준다.
export default defineNuxtPlugin((nuxtApp) => {
  provideSSRWidth(1024, nuxtApp.vueApp)
})
