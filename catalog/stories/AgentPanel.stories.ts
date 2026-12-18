import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import VibePanel from '../../app/components/VibePanel.vue'

const meta: Meta = { title: '패턴/Vibe AI 사이드바' }
export default meta
type Story = StoryObj

// 패널 내부 상태(계획→견적→승인→생성→완료)는 패널 안에서 요청을 보내면 전이된다.
// 스토리에서는 진입 모드별 초기 상태를 보여준다.
// 툴로 보내기 예외는 Vibe 패널 다듬기로 보내기만 유지(Cha 2026-12-17). Flex·Blocking 보드의 비디오 제너레이터/영상 툴로 보내기는 없음.
function panelStory(initialMode: 'question' | 'create') {
  return {
    components: { VibePanel },
    setup: () => ({ open: ref(true), initialMode }),
    template: `
      <div>
        <button type="button" @click="open = true"
          style="min-height:48px;padding:0 22px;border:0;border-radius:999px;background:var(--x-brand);color:var(--x-on-brand);font-weight:700;cursor:pointer">
          AI 제작하기 열기
        </button>
        <VibePanel :open="open" context="스튜디오 홈" :initial-mode="initialMode" @close="open = false" />
      </div>`,
  }
}

export const CreateMode: Story = {
  name: '제작 모드 (견적 흐름)',
  render: () => panelStory('create'),
}

export const QuestionMode: Story = {
  name: '질문 모드 (크레딧 없음)',
  render: () => panelStory('question'),
}
