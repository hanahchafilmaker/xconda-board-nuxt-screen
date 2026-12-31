<script setup lang="ts">
// 백오피스 개편 UI 시안 (/backoffice) — 2026-12-31 기획안 + 운영 관리자 기능 전수 반영 목업.
// 운영레포 Cubeberry-Xconda/xconda-fullstack main의 관리자 메뉴 14개와
// /workspace/ops 조직 운영 5개를 전부 화면으로 넣었다. 실제 데이터와 연결되지 않으며
// 이름·수치는 전부 예시다. 공지 관리·이상행위 탐지는 운영에서 아직 빈 화면이라
// 구현이 필요하다는 표시를 화면에 남긴다.
import { computed, ref } from 'vue'

useHead({ title: 'Xconda 백오피스 개편 시안' })

type Role = 'admin' | 'viewer' | 'org'
type Page = 'users' | 'payments' | 'prices' | 'usage' | 'blocking' | 'ga' | 'api'
  | 'orgs' | 'applications' | 'orgPlans' | 'issuance' | 'policyBlocks'
  | 'popup' | 'notices' | 'homePromo' | 'toolManage' | 'testAccess' | 'mcp' | 'alert' | 'fraud'

const role = ref<Role>('admin')
const page = ref<Page>('users')
const roles: { id: Role, label: string }[] = [
  { id: 'admin', label: '시스템 관리자' },
  { id: 'viewer', label: '조회 전용' },
  { id: 'org', label: '조직 관리자' },
]
const menu: { group: string, icon: string, items: { id: Page, label: string }[] }[] = [
  { group: '사용자 관리', icon: 'i-lucide-users', items: [{ id: 'users', label: '사용자 관리' }] },
  { group: '결제', icon: 'i-lucide-credit-card', items: [
    { id: 'payments', label: '결제 이력 · 수단 구분' },
    { id: 'prices', label: '크레딧/가격 정책' },
  ] },
  { group: '사용 · 유입', icon: 'i-lucide-chart-column', items: [
    { id: 'usage', label: '툴 사용 내역' },
    { id: 'blocking', label: '블로킹보드 지표' },
    { id: 'ga', label: 'GA 유입' },
    { id: 'api', label: 'API 이력' },
  ] },
  { group: '조직', icon: 'i-lucide-building-2', items: [
    { id: 'orgs', label: '조직' },
    { id: 'applications', label: '도입 상담 신청' },
    { id: 'orgPlans', label: '조직 플랜' },
    { id: 'issuance', label: '크레딧 발행' },
    { id: 'policyBlocks', label: '정책 차단' },
  ] },
  { group: '노출 · 공지', icon: 'i-lucide-megaphone', items: [
    { id: 'popup', label: '팝업 관리' },
    { id: 'notices', label: '공지 관리' },
    { id: 'homePromo', label: '홈 할인 배지' },
  ] },
  { group: '시스템 설정', icon: 'i-lucide-settings', items: [
    { id: 'toolManage', label: '툴 관리' },
    { id: 'testAccess', label: '테스트 서버 접근' },
    { id: 'mcp', label: 'MCP 접근' },
    { id: 'alert', label: '생성 오류 알림' },
    { id: 'fraud', label: '이상행위 탐지' },
  ] },
]
const canAct = computed(() => role.value === 'admin')
const canExport = computed(() => role.value !== 'viewer')
const visibleMenu = computed(() =>
  role.value === 'org'
    ? menu.map(g => ({ ...g, items: g.items.filter(i => i.id === 'orgs' || i.id === 'payments') })).filter(g => g.items.length)
    : menu,
)
function setRole(r: Role) {
  role.value = r
  page.value = r === 'org' ? 'orgs' : 'users'
  syncOpenGroup()
}
// 왼쪽 메뉴는 묶음 6개만 보이고, 묶음 안 화면은 상단 탭으로 바꾼다.
const lastTab = ref<Record<string, Page>>({})
const activeGroup = computed(() =>
  visibleMenu.value.find(g => g.items.some(i => i.id === page.value)) ?? visibleMenu.value[0],
)
function selectGroup(g: { group: string, items: { id: Page, label: string }[] }) {
  const remembered = lastTab.value[g.group]
  page.value = remembered && g.items.some(i => i.id === remembered) ? remembered : g.items[0].id
}
function selectTab(id: Page) {
  page.value = id
  syncOpenGroup()
  const g = menu.find(m => m.items.some(i => i.id === id))
  if (g) lastTab.value[g.group] = id
}

// Nuxt UI 공식 대시보드 템플릿 패턴: 접히는 사이드바 + 묶음 내비게이션 + ⌘K 검색.
const sidebarCollapsed = ref(false)
const searchOpen = ref(false)
const pageLabel = computed(() =>
  menu.flatMap(g => g.items).find(i => i.id === page.value)?.label ?? '백오피스')
const openGroup = ref<string | undefined>(undefined)
function syncOpenGroup() {
  const g = visibleMenu.value.find(m => m.items.some(i => i.id === page.value))
  openGroup.value = g && g.items.length > 1 ? g.group : undefined
}
syncOpenGroup()
const navItems = computed(() => visibleMenu.value.map(g => g.items.length === 1
  ? {
      label: g.group, icon: g.icon, active: page.value === g.items[0].id,
      onSelect: (e: Event) => { e.preventDefault(); selectTab(g.items[0].id) },
    }
  : {
      label: g.group, icon: g.icon, type: 'trigger' as const, value: g.group,
      children: g.items.map(i => ({
        label: i.label, active: page.value === i.id,
        onSelect: (e: Event) => { e.preventDefault(); selectTab(i.id) },
      })),
    }))
const searchGroups = computed(() => [{
  id: 'menu', label: '메뉴 이동',
  items: visibleMenu.value.flatMap(g => g.items.map(i => ({
    label: i.label, suffix: g.group, icon: g.icon,
    onSelect: () => { selectTab(i.id); searchOpen.value = false },
  }))),
}])

// ---- 예시 데이터 ----
const users = ref([
  { name: '김예시', email: 'kim.example@gmail.com', org: '드라마협회', joined: '2026-12-02', credit: '12,400', paid: true, state: '승인', grade: '일반' },
  { name: '이예시', email: 'lee.example@naver.com', org: '—', joined: '2026-12-05', credit: '500', paid: false, state: '승인', grade: '일반' },
  { name: '박예시', email: 'park.example@company.co.kr', org: '예시 제작사', joined: '2026-11-18', credit: '98,200', paid: true, state: '승인', grade: '관리자' },
  { name: '최예시', email: 'choi.example@gmail.com', org: '—', joined: '2026-12-11', credit: '0', paid: false, state: '차단', grade: '일반' },
  { name: '정예시', email: 'jung.example@school.ac.kr', org: '예시 대학교', joined: '2026-10-27', credit: '45,000', paid: true, state: '승인', grade: '일반' },
  { name: '한예시', email: 'han.example@gmail.com', org: '드라마협회', joined: '2026-12-19', credit: '3,150', paid: true, state: '미승인', grade: '일반' },
  { name: '오예시', email: 'oh.example@kakao.com', org: '—', joined: '2026-12-21', credit: '500', paid: false, state: '승인', grade: '일반' },
  { name: '서예시', email: 'seo.example@company.co.kr', org: '예시 제작사', joined: '2026-09-30', credit: '210,000', paid: true, state: '승인', grade: '일반' },
])
const userQuery = ref('')
const userFilter = ref('all')
const filteredUsers = computed(() => {
  const q = userQuery.value.trim().toLowerCase()
  return users.value.filter((u) => {
    const hit = !q || `${u.name}${u.email}${u.org}`.toLowerCase().includes(q)
    const ok = userFilter.value === 'all'
      || (userFilter.value === 'paid' && u.paid)
      || (userFilter.value === 'org' && u.org !== '—')
      || (userFilter.value === 'blocked' && u.state === '차단')
      || (userFilter.value === 'pending' && u.state === '미승인')
    return hit && ok
  })
})
const verifyRows = [
  ['12-24', '38', '31', '31'], ['12-25', '29', '24', '24'], ['12-26', '44', '39', '39'],
  ['12-27', '51', '45', '45'], ['12-28', '47', '41', '41'], ['12-29', '58', '52', '52'], ['12-30', '45', '40', '40'],
]

type PayType = 'tax' | 'card' | 'credit'
const payments: { at: string, who: string, type: PayType, label: string, amt: string, cr: string, state: string }[] = [
  { at: '2026-12-30 14:02', who: '예시 제작사', type: 'tax', label: '세금계산서 B2B', amt: '₩4,400,000', cr: '1,100,000cr', state: '정상' },
  { at: '2026-12-30 11:47', who: 'kim.example@gmail.com', type: 'card', label: '카드 직접 결제', amt: '₩49,000', cr: '12,250cr', state: '정상' },
  { at: '2026-12-29 18:20', who: '드라마협회 → 김예시', type: 'credit', label: '워크스페이스 크레딧', amt: '—', cr: '20,000cr 배분', state: '정상' },
  { at: '2026-12-29 09:15', who: 'park.example@company.co.kr', type: 'card', label: '카드 직접 결제', amt: '₩199,000', cr: '49,750cr', state: '정상' },
  { at: '2026-12-28 16:40', who: '예시 대학교', type: 'tax', label: '세금계산서 B2B', amt: '₩2,200,000', cr: '550,000cr', state: '정상' },
  { at: '2026-12-28 10:03', who: 'han.example@gmail.com', type: 'card', label: '카드 직접 결제', amt: '₩19,000', cr: '4,750cr', state: '환불' },
  { at: '2026-12-27 21:31', who: '예시 제작사 → 서예시', type: 'credit', label: '워크스페이스 크레딧', amt: '—', cr: '50,000cr 배분', state: '정상' },
]
const payFilter = ref<'all' | PayType>('all')
const filteredPayments = computed(() => payments.filter(p => payFilter.value === 'all' || p.type === payFilter.value))

