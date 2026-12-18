<!-- 45 워크스페이스 공용 화면 (pc/ta/mo + mo-13 공용).
     조직·멤버·초대·프로젝트 예산을 목업 데이터로 실제 상호작용 구현.
     정책: 결정 61 Org 인원 한도(Lite1·Plus3·Pro5·Studio10·Max20·Enterprise 무제한,
     대기 중 초대 포함), 초대 조직당 최대 100건/이메일당 24시간 3건(재발송 포함)/링크 72시간,
     결정 66 관리자 구조는 소유자 1명(소유자=관리자). 구성원·대기 초대 이름 변경은 소유자만,
     본인 이름은 직접 변경 불가, 기존 결과물에는 당시 이름 유지.
     결정 67 Flex Board 실행 시 프로젝트 예산에서 차감. -->
<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import {
  ArrowLeft, ArrowRight, Building2, Check, ChevronDown, CircleCheck, Clapperboard,
  Clock, Crown, Ellipsis, Folder, Globe, FolderKanban, House, Image as ImageIcon, Info,
  Link2, Lock, Mail, Pencil, RotateCcw, Search, Send, Sparkles,
  Trash2, TriangleAlert, UserPlus, Users, Wallet, X,
} from '@lucide/vue'

const props = defineProps({
  device: { type: String, default: 'pc' }, // pc | ta | mo
  screenId: { type: String, required: true },
  title: { type: String, required: true },
})

const isPc = computed(() => props.device === 'pc')
const isMo = computed(() => props.device === 'mo')
const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
const id = (name) => `${uid}-${name}`

const hrefs = computed(() => {
  if (props.device === 'mo') {
    return { home: '#mo-03', image: '#mo-05', video: '#mo-06', projects: '#mo-11', pricing: '#mo-12', more: '#mo-14', flex: '#mo-41', apply: '#mo-46', mcp: '#mo-43' }
  }
  const p = props.device === 'ta' ? '#screen-ta-' : '#screen-'
  return { home: `${p}03`, image: `${p}10`, video: `${p}13`, projects: `${p}18`, pricing: `${p}20`, more: `${p}05`, flex: `${p}41`, apply: `${p}46`, mcp: `${p}43` }
})

const fmt = (n) => Number(n || 0).toLocaleString('ko-KR')

// ---------- 조직 · 플랜 (결정 61) ----------
const plans = [
  { value: 'none', label: '플랜 없음', limit: 1, limitText: '소유자 1명만' },
  { value: 'lite', label: 'Lite', limit: 1, limitText: '멤버 1명까지' },
  { value: 'plus', label: 'Plus', limit: 3, limitText: '멤버 3명까지' },
  { value: 'pro', label: 'Pro', limit: 5, limitText: '멤버 5명까지' },
  { value: 'studio', label: 'Studio', limit: 10, limitText: '멤버 10명까지' },
  { value: 'max', label: 'Max', limit: 20, limitText: '멤버 20명까지' },
  { value: 'enterprise', label: 'Enterprise', limit: null, limitText: '인원 무제한' },
]
const planValue = ref('pro')
const plan = computed(() => plans.find((p) => p.value === planValue.value))
const planIndex = computed(() => plans.findIndex((p) => p.value === planValue.value))
const planOptions = plans.map((p) => ({ value: p.value, label: p.label, desc: p.limitText }))
const memberActionOptions = [
  { value: 'rename', label: '이름 변경' },
  { value: 'remove', label: '조직에서 제거' },
]
function onMemberAction(member, action, event) {
  if (action === 'rename') startRename(`m-${member.id}`, member.name, event)
  else if (action === 'remove') confirmRemoveId.value = member.id
}
function inviteActionOptions(invite) {
  return [
    { value: 'rename', label: '이름 변경' },
    { value: 'resend', label: invite.sends >= EMAIL_SEND_CAP ? '재발송 (오늘 한도 도달)' : '재발송' },
    { value: 'cancel', label: '초대 취소' },
  ]
}
function onInviteAction(invite, action, event) {
  if (action === 'rename') startRename(`i-${invite.id}`, invite.name, event)
  else if (action === 'resend' && invite.sends < EMAIL_SEND_CAP) resendInvite(invite)
  else if (action === 'cancel') cancelInvite(invite)
}

function onPlanKeydown(e) {
  const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1
    : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
  if (!dir) return
  e.preventDefault()
  const next = (planIndex.value + dir + plans.length) % plans.length
  planValue.value = plans[next].value
  e.currentTarget.querySelectorAll('[role="radio"]')[next]?.focus()
}

// ---------- 권한 미리보기 (결정 66: 소유자 1명이 관리자) ----------
const group = ref('daily') // daily 일상 | manage 관리 (Cha 2026-12-17 2묶음)
const groupOptions = [
  { value: 'daily', label: '일상' },
  { value: 'manage', label: '관리' },
]
const previewRole = ref('owner')
const isAdmin = computed(() => previewRole.value === 'owner')
const roleOptions = [
  { value: 'owner', label: '소유자' },
  { value: 'member', label: '일반 멤버' },
]

// ---------- 구성원 ----------
const roleLabel = { owner: '소유자', member: '멤버' }
const members = ref([
  { id: 'm1', name: '김서연', email: 'seoyeon@cuberry.kr', role: 'owner', joined: '2026.10.06', me: true },
  { id: 'm2', name: '이준호', email: 'junho@cuberry.kr', role: 'member', joined: '2026.10.06' },
  { id: 'm3', name: '박민지', email: 'minji@cuberry.kr', role: 'member', joined: '2026.11.18' },
  { id: 'm4', name: '최하늘', email: 'haneul@cuberry.kr', role: 'member', joined: '2026.12.02' },
])
const memberQuery = ref('')
const memberFilter = ref('all')
const memberFilterOptions = [
  { value: 'all', label: '전체 역할' },
  { value: 'owner', label: '소유자' },
  { value: 'member', label: '멤버' },
]
const visibleMembers = computed(() => {
  const q = memberQuery.value.trim().toLowerCase()
  return members.value.filter((m) =>
    (memberFilter.value === 'all' || m.role === memberFilter.value)
    && (!q || m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q)))
})
function resetMemberFilter() {
  memberQuery.value = ''
  memberFilter.value = 'all'
}

// ---------- 초대 (조직당 최대 100건 · 이메일당 24시간 3건 · 링크 72시간) ----------
const ORG_INVITE_CAP = 100
const EMAIL_SEND_CAP = 3
const sentInviteCount = ref(94)
// ---------- 회차 조직 종료일 자동 정리 (드라마협회 사용 사례) ----------
const cohortEndDate = ref('2026-12-29')
const cohortAutoClean = ref(true)
const cohortCleaned = ref(false)
function simulateCohortEnd() {
  cohortCleaned.value = true
  showNotice('종료일 자동 정리 미리보기 — 접근 종료, 남은 크레딧 조직 지갑 회수, 아카이브 완료')
}
function resetCohort() { cohortCleaned.value = false }
// ---------- 조직 로그인 세션 유지 ----------
const orgSessionKeep = ref(true)
const orgSessionState = ref('active') // active | expiring | expired | restored
// ---------- 운영자 콘솔 (단순화 목업) ----------
const opsOrg = ref('')
const opsConfirm = ref('')
function opsAction(kind) {
  if (opsConfirm.value !== kind) { opsConfirm.value = kind; return }
  opsConfirm.value = ''
  showNotice(kind === 'refund' ? '환불 기록을 남겼어요 — 결제 취소가 먼저 확인됐어요' : kind === 'enterprise' ? '엔터프라이즈로 전환했어요' : '크레딧을 회수했어요')
}
function simulateSession(state) {
  orgSessionState.value = state
  if (state === 'expiring') showNotice('조직 로그인이 곧 만료돼요 — 활동 중이라 자동 연장돼요')
  else if (state === 'expired') showNotice('조직 로그인이 만료됐어요 — 작업 내용은 그대로예요')
  else if (state === 'restored') showNotice('다시 로그인했어요 — 원래 화면으로 돌아왔어요')
}
const invites = ref([
  { id: 'i1', name: '정우성', email: 'woosung@example.com', sends: 2, expiresInHours: 71 },
])
let inviteSeq = 2

const usedSeats = computed(() => members.value.length + invites.value.length)
const seatLimit = computed(() => plan.value.limit)
const overBy = computed(() => (seatLimit.value === null ? 0 : Math.max(0, usedSeats.value - seatLimit.value)))
const seatsLeft = computed(() => (seatLimit.value === null ? null : seatLimit.value - usedSeats.value))
const gaugePct = computed(() => {
  if (seatLimit.value === null) return 100
  return Math.min(100, Math.round((usedSeats.value / seatLimit.value) * 100))
})
const gaugeValueText = computed(() => (seatLimit.value === null
  ? '인원 제한 없음'
  : `멤버와 대기 중 초대 ${usedSeats.value}명, 한도 ${seatLimit.value}명`))

