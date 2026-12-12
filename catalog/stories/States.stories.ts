import type { Meta, StoryObj } from '@storybook/vue3-vite'
import XcondaLogoLoader from '../../app/components/XcondaLogoLoader.vue'

const meta: Meta = { title: '패턴/상태 (빈 · 오류 · 로딩)' }
export default meta
type Story = StoryObj

const card =
  'max-width:560px;padding:32px 24px;border:1px solid var(--x-border);border-radius:16px;background:var(--x-card);text-align:center'
const primaryBtn =
  'min-height:48px;padding:0 22px;border:0;border-radius:999px;background:var(--x-brand);color:var(--x-on-brand);font-weight:700;cursor:pointer'

export const Empty: Story = {
  name: '빈 상태',
  render: () => ({
    template: `
      <div style="${card}">
        <div style="font-size:17px;font-weight:700;margin-bottom:8px">아직 만든 에셋이 없어요</div>
        <p style="font-size:13px;color:var(--x-text-2);line-height:1.6;margin:0 0 20px">
          첫 영상을 만들면 여기에 모이고, 다른 도구에서 레퍼런스로 쓸 수 있어요.</p>
        <button type="button" style="${primaryBtn}">영상 한 컷 만들기</button>
      </div>`,
  }),
}

export const ErrorState: Story = {
  name: '오류 상태',
  render: () => ({
    template: `
      <div style="${card};border-color:var(--x-error)">
        <div style="font-size:17px;font-weight:700;color:var(--x-error-soft);margin-bottom:8px">생성에 실패했어요</div>
        <p style="font-size:13px;color:var(--x-text-2);line-height:1.6;margin:0 0 20px">
          차감된 크레딧은 전액 돌아왔어요. 같은 설정으로 다시 시도할 수 있어요.</p>
        <button type="button" style="${primaryBtn}">다시 시도</button>
      </div>`,
  }),
}

export const Loading: Story = {
  name: '로딩 상태',
  render: () => ({
    components: { XcondaLogoLoader },
    template: `
      <div style="${card}">
        <XcondaLogoLoader />
        <div style="font-size:14px;font-weight:600;margin-top:16px">라이브러리를 불러오는 중</div>
        <div style="margin-top:20px;display:flex;flex-direction:column;gap:10px" aria-hidden="true">
          <div style="height:14px;border-radius:6px;background:var(--x-elevated)"></div>
          <div style="height:14px;width:72%;border-radius:6px;background:var(--x-elevated)"></div>
          <div style="height:14px;width:48%;border-radius:6px;background:var(--x-elevated)"></div>
        </div>
      </div>`,
  }),
}
