import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ToolScreenShell from '../../app/components/tools/ToolScreenShell.vue'
import ListScreenShell from '../../app/components/lists/ListScreenShell.vue'
import MenuScreenShell from '../../app/components/menus/MenuScreenShell.vue'
import VideoGenScreen from '../../app/components/VideoGenScreen.vue'
import ProjectStateScreen from '../../app/components/ProjectStateScreen.vue'
import PricingScreen from '../../app/components/PricingScreen.vue'
import XCreditBadge from '../../app/components/common/XCreditBadge.vue'

// 위계 규칙 (2026-12-17 Cha 지적 — 영상 생성 화면 위계 없음):
// 화면 제목 가장 크게(24 bold) / 섹션 제목(모델·모드 등) 14~15 semibold / 설명 12 흐리게.
// 주요 행동(생성) 하나만 노란색 채움. 선택 탭·칩은 노란 채움이 아니라 테두리 강조(브랜드 테두리+밝은 글자).
// 보조 액션 줄(저장 위치·공유 등)은 작게 테두리형. 레퍼런스 선택은 따로 떠 있는 상자가 아니라 모드 줄 안에 정렬.
// 상단 탭·칩 줄·사용법·제목·모델·모드 버튼을 같은 무게로 쌓지 않는다.
const meta: Meta = {
  title: '화면/틀 · 스튜디오 6화면',
  parameters: {
    docs: {
      description: {
        component:
          '위계 규칙: 화면 제목 가장 크게(24 bold), 섹션 제목(모델·모드) 14~15 semibold, 설명 12 흐리게. 주요 행동(생성) 하나만 노란색 채움, 선택 탭·칩은 테두리 강조(노란 채움 아님), 보조 액션 줄(저장 위치·공유 등)은 작게 테두리형, 레퍼런스 선택은 모드 줄 안에 정렬.',
      },
    },
  },
}
export default meta
type Story = StoryObj

const frame = 'width:1280px;max-width:100%;height:760px;overflow:auto;border:1px solid var(--x-border);border-radius:12px;background:var(--x-bg)'

// 셸 헤더 하나 (전 화면 통일). 인라인 틀 스토리(구조·위계·3열)는 본체 화면 컴포넌트가
// 아니라 헤더가 없어 여기서 하나 얹는다. 도구 막대·모드 탭 줄은 헤더로 세지 않는다.
const shellHeader = `
  <header style="display:flex;align-items:center;gap:8px;height:56px;padding:0 20px;border-bottom:1px solid var(--x-border);background:var(--x-panel);margin-bottom:16px">
    <strong>Xconda</strong>
    <nav style="display:flex;gap:10px;font-size:12px;margin-left:16px;white-space:nowrap">
      <span>스튜디오 ▾</span><span>가이드</span><span>허브</span><span>MCP</span>
      <span>워크스페이스</span><span>체험하기</span><span>Q&amp;A</span>
    </nav>
    <span style="margin-left:auto"><XCreditBadge /></span>
  </header>`

function screenStory(component: unknown, props: Record<string, string>) {
  return {
    components: { Screen: component },
    setup: () => ({ props, frame }),
    template: '<div :style="frame"><Screen v-bind="props" /></div>',
  }
}

export const StudioStructure: Story = {
  name: '스튜디오 6화면 구조',
  render: () => ({
    components: { XCreditBadge },
    template: `
      <div style="max-width:720px">${shellHeader}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;max-width:720px">
        <div>
          <h3 style="margin:0 0 16px;font-size:15px">이미지</h3>
          <div style="display:flex;flex-direction:column;gap:8px">
            <div style="padding:12px;border:1px solid var(--x-border);border-radius:8px">준비 · 시트<br><span style="font-size:12px;color:var(--x-text-3)">인물·공간 시트 · Turn</span></div>
            <div style="padding:12px;border:1px solid var(--x-border);border-radius:8px">제작 · 이미지 생성<br><span style="font-size:12px;color:var(--x-text-3)">생성</span></div>
            <div style="padding:12px;border:1px solid var(--x-border);border-radius:8px">다듬기 · 이미지 다듬기<br><span style="font-size:12px;color:var(--x-text-3)">얼굴 바꾸기 / 보정 / 블렌드 / 앵글</span></div>
          </div>
        </div>
        <div>
          <h3 style="margin:0 0 16px;font-size:15px">영상</h3>
          <div style="display:flex;flex-direction:column;gap:8px">
            <div style="padding:12px;border:1px solid var(--x-border);border-radius:8px">플렉스보드<br><span style="font-size:12px;color:var(--x-text-3)">Flex Board</span></div>
            <div style="padding:12px;border:1px solid var(--x-border);border-radius:8px">블로킹보드<br><span style="font-size:12px;color:var(--x-text-3)">Blocking Board</span></div>
            <div style="padding:12px;border:1px solid var(--x-border);border-radius:8px">제작 · 영상<br><span style="font-size:12px;color:var(--x-text-3)">연출 일반 / 컷 / 시퀀스</span></div>
            <div style="padding:12px;border:1px solid var(--x-border);border-radius:8px">다듬기<br><span style="font-size:12px;color:var(--x-text-3)">색보정 / 업스케일 / 오디오</span></div>
          </div>
        </div>
        <p style="grid-column:1/-1;font-size:12px;color:var(--x-text-3);margin:0">오디오는 별도 분류가 아니라 다듬기 탭 안에 있다. 영상 편집 기능은 없다. 항목 1개 그룹은 접지 않는다. 간격: 브레드크럼→제목 8px, 화면 제목→본문 카드 16px, 섹션 제목→카드 16px.</p>
      </div>`,
  }),
}

