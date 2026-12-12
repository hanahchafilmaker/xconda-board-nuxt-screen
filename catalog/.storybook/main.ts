import type { StorybookConfig } from '@storybook/vue3-vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
// @ts-expect-error 타입 진입점이 없는 패키지
import ui from '@nuxt/ui/vite'
import { fileURLToPath } from 'node:url'

const appDir = fileURLToPath(new URL('../../app', import.meta.url))

// 본체(Nuxt)와 분리된 카탈로그 전용 설정.
// 컴포넌트는 ../../app 에서 그대로 가져오고, 본체 번들에는 포함되지 않는다.
const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.ts'],
  framework: {
    name: '@storybook/vue3-vite',
    options: {},
  },
  viteFinal: async (viteConfig) => {
    // AutoImport: Nuxt 자동 임포트(ref·computed 등)를 카탈로그에서 재현
    viteConfig.plugins = [
      ...(viteConfig.plugins ?? []),
      vue(),
      tailwindcss(),
      ui({ colorMode: false, fonts: false, autoImport: { imports: ['vue'] } }),
    ]
    viteConfig.resolve = viteConfig.resolve ?? {}
    viteConfig.resolve.alias = {
      ...(viteConfig.resolve.alias as Record<string, string>),
      '~': appDir,
      '@': appDir,
      '#imports': fileURLToPath(new URL('./nuxt-imports-stub.ts', import.meta.url)),
    }
    viteConfig.resolve.dedupe = [...(viteConfig.resolve.dedupe ?? []), 'vue']
    viteConfig.server = viteConfig.server ?? {}
    viteConfig.server.fs = { allow: [fileURLToPath(new URL('../..', import.meta.url))] }
    return viteConfig
  },
}

export default config
