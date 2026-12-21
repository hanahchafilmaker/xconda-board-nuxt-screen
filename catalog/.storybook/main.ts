import type { StorybookConfig } from '@storybook/vue3-vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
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
      AutoImport({ imports: ['vue'], dts: fileURLToPath(new URL('../auto-imports.d.ts', import.meta.url)) }),
    ]
    viteConfig.resolve = viteConfig.resolve ?? {}
    const existingAlias = viteConfig.resolve.alias
    viteConfig.resolve.alias = [
      ...(Array.isArray(existingAlias)
        ? existingAlias
        : Object.entries(existingAlias ?? {}).map(([find, replacement]) => ({ find, replacement: replacement as string }))),
      // Vue 템플릿의 src="~/assets/..."는 Vite가 ~/를 떼고 assets/... bare import로
      // 바꾸므로, Nuxt의 ~/ 별칭과 함께 assets/ 별칭도 필요하다.
      { find: /^assets\//, replacement: `${appDir}/assets/` },
      { find: /^~\//, replacement: `${appDir}/` },
      { find: /^@\//, replacement: `${appDir}/` },
      { find: '~', replacement: appDir },
      { find: '@', replacement: appDir },
      { find: '#imports', replacement: fileURLToPath(new URL('./nuxt-imports-stub.ts', import.meta.url)) },
    ]
    viteConfig.resolve.dedupe = [...(viteConfig.resolve.dedupe ?? []), 'vue']
    viteConfig.server = viteConfig.server ?? {}
    viteConfig.server.fs = { allow: [fileURLToPath(new URL('../..', import.meta.url))] }
    return viteConfig
  },
}

export default config