const priceRows = [
  ['영상 생성 (Seedance 2.6)', '720p 초당 100cr · 1080p 247cr · 4K 401cr'],
  ['영상 생성 (PixVerse V7)', '480p 초당 14cr · 720p 28cr · 1080p 56cr · 2K 105cr'],
  ['이미지 생성', '장당 25cr (예시)'],
  ['이미지 업스케일', '장당 10cr (예시)'],
  ['플렉스보드 글콘티', '처음 100cr · 재생성 50cr · 미사용 0cr'],
  ['블로킹보드', '장면 처음 100cr · 재생성 50cr (툴 관리에서 켜고 끔)'],
  ['웰컴 크레딧', '신규 회원 500cr'],
]
const planRows = [
  ['무료', '₩0', '월 500cr (예시)'], ['개인 플랜', '월 ₩19,000 (예시)', '월 4,750cr'],
  ['조직 플랜', '좌석당 월 ₩49,000 (예시)', '좌석당 월 12,250cr'], ['엔터프라이즈', '계약', '계약 크레딧 발행'],
]

const usageBars: [string, number, string][] = [
  ['영상 생성', 8420, '8,420'], ['이미지 생성', 6210, '6,210'], ['플렉스보드', 1980, '1,980'],
  ['블로킹보드', 1240, '1,240'], ['업스케일', 860, '860'], ['오디오', 430, '430'],
]
const usageUsers = [
  ['kim.example@gmail.com', '1,240건', '186,000cr'], ['park.example@company.co.kr', '980건', '142,500cr'],
  ['seo.example@company.co.kr', '764건', '98,200cr'], ['jung.example@school.ac.kr', '512건', '61,400cr'],
]
const funnelRows = [
  ['카드 클릭', '3,240', '2,910', '카테고리의 블로킹보드 카드 (로그인 사용자만)'],
  ['프로젝트 생성', '1,480', '1,205', '새 프로젝트를 만든 수'],
  ['생성 시도', '2,960', '1,102', '생성 (글콘티·사진)'],
  ['생성 성공', '2,410', '986', '생성이 끝난 수'],
  ['출력 도달', '640', '402', '저장·출력·영상 생성 중 처음 1건'],
  ['영상 생성', '388', '301', '보드에서 넘어온 탭에서 영상 생성 접수'],
]
const blockingModels = [
  ['글콘티 (예시 모델)', '1,820', '1,640', '42', '138', '90.1%'],
  ['사진 공간 읽기 (예시 모델)', '1,140', '770', '96', '274', '67.5%'],
]
const gaDays = ref<7 | 28>(7)
const gaBars = computed<[string, number, string][]>(() => gaDays.value === 7
  ? [['검색', 7480, '7,480'], ['직접 방문', 4010, '4,010'], ['유튜브', 3260, '3,260'], ['인스타그램', 1980, '1,980'], ['기타', 1510, '1,510']]
  : [['검색', 28900, '28,900'], ['직접 방문', 15200, '15,200'], ['유튜브', 11800, '11,800'], ['인스타그램', 6900, '6,900'], ['기타', 5400, '5,400']])
const gaCards = computed(() => gaDays.value === 7
  ? { visit: '18,240', signup: '312', pay: '48' }
  : { visit: '68,200', signup: '1,148', pay: '176' })
function barWidth(data: [string, number, string][], v: number) {
  return `${Math.round(v / Math.max(...data.map(d => d[1])) * 100)}%`
}

const apiTab = ref('supplier')
const apiTabs = [
  { id: 'supplier', label: '공급사 상태' }, { id: 'gen', label: '생성 결과' },
  { id: 'pay', label: '결제 미지급' }, { id: 'err', label: '화면 오류' },
]
const supplierRows = [
  ['공급사 A (예시)', '정상', '생성 성공', '2분 전'], ['공급사 B (예시)', '정상', '목록 확인', '4분 전'],
  ['공급사 C (예시)', '이상', '응답 없음 1회', '5분 전'], ['공급사 D (예시)', '정상', '조회만', '3분 전'],
]
const apiGenRows = [
  ['12-31 14:52', '영상 생성', '성공', '38초'], ['12-31 14:51', '이미지 생성', '성공', '9초'],
  ['12-31 14:47', '영상 생성', '실패 · 환불', '—'], ['12-31 14:44', '업스케일', '성공', '21초'],
]
const apiPayRows = [
  ['12-30 22:10', '예시 사용자', '₩49,000', '재시도 중'], ['12-29 09:02', '예시 사용자', '₩19,000', '지급 완료'],
]
const apiErrRows = [
  ['12-31 14:20', '생성 화면 오류 (예시)', '3회'], ['12-31 11:05', '업로드 실패 (예시)', '7회'],
]

const orgs = [
  { name: '드라마협회', owner: 'owner.example@assoc.or.kr', members: '84명', plan: '엔터프라이즈', credit: '1,240,000cr', state: '정상' },
  { name: '예시 제작사', owner: 'boss.example@company.co.kr', members: '12명', plan: '조직 플랜', credit: '860,000cr', state: '정상' },
  { name: '예시 대학교', owner: 'prof.example@school.ac.kr', members: '46명', plan: '엔터프라이즈', credit: '320,000cr', state: '정상' },
  { name: '예시 스튜디오', owner: 'lead.example@studio.kr', members: '5명', plan: '없음', credit: '12,000cr', state: '정상' },
]
const orgQuery = ref('')
const filteredOrgs = computed(() => orgs.filter(o => !orgQuery.value.trim() || o.name.toLowerCase().includes(orgQuery.value.trim().toLowerCase())))
const applicationRows = ref([
  { at: '2026-12-30', org: '예시 방송사', who: '담당자 (예시)', contact: 'contact.example@tv.co.kr', state: '신규' },
  { at: '2026-12-29', org: '예시 학원', who: '원장 (예시)', contact: 'hello.example@academy.kr', state: '상담 중' },
  { at: '2026-12-27', org: '예시 제작사 B', who: '대표 (예시)', contact: 'ceo.example@studio.kr', state: '연결됨' },
  { at: '2026-12-20', org: '예시 개인', who: '신청자 (예시)', contact: 'me.example@gmail.com', state: '종료' },
])
const orgPlanRows = [
  ['드라마협회', '엔터프라이즈', '84좌석', '2027-01-15', '정상'],
  ['예시 제작사', '조직 플랜', '12좌석', '2027-01-03', '정상'],
  ['예시 대학교', '엔터프라이즈', '46좌석', '2027-02-01', '정상'],
  ['삭제 대기 조직 (예시)', '조직 플랜', '3좌석', '—', '2027-01-20 영구 삭제 예정'],
]
const issuanceRows = [
  ['12-30 14:02', '예시 제작사', 'REF-예시-001', '1,100,000cr', '운영자 (예시)', '엔터프라이즈 계약', '1,960,000cr', '확정'],
  ['12-28 16:40', '예시 대학교', 'REF-예시-002', '550,000cr', '운영자 (예시)', '선입금 확인', '870,000cr', '확정'],
  ['12-26 10:15', '드라마협회', 'REF-예시-003', '300,000cr', '운영자 (예시)', '교육 지원', '1,240,000cr', '확정'],
]
const policyBlockRows = ref([
  { org: '예시 조직 A', project: '프로젝트 (예시)', reason: '정책 검토 중 (예시)', at: '2026-12-29', credit: '사용 가능 42,000cr' },
  { org: '예시 조직 B', project: '프로젝트 (예시)', reason: '예산 확인 중 (예시)', at: '2026-12-27', credit: '사용 가능 8,500cr' },
])

// 팝업 · 공지 (예시, 화면 안에서 추가·수정 시연)
const popups = ref([
  { title: '플렉스보드 3.0 오픈 (예시)', body: '컷 단위 콘티를 더 빠르게 만들어 보세요.', place: '홈 오른쪽 위 카드', period: '2026-12-29 ~ 2027-01-12', link: '/flex', on: true, days: '7' },
  { title: '연말 할인 안내 (예시)', body: '조직 플랜 할인 기간입니다.', place: '홈 오른쪽 위 카드', period: '2026-12-24 ~ 2026-12-31', link: '/pricing', on: false, days: '3' },
])
const popupForm = ref({ title: '', body: '', place: '홈 오른쪽 위 카드', start: '', end: '', link: '', days: '7', on: true })
const popupPreview = computed(() => popupForm.value.title
  ? { title: popupForm.value.title, body: popupForm.value.body || '내용 미리보기', link: popupForm.value.link }
  : popups.value[0])
