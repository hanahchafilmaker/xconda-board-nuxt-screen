import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { Button } from '../../app/components/ui/button'

const meta: Meta = { title: '컴포넌트/버튼 위계' }
export default meta
type Story = StoryObj

// 위계 규칙 (tailwind.css 토큰 주석): 주요 = 노랑+검정 글자 / 보조 = elevated+border-strong / 텍스트 = 투명
export const Hierarchy: Story = {
  name: '주요 · 보조 · 텍스트',
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:20px;max-width:560px">
        <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
          <button type="button" style="min-height:48px;padding:0 22px;border:0;border-radius:999px;background:var(--x-brand);color:var(--x-on-brand);font-size:15px;font-weight:700;cursor:pointer">AI 제작하기</button>
          <button type="button" style="min-height:48px;padding:0 22px;border:1px solid var(--x-border-strong);border-radius:999px;background:var(--x-elevated);color:var(--x-text);font-size:15px;font-weight:600;cursor:pointer">라이브러리에서 가져오기</button>
          <button type="button" style="min-height:48px;padding:0 12px;border:0;background:transparent;color:var(--x-text-2);font-size:14px;font-weight:600;cursor:pointer">취소</button>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
          <button type="button" disabled style="min-height:48px;padding:0 22px;border:0;border-radius:999px;background:var(--x-brand);color:var(--x-on-brand);font-size:15px;font-weight:700;opacity:.45">비활성 주요</button>
          <button type="button" style="min-height:48px;padding:0 22px;border:1px solid var(--x-error);border-radius:999px;background:var(--x-error-bg);color:var(--x-error-soft);font-size:15px;font-weight:600;cursor:pointer">삭제</button>
        </div>
        <p style="font-size:12px;color:var(--x-text-3);margin:0">터치 타깃 최소 44px. 주요 버튼은 화면당 하나.</p>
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