// ---------- 알림 (aria-live) ----------
const notice = ref('')
const noticeKind = ref('success') // success | error
const lastCancelledInvite = ref(null)
function showNotice(text, kind = 'success', keepUndo = false) {
  notice.value = text
  noticeKind.value = kind
  if (!keepUndo) lastCancelledInvite.value = null
}

// ---------- 이름 변경 (결정 66: 소유자만, 본인 이름은 직접 변경 불가) ----------
const editingKey = ref('')
const draftName = ref('')
const renameError = ref('')
let renameInputEl = null
let renameReturnFocus = null

async function startRename(key, currentName, event) {
  editingKey.value = key
  draftName.value = currentName
  renameError.value = ''
  renameReturnFocus = event?.currentTarget ?? null
  await nextTick()
  renameInputEl?.focus()
  renameInputEl?.select()
}
function cancelRename() {
  editingKey.value = ''
  renameError.value = ''
  renameReturnFocus?.focus()
}
function saveRename(item) {
  const name = draftName.value.trim()
  if (!name) {
    renameError.value = '이름을 입력하세요.'
    renameInputEl?.focus()
    return
  }
  if (name.length > 30) {
    renameError.value = '이름은 30자까지 쓸 수 있어요.'
    renameInputEl?.focus()
    return
  }
  item.name = name
  editingKey.value = ''
  renameError.value = ''
  showNotice(`이름을 바꿨어요: ${name}`)
  renameReturnFocus?.focus()
}

// ---------- 구성원 제거 ----------
const confirmRemoveId = ref('')
function removeMember(member) {
  members.value = members.value.filter((m) => m.id !== member.id)
  confirmRemoveId.value = ''
  showNotice(`${member.name}님을 조직에서 제거했어요`)
}

// ---------- 초대 보내기 / 재발송 / 취소 ----------
const inviteName = ref('')
const inviteEmail = ref('')
const inviteErrors = ref({ name: '', email: '', form: '' })
const inviteNameRef = ref(null)
const inviteEmailRef = ref(null)

function sendInvite() {
  const name = inviteName.value.trim()
  const email = inviteEmail.value.trim().toLowerCase()
  const errors = { name: '', email: '', form: '' }
  if (!name) errors.name = '초대할 분의 이름을 입력하세요.'
  if (!email) errors.email = '이메일 주소를 입력하세요.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = '이메일 주소 형식이 올바르지 않아요.'
  if (errors.name || errors.email) {
    inviteErrors.value = errors
    ;(errors.name ? inviteNameRef : inviteEmailRef).value?.focus()
    return
  }
  if (members.value.some((m) => m.email.toLowerCase() === email)) {
    errors.form = `이미 조직 멤버예요: ${email}`
  } else if (invites.value.some((i) => i.email.toLowerCase() === email)) {
    errors.form = `이미 초대장이 가 있어요: ${email}`
  } else if (seatLimit.value !== null && usedSeats.value >= seatLimit.value) {
    errors.form = `인원 한도(${seatLimit.value}명)에 도달해 초대할 수 없어요. 플랜을 올리거나 대기 중인 초대를 취소하세요.`
  } else if (sentInviteCount.value >= ORG_INVITE_CAP) {
    errors.form = '조직 초대 상한(조직당 최대 100건)에 도달했어요. 대기 중인 초대를 취소한 뒤 다시 시도하세요.'
  }
  inviteErrors.value = errors
  if (errors.form) return
  invites.value.unshift({ id: `i${inviteSeq++}`, name, email, sends: 1, expiresInHours: 72 })
  sentInviteCount.value += 1
  inviteName.value = ''
  inviteEmail.value = ''
  showNotice(`초대를 보냈어요: ${email}`)
}

function resendInvite(invite) {
  if (invite.sends >= EMAIL_SEND_CAP) {
    showNotice('이 이메일로는 오늘 더 보낼 수 없어요. 이메일당 24시간에 3회까지 보낼 수 있어요.', 'error')
    return
  }
  if (sentInviteCount.value >= ORG_INVITE_CAP) {
    showNotice('조직 초대 상한(조직당 최대 100건)에 도달했어요. 대기 중인 초대를 취소한 뒤 다시 시도하세요.', 'error')
    return
  }
  invite.sends += 1
  invite.expiresInHours = 72
  sentInviteCount.value += 1
  showNotice(`초대를 다시 보냈어요: ${invite.email}`)
}

function cancelInvite(invite) {
  invites.value = invites.value.filter((i) => i.id !== invite.id)
  lastCancelledInvite.value = invite
  showNotice(`초대를 취소했어요: ${invite.email}`, 'success', true)
}
function undoCancelInvite() {
  if (!lastCancelledInvite.value) return
  invites.value.unshift(lastCancelledInvite.value)
  lastCancelledInvite.value = null
  showNotice('초대 취소를 되돌렸어요')
}

// ---------- 프로젝트 예산 (결정 67: Flex Board는 프로젝트 예산에서 차감) ----------
const orgBalance = ref(60000)
const projects = ref([
  { id: 'p1', name: '브랜드 필름', alloc: 20000, savedAlloc: 20000, spent: 8400 },
  { id: 'p2', name: '숏드라마 EP01', alloc: 25000, savedAlloc: 25000, spent: 15200 },
  { id: 'p3', name: '제품 광고', alloc: 5000, savedAlloc: 5000, spent: 1200 },
])
const totalAlloc = computed(() => projects.value.reduce((sum, p) => sum + p.alloc, 0))
// 관리 대시보드 집계
const monthSpent = computed(() => projects.value.reduce((sum, p) => sum + p.spent, 0))
const spentPct = computed(() => (totalAlloc.value ? Math.min(100, Math.round((monthSpent.value / totalAlloc.value) * 100)) : 0))
const OPS_QUEUE = [
  { label: '신청 승인 대기', count: 3, unit: '건', org: '한국드라마제작사협회' },
  { label: '조직 검색', count: 12, unit: '개', org: '마인드풀' },
  { label: '크레딧 발행', count: 2, unit: '건', org: '큐브베리' },
  { label: '엔터프라이즈 설정', count: 3, unit: '개 조직', org: '한국드라마제작사협회' },
  { label: '환불 기록', count: 1, unit: '건', org: '큐브베리' },
]
const opsPendingTotal = OPS_QUEUE.filter((q) => q.unit === '건').reduce((sum, q) => sum + q.count, 0)
const AUDIT_LOG = [
  { text: '멤버 초대', who: '김서연', when: '오늘' },
  { text: '크레딧 배분', who: '김서연', when: '어제' },
  { text: '프로젝트 공유 상태 변경', who: '이준호', when: '어제' },
]
const remainingBudget = computed(() => orgBalance.value - totalAlloc.value)
const overBudget = computed(() => remainingBudget.value < 0)
const budgetDirty = computed(() => projects.value.some((p) => p.alloc !== p.savedAlloc))
const budgetSavedOnce = ref(false)
const allocDraft = ref({})

function setAlloc(project, raw) {
  const value = Math.round(Number(String(raw).replace(/[^0-9]/g, '')) || 0)
  project.alloc = Math.min(orgBalance.value, Math.max(0, value))
}
function resetBudget() {
  projects.value.forEach((p) => { p.alloc = p.savedAlloc })
}
function saveBudget() {
  if (overBudget.value || !budgetDirty.value) return
  projects.value.forEach((p) => { p.savedAlloc = p.alloc })
  budgetSavedOnce.value = true
  showNotice('프로젝트 예산을 저장했어요')
}

// ---------- 섹션 이동 ----------
const mainRef = ref(null)
const sectionRefs = {}
function setSectionRef(name) {
  return (el) => { sectionRefs[name] = el }
}

watch(planValue, (value) => {
  const label = plans.find((p) => p.value === value)?.label ?? value
  showNotice(`${label} 플랜으로 미리 보고 있어요`)
})
watch(previewRole, (value) => {
  showNotice(value === 'owner' ? '소유자 화면으로 미리 보고 있어요' : '일반 멤버 화면으로 미리 보고 있어요')
})
</script>

