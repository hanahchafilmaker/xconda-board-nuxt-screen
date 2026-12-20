<!-- 44 MCP 연결 관리 — Figma 연결/진행 중·사용량/연결 관리 탭 + 연결 해제 팝업 반영.
     연결 테스트·진행 작업·사용량·해제/재연결은 목업 상태 전환으로 동작한다.
     내부 코드명(create_auto_angle 등)·메모 문구·"10초마다 갱신"은 사용자 문구로 교정. -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import {
  ArrowRight, BadgeCheck, Ban, Check, ExternalLink, Info, Link, LinkOff, LoaderCircle,
  Play, RefreshCw, Wallet, X,
} from '@lucide/vue'
import { toast } from 'vue-sonner'
import McpTopBar from '~/components/McpTopBar.vue'
import McpCopyField from '~/components/McpCopyField.vue'
import McpBottomNav from '~/components/McpBottomNav.vue'
import McpSidebar from '~/components/McpSidebar.vue'
import ClaudeLogo from '~/components/ClaudeLogo.vue'
import { CREDIT_BALANCE } from '~/data/wallet'
import imgCut2 from '~/assets/img/1208/edc7b200596758c4c151c75b884ac739692ddaeb.webp'

const props = defineProps<{ device: 'pc' | 'ta' | 'mo' }>()
const prefix = computed(() => (props.device === 'pc' ? '#screen-' : props.device === 'ta' ? '#screen-ta-' : '#mo-'))
const href = (n: number) => `${prefix.value}${String(n).padStart(2, '0')}`
const SERVER_URL = 'https://mcp.xconda.ai/mcp'

type Tab = 'connect' | 'usage' | 'manage'
const tab = ref<Tab>('connect')
const tabs: { id: Tab; label: string }[] = [
  { id: 'connect', label: '연결' },
  { id: 'usage', label: '진행 중 · 사용량' },
  { id: 'manage', label: '연결 관리' },
]
const tabRefs = ref<(HTMLButtonElement | null)[]>([])
function onTabKeydown(e: KeyboardEvent) {
  const idx = tabs.findIndex((t) => t.id === tab.value)
  let next = -1
  if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length
  else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = tabs.length - 1
  const nextTab = tabs[next]
  if (next < 0 || !nextTab) return
  e.preventDefault()
  tab.value = nextTab.id
  tabRefs.value[next]?.focus()
}

// ---- 연결 상태 (상단 MCP 목적지 분기와 공유, 기본은 연결 전) ----
const connected = useMcpConnection()
const testing = ref(false)
const testState = ref<'idle' | 'ok' | 'error'>(connected.value ? 'ok' : 'idle')
const lastChecked = ref(connected.value ? '2026-12-12 13:41' : '')
const lastUsed = ref(connected.value ? '2026-12-12 13:40' : '')
const connectedAt = ref(connected.value ? '2026-12-04 00:15' : '')
const timers: ReturnType<typeof setTimeout>[] = []
onBeforeUnmount(() => { timers.forEach(clearTimeout); stopJobTimer() })
function later(fn: () => void, ms: number) { timers.push(setTimeout(fn, ms)) }
function nowLabel() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
function runTest() {
  if (testing.value) return
  testing.value = true
  testState.value = 'idle'
  later(() => {
    testing.value = false
    lastChecked.value = nowLabel()
    if (!connected.value) {
      // 목업: Claude에 커넥터를 추가한 뒤 테스트하면 연결됨으로 전환된다
      connected.value = true
      connectedAt.value = nowLabel()
      testState.value = 'ok'
      toast.success('Claude와 연결됐어요')
      startMockJob()
    } else {
      testState.value = 'ok'
      toast.success('연결이 정상이에요')
    }
  }, 900)
}
function guideVideo() { toast('가이드 영상은 준비 중이에요. 진행 순서는 이 화면에서 바로 확인할 수 있어요') }

// ---- 사용량 · 진행 작업 · 내역 ----
const used = ref(connected.value ? 113 : 0)
const remaining = ref(CREDIT_BALANCE)
const generations = ref(connected.value ? 2 : 0)
const refreshing = ref(false)
const refreshedAt = ref('13:41')
function refreshUsage() {
  if (refreshing.value) return
  refreshing.value = true
  later(() => {
    refreshing.value = false
    refreshedAt.value = nowLabel().slice(11)
    toast.success('사용량을 새로고침했어요')
  }, 700)
}

