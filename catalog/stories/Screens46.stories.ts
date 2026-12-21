// 프리뷰 46화면(PC) 전부 — app/data/viewer-screens.ts 기준 목록과 1:1.
// 각 스토리는 실제 화면 컴포넌트(app/components/viewer-1208/pc-XX.vue)를 그대로 렌더링한다.
// 45·46은 pc 래퍼가 Nuxt 자동 임포트(WorkspaceScreen·ApplicationScreen)만 감싼 것이라
// 카탈로그에서는 그 실제 컴포넌트를 직접 렌더링한다. 재현·목업 대체 없음.
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Pc01 from '../../app/components/viewer-1208/pc-01.vue'
import Pc02 from '../../app/components/viewer-1208/pc-02.vue'
import Pc03 from '../../app/components/viewer-1208/pc-03.vue'
import Pc04 from '../../app/components/viewer-1208/pc-04.vue'
import Pc05 from '../../app/components/viewer-1208/pc-05.vue'
import Pc06 from '../../app/components/viewer-1208/pc-06.vue'
import Pc07 from '../../app/components/viewer-1208/pc-07.vue'
import Pc08 from '../../app/components/viewer-1208/pc-08.vue'
import Pc09 from '../../app/components/viewer-1208/pc-09.vue'
import Pc10 from '../../app/components/viewer-1208/pc-10.vue'
import Pc11 from '../../app/components/viewer-1208/pc-11.vue'
import Pc12 from '../../app/components/viewer-1208/pc-12.vue'
import Pc13 from '../../app/components/viewer-1208/pc-13.vue'
import Pc14 from '../../app/components/viewer-1208/pc-14.vue'
import Pc15 from '../../app/components/viewer-1208/pc-15.vue'
import Pc16 from '../../app/components/viewer-1208/pc-16.vue'
import Pc17 from '../../app/components/viewer-1208/pc-17.vue'
import Pc18 from '../../app/components/viewer-1208/pc-18.vue'
import Pc19 from '../../app/components/viewer-1208/pc-19.vue'
import Pc20 from '../../app/components/viewer-1208/pc-20.vue'
import Pc21 from '../../app/components/viewer-1208/pc-21.vue'
import Pc22 from '../../app/components/viewer-1208/pc-22.vue'
import Pc23 from '../../app/components/viewer-1208/pc-23.vue'
import Pc24 from '../../app/components/viewer-1208/pc-24.vue'
import Pc25 from '../../app/components/viewer-1208/pc-25.vue'
import Pc26 from '../../app/components/viewer-1208/pc-26.vue'
import Pc27 from '../../app/components/viewer-1208/pc-27.vue'
import Pc28 from '../../app/components/viewer-1208/pc-28.vue'
import Pc29 from '../../app/components/viewer-1208/pc-29.vue'
import Pc30 from '../../app/components/viewer-1208/pc-30.vue'
import Pc31 from '../../app/components/viewer-1208/pc-31.vue'
import Pc32 from '../../app/components/viewer-1208/pc-32.vue'
import Pc33 from '../../app/components/viewer-1208/pc-33.vue'
import Pc34 from '../../app/components/viewer-1208/pc-34.vue'
import Pc35 from '../../app/components/viewer-1208/pc-35.vue'
import Pc36 from '../../app/components/viewer-1208/pc-36.vue'
import Pc37 from '../../app/components/viewer-1208/pc-37.vue'
import Pc38 from '../../app/components/viewer-1208/pc-38.vue'
import Pc39 from '../../app/components/viewer-1208/pc-39.vue'
import Pc40 from '../../app/components/viewer-1208/pc-40.vue'
import Pc41 from '../../app/components/viewer-1208/pc-41.vue'
import Pc42 from '../../app/components/viewer-1208/pc-42.vue'
import Pc43 from '../../app/components/viewer-1208/pc-43.vue'
import Pc44 from '../../app/components/viewer-1208/pc-44.vue'
import WorkspaceScreen from '../../app/components/WorkspaceScreen.vue'
import ApplicationScreen from '../../app/components/ApplicationScreen.vue'
import XCreditBadge from '../../app/components/common/XCreditBadge.vue'
import { FIGMA_FILE, MCP_FIGMA_FILE } from './figma-data'

