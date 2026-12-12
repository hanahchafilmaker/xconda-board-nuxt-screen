import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3-vite'
// @nuxt/ui/vue-plugin은 이 버전에서 진입점이 없어, 쓰는 컴포넌트만 직접 등록한다.
import UCard from '../../node_modules/@nuxt/ui/dist/runtime/components/Card.vue'
import USlider from '../../node_modules/@nuxt/ui/dist/runtime/components/Slider.vue'
import UButton from '../../node_modules/@nuxt/ui/dist/runtime/components/Button.vue'
import XcondaLogoMark from '../../app/components/XcondaLogoMark.vue'
import XcondaLogoLoader from '../../app/components/XcondaLogoLoader.vue'
import SegmentControl from '../../app/components/SegmentControl.vue'
import SelectMenu from '../../app/components/SelectMenu.vue'
import ToolIcon from '../../app/components/ToolIcon.vue'
import ThinkingOrb from '../../app/components/ThinkingOrb.vue'

// 본체와 동일한 전역 CSS (토큰 정본 포함)
import '../../app/assets/css/tailwind.css'
import '../../app/assets/css/main.css'
import '../../app/assets/css/agent-fx.css'

// Nuxt 자동 임포트를 카탈로그에서 재현: Nuxt UI(UCard 등) + 공용 컴포넌트 전역 등록
setup((app) => {
  app.component('UCard', UCard)
  app.component('USlider', USlider)
  app.component('UButton', UButton)
  app.component('XcondaLogoMark', XcondaLogoMark)
  app.component('XcondaLogoLoader', XcondaLogoLoader)
  app.component('SegmentControl', SegmentControl)
  app.component('SelectMenu', SelectMenu)
  app.component('ToolIcon', ToolIcon)
  app.component('ThinkingOrb', ThinkingOrb)
})

const preview: Preview = {
  parameters: {
    layout: 'padded',
    backgrounds: {
      default: 'xconda',
      values: [{ name: 'xconda', value: '#0a0a0b' }],
    },
    options: {
      storySort: {
        order: ['기초', '컴포넌트', '패턴'],
      },
    },
  },
  decorators: [
    (story) => ({
      components: { story },
      template:
        '<div class="dark" style="background:var(--x-bg);color:var(--x-text);font-family:\'Noto Sans KR\',system-ui,sans-serif;min-height:200px;padding:8px"><story /></div>',
    }),
  ],
}

export default preview