interface Job { title: string; elapsed: number; progress: number; expected: number }
const running = ref<Job | null>(connected.value ? { title: 'Auto Angle · 뒷모습 1장', elapsed: 38, progress: 62, expected: 59 } : null)
const jobNotice = ref('')
let jobTimer: ReturnType<typeof setInterval> | undefined
function stopJobTimer() { if (jobTimer) clearInterval(jobTimer); jobTimer = undefined }
function startJobTimer() {
  stopJobTimer()
  jobTimer = setInterval(() => {
    const job = running.value
    if (!job) { stopJobTimer(); return }
    job.elapsed += 1
    job.progress = Math.min(100, job.progress + 2)
    if (job.progress >= 100) completeJob()
  }, 1000)
}
if (running.value) startJobTimer()
function startMockJob() {
  if (running.value) return
  running.value = { title: 'Auto Angle · 뒷모습 1장', elapsed: 0, progress: 4, expected: 59 }
  if (!history.value.some((r) => r.status === 'running')) {
    history.value.unshift({ id: Date.now(), status: 'running', title: 'Auto Angle · 뒷모습 1장', desc: 'Claude에서 요청한 생성', when: nowLabel().slice(5), credits: '예상 59 cr' })
  }
  startJobTimer()
}

interface HistoryRow { id: number; status: 'running' | 'done' | 'cancelled' | 'lookup'; title: string; desc: string; when: string; credits: string }
const history = ref<HistoryRow[]>([
  { id: 2, status: 'done', title: 'Auto Angle · 뒷모습 1장', desc: 'Claude에서 요청한 생성', when: '12-04 14:12', credits: '59 cr' },
  { id: 3, status: 'done', title: 'Auto Angle · 1앵글 2K', desc: 'Claude에서 요청한 생성', when: '12-04 00:28', credits: '59 cr' },
  { id: 4, status: 'lookup', title: '크레딧 잔액 확인', desc: '조회만 했어요', when: '12-04 00:20', credits: '0 cr' },
])
const statusLabel = { running: '진행 중', done: '완료', cancelled: '취소됨', lookup: '조회' } as const
function settleRunning(status: 'done' | 'cancelled') {
  const row = history.value.find((r) => r.status === 'running')
  if (row) {
    row.status = status
    row.credits = status === 'done' ? '59 cr' : '차감 없음'
  }
}
function completeJob() {
  stopJobTimer()
  running.value = null
  settleRunning('done')
  used.value += 59
  remaining.value = Math.max(0, remaining.value - 59)
  generations.value += 1
  lastUsed.value = nowLabel()
  jobNotice.value = 'Auto Angle 뒷모습 1장이 완료돼 Library에 저장됐어요. 59 cr이 차감됐어요.'
  toast.success('생성이 완료돼 Library에 저장됐어요')
}
function cancelJob() {
  if (!running.value) return
  stopJobTimer()
  running.value = null
  settleRunning('cancelled')
  jobNotice.value = '진행 중인 작업을 취소했어요. 크레딧은 차감되지 않았어요.'
  toast('작업을 취소했어요. 크레딧은 차감되지 않았어요')
}

// ---- 연결 해제 모달 ----
const modalOpen = ref(false)
const disconnecting = ref(false)
const modalRef = ref<HTMLElement | null>(null)
const cancelBtnRef = ref<HTMLButtonElement | null>(null)
let lastFocused: HTMLElement | null = null
async function openModal() {
  lastFocused = document.activeElement as HTMLElement | null
  modalOpen.value = true
  await nextTick()
  cancelBtnRef.value?.focus()
}
function closeModal() {
  if (disconnecting.value) return
  modalOpen.value = false
  lastFocused?.focus()
}
function onModalKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') { e.preventDefault(); closeModal(); return }
  if (e.key !== 'Tab' || !modalRef.value) return
  const focusables = [...modalRef.value.querySelectorAll<HTMLElement>('button:not([disabled])')]
  if (!focusables.length) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
}
function confirmDisconnect() {
  if (disconnecting.value) return
  disconnecting.value = true
  later(() => {
    disconnecting.value = false
    modalOpen.value = false
    const hadJob = !!running.value
    if (hadJob) { stopJobTimer(); running.value = null; settleRunning('cancelled') }
    connected.value = false
    testState.value = 'idle'
    jobNotice.value = hadJob
      ? '연결을 해제하고 진행 중인 작업을 취소했어요. 크레딧은 차감되지 않았어요.'
      : '연결을 해제했어요.'
    toast.success('Claude 연결을 해제했어요')
    lastFocused?.focus()
  }, 800)
}
const connectSteps = [
  { title: '설정 → 플러그인 → 추가', note: '왼쪽 아래 프로필 → 설정 → 플러그인, 추가 → 커스텀 커넥터 추가' },
  { title: '서버 URL 붙여넣기', note: '서버 URL 칸에 붙여넣기 → 계속' },
  { title: '이름 확인 → 추가 → 허용', note: '이름 Xconda 확인, 나머지 그대로 → 추가, 허용 창에서 허용하면 연결 완료' },
]
</script>