export const Hierarchy: Story = {
  name: '위계 규칙 · 제목/섹션/선택/주요 행동',
  render: () => ({
    components: { XCreditBadge },
    template: `
      <div style="max-width:640px">${shellHeader}</div>
      <div style="max-width:640px;display:flex;flex-direction:column;gap:20px">
        <div>
          <h2 style="margin:0;font-size:24px;font-weight:700;color:var(--x-text)">영상 다듬기</h2>
          <p style="margin:6px 0 0;font-size:12px;color:var(--x-text-3)">설명·사용법은 12px 흐리게. 제목과 같은 무게로 쌓지 않는다.</p>
        </div>
        <div>
          <h3 style="margin:0 0 8px;font-size:15px;font-weight:600;color:var(--x-text)">다듬기 모드</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <span style="padding:6px 12px;border:1.5px solid var(--x-brand);border-radius:999px;background:var(--x-elevated);color:var(--x-text);font-size:12px">색보정 CineGrade AI</span>
            <span style="padding:6px 12px;border:1px solid var(--x-border-strong);border-radius:999px;color:var(--x-text-soft);font-size:12px">업스케일 이미지</span>
            <span style="padding:6px 12px;border:1px solid var(--x-border-strong);border-radius:999px;color:var(--x-text-soft);font-size:12px">업스케일 영상</span>
            <span style="margin-left:8px;padding:6px 12px;border:1.5px solid var(--x-brand);border-radius:8px;background:var(--x-elevated);color:var(--x-text);font-size:12px">@image1 레퍼런스</span>
          </div>
          <p style="margin:6px 0 0;font-size:12px;color:var(--x-text-3)">선택 탭·칩은 테두리 강조(노란 채움 아님). 레퍼런스 선택은 따로 떠 있는 상자가 아니라 모드 줄 안에 정렬.</p>
        </div>
        <div>
          <h3 style="margin:0 0 8px;font-size:14px;font-weight:600;color:var(--x-text)">모델</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span style="padding:6px 12px;border:1.5px solid var(--x-brand);border-radius:8px;background:var(--x-elevated);color:var(--x-text);font-size:12px">Seedance 2.5</span>
            <span style="padding:6px 12px;border:1px solid var(--x-border-strong);border-radius:8px;color:var(--x-text-soft);font-size:12px">Kling 4.0</span>
          </div>
        </div>
        <div style="border:1px solid var(--x-border);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:8px">
          <p style="margin:0;font-size:12px;color:var(--x-text-3)">저장 위치 · 개인 라이브러리 자동 저장 · 프로젝트 미연결</p>
          <button type="button" style="height:40px;border:0;border-radius:8px;background:var(--x-brand);color:var(--x-on-brand);font-size:13px;font-weight:700">생성하기</button>
          <div style="display:flex;gap:8px">
            <button type="button" style="flex:1;height:32px;border:1px solid var(--x-border-strong);border-radius:8px;background:var(--x-elevated);color:var(--x-text-soft);font-size:12px">공유하기</button>
            <button type="button" style="flex:1;height:32px;border:1px solid var(--x-border-strong);border-radius:8px;background:var(--x-elevated);color:var(--x-text-soft);font-size:12px">프로젝트로 보내기</button>
          </div>
          <p style="margin:0;font-size:12px;color:var(--x-text-3)">노란 채움은 주요 행동(생성) 하나만. 보조 액션 줄은 작게 테두리형.</p>
        </div>
      </div>`,
  }),
}

export const ToolShellSheet: Story = {
  name: 'ToolScreenShell · 준비 시트',
  render: () => screenStory(ToolScreenShell, { device: 'pc', tool: 'character' }),
}

