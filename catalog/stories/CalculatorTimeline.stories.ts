import type { Meta, StoryObj } from '@storybook/vue3-vite'
import PlanCalculator from '../../app/components/PlanCalculator.vue'
import VideoRangeEditor from '../../app/components/VideoRangeEditor.vue'
import ToolDownloads from '../../app/components/ToolDownloads.vue'

const meta: Meta = { title: '컴포넌트/계산기 · 타임라인 · 다운로드' }
export default meta
type Story = StoryObj

export const Calculator: Story = {
  name: '요금 계산기',
  render: () => ({
    components: { PlanCalculator },
    template: '<div style="max-width:560px"><PlanCalculator /></div>',
  }),
}

export const Timeline: Story = {
  name: '영상 타임라인 구간 선택·늘리기',
  render: () => ({
    components: { VideoRangeEditor },
    template: '<div style="max-width:860px"><VideoRangeEditor /></div>',
  }),
}

export const TimelineCompact: Story = {
  name: '영상 타임라인 (모바일)',
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => ({
    components: { VideoRangeEditor },
    template: '<div style="max-width:390px"><VideoRangeEditor compact /></div>',
  }),
}

export const Downloads: Story = {
  name: '도구 다운로드 카드',
  render: () => ({
    components: { ToolDownloads },
    template: '<div style="max-width:720px"><ToolDownloads /></div>',
  }),
}