function addPopup() {
  if (!popupForm.value.title.trim()) return
  popups.value.unshift({
    title: popupForm.value.title, body: popupForm.value.body, place: popupForm.value.place,
    period: `${popupForm.value.start || '지금'} ~ ${popupForm.value.end || '종료일 없음'}`,
    link: popupForm.value.link || '—', on: popupForm.value.on, days: popupForm.value.days,
  })
  popupForm.value = { title: '', body: '', place: '홈 오른쪽 위 카드', start: '', end: '', link: '', days: '7', on: true }
}
const notices = ref([
  { title: '플렉스보드 3.0 업데이트 안내 (예시)', body: '일괄 생성과 크레딧 표시가 바뀌었습니다.', pin: true, scope: '전체', at: '2026-12-29' },
  { title: '정기 점검 안내 (예시)', body: '점검 시간에는 생성이 잠시 멈출 수 있습니다.', pin: false, scope: '전체', at: '2026-12-26' },
  { title: '조직 플랜 안내 (예시)', body: '조직 소유자·관리자에게만 보이는 공지입니다.', pin: false, scope: '조직 관리자', at: '2026-12-20' },
])
const noticeForm = ref({ title: '', body: '', pin: false, scope: '전체' })
function addNotice() {
  if (!noticeForm.value.title.trim()) return
  notices.value.unshift({ ...noticeForm.value, at: '2026-12-31' })
  noticeForm.value = { title: '', body: '', pin: false, scope: '전체' }
}
const promoForm = ref({ ko: '할인 · 1/12까지 (예시)', en: 'Sale · until Jan 12 (예시)', end: '2027-01-12' })

const toggles = ref<Record<string, boolean>>({
  blockingOpen: true, flexOpen: true, flexLink: false, blockingCharge: true, flexCharge: true,
  alertOn: true, alertMail: true, supplierCheck: true, payCheck: true, errorMail: true,
})
const toolMode = ref<Record<string, string>>({ blocking: '공개', flex: '공개' })
const testEmails = ref('dev.example@cubeberry.kr\nqa.example@cubeberry.kr')
const mcpMode = ref('승인된 계정만')
const mcpEmails = ref('partner.example@company.co.kr')
const alertRecipients = ref('ops.example@cubeberry.kr')
const fraudRows = [
  ['12-31 13:40', '예시 계정 A', '짧은 시간 반복 생성 (예시)', '검토 대기'],
  ['12-30 21:12', '예시 계정 B', '결제 후 즉시 대량 사용 (예시)', '검토 대기'],
  ['12-29 08:03', '예시 계정 C', '여러 계정 같은 결제 수단 (예시)', '정상 확인'],
]

function downloadCsv(name: string, rows: string[][]) {
  const csv = '﻿' + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  a.download = name
  a.click()
  URL.revokeObjectURL(a.href)
}
function exportUsers() {
  downloadCsv('사용자-예시.csv', [
    ['이름', '이메일', '조직', '가입일', '크레딧', '결제', '상태', '등급'],
    ...filteredUsers.value.map(u => [u.name, u.email, u.org, u.joined, u.credit, u.paid ? '결제' : '', u.state, u.grade]),
  ])
}
function exportPayments() {
  downloadCsv('결제이력-예시.csv', [
    ['일시', '사용자/조직', '수단', '금액', '크레딧', '상태'],
    ...filteredPayments.value.map(p => [p.at, p.who, p.label, p.amt, p.cr, p.state]),
  ])
}
</script>

