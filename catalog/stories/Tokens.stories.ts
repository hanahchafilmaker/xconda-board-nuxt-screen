import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta = { title: '기초/디자인 토큰' }
export default meta
type Story = StoryObj

const COLORS: [string, string][] = [
  ['--x-brand', '브랜드 노랑 (주요 버튼)'],
  ['--x-on-brand', '브랜드 위 글자'],
  ['--x-bg', '앱 배경'],
  ['--x-panel', '패널'],
  ['--x-card', '카드'],
  ['--x-card-muted', '카드 (낮은 강조)'],
  ['--x-elevated', '떠 있는 표면'],
  ['--x-chip', '칩'],
  ['--x-hover', '호버'],
  ['--x-border', '테두리'],
  ['--x-border-strong', '테두리 (강)'],
  ['--x-text', '본문'],
  ['--x-text-2', '보조'],
  ['--x-text-3', '흐린'],
  ['--x-error', '오류'],
  ['--x-success', '성공'],
  ['--x-warning', '경고'],
  ['--x-link', '링크'],
]

export const Colors: Story = {
  name: '색상',
  render: () => ({
    setup: () => ({ colors: COLORS }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px;max-width:960px">
        <div v-for="[name, label] in colors" :key="name"
             style="border:1px solid var(--x-border);border-radius:12px;overflow:hidden;background:var(--x-card)">
          <div :style="{ height: '56px', background: 'var(' + name + ')' }"></div>
          <div style="padding:8px 10px">
            <div style="font-size:13px;font-weight:600">{{ label }}</div>
            <code style="font-size:11px;color:var(--x-text-2)">{{ name }}</code>
          </div>
        </div>
      </div>`,
  }),
}

export const Typography: Story = {
  name: '타이포그래피',
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:14px;max-width:720px;line-height:1.55">
        <div style="font-size:30px;font-weight:800">30px · 무엇부터 만들까요?</div>
        <div style="font-size:22px;font-weight:700">22px · 스튜디오</div>
        <div style="font-size:18px;font-weight:700">18px · 더 많은 도구</div>
        <div style="font-size:15px">15px · 본문 기본. AI로 영상 한 컷부터 작품까지 만듭니다.</div>
        <div style="font-size:14px;color:var(--x-text-soft)">14px · 보조 본문</div>
        <div style="font-size:13px;color:var(--x-text-2)">13px · 설명 문구</div>
        <div style="font-size:12px;color:var(--x-text-3)">12px · 메타 정보</div>
        <div style="font-size:10px;color:var(--x-text-3)">10px · 뱃지 라벨</div>
      </div>`,
  }),
}

export const RadiusSpacing: Story = {
  name: '라운드 · 간격',
  render: () => ({
    setup: () => ({
      radii: [
        ['--x-radius-sm', '6px'],
        ['--x-radius-md', '10px'],
        ['--x-radius-lg', '16px'],
      ],
      spaces: [1, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 32, 40, 48, 56, 64, 96, 112],
    }),
    template: `
      <div style="display:flex;flex-direction:column;gap:28px;max-width:720px">
        <div>
          <h3 style="font-size:15px;margin:0 0 12px">라운드</h3>
          <div style="display:flex;gap:16px;flex-wrap:wrap">
            <div v-for="[name, label] in radii" :key="name" style="text-align:center">
              <div :style="{ width:'96px', height:'64px', background:'var(--x-elevated)',
                             border:'1px solid var(--x-border-strong)', borderRadius:'var(' + name + ')' }"></div>
              <code style="font-size:11px;color:var(--x-text-2)">{{ name }} · {{ label }}</code>
            </div>
            <div style="text-align:center">
              <div style="width:96px;height:64px;background:var(--x-elevated);border:1px solid var(--x-border-strong);border-radius:999px"></div>
              <code style="font-size:11px;color:var(--x-text-2)">pill · 999px</code>
            </div>
          </div>
        </div>
        <div>
          <h3 style="font-size:15px;margin:0 0 12px">간격 (space 토큰 정본)</h3>
          <div style="display:flex;flex-direction:column;gap:8px">
            <div v-for="s in spaces" :key="s" style="display:flex;align-items:center;gap:12px">
              <code style="font-size:11px;color:var(--x-text-2);width:220px;white-space:nowrap">space/{{ s }} · --x-space-{{ s }} · {{ s }}px</code>
              <div :style="{ width: 'var(--x-space-' + s + ')', height: '14px', background: 'var(--x-brand)', borderRadius: '3px' }"></div>
            </div>
          </div>
        </div>
      </div>`,
  }),
}