<template>
  <section
    :id="screenId"
    class="screen x-polish"
    :data-title="title"
    :style="isPc
      ? 'position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-bg);color:var(--x-text)'
      : device === 'ta'
        ? 'position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-bg);color:var(--x-text)'
        : 'background:var(--x-bg);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden'"
  >
    <div class="flex h-full flex-col" :class="isMo ? 'mx-auto h-[844px] w-[390px] max-w-full' : ''">
      <!-- 상단 바 -->
      <XHeader device="pc"
        class="shrink-0 gap-2"
        :class="isPc ? 'h-[64px] px-5' : isMo ? 'h-[72px] px-3.5' : 'h-[60px] px-[32px]'"
      >
        <a v-if="isMo" :href="hrefs.more" class="ws-icon-btn" aria-label="뒤로">
          <ArrowLeft :size="17" />
        </a>
        <a v-else :href="hrefs.home" class="flex min-h-[44px] shrink-0 items-center rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-label="Xconda 홈">
          <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda">
        </a>
        <strong v-if="isMo" class="ml-1 whitespace-nowrap text-[14px]">워크스페이스</strong>
        <nav v-if="isPc" class="ml-3 flex items-center gap-1" aria-label="주요 메뉴">
          <a :href="hrefs.home" class="ws-nav-link">스튜디오</a>
          <a :href="hrefs.image" class="ws-nav-link">이미지</a>
          <a :href="hrefs.video" class="ws-nav-link">영상</a>
          <a :href="hrefs.projects" class="ws-nav-link">프로젝트</a>
          <a :href="hrefs.pricing" class="ws-nav-link">요금</a>
          <a href="https://hub.xconda.ai" target="_blank" rel="noopener" class="ws-nav-link">허브</a>
          <a :href="hrefs.mcp" class="ws-nav-link">MCP</a>
        </nav>
        <span class="flex-1" />
        <a v-if="isPc" :href="hrefs.workspace ?? '#screen-45'" class="flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-(--x-border) bg-transparent px-3 text-[12px] font-bold text-(--x-text)" aria-label="KO 언어 선택"><Globe :size="15" aria-hidden="true" />KO</a>
        <span class="flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card) px-3 text-[13px]" aria-label="개인 크레딧과 조직 크레딧 잔액">
          <Wallet :size="15" class="text-(--x-brand)" aria-hidden="true" />
          <span class="text-(--x-text-2)">개인 <strong class="text-(--x-text)"><XCreditBadge variant="amount" /></strong></span>
          <span aria-hidden="true" class="text-(--x-text-3)">·</span>
          <XChip class="bg-(--x-brand)/15 px-2 py-0.5 font-semibold text-(--x-brand)" title="지금 조직 프로젝트 예산에서 차감돼요">조직 {{ fmt(orgBalance) }} · 차감 중</XChip>
        </span>
        <span v-if="!isMo" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-(--x-border) bg-(--x-card) text-[13px] font-bold" aria-hidden="true">준</span>
      </XHeader>

      <!-- 본문 (내부 스크롤) -->
      <main
        ref="mainRef"
        class="min-h-0 flex-1 overflow-y-auto"
        :class="isPc ? 'x-page-pc py-10' : isMo ? 'x-page-mo py-6' : 'x-page-ta py-8'"
      >
        <div class="mx-auto w-full" :class="isPc ? 'max-w-[1360px]' : ''">
          <!-- 제목 + 권한 미리보기 -->
          <div class="flex flex-wrap items-end justify-between gap-3">
            <div class="min-w-0">
              <p class="m-0 flex items-center gap-2 text-[12px] font-semibold text-(--x-text-2)">
                <Building2 :size="14" class="text-(--x-brand)" aria-hidden="true" />
                큐브베리 스튜디오
              </p>
              <h1 class="m-0 mt-1 x-h1">워크스페이스</h1>
              <p class="x-subtitle m-0 mt-2">조직 구성원과 초대, 프로젝트 예산을 한곳에서 관리해요.</p>
            </div>
          </div>

          <div class="mt-4">
            <SegmentControl v-model="group" tone="neutral" size="sm" class="w-[208px]" aria-label="워크스페이스 묶음" :options="groupOptions" />
          </div>

          <!-- 알림 -->
          <div
            v-if="notice"
            role="status"
            aria-live="polite"
            class="mt-4 flex min-h-[44px] items-center gap-2 rounded-(--x-radius-md) border px-3.5 py-2 text-[13px]"
            :class="noticeKind === 'error'
              ? 'border-(--x-error-bg) bg-(--x-error-bg) text-(--x-error-soft)'
              : 'border-(--x-warning-bg) bg-(--x-warning-bg) text-(--x-warning-soft)'"
          >
            <TriangleAlert v-if="noticeKind === 'error'" :size="16" class="shrink-0" aria-hidden="true" />
            <CircleCheck v-else :size="16" class="shrink-0 text-(--x-brand)" aria-hidden="true" />
            <span class="min-w-0 flex-1">{{ notice }}</span>
            <button v-if="lastCancelledInvite" type="button" class="ws-text-btn" @click="undoCancelInvite">되돌리기</button>
            <button type="button" class="ws-icon-btn !h-11 !w-11" aria-label="알림 닫기" @click="notice = ''; lastCancelledInvite = null">
              <X :size="15" />
            </button>
          </div>


          <template v-if="group === 'daily'">
          <!-- 일상: 자리·구성원·초대·조직 잔액·프로젝트 예산 -->
          <section :ref="setSectionRef('overview')" class="ws-card mt-4 !py-3" :aria-label="'조직 개요'">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
              <p class="m-0 text-[13px] text-(--x-text-2)">
                자리 <strong class="text-[16px] text-(--x-text)">{{ usedSeats }}</strong><span v-if="seatLimit !== null"> / {{ seatLimit }}명</span><span v-else>명 · 제한 없음</span>
                · {{ plan.label }} · 조직 잔액 {{ fmt(orgBalance) }}크레딧<span v-if="seatsLeft === 0" class="text-(--x-warning-soft)"> · 인원 가득</span><span v-else-if="overBy > 0" class="text-(--x-error-soft)"> · 한도 {{ overBy }}명 초과</span><span v-else-if="seatsLeft !== null"> · 남은 자리 {{ seatsLeft }}명</span>
              </p>
              <span class="flex-1" />
              <a :href="hrefs.pricing" class="ws-outline-btn">요금제 보기<ArrowRight :size="15" aria-hidden="true" /></a>
            </div>
            <details class="ws-fold mt-2">
              <summary>더보기 · 권한·플랜 미리보기</summary>
              <div class="mt-3 flex flex-wrap items-end gap-x-6 gap-y-3">
                <div>
                  <p :id="id('role-label')" class="m-0 mb-1.5 font-semibold x-aux">내 권한 미리보기</p>
                  <SegmentControl v-model="previewRole" tone="neutral" size="sm" class="w-[208px]" aria-label="내 권한 미리보기" :options="roleOptions" />
                </div>
                <div>
                  <p :id="id('plan-label')" class="m-0 mb-1.5 font-semibold x-aux">플랜 미리보기</p>
                  <div class="flex items-center gap-2">
                    <SelectMenu v-model="planValue" aria-label="플랜 미리보기" :options="planOptions">
                      <template #default="{ selected }">
                        <button type="button" class="ws-chip !border-(--x-brand) !text-(--x-brand)">{{ selected?.label }}<ChevronDown :size="14" aria-hidden="true" /></button>
                      </template>
                    </SelectMenu>
                    <span class="text-[12px] text-(--x-text-2)">{{ plan.limitText }} · 멤버 {{ members.length }}명 · 대기 초대 {{ invites.length }}명</span>
                  </div>
                </div>
              </div>
              <div class="mt-3 h-2 overflow-hidden rounded-full bg-(--x-chip)" role="progressbar" aria-label="인원 한도 사용량" :aria-valuemin="0" :aria-valuemax="seatLimit ?? usedSeats" :aria-valuenow="seatLimit === null ? usedSeats : Math.min(usedSeats, seatLimit)" :aria-valuetext="gaugeValueText">
                <div class="h-full rounded-full transition-[width] duration-300" :class="overBy > 0 ? 'bg-(--x-error-soft)' : seatsLeft === 0 ? 'bg-(--x-warning)' : 'bg-(--x-brand)'" :style="{ width: `${gaugePct}%` }" />
              </div>
              <p v-if="overBy > 0" role="alert" class="m-0 mt-2 text-[12px] leading-relaxed text-(--x-error-soft)">한도를 넘으면 최근 가입자부터 빠져요(소유자 제외). 효력일: 다음 결제일</p>
              <p class="m-0 mt-2 text-[12px] leading-relaxed text-(--x-text-3)">대기 중인 초대도 인원 한도에 포함돼요. 플랜이 없으면 소유자 1명만 쓸 수 있어요.</p>
              <a :href="hrefs.apply" class="ws-outline-btn mt-3">Enterprise 이용 신청</a>
            </details>
          </section>

          <div class="mt-4 grid gap-3" :class="isPc ? 'grid-cols-2 items-start' : 'grid-cols-1'">
            <!-- 구성원 -->
            <section :ref="setSectionRef('members')" class="ws-card" :aria-labelledby="id('members-title')">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 :id="id('members-title')" class="m-0 flex items-center gap-2 x-h2">
                  <Users :size="17" class="text-(--x-brand)" aria-hidden="true" />구성원
                  <span class="text-[13px] font-semibold text-(--x-text-3)">{{ members.length }}명</span>
                </h2>
                <SelectMenu v-model="memberFilter" aria-label="역할로 거르기" :options="memberFilterOptions">
                  <template #default="{ selected }">
                    <button type="button" class="flex h-11 items-center gap-2 whitespace-nowrap rounded-(--x-radius-md) border border-(--x-border) bg-(--x-elevated) px-3 text-[13px] text-(--x-text) hover:bg-(--x-chip)">
                      {{ selected?.label }}<ChevronDown :size="14" class="text-(--x-text-2)" aria-hidden="true" />
                    </button>
                  </template>
                </SelectMenu>
              </div>

              <div class="relative mt-3">
                <Search :size="15" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-(--x-text-3)" aria-hidden="true" />
                <input
                  v-model="memberQuery"
                  type="search"
                  class="ws-input !pl-8"
                  placeholder="이름이나 이메일 검색"
                  aria-label="구성원 검색"
                >
              </div>

              <p v-if="!isAdmin" :id="id('rename-denied')" class="m-0 mt-3 flex items-start gap-2 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-elevated) px-3 py-2.5 text-[12px] leading-relaxed text-(--x-text-soft)">
                <Lock :size="14" class="mt-0.5 shrink-0 text-(--x-brand)" aria-hidden="true" />
                <span>일반 멤버는 구성원 이름을 바꿀 수 없어요. 소유자에게 요청하세요. 본인 이름은 직접 바꿀 수 없어요.</span>
              </p>

              <ul v-if="visibleMembers.length" class="m-0 mt-2 list-none p-0">
                <li
                  v-for="member in visibleMembers"
                  :key="member.id"
                  class="border-b border-(--x-chip) py-3 last:border-b-0 last:pb-1"
                >
                  <div class="flex items-center gap-3">
                    <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--x-chip) text-[14px] font-bold" aria-hidden="true">{{ member.name.slice(0, 1) }}</span>
                    <div class="min-w-0 flex-1">
                      <p class="m-0 flex flex-wrap items-center gap-2 text-[14px] font-semibold">
                        <span>{{ member.name }}</span>
                        <XChip active v-if="member.me" class="px-1.5 py-px text-[11px] font-bold">나</XChip>
                        <span
                          class="inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-px text-[11px] font-semibold"
                          :class="member.role === 'owner'
                            ? 'border-(--x-warning-bg) bg-(--x-warning-bg) text-(--x-brand)'
                            : 'border-(--x-border) bg-transparent text-(--x-text-2)'"
                        >
                          <Crown v-if="member.role === 'owner'" :size="11" aria-hidden="true" />
                          {{ roleLabel[member.role] }}
                        </span>
                      </p>
                      <p class="m-0 mt-0.5 truncate text-[12px] text-(--x-text-3)">{{ member.email }} · {{ member.joined }} 가입</p>
                    </div>
                    <SelectMenu
                      v-if="member.role !== 'owner'"
                      :model-value="''"
                      align="end"
                      :aria-label="`${member.name} 작업`"
                      :options="memberActionOptions"
                      @update:model-value="(v) => onMemberAction(member, v, $event)"
                    >
                      <template #default>
                        <button type="button" class="ws-icon-btn" :disabled="!isAdmin" :title="!isAdmin ? '일반 멤버는 구성원을 바꿀 수 없어요. 소유자에게 요청하세요.' : undefined" :aria-label="`${member.name} 작업 메뉴`"><Ellipsis :size="16" /></button>
                      </template>
                    </SelectMenu>
                    <span v-else class="ws-icon-btn opacity-50" title="본인 이름은 직접 바꿀 수 없어요" aria-hidden="true"><Lock :size="15" /></span>
                  </div>

                  <!-- 이름 변경 편집 -->
                  <form
                    v-if="editingKey === `m-${member.id}`"
                    class="mt-2.5 flex flex-wrap items-start gap-2 pl-14"
                    @submit.prevent="saveRename(member)"
                  >
                    <div class="min-w-[160px] flex-1">
                      <input
                        :ref="(el) => { if (el) renameInputEl = el }"
                        v-model="draftName"
                        type="text"
                        maxlength="40"
                        class="ws-input"
                        :aria-label="`${member.name} 이름`"
                        :aria-invalid="renameError ? 'true' : undefined"
                        :aria-describedby="renameError ? id('rename-error') : undefined"
                        @keydown.esc.prevent="cancelRename"
                        @input="renameError = ''"
                      >
                      <p v-if="renameError" :id="id('rename-error')" role="alert" class="m-0 mt-1.5 text-[12px] text-(--x-error-soft)">{{ renameError }}</p>
                    </div>
                    <button type="submit" class="ws-outline-btn" :aria-label="`${member.name} 이름 저장`">
                      <Check :size="15" aria-hidden="true" />저장
                    </button>
                    <button type="button" class="ws-outline-btn" :aria-label="`${member.name} 이름 변경 취소`" @click="cancelRename">취소</button>
                  </form>

                  <!-- 제거 확인 -->
                  <div v-if="confirmRemoveId === member.id" class="mt-2.5 flex flex-wrap items-center gap-2 rounded-(--x-radius-md) border border-(--x-error-bg) bg-(--x-error-bg) px-3 py-2.5 pl-3">
                    <p class="m-0 min-w-0 flex-1 text-[12px] text-(--x-error-soft)">{{ member.name }}님을 조직에서 제거할까요? 프로젝트 접근 권한이 바로 사라져요.</p>
                    <button type="button" class="ws-danger-btn" :aria-label="`${member.name} 제거 확정`" @click="removeMember(member)">제거</button>
                    <button type="button" class="ws-outline-btn" @click="confirmRemoveId = ''">취소</button>
                  </div>
                </li>
              </ul>
              <div v-else class="px-2 py-8 text-center">
                <Search :size="22" class="mx-auto text-(--x-disabled)" aria-hidden="true" />
                <p class="m-0 mt-2 text-[13px] font-semibold">검색 결과가 없어요</p>
                <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">검색어나 역할 필터를 바꿔 보세요.</p>
                <button type="button" class="ws-outline-btn mt-3" @click="resetMemberFilter">필터 초기화</button>
              </div>
            </section>

            <!-- 초대 -->
            <section :ref="setSectionRef('invite')" class="ws-card" :aria-labelledby="id('invite-title')">
              <h2 :id="id('invite-title')" class="m-0 flex items-center gap-2 x-h2">
                <UserPlus :size="17" class="text-(--x-brand)" aria-hidden="true" />멤버 초대
              </h2>
              <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-2)">초대할 때 적은 이름은 수락한 뒤에도 그대로 유지돼요.</p>

              <form class="mt-3.5" novalidate @submit.prevent="sendInvite">
                <label :for="id('invite-name')" class="text-[12px] font-semibold text-(--x-text-soft)">초대할 이름</label>
                <input
                  :id="id('invite-name')"
                  ref="inviteNameRef"
                  v-model="inviteName"
                  type="text"
                  maxlength="40"
                  class="ws-input mt-1.5"
                  placeholder="예: 홍길동"
                  autocomplete="off"
                  :disabled="!isAdmin"
                  :aria-invalid="inviteErrors.name ? 'true' : undefined"
                  :aria-describedby="inviteErrors.name ? id('invite-name-error') : undefined"
                  @input="inviteErrors.name = ''; inviteErrors.form = ''"
                >
                <p v-if="inviteErrors.name" :id="id('invite-name-error')" role="alert" class="m-0 mt-1.5 text-[12px] text-(--x-error-soft)">{{ inviteErrors.name }}</p>

                <label :for="id('invite-email')" class="mt-3.5 block text-[12px] font-semibold text-(--x-text-soft)">이메일 주소</label>
                <input
                  :id="id('invite-email')"
                  ref="inviteEmailRef"
                  v-model="inviteEmail"
                  type="email"
                  class="ws-input mt-1.5"
                  placeholder="name@example.com"
                  autocomplete="off"
                  :disabled="!isAdmin"
                  :aria-invalid="inviteErrors.email ? 'true' : undefined"
                  :aria-describedby="inviteErrors.email ? id('invite-email-error') : undefined"
                  @input="inviteErrors.email = ''; inviteErrors.form = ''"
                >
                <p v-if="inviteErrors.email" :id="id('invite-email-error')" role="alert" class="m-0 mt-1.5 text-[12px] text-(--x-error-soft)">{{ inviteErrors.email }}</p>
                <p v-if="inviteErrors.form" role="alert" class="m-0 mt-2.5 flex items-start gap-2 rounded-(--x-radius-md) border border-(--x-error-bg) bg-(--x-error-bg) px-3 py-2.5 text-[12px] leading-relaxed text-(--x-error-soft)">
                  <TriangleAlert :size="14" class="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{{ inviteErrors.form }}</span>
                </p>
                <p v-if="!isAdmin" class="m-0 mt-2.5 flex items-start gap-2 text-[12px] leading-relaxed text-(--x-text-soft)">
                  <Lock :size="14" class="mt-0.5 shrink-0 text-(--x-brand)" aria-hidden="true" />
                  <span>일반 멤버는 초대할 수 없어요. 소유자에게 요청하세요.</span>
                </p>
                <button type="submit" class="ws-primary-btn mt-3.5 w-full" :disabled="!isAdmin" :title="!isAdmin ? '일반 멤버는 초대할 수 없어요. 소유자에게 요청하세요.' : undefined">
                  <Send :size="15" aria-hidden="true" />초대 보내기
                </button>
              </form>

              <div class="mt-4 border-t border-(--x-chip) pt-3.5">
                <p class="m-0 text-[12px] text-(--x-text-3)">조직 초대 {{ sentInviteCount }}/{{ ORG_INVITE_CAP }}건 · 링크 72시간 · 같은 이메일 24시간 3회까지</p>
              </div>

              <h3 class="m-0 mt-4 x-h3">
                대기 중인 초대
                <span class="ml-1 text-[12px] font-semibold text-(--x-text-3)">{{ invites.length }}건</span>
              </h3>
              <ul v-if="invites.length" class="m-0 mt-1 list-none p-0">
                <li v-for="invite in invites" :key="invite.id" class="border-b border-(--x-chip) py-3 last:border-b-0 last:pb-1">
                  <div class="flex items-center gap-3">
                    <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dashed border-(--x-border-strong) bg-(--x-elevated) text-[14px] font-bold text-(--x-text-soft)" aria-hidden="true">{{ invite.name.slice(0, 1) }}</span>
                    <div class="min-w-0 flex-1">
                      <p class="m-0 flex flex-wrap items-center gap-2 text-[14px] font-semibold">
                        <span>{{ invite.name }}</span>
                        <XChip class="px-2 py-px text-[11px] font-semibold text-(--x-text-2)">대기 중</XChip>
                      </p>
                      <p class="m-0 mt-0.5 truncate text-[12px] text-(--x-text-3)">{{ invite.email }}</p>
                      <p class="m-0 mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 x-aux">
                        <span class="inline-flex items-center gap-1"><Clock :size="12" aria-hidden="true" />링크 만료까지 {{ invite.expiresInHours }}시간</span>
                        <span>오늘 {{ invite.sends }} / {{ EMAIL_SEND_CAP }}회 보냄</span>
                      </p>
                    </div>
                    <SelectMenu
                      :model-value="''"
                      align="end"
                      :aria-label="`${invite.name} 초대 작업`"
                      :options="inviteActionOptions(invite)"
                      @update:model-value="(v) => onInviteAction(invite, v, $event)"
                    >
                      <template #default>
                        <button type="button" class="ws-icon-btn" :disabled="!isAdmin" :title="!isAdmin ? '일반 멤버는 초대를 바꿀 수 없어요. 소유자에게 요청하세요.' : undefined" :aria-label="`${invite.name} 초대 작업 메뉴`"><Ellipsis :size="16" /></button>
                      </template>
                    </SelectMenu>
                  </div>

                  <form
                    v-if="editingKey === `i-${invite.id}`"
                    class="mt-2.5 flex flex-wrap items-start gap-2 pl-14"
                    @submit.prevent="saveRename(invite)"
                  >
                    <div class="min-w-[160px] flex-1">
                      <input
                        :ref="(el) => { if (el) renameInputEl = el }"
                        v-model="draftName"
                        type="text"
                        maxlength="40"
                        class="ws-input"
                        :aria-label="`${invite.name} 이름`"
                        :aria-invalid="renameError ? 'true' : undefined"
                        :aria-describedby="renameError ? id('rename-error') : undefined"
                        @keydown.esc.prevent="cancelRename"
                        @input="renameError = ''"
                      >
                      <p v-if="renameError" :id="id('rename-error')" role="alert" class="m-0 mt-1.5 text-[12px] text-(--x-error-soft)">{{ renameError }}</p>
                    </div>
                    <button type="submit" class="ws-outline-btn" :aria-label="`${invite.name} 이름 저장`">
                      <Check :size="15" aria-hidden="true" />저장
                    </button>
                    <button type="button" class="ws-outline-btn" :aria-label="`${invite.name} 이름 변경 취소`" @click="cancelRename">취소</button>
                  </form>

                </li>
              </ul>
              <div v-else class="px-2 py-8 text-center">
                <Mail :size="22" class="mx-auto text-(--x-disabled)" aria-hidden="true" />
                <p class="m-0 mt-2 text-[13px] font-semibold">대기 중인 초대가 없어요</p>
                <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">위에서 이름과 이메일을 적어 초대해 보세요.</p>
              </div>
            </section>
          </div>

          <details class="ws-fold-card mt-4"><summary>조직 잔액 · 프로젝트 예산</summary>
          <!-- 프로젝트 예산 -->
          <section :ref="setSectionRef('budget')" class="ws-card mt-2" :aria-labelledby="id('budget-title')">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="min-w-0">
                <h2 :id="id('budget-title')" class="m-0 flex items-center gap-2 x-h2">
                  <FolderKanban :size="17" class="text-(--x-brand)" aria-hidden="true" />프로젝트 예산
                </h2>
                <p class="m-0 mt-1 flex items-start gap-2 text-[12px] leading-relaxed text-(--x-text-2)">
                  <Sparkles :size="14" class="mt-0.5 shrink-0 text-(--x-brand)" aria-hidden="true" />
                  <span>Flex Board를 실행하면 프로젝트 예산에서 차감돼요. 개인 크레딧은 쓰지 않아요.</span>
                </p>
              </div>
              <a :href="hrefs.flex" class="ws-outline-btn shrink-0">Flex Board 열기<ArrowRight :size="15" aria-hidden="true" /></a>
            </div>

            <dl class="m-0 mt-4 grid grid-cols-2 gap-2" aria-label="개인 크레딧과 조직 크레딧">
              <div class="rounded-(--x-radius-md) border border-(--x-border) bg-(--x-elevated) px-3 py-2.5">
                <dt class="font-semibold x-aux">개인 크레딧</dt>
                <dd class="m-0 mt-0.5 x-h2"><XCreditBadge variant="amount" /><span class="ml-1 font-semibold x-aux">크레딧</span></dd>
                <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">조직에서 작업해도 개인 잔액은 그대로예요</p>
              </div>
              <div class="rounded-(--x-radius-md) border border-(--x-brand) bg-(--x-brand)/10 px-3 py-2.5">
                <dt class="font-semibold x-aux">조직 프로젝트 예산 · 지금 차감처</dt>
                <dd class="m-0 mt-0.5 x-h2">{{ fmt(orgBalance) }}<span class="ml-1 font-semibold x-aux">크레딧</span></dd>
                <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">플렉스보드 실행은 여기서 차감돼요</p>
              </div>
            </dl>
            <dl class="m-0 mt-4 grid grid-cols-3 gap-2">
              <div class="rounded-(--x-radius-md) border border-(--x-border) bg-(--x-elevated) px-3 py-2.5">
                <dt class="font-semibold x-aux">조직 잔액</dt>
                <dd class="m-0 mt-0.5 x-h2">{{ fmt(orgBalance) }}<span class="ml-1 font-semibold x-aux">크레딧</span></dd>
              </div>
              <div class="rounded-(--x-radius-md) border border-(--x-border) bg-(--x-elevated) px-3 py-2.5">
                <dt class="font-semibold x-aux">배정 합계</dt>
                <dd class="m-0 mt-0.5 x-h2">{{ fmt(totalAlloc) }}<span class="ml-1 font-semibold x-aux">크레딧</span></dd>
              </div>
              <div
                class="rounded-(--x-radius-md) border px-3 py-2.5"
                :class="overBudget ? 'border-(--x-error-bg) bg-(--x-error-bg)' : 'border-(--x-border) bg-(--x-elevated)'"
              >
                <dt class="text-[12px] font-semibold" :class="overBudget ? 'text-(--x-error-soft)' : 'text-(--x-text-3)'">남은 예산</dt>
                <dd class="m-0 mt-0.5 x-h2" :class="overBudget ? 'text-(--x-error-soft)' : 'text-(--x-brand)'">
                  {{ fmt(remainingBudget) }}<span class="ml-1 text-[12px] font-semibold opacity-75">크레딧</span>
                </dd>
              </div>
            </dl>
            <p v-if="overBudget" role="alert" class="m-0 mt-2.5 flex items-start gap-2 text-[13px] leading-relaxed text-(--x-error-soft)">
              <TriangleAlert :size="15" class="mt-0.5 shrink-0" aria-hidden="true" />
              <span>배정 합계가 조직 잔액을 {{ fmt(-remainingBudget) }}크레딧 넘었어요. 어느 프로젝트든 줄여야 저장할 수 있어요.</span>
            </p>

            <ul class="m-0 mt-2 list-none p-0">
              <li v-for="project in projects" :key="project.id" class="border-b border-(--x-chip) py-4 last:border-b-0">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <a
                    :href="hrefs.projects"
                    class="flex min-h-[44px] items-center gap-2 rounded-lg px-1 text-[14px] font-bold text-(--x-text) no-underline hover:text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
                    :aria-label="`${project.name} 프로젝트 열기`"
                  >
                    <Folder :size="16" class="text-(--x-text-2)" aria-hidden="true" />{{ project.name }}
                  </a>
                  <p class="m-0 text-[12px] text-(--x-text-3)">
                    사용 {{ fmt(project.spent) }} / 배정 {{ fmt(project.alloc) }} 크레딧
                  </p>
                </div>
                <div class="mt-1 flex items-center gap-3">
                  <input
                    type="range"
                    class="ws-range min-w-0 flex-1"
                    min="0"
                    :max="orgBalance"
                    step="500"
                    :value="project.alloc"
                    :disabled="!isAdmin"
                    :aria-label="`${project.name} 예산 슬라이더`"
                    :aria-valuetext="`${fmt(project.alloc)} 크레딧`"
                    :style="{ backgroundImage: `linear-gradient(to right, var(--x-brand) ${(project.alloc / orgBalance) * 100}%, var(--x-border) ${(project.alloc / orgBalance) * 100}%)` }"
                    @input="setAlloc(project, $event.target.value)"
                  >
                  <div class="flex shrink-0 items-center gap-2">
                    <input
                      type="text"
                      inputmode="numeric"
                      class="ws-input !h-11 !w-[104px] text-right font-bold"
                      :value="allocDraft[project.id] ?? fmt(project.alloc)"
                      :disabled="!isAdmin"
                      :aria-label="`${project.name} 예산 크레딧`"
                      @focus="allocDraft = { ...allocDraft, [project.id]: String(project.alloc) }"
                      @input="allocDraft = { ...allocDraft, [project.id]: $event.target.value }; setAlloc(project, $event.target.value)"
                      @blur="allocDraft = { ...allocDraft, [project.id]: undefined }"
                    >
                    <span class="text-[12px] text-(--x-text-3)">크레딧</span>
                  </div>
                </div>
                <p v-if="project.alloc < project.spent" class="m-0 mt-1.5 flex items-start gap-2 text-[12px] leading-relaxed text-(--x-warning-soft)">
                  <Info :size="13" class="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>배정 예산이 이미 사용한 크레딧보다 적어요.</span>
                </p>
              </li>
            </ul>

            <div class="mt-2 flex flex-wrap items-center gap-2 border-t border-(--x-chip) pt-4">
              <button
                type="button"
                class="ws-outline-btn"
                :disabled="!isAdmin || overBudget || !budgetDirty"
                :title="!isAdmin ? '일반 멤버는 프로젝트 예산을 바꿀 수 없어요. 소유자에게 요청하세요.' : overBudget ? '배정 합계가 조직 잔액을 넘어서 저장할 수 없어요. 어느 프로젝트든 줄여주세요.' : !budgetDirty ? '저장할 변경이 없어요. 예산을 바꾸면 저장할 수 있어요.' : undefined"
                @click="saveBudget"
              >
                <Check :size="15" aria-hidden="true" />예산 저장
              </button>
              <button type="button" class="ws-outline-btn" :disabled="!isAdmin || !budgetDirty" :title="!isAdmin ? '일반 멤버는 프로젝트 예산을 바꿀 수 없어요. 소유자에게 요청하세요.' : !budgetDirty ? '되돌릴 변경이 없어요.' : undefined" @click="resetBudget">되돌리기</button>
              <p class="m-0 min-w-0 flex-1 text-[12px] text-(--x-text-3)" role="status" aria-live="polite">
                <template v-if="!isAdmin">일반 멤버는 프로젝트 예산을 바꿀 수 없어요. 소유자에게 요청하세요.</template>
                <template v-else-if="overBudget">조직 잔액을 넘어서 저장할 수 없어요.</template>
                <template v-else-if="budgetDirty">저장되지 않은 변경이 있어요.</template>
                <template v-else-if="budgetSavedOnce">저장됐어요. 모든 프로젝트 예산이 최신 상태예요.</template>
                <template v-else>모든 프로젝트 예산이 저장된 상태예요.</template>
              </p>
            </div>
          </section>

          </details>

                    </template>

          <template v-else>
          <!-- 관리 대시보드 (Cha 2026-12-18): 위 숫자 타일 4개 → 카드 격자(PC 3열·태블릿 2열·모바일 1열).
               접기 없이 한눈에 보이게 하고, 기존 미리보기·확정 동작은 그대로 둔다. -->
          <div class="ws-kpis mt-6" :data-device="device" role="list" aria-label="조직 현황">
            <div class="ws-kpi" role="listitem">
              <span class="ws-kpi-label"><Wallet :size="14" aria-hidden="true" />조직 잔액</span>
              <strong class="ws-kpi-value">{{ fmt(orgBalance) }}<small>크레딧</small></strong>
              <span class="ws-kpi-sub">배정 {{ fmt(totalAlloc) }} · 남음 {{ fmt(remainingBudget) }}</span>
            </div>
            <div class="ws-kpi" role="listitem">
              <span class="ws-kpi-label"><Sparkles :size="14" aria-hidden="true" />이번 달 사용</span>
              <strong class="ws-kpi-value">{{ fmt(monthSpent) }}<small>크레딧</small></strong>
              <span class="ws-kpi-sub">배정 대비 {{ spentPct }}%</span>
              <span class="ws-kpi-bar" aria-hidden="true"><span :style="{ width: `${spentPct}%` }" /></span>
            </div>
            <div class="ws-kpi" role="listitem">
              <span class="ws-kpi-label"><Users :size="14" aria-hidden="true" />구성원</span>
              <strong class="ws-kpi-value">{{ usedSeats }}<small>{{ seatLimit === null ? '명 · 무제한' : `/ ${seatLimit}명` }}</small></strong>
              <span class="ws-kpi-sub">{{ plan.label }} 플랜 · 대기 중 초대 {{ invites.length }}건 포함</span>
              <span class="ws-kpi-bar" aria-hidden="true"><span :class="{ 'is-over': overBy > 0 }" :style="{ width: `${gaugePct}%` }" /></span>
            </div>
            <div class="ws-kpi" role="listitem">
              <span class="ws-kpi-label"><Clock :size="14" aria-hidden="true" />처리 대기</span>
              <strong class="ws-kpi-value">{{ opsPendingTotal }}<small>건</small></strong>
              <span class="ws-kpi-sub">신청 승인 {{ OPS_QUEUE[0].count }} · 환불 기록 {{ OPS_QUEUE[4].count }}</span>
            </div>
          </div>

          <div class="ws-dash mt-4" :data-device="device">
            <section class="ws-card ws-dash-wide" :aria-labelledby="id('usage-title')">
              <div class="flex items-center justify-between gap-2">
                <h2 :id="id('usage-title')" class="m-0 x-h3">프로젝트별 사용량</h2>
                <span class="text-(length:--x-text-xs) text-(--x-text-3)">이번 달 · 사용 / 배정</span>
              </div>
              <ul class="m-0 mt-4 list-none space-y-4 p-0">
                <li v-for="project in projects" :key="project.id">
                  <div class="flex items-baseline justify-between gap-2 text-(length:--x-text-sm)">
                    <span class="font-semibold">{{ project.name }}</span>
                    <span class="text-(--x-text-2)"><strong class="text-(--x-text)">{{ fmt(project.spent) }}</strong> / {{ fmt(project.alloc) }}</span>
                  </div>
                  <div class="ws-usage-bar mt-2" role="progressbar" :aria-label="`${project.name} 사용량`" aria-valuemin="0" :aria-valuemax="project.alloc" :aria-valuenow="project.spent">
                    <span :class="{ 'is-over': project.spent > project.alloc }" :style="{ width: `${Math.min(100, Math.round(project.spent / Math.max(1, project.alloc) * 100))}%` }" />
                  </div>
                </li>
              </ul>
            </section>

            <section class="ws-card" :aria-labelledby="id('plan-title')">
              <h2 :id="id('plan-title')" class="m-0 x-h3">플랜</h2>
              <p class="m-0 mt-4 flex items-center gap-2"><Crown :size="18" class="text-(--x-brand)" aria-hidden="true" /><strong class="text-(length:--x-text-lg)">{{ plan.label }}</strong><XChip class="px-2 py-0.5">{{ plan.limitText }}</XChip></p>
              <dl class="m-0 mt-4 space-y-2 text-(length:--x-text-sm)">
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-2)">결제 방식</dt><dd class="m-0">연간 일시불</dd></div>
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-2)">크레딧 지급</dt><dd class="m-0">매월</dd></div>
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-2)">남은 자리</dt><dd class="m-0">{{ seatsLeft === null ? '제한 없음' : `${Math.max(0, seatsLeft)}명` }}</dd></div>
              </dl>
            </section>

            <section class="ws-card" :aria-labelledby="id('audit-title')">
              <h2 :id="id('audit-title')" class="m-0 x-h3">감사 로그</h2>
              <ol class="ws-timeline m-0 mt-4 list-none p-0">
                <li v-for="log in AUDIT_LOG" :key="log.text"><span class="text-(length:--x-text-sm)">{{ log.text }}</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ log.who }} · {{ log.when }}</span></li>
              </ol>
            </section>

            <section class="ws-card" :aria-labelledby="id('settings-title')">
              <h2 :id="id('settings-title')" class="m-0 x-h3">조직 설정</h2>
              <dl class="m-0 mt-4 space-y-2 text-(length:--x-text-sm)">
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-2)">조직 이름</dt><dd class="m-0 font-semibold">큐브베리 스튜디오</dd></div>
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-2)">소유자</dt><dd class="m-0">{{ members.find((m) => m.role === 'owner')?.name }}</dd></div>
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-2)">기본 저장 위치</dt><dd class="m-0">프로젝트 출력물</dd></div>
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-2)">로그인 유지</dt><dd class="m-0">{{ orgSessionKeep ? '자동 연장' : '끔' }}</dd></div>
              </dl>
            </section>

            <section class="ws-card" :aria-labelledby="id('billing-title')">
              <div class="flex items-center justify-between gap-2">
                <h2 :id="id('billing-title')" class="m-0 x-h3">결제 · 환불</h2>
                <XChip class="px-2 py-0.5">준비 중</XChip>
              </div>
              <p class="m-0 mt-4 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">조직 결제는 소유자만 할 수 있어요. 관리자는 결제 상태만 봐요.</p>
              <p class="m-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">환불은 결제사에서 결제 취소가 먼저 확인돼야 기록할 수 있어요.</p>
              <XButton variant="outline" class="mt-4 h-9 w-full" disabled>조직 결제 (준비 중)</XButton>
            </section>

          <!-- 회차 조직 종료일 자동 정리 -->
          <section class="ws-card ws-dash-wide" :aria-labelledby="id('cohort-title')">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="min-w-0">
                <h2 :id="id('cohort-title')" class="m-0 x-h3">회차 조직 · 종료일 자동 정리</h2>
                <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-2)">드라마협회 2차 수강생 조직 · 수강생 {{ members.length }}명 · 종료일 {{ cohortEndDate }}</p>
              </div>
              <XChip class="px-2.5 py-1 text-[12px] font-semibold">{{ cohortCleaned ? '정리 완료' : '진행 중' }}</XChip>
            </div>
            <div class="mt-3 flex flex-wrap items-center gap-3">
              <label class="flex items-center gap-2 text-[13px] font-medium">
                <XToggle v-model="cohortAutoClean" label="종료일 자동 정리" :disabled="cohortCleaned" />
                종료일 자동 정리
              </label>
              <label class="flex items-center gap-2 text-[13px]">종료일
                <input v-model="cohortEndDate" type="date" class="h-9 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) px-2 text-[13px] text-(--x-text)" :disabled="cohortCleaned" aria-label="회차 종료일">
              </label>
              <button v-if="!cohortCleaned" type="button" class="ws-primary-btn" :disabled="!cohortAutoClean" @click="simulateCohortEnd">종료 시뮬레이션 미리보기</button>
              <button v-else type="button" class="ws-outline-btn" @click="resetCohort">미리보기 되돌리기</button>
            </div>
            <ol class="m-0 mt-4 list-none space-y-2 p-0 text-[13px] leading-relaxed">
              <li>{{ cohortCleaned ? '✓' : '1.' }} 수강생 접근 종료{{ cohortCleaned ? ' — 완료' : '' }}</li>
              <li class="rounded-(--x-radius-md) border border-(--x-brand)/50 bg-(--x-brand)/10 px-3 py-2 font-semibold">{{ cohortCleaned ? '✓' : '2.' }} 남은 크레딧은 협회 조직 지갑으로 회수돼 다음 회차에 다시 써요{{ cohortCleaned ? ' — 회수 완료' : '' }}</li>
              <li>{{ cohortCleaned ? '✓' : '3.' }} 프로젝트는 읽기 전용으로 아카이브돼요{{ cohortCleaned ? ' — 완료' : '' }}</li>
              <li>{{ cohortCleaned ? '✓' : '4.' }} 정리 리포트 생성 (사용/남은 크레딧 · 수강생 수){{ cohortCleaned ? ' — 생성됨' : '' }}</li>
            </ol>
            <p v-if="cohortCleaned" class="m-0 mt-3 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-3 py-2 text-[12px] leading-relaxed text-(--x-text-2)">
              정리 리포트: 수강생 {{ members.length }}명 · 남은 크레딧 조직 지갑으로 회수됨 · 프로젝트 읽기 전용 아카이브. 수강생 결과물은 개인 계정으로 복사해 갈 수 있어요.
            </p>
            <p v-else class="m-0 mt-3 text-[12px] leading-relaxed text-(--x-text-3)">수강생 결과물은 종료 후에도 개인 계정으로 복사해 갈 수 있어요.</p>
          </section>


          <!-- 조직 로그인 세션 유지 -->
          <section class="ws-card" :aria-labelledby="id('session-title')">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="min-w-0">
                <h2 :id="id('session-title')" class="m-0 x-h3">조직 로그인 유지</h2>
                <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-2)">활동 중에는 조직 로그인이 자동 연장돼요. 만료가 가까우면 미리 알려드려요.</p>
                <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-2)">만료돼도 작업 내용과 조직 컨텍스트는 그대로예요. 다시 로그인하면 원래 화면으로 돌아와요. 생성 중 만료돼도 차감과 결과는 끊기지 않아요.</p>
              </div>
              <span class="rounded-full border border-(--x-border) bg-(--x-chip) px-2.5 py-1 text-[12px] font-semibold">{{ orgSessionState === 'active' ? '로그인 유지 중' : orgSessionState === 'expiring' ? '만료 임박 · 자동 연장' : orgSessionState === 'expired' ? '만료됨 · 작업 보존' : '재로그인 · 화면 복귀' }}</span>
            </div>
            <div class="mt-3 flex flex-wrap items-center gap-3">
              <label class="flex items-center gap-2 text-[13px] font-medium">
                <XToggle v-model="orgSessionKeep" label="조직 로그인 유지" />
                활동 중 자동 연장
              </label>
              <button type="button" class="ws-outline-btn" @click="simulateSession('expiring')">만료 임박 미리보기</button>
              <button type="button" class="ws-outline-btn" @click="simulateSession('expired')">만료 미리보기</button>
              <button v-if="orgSessionState === 'expired'" type="button" class="ws-primary-btn" @click="simulateSession('restored')">다시 로그인하고 원래 화면으로</button>
            </div>
            <p v-if="orgSessionState === 'expired'" class="m-0 mt-3 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-3 py-2 text-[12px] leading-relaxed text-(--x-text-2)">조직 로그인이 만료됐어요. 작성 중이던 내용과 조직 컨텍스트는 보존돼 있고, 진행 중이던 생성의 차감·결과도 끊기지 않아요.</p>
          </section>


          <!-- 운영자 콘솔 (단순화) -->
          <section class="ws-card ws-dash-wide" :aria-labelledby="id('ops-title')">
            <h2 :id="id('ops-title')" class="m-0 x-h3">운영자 콘솔</h2>
            <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-2)">처리할 일만 보여요. 조직을 고르면 상세가 열려요.</p>
            <div class="ws-ops-grid mt-4" :data-device="device">
              <button v-for="q in OPS_QUEUE" :key="q.label" type="button" class="ws-ops-tile" :aria-pressed="opsOrg === q.org" @click="opsOrg = q.org">{{ q.label }}<strong>{{ q.count }}{{ q.unit }}</strong></button>
            </div>
            <div v-if="opsOrg" class="mt-3 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-3 py-2.5 text-[13px] leading-relaxed">
              <p class="m-0 font-semibold">{{ opsOrg }} 상세</p>
              <p class="m-0 mt-1 text-[12px] text-(--x-text-2)">멤버 {{ members.length }}명 · 조직 잔액 {{ fmt(orgBalance) }}크레딧 · 플랜 Enterprise 신청제</p>
              <div class="mt-2 flex flex-wrap gap-2">
                <button type="button" class="ws-outline-btn" @click="opsAction('refund')">{{ opsConfirm === 'refund' ? '결제 취소 확인됨 — 환불 기록 확정' : '환불 기록' }}</button>
                <button type="button" class="ws-outline-btn" @click="opsAction('enterprise')">{{ opsConfirm === 'enterprise' ? '엔터프라이즈 전환 확정' : '엔터프라이즈 전환' }}</button>
                <button type="button" class="ws-outline-btn" @click="opsAction('recover')">{{ opsConfirm === 'recover' ? '크레딧 회수 확정' : '크레딧 회수' }}</button>
              </div>
              <p class="m-0 mt-2 text-[12px] text-(--x-text-3)">순서 안내: 환불은 결제사(Stripe·포트원) 취소가 먼저예요. 취소 없이 기록하면 막혀요. 위험한 동작은 한 번 더 눌러 확정해요.</p>
            </div>
          </section>

          <!-- 조직 구독 · 신청 -->
          <section class="ws-card" :aria-labelledby="id('apply-title')">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="min-w-0">
                <h2 :id="id('apply-title')" class="m-0 x-h3">조직 구독과 Enterprise</h2>
                <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-2)">연간 계약 · 연 1회 일시불 결제 · 매월 크레딧 지급. 크레딧은 다음 주기로 넘어가고, 지급일부터 1년 동안 써요.</p>
                <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-2)">Enterprise는 신청 후 심사하며, 멤버 수와 생성 크레딧은 따로 정해져요.</p>
                <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-2)">개인 지갑과 조직 지갑은 분리돼요. 조직에 할당한 크레딧은 개인 지갑으로 되돌릴 수 없고, 조직이 직접 크레딧 팩을 살 수 없어요(개인 지갑을 거쳐 조직으로 옮겨요). 삭제한 조직·프로젝트는 30일 안에 원래 소유자만 복원할 수 있고, 개인 지갑으로 자동 이관되지 않아요.</p>
              </div>
              <div class="flex shrink-0 flex-wrap gap-2">
                <a :href="hrefs.pricing" class="ws-outline-btn">조직 플랜 보기</a>
                <a :href="hrefs.apply" class="ws-outline-btn">이용 신청<ArrowRight :size="15" aria-hidden="true" /></a>
              </div>
            </div>
          </section>

          </div>
          </template>
          <div :class="isMo ? 'h-2' : 'h-4'" />
        </div>
      </main>

      <!-- 모바일 하단 내비 -->
      <nav v-if="isMo" aria-label="하단 메뉴" class="flex shrink-0 border-t border-(--x-border) bg-(--x-bg) px-0.5 py-[8px]">
        <a :href="hrefs.home" class="ws-bottom-link">
          <House :size="18" aria-hidden="true" />스튜디오
        </a>
        <a :href="hrefs.image" class="ws-bottom-link">
          <ImageIcon :size="18" aria-hidden="true" />이미지
        </a>
        <a :href="hrefs.video" class="ws-bottom-link">
          <Clapperboard :size="18" aria-hidden="true" />영상
        </a>
        <a :href="hrefs.projects" class="ws-bottom-link">
          <Folder :size="18" aria-hidden="true" />프로젝트
        </a>
        <a :href="hrefs.more" class="ws-bottom-link !text-(--x-brand)" aria-current="page">
          <Ellipsis :size="18" aria-hidden="true" />더보기
        </a>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.ws-fold > summary, .ws-fold-card > summary {
  min-height: 44px; display: flex; align-items: center; cursor: pointer;
  font-size: 13px; font-weight: 700; color: var(--x-text-2); list-style: none;
}
.ws-fold > summary::-webkit-details-marker, .ws-fold-card > summary::-webkit-details-marker { display: none; }
.ws-fold > summary::after, .ws-fold-card > summary::after { content: '▾'; margin-left: 6px; color: var(--x-text-3); }
.ws-fold[open] > summary::after, .ws-fold-card[open] > summary::after { content: '▴'; }
.ws-fold-card > summary { padding: 0 4px; font-size: 15px; color: var(--x-text); }
/* 관리 대시보드 (Cha 2026-12-18). 기기 프레임 폭 기준이라 미디어쿼리 대신 data-device로 나눈다. */
.ws-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.ws-kpis[data-device='ta'], .ws-kpis[data-device='mo'] { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.ws-kpi {
  display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 16px;
  border: 1px solid var(--x-border); border-radius: var(--x-radius-lg);
  background: linear-gradient(160deg, var(--x-elevated), var(--x-card));
}
.ws-kpi-label { display: flex; align-items: center; gap: 6px; font-size: var(--x-text-xs); font-weight: 600; color: var(--x-text-2); }
.ws-kpi-label svg { color: var(--x-brand); }
.ws-kpi-value { font-size: var(--x-text-xl); font-weight: 800; line-height: 1.2; color: var(--x-text); font-variant-numeric: tabular-nums; }
.ws-kpi-value small { margin-left: 4px; font-size: var(--x-text-xs); font-weight: 600; color: var(--x-text-2); }
.ws-kpi-sub { font-size: var(--x-text-xs); color: var(--x-text-3); }
.ws-kpi-bar, .ws-usage-bar { display: block; height: 6px; margin-top: 4px; border-radius: var(--x-radius-pill); background: var(--x-chip); overflow: hidden; }
.ws-usage-bar { height: 8px; }
.ws-kpi-bar > span, .ws-usage-bar > span { display: block; height: 100%; border-radius: inherit; background: var(--x-brand); transition: width .3s; }
.ws-kpi-bar > span.is-over, .ws-usage-bar > span.is-over { background: var(--x-error-soft); }
.ws-dash { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; align-items: start; }
.ws-dash[data-device='ta'] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ws-dash[data-device='mo'] { grid-template-columns: minmax(0, 1fr); gap: 8px; }
.ws-dash[data-device='pc'] > .ws-dash-wide, .ws-dash[data-device='ta'] > .ws-dash-wide { grid-column: span 2; }
.ws-ops-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; }
.ws-ops-grid[data-device='ta'], .ws-ops-grid[data-device='mo'] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ws-ops-tile {
  display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 12px;
  border: 1px solid var(--x-border); border-radius: var(--x-radius-md); background: var(--x-elevated);
  font-size: var(--x-text-xs); color: var(--x-text-2); text-align: left; cursor: pointer;
}
.ws-ops-tile strong { font-size: var(--x-text-lg); color: var(--x-text); }
.ws-ops-tile:hover, .ws-ops-tile[aria-pressed='true'] { border-color: var(--x-brand); }
.ws-timeline > li { position: relative; display: flex; flex-direction: column; gap: 2px; padding: 0 0 16px 20px; }
.ws-timeline > li:last-child { padding-bottom: 0; }
.ws-timeline > li::before { content: ''; position: absolute; left: 4px; top: 6px; width: 8px; height: 8px; border-radius: 50%; background: var(--x-brand); }
.ws-timeline > li:not(:last-child)::after { content: ''; position: absolute; left: 7px; top: 16px; bottom: 0; width: 2px; background: var(--x-border); }
.ws-card {
  border: 1px solid var(--x-border);
  border-radius: var(--x-radius-lg);
  background: var(--x-card);
  padding: 18px;
}
.ws-nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 12px;
  border-radius: var(--x-radius-md);
  font-size: 13px;
  color: var(--x-text);
  text-decoration: none;
  white-space: nowrap;
}
.ws-nav-link:hover { background: var(--x-elevated); }
.ws-chip {
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid var(--x-border);
  border-radius: var(--x-radius-pill);
  background: var(--x-card);
  color: var(--x-text);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
}
.ws-chip:hover { background: var(--x-chip); }
.ws-primary-btn,
.ws-outline-btn,
.ws-danger-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 44px;
  padding: 0 16px;
  border-radius: var(--x-radius-md);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
}
.ws-primary-btn { border: 1px solid var(--x-brand); background: var(--x-brand); color: var(--x-on-brand); }
.ws-primary-btn:hover:not(:disabled) { background: var(--x-brand-hover); }
.ws-outline-btn { border: 1px solid var(--x-border); background: var(--x-elevated); color: var(--x-text); }
.ws-outline-btn:hover:not(:disabled) { background: var(--x-chip); }
.ws-danger-btn { border: 1px solid var(--x-error-soft); background: var(--x-error-soft); color: var(--x-error-bg); }
.ws-primary-btn:disabled,
.ws-outline-btn:disabled,
.ws-danger-btn:disabled { opacity: 0.45; cursor: not-allowed; }
.ws-text-btn {
  min-height: 44px;
  padding: 0 10px;
  border: 0;
  background: transparent;
  color: var(--x-brand);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  border-radius: var(--x-radius-md);
}
.ws-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border: 1px solid var(--x-border);
  border-radius: var(--x-radius-md);
  background: var(--x-elevated);
  color: var(--x-text);
  text-decoration: none;
  cursor: pointer;
}
.ws-icon-btn:hover:not(:disabled) { background: var(--x-chip); }
.ws-icon-btn:disabled { opacity: 0.45; cursor: not-allowed; }
.ws-input {
  width: 100%;
  height: 48px;
  padding: 0 12px;
  border: 1px solid var(--x-border);
  border-radius: var(--x-radius-md);
  background: var(--x-panel);
  color: var(--x-text);
  font-size: 14px;
  outline: none;
}
.ws-input::placeholder { color: var(--x-text-3); }
.ws-input:focus { border-color: rgba(253, 203, 29, 0.65); box-shadow: 0 0 0 2px rgba(253, 203, 29, 0.35); }
.ws-input[aria-invalid='true'] { border-color: var(--x-error-soft); }
.ws-input:disabled { opacity: 0.5; cursor: not-allowed; }
.ws-bottom-link {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-height: 48px;
  font-size: 12px;
  color: var(--x-text-2);
  text-decoration: none;
  white-space: nowrap;
  border-radius: var(--x-radius-md);
}
.ws-bottom-link:hover { color: var(--x-text); }
.ws-range {
  -webkit-appearance: none;
  appearance: none;
  height: 44px;
  background: transparent;
  cursor: pointer;
}
.ws-range::-webkit-slider-runnable-track { height: 8px; border-radius: var(--x-radius-pill); background: transparent; }
.ws-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 24px;
  height: 24px;
  margin-top: -8px;
  border-radius: var(--x-radius-pill);
  border: 2px solid var(--x-brand);
  background: var(--x-bg);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
}
.ws-range::-moz-range-track { height: 8px; border-radius: var(--x-radius-pill); background: var(--x-border); }
.ws-range::-moz-range-progress { height: 8px; border-radius: var(--x-radius-pill); background: var(--x-brand); }
.ws-range::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: var(--x-radius-pill);
  border: 2px solid var(--x-brand);
  background: var(--x-bg);
}
.ws-range:disabled { opacity: 0.45; cursor: not-allowed; }
/* 슬라이더 트랙 배경은 인라인 그라데이션으로 칠한다 (webkit 트랙 투명) */
input.ws-range { background-clip: content-box; padding: 18px 0; border-radius: var(--x-radius-pill); }
:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--x-bg), 0 0 0 4px var(--x-brand);
}
@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; }
}
</style>
