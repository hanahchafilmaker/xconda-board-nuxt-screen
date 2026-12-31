import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import ServiceAccountMenu from '../../app/components/shell/ServiceAccountMenu.vue'
import { ACCOUNT_MENU } from '../../app/data/nav'

// 서비스 공통 상단 (2026-12-31 통일 표준).
// 헤더 56px 한 종류, 헤더 아래 줄(모드 탭·보조 액션) 52px, 프로필 메뉴 행 40px.
// 스타일 정본: app/assets/css/service-shell.css "상단 통일 표준" 블록.
const meta: Meta = { title: '컴포넌트/서비스 상단' }
export default meta
type Story = StoryObj

const rows: ['personal' | 'org', string, string][] = [
  ['personal', 'J · 개인 계정', '✦ 52,587'],
  ['org', '큐 · 조직 · 큐브베리', '✦ 60,000'],
]
const t = (ko: string) => ko

function headerBar(mobile = false, loggedOut = false) {
  return `
    <header class="service-common-header${mobile ? ' service-common-header--mo' : ''}" style="${mobile ? 'width:390px;max-width:100%' : ''}">
      <a href="#" class="service-common-logo" aria-label="Xconda 홈"><img src="/xconda-logo-primary.svg" alt="Xconda"></a>
      ${mobile ? '' : `<nav class="service-topnav" aria-label="주 메뉴">
        <button type="button" class="service-topnav-item">스튜디오 ▾</button>
        <a href="#" class="service-topnav-item">라이브러리</a>
        <a href="#" class="service-topnav-item">커뮤니티</a>
        <a href="#" class="service-topnav-item">가이드</a>
        <a href="#" class="service-topnav-item">허브</a>
        <a href="#" class="service-topnav-item">MCP</a>
        <a href="#" class="service-topnav-item">워크스페이스</a>
        <a href="#" class="service-topnav-item">요금제</a>
        <a href="#" class="service-topnav-item">Q&amp;A</a>
      </nav>`}
      <div class="flex-1" />
      <button type="button" class="service-common-ko">🌐 KO ▾</button>
      ${loggedOut
        ? `<a href="#" class="service-topnav-item service-common-login">로그인</a>
           <a href="#" class="service-topnav-item service-common-join">가입하고 시작하기</a>`
        : `<a href="#" class="service-account-credit">개인 ✦ 52,587</a>
           <span class="service-account-wrap"><button type="button" class="service-account-thumb" aria-label="계정 전환 메뉴 열기">J</button></span>`}
      ${mobile ? '<button type="button" class="service-mo-menu-btn" aria-label="메뉴 열기">☰</button>' : ''}
    </header>`
}

export const Pc: Story = {
  name: '상단 전체 (PC)',
  render: () => ({ template: `<div>${headerBar()}<nav class="service-studio-modes"><button type="button" class="service-studio-mode is-on">캐릭터 시트</button><button type="button" class="service-studio-mode">배경 시트</button><button type="button" class="service-studio-mode">360° 공간 턴</button></nav></div>` }),
}

export const PcLoggedOut: Story = {
  name: '상단 전체 (PC · 로그인 전)',
  render: () => ({ template: `<div>${headerBar(false, true)}</div>` }),
}

export const Mobile: Story = {
  name: '상단 전체 (모바일 390px)',
  render: () => ({ template: `<div style="width:390px;max-width:100%">${headerBar(true)}</div>` }),
}

export const ProfileMenu: Story = {
  name: '프로필 메뉴 열린 상태',
  render: () => ({
    components: { ServiceAccountMenu },
    setup: () => ({ account: ref<'personal' | 'org'>('personal'), rows, groups: ACCOUNT_MENU.personal, t }),
    template: `
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-width:640px">
        ${headerBar()}
        <ServiceAccountMenu :account="account" :rows="rows" :groups="groups" prefix="#screen-" :t="t"
          @switch="account = $event" />
      </div>`,
  }),
}

export const ProfileMenuMobile: Story = {
  name: '프로필 메뉴 (모바일 390px)',
  render: () => ({
    components: { ServiceAccountMenu },
    setup: () => ({ account: ref<'personal' | 'org'>('org'), rows, groups: ACCOUNT_MENU.org, t }),
    template: `
      <div style="width:390px;max-width:100%;display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        ${headerBar(true)}
        <ServiceAccountMenu :account="account" :rows="rows" :groups="groups" prefix="#mo-" :t="t"
          @switch="account = $event" />
      </div>`,
  }),
}

import XSettingRow from '../../app/components/common/XSettingRow.vue'
import { CalendarClock, History, KeyRound, Settings2 } from '@lucide/vue'

