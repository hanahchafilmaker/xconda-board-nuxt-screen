import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { FIGMA_COMPONENTS, FIGMA_SCREENS, FIGMA_TEXT_STYLES, FIGMA_VARIABLES, MCP_FIGMA_FILE, figmaNodeUrl } from './figma-data'

const meta: Meta = { title: '기초/피그마 동기화' }
export default meta
type Story = StoryObj

const table = 'width:100%;border-collapse:collapse;font-size:13px'
const cell = 'padding:8px 10px;border-bottom:1px solid var(--x-border);text-align:left;vertical-align:top'

export const TokensAll: Story = {
  name: '토큰 변수 전체',
  render: () => ({
    setup: () => ({ vars: FIGMA_VARIABLES, table, cell }),
    template: `
      <div style="max-width:960px">
        <p style="font-size:13px;color:var(--x-text-2)">피그마 01 토큰 페이지 변수 전체. 값은 피그마 실측, 코드는 연결된 CSS 변수명.</p>
        <table :style="table">
          <thead><tr><th :style="cell">이름</th><th :style="cell">값</th><th :style="cell">코드</th></tr></thead>
          <tbody>
            <tr v-for="v in vars" :key="v.name">
              <td :style="cell"><code>{{ v.name }}</code></td>
              <td :style="cell">
                <span v-if="v.type === 'COLOR'" :style="{ display:'inline-block', width:'18px', height:'18px', borderRadius:'4px', border:'1px solid var(--x-border)', background:String(v.value), verticalAlign:'middle', marginRight:'8px' }"></span>
                {{ v.value }}
              </td>
              <td :style="cell"><code>{{ v.code || '—' }}</code></td>
            </tr>
          </tbody>
        </table>
      </div>`,
  }),
}

export const TextStylesAll: Story = {
  name: '텍스트 스타일 전체',
  render: () => ({
    setup: () => ({ styles: FIGMA_TEXT_STYLES }),
    template: `
      <div style="display:flex;flex-direction:column;gap:20px;max-width:860px">
        <div v-for="s in styles" :key="s.name">
          <div :style="{ fontFamily: s.family, fontSize: s.size + 'px', fontWeight: s.style === 'Bold' ? 700 : 400, lineHeight: s.lineHeight + '%', letterSpacing: s.letterSpacing + '%' }">
            {{ s.name }} · 무엇부터 만들까요?
          </div>
          <div style="font-size:12px;color:var(--x-text-3);margin-top:4px">{{ s.family }} {{ s.style }} · {{ s.size }}px · 행간 {{ s.lineHeight }}% · 자간 {{ s.letterSpacing }}%</div>
        </div>
        <p style="font-size:12px;color:var(--x-text-3);margin:0">Pretendard는 피그마 계정에 폰트가 없어 Noto Sans KR로 등록돼 있다. MCP URL은 Pretendard 확정.</p>
      </div>`,
  }),
}

export const ComponentsIndex: Story = {
  name: '컴포넌트 전체 목록',
  render: () => ({
    setup: () => ({ comps: FIGMA_COMPONENTS, table, cell, figmaNodeUrl }),
    template: `
      <div style="max-width:1080px">
        <p style="font-size:13px;color:var(--x-text-2)">피그마 02 컴포넌트 페이지 전체(보관 1개 포함). 이름을 누르면 피그마 해당 컴포넌트로 간다.</p>
        <table :style="table">
          <thead><tr><th :style="cell">컴포넌트</th><th :style="cell">변형</th><th :style="cell">설명</th></tr></thead>
          <tbody>
            <tr v-for="c in comps" :key="c.id">
              <td :style="cell"><a :href="figmaNodeUrl(c.id)" target="_blank" rel="noopener" style="color:var(--x-link)">{{ c.name }}</a></td>
              <td :style="cell">{{ c.variants.length ? c.variants.join(' · ') : '—' }}</td>
              <td :style="cell">{{ c.desc || '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>`,
  }),
}

export const ScreensIndex: Story = {
  name: '화면 목록',
  render: () => ({
    setup: () => ({ screens: FIGMA_SCREENS, table, cell, figmaNodeUrl, mcp: MCP_FIGMA_FILE }),
    template: `
      <div style="max-width:860px">
        <p style="font-size:13px;color:var(--x-text-2)">피그마 03 화면 페이지 전체. MCP 화면 기준은 <a :href="mcp" target="_blank" rel="noopener" style="color:var(--x-link)">MCP-UI 파일</a>이다.</p>
        <table :style="table">
          <thead><tr><th :style="cell">화면</th><th :style="cell">크기</th></tr></thead>
          <tbody>
            <tr v-for="s in screens" :key="s.id">
              <td :style="cell"><a :href="figmaNodeUrl(s.id)" target="_blank" rel="noopener" style="color:var(--x-link)">{{ s.name }}</a></td>
              <td :style="cell">{{ s.w }} × {{ s.h }}</td>
            </tr>
          </tbody>
        </table>
      </div>`,
  }),
}