<template>
  <UDashboardGroup class="bo">
    <UDashboardSidebar
      id="backoffice"
      v-model:collapsed="sidebarCollapsed"
      collapsible
      resizable
      :default-size="17"
      :min-size="13"
      :max-size="24"
      :collapsed-size="4"
      class="bo-sidebar"
    >
      <template #header="{ collapsed }">
        <img v-if="!collapsed" class="bo-logo" src="/xconda-logo-primary.svg" alt="Xconda">
        <span v-else class="bo-logo-mini" aria-label="Xconda">X</span>
        <span v-if="!collapsed" class="bo-badge">예시 데이터</span>
      </template>

      <template #default="{ collapsed }">
        <UDashboardSearchButton :collapsed="collapsed" label="메뉴 검색" class="w-full" @click="searchOpen = true" />
        <UNavigationMenu
          :key="role"
          v-model="openGroup"
          type="single"
          collapsible
          :collapsed="collapsed"
          :items="navItems"
          orientation="vertical"
          popover
        />
      </template>

      <template #footer>
        <div class="bo-side-foot">
          <UDashboardSidebarCollapse />
        </div>
      </template>
    </UDashboardSidebar>

    <UDashboardPanel id="backoffice-main" class="bo-panel-root">
      <template #header>
        <UDashboardNavbar :title="pageLabel" :ui="{ title: 'bo-navbar-title' }">
          <template #right>
            <span class="bo-navbar-sub">백오피스 개편 시안 · 운영 기능 전수 · 2026-12-31</span>
            <span class="bo-badge bo-badge-nav">예시 데이터</span>
            <div class="bo-roles" role="tablist" aria-label="권한 전환">
              <button v-for="r in roles" :key="r.id" :class="{ on: role === r.id }" @click="setRole(r.id)">
                {{ r.label }}
              </button>
            </div>
          </template>
        </UDashboardNavbar>
        <UDashboardToolbar v-if="activeGroup && activeGroup.items.length > 1">
          <div class="bo-tabs" role="tablist" :aria-label="`${activeGroup.group} 탭`">
            <button v-for="i in activeGroup.items" :key="i.id" role="tab" :aria-selected="page === i.id" :class="{ on: page === i.id }" @click="selectTab(i.id)">
              {{ i.label }}
            </button>
          </div>
        </UDashboardToolbar>
      </template>

      <template #body>
        <div class="bo-main">
        <!-- 사용자 관리 -->
        <section v-if="page === 'users'">
          <p class="bo-desc">이메일 일부, 이름, 조직으로 찾을 수 있습니다. 지금 운영 화면은 이메일 앞부분만 됩니다. 승인·차단·관리자 승격·크레딧 조정이 운영에 있는 조치입니다.</p>
          <div class="bo-cards">
            <div class="bo-card"><div class="k">전체 가입자 (예시)</div><div class="v">12,480</div><div class="d up">최근 7일 +312</div></div>
            <div class="bo-card"><div class="k">결제 사용자 (예시)</div><div class="v">301</div><div class="d">두 번 이상 결제 56</div></div>
            <div class="bo-card"><div class="k">조직 소속 (예시)</div><div class="v">1,204</div><div class="d">조직 86곳</div></div>
            <div class="bo-card"><div class="k">차단 계정 (예시)</div><div class="v">17</div><div class="d down">최근 7일 +2</div></div>
          </div>
          <div class="bo-panel">
            <h2>본인 인증 지표 · 최근 14일 중 7일 (예시)</h2>
            <div class="bo-table-wrap">
              <table class="narrow">
                <thead><tr><th>날짜</th><th>가입</th><th>본인 인증</th><th>인증 웰컴</th></tr></thead>
                <tbody><tr v-for="r in verifyRows" :key="r[0]"><td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td><td>{{ r[3] }}</td></tr></tbody>
              </table>
            </div>
          </div>
          <div class="bo-panel">
            <div class="bo-toolbar">
              <input v-model="userQuery" type="search" placeholder="이메일 일부, 이름, 조직으로 검색 (예: gmail, 김, 드라마협회)" aria-label="사용자 검색">
              <select v-model="userFilter" aria-label="사용자 구분">
                <option value="all">전체</option><option value="paid">결제 사용자</option>
                <option value="org">조직 소속</option><option value="pending">미승인</option><option value="blocked">차단</option>
              </select>
              <button class="bo-btn" :disabled="!canExport" @click="exportUsers">XLS 내보내기 (예시)</button>
            </div>
            <div class="bo-table-wrap">
              <table>
                <thead><tr><th>이름 / 이메일</th><th>조직</th><th>가입일</th><th>크레딧</th><th>결제</th><th>상태</th><th>등급</th><th>조치</th></tr></thead>
                <tbody>
                  <tr v-for="u in filteredUsers" :key="u.email">
                    <td><b>{{ u.name }}</b><br><span class="muted">{{ u.email }}</span></td>
                    <td>{{ u.org }}</td><td>{{ u.joined }}</td><td>{{ u.credit }}cr</td>
                    <td>{{ u.paid ? '결제' : '—' }}</td>
                    <td><span class="tag" :class="u.state === '차단' ? 'block' : u.state === '미승인' ? 'credit' : 'ok'">{{ u.state }}</span></td>
                    <td>{{ u.grade }}</td>
                    <td class="bo-actions">
                      <button class="mini" :disabled="!canAct" @click="u.state = u.state === '승인' ? '미승인' : '승인'">{{ u.state === '승인' ? '승인취소' : '승인' }}</button>
                      <button class="mini" :disabled="!canAct" @click="u.state = u.state === '차단' ? '승인' : '차단'">{{ u.state === '차단' ? '차단 해제' : '차단' }}</button>
                      <button class="mini" :disabled="!canAct" @click="u.grade = u.grade === '관리자' ? '일반' : '관리자'">{{ u.grade === '관리자' ? '관리자 해제' : '관리자 승격' }}</button>
                      <button class="mini" :disabled="!canAct">크레딧 조정</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div v-if="!filteredUsers.length" class="bo-empty">조건에 맞는 사용자가 없습니다.</div>
            <p class="bo-hint">크레딧 조정은 사유를 입력해야 하고 감사 기록에 남는 방식입니다(운영 기준).</p>
          </div>
        </section>

        <!-- 결제 -->
        <section v-else-if="page === 'payments'">
          <p class="bo-desc">세금계산서 B2B, 카드 직접 결제, 워크스페이스 크레딧 배분을 나눠서 봅니다. 지금 운영 화면은 구독/일회성만 나뉩니다.</p>
          <div class="bo-note">세금계산서 건은 지금 운영 코드에 기록이 없습니다. 이 시안의 세금계산서 행은 예시이며, 실제로는 누가 어떤 값을 입력할지 먼저 정해야 합니다.</div>
          <div class="bo-cards">
            <div class="bo-card"><div class="k">세금계산서 B2B (예시)</div><div class="v">₩18.4M</div><div class="d">이번 달 6건</div></div>
            <div class="bo-card"><div class="k">카드 직접 결제 (예시)</div><div class="v">₩9.7M</div><div class="d">이번 달 412건</div></div>
            <div class="bo-card"><div class="k">워크스페이스 크레딧 배분 (예시)</div><div class="v">284,000cr</div><div class="d">조직 23곳</div></div>
            <div class="bo-card"><div class="k">환불 (예시)</div><div class="v">₩0.4M</div><div class="d down">이번 달 9건</div></div>
          </div>
          <div class="bo-panel">
            <div class="bo-toolbar">
              <div class="bo-chips">
                <button class="chip" :class="{ on: payFilter === 'all' }" @click="payFilter = 'all'">전체</button>
                <button class="chip" :class="{ on: payFilter === 'tax' }" @click="payFilter = 'tax'">세금계산서 B2B</button>
                <button class="chip" :class="{ on: payFilter === 'card' }" @click="payFilter = 'card'">카드 직접 결제</button>
                <button class="chip" :class="{ on: payFilter === 'credit' }" @click="payFilter = 'credit'">워크스페이스 크레딧</button>
              </div>
              <div class="bo-spacer" />
              <button class="bo-btn" :disabled="!canExport" @click="exportPayments">XLS 내보내기 (예시)</button>
            </div>
            <div class="bo-table-wrap">
              <table>
                <thead><tr><th>일시</th><th>사용자 / 조직</th><th>수단</th><th>금액</th><th>크레딧</th><th>상태</th></tr></thead>
                <tbody>
                  <tr v-for="p in filteredPayments" :key="p.at + p.who">
                    <td>{{ p.at }}</td><td>{{ p.who }}</td>
                    <td><span class="tag" :class="p.type">{{ p.label }}</span></td>
                    <td>{{ p.amt }}</td><td>{{ p.cr }}</td><td>{{ p.state }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <!-- 크레딧/가격 정책 -->
        <section v-else-if="page === 'prices'">
          <p class="bo-desc">운영과 같은 읽기 전용 화면입니다. 값을 바꾸려면 지금처럼 콘솔에서 수정해야 합니다.</p>
          <div class="bo-grid2">
            <div class="bo-panel">
              <h2>크레딧 사용 단가</h2>
              <div class="bo-table-wrap"><table class="narrow">
                <thead><tr><th>기능</th><th>단가</th></tr></thead>
                <tbody><tr v-for="r in priceRows" :key="r[0]"><td>{{ r[0] }}</td><td class="wrap">{{ r[1] }}</td></tr></tbody>
              </table></div>
            </div>
            <div class="bo-panel">
              <h2>요금제 가격 (예시)</h2>
              <div class="bo-table-wrap"><table class="narrow">
                <thead><tr><th>플랜</th><th>가격</th><th>크레딧</th></tr></thead>
                <tbody><tr v-for="r in planRows" :key="r[0]"><td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td></tr></tbody>
              </table></div>
            </div>
          </div>
        </section>

        <!-- 툴 사용 -->
        <section v-else-if="page === 'usage'">
          <p class="bo-desc">도구별·사용자별 사용량입니다. 예시 수치이며, 실제 데이터는 약 5분 늦게 반영됩니다.</p>
          <div class="bo-panel">
            <h2>최근 7일 도구별 생성 (예시)</h2>
            <div v-for="b in usageBars" :key="b[0]" class="bo-bar-row">
              <span>{{ b[0] }}</span>
              <span class="bo-bar"><i :style="{ width: barWidth(usageBars, b[1]) }" /></span>
              <span class="bo-bar-num">{{ b[2] }}</span>
            </div>
          </div>
          <div class="bo-panel">
            <h2>사용자별 총 생성 · 사용 크레딧 (예시)</h2>
            <div class="bo-table-wrap"><table class="narrow">
              <thead><tr><th>이메일</th><th>총 생성 건수</th><th>총 사용 크레딧</th></tr></thead>
              <tbody><tr v-for="r in usageUsers" :key="r[0]"><td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td></tr></tbody>
            </table></div>
          </div>
        </section>

        <!-- 블로킹보드 지표 -->
        <section v-else-if="page === 'blocking'">
          <p class="bo-desc">퍼널과 모델별 생성 결과입니다. 예시 수치이며, 날짜는 한국 시간 기준입니다.</p>
          <div class="bo-toolbar">
            <input type="date" value="2026-12-24" aria-label="시작 날짜">
            <input type="date" value="2026-12-31" aria-label="끝 날짜">
            <button class="bo-btn primary">보기</button>
            <button class="bo-btn" :disabled="!canExport">CSV 받기 (예시)</button>
          </div>
          <div class="bo-panel">
            <h2>퍼널 (건수 · 사람 수)</h2>
            <div class="bo-table-wrap"><table>
              <thead><tr><th>단계</th><th>건수</th><th>사람 수</th><th>설명</th></tr></thead>
              <tbody><tr v-for="r in funnelRows" :key="r[0]"><td><b>{{ r[0] }}</b></td><td>{{ r[1] }}</td><td>{{ r[2] }}</td><td class="wrap muted">{{ r[3] }}</td></tr></tbody>
            </table></div>
          </div>
          <div class="bo-panel">
            <h2>생성 (모델별, 예시)</h2>
            <div class="bo-table-wrap"><table>
              <thead><tr><th>모델</th><th>시도</th><th>성공</th><th>시간 초과</th><th>오류</th><th>성공률</th></tr></thead>
              <tbody><tr v-for="r in blockingModels" :key="r[0]"><td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td><td>{{ r[3] }}</td><td>{{ r[4] }}</td><td>{{ r[5] }}</td></tr></tbody>
            </table></div>
          </div>
        </section>

        <!-- GA -->
        <section v-else-if="page === 'ga'">
          <p class="bo-desc">어디서 들어와 가입하고 결제했는지 봅니다. 수집은 이미 되고 있고, 이 화면만 새로 만드는 안입니다.</p>
          <div class="bo-toolbar">
            <div class="bo-chips">
              <button class="chip" :class="{ on: gaDays === 7 }" @click="gaDays = 7">최근 7일</button>
              <button class="chip" :class="{ on: gaDays === 28 }" @click="gaDays = 28">최근 28일</button>
            </div>
          </div>
          <div class="bo-cards">
            <div class="bo-card"><div class="k">방문 (예시)</div><div class="v">{{ gaCards.visit }}</div><div class="d up">전 기간 대비 +12%</div></div>
            <div class="bo-card"><div class="k">가입 (예시)</div><div class="v">{{ gaCards.signup }}</div><div class="d">방문 대비 1.7%</div></div>
            <div class="bo-card"><div class="k">첫 결제 (예시)</div><div class="v">{{ gaCards.pay }}</div><div class="d">가입 대비 15.4%</div></div>
            <div class="bo-card"><div class="k">가장 큰 유입 (예시)</div><div class="v small">검색</div><div class="d">전체의 41%</div></div>
          </div>
          <div class="bo-panel">
            <h2>유입 채널 (예시)</h2>
            <div v-for="b in gaBars" :key="b[0]" class="bo-bar-row">
              <span>{{ b[0] }}</span>
              <span class="bo-bar"><i :style="{ width: barWidth(gaBars, b[1]) }" /></span>
              <span class="bo-bar-num">{{ b[2] }}</span>
            </div>
          </div>
        </section>

        <!-- API 이력 -->
        <section v-else-if="page === 'api'">
          <p class="bo-desc">공급사 연결, 생성 결과, 결제 미지급, 화면 오류를 나눠 봅니다. 예시 기록이며, 공급사 연결은 5분마다 점검하는 운영 방식입니다.</p>
          <div class="bo-toolbar">
            <div class="bo-chips">
              <button v-for="t in apiTabs" :key="t.id" class="chip" :class="{ on: apiTab === t.id }" @click="apiTab = t.id">{{ t.label }}</button>
            </div>
            <div class="bo-spacer" />
            <button class="bo-btn">새로고침</button>
          </div>
          <div class="bo-panel">
            <div v-if="apiTab === 'supplier'" class="bo-table-wrap"><table>
              <thead><tr><th>공급사</th><th>상태</th><th>근거</th><th>점검</th></tr></thead>
              <tbody><tr v-for="r in supplierRows" :key="r[0]"><td>{{ r[0] }}</td>
                <td><span class="tag" :class="r[1] === '정상' ? 'card' : 'block'">{{ r[1] }}</span></td><td>{{ r[2] }}</td><td>{{ r[3] }}</td></tr></tbody>
            </table></div>
            <div v-else-if="apiTab === 'gen'" class="bo-table-wrap"><table>
              <thead><tr><th>일시</th><th>생성</th><th>결과</th><th>걸린 시간</th></tr></thead>
              <tbody><tr v-for="r in apiGenRows" :key="r[0]"><td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td><td>{{ r[3] }}</td></tr></tbody>
            </table></div>
            <div v-else-if="apiTab === 'pay'" class="bo-table-wrap"><table>
              <thead><tr><th>일시</th><th>사용자</th><th>금액</th><th>상태</th></tr></thead>
              <tbody><tr v-for="r in apiPayRows" :key="r[0]"><td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td><td>{{ r[3] }}</td></tr></tbody>
            </table></div>
            <div v-else class="bo-table-wrap"><table>
              <thead><tr><th>일시</th><th>오류</th><th>횟수</th></tr></thead>
              <tbody><tr v-for="r in apiErrRows" :key="r[0]"><td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td></tr></tbody>
            </table></div>
            <p class="bo-hint">생성 결과 기록은 14일 보관하는 운영 기준입니다.</p>
          </div>
        </section>

        <!-- 조직 -->
        <section v-else-if="page === 'orgs'">
          <p class="bo-desc">지금 <b>/workspace/ops</b>에 따로 있는 조직 운영 화면을 여기로 모으는 안입니다. 조직 관리자는 자기 조직만 봅니다.</p>
          <div class="bo-panel">
            <div class="bo-toolbar">
              <input v-model="orgQuery" type="search" placeholder="조직 이름으로 검색" aria-label="조직 검색">
              <button class="bo-btn primary" :disabled="!canAct">조직 만들기</button>
            </div>
            <div class="bo-table-wrap">
              <table>
                <thead><tr><th>조직</th><th>소유자</th><th>멤버</th><th>플랜</th><th>남은 크레딧</th><th>상태</th></tr></thead>
                <tbody>
                  <tr v-for="o in filteredOrgs" :key="o.name">
                    <td><b>{{ o.name }}</b></td><td>{{ o.owner }}</td><td>{{ o.members }}</td>
                    <td>{{ o.plan }}</td><td>{{ o.credit }}</td>
                    <td><span class="tag ok">{{ o.state }}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div v-if="!filteredOrgs.length" class="bo-empty">조건에 맞는 조직이 없습니다.</div>
          </div>
        </section>

        <!-- 도입 상담 신청 -->
        <section v-else-if="page === 'applications'">
          <p class="bo-desc">조직 도입 상담 신청을 확인하고 상태를 바꿉니다. 예시 신청입니다.</p>
          <div class="bo-panel">
            <div class="bo-table-wrap"><table>
              <thead><tr><th>신청일</th><th>조직</th><th>담당자</th><th>연락처</th><th>상태</th><th>조치</th></tr></thead>
              <tbody>
                <tr v-for="a in applicationRows" :key="a.contact">
                  <td>{{ a.at }}</td><td><b>{{ a.org }}</b></td><td>{{ a.who }}</td><td>{{ a.contact }}</td>
                  <td><span class="tag" :class="a.state === '신규' ? 'credit' : a.state === '연결됨' ? 'card' : 'ok'">{{ a.state }}</span></td>
                  <td class="bo-actions">
                    <button class="mini" :disabled="!canAct" @click="a.state = '상담 중'">상담 중</button>
                    <button class="mini" :disabled="!canAct" @click="a.state = '연결됨'">조직 연결</button>
                    <button class="mini" :disabled="!canAct" @click="a.state = '종료'">종료</button>
                  </td>
                </tr>
              </tbody>
            </table></div>
          </div>
        </section>

        <!-- 조직 플랜 -->
        <section v-else-if="page === 'orgPlans'">
          <p class="bo-desc">조직별 플랜, 좌석, 다음 결제일과 삭제 대기 조직을 봅니다. 예시 수치입니다.</p>
          <div class="bo-panel">
            <div class="bo-table-wrap"><table>
              <thead><tr><th>조직</th><th>플랜</th><th>좌석</th><th>다음 결제일</th><th>상태</th><th>조치</th></tr></thead>
              <tbody>
                <tr v-for="r in orgPlanRows" :key="r[0]">
                  <td><b>{{ r[0] }}</b></td><td>{{ r[1] }}</td><td>{{ r[2] }}</td><td>{{ r[3] }}</td><td>{{ r[4] }}</td>
                  <td class="bo-actions"><button class="mini" :disabled="!canAct">플랜 변경</button><button class="mini" :disabled="!canAct">복구</button></td>
                </tr>
              </tbody>
            </table></div>
            <p class="bo-hint">소유자가 복귀할 수 없는 조직은 크레딧과 프로젝트를 보존한 채 정지 상태로 남기는 운영 방식입니다.</p>
          </div>
        </section>

        <!-- 크레딧 발행 -->
        <section v-else-if="page === 'issuance'">
          <p class="bo-desc">조직 지갑에 크레딧을 발행한 원장입니다. 지갑 잔액을 직접 고치지 않고 발행 기록으로만 바꿉니다. 예시 기록입니다.</p>
          <div class="bo-note">엔터프라이즈 계약과 선입금 확인은 운영자가 여기서 처리합니다. 카드 결제·인보이스·세금계산서 발행은 아직 비활성이라는 운영 경계 표시가 필요합니다.</div>
          <div class="bo-panel">
            <div class="bo-toolbar">
              <h2 class="bo-inline-h">발행 원장</h2><div class="bo-spacer" />
              <button class="bo-btn primary" :disabled="!canAct">새 발행</button>
            </div>
            <div class="bo-table-wrap"><table>
              <thead><tr><th>시각</th><th>조직</th><th>참조번호</th><th>금액</th><th>운영자</th><th>사유</th><th>처리 후 잔액</th><th>상태</th></tr></thead>
              <tbody>
                <tr v-for="r in issuanceRows" :key="r[2]">
                  <td>{{ r[0] }}</td><td><b>{{ r[1] }}</b></td><td>{{ r[2] }}</td><td>{{ r[3] }}</td>
                  <td>{{ r[4] }}</td><td>{{ r[5] }}</td><td>{{ r[6] }}</td>
                  <td><span class="tag card">{{ r[7] }}</span></td>
                </tr>
              </tbody>
            </table></div>
          </div>
        </section>

        <!-- 정책 차단 -->
        <section v-else-if="page === 'policyBlocks'">
          <p class="bo-desc">정책 검토로 막힌 고객 프로젝트입니다. 차단 중에는 생성·멤버 변경·예산 배정을 할 수 없고, 해제는 운영만 사유와 감사 기록을 남기고 합니다. 예시 항목입니다.</p>
          <div class="bo-panel">
            <h2>검토 대기열 · 차단된 고객 프로젝트</h2>
            <div class="bo-table-wrap"><table>
              <thead><tr><th>조직</th><th>프로젝트</th><th>사유</th><th>차단일</th><th>예산</th><th>조치</th></tr></thead>
              <tbody>
                <tr v-for="b in policyBlockRows" :key="b.org">
                  <td><b>{{ b.org }}</b></td><td>{{ b.project }}</td><td>{{ b.reason }}</td><td>{{ b.at }}</td><td>{{ b.credit }}</td>
                  <td><button class="mini" :disabled="!canAct" @click="policyBlockRows = policyBlockRows.filter(x => x !== b)">검토 후 해제</button></td>
                </tr>
              </tbody>
            </table></div>
            <div v-if="!policyBlockRows.length" class="bo-empty">차단된 프로젝트가 없습니다. (예시)</div>
          </div>
        </section>

        <!-- 팝업 관리 -->
        <section v-else-if="page === 'popup'">
          <p class="bo-desc">홈에 뜨는 팝업을 만들고 켜고 끕니다. 운영 팝업은 이미지·동영상, 다시 보지 않기 일수, 클릭 링크, 시작·종료 일시를 정합니다. 아래는 예시입니다.</p>
          <div class="bo-grid2">
            <div class="bo-panel">
              <h2>저장된 팝업 (예시)</h2>
              <div v-for="p in popups" :key="p.title" class="bo-item">
                <div class="bo-item-head">
                  <b>{{ p.title }}</b>
                  <span class="tag" :class="p.on ? 'card' : 'ok'">{{ p.on ? '노출 중' : '비활성' }}</span>
                </div>
                <p class="muted bo-item-body">{{ p.body }}</p>
                <p class="bo-hint">{{ p.place }} · {{ p.period }} · 링크 {{ p.link }} · 다시 보지 않기 {{ p.days }}일</p>
                <div class="bo-actions">
                  <button class="mini" :disabled="!canAct" @click="p.on = !p.on">{{ p.on ? '끄기' : '켜기' }}</button>
                  <button class="mini" :disabled="!canAct" @click="popupForm = { title: p.title, body: p.body, place: p.place, start: '', end: '', link: p.link, days: p.days, on: p.on }">수정 불러오기</button>
                </div>
              </div>
            </div>
            <div>
              <div class="bo-panel">
                <h2>새 팝업 만들기 / 수정 (예시)</h2>
                <form class="bo-form" @submit.prevent="addPopup">
                  <label>제목<input v-model="popupForm.title" :disabled="!canAct" placeholder="예: 플렉스보드 3.0 오픈"></label>
                  <label>내용<textarea v-model="popupForm.body" :disabled="!canAct" rows="3" placeholder="팝업에 보일 문구" /></label>
                  <label>팝업 이미지 / 동영상
                    <span class="bo-drop">이미지 또는 동영상을 드래그하거나 클릭하여 선택 (시안 자리)</span>
                  </label>
                  <div class="bo-form-row">
                    <label>노출 위치
                      <select v-model="popupForm.place" :disabled="!canAct">
                        <option>홈 오른쪽 위 카드</option><option>홈 가운데</option><option>도구 화면 상단</option>
                      </select>
                    </label>
                    <label>다시 보지 않기 일수<input v-model="popupForm.days" :disabled="!canAct" type="number" min="0"></label>
                  </div>
                  <div class="bo-form-row">
                    <label>시작 일시<input v-model="popupForm.start" :disabled="!canAct" type="datetime-local"></label>
                    <label>종료 일시<input v-model="popupForm.end" :disabled="!canAct" type="datetime-local"></label>
                  </div>
                  <label>클릭 링크 (선택)<input v-model="popupForm.link" :disabled="!canAct" placeholder="/flex"></label>
                  <label class="bo-check"><input v-model="popupForm.on" :disabled="!canAct" type="checkbox"> 활성화</label>
                  <button class="bo-btn primary" :disabled="!canAct" type="submit">저장 (예시)</button>
                </form>
              </div>
              <div class="bo-panel">
                <h2>미리보기</h2>
                <div class="bo-popup-preview">
                  <button class="bo-popup-x" aria-label="팝업 닫기">×</button>
                  <b>{{ popupPreview.title }}</b>
                  <p>{{ popupPreview.body }}</p>
                  <span class="bo-popup-link">{{ popupPreview.link && popupPreview.link !== '—' ? '자세히 보기 →' : '닫기' }}</span>
                  <span class="bo-popup-days">{{ popupForm.days }}일 동안 다시 보지 않기</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 공지 관리 -->
        <section v-else-if="page === 'notices'">
          <div class="bo-note"><b>운영에서는 아직 빈 화면입니다.</b> 메뉴만 있고 공지를 쓰는 기능이 없어 구현이 필요합니다. 아래는 구현할 때의 UI 시안이며, 공지는 전부 예시입니다.</div>
          <div class="bo-grid2">
            <div class="bo-panel">
              <h2>공지 목록 (예시)</h2>
              <div v-for="n in notices" :key="n.title" class="bo-item">
                <div class="bo-item-head">
                  <b>{{ n.pin ? '📌 ' : '' }}{{ n.title }}</b>
                  <span class="tag ok">{{ n.scope }}</span>
                </div>
                <p class="muted bo-item-body">{{ n.body }}</p>
                <p class="bo-hint">{{ n.at }}{{ n.pin ? ' · 상단 고정' : '' }}</p>
                <div class="bo-actions">
                  <button class="mini" :disabled="!canAct" @click="n.pin = !n.pin">{{ n.pin ? '고정 해제' : '상단 고정' }}</button>
                  <button class="mini" :disabled="!canAct" @click="noticeForm = { title: n.title, body: n.body, pin: n.pin, scope: n.scope }">수정 불러오기</button>
                </div>
              </div>
            </div>
            <div class="bo-panel">
              <h2>공지 작성 / 수정 (예시)</h2>
              <form class="bo-form" @submit.prevent="addNotice">
                <label>제목<input v-model="noticeForm.title" :disabled="!canAct" placeholder="예: 정기 점검 안내"></label>
                <label>내용<textarea v-model="noticeForm.body" :disabled="!canAct" rows="5" placeholder="공지 내용" /></label>
                <label>노출 범위
                  <select v-model="noticeForm.scope" :disabled="!canAct">
                    <option>전체</option><option>조직 관리자</option><option>결제 사용자</option>
                  </select>
                </label>
                <label class="bo-check"><input v-model="noticeForm.pin" :disabled="!canAct" type="checkbox"> 상단 고정</label>
                <button class="bo-btn primary" :disabled="!canAct" type="submit">게시 (예시)</button>
              </form>
            </div>
          </div>
        </section>

        <!-- 홈 할인 배지 -->
        <section v-else-if="page === 'homePromo'">
          <p class="bo-desc">홈 생성 도구 카드에 붙는 배지입니다. 종료일이 지나면 자동으로 숨겨지고, 저장하면 1분 안에 홈에 반영되는 운영 방식입니다. 아래 문구는 예시입니다.</p>
          <div class="bo-grid2">
            <div class="bo-panel">
              <h2>배지 설정 (예시)</h2>
              <form class="bo-form" @submit.prevent>
                <label>문구 (한국어)<input v-model="promoForm.ko" :disabled="!canAct"></label>
                <label>문구 (영어, 비우면 한국어 문구)<input v-model="promoForm.en" :disabled="!canAct"></label>
                <label>종료일 (이날까지 보이고 다음 날 0시에 숨김)<input v-model="promoForm.end" :disabled="!canAct" type="date"></label>
                <div class="bo-actions">
                  <button class="bo-btn primary" :disabled="!canAct" type="submit">저장 (예시)</button>
                  <button class="bo-btn" :disabled="!canAct" type="button" @click="promoForm.end = ''">배지 끄기</button>
                </div>
              </form>
            </div>
            <div class="bo-panel">
              <h2>미리보기</h2>
              <div class="bo-promo-preview">
                <span v-if="promoForm.end" class="bo-promo-badge">{{ promoForm.ko }}</span>
                <span v-else class="muted">종료일이 없어 배지가 보이지 않습니다.</span>
                <b>영상 생성</b>
                <p class="muted">홈 도구 카드 자리 (예시)</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 툴 관리 -->
        <section v-else-if="page === 'toolManage'">
          <p class="bo-desc">블로킹보드·플렉스보드 공개 방식과 과금을 정합니다. 저장하면 1분 안에 모든 화면에 반영되는 운영 방식입니다. 아래 값은 예시입니다.</p>
          <div class="bo-grid2">
            <div class="bo-panel">
              <h2>블로킹보드</h2>
              <div class="bo-set">
                <div><div class="t">카드 모드</div><div class="s">공개 / 대기자 등록 / 숨김</div></div>
                <select v-model="toolMode.blocking" :disabled="!canAct" class="bo-select" aria-label="블로킹보드 카드 모드">
                  <option>공개</option><option>대기자 등록</option><option>숨김</option>
                </select>
              </div>
              <div class="bo-set">
                <div><div class="t">플렉스보드 연계 켜기</div><div class="s">플렉스보드 프로젝트를 블로킹보드로 보내 이어 작업</div></div>
                <button class="bo-toggle" :class="{ on: toggles.flexLink }" :disabled="!canAct" aria-label="플렉스보드 연계" @click="toggles.flexLink = !toggles.flexLink" />
              </div>
              <div class="bo-set">
                <div><div class="t">크레딧 차감 켜기</div><div class="s">장면 처음 100cr · 재생성 50cr. 끄면 모두 무료</div></div>
                <button class="bo-toggle" :class="{ on: toggles.blockingCharge }" :disabled="!canAct" aria-label="블로킹보드 크레딧 차감" @click="toggles.blockingCharge = !toggles.blockingCharge" />
              </div>
              <form class="bo-form bo-form-gap" @submit.prevent>
                <label>대기자 등록 폼 주소<input :disabled="!canAct" placeholder="대기자 등록 모드에 필수"></label>
                <label>피드백 폼 주소<input :disabled="!canAct" placeholder="비우면 서비스 피드백 창"></label>
                <label>출력 가이드 주소<input :disabled="!canAct" placeholder="비우면 보드 안내 안에 4단계 글"></label>
              </form>
            </div>
            <div class="bo-panel">
              <h2>플렉스보드</h2>
              <div class="bo-set">
                <div><div class="t">카드 모드</div><div class="s">공개 / 대기자 등록 / 숨김</div></div>
                <select v-model="toolMode.flex" :disabled="!canAct" class="bo-select" aria-label="플렉스보드 카드 모드">
                  <option>공개</option><option>대기자 등록</option><option>숨김</option>
                </select>
              </div>
              <div class="bo-set">
                <div><div class="t">크레딧 차감 켜기</div><div class="s">장면 처음 100cr · 재생성 50cr · 미사용 0cr</div></div>
                <button class="bo-toggle" :class="{ on: toggles.flexCharge }" :disabled="!canAct" aria-label="플렉스보드 크레딧 차감" @click="toggles.flexCharge = !toggles.flexCharge" />
              </div>
              <p class="bo-hint">관리자 계정은 모드와 관계없이 툴을 열 수 있습니다. 저장은 두 툴 값을 함께 저장합니다.</p>
              <button class="bo-btn primary" :disabled="!canAct">저장 (예시)</button>
            </div>
          </div>
        </section>

        <!-- 테스트 서버 접근 -->
        <section v-else-if="page === 'testAccess'">
          <p class="bo-desc">test 서버에서는 관리자와 아래 목록의 이메일만 로그인·가입·이용할 수 있습니다. 목록에서 지우면 로그인한 상태여도 1분 안에 로그아웃되는 운영 방식입니다. 아래 목록은 예시입니다.</p>
          <div class="bo-panel">
            <form class="bo-form" @submit.prevent>
              <label>허용 이메일 (한 줄에 하나)
                <textarea v-model="testEmails" :disabled="!canAct" rows="5" />
              </label>
              <p class="bo-hint">입력된 이메일 {{ testEmails.split('\n').filter(Boolean).length }}개 · 관리자는 목록에 없어도 항상 들어올 수 있습니다.</p>
              <button class="bo-btn primary" :disabled="!canAct" type="submit">저장 (예시)</button>
            </form>
          </div>
        </section>

        <!-- MCP 접근 -->
        <section v-else-if="page === 'mcp'">
          <p class="bo-desc">외부 AI가 MCP 주소로 연결해 쓸 수 있는 사람을 정합니다. 가입 승인되지 않은 계정은 어느 모드에서도 쓸 수 없습니다. 아래 값은 예시입니다.</p>
          <div class="bo-panel">
            <form class="bo-form" @submit.prevent>
              <label>모드
                <select v-model="mcpMode" :disabled="!canAct">
                  <option>승인된 계정만</option><option>전체 계정</option><option>중지</option>
                </select>
              </label>
              <p class="bo-hint">
                {{ mcpMode === '승인된 계정만' ? '관리자와 아래 목록의 이메일만 연결할 수 있습니다.'
                  : mcpMode === '전체 계정' ? '가입 승인된 계정이면 누구나 연결할 수 있습니다.'
                    : '관리자를 포함해 아무도 쓸 수 없습니다. 이미 연결된 사용자의 호출도 거절됩니다.' }}
              </p>
              <label>허용 이메일 (승인된 계정만 모드에서 사용, 한 줄에 하나)
                <textarea v-model="mcpEmails" :disabled="!canAct" rows="4" />
              </label>
              <div class="bo-actions">
                <button class="bo-btn primary" :disabled="!canAct" type="submit">저장 (예시)</button>
                <button class="bo-btn" :disabled="!canAct" type="button" @click="mcpMode = '중지'">지금 중지</button>
              </div>
            </form>
          </div>
        </section>

        <!-- 생성 오류 알림 -->
        <section v-else-if="page === 'alert'">
          <p class="bo-desc">생성 결과를 검사해 장애로 보이면 받는 사람에게 메일을 보냅니다. 장애 기록은 API 이력에서 봅니다. 아래 설정은 예시입니다.</p>
          <div class="bo-panel">
            <div v-for="s in [
              { k: 'alertOn', t: '알림 켜기', s: '끄면 기록만 하고 장애 판정·발송을 멈춥니다' },
              { k: 'alertMail', t: '메일로 보내기', s: '발송은 준비 중이라는 운영 표시가 있습니다' },
              { k: 'supplierCheck', t: '공급사 연결 점검', s: '5분마다 공급사에 생성 없는 조회를 보냅니다' },
              { k: 'payCheck', t: '결제 미지급 점검', s: '지급에 실패한 결제를 다시 요청하고 오래 안 풀리면 메일' },
              { k: 'errorMail', t: '화면·API 오류 급증 메일', s: '같은 오류가 5분 사이 20번 넘게 나면 메일 (하루 5건까지)' },
            ]" :key="s.k" class="bo-set">
              <div><div class="t">{{ s.t }}</div><div class="s">{{ s.s }}</div></div>
              <button class="bo-toggle" :class="{ on: toggles[s.k] }" :disabled="!canAct" :aria-label="s.t" @click="toggles[s.k] = !toggles[s.k]" />
            </div>
            <form class="bo-form bo-form-gap" @submit.prevent>
              <label>받는 사람 (한 줄에 하나)<textarea v-model="alertRecipients" :disabled="!canAct" rows="3" /></label>
              <div class="bo-form-row">
                <label>판정 기준 · 실패율 (%)<input :disabled="!canAct" type="number" value="30"></label>
                <label>판정 기준 · 최소 건수<input :disabled="!canAct" type="number" value="10"></label>
              </div>
              <div class="bo-actions">
                <button class="bo-btn primary" :disabled="!canAct" type="submit">저장 (예시)</button>
                <button class="bo-btn" :disabled="!canAct" type="button">기본값으로</button>
              </div>
            </form>
          </div>
        </section>

        <!-- 이상행위 탐지 -->
        <section v-else>
          <div class="bo-note"><b>운영에서는 아직 빈 화면입니다.</b> 메뉴만 있고 탐지 기능이 없어 구현이 필요합니다. 아래는 구현할 때의 UI 자리이며, 항목은 전부 예시입니다.</div>
          <div class="bo-cards">
            <div class="bo-card"><div class="k">검토 대기 (예시)</div><div class="v">2</div><div class="d">최근 7일</div></div>
            <div class="bo-card"><div class="k">정상 확인 (예시)</div><div class="v">9</div><div class="d">최근 7일</div></div>
            <div class="bo-card"><div class="k">차단 조치 (예시)</div><div class="v">1</div><div class="d down">최근 7일</div></div>
            <div class="bo-card"><div class="k">탐지 규칙</div><div class="v small">미정</div><div class="d">구현 시 결정 필요</div></div>
          </div>
          <div class="bo-panel">
            <h2>탐지 목록 (예시)</h2>
            <div class="bo-table-wrap"><table>
              <thead><tr><th>일시</th><th>계정</th><th>탐지 내용</th><th>상태</th><th>조치</th></tr></thead>
              <tbody>
                <tr v-for="r in fraudRows" :key="r[0] + r[1]">
                  <td>{{ r[0] }}</td><td>{{ r[1] }}</td><td class="wrap">{{ r[2] }}</td>
                  <td><span class="tag" :class="r[3] === '검토 대기' ? 'credit' : 'ok'">{{ r[3] }}</span></td>
                  <td class="bo-actions">
                    <button class="mini" :disabled="!canAct">정상 확인</button>
                    <button class="mini" :disabled="!canAct">계정 차단</button>
                  </td>
                </tr>
              </tbody>
            </table></div>
          </div>
        </section>

        <footer class="bo-foot">
          이 화면은 UI 시안입니다. 운영 관리자 메뉴 14개와 조직 운영 5개를 전부 넣었지만, 모든 이름·수치는 예시이며 실제 운영 데이터와 연결되지 않았습니다.
          공지 관리와 이상행위 탐지는 운영에서 아직 빈 화면이라 구현이 필요합니다. 권한 전환은 메뉴와 버튼이 어떻게 달라지는지 보여주는 시연입니다.
        </footer>
        </div>
      </template>
    </UDashboardPanel>

    <UDashboardSearch v-model:open="searchOpen" :groups="searchGroups" placeholder="메뉴 검색 (예: 팝업, 결제, GA)" />
  </UDashboardGroup>