export const ToolShellImage: Story = {
  name: 'ToolScreenShell · 제작 이미지 생성',
  render: () => screenStory(ToolScreenShell, { device: 'pc', tool: 'image' }),
}

export const ToolShellPost: Story = {
  name: 'ToolScreenShell · 다듬기 (오디오 탭)',
  render: () => screenStory(ToolScreenShell, { device: 'pc', tool: 'video-polish' }),
}

// 작업 화면 3열 고정 (Cha 2026-12-17 지적 — 도구 화면은 레퍼런스+프롬프트 구성인데 UI가 다 다름):
// 왼쪽 레퍼런스 슬롯 / 가운데 프롬프트·견적·승인 / 오른쪽 결과. 전 변형 같은 위치·크기·간격.
// 피그마 ToolScreenShell(15:680) 기준 좌표(1200x720): 왼쪽 x16 w272, 가운데 x304 w520, 오른쪽 x840 w344,
// 전부 y80 h624 간격 16. 제목 (324,90), 돌아가기 (712,90,92x32), 모드 탭 줄 라벨 y400·탭 y424,
// 견적 패널 (324,540), 생성 버튼 (340,616,448x40), 결과 액션 프로젝트로 보내기 (860,364,304x40)·커뮤니티에 올리기 (860,416).
// 결과 액션 규칙(Cha 2026-12-17): 다음으로 연결·툴로 보내기 버튼 없음. 프로젝트로 보내기(강조)와 커뮤니티에 올리기만, 결과 없으면 액션 없음.
// 공통 구성(레퍼런스 슬롯·프롬프트·견적·생성·결과) 아래에 도구별 추가 기능(카메라 시점·샷 크기·앵글, 연출 선택 등)만 붙인다. 이미지 다듬기·영상 생성·영상 다듬기 동일 구조.
// 프로젝트 선행 선택 없음 — 개인 라이브러리 자동 저장 · 프로젝트 미연결로 표시한다.
export const ToolShellThreeColumn: Story = {
  name: 'ToolScreenShell · 작업 화면 3열 고정 틀',
  render: () => ({
    components: { XCreditBadge },
    template: `
      <div style="width:1200px;max-width:100%">
        ${shellHeader}
        <div style="display:grid;grid-template-columns:272px 520px 344px;gap:16px">
          <section style="border:1px solid var(--x-border);border-radius:12px;padding:16px;min-height:624px;box-sizing:border-box">
            <h3 style="margin:0 0 16px;font-size:16px;color:var(--x-text)">레퍼런스 시트</h3>
            <div style="display:flex;flex-direction:column;gap:16px">
              <div style="height:96px;border:1px dashed var(--x-border-strong);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--x-text-3)">레퍼런스 슬롯 1</div>
              <div style="height:96px;border:1px dashed var(--x-border-strong);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--x-text-3)">레퍼런스 슬롯 2</div>
              <div style="height:96px;border:1px dashed var(--x-border-strong);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--x-text-3)">레퍼런스 슬롯 3</div>
            </div>
          </section>
          <section style="border:1px solid var(--x-border);border-radius:12px;padding:16px 20px;min-height:624px;box-sizing:border-box;display:flex;flex-direction:column">
            <div style="display:flex;align-items:center;gap:8px">
              <h2 style="margin:0;flex:1;font-size:22px;font-weight:700;color:var(--x-text)">도구 제목</h2>
              <button type="button" style="width:92px;height:32px;border:1px solid var(--x-border-strong);border-radius:8px;background:var(--x-elevated);color:var(--x-text-soft);font-size:12px">← 돌아가기</button>
            </div>
            <div style="margin-top:16px;height:110px;border:1px solid var(--x-border-strong);border-radius:8px;padding:16px;box-sizing:border-box;font-size:13px;color:var(--x-text-3)">프롬프트 입력 (@image 멘션)</div>
            <h3 style="margin:24px 0 8px;font-size:12px;color:var(--x-text-soft)">추가 기능 · 모드</h3>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <span style="padding:6px 12px;border:1.5px solid var(--x-brand);border-radius:8px;background:var(--x-elevated);color:var(--x-text);font-size:12px">모드 탭</span>
              <span style="padding:6px 12px;border:1px solid var(--x-border-strong);border-radius:8px;color:var(--x-text-soft);font-size:12px">모드 탭</span>
            </div>
            <div style="margin-top:auto;border:1px solid var(--x-border);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:8px">
              <p style="margin:0;font-size:13px;color:var(--x-text)">견적 · 개인 지갑에서 59 cr 차감 · 차감 후 52,528 cr</p>
              <p style="margin:0;font-size:12px;color:var(--x-text-3)">저장 위치 · 개인 라이브러리 자동 저장 · 프로젝트 미연결</p>
              <button type="button" style="height:40px;border:0;border-radius:8px;background:var(--x-brand);color:var(--x-on-brand);font-size:13px;font-weight:700">생성하기</button>
            </div>
          </section>
          <section style="border:1px solid var(--x-border);border-radius:12px;padding:16px 20px;min-height:624px;box-sizing:border-box">
            <h3 style="margin:0 0 16px;font-size:16px;color:var(--x-text)">결과</h3>
            <div style="height:171px;border:1px dashed var(--x-border-strong);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--x-text-3)">결과 미리보기 16:9</div>
            <p style="margin:16px 0 0;font-size:12px;color:var(--x-text-3)">개인 라이브러리 자동 저장 · 프로젝트 미연결</p>
            <div style="display:flex;flex-direction:column;gap:12px;margin-top:16px">
              <button type="button" style="height:40px;border:0;border-radius:8px;background:var(--x-brand);color:var(--x-on-brand);font-size:12px;font-weight:700">프로젝트로 보내기</button>
              <button type="button" style="height:40px;border:1px solid var(--x-border-strong);border-radius:8px;background:var(--x-elevated);color:var(--x-text-soft);font-size:12px">커뮤니티에 올리기</button>
            </div>
          </section>
        </div>
        <p style="margin:16px 0 0;font-size:12px;color:var(--x-text-3)">전 변형(이미지 생성·이미지 다듬기·영상·다듬기·시트·보드) 동일: 왼쪽 레퍼런스 x16 w272 / 가운데 프롬프트·견적·승인 x304 w520 / 오른쪽 결과 x840 w344, y80 h624 간격 16. 제목·돌아가기·추가 기능(모드·연출) 줄·생성 버튼 위치 고정. 결과 액션은 프로젝트로 보내기(강조)·커뮤니티에 올리기만, 툴로 보내기 없음, 결과 없으면 액션 없음. 툴로 보내기 예외는 Vibe 패널 다듬기로 보내기만 유지(Cha 2026-12-17). Flex·Blocking 보드의 비디오 제너레이터/영상 툴로 보내기는 없음.</p>
      </div>`,
  }),
}

