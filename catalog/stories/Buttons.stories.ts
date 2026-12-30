import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { Button } from '../../app/components/ui/button'
import XButton from '../../app/components/common/XButton.vue'

const meta: Meta = { title: '컴포넌트/버튼 위계' }
export default meta
type Story = StoryObj

// 위계 규칙: 주요(생성) 하나만 노랑 채움+검정 글자 / 보조 = elevated+border-strong 테두리형 / 텍스트 = 투명.
// 선택 탭·칩은 Primary가 아니라 테두리 강조. 화면 제목 가장 크게, 섹션 제목(모델·모드) 14~15 semibold, 설명 12 흐리게.
export const Hierarchy: Story = {
  name: '주요 · 보조 · 텍스트 (XButton)',
  render: () => ({
    components: { XButton },
    template: `
      <div style="display:flex;flex-direction:column;gap:20px;max-width:560px">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <XButton>AI 제작하기</XButton>
          <XButton variant="secondary">라이브러리에서 가져오기</XButton>
          <XButton variant="ghost">취소</XButton>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <XButton disabled>비활성 주요</XButton>
          <XButton variant="danger">삭제</XButton>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <XButton>생성 · 920크레딧</XButton>
          <XButton variant="secondary">커뮤니티에 공유하기</XButton>
          <XButton variant="secondary">AI 제작 맡기기</XButton>
        </div>
        <p style="font-size:12px;color:var(--x-text-3);margin:0">버튼 간격은 가로·세로 모두 8px. 주요 버튼(노란 채움)은 화면당 하나 — 위 각 줄은 따로 보는 예시이고, 한 화면에 노란 버튼을 겹쳐 두지 않는다. 보조 액션 줄(공유·저장 위치 등)은 작게 테두리형.</p>
        <p style="font-size:12px;color:var(--x-text-3);margin:0">비활성 사유 안내 규칙: 생성 버튼은 조용히 비활성으로 두지 않는다. 조건이 안 맞으면 눌렀을 때 무엇이 필요한지 토스트로 알리고 빠진 필드를 표시한다. 조건이 맞으면 견적 확인 → 생성 진행 → 결과 순서로 동작한다.</p>
      </div>`,
  }),
}

export const Sizes: Story = {
  name: '높이 4단계 (xs 28 · sm 32 · md 36 · lg 40)',
  render: () => ({
    components: { XButton },
    template: `
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <XButton variant="secondary" size="xs">xs 28</XButton>
        <XButton variant="secondary" size="sm">sm 32</XButton>
        <XButton variant="secondary">md 36</XButton>
        <XButton size="lg">lg 40</XButton>
      </div>`,
  }),
}

export const ShadcnButton: Story = {
  name: 'shadcn Button 변형',
  render: () => ({
    components: { Button },
    template: `
      <div style="display:flex;flex-direction:column;gap:16px">
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <Button>기본</Button>
          <Button variant="secondary">보조</Button>
          <Button variant="outline">아웃라인</Button>
          <Button variant="ghost">고스트</Button>
          <Button variant="destructive">삭제</Button>
          <Button variant="link">링크</Button>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <Button size="sm">작게</Button>
          <Button>보통</Button>
          <Button size="lg">크게</Button>
          <Button disabled>비활성</Button>
        </div>
      </div>`,
  }),
}