</template>
<style scoped>
.bo { background: var(--x-bg); color: var(--x-text); font-size: 14px; }
.bo-sidebar { background: var(--x-panel); }
.bo-logo-mini { font-weight: 900; color: var(--x-brand); font-size: 18px; margin: 0 auto; }
.bo-side-foot { display: flex; flex-direction: column; gap: 8px; width: 100%; }
.bo-side-foot .bo-roles { flex-wrap: wrap; }
.bo-navbar-title { color: var(--x-text-strong); font-weight: 700; white-space: nowrap; }
.bo-navbar-sub { color: var(--x-text-2); font-size: 12px; white-space: nowrap; }
@media (max-width: 760px) {
  .bo-navbar-sub, .bo-badge-nav { display: none; }
  .bo-roles { flex-shrink: 0; }
  .bo-roles button { padding: 4px 6px; font-size: 10px; }
}
.bo-top {
  height: 52px; display: flex; align-items: center; gap: 14px; padding: 0 18px;
  background: var(--x-panel); border-bottom: 1px solid var(--x-border);
  position: sticky; top: 0; z-index: 20;
}
.bo-logo { height: 22px; width: auto; display: block; flex: 0 0 auto; }
.bo-sub { color: var(--x-text-2); font-size: 12px; }
.bo-spacer { flex: 1; }
.bo-badge {
  background: var(--x-warning-bg); color: var(--x-warning-soft);
  border: 1px solid var(--x-warning); border-radius: 999px;
  padding: 3px 10px; font-size: 11px; font-weight: 700; white-space: nowrap;
}
.bo-roles { display: flex; background: var(--x-elevated); border-radius: 999px; padding: 3px; gap: 2px; }
.bo-roles button {
  border: 0; background: transparent; color: var(--x-text-2);
  padding: 6px 12px; border-radius: 999px; cursor: pointer; font-size: 12px; white-space: nowrap;
}
.bo-roles button.on { background: var(--x-brand); color: var(--x-on-brand); font-weight: 700; }
.bo-layout { display: flex; min-height: calc(100vh - 52px); }
.bo-side { width: 216px; flex: 0 0 216px; background: var(--x-panel); border-right: 1px solid var(--x-border); padding: 14px 10px; }
.bo-group { font-size: 11px; font-weight: 800; color: var(--x-text-3); letter-spacing: .06em; padding: 14px 10px 6px; }
.bo-group:first-child { padding-top: 2px; }
.bo-nav button {
  display: flex; width: 100%; border: 0; background: transparent; color: var(--x-text);
  padding: 9px 10px; border-radius: 8px; cursor: pointer; font-size: 13px; text-align: left;
}
.bo-nav button:hover { background: var(--x-hover); }
.bo-nav button.on { background: var(--x-warning-bg); font-weight: 700; box-shadow: inset 3px 0 0 var(--x-brand); }
.bo-main { min-width: 0; }
.bo-tabs {
  display: flex; gap: 6px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 14px;
  border-bottom: 1px solid var(--x-border); scrollbar-width: thin;
}
.bo-tabs button {
  flex: 0 0 auto; border: 1px solid var(--x-border); background: transparent; color: var(--x-text-2);
  padding: 8px 14px; border-radius: 999px; cursor: pointer; font-size: 13px; white-space: nowrap;
}
.bo-tabs button:hover { background: var(--x-hover); }
.bo-tabs button.on { background: var(--x-brand); border-color: var(--x-brand); color: var(--x-on-brand); font-weight: 700; }
.bo-main h1 { font-size: 20px; margin: 0 0 4px; color: var(--x-text-strong); }
.bo-main h2 { font-size: 15px; margin: 0 0 12px; color: var(--x-text-strong); }
.bo-desc { color: var(--x-text-2); font-size: 13px; margin: 0 0 18px; line-height: 1.55; }
.bo-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px; }
.bo-card { background: var(--x-card); border: 1px solid var(--x-border); border-radius: 12px; padding: 16px; min-width: 0; }
.bo-card .k { font-size: 12px; color: var(--x-text-2); margin-bottom: 6px; }
.bo-card .v { font-size: 24px; font-weight: 800; color: var(--x-text-strong); overflow-wrap: anywhere; }
.bo-card .v.small { font-size: 19px; padding-top: 4px; }
.bo-card .d { font-size: 12px; margin-top: 4px; color: var(--x-text-2); }
.up { color: var(--x-success); } .down { color: var(--x-error-soft); }
.bo-panel { background: var(--x-card); border: 1px solid var(--x-border); border-radius: 12px; padding: 16px; margin-bottom: 16px; }
.bo-toolbar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; align-items: center; }
.bo-toolbar input, .bo-toolbar select, .bo-select {
  height: 36px; border: 1px solid var(--x-border-strong); border-radius: 8px;
  padding: 0 10px; font-size: 13px; background: var(--x-elevated); color: var(--x-text);
}
.bo-toolbar input[type='search'] { flex: 1; min-width: 180px; }
.bo-btn {
  height: 36px; border: 1px solid var(--x-border-strong); background: var(--x-elevated);
  color: var(--x-text); border-radius: 8px; padding: 0 14px; cursor: pointer; font-size: 13px; white-space: nowrap;
}
.bo-btn.primary { background: var(--x-brand); border-color: var(--x-brand); color: var(--x-on-brand); font-weight: 700; }
.bo-btn:disabled, .mini:disabled, .bo-toggle:disabled { opacity: .4; cursor: not-allowed; }
.bo-chips { display: flex; gap: 6px; flex-wrap: wrap; }
.chip {
  border: 1px solid var(--x-border-strong); background: transparent; color: var(--x-text);
  border-radius: 999px; padding: 6px 12px; cursor: pointer; font-size: 12px; white-space: nowrap;
}
.chip.on { background: var(--x-brand); color: var(--x-on-brand); border-color: var(--x-brand); font-weight: 700; }
.bo-table-wrap { overflow-x: auto; }
.bo table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 640px; }
.bo th { text-align: left; color: var(--x-text-2); font-size: 12px; padding: 8px 10px; border-bottom: 1px solid var(--x-border); white-space: nowrap; }
.bo td { padding: 10px; border-bottom: 1px solid var(--x-border); vertical-align: middle; white-space: nowrap; }
.bo-btn.primary:disabled { background: var(--x-chip); border-color: var(--x-chip); color: var(--x-text-2); }
.bo tbody tr:last-child td { border-bottom: 0; }
.muted { color: var(--x-text-2); }
.tag { display: inline-block; border-radius: 999px; padding: 2px 9px; font-size: 11px; font-weight: 700; white-space: nowrap; }
.tag.tax { background: var(--x-elevated); color: var(--x-link); }
.tag.card { background: var(--x-elevated); color: var(--x-success); }
.tag.credit { background: var(--x-warning-bg); color: var(--x-warning-soft); }
.tag.block { background: var(--x-error-bg); color: var(--x-error-soft); }
.tag.ok { background: var(--x-chip); color: var(--x-text-soft); }
.mini {
  border: 1px solid var(--x-border-strong); background: transparent; color: var(--x-text);
  border-radius: 6px; padding: 4px 9px; font-size: 12px; cursor: pointer; white-space: nowrap;
}
.bo-actions { white-space: nowrap; }
.bo-actions .mini + .mini { margin-left: 6px; }
.bo-bar-row { display: grid; grid-template-columns: 110px 1fr 76px; gap: 10px; align-items: center; padding: 7px 0; font-size: 13px; }
.bo-bar { height: 14px; background: var(--x-chip); border-radius: 999px; overflow: hidden; }
.bo-bar i { display: block; height: 100%; background: var(--x-brand); border-radius: 999px; }
.bo-bar-num { text-align: right; }
.bo-note {
  background: var(--x-warning-bg); border: 1px solid var(--x-warning); color: var(--x-warning-soft);
  border-radius: 10px; padding: 12px 14px; font-size: 13px; margin-bottom: 16px; line-height: 1.55;
}
.bo-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.bo-set { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--x-border); }
.bo-set:last-child { border-bottom: 0; }
.bo-set .t { font-weight: 700; color: var(--x-text-strong); }
.bo-set .s { color: var(--x-text-2); font-size: 12px; margin-top: 2px; line-height: 1.45; }
.bo-toggle {
  margin-left: auto; width: 46px; height: 26px; border-radius: 999px;
  background: var(--x-chip); border: 0; cursor: pointer; position: relative; flex: 0 0 46px;
}
.bo-toggle::after {
  content: ''; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px;
  border-radius: 50%; background: var(--x-text-soft); transition: .15s;
}
.bo-toggle.on { background: var(--x-brand); }
.bo-toggle.on::after { left: 23px; background: var(--x-on-brand); }
.bo-select, .bo-right { margin-left: auto; }
.bo-empty { padding: 34px; text-align: center; color: var(--x-text-2); }
.bo-foot { color: var(--x-text-3); font-size: 12px; line-height: 1.6; margin-top: 8px; }
@media (max-width: 760px) {
  .bo-top { flex-wrap: wrap; height: auto; padding: 10px 12px; row-gap: 8px; }
  .bo-sub { display: none; }
  .bo-layout { flex-direction: column; }
  .bo-side { width: 100%; flex: none; border-right: 0; border-bottom: 1px solid var(--x-border); padding: 8px; }
  .bo-nav { display: flex; overflow-x: auto; gap: 4px; padding-bottom: 4px; }
  .bo-group { display: none; }
  .bo-nav button { width: auto; white-space: nowrap; padding: 8px 12px; }
  .bo-cards { grid-template-columns: 1fr 1fr; }
  .bo-grid2 { grid-template-columns: 1fr; }
  .bo-bar-row { grid-template-columns: 84px 1fr 64px; }
}