export const ToolShellBackground: Story = {
  name: 'ToolScreenShell · 준비 공간 시트',
  render: () => screenStory(ToolScreenShell, { device: 'pc', tool: 'background' }),
}

export const ToolShellTurn: Story = {
  name: 'ToolScreenShell · 준비 Turn',
  render: () => screenStory(ToolScreenShell, { device: 'pc', tool: 'turn' }),
}

export const ToolShellImageEdit: Story = {
  name: 'ToolScreenShell · 이미지 다듬기',
  render: () => screenStory(ToolScreenShell, { device: 'pc', tool: 'image-edit' }),
}

export const ListShellStudio: Story = {
  name: 'ListScreenShell · 스튜디오',
  render: () => screenStory(ListScreenShell, { device: 'pc', screen: 'studio' }),
}

export const ListShellCommunity: Story = {
  name: 'ListScreenShell · 커뮤니티',
  render: () => screenStory(ListScreenShell, { device: 'pc', screen: 'community' }),
}

export const MenuShellCommon: Story = {
  name: 'MenuScreenShell · 공통 메뉴',
  render: () => screenStory(MenuScreenShell, { device: 'pc', screen: 'common-menu' }),
}

// 프로젝트 선행 선택 없음 (Cha 2026-12-17): 바로 생성 화면으로 들어가고 프로젝트 연결은 선택,
// 기본 저장은 개인 라이브러리 자동 저장 · 프로젝트 미연결로 표기한다.
export const VideoGenStates: Story = {
  name: 'VideoGenScreen · 상태',
  argTypes: {
    state: {
      control: 'select',
      options: ['no-duration', 'ready', 'org-hold', 'waiting', 'generating', 'credit-short', 'delete-confirm', 'completed', 'deleted'],
    },
  },
  args: { state: 'no-duration' },
  render: (args: { state: string }) => screenStory(VideoGenScreen, { device: 'pc', state: args.state }),
}

export const ProjectStates: Story = {
  name: 'ProjectStateScreen · 빈 상태',
  argTypes: {
    state: { control: 'select', options: ['empty', 'asset-empty', 'load-failed'] },
  },
  args: { state: 'empty' },
  render: (args: { state: string }) => screenStory(ProjectStateScreen, { device: 'pc', state: args.state }),
}

export const PricingStates: Story = {
  name: 'PricingScreen · 요금 상태',
  argTypes: {
    state: { control: 'select', options: ['pricing', 'checkout', 'pay-failed'] },
  },
  args: { state: 'pricing' },
  render: (args: { state: string }) => screenStory(PricingScreen, { device: 'pc', state: args.state }),
}