<template>
  <div class="mcp-root">
    <McpTopBar :device="device" :current="44" :credit="remaining" />
    <div class="mcp-body">
    <McpSidebar v-if="device === 'pc'" />
    <main class="mcp-scroll" :class="`dev-${device}`">
      <div class="wrap">
        <p class="breadcrumb"><a :href="href(3)">홈</a><span aria-hidden="true">/</span><span aria-current="page">MCP 연결</span></p>
        <div class="title-row">
          <h1 class="x-h1">MCP 연결</h1><span class="beta-badge">베타</span>
          <span class="title-spacer" />
          <a class="intro-link" :href="href(43)">MCP 소개 보기</a>
        </div>
        <p class="lead lead-claude"><ClaudeLogo :size="18" /><span>Claude에서 Xconda 사용 · 연결 상태와 사용량 관리</span></p>

        <div class="tabs" role="tablist" aria-label="MCP 연결 관리 탭" @keydown="onTabKeydown">
          <button
            v-for="(t, i) in tabs" :key="t.id"
            :ref="(el) => { tabRefs[i] = el as HTMLButtonElement | null }"
            type="button" role="tab" class="tab-btn" :class="{ on: tab === t.id }"
            :id="`mcp-tab-${device}-${t.id}`"
            :aria-selected="tab === t.id" :aria-controls="`mcp-panel-${device}-${t.id}`"
            :tabindex="tab === t.id ? 0 : -1" @click="tab = t.id"
          >{{ t.label }}</button>
        </div>

        <!-- 연결 탭 -->
        <section
          v-show="tab === 'connect'" :id="`mcp-panel-${device}-connect`" role="tabpanel"
          :aria-labelledby="`mcp-tab-${device}-connect`" class="panel-grid"
        >
          <article class="card">
            <p class="card-eyebrow">단계 01</p>
            <h2>서버 URL 복사</h2>
            <p class="card-desc">Claude의 Add custom connector에 붙여넣을 주소예요.</p>
            <McpCopyField :value="SERVER_URL" />
            <div class="status-box" :class="{ bad: !connected || testState === 'error' }">
              <p class="status-main">
                <BadgeCheck v-if="connected && testState === 'ok'" :size="19" aria-hidden="true" class="ok" />
                <LinkOff v-else-if="!connected" :size="19" aria-hidden="true" class="bad-icon" />
                <Info v-else :size="19" aria-hidden="true" />
                <strong v-if="testing">연결을 확인하고 있어요…</strong>
                <strong v-else-if="connected">연결됨 · Claude</strong>
                <strong v-else>아직 연결되지 않았어요</strong>
              </p>
              <p v-if="!connected && !testing" class="status-guide">
                오른쪽 순서대로 추가한 뒤 아래 연결 테스트를 눌러 주세요.
              </p>
              <p v-if="testState === 'error'" class="status-error" role="alert">
                연결을 확인할 수 없어요. Claude에서 커넥터를 다시 연결한 뒤 테스트해 주세요.
              </p>
              <dl class="meta-list">
                <div><dt>연결 상태</dt><dd>{{ connected ? '정상' : '연결 전' }}<span v-if="connected && testState === 'ok'"> · 마지막 테스트 통과</span></dd></div>
                <div><dt>마지막 확인</dt><dd>{{ lastChecked || '아직 없음' }}</dd></div>
                <div><dt>이번 달 소모</dt><dd>{{ used }} cr · 생성 {{ generations }}회</dd></div>
                <div>
                  <dt>잔여 크레딧</dt>
                  <dd class="remain"><strong>{{ remaining.toLocaleString() }} cr</strong><a class="mini-link" :href="href(20)">충전하기</a></dd>
                </div>
              </dl>
              <div class="card-actions">
                <button type="button" class="btn btn-outline" style="background: var(--x-elevated); border: 1px solid var(--x-border-strong); color: var(--x-text)" :disabled="testing" @click="runTest">
                  <LoaderCircle v-if="testing" :size="16" aria-hidden="true" class="spin" />
                  <RefreshCw v-else :size="16" aria-hidden="true" />
                  <span>{{ testing ? '테스트 중…' : '연결 테스트' }}</span>
                </button>
              </div>
            </div>
          </article>

          <article class="card">
            <div class="card-head">
              <div>
                <p class="card-eyebrow">단계 02 · 03 · Claude</p>
                <h2>Claude에 추가하고 허용</h2>
                <p class="card-desc">Claude 설정 화면에서 진행해요.</p>
              </div>
              <button type="button" class="text-link" @click="guideVideo">
                <Play :size="15" aria-hidden="true" /><span>가이드 영상</span><span class="soon-badge">준비 중</span>
              </button>
            </div>
            <a class="btn btn-outline btn-wide" style="background: var(--x-elevated); border: 1px solid var(--x-border-strong); color: var(--x-text)" href="https://claude.ai/settings" target="_blank" rel="noopener">
              <ClaudeLogo :size="16" /><span>Claude 커넥터 설정 열기</span><ExternalLink :size="16" aria-hidden="true" />
            </a>
            <p class="steps-head"><strong>진행 순서</strong><span>약 1분</span></p>
            <ol class="connect-steps">
              <li v-for="(s, i) in connectSteps" :key="s.title">
                <span class="step-num">{{ String(i + 1).padStart(2, '0') }}</span>
                <span class="step-body"><strong>{{ s.title }}</strong><span v-if="s.note">{{ s.note }}</span></span>
              </li>
            </ol>
          </article>
        </section>

        <!-- 진행 중 · 사용량 탭 -->
        <section
          v-show="tab === 'usage'" :id="`mcp-panel-${device}-usage`" role="tabpanel"
          :aria-labelledby="`mcp-tab-${device}-usage`"
        >
          <p v-if="jobNotice" class="notice" role="status">{{ jobNotice }}</p>
          <div class="panel-grid">
            <article class="card">
              <div class="card-head">
                <p class="card-eyebrow">사용량 · 이번 달</p>
                <button type="button" class="text-link" :disabled="refreshing" @click="refreshUsage">
                  <RefreshCw :size="15" aria-hidden="true" :class="{ spin: refreshing }" />
                  <span>{{ refreshing ? '새로고침 중…' : '새로고침' }}</span>
                </button>
              </div>
              <p class="usage-big"><strong>{{ used }}</strong><span>cr 소모</span></p>
              <p class="card-desc">{{ refreshedAt }} 기준</p>
              <dl class="meta-list">
                <div><dt>생성 횟수</dt><dd>{{ generations }}회 · Auto Angle</dd></div>
                <div>
                  <dt>잔여 크레딧</dt>
                  <dd class="remain"><strong>{{ remaining.toLocaleString() }} cr</strong><a class="mini-link" :href="href(20)">충전하기</a></dd>
                </div>
                <div><dt>기준 기간</dt><dd>2026-12-01 ~ 2026-12-31</dd></div>
              </dl>
            </article>

            <article class="card">
              <div class="card-head">
                <p class="card-eyebrow">진행 중 {{ running ? 1 : 0 }}건</p>
                <span v-if="running" class="auto-note">진행 상태가 자동으로 업데이트돼요</span>
              </div>
              <template v-if="running">
                <div class="job-row">
                  <img :src="imgCut2" alt="생성 중인 Auto Angle 뒷모습 이미지 미리보기" class="job-img">
                  <div class="job-body">
                    <p class="job-title">{{ running.title }}</p>
                    <p class="card-desc">Claude 요청 · {{ running.elapsed }}초 경과 · 예상 {{ running.expected }} cr</p>
                    <p class="job-state"><span>생성 중</span><strong>{{ running.progress }}%</strong></p>
                    <div
                      class="usage-bar job-bar" role="progressbar" aria-label="생성 진행률"
                      :aria-valuenow="running.progress" aria-valuemin="0" aria-valuemax="100"
                    ><span :style="{ width: `${running.progress}%` }" /></div>
                  </div>
                </div>
                <p class="card-desc job-note">완료되면 Library에 자동 저장돼요 · 출처: MCP</p>
                <div class="card-actions">
                  <button type="button" class="btn btn-outline danger" @click="cancelJob">
                    <Ban :size="16" aria-hidden="true" /><span>작업 취소</span>
                  </button>
                </div>
              </template>
              <div v-else class="empty-box">
                <Check :size="28" aria-hidden="true" />
                <p class="empty-title">진행 중인 작업이 없어요</p>
                <p class="card-desc">Claude 대화창에서 요청하면 여기에 진행 상태가 표시돼요.</p>
                <a class="btn btn-outline" :href="href(43)"><span>요청 예시 보기</span><ArrowRight :size="16" aria-hidden="true" /></a>
              </div>
            </article>
          </div>

          <article class="card history-card">
            <div class="card-head">
              <p class="card-eyebrow">작업 내역</p>
              <a class="text-link" :href="href(18)"><span>Library에서 보기</span><ArrowRight :size="15" aria-hidden="true" /></a>
            </div>
            <ul class="history-list">
              <li v-for="row in history" :key="row.id">
                <span class="history-status" :class="row.status">
                  <span class="dot" aria-hidden="true" />{{ statusLabel[row.status] }}
                </span>
                <span class="history-main"><strong>{{ row.title }}</strong><span>{{ row.desc }}</span></span>
                <span class="history-when">{{ row.when }}</span>
                <span class="history-credits">{{ row.credits }}</span>
                <a v-if="row.status === 'done'" class="mini-link history-link" :href="href(18)" :aria-label="`${row.title} Library에서 보기`">
                  <span>Library</span><ExternalLink :size="13" aria-hidden="true" />
                </a>
                <span v-else class="history-link" aria-hidden="true" />
              </li>
            </ul>
          </article>
        </section>

        <!-- 연결 관리 탭 -->
        <section
          v-show="tab === 'manage'" :id="`mcp-panel-${device}-manage`" role="tabpanel"
          :aria-labelledby="`mcp-tab-${device}-manage`"
        >
          <p v-if="jobNotice" class="notice" role="status">{{ jobNotice }}</p>
          <div v-if="connected" class="panel-grid">
            <article class="card">
              <p class="card-eyebrow">연결된 앱</p>
              <div class="app-row">
                <span class="app-avatar" aria-hidden="true">C</span>
                <div class="app-body">
                  <p class="app-name">Claude</p>
                  <p class="app-state"><span class="dot on" aria-hidden="true" /><span>연결됨</span></p>
                </div>
                <button type="button" class="btn btn-outline danger" @click="openModal">
                  <LinkOff :size="16" aria-hidden="true" /><span>연결 해제</span>
                </button>
              </div>
              <dl class="meta-list">
                <div><dt>연결일</dt><dd>{{ connectedAt }}</dd></div>
                <div><dt>마지막 사용</dt><dd>{{ lastUsed || '아직 없음' }}</dd></div>
                <div><dt>로그인 방식</dt><dd>자동 로그인 연결</dd></div>
                <div><dt>이 연결로 사용</dt><dd>{{ used }} cr · 생성 {{ generations }}회</dd></div>
                <div><dt>권한</dt><dd>크레딧 조회 · 생성 실행 · 결과 조회</dd></div>
              </dl>
            </article>

            <article class="card">
              <h2>연결 해제 전 확인</h2>
              <p class="card-desc">해제하면 바로 끊기고, 이 화면에서 되돌릴 수 없어요.</p>
              <ul class="warn-list">
                <li><strong>즉시 해제</strong><span>Claude에서 Xconda 도구를 더 이상 쓸 수 없어요.</span></li>
                <li><strong>진행 중 작업</strong><span>진행 중인 작업은 취소되고 크레딧은 차감되지 않아요.</span></li>
                <li><strong>다시 쓰려면</strong><span>Claude에서 커스텀 커넥터를 다시 연결해야 해요.</span></li>
                <li><strong>Claude 쪽 정리</strong><span>Claude Settings → Plugins에서 Xconda 커넥터를 삭제할 수도 있어요.</span></li>
              </ul>
            </article>
          </div>

          <article v-else class="card empty-card">
            <LinkOff :size="34" aria-hidden="true" />
            <h2>연결된 앱이 없어요</h2>
            <p class="card-desc">Claude 연결이 해제된 상태예요. 다시 쓰려면 연결 탭에서 서버 URL을 복사해 Claude에 커넥터를 추가하세요.</p>
            <div class="card-actions center">
              <button type="button" class="btn btn-yellow" @click="tab = 'connect'">
                <Link :size="16" aria-hidden="true" /><span>다시 연결하기</span>
              </button>
              <a class="btn btn-outline" :href="href(43)"><span>MCP 소개 보기</span></a>
            </div>
            <p class="card-desc empty-note"><Wallet :size="15" aria-hidden="true" /><span>해제해도 잔여 크레딧 {{ remaining.toLocaleString() }} cr과 Library 결과물은 그대로 남아요.</span></p>
          </article>
        </section>
      </div>
    </main>
    </div>
    <McpBottomNav v-if="device === 'mo'" />

    <!-- 연결 해제 확인 모달 -->
    <XModal v-if="modalOpen" class="modal-backdrop" @close="closeModal">
      <div
        ref="modalRef" class="x-modal modal" role="dialog" aria-modal="true"
        :aria-labelledby="`mcp-modal-title-${device}`" :aria-describedby="`mcp-modal-desc-${device}`"
        @keydown="onModalKeydown"
      >
        <button type="button" class="modal-x" aria-label="닫기" :disabled="disconnecting" @click="closeModal">
          <X :size="19" aria-hidden="true" />
        </button>
        <span class="modal-icon"><LinkOff :size="24" aria-hidden="true" class="size-6" /></span>
        <h2 :id="`mcp-modal-title-${device}`">Claude 연결을 해제할까요?</h2>
        <p :id="`mcp-modal-desc-${device}`" class="card-desc">
          즉시 연결이 해제되고 이 화면에서 되돌릴 수 없어요. 다시 쓰려면 Claude에서 재연결해야 해요.
        </p>
        <p v-if="running" class="modal-warn" role="alert">
          <Info :size="16" aria-hidden="true" />
          <span>진행 중인 작업 1건 · {{ running.title }} — 해제하면 취소되고 크레딧은 차감되지 않아요.</span>
        </p>
        <div class="modal-actions">
          <button ref="cancelBtnRef" type="button" class="btn btn-outline" :disabled="disconnecting" @click="closeModal">
            <span>취소</span>
          </button>
          <button type="button" class="btn btn-danger" :disabled="disconnecting" @click="confirmDisconnect">
            <LoaderCircle v-if="disconnecting" :size="16" aria-hidden="true" class="spin" />
            <span>{{ disconnecting ? '해제 중…' : '연결 해제' }}</span>
          </button>
        </div>
      </div>
    </XModal>
  </div>
