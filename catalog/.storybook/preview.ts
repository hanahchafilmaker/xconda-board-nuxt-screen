import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3-vite'
import XcondaLogoMark from '../../app/components/XcondaLogoMark.vue'
import XcondaLogoLoader from '../../app/components/XcondaLogoLoader.vue'
import SegmentControl from '../../app/components/SegmentControl.vue'
import SelectMenu from '../../app/components/SelectMenu.vue'
import ToolIcon from '../../app/components/ToolIcon.vue'
import ThinkingOrb from '../../app/components/ThinkingOrb.vue'
// Nuxt 자동 임포트 재현: common/X*.vue는 접두사 없이, ui/*는 이름 그대로 쓴다.
import XButton from '../../app/components/common/XButton.vue'
import XCard from '../../app/components/common/XCard.vue'
import XCharacterSheet from '../../app/components/common/XCharacterSheet.vue'
import XChip from '../../app/components/common/XChip.vue'
import XCreditBadge from '../../app/components/common/XCreditBadge.vue'
import XDropdown from '../../app/components/common/XDropdown.vue'
import XFooter from '../../app/components/common/XFooter.vue'
import XHint from '../../app/components/common/XHint.vue'
import XImageSheetTabs from '../../app/components/common/XImageSheetTabs.vue'
import XInput from '../../app/components/common/XInput.vue'
import XTextarea from '../../app/components/common/XTextarea.vue'
import XSelect from '../../app/components/common/XSelect.vue'
import XModal from '../../app/components/common/XModal.vue'
import XTabs from '../../app/components/common/XTabs.vue'
import XReferenceSlot from '../../app/components/common/XReferenceSlot.vue'
import XStartFlow from '../../app/components/common/XStartFlow.vue'
import XToggle from '../../app/components/common/XToggle.vue'
import Button from '../../app/components/ui/button/Button.vue'
import Card from '../../app/components/ui/card/Card.vue'
import CardAction from '../../app/components/ui/card/CardAction.vue'
import CardContent from '../../app/components/ui/card/CardContent.vue'
import CardDescription from '../../app/components/ui/card/CardDescription.vue'
import CardFooter from '../../app/components/ui/card/CardFooter.vue'
import CardHeader from '../../app/components/ui/card/CardHeader.vue'
import CardTitle from '../../app/components/ui/card/CardTitle.vue'
import Input from '../../app/components/ui/input/Input.vue'

// 46화면 스토리용 Nuxt 자동 임포트 보강 (2026-12-17): 화면 컴포넌트가 임포트 없이 쓰는
// 공용 컴포넌트·컴포저블을 카탈로그에서도 해결한다. 본체 코드는 건드리지 않는다.
import { createPinia } from 'pinia'
import { ref } from 'vue'
import AssetLibrary from '../../app/components/AssetLibrary.vue'
import ApplicationScreen from '../../app/components/ApplicationScreen.vue'
import ResultShareBar from '../../app/components/ResultShareBar.vue'
import ResultActions from '../../app/components/ResultActions.vue'
import ProjectResultArea from '../../app/components/ProjectResultArea.vue'
import DeductionLine from '../../app/components/DeductionLine.vue'
import ShellStudioModeBar from '../../app/components/shell/StudioModeBar.vue'
import EditCommandBar from '../../app/components/EditCommandBar.vue'
import LibraryReferencePanel from '../../app/components/LibraryReferencePanel.vue'
import MicButton from '../../app/components/MicButton.vue'
import PlanCalculator from '../../app/components/PlanCalculator.vue'
import PublicCutLightbox from '../../app/components/PublicCutLightbox.vue'
import ReferenceLightbox from '../../app/components/ReferenceLightbox.vue'
import ResultVideoPlayer from '../../app/components/ResultVideoPlayer.vue'
import VerifySheet from '../../app/components/VerifySheet.vue'
import VideoRangeEditor from '../../app/components/VideoRangeEditor.vue'
import WorkspaceScreen from '../../app/components/WorkspaceScreen.vue'
import { useCutCarousel, useDragClickGuard } from '../../app/composables/useCutCarousel'
import { useMcpConnection } from '../../app/composables/useMcpConnection'
import { useAnalytics } from '../../app/composables/useAnalytics'
import { referenceTag, referenceTags } from '../../app/composables/useReferenceReorder'

// 본체와 동일한 전역 CSS (토큰 정본 포함)
import '../../app/assets/css/tailwind.css'
import '../../app/assets/css/main.css'
import '../../app/assets/css/agent-fx.css'
import '../../app/assets/css/service-shell.css'
import '../../app/assets/css/vibe-panel.css'

