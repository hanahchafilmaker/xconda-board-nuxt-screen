import type { Meta, StoryObj } from '@storybook/vue3-vite'
import XcondaLogoMark from '../../app/components/XcondaLogoMark.vue'
import XcondaLogoLoader from '../../app/components/XcondaLogoLoader.vue'
import ThinkingOrb from '../../app/components/ThinkingOrb.vue'

const meta: Meta = { title: '컴포넌트/로고 · 오브 · 빔' }
export default meta
type Story = StoryObj

export const Logo: Story = {
  name: '로고 마크',
  render: () => ({
    components: { XcondaLogoMark },
    template: `
      <div style="display:flex;flex-direction:column;gap:28px">
        <div style="display:flex;align-items:center;gap:28px">
          <XcondaLogoMark :size="24" label="Xconda" />
          <XcondaLogoMark :size="48" label="Xconda" />
          <XcondaLogoMark :size="96" label="Xconda" />
        </div>
        <div style="display:flex;align-items:center;gap:28px">
          <span style="display:flex;flex-direction:column;align-items:center;gap:8px">
            <XcondaLogoMark :size="48" animated label="Xconda" />
            <span style="font-size:11px;color:var(--x-text-3)">드로잉 애니메이션</span>
          </span>
          <span style="display:flex;flex-direction:column;align-items:center;gap:8px">
            <XcondaLogoMark :size="48" loading label="생성 중" />
            <span style="font-size:11px;color:var(--x-text-3)">로딩</span>
          </span>
        </div>
      </div>`,
  }),
}

export const Orb: Story = {
  name: '생각 오브 상태 4종',
  render: () => ({
    components: { ThinkingOrb },
    setup: () => ({
      states: [
        ['breathing', '대기'],
        ['working', '작업 중'],
        ['searching', '탐색 중'],
        ['composing', '작성 중'],
      ],
    }),
    template: `
      <div style="display:flex;gap:32px;flex-wrap:wrap">
        <span v-for="[state, label] in states" :key="state"
              style="display:flex;flex-direction:column;align-items:center;gap:10px;
                     padding:20px;border-radius:16px;background:var(--x-brand)">
          <ThinkingOrb :state="state" :size="48" :label="label" />
          <span style="font-size:12px;font-weight:700;color:var(--x-on-brand)">{{ label }} · {{ state }}</span>
        </span>
      </div>`,
  }),
}

export const Beam: Story = {
  name: '테두리 빔 (에이전트 상태)',
  render: () => ({
    components: { ThinkingOrb },
    template: `
      <div style="display:flex;flex-direction:column;gap:24px;max-width:480px">
        <button type="button" class="x-beam"
          style="display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 24px;border:0;border-radius:999px;background:var(--x-brand);color:var(--x-on-brand);font-size:15px;font-weight:700;cursor:pointer;align-self:flex-start">
          <ThinkingOrb state="breathing" :size="20" label="" /> AI 제작하기
        </button>
        <div class="x-beam" style="padding:18px;border:1px solid var(--x-border);border-radius:16px;background:var(--x-card)">
          <div style="font-weight:700;margin-bottom:4px">생성 중</div>
          <div style="font-size:13px;color:var(--x-text-2)">동작 중인 요소 1~2개에만 빔을 쓴다. 상시 남발 금지.</div>
        </div>
      </div>`,
  }),
}

export const Loader: Story = {
  name: '로고 로더',
  render: () => ({
    components: { XcondaLogoLoader },
    template: '<XcondaLogoLoader />',
  }),
}
