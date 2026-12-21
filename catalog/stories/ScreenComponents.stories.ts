import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ApplicationScreen from '../../app/components/ApplicationScreen.vue'
import FlexBoardScreen from '../../app/components/FlexBoardScreen.vue'
import GuideScreen from '../../app/components/GuideScreen.vue'
import HubScreen from '../../app/components/HubScreen.vue'
import McpIntroScreen from '../../app/components/McpIntroScreen.vue'
import McpManageScreen from '../../app/components/McpManageScreen.vue'
import WorkspaceScreen from '../../app/components/WorkspaceScreen.vue'
import XCreditBadge from '../../app/components/common/XCreditBadge.vue'
import { FIGMA_COMPONENTS, MCP_FIGMA_FILE, figmaNodeUrl } from './figma-data'

const meta: Meta = { title: '화면/화면 단위' }
export default meta
type Story = StoryObj

const frame = (inner: string, name: string) => `
  <div>
    <p style="font-size:12px;color:var(--x-text-3);margin:0 0 8px">${name} ·
      <a href="${name.startsWith('Mcp') ? MCP_FIGMA_FILE : figmaNodeUrl(FIGMA_COMPONENTS.find((c) => c.name === name)?.id || '0:1')}" target="_blank" rel="noopener" style="color:var(--x-link)">피그마</a>
    </p>
    <div style="max-width:1280px;height:760px;overflow:auto;border:1px solid var(--x-border);border-radius:12px">${inner}</div>
  </div>`

export const McpIntro: Story = {
  name: 'McpIntroScreen · MCP 소개',
  render: () => ({ components: { McpIntroScreen }, template: frame('<McpIntroScreen device="pc" />', 'McpIntroScreen') }),
}
export const McpManage: Story = {
  name: 'McpManageScreen · MCP 연결 관리',
  render: () => ({ components: { McpManageScreen }, template: frame('<McpManageScreen device="pc" />', 'McpManageScreen') }),
}
export const Workspace: Story = {
  name: 'WorkspaceScreen · 워크스페이스 (일상/관리 2묶음)',
  render: () => ({
    components: { WorkspaceScreen },
    template: frame('<WorkspaceScreen device="pc" screen-id="screen-45" title="워크스페이스" />', 'WorkspaceScreen'),
  }),
}
export const WorkspaceSettings: Story = {
  name: 'WorkspaceScreen · 설정 패널 크기',
  render: () => ({
    components: { XCreditBadge },
    template: `
      <div style="max-width:920px">
        <header style="display:flex;align-items:center;gap:8px;height:56px;padding:0 20px;border-bottom:1px solid var(--x-border);background:var(--x-panel);margin-bottom:16px">
          <strong>Xconda</strong>
          <nav style="display:flex;gap:16px;font-size:13px;margin-left:24px;white-space:nowrap">
            <span>스튜디오 ▾</span><span>가이드</span><span>허브</span><span>MCP</span>
            <span>워크스페이스</span><span>체험하기</span><span>Q&amp;A</span>
          </nav>
          <span style="margin-left:auto"><XCreditBadge /></span>
        </header>
        <p style="font-size:12px;color:var(--x-text-3);margin:0 0 8px">WorkspaceScreen 설정 패널 · 탭 높이 40px · 목록 행 높이 52px · 간격 8px ·
          <a href="${figmaNodeUrl(FIGMA_COMPONENTS.find((c) => c.name === 'WorkspaceScreen')?.id || '0:1')}" target="_blank" rel="noopener" style="color:var(--x-link)">피그마</a>
        </p>
        <div class="service-shell-screen-inner service-uiux-inner" style="padding:0">
          <h2>Workspace</h2>
          <p class="service-shell-screen-desc">조직 멤버·설정·사용량·결제를 한곳에서 봐요.</p>
          <div class="service-uiux-tabs" role="tablist">
            <button type="button" role="tab" aria-selected="false">멤버</button>
            <button type="button" role="tab" aria-selected="true" class="is-on">설정</button>
            <button type="button" role="tab" aria-selected="false">사용량</button>
            <button type="button" role="tab" aria-selected="false">감사 로그</button>
            <button type="button" role="tab" aria-selected="false">결제</button>
            <button type="button" role="tab" aria-selected="false">운영자 콘솔</button>
          </div>
          <div class="service-uiux-body">
            <div class="service-uiux-list">
              <span>조직 이름</span>
              <span>기본 저장 위치 · 프로젝트 출력물</span>
              <span>로그인 유지 · 자동 연장</span>
            </div>
          </div>
        </div>
      </div>`,
  }),
}
export const Application: Story = {
  name: 'ApplicationScreen · 이용 신청',
  render: () => ({ components: { ApplicationScreen }, template: frame('<ApplicationScreen device="pc" />', 'ApplicationScreen') }),
}
export const Guide: Story = {
  name: 'GuideScreen · 가이드 (IA v0.9 6화면)',
  render: () => ({ components: { GuideScreen }, template: frame('<GuideScreen device="pc" initial-tool="video" />', 'GuideScreen') }),
}

// FlexBoardScreen은 section.screen 껍데기를 안에 갖고 있어, 본체 셸이 붙이는
// active 클래스가 없으면 main.css의 .screen{display:none}에 숨는다. 스토리에서 붙인다.
const flexRender = (device: string) => () => ({
  components: { FlexBoardScreen },
  mounted() { (this as unknown as { $el: HTMLElement }).$el.querySelector('.screen')?.classList.add('active') },
  template: frame(`<FlexBoardScreen device="${device}" />`, 'FlexBoardScreen'),
})
export const FlexBoard: Story = {
  name: 'FlexBoardScreen · Flex Board 41 (PC)',
  render: flexRender('pc'),
}
export const FlexBoardMobile: Story = {
  name: 'FlexBoardScreen · Flex Board 41 (모바일)',
  render: flexRender('mo'),
}
export const Hub: Story = {
  name: 'HubScreen · 허브 23 (PC)',
  render: () => ({ components: { HubScreen }, template: frame('<HubScreen device="pc" />', 'HubScreen') }),
}
export const HubMobile: Story = {
  name: 'HubScreen · 허브 31 (모바일)',
  render: () => ({ components: { HubScreen }, template: frame('<HubScreen device="mo" />', 'HubScreen') }),
}
