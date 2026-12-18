import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta = { title: '컴포넌트/도구 카드' }
export default meta
type Story = StoryObj

// 도구 카드는 글자만 둔다. 아이콘·로고는 넣지 않는다 (Cha 2026-12-17).
// Seed Audio는 운영 공개 전 메뉴 제외.
const TOOLS = [
  'Flex Board', 'Blocking Board', 'Turn', '캐릭터 시트',
  '이미지 생성', "Director's Cut", 'Art Director Pro', 'SceneSnap',
  'YouTube Ref', "Director's Sequence", 'Face Swap', 'Expression Transformer',
  'ClothSwap', '이미지 업스케일', '배경 지우기', 'CineGrade · AI 색보정',
  'Cinematic Image Blender', 'Auto Angle Generator', 'SpinAngle', 'Arrow View',
  '영상 생성', 'Lip Sync',
]

export const AllTools: Story = {
  name: '도구 카드 · 글자만',
  render: () => ({
    setup: () => ({ tools: TOOLS }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;max-width:1080px">
        <a v-for="tool in tools" :key="tool" href="#" @click.prevent
           class="tool-card"
           style="display:block;padding:16px;border:1px solid var(--x-border);border-radius:16px;background:var(--x-card);color:var(--x-text);text-decoration:none">
          <div style="font-size:15px;font-weight:700">{{ tool }}</div>
        </a>
      </div>`,
  }),
}