.bo table.narrow { min-width: 0; }
.bo td.wrap { white-space: normal; line-height: 1.5; }
.bo-hint { color: var(--x-text-3); font-size: 12px; line-height: 1.55; margin-top: 10px; }
.bo-inline-h { margin: 0 !important; }
.bo-item { padding: 12px 0; border-bottom: 1px solid var(--x-border); }
.bo-item:last-child { border-bottom: 0; }
.bo-item-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.bo-item-head b { color: var(--x-text-strong); }
.bo-item-body { margin-top: 4px; line-height: 1.55; }
.bo-item .bo-actions { margin-top: 8px; }
.bo-form { display: flex; flex-direction: column; gap: 12px; }
.bo-form-gap { margin-top: 16px; }
.bo-form label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600; color: var(--x-text); }
.bo-form input, .bo-form textarea, .bo-form select {
  min-height: 36px; border: 1px solid var(--x-border-strong); border-radius: 8px;
  padding: 8px 10px; font-size: 13px; background: var(--x-elevated); color: var(--x-text);
  font-weight: 400; width: 100%;
}
.bo-form input:disabled, .bo-form textarea:disabled, .bo-form select:disabled { opacity: .5; }
.bo-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.bo-check { flex-direction: row !important; align-items: center; gap: 8px !important; }
.bo-check input { width: auto; min-height: 0; }
.bo-drop {
  border: 1px dashed var(--x-border-strong); border-radius: 10px; padding: 22px 12px;
  text-align: center; color: var(--x-text-2); font-weight: 400; font-size: 12px; background: var(--x-elevated);
}
.bo-popup-preview {
  position: relative; border: 1px solid var(--x-border); border-radius: 14px; padding: 18px;
  background: var(--x-elevated); display: flex; flex-direction: column; gap: 8px;
}
.bo-popup-preview b { color: var(--x-text-strong); font-size: 16px; padding-right: 28px; }
.bo-popup-preview p { color: var(--x-text-2); line-height: 1.55; }
.bo-popup-x {
  position: absolute; top: 10px; right: 10px; width: 28px; height: 28px; border-radius: 50%;
  border: 1px solid var(--x-border); background: transparent; color: var(--x-text); cursor: pointer;
}
.bo-popup-link { color: var(--x-brand); font-weight: 700; font-size: 13px; }
.bo-popup-days { color: var(--x-text-3); font-size: 12px; }
.bo-promo-preview {
  position: relative; border: 1px solid var(--x-border); border-radius: 14px; padding: 22px 18px;
  background: var(--x-elevated); display: flex; flex-direction: column; gap: 6px;
}
.bo-promo-preview b { color: var(--x-text-strong); font-size: 16px; }
.bo-promo-badge {
  align-self: flex-start; background: var(--x-brand); color: var(--x-on-brand);
  border-radius: 999px; padding: 3px 10px; font-size: 11px; font-weight: 800;
}
@media (max-width: 760px) {
  .bo-form-row { grid-template-columns: 1fr; }
  .bo-roles button { padding: 4px 6px; font-size: 10px; }
}

/* 2026-12-31 수정: 사이드바 스크롤바 숨김(스크롤 동작 유지), 본문 가로 넘침 방지 */
.bo { max-width: 100vw; overflow-x: clip; }
.bo-sidebar, .bo-sidebar * { scrollbar-width: none; -ms-overflow-style: none; }
.bo-sidebar ::-webkit-scrollbar { display: none; width: 0; height: 0; }
.bo-panel-root { min-width: 0; flex: 1 1 auto; }
.bo-main { width: 100%; max-width: 100%; overflow-x: clip; }
.bo-cards { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.bo-panel { min-width: 0; max-width: 100%; }
.bo-table-wrap { max-width: 100%; overflow-x: auto; }
.bo-grid2 { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
@media (max-width: 760px) {
  .bo-cards { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .bo-grid2 { grid-template-columns: minmax(0, 1fr); }
}
</style>
