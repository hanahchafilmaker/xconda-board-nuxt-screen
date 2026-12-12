import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ToolIcon from '../../app/components/ToolIcon.vue'

const meta: Meta = { title: '컴포넌트/도구 카드 · 아이콘' }
export default meta
type Story = StoryObj

// 도구 23종 — 대표 색(dominant hue) 토큰 --x-tool-* (ToolIcon.vue TOOLS와 동일 목록)
const TOOLS = [
  'Flex Board', 'Blocking Board', 'Turn', '캐릭터 시트',
  '이미지 생성', "Director's Cut", 'Art Director Pro', 'SceneSnap',
  'YouTube Ref', "Director's Sequence", 'Face Swap', 'Expression Transformer',
  'ClothSwap', '이미지 업스케일', '배경 지우기', 'CineGrade · AI 색보정',
  'Cinematic Image Blender', 'Auto Angle Generator', 'SpinAngle', 'Arrow View',
  '영상 생성', 'Lip Sync', 'SeedAudio',
]

export const AllTools: Story = {
  name: '도구 23종 대표 색',
  render: () => ({
    components: { ToolIcon },
    setup: () => ({ tools: TOOLS }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;max-width:1080px">
        <a v-for="tool in tools" :key="tool" href="#" @click.prevent
           class="tool-card"
           style="display:block;padding:16px;border:1px solid var(--x-border);border-radius:16px;background:var(--x-card);color:var(--x-text);text-decoration:none">
          <ToolIcon :tool="tool" />
          <div style="font-size:15px;font-weight:700">{{ tool }}</div>
          <div style="font-size:12px;color:var(--x-text-2);margin-top:4px">호버하면 대표 색 글로우</div>
        </a>
      </div>`,
  }),
}

export const Variants: Story = {
  name: '아이콘 변형 (row · box · thumb)',
  render: () => ({
    components: { ToolIcon },
    template: `
      <div style="display:flex;flex-direction:column;gap:24px">
        <div><ToolIcon tool="Flex Board" variant="row" /><span style="font-size:12px;color:var(--x-text-3)">row — 카드 상단 + 카테고리 뱃지</span></div>
        <div style="display:flex;align-items:center;gap:10px"><ToolIcon tool="영상 생성" variant="box" /><span style="font-size:12px;color:var(--x-text-3)">box — 작은 아이콘 박스</span></div>
        <div style="display:flex;align-items:center;gap:10px"><ToolIcon tool="이미지 생성" variant="thumb" /><span style="font-size:12px;color:var(--x-text-3)">thumb — 썸네일 자리 80×60</span></div>
      </div>`,
  }),
}