const meta: Meta = {
  title: '화면/전체 46화면 (PC)',
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj

function screenRender(n: number, title: string, component: unknown, props: Record<string, string> = {}) {
  const nn = String(n).padStart(2, '0')
  const figma = n === 43 || n === 44 ? MCP_FIGMA_FILE : FIGMA_FILE
  const compName = n === 45 ? 'pc-45.vue → WorkspaceScreen' : n === 46 ? 'pc-46.vue → ApplicationScreen' : 'pc-' + nn + '.vue'
  const head = '화면 ' + nn + ' · ' + title + ' · 실제 컴포넌트 ' + compName + ' · '
  // 41 Flex·42 Blocking은 본체에서 셸 헤더가 화면 밖에 있어 컴포넌트 안에 헤더가 없다.
  // 카탈로그에서는 셸 헤더를 하나 얹어 전 화면 헤더 하나로 통일한다(보드 도구 막대는 헤더 아래).
  const needsHeader = n === 41 || n === 42
  return () => ({
      components: { Screen: component, XCreditBadge },
      setup: () => ({ props, head, figma, needsHeader }),
      template:
        '<div style="padding:12px">' +
        '<p style="font-size:12px;color:var(--x-text-3);margin:0 0 8px">{{ head }}' +
        '<a :href="figma" target="_blank" rel="noopener" style="color:var(--x-link)">피그마</a></p>' +
        '<div style="width:1440px;max-width:100%;overflow:auto;border:1px solid var(--x-border);border-radius:12px;background:var(--x-bg)">' +
        '<header style="display:flex;align-items:center;gap:8px;height:56px;padding:0 20px;border-bottom:1px solid var(--x-border);background:var(--x-panel)" v-if="needsHeader"><strong>Xconda</strong>' +
        '<nav style="display:flex;gap:16px;font-size:13px;margin-left:24px;white-space:nowrap">' +
        '<span>스튜디오 ▾</span><span>가이드</span><span>허브</span><span>MCP</span>' +
        '<span>워크스페이스</span><span>체험하기</span><span>Q&amp;A</span></nav>' +
        '<span style="margin-left:auto"><XCreditBadge /></span></header>' +
        '<Screen v-bind="props" /></div></div>',
    })
}

export const Screen01: Story = { name: '01 랜딩(로그인 전)', render: screenRender(1, '랜딩(로그인 전)', Pc01) }
export const Screen02: Story = { name: '02 가입 창', render: screenRender(2, '가입 창', Pc02) }
export const Screen03: Story = { name: '03 로그인 후 홈', render: screenRender(3, '로그인 후 홈', Pc03) }
export const Screen04: Story = { name: '04 공통 메뉴(스튜디오 열림)', render: screenRender(4, '공통 메뉴(스튜디오 열림)', Pc04) }
export const Screen05: Story = { name: '05 프로필 메뉴', render: screenRender(5, '프로필 메뉴', Pc05) }
export const Screen06: Story = { name: '06 스튜디오', render: screenRender(6, '스튜디오', Pc06) }
export const Screen07: Story = { name: '07 캐릭터 시트', render: screenRender(7, '캐릭터 시트', Pc07) }
export const Screen08: Story = { name: '08 배경 시트', render: screenRender(8, '배경 시트', Pc08) }
export const Screen09: Story = { name: '09 Turn', render: screenRender(9, 'Turn', Pc09) }
export const Screen10: Story = { name: '10 이미지 생성', render: screenRender(10, '이미지 생성', Pc10) }
export const Screen11: Story = { name: '11 이미지 결과 편집 탭', render: screenRender(11, '이미지 결과 편집 탭', Pc11) }
export const Screen12: Story = { name: '12 이미지 도구', render: screenRender(12, '이미지 도구', Pc12) }
// 영상 생성 모드 (운영레포 기준, 2026-12-17 Cha 지시): 라벨 영문 고정
// Ref-to-video / Video edit / Video extend / First/last frame.
// T2V·I2V는 모드가 아니라 Ref-to-video 안에서 에셋 참조 유무로 자동 판정한다.
// 모델별 메뉴: Seedance 2.5=4종 전부, Kling 4.0=Ref-to-video·Video edit,
// Grok=Ref-to-video·Video edit·Video extend,
// Berry·Berry Turbo·MiniMax-H3·Seedance 2.0 계열=Ref-to-video·First/last frame, 그 외=Ref-to-video 단일.
// Video edit·Video extend는 원본 영상 필수 (Seedance edit는 정확히 1개). Video edit는 생성 모드이며 타임라인 편집(다듬기)과 다르다.
export const Screen13: Story = {
  name: '13 영상 생성(길이 선택 전)',
  parameters: { docs: { description: { story: '영상 생성 모드(운영레포 기준, 라벨 영문 고정): Ref-to-video · Video edit · Video extend · First/last frame. T2V·I2V는 모드가 아니라 Ref-to-video 안에서 에셋 참조 유무로 자동 판정한다. 모델별 메뉴 — Seedance 2.5: 4종 전부 / Kling 4.0: Ref-to-video·Video edit / Grok: Ref-to-video·Video edit·Video extend / Berry·Berry Turbo·MiniMax-H3·Seedance 2.0 계열: Ref-to-video·First/last frame / 그 외: Ref-to-video 단일. Video edit·Video extend는 원본 영상 필수(Seedance edit는 정확히 1개).' } } },
  render: screenRender(13, '영상 생성(길이 선택 전)', Pc13),
}
export const Screen14: Story = { name: '14 영상 생성(5초 선택 후)', render: screenRender(14, '영상 생성(5초 선택 후)', Pc14) }
export const Screen15: Story = { name: '15 영상 생성 조직 결제 보류', render: screenRender(15, '영상 생성 조직 결제 보류', Pc15) }
export const Screen16: Story = { name: '16 영상 다듬기', render: screenRender(16, '영상 다듬기', Pc16) }
export const Screen17: Story = { name: '17 오디오', render: screenRender(17, '오디오', Pc17) }
export const Screen18: Story = { name: '18 프로젝트(생성 기록)', render: screenRender(18, '프로젝트(생성 기록)', Pc18) }
export const Screen19: Story = { name: '19 프로젝트(에셋)', render: screenRender(19, '프로젝트(에셋)', Pc19) }
export const Screen20: Story = { name: '20 요금제', render: screenRender(20, '요금제', Pc20) }
export const Screen21: Story = { name: '21 결제 확인 창', render: screenRender(21, '결제 확인 창', Pc21) }
export const Screen22: Story = { name: '22 커뮤니티', render: screenRender(22, '커뮤니티', Pc22) }
export const Screen23: Story = { name: '23 허브(외부 링크)', render: screenRender(23, '허브(외부 링크)', Pc23) }
export const Screen24: Story = { name: '24 튜토리얼 홈', render: screenRender(24, '튜토리얼 홈', Pc24) }
export const Screen25: Story = { name: '25 튜토리얼 영상 길이', render: screenRender(25, '튜토리얼 영상 길이', Pc25) }
export const Screen26: Story = { name: '26 튜토리얼 생성 전 점검', render: screenRender(26, '튜토리얼 생성 전 점검', Pc26) }
export const Screen27: Story = { name: '27 튜토리얼 생성 버튼', render: screenRender(27, '튜토리얼 생성 버튼', Pc27) }
export const Screen28: Story = { name: '28 튜토리얼 이미지 편집', render: screenRender(28, '튜토리얼 이미지 편집', Pc28) }
export const Screen29: Story = { name: '29 튜토리얼 프로젝트 폴더', render: screenRender(29, '튜토리얼 프로젝트 폴더', Pc29) }
export const Screen30: Story = { name: '30 튜토리얼 스튜디오 시작', render: screenRender(30, '튜토리얼 스튜디오 시작', Pc30) }
export const Screen31: Story = { name: '31 프로젝트 첫 기록 없음', render: screenRender(31, '프로젝트 첫 기록 없음', Pc31) }
export const Screen32: Story = { name: '32 프로젝트 에셋 검색 없음', render: screenRender(32, '프로젝트 에셋 검색 없음', Pc32) }
export const Screen33: Story = { name: '33 프로젝트 불러오기 실패', render: screenRender(33, '프로젝트 불러오기 실패', Pc33) }
export const Screen34: Story = { name: '34 영상 생성 대기', render: screenRender(34, '영상 생성 대기', Pc34) }
export const Screen35: Story = { name: '35 영상 생성 중', render: screenRender(35, '영상 생성 중', Pc35) }
export const Screen36: Story = { name: '36 크레딧 부족', render: screenRender(36, '크레딧 부족', Pc36) }
export const Screen37: Story = { name: '37 결제 승인 실패', render: screenRender(37, '결제 승인 실패', Pc37) }
export const Screen38: Story = { name: '38 삭제 확인', render: screenRender(38, '삭제 확인', Pc38) }
export const Screen39: Story = { name: '39 생성 완료', render: screenRender(39, '생성 완료', Pc39) }
export const Screen40: Story = { name: '40 삭제 완료', render: screenRender(40, '삭제 완료', Pc40) }
export const Screen41: Story = { name: '41 Flex Board', render: screenRender(41, 'Flex Board', Pc41) }
export const Screen42: Story = { name: '42 Blocking Board', render: screenRender(42, 'Blocking Board', Pc42) }
export const Screen43: Story = { name: '43 MCP 소개', render: screenRender(43, 'MCP 소개', Pc43) }
export const Screen44: Story = { name: '44 MCP 연결 관리', render: screenRender(44, 'MCP 연결 관리', Pc44) }
export const Screen45: Story = { name: '45 워크스페이스', render: screenRender(45, '워크스페이스', WorkspaceScreen, { device: 'pc', 'screen-id': 'screen-45', title: '45 PC · 워크스페이스' }) }
export const Screen46: Story = { name: '46 Enterprise 이용 신청', render: screenRender(46, 'Enterprise 이용 신청', ApplicationScreen, { device: 'pc' }) }