</template>

<style scoped>
.mcp-root { position: relative; display: flex; flex-direction: column; flex: 1; min-height: 0; }
.mcp-body { display: flex; flex: 1; min-height: 0; }
.mcp-scroll { flex: 1; min-width: 0; overflow-y: auto; overflow-x: hidden; background: var(--x-bg); color: var(--x-text); }
.wrap { max-width: 1200px; margin: 0 auto; padding: var(--x-space-16) var(--x-space-40) var(--x-space-40); }
.dev-ta .wrap { padding: var(--x-space-32) 32px 56px; }
.dev-mo .wrap { padding: var(--x-space-24) var(--x-page-pad-mo) 48px; }
.breadcrumb { display: flex; align-items: center; gap: 8px; margin: 0 0 8px; color: var(--x-text-dim); font-size: var(--x-text-xs); }
.breadcrumb a { display: inline-flex; align-items: center; min-height: 32px; color: var(--x-text-2); text-decoration: none; border-radius: var(--x-radius-md); }
.breadcrumb a:hover { color: var(--x-white); text-decoration: underline; }
.title-row { display: flex; align-items: center; gap: 10px; }
.title-spacer { flex: 1; }
.beta-badge { background: var(--x-elevated); color: var(--x-brand); border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); padding: 2px 8px; font-size: var(--x-text-xs); font-weight: 800; }
.intro-link { display: inline-flex; align-items: center; min-height: 44px; color: var(--x-brand); font-size: var(--x-text-sm); font-weight: 700; text-decoration: none; border-radius: var(--x-radius-md); padding: 0 4px; }
.intro-link:hover { text-decoration: underline; }
h1 { font-size: var(--x-text-2xl); font-weight: 900; letter-spacing: -0.015em; margin: 0; }
.dev-mo h1 { font-size: var(--x-text-xl); }
h2 { font-size: var(--x-text-xl); font-weight: 900; margin: 6px 0 0; }
.lead { margin: 8px 0 0; color: var(--x-text-2); font-size: var(--x-text-sm); }
.tabs { display: flex; align-items: center; gap: 8px; margin-top: 16px; }
.tab-btn {
  box-sizing: border-box; flex: 1; height: 44px; min-height: 44px; padding: 0 16px; border: 1px solid var(--x-border); border-radius: var(--x-radius-pill);
  background: var(--x-card-muted); color: var(--x-text-2); font-size: var(--x-text-sm); line-height: 20px; font-weight: 800; cursor: pointer; white-space: nowrap;
}
.dev-mo .tab-btn { flex: 1; }
.dev-mo .tab-btn { font-size: var(--x-text-sm); padding: 0 4px; }
.tab-btn:hover { color: var(--x-text); }
.tab-btn.on { background: var(--x-white); border-color: var(--x-white); color: var(--x-on-brand); }
.tab-btn:focus-visible, .btn:focus-visible, .text-link:focus-visible, .mini-link:focus-visible, .intro-link:focus-visible, .modal-x:focus-visible {
  outline: 2px solid var(--x-brand); outline-offset: 2px;
}
.panel-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--x-space-16); margin-top: var(--x-space-16); align-items: start; }
.dev-ta .panel-grid, .dev-mo .panel-grid { grid-template-columns: 1fr; }
.card { background: var(--x-card); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); padding: var(--x-space-20); }
.dev-mo .card { padding: 20px; }
.card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
.card-eyebrow { margin: 0; color: var(--x-text-dim); font-size: var(--x-text-xs); font-weight: 800; letter-spacing: 0.07em; }
.card-desc { margin: 8px 0 0; color: var(--x-text-2); font-size: var(--x-text-sm); line-height: 1.65; }
.card .mcp-copy { margin-top: var(--x-space-16); }
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 48px; padding: 0 var(--x-space-16); border-radius: var(--x-radius-md); border: 1px solid transparent;
  font-size: var(--x-text-sm); font-weight: 800; text-decoration: none; cursor: pointer; white-space: nowrap;
}
.btn-yellow { background: var(--x-brand); color: var(--x-on-brand); }
.btn-yellow:hover { background: var(--x-brand-hover); }
.btn-outline { background: var(--x-elevated); border-color: var(--x-border); color: var(--x-text); }
.btn-outline:hover { border-color: var(--x-border-strong); }
.btn-outline.danger { color: var(--x-error-soft); }
.btn-outline.danger:hover { border-color: var(--x-error); }
.btn-danger { background: var(--x-error); color: var(--x-white); }
.btn-danger:hover { background: var(--x-error); }
.btn-wide { width: 100%; margin-top: var(--x-space-16); }
.btn[disabled] { opacity: 0.55; cursor: wait; }
.card-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.card-actions.center { justify-content: center; }
.text-link {
  display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 6px;
  background: none; border: 0; color: var(--x-brand); font-size: var(--x-text-sm); font-weight: 700;
  text-decoration: none; cursor: pointer; border-radius: var(--x-radius-md);
}
.text-link:hover { text-decoration: underline; }
.text-link[disabled] { opacity: 0.55; cursor: wait; }
.soon-badge { display: inline-flex; padding: 2px 8px; border: 1px solid var(--x-border-strong); border-radius: var(--x-radius-pill); color: var(--x-text-2); font-size: var(--x-text-xs); font-weight: 700; }
.status-box { margin-top: 12px; padding: 14px 16px; border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); background: var(--x-panel); }
.status-guide { margin: 10px 0 0; color: var(--x-text-2); font-size: var(--x-text-sm); line-height: 1.6; }
.status-box.bad { border-color: var(--x-error-bg); }
.status-main { display: flex; align-items: center; gap: 8px; margin: 0; font-size: var(--x-text-base); }
.status-main .ok { color: var(--x-success); }
.status-main .bad-icon { color: var(--x-error-soft); }
.status-error { margin: 12px 0 0; padding: 12px 14px; border-radius: var(--x-radius-md); background: rgba(225,29,72,0.12); color: var(--x-error-soft); font-size: var(--x-text-sm); line-height: 1.6; }
.meta-list { margin: 16px 0 0; display: flex; flex-direction: column; }
.meta-list > div { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 6px 0; border-top: 1px solid var(--x-elevated); }
.meta-list dt { color: var(--x-text-dim); font-size: var(--x-text-sm); font-weight: 700; white-space: nowrap; }
.meta-list dd { margin: 0; color: var(--x-text); font-size: var(--x-text-sm); font-weight: 600; text-align: right; }
.meta-list dd.remain { display: inline-flex; align-items: center; gap: 10px; }
.mini-link { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 8px; color: var(--x-brand); font-size: var(--x-text-sm); font-weight: 800; text-decoration: none; border-radius: var(--x-radius-md); white-space: nowrap; }
.mini-link:hover { text-decoration: underline; }
.steps-head { display: flex; justify-content: space-between; margin: 24px 0 6px; font-size: var(--x-text-sm); }
.steps-head span { color: var(--x-text-dim); font-size: var(--x-text-xs); }
.connect-steps { list-style: none; margin: 0; padding: 0; }
.connect-steps li { display: flex; gap: 14px; align-items: flex-start; padding: var(--x-space-12) 0; border-top: 1px solid var(--x-elevated); }
.step-num { color: var(--x-text-dim); font-weight: 900; font-size: var(--x-text-sm); padding-top: 1px; }
.step-body { display: flex; flex-direction: column; gap: 2px; font-size: var(--x-text-sm); }
.step-body span { color: var(--x-text-dim); font-size: var(--x-text-xs); }
.notice { margin: 20px 0 0; padding: 14px var(--x-space-16); border: 1px solid rgba(253,203,29,0.4); border-radius: var(--x-radius-md); background: rgba(253,203,29,0.08); color: var(--x-warning-soft); font-size: var(--x-text-sm); line-height: 1.6; }
.usage-big { display: flex; align-items: baseline; gap: 8px; margin: 16px 0 0; color: var(--x-text-2); font-size: var(--x-text-sm); }
.usage-big strong { color: var(--x-text); font-size: 46px; font-weight: 900; line-height: 1; }
.usage-bar { height: 10px; margin-top: 16px; border-radius: var(--x-radius-pill); background: var(--x-border); overflow: hidden; }
.usage-bar span { display: block; height: 100%; border-radius: var(--x-radius-pill); background: var(--x-brand); transition: width 0.6s ease; }
.auto-note { color: var(--x-text-dim); font-size: var(--x-text-xs); }
.job-row { display: flex; gap: 16px; margin-top: var(--x-space-16); }
.job-img { width: 112px; height: 88px; object-fit: cover; border-radius: var(--x-radius-md); flex-shrink: 0; }
.dev-mo .job-img { width: 88px; height: 76px; }
.job-body { flex: 1; min-width: 0; }
.job-title { margin: 0; font-size: var(--x-text-base); font-weight: 900; }
.job-state { display: flex; justify-content: space-between; margin: 14px 0 0; color: var(--x-text-2); font-size: var(--x-text-sm); font-weight: 700; }
.job-state strong { color: var(--x-brand); }
.job-bar { margin-top: 8px; }
.job-note { margin-top: 16px; }
.empty-box { text-align: center; padding: 32px 12px 10px; color: var(--x-success); }
.empty-title { margin: 12px 0 4px; color: var(--x-text); font-size: var(--x-text-base); font-weight: 900; }
.empty-box .btn { margin-top: var(--x-space-16); }
.history-card { margin-top: var(--x-space-16); }
.history-list { list-style: none; margin: 10px 0 0; padding: 0; }
.history-list li { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-top: 1px solid var(--x-elevated); }
.dev-mo .history-list li { flex-wrap: wrap; gap: 6px 12px; }
.history-status { display: inline-flex; align-items: center; gap: 6px; min-width: 76px; font-size: var(--x-text-xs); font-weight: 800; color: var(--x-text-2); }
.history-status .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--x-text-dim); flex-shrink: 0; }
.history-status.running { color: var(--x-brand); } .history-status.running .dot { background: var(--x-brand); }
.history-status.done { color: var(--x-success); } .history-status.done .dot { background: var(--x-success); }
.history-status.cancelled { color: var(--x-error-soft); } .history-status.cancelled .dot { background: var(--x-error); }
.history-main { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 140px; font-size: var(--x-text-sm); }
.history-main span { color: var(--x-text-dim); font-size: var(--x-text-xs); }
.history-when { color: var(--x-text-dim); font-size: var(--x-text-xs); white-space: nowrap; }
.history-credits { min-width: 72px; text-align: right; font-size: var(--x-text-sm); font-weight: 800; white-space: nowrap; }
.history-link { min-width: 76px; justify-content: flex-end; }
.app-row { display: flex; align-items: center; gap: 14px; margin-top: 16px; flex-wrap: wrap; }
.app-avatar { display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 52px; border-radius: var(--x-radius-lg); background: var(--x-border); color: var(--x-brand); font-size: var(--x-text-xl); font-weight: 900; }
.app-body { flex: 1; min-width: 120px; }
.app-name { margin: 0; font-size: var(--x-text-xl); font-weight: 900; }
.app-state { display: flex; align-items: center; gap: 6px; margin: 4px 0 0; color: var(--x-success); font-size: var(--x-text-sm); font-weight: 700; }
.app-state .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--x-success); }
.warn-list { list-style: none; margin: var(--x-space-16) 0 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.warn-list li { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px; border-radius: var(--x-radius-md); background: var(--x-panel); border: 1px solid var(--x-elevated); font-size: var(--x-text-sm); }
.warn-list span { color: var(--x-text-2); font-size: var(--x-text-sm); line-height: 1.6; }
.empty-card { margin-top: 20px; text-align: center; padding: var(--x-space-48) var(--x-space-24); color: var(--x-text-dim); }
.empty-card h2 { color: var(--x-text); font-size: var(--x-text-xl); margin-top: 14px; }
.empty-card .card-desc { max-width: 520px; margin-left: auto; margin-right: auto; }
.empty-note { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: var(--x-space-20); }
.modal-backdrop {
  position: absolute; inset: 0; z-index: 60; display: flex; align-items: center; justify-content: center;
  padding: 20px; background: rgba(0,0,0,0.72);
}
.modal { position: relative; width: 100%; max-width: 460px; background: var(--x-elevated); border: 1px solid var(--x-border-strong); border-radius: var(--x-radius-lg); padding: var(--x-space-32); box-shadow: 0 30px 80px rgba(0,0,0,0.6); }
.modal-x {
  position: absolute; top: 12px; right: 12px; display: inline-flex; align-items: center; justify-content: center;
  width: 44px; height: 44px; border: 0; border-radius: var(--x-radius-md); background: transparent; color: var(--x-text-2); cursor: pointer;
}
.modal-x:hover { background: var(--x-border); color: var(--x-white); }
.modal-icon { display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 52px; border-radius: var(--x-radius-lg); background: rgba(225,29,72,0.14); color: var(--x-error-soft); }
.modal h2 { font-size: var(--x-text-xl); margin-top: 16px; }
.modal-warn { display: flex; gap: 8px; margin: var(--x-space-16) 0 0; padding: 12px 14px; border-radius: var(--x-radius-md); background: rgba(253,203,29,0.09); border: 1px solid rgba(253,203,29,0.35); color: var(--x-warning-soft); font-size: var(--x-text-sm); line-height: 1.6; }
.modal-warn svg { flex-shrink: 0; margin-top: 2px; }
.modal-actions { display: flex; gap: 10px; margin-top: var(--x-space-24); }
.modal-actions .btn { flex: 1; }
.spin { animation: mcp-spin 0.9s linear infinite; }
@keyframes mcp-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .spin { animation-duration: 2.4s; }
  .usage-bar span { transition: none; }
}
.lead-claude { display: flex; align-items: center; gap: 8px; }
</style>
