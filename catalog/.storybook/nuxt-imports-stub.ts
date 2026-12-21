// Nuxt 전용 #imports 최소 스텁 (카탈로그 전용). 앱 코드가 쓰는 useRoute 등만 흉내 낸다.
export function useAppConfig() {
  return { ui: {} }
}
export function useRuntimeConfig() {
  return { public: {} }
}
export function useNuxtApp() {
  return {}
}
export function useColorMode() {
  return { value: 'dark', preference: 'dark' }
}
export function useRouter() {
  return { push: () => {}, currentRoute: { value: { path: '/', query: {} } } }
}
export function useRoute() {
  return { path: '/', query: {}, params: {} }
}
export function navigateTo() {}
export function useHead() {}
export function useState(_key: string, init?: () => unknown) {
  return { value: init ? init() : undefined }
}