export const SettingRows: Story = {
  name: '설정 행 (세부 설정)',
  render: () => ({
    components: { XSettingRow, Settings2, History, CalendarClock, KeyRound },
    template: `
      <div style="max-width:760px;display:flex;flex-direction:column;gap:8px">
        <XSettingRow title="조직 설정" desc="조직 이름과 기본 정보를 확인해요" status="큐브베리 스튜디오">
          <template #icon><Settings2 :size="16" /></template>
          <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600">조직 이름
            <input value="큐브베리 스튜디오" aria-label="조직 이름" style="flex:1;min-width:180px;height:40px;padding:0 12px;border-radius:8px;border:1px solid var(--x-border);background:var(--x-elevated);color:var(--x-text)">
            <button type="button" style="height:40px;padding:0 16px;border:0;border-radius:8px;background:var(--x-brand);color:var(--x-on-brand);font-weight:700">저장</button>
          </label>
          <p style="margin:8px 0 0;font-size:12px;color:var(--x-text-3)">예시 데이터예요.</p>
        </XSettingRow>
        <XSettingRow title="감사 로그" desc="멤버 초대·크레딧 배분 같은 조직 변경 기록이에요" status="최근 오늘" open>
          <template #icon><History :size="16" /></template>
          <table style="width:100%;border-collapse:collapse;text-align:left;font-size:13px">
            <thead><tr style="border-bottom:1px solid var(--x-border);font-size:12px;color:var(--x-text-3)"><th style="padding:8px 12px 8px 0">시각</th><th style="padding:8px 12px 8px 0">행위</th><th style="padding:8px 0">대상</th></tr></thead>
            <tbody style="color:var(--x-text-2)">
              <tr style="border-bottom:1px solid var(--x-chip)"><td style="padding:10px 12px 10px 0;white-space:nowrap">오늘 10:24</td><td style="padding:10px 12px 10px 0">멤버 초대</td><td style="padding:10px 0">새 멤버 1명</td></tr>
              <tr><td style="padding:10px 12px 10px 0;white-space:nowrap">어제 16:02</td><td style="padding:10px 12px 10px 0">크레딧 배분</td><td style="padding:10px 0">프로젝트 지갑</td></tr>
            </tbody>
          </table>
          <p style="margin:8px 0 0;font-size:12px;color:var(--x-text-3)">예시 기록이에요.</p>
        </XSettingRow>
        <XSettingRow title="회차 조직 · 종료일 자동 정리" desc="종료일이 되면 접근 종료·크레딧 회수·아카이브를 자동으로 해요" status="종료일 2027-01-31">
          <template #icon><CalendarClock :size="16" /></template>
          <p style="margin:0;font-size:13px">펼친 상태 내용이 여기에 들어갑니다.</p>
        </XSettingRow>
        <XSettingRow title="조직 로그인 유지" desc="활동 중에는 로그인이 자동 연장되고 만료 전에 알려드려요" status="자동 연장 켜짐">
          <template #icon><KeyRound :size="16" /></template>
          <p style="margin:0;font-size:13px">펼친 상태 내용이 여기에 들어갑니다.</p>
        </XSettingRow>
      </div>`,
  }),
}

export const SettingRowsMobile: Story = {
  name: '설정 행 (모바일 390px)',
  render: () => ({
    components: { XSettingRow, Settings2, History },
    template: `
      <div style="width:390px;max-width:100%;display:flex;flex-direction:column;gap:8px">
        <XSettingRow title="조직 설정" desc="조직 이름과 기본 정보를 확인해요" status="큐브베리 스튜디오">
          <template #icon><Settings2 :size="16" /></template>
          <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600">조직 이름
            <input value="큐브베리 스튜디오" aria-label="조직 이름" style="flex:1;min-width:180px;height:40px;padding:0 12px;border-radius:8px;border:1px solid var(--x-border);background:var(--x-elevated);color:var(--x-text)">
            <button type="button" style="height:40px;padding:0 16px;border:0;border-radius:8px;background:var(--x-brand);color:var(--x-on-brand);font-weight:700">저장</button>
          </label>
          <p style="margin:8px 0 0;font-size:12px;color:var(--x-text-3)">예시 데이터예요.</p>
        </XSettingRow>
        <XSettingRow title="감사 로그" desc="멤버 초대·크레딧 배분 같은 조직 변경 기록이에요" status="최근 오늘">
          <template #icon><History :size="16" /></template>
          <p style="margin:0;font-size:13px">멤버 초대 · 오늘</p>
        </XSettingRow>
      </div>`,
  }),
}

export const PageHead: Story = {
  name: '제목 블록 (큰 제목 화면)',
  render: () => ({
    template: `
      <div class="x-page" style="padding-top:0">
        <div class="x-page-head">
          <p class="x-eyebrow">요금제</p>
          <h1 class="x-h1">모든 기능을 하나의 구독으로</h1>
          <p class="x-subtitle">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
        </div>
        <div style="border:1px solid var(--x-border);border-radius:16px;padding:20px;font-size:13px;color:var(--x-text-2)">본문 카드 — 제목과 왼쪽 선이 같습니다. 틀 1120 · 좌우 40 · 제목 32/800 · 설명 15/400 · 아래 여백 32.</div>
      </div>`,
  }),
}

export const PageHeadMobile: Story = {
  name: '제목 블록 (모바일 390px)',
  render: () => ({
    template: `
      <div style="width:390px;max-width:100%">
        <div class="x-page" style="padding-top:0">
          <div class="x-page-head">
            <p class="x-eyebrow">커뮤니티</p>
            <h1 class="x-h1">커뮤니티</h1>
            <p class="x-subtitle">밈 프롬프트나 에셋을 눌러 보고, 영상 만들기를 누르면 이동해요.</p>
          </div>
          <div style="border:1px solid var(--x-border);border-radius:16px;padding:16px;font-size:13px;color:var(--x-text-2)">본문 카드 — 왼쪽 16, 제목 26/800.</div>
        </div>
      </div>`,
  }),
}