// Nuxt 자동 임포트를 카탈로그에서 재현: 공용 컴포넌트 전역 등록
setup((app) => {
  app.component('XcondaLogoMark', XcondaLogoMark)
  app.component('XcondaLogoLoader', XcondaLogoLoader)
  app.component('SegmentControl', SegmentControl)
  app.component('SelectMenu', SelectMenu)
  app.component('ToolIcon', ToolIcon)
  app.component('ThinkingOrb', ThinkingOrb)
  app.component('XButton', XButton)
  app.component('XCard', XCard)
  app.component('XCharacterSheet', XCharacterSheet)
  app.component('XChip', XChip)
  app.component('XCreditBadge', XCreditBadge)
  app.component('XDropdown', XDropdown)
  app.component('XFooter', XFooter)
  app.component('XHint', XHint)
  app.component('XImageSheetTabs', XImageSheetTabs)
  app.component('XInput', XInput)
  app.component('XTextarea', XTextarea)
  app.component('XSelect', XSelect)
  app.component('XModal', XModal)
  app.component('XTabs', XTabs)
  app.component('XReferenceSlot', XReferenceSlot)
  app.component('XStartFlow', XStartFlow)
  app.component('XToggle', XToggle)
  app.component('Button', Button)
  app.component('Card', Card)
  app.component('CardAction', CardAction)
  app.component('CardContent', CardContent)
  app.component('CardDescription', CardDescription)
  app.component('CardFooter', CardFooter)
  app.component('CardHeader', CardHeader)
  app.component('CardTitle', CardTitle)
  app.component('Input', Input)
  app.use(createPinia())
  app.component('AssetLibrary', AssetLibrary)
  app.component('ApplicationScreen', ApplicationScreen)
  app.component('ResultShareBar', ResultShareBar)
  app.component('ResultActions', ResultActions)
  app.component('ProjectResultArea', ProjectResultArea)
  app.component('DeductionLine', DeductionLine)
  app.component('ShellStudioModeBar', ShellStudioModeBar)
  app.component('EditCommandBar', EditCommandBar)
  app.component('LibraryReferencePanel', LibraryReferencePanel)
  app.component('MicButton', MicButton)
  app.component('PlanCalculator', PlanCalculator)
  app.component('PublicCutLightbox', PublicCutLightbox)
  app.component('ReferenceLightbox', ReferenceLightbox)
  app.component('ResultVideoPlayer', ResultVideoPlayer)
  app.component('VerifySheet', VerifySheet)
  app.component('VideoRangeEditor', VideoRangeEditor)
  app.component('WorkspaceScreen', WorkspaceScreen)
  // Nuxt 자동 임포트 컴포저블 — 자유 변수로 참조되므로 전역에 둔다.
  const g = globalThis as Record<string, unknown>
  const stateCache = new Map<string, unknown>()
  g.useState = (key: string, init?: () => unknown) => {
    if (!stateCache.has(key)) stateCache.set(key, ref(init ? init() : undefined))
    return stateCache.get(key)
  }
  g.useRuntimeConfig = () => ({ public: {} })
  g.useAppConfig = () => ({ ui: {} })
  g.useNuxtApp = () => ({})
  g.useColorMode = () => ({ value: 'dark', preference: 'dark' })
  g.useRouter = () => ({ push: () => {}, currentRoute: { value: { path: '/', query: {} } } })
  g.useRoute = () => ({ path: '/', query: {}, params: {} })
  g.navigateTo = () => {}
  g.useHead = () => {}
  g.useCutCarousel = useCutCarousel
  g.useDragClickGuard = useDragClickGuard
  g.useMcpConnection = useMcpConnection
  g.useAnalytics = useAnalytics
  g.referenceTag = referenceTag
  g.referenceTags = referenceTags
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
        order: ['기초', '컴포넌트', '패턴', '화면'],
      },
    },
  },
  decorators: [
    (story) => ({
      components: { story },
      // 본체 셸이 붙이는 active가 없으면 main.css의 .screen{display:none}에
      // 화면 스토리가 통째로 숨는다. 카탈로그에서는 전부 보이게 붙인다.
      mounted() {
        ;(this as unknown as { $el: HTMLElement }).$el
          .querySelectorAll('.screen')
          .forEach((el) => el.classList.add('active'))
      },
      template:
        '<div class="dark" style="background:var(--x-bg);color:var(--x-text);font-family:\'Noto Sans KR\',system-ui,sans-serif;min-height:200px;padding:8px"><story /></div>',
    }),
  ],
}

export default preview
