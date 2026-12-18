import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SelectMenu from '../../app/components/SelectMenu.vue'
import SegmentControl from '../../app/components/SegmentControl.vue'

// 위계 규칙: 선택 탭·칩·세그먼트는 노란 채움이 아니라 테두리 강조(중립 톤). 노란 채움은 주요 행동(생성) 하나만.
const meta: Meta = { title: '컴포넌트/드롭다운 · 세그먼트' }
export default meta
type Story = StoryObj

export const Dropdown: Story = {
  name: '드롭다운 (모델 선택)',
  render: () => ({
    components: { SelectMenu },
    setup: () => ({
      model: ref('seedance'),
      options: [
        { value: 'seedance', label: 'Seedance 2.5', desc: '추천 · 720p 초당 92cr', badge: '추천' },
        { value: 'kling', label: 'Kling 4.0', desc: '프레임 지정 가능' },
        { value: 'veo', label: 'Veo 3.1', desc: '소리 함께 생성' },
      ],
    }),
    template: `
      <div style="display:flex;flex-direction:column;gap:12px;max-width:420px">
        <SelectMenu v-model="model" :options="options" aria-label="영상 모델" />
        <p style="font-size:12px;color:var(--x-text-3);margin:0">선택: {{ model }}</p>
      </div>`,
  }),
}

export const DropdownSearchable: Story = {
  name: '드롭다운 (검색)',
  render: () => ({
    components: { SelectMenu },
    setup: () => ({
      ratio: ref('16:9'),
      options: ['16:9', '9:16', '1:1', '4:3'].map((v) => ({ value: v, label: v })),
    }),
    template: `
      <div style="max-width:420px">
        <SelectMenu v-model="ratio" :options="options" aria-label="화면 비율" searchable />
      </div>`,
  }),
}

export const Segments: Story = {
  name: '세그먼트 · 칩 라디오',
  render: () => ({
    components: { SegmentControl },
    setup: () => ({
      mode: ref('create'),
      sound: ref('on'),
      quality: ref('720p'),
    }),
    template: `
      <div style="display:flex;flex-direction:column;gap:24px;max-width:480px">
        <div>
          <h3 style="font-size:14px;font-weight:600;color:var(--x-text);margin:0 0 8px">세그먼트 (선택 = 테두리 강조)</h3>
          <SegmentControl v-model="mode" aria-label="AI 모드" tone="neutral"
            :options="[{ value: 'question', label: '질문' }, { value: 'create', label: '제작' }]" />
        </div>
        <div>
          <h3 style="font-size:14px;font-weight:600;color:var(--x-text);margin:0 0 8px">세그먼트 (중립 · 비활성 예시 포함)</h3>
          <SegmentControl v-model="sound" aria-label="소리" tone="neutral"
            :options="[{ value: 'on', label: '소리 켜기' }, { value: 'off', label: '소리 끄기' }]" />
          <div style="margin-top:10px">
            <SegmentControl v-model="sound" aria-label="소리 (상시 생성 모델)" tone="neutral" disabled
              :options="[{ value: 'on', label: '소리 켜기' }, { value: 'off', label: '소리 끄기' }]" />
          </div>
          <p style="font-size:12px;color:var(--x-text-3);margin:6px 0 0">이 모델은 소리가 항상 함께 생성돼요</p>
        </div>
        <div>
          <h3 style="font-size:14px;font-weight:600;color:var(--x-text);margin:0 0 8px">칩 라디오 (선택 = 테두리 강조, 노란 채움 아님)</h3>
          <SegmentControl v-model="quality" aria-label="화질" variant="chips" tone="neutral"
            :options="[{ value: '480p', label: '480p' }, { value: '720p', label: '720p' }, { value: '1080p', label: '1080p' }]" />
        </div>
      </div>`,
  }),
}
