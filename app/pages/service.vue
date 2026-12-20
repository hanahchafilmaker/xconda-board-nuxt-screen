<!-- /service — 서비스처럼 동작하는 프로토타입: 한 번에 한 화면만, 전체 뷰포트, 핸드오프 크롬 없음.
     진입은 S-00 랜딩(기기별 01번 화면). 화면 안 링크는 같은 기기 안에서 화면 이동,
     'AI 제작 맡기기' 버튼은 AI 패널을 연다.
     URL은 /service?s=12&device=pc 형태 — 새로고침·딥링크·뒤로가기가 화면을 복원한다.
     언어는 ?lang=en|ja|zh (없으면 한국어). 화면 원문은 그대로 두고
     app/locales/*.json 사전으로 DOM 텍스트만 갈아끼운다.
     앱 셸 동작: 페이지는 스크롤되지 않고 화면 안에서만 스크롤되며, 헤더는 상단에,
     모바일 하단 내비(스튜디오·이미지·영상·프로젝트·더보기)는 하단에 고정된다.
     법적 푸터(있는 화면만)는 콘텐츠 끝에 붙는다(짧으면 화면 하단).
     모바일에서는 'AI 제작 맡기기'를 하단 플로팅 버튼 하나로 통일한다.
     헤더는 PC·태블릿·모바일 전 화면 공통 헤더 하나다 (2026-12-19 통일):
     모바일은 같은 구성의 축약(로고·Q&A·언어·계정·≡)이고, 빠진 항목
     (스튜디오·가이드·허브·MCP·워크스페이스·체험하기·크레딧·가입)은 ≡ 메뉴 안에 있다.
     화면 파일 자체는 건드리지 않는다. API·백엔드·로직 없음 (정적 목업). -->
<template>
  <div ref="rootRef" class="service" @click="onServiceClick">
    <!-- stage는 main이 아니다: 화면 컴포넌트 안의 main이 유일한 main landmark -->
    <div ref="stageRef" class="service-stage" :class="['device-' + device, 'lang-' + lang]">
      <!-- 화면 전환 애니메이션(Motion): 컨테이너에만 fade/slide를 걸어
           화면 내부 스크롤·sticky 헤더/내비·CSS zoom 구조는 건드리지 않는다. -->
      <motion.div
        v-if="mounted && currentComp"
        :key="device + '-' + screenN"
        class="service-screen-anim"
        :initial="{ opacity: 0, y: 10 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }"
      >
        <component :is="currentComp" />
      </motion.div>
      <div v-else class="service-loading" aria-hidden="true" />
    </div>
    <!-- 프리뷰 전용 도구 메뉴(···)·기기 전환·언어 플로팅 제거 (Cha 2026-12-19): 언어는 헤더 KO 하나만, 기기는 폭 기준 고정 -->

    <!-- 일괄 드롭다운 메뉴: 컴포넌트로 교체되지 않은 화면의 설정 버튼(비율·품질·길이 등)이
         눌리면 셸이 선택지를 띄운다. 셸 안에 있어 언어 전환 관찰 범위에 든다. -->
    <div
      v-if="genericMenu"
      class="generic-menu"
      role="menu"
      :style="{ left: genericMenu.x + 'px', top: genericMenu.y + 'px' }"
      @keydown="onGenericMenuKeydown"
    >
      <button
        v-for="opt in genericMenu.options"
        :key="opt.value"
        type="button"
        role="menuitemradio"
        :aria-checked="opt.value === genericMenu.current"
        tabindex="-1"
        :class="{ current: opt.value === genericMenu.current }"
        @click.stop="pickGeneric(opt.value)"
      >
        <span class="generic-menu-check">{{ opt.value === genericMenu.current ? '✓' : '' }}</span>
        <span class="generic-menu-label">{{ opt.label }}</span>
        <span v-if="opt.desc" class="generic-menu-desc">{{ opt.desc }}</span>
      </button>
    </div>
    <!-- 셸 확인/입력 모달: 삭제·결제처럼 되돌리기 어려운 액션과 이름 바꾸기를
         가짜 성공으로 처리하지 않고 여기서 확인받는다. -->
    <!-- XModal class는 안쪽 박스에 붙는다. 스크림 클래스(shell-dialog-scrim)를
         여기 주면 안쪽 박스가 fixed로 빠져 왼쪽에 붙는다 (비용 확인 Cha 2026-12-17).
         가운데 정렬은 .x-scrim(flex center)이 하고, 박스 껍데기는 CSS에서 벗긴다. -->
    <XModal v-if="shellDialog" @close="closeShellDialog">
      <div class="shell-dialog" role="alertdialog" aria-modal="true" :aria-label="shellDialog.title">
        <p class="shell-dialog-title">{{ shellDialog.title }}</p>
        <p v-if="shellDialog.desc" class="shell-dialog-desc">{{ shellDialog.desc }}</p>
        <input
          v-if="shellDialog.input !== null"
          ref="shellDialogInputRef"
          v-model="shellDialog.input"
          class="shell-dialog-input"
          type="text"
          @keydown.enter.prevent="confirmShellDialog"
        >
        <div class="shell-dialog-actions">
          <button type="button" class="shell-dialog-cancel" @click="closeShellDialog">취소</button>
          <button type="button" class="shell-dialog-confirm" :class="{ danger: shellDialog.danger }" @click="confirmShellDialog">{{ shellDialog.confirmLabel }}</button>
        </div>
      </div>
    </XModal>
    <!-- 하단 플로팅 AI 제작 맡기기 (Cha 2026-12-16 되살림·크게) -->
    <button
      ref="aiFabRef"
      type="button"
      class="service-ai-fab"
      :class="{ 'service-ai-fab-tool': screenN === 42, 'is-dragging': fabDragging, 'is-avoiding': fabAvoiding, 'is-solid': fabSolid, 'is-docked': fabDocked, 'is-expanded': fabExpanded }"
      :style="fabStyle"
      aria-label="AI 제작 맡기기 열기 (한 번 클릭 제작 패널, 길게 누르기·두 번 누르기·오른쪽 클릭 질문 대화창, 드래그로 이동)"
      title="AI 제작 맡기기"
      @pointerdown="onFabPointerDown"
      @click="onFabClick"
      @contextmenu.prevent="openQuestionChat"
    >
      <video class="service-ai-logo-motion" :class="{ 'is-playing': logoMotionPlaying }" :src="logoMotionSrc" poster="/logo-motion/xconda-motion-poster.png" autoplay muted playsinline aria-hidden="true" @playing="logoMotionPlaying = true" @ended="nextLogoMotion" />
      <span class="service-ai-fab-label">AI 제작 맡기기</span>
    </button>
    <!-- 질문 대화창 열림 모션: A6 모션: 말풍선 팝·아웃라인 없음·위 투명→아래 선명 (WebM, iOS는 MP4) -->
    <video
      v-if="chatMotionOn"
      class="service-chat-motion"
      :style="chatMotionStyle"
      autoplay muted playsinline aria-hidden="true"
      @ended="onChatMotionEnded"
    >
      <source src="/logo-motion/chat-open.mp4" type="video/mp4">
      <source src="/logo-motion/chat-open.webm" type="video/webm">
    </video>
    <VibePanel :open="sidePanelOpen" :context="currentTitle" :initial-mode="sidePanelMode" :open-nonce="sidePanelNonce" @close="closeSidePanel" @navigate="onVibeNavigate" />
    <!-- 토스트(vue-sonner): 다크 테마, 하단 내비·언어 FAB 위쪽에 띄운다. -->
    <Toaster
      v-if="mounted"
      theme="dark"
      position="bottom-right"
      :duration="2200"
      :offset="{ bottom: 'calc(64px + var(--service-nav-h, 0px))', right: '12px' }"
      :mobile-offset="{ bottom: 'calc(64px + var(--service-nav-h, 0px))', right: '12px', left: '12px' }"
      :toast-options="{ style: { background: 'var(--x-elevated)', border: '1px solid var(--x-border-strong)', color: 'var(--x-text)' } }"
    />
  </div>
</template>

<script setup lang="ts">
import { FRAME_W, SCREEN_COUNT, findScreenEntry, parseScreenId, screensFor } from '~/data/viewer-screens'
import type { Device } from '~/data/viewer-screens'
// 큰 패널은 필요할 때만 불러온다 (고도화 ④ 동적 로드).
const VibePanel = defineAsyncComponent(() => import('~/components/VibePanel.vue'))
import { HUB_CONTEXT_BY_SCREEN, hubItemBySlug } from '~/data/hub-content'
import { CREDIT_BALANCE_LABEL, CREDIT_BALANCE_TEXT } from '~/data/wallet'
import { GraduationCap, MonitorSmartphone } from '@lucide/vue'
import { motion } from 'motion-v'
import { Toaster, toast } from 'vue-sonner'
import 'vue-sonner/style.css'
import { LANGS, useServiceI18n } from '~/composables/useServiceI18n'
import type { Lang } from '~/composables/useServiceI18n'
import { DEVICE_PICKED_KEY, detectDevice, resolveDevice } from '~/composables/useDeviceDetect'
import { useGenericMenu } from '~/composables/useGenericMenu'
import logoUrl from '~/assets/img/xconda-logo.png'

const route = useRoute()
const router = useRouter()

// ---- 상태: URL 쿼리가 유일한 진실의 원천. SSR과 하이드레이션 일치를 위해
// 초기값은 고정(pc, 1)으로 두고, 쿼리·뷰포트 기반 동기화는 onMounted에서만 한다.
const device = ref<Device>('pc')
const DEVICE_OPTIONS: { id: Device; label: string }[] = [
  { id: 'pc', label: 'PC' }, { id: 'ta', label: '태블릿' }, { id: 'mo', label: '모바일' },
]
const screenN = ref(1)
// 스튜디오 6화면 모드 (Cha 2026-12-17, IA v0.9): 도구 차이는 화면이 아니라 모드로 둔다.
// URL ?mode=face-swap 처럼 딥링크되고, 기존 도구 주소는 해당 모드로 연결된다.
const studioMode = ref<string | null>(null)
const mounted = ref(false)
const sidePanelOpen = ref(false)
const sidePanelMode = ref<'question' | 'create'>('create')
const sidePanelNonce = ref(0)
// 플로팅 로고 모션 (Cha 2026-12-16): 영상 3종(물결·원·동심원 외곽선) 순환 재생.
// 헤더·푸터 로고는 그대로 둔다.
// iOS Safari는 webm을 재생하지 못해 mp4를 쓴다. 재생 전에는 포스터 배경이 보인다.
const LOGO_MOTIONS = ['/logo-motion/xconda-motion-1.mp4', '/logo-motion/xconda-motion-2.mp4', '/logo-motion/xconda-motion-3.mp4']
const logoMotionIdx = ref(0)
const logoMotionPlaying = ref(false)
const logoMotionSrc = computed(() => LOGO_MOTIONS[logoMotionIdx.value])
function nextLogoMotion() { logoMotionIdx.value = (logoMotionIdx.value + 1) % LOGO_MOTIONS.length }

// ---- 플로팅 버튼 드래그 이동·패널 회피 (Cha 2026-12-19) ----
// 위치는 left/top으로 들고, 사용자가 옮긴 위치는 localStorage에 남긴다.
// 패널·모달이 뜨면 겹치지 않는 쪽으로 잠시 비켜났다가 닫히면 복귀한다.
const aiFabRef = ref<HTMLButtonElement | null>(null)
const fabPos = ref<{ left: number, top: number } | null>(null) // 사용자 위치
const fabAvoidPos = ref<{ left: number, top: number } | null>(null) // 회피 중 임시 위치
const fabDragging = ref(false)
const fabDocked = ref(false)
const fabExpanded = ref(false) // 길게 눌러 질문 대화창이 된 상태: 닫으면 X 버튼으로 복귀 // 패널 열림: 패널 밖 가장자리에 작은 탭으로 도킹 (Cha 2026-12-19)
const fabSolid = ref(false) // 클릭하면 불투명 (Cha 2026-12-19)
const fabAvoiding = computed(() => fabAvoidPos.value !== null && !fabDragging.value)
const fabStyle = computed(() => {
  const p = fabAvoidPos.value ?? fabPos.value
  return p ? { left: p.left + 'px', top: p.top + 'px', right: 'auto', bottom: 'auto' } : undefined
})
const FAB_POS_KEY = 'xconda-ai-fab-pos'
function clampFabPos(left: number, top: number) {
  const el = aiFabRef.value
  const w = el?.offsetWidth ?? 104
  const h = (el?.offsetHeight ?? 104) + 36 // 아래 이름표까지 화면 안에
  return {
    left: Math.min(Math.max(8, left), Math.max(8, window.innerWidth - w - 8)),
    top: Math.min(Math.max(window.innerHeight * 0.45, top), Math.max(8, window.innerHeight - h - 8)),
  }
}
let fabDrag: { startX: number, startY: number, origLeft: number, origTop: number, moved: boolean } | null = null
let fabLongTimer: ReturnType<typeof setTimeout> | null = null
let fabSuppressClick = false
function onFabPointerDown(e: PointerEvent) {
  const el = aiFabRef.value
  if (!el || e.button > 0) return
  const r = el.getBoundingClientRect()
  fabDrag = { startX: e.clientX, startY: e.clientY, origLeft: r.left, origTop: r.top, moved: false }
  el.setPointerCapture(e.pointerId)
  // 길게 누르기(500ms): X 버튼이 질문 대화창으로 커지는 모션 (Cha 확정 2026-12-19)
  fabLongTimer = setTimeout(() => {
    if (fabDrag?.moved) return
    fabSuppressClick = true
    openQuestionChat()
  }, 500)
  const move = (ev: PointerEvent) => {
    if (!fabDrag) return
    const dx = ev.clientX - fabDrag.startX
    const dy = ev.clientY - fabDrag.startY
    if (!fabDrag.moved && Math.hypot(dx, dy) < 6) return
    if (fabLongTimer) { clearTimeout(fabLongTimer); fabLongTimer = null }
    fabDrag.moved = true
    fabDragging.value = true
    fabDocked.value = false
    fabAvoidPos.value = null
    fabPos.value = clampFabPos(fabDrag.origLeft + dx, fabDrag.origTop + dy)
  }
  const up = () => {
    if (fabLongTimer) { clearTimeout(fabLongTimer); fabLongTimer = null }
    el.removeEventListener('pointermove', move)
    el.removeEventListener('pointerup', up)
    el.removeEventListener('pointercancel', up)
    if (fabDrag?.moved) {
      fabSuppressClick = true
      try { localStorage.setItem(FAB_POS_KEY, JSON.stringify(fabPos.value)) } catch { /* 무시 */ }
      setTimeout(updateFabAvoidance, 50)
    }
    fabDrag = null
    fabDragging.value = false
  }
  el.addEventListener('pointermove', move)
  el.addEventListener('pointerup', up)
  el.addEventListener('pointercancel', up)
}
// 질문 대화창 열기: 길게 누르기·두 번 빠르게 누르기·PC 오른쪽 클릭 공통.
// 로고→말풍선 모션(WebM)을 먼저 보여주고 대화창을 연다.
const chatMotionOn = ref(false)
const chatMotionStyle = ref<Record<string, string>>({})
function openQuestionChat() {
  const el = aiFabRef.value
  if (!el) return
  fabSolid.value = true
  const rect = el.getBoundingClientRect()
  const w = Math.min(520, window.innerWidth - 24)
  chatMotionStyle.value = {
    left: Math.max(8, Math.min(rect.left - 40, window.innerWidth - w - 8)) + 'px',
    top: Math.max(8, rect.top - w * 0.36) + 'px',
    width: w + 'px',
  }
  // 모션과 창이 겹치지 않게: 모션이 끝난 뒤에만 창을 연다 (Cha 2026-12-19)
  fabExpanded.value = true // 모션 중 버튼·라벨이 겹쳐 보이지 않게 숨긴다
  pendingQuestionRect = { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
  chatMotionOn.value = false
  nextTick(() => { chatMotionOn.value = true })
  // 영상 로드 실패 등 ended가 안 오면 폴백으로 연다
  if (chatMotionFallback) clearTimeout(chatMotionFallback)
  chatMotionFallback = setTimeout(onChatMotionEnded, 2400)
}
let pendingQuestionRect: { left: number, top: number, width: number, height: number } | null = null
let chatMotionFallback: ReturnType<typeof setTimeout> | null = null
function onChatMotionEnded() {
  if (chatMotionFallback) { clearTimeout(chatMotionFallback); chatMotionFallback = null }
  chatMotionOn.value = false
  const detail = pendingQuestionRect
  pendingQuestionRect = null
  if (!detail) return
  nextTick(() => {
    window.dispatchEvent(new CustomEvent('xconda-fab-expand', { detail }))
    setTimeout(() => {
      if (!document.querySelector('.vibe-float-question')) fabExpanded.value = false
    }, 150)
  })
}
let fabLastClickAt = 0
let fabPanelBeforeClick = false
function onFabClick() {
  if (fabSuppressClick) { fabSuppressClick = false; return }
  fabSolid.value = true
  // 두 번 빠르게 누르기(더블클릭/더블탭): 질문 대화창
  const now = Date.now()
  if (now - fabLastClickAt < 380) {
    fabLastClickAt = 0
    // 멀티 윈도우 (Cha 2026-12-20): 질문 창은 제작 패널과 함께 띄운다.
    // 첫 클릭이 바꾼 패널 상태만 되돌리고 패널을 닫지 않는다.
    if (sidePanelOpen.value !== fabPanelBeforeClick) {
      if (fabPanelBeforeClick) openAiEntry()
      else closeSidePanel()
    }
    openQuestionChat()
    return
  }
  fabLastClickAt = now
  fabPanelBeforeClick = sidePanelOpen.value
  // 패널이 열려 도킹된 상태면 눌러서 닫고 원래 자리로 복귀한다.
  if (sidePanelOpen.value && screenN.value !== 42) { closeSidePanel(); return }
  // 한 번 클릭: 제작 전용 사이드 패널(대화 목록/새 대화).
  openAiEntry()
}
// 패널·모달·메뉴가 플로팅 버튼과 겹치면 반대쪽 빈 공간으로 비켜난다.
// AI 패널이 열리면 사라지지 않되 내용을 가리지 않게 패널 밖 가장자리로
// 작은 탭(48px)으로 도킹하고, 닫히면 원래 위치로 복귀한다 (Cha 2026-12-19).
const FAB_DOCK = 48
function dockPosFor(panel: DOMRect) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  if (panel.width >= vw * 0.9) {
    // 모바일 하단 시트: 패널 위쪽 빈 영역 오른쪽 가장자리
    const top = panel.top - FAB_DOCK - 10
    if (top >= 8) return { left: vw - FAB_DOCK - 12, top }
    // 위쪽 공간이 없으면 오른쪽 가장자리 안쪽에 온전히 보이게 붙인다 (반쪽 탭은 잘려 보임)
    return { left: vw - FAB_DOCK - 12, top: Math.min(panel.top + 80, vh - FAB_DOCK - 8) }
  }
  // PC 우측 패널: 패널 왼쪽 옆 빈 공간 아래쪽
  const left = panel.left - FAB_DOCK - 12
  if (left >= 8) return { left, top: vh - FAB_DOCK - 88 }
  return { left: vw - FAB_DOCK - 12, top: vh - FAB_DOCK - 88 }
}
// 도킹 자리가 플로팅 대화창과 겹치면 창 위쪽으로 올린다.
function avoidFloatWins(pos: { left: number, top: number }) {
  const wins = [...document.querySelectorAll('.vibe-float-win')].map(w => w.getBoundingClientRect())
  for (const w of wins) {
    if (pos.left < w.right + 8 && pos.left + FAB_DOCK > w.left - 8 && pos.top < w.bottom + 8 && pos.top + FAB_DOCK > w.top - 8) {
      pos = { left: pos.left, top: Math.max(64, w.top - FAB_DOCK - 12) }
    }
  }
  return pos
}
let fabNaturalPos: { left: number, top: number } | null = null
function updateFabAvoidance() {
  const el = aiFabRef.value
  if (!el || fabDragging.value) return
  const r = el.getBoundingClientRect()
  const vibe = document.querySelector('.vibe-panel[data-state="open"]')?.getBoundingClientRect()
  if (vibe && vibe.width > 40 && vibe.height > 40) {
    const home = fabPos.value
    const homeHits = !home || (home.left < vibe.right && home.left + 84 > vibe.left
      && home.top < vibe.bottom && home.top + 84 > vibe.top)
    if (homeHits) {
      fabDocked.value = true
      fabAvoidPos.value = avoidFloatWins(dockPosFor(vibe))
      return
    }
    // 사용자가 패널 밖 빈 곳으로 직접 옮겼으면 그 자리를 지킨다.
    fabDocked.value = false
    fabAvoidPos.value = null
    return
  }
  fabDocked.value = false
  const panels = [...document.querySelectorAll('.x-scrim > *, .generic-menu, [role="dialog"], [role="alertdialog"], .vibe-float-win, .x-gen-bar')]
    .map(p => p.getBoundingClientRect())
    .filter(p => p.width > 40 && p.height > 40)
  if (!panels.length) { fabAvoidPos.value = null; return }
  // 비켜난 상태에서 다시 계산할 때도 원래 자리 기준으로 본다 (제자리 복귀·재회피 반복 방지)
  if (!fabAvoidPos.value) fabNaturalPos = { left: r.left, top: r.top }
  const home = fabPos.value ?? fabNaturalPos ?? { left: r.left, top: r.top }
  const hits = (left: number, top: number) => panels.some(p =>
    left < p.right + 8 && left + r.width > p.left - 8 && top < p.bottom + 40 && top + r.height > p.top - 8)
  if (!hits(home.left, home.top)) { fabAvoidPos.value = null; return }
  const candidates = [
    // 가로로 넓은 하단 바(생성 바 등) 바로 위 오른쪽 가장자리가 가장 덜 가린다
    ...panels.map(p => ({ left: window.innerWidth - r.width - 16, top: p.top - r.height - 12 })),
    { left: 16, top: home.top },
    { left: window.innerWidth - r.width - 16, top: home.top },
    { left: 16, top: window.innerHeight - r.height - 120 },
    { left: window.innerWidth - r.width - 16, top: window.innerHeight - r.height - 120 },
    { left: 16, top: 84 },
    { left: window.innerWidth - r.width - 16, top: 84 },
  ].map(c => clampFabPos(c.left, c.top))
  const free = candidates.find(c => !hits(c.left, c.top))
  if (free) { fabAvoidPos.value = free; return }
  // 빈 후보가 없으면 가장 큰 패널 밖 가장자리로 도킹한다 (내용 가림 금지).
  const biggest = panels.reduce((a, b) => (a.width * a.height >= b.width * b.height ? a : b))
  fabDocked.value = true
  fabAvoidPos.value = dockPosFor(biggest)
}
let fabObserver: MutationObserver | null = null
let fabAvoidTimer: ReturnType<typeof setTimeout> | null = null
function scheduleFabAvoidance() {
  if (fabAvoidTimer) clearTimeout(fabAvoidTimer)
  fabAvoidTimer = setTimeout(updateFabAvoidance, 120)
  // 패널 슬라이드·높이 변화가 끝난 뒤 위치를 다시 맞춘다 (도킹 겹침 방지)
  setTimeout(updateFabAvoidance, 480)
}
let sidePanelOpener: HTMLElement | null = null
function openSidePanel(mode: 'question' | 'create') {
  sidePanelOpener = document.activeElement as HTMLElement | null
  sidePanelMode.value = mode
  sidePanelNonce.value += 1
  sidePanelOpen.value = true
}
// 블로킹보드(42)에서는 AI 제작 맡기기가 블렌더 연동 편집 패널을 연다 (Cha 2026-12-16).
function openAiEntry() {
  if (screenN.value === 42) window.dispatchEvent(new CustomEvent('bb-agent-toggle'))
  else openSidePanel('create')
}
const switcherOpen = ref(false)
const toolsOpen = ref(false)

// 언어: 화면 컴포넌트(한국어 원문)는 건드리지 않고, app/locales/{en,ja,zh}.json
// 사전(한국어 원문 키)으로 DOM 텍스트만 갈아끼운다. URL ?lang=en 으로 유지.
const lang = ref<Lang>('ko')
const langSwitcherOpen = ref(false)

// 스튜디오 화면 6개 (Cha 2026-12-17, IA v0.9): 이미지 3(준비·제작·다듬기) · 영상 3(준비·제작·다듬기).
// 오디오는 별도 분류 없이 영상 다듬기 화면의 오디오 탭이다. 영상 편집 기능은 없다 (Cha 2026-12-17).
// 도구 차이는 화면 안 모드 탭·선택지로 두고, 도구 이름은 모드 탭과 검색에 남긴다.
// 기존 화면 주소(시트 7·8·9, 이미지 도구 12, 보드 41·42 등)는 해당 화면의
// 모드 주소(?mode=)로 연결해 딥링크를 유지한다. 화면 파일은 건드리지 않는다.
type StudioMode = { id: string, label: string, en: string, tool?: string, screen?: number, moScreen?: number }
type StudioScreen = {
  id: string, head: string, stage: string, label: string, en: string
  screen: number, moScreen: number, screens: number[], moScreens: number[]
  modes: StudioMode[]
}
const STUDIO_SCREENS: StudioScreen[] = [
  { id: 'sheet', head: '이미지', stage: '준비', label: '시트', en: 'Prepare · Sheets', screen: 7, moScreen: 7, screens: [7, 8, 9], moScreens: [7, 8, 9], modes: [
    { id: 'character', label: '인물 시트', en: 'Character Sheet', screen: 7, moScreen: 7 },
    { id: 'background', label: '공간 시트', en: 'Background Sheet', screen: 8, moScreen: 8 },
    { id: 'turn', label: '360° 공간 턴', en: 'Turn', screen: 9, moScreen: 9 },
  ] },
  { id: 'image-create', head: '이미지', stage: '제작', label: '이미지 생성', en: 'Create · Image Generator', screen: 10, moScreen: 10, screens: [10], moScreens: [10], modes: [
    { id: 'generate', label: '이미지 생성', en: 'Image Generator', screen: 10, moScreen: 10 },
  ] },
  { id: 'image-polish', head: '이미지', stage: '다듬기', label: '이미지 다듬기', en: 'Polish · Image', screen: 12, moScreen: 12, screens: [12], moScreens: [12], modes: [
    { id: 'face-swap', label: '얼굴 바꾸기', en: 'Face Swap', tool: 'face-swap' },
    { id: 'cloth-swap', label: '의상 바꾸기', en: 'ClothSwap', tool: 'cloth-swap' },
    { id: 'expression', label: '표정 변환', en: 'Expression Transformer', tool: 'expression' },
    { id: 'art-director', label: '아트 디렉터 프로', en: 'Art Director Pro', tool: 'art-director' },
    { id: 'background-blend', label: '이미지 블렌드', en: 'Cinematic Image Blender', tool: 'background-blend' },
    { id: 'auto-angle', label: '자동 앵글', en: 'Auto Angle Generator', tool: 'auto-angle' },
    { id: 'spin-angle', label: '스핀 앵글', en: 'SpinAngle', tool: 'spin-angle' },
    { id: 'arw-view', label: '화살표 시점', en: 'Arrow View', tool: 'arw-view' },
  ] },
  { id: 'board', head: '영상', stage: '준비', label: '스토리보드', en: 'Prepare · Storyboard', screen: 41, moScreen: 41, screens: [41, 42], moScreens: [41, 42], modes: [
    { id: 'flex', label: '플렉스보드', en: 'Flex Board', screen: 41, moScreen: 41 },
    { id: 'blocking', label: '블로킹보드', en: 'Blocking Board', screen: 42, moScreen: 42 },
  ] },
  { id: 'video', head: '영상', stage: '제작', label: '영상', en: 'Create · Video', screen: 13, moScreen: 13, screens: [13, 14], moScreens: [13, 14], modes: [
    { id: 'general', label: '일반', en: 'General', screen: 13, moScreen: 13 },
    { id: 'directors-cut', label: '디렉터스 컷', en: "Director's Cut", tool: 'directors-cut' },
    { id: 'drct-seq', label: '디렉터스 시퀀스', en: "Director's Sequence", tool: 'drct-seq' },
  ] },
  { id: 'post', head: '영상', stage: '다듬기', label: '', en: 'Polish', screen: 16, moScreen: 16, screens: [16], moScreens: [16], modes: [
    { id: 'cine-grade', label: '색보정', en: 'CineGrade AI', tool: 'cine-grade' },
    { id: 'upscale-image', label: '이미지 업스케일', en: 'Upscaler', tool: 'upscale' },
    { id: 'upscale-video', label: '영상 업스케일', en: 'Video Upscaler', tool: 'video-upscale' },
    { id: 'lipsync', label: '립싱크', en: 'Audio · Lip Sync', tool: 'lipsync' },
    { id: 'bgm', label: '배경음악 생성', en: 'Audio · Background Music', tool: 'bgm' },
  ] },
]
// 레퍼런스 소스로 흡수된 도구(독립 화면 없음): 검색에서만 찾고 만들기 화면에서 연다.
const STUDIO_ABSORBED: (StudioMode & { screenId: string })[] = [
  { id: 'scene-snap', label: '씬 스냅', en: 'SceneSnap', tool: 'scene-snap', screenId: 'video' },
  { id: 'youtube-ref', label: '유튜브 레퍼런스', en: 'YouTube Ref', tool: 'youtube-ref', screenId: 'video' },
]
function studioScreenFor(d: Device, n: number): StudioScreen | null {
  return STUDIO_SCREENS.find(s => (d === 'mo' ? s.moScreens : s.screens).includes(n)) || null
}
function studioModeOwner(mode: string | null): { def: StudioScreen, mode: StudioMode } | null {
  if (!mode) return null
  for (const def of STUDIO_SCREENS) {
    const m = def.modes.find(x => x.id === mode)
    if (m) return { def, mode: m }
  }
  const absorbed = STUDIO_ABSORBED.find(x => x.id === mode)
  if (absorbed) {
    const def = STUDIO_SCREENS.find(s => s.id === absorbed.screenId)
    if (def) return { def, mode: absorbed }
  }
  return null
}
// 기존 주소 → 6화면 모드 주소. 옛 이미지 작업 주소(10)는 제작·이미지 생성으로 연결한다. 옛 오디오 주소(17)는 다듬기 화면 오디오 탭으로. 옛 편집 모드 주소는 색보정으로 연결한다. 모드가 다른 화면 소속이면 그 화면으로 옮긴다.
function legacyStudioTarget(d: Device, rawN: number, rawMode: string | null): { n: number, mode: string | null } {
  let n = removedHomeTarget(d, rawN)
  const alias: Record<string, string> = { upscale: 'upscale-video', 'video-upscale': 'upscale-video', 'image-upscale': 'upscale-image', edit: 'cine-grade' }
  const mode = rawMode ? (alias[rawMode] || rawMode) : null
  const owner = studioModeOwner(mode)
  if (owner) {
    const inScreen = (d === 'mo' ? owner.def.moScreens : owner.def.screens).includes(n)
    if (!inScreen) n = d === 'mo' ? (owner.mode.moScreen ?? owner.def.moScreen) : (owner.mode.screen ?? owner.def.screen)
    return { n, mode }
  }
  const legacy: Record<number, string> = { 7: 'character', 8: 'background', 9: 'turn', 10: 'generate', 12: 'face-swap', 13: 'general', 41: 'flex', 42: 'blocking', 16: 'cine-grade', 17: 'lipsync' }
  const legacyMode = legacy[n] || null
  if (legacyMode) {
    const def = studioScreenFor(d, n) || studioModeOwner(legacyMode)?.def
    // 이미지 도구(12)는 이미지 다듬기 화면이다.
    if (def && !(d === 'mo' ? def.moScreens : def.screens).includes(n))
      n = d === 'mo' ? def.moScreen : def.screen
    return { n, mode: legacyMode }
  }
  return { n, mode: null }
}


// 마지막으로 유효했던 화면. Nuxt가 진입 URL의 trailing slash를 정리하면서
// 쿼리를 떼어내는 경우가 있어(초기 로드 직후 /service/ -> /service),
// 쿼리가 비면 이전 화면으로 복원한다 — 새로고침·딥링크가 s=1로 튀는 것을 막는다.
// setup 시점(클라이언트 한정)에 한 번 더 일찍 읽어 둔다: 스트립이 onMounted보다
// 먼저 일어나도 딥링크를 잃지 않게.
const lastGood = ref<{ device: Device; n: number; lang: Lang; article: string | null; mode: string | null } | null>(null)
if (typeof window !== 'undefined') {
  const params = new URLSearchParams(window.location.search)
  const d = params.get('device')
  const s = params.get('s')
  const n = s ? parseInt(s, 10) : NaN
  const l = params.get('lang')
  const lang0: Lang = l === 'en' || l === 'ja' || l === 'zh' ? l : 'ko'
  if ((d === 'pc' || d === 'ta' || d === 'mo') && Number.isFinite(n) && n >= 1 && n <= SCREEN_COUNT) {
    const article = params.get('article')
    const legacy = legacyStudioTarget(d, n, params.get('mode'))
    lastGood.value = { device: d, n: legacy.n, lang: lang0, article: hubItemBySlug(article) ? article : null, mode: legacy.mode }
  }
}

const rootRef = ref<HTMLElement | null>(null)
const stageRef = ref<HTMLElement | null>(null)
const { dicts, t, applyLang, stopLangObserver, normalizeKey } = useServiceI18n(lang, rootRef, () => enhanceScreen())
const { genericMenu, labelsFor, matchGenericMenu, openGenericMenu: openGenericMenuRaw, closeGenericMenu, pickGeneric, onGenericMenuKeydown, replaceToken } = useGenericMenu({ dicts, normalizeKey, rootRef, screenN, device })
// 헤더 드롭다운은 한 번에 하나만 연다 (Cha 2026-12-17).
// 각 버튼이 stopPropagation을 써서 다른 메뉴의 document 닫기 처리가 닿지
// 않으므로, 여는 쪽이 등록된 다른 메뉴를 먼저 닫는다.
const headerMenuClosers = new Set<() => void>()
function closeHeaderMenus(except?: () => void) {
  headerMenuClosers.forEach((close) => { if (close !== except) close() })
  if (except !== closeGenericMenu) closeGenericMenu()
}
function registerHeaderMenu(close: () => void) {
  headerMenuClosers.add(close)
  return close
}
function openGenericMenu(...args: Parameters<typeof openGenericMenuRaw>) {
  closeHeaderMenus(closeGenericMenu)
  openGenericMenuRaw(...args)
}

const currentComp = computed(() => findScreenEntry(device.value, screenN.value)?.comp)
const currentTitle = computed(() => screensFor(device.value)[screenN.value - 1]?.title ?? '프로젝트 홈')
const guideSlug = computed(() => HUB_CONTEXT_BY_SCREEN[device.value][screenN.value] ?? null)
// 헤더 ? 버튼이 있는 화면에서는 가이드 FAB를 띄우지 않는다(역할 중복·본문 가림 해소).
const hasHelpButton = ref(false)

// 스튜디오 홈(무엇을 만들까요? · Flex/Blocking/Turn 카드 · 프로젝트·최근 에셋)
// 제거 (Cha 2026-12-16 승인): 헤더 스튜디오는 드롭다운만 열고 도구로 바로 간다.
// 옛 진입 경로(딥링크·홈·가입·결제 등)가 이 화면을 가리키면 도구 화면으로 바꾼다.
// 3번(로그인 후 홈, 기기 공통 번호) → 영상 생성 도구.
// 로그인 후 홈(3)은 별도 화면 없이 이미지 생성(10)으로 보낸다 — 정책 제36조·별표2 "로그인 시 /studio/image" (2026-12-20 결정)
function removedHomeTarget(_d: Device, n: number): number {
  return n === 3 ? 10 : n
}

function readQuery(): { device: Device; n: number; lang: Lang; article: string | null; mode: string | null; valid: boolean; removed: boolean } {
  const q = route.query
  const d = q.device
  const resolved: Device = resolveDevice(d === 'pc' || d === 'ta' || d === 'mo' ? d : detectDevice())
  const raw = q.s
  const parsed = typeof raw === 'string' ? parseInt(raw, 10) : NaN
  const rawMode = typeof q.mode === 'string' ? q.mode : null
  const legacy = legacyStudioTarget(resolved, Number.isFinite(parsed) && parsed >= 1 && parsed <= SCREEN_COUNT ? parsed : 1, rawMode)
  const n = legacy.n
  // lang은 선택 항목: 없으면 ko, en/ja/zh만 인정한다(그 외 값은 ko로 본다).
  const l = q.lang
  const lang0: Lang = l === 'en' || l === 'ja' || l === 'zh' ? l : 'ko'
  // 정식 형태: s는 n의 10진 표기, device는 해석된 값과 일치해야 한다.
  // 스튜디오 기존 주소는 모드 주소가 정식 형태다 (예: s=8 → s=8&mode=background).
  const rawArticle = q.article
  const article = typeof rawArticle === 'string' && hubItemBySlug(rawArticle) ? rawArticle : null
  const valid = d === resolved && typeof raw === 'string' && String(parsed) === raw && parsed === n && rawMode === legacy.mode
  return { device: resolved, n, lang: lang0, article, mode: legacy.mode, valid, removed: Number.isFinite(parsed) && (parsed !== n || rawMode !== legacy.mode) }
}

// 현재 언어를 유지한 쿼리. ko는 기본값이라 URL에 쓰지 않는다.
function serviceQuery(s: number, d: Device, l: Lang = lang.value, article: string | null = null, mode: string | null = null): Record<string, string> {
  const q: Record<string, string> = { s: String(s), device: d }
  if (l !== 'ko') q.lang = l
  if (article && hubItemBySlug(article)) q.article = article
  if (mode) q.mode = mode
  return q
}
function currentArticle(): string | null {
  const article = route.query.article
  return typeof article === 'string' && hubItemBySlug(article) ? article : null
}

// 쿼리 → 상태 동기화. 쿼리가 없거나 비정식 형태면 정식 URL로 교체한다
// (교체 후 watcher가 다시 동기화한다 — replace는 히스토리를 안 쌓는다).
// 단, 이전에 유효한 화면이 있었는데 쿼리만 비었다면(진입 직후 trailing slash
// 정리로 쿼리가 떨어진 경우) 그 화면으로 복원한다.
// 주의: 진입 직후 라우터가 아직 초기 내비게이션을 정리 중이라 쿼리가 비어 보일
// 수 있다 — 이때는 바로 교체하지 않고(진짜 쿼리가 뒤늦게 도착하면 덮어쓴다),
// 잠시 뒤에도 여전히 비어 있을 때만 정식 URL로 교체한다.
let canonicalizeTimer: ReturnType<typeof setTimeout> | null = null
function scheduleCanonicalize() {
  if (canonicalizeTimer) return
  canonicalizeTimer = setTimeout(() => {
    canonicalizeTimer = null
    const { valid } = readQuery()
    if (!valid && !lastGood.value) {
      void router.replace({ path: '/service', query: serviceQuery(screenN.value, device.value, lang.value, currentArticle(), studioMode.value) })
    }
  }, 1000)
}

function syncFromRoute() {
  syncWorkspaceFlag(route.query.ws)
  const { device: d, n, lang: l, article, mode, valid, removed } = readQuery()
  if (valid || removed) {
    lastGood.value = { device: d, n, lang: l, article, mode }
    device.value = d
    screenN.value = n
    lang.value = l
    studioMode.value = mode
    if (removed) void router.replace({ path: '/service', query: serviceQuery(n, d, l, article, mode) })
  } else if (lastGood.value) {
    const g = lastGood.value
    device.value = resolveDevice(g.device)
    screenN.value = g.n
    lang.value = g.lang
    studioMode.value = g.mode
    void router.replace({ path: '/service', query: serviceQuery(g.n, g.device, g.lang, g.article, g.mode) })
  } else {
    device.value = d
    screenN.value = n
    lang.value = l
    studioMode.value = mode
    scheduleCanonicalize()
  }
  nextTick(() => { applyScale(); enhanceScreen(); void applyLang() })
  // 비동기 화면(블로킹보드 등)은 늦게 그려져 주입 요소가 지워질 수 있어 한 번 더 보강한다
  setTimeout(() => enhanceScreen(), 500)
  setTimeout(() => enhanceScreen(), 1500)
  setTimeout(() => enhanceScreen(), 2500)
  setTimeout(() => enhanceScreen(), 3500)
  setTimeout(() => enhanceScreen(), 7000)
}

// 둘러보기(비로그인) 상태 (Cha 2026-12-20 B8): 랜딩에서 고른 화면으로 바로 이동하고,
// 크레딧이 필요한 순간(생성)에만 가입을 부른다. 가입하면 하던 화면으로 돌아간다.
const GUEST_KEY = 'xconda-guest'
const GUEST_RETURN_KEY = 'xconda-guest-return'
function isGuest(): boolean {
  try { return import.meta.client && sessionStorage.getItem(GUEST_KEY) === '1' } catch { return false }
}
function setGuest(on: boolean) {
  try { if (on) sessionStorage.setItem(GUEST_KEY, '1'); else { sessionStorage.removeItem(GUEST_KEY) } } catch { /* noop */ }
}
// 워크스페이스 소속 여부 (Cha 2026-12-20): 소속이 없는 사람이 워크스페이스(45)를 누르면
// 빈 화면 대신 이용 신청(46)으로 보낸다. 둘러보기(비로그인)도 소속 없음이다.
// 미리보기: 주소에 ?ws=none 을 붙이면 소속 없음, ?ws=on 이면 되돌린다.
const WS_KEY = 'xconda-workspace'
const WS_SCREEN = 45
const WS_APPLY_SCREEN = 46
function hasWorkspace(): boolean {
  if (isGuest()) return false
  try { return localStorage.getItem(WS_KEY) !== 'none' } catch { return true }
}
function syncWorkspaceFlag(v: unknown) {
  try {
    if (v === 'none') localStorage.setItem(WS_KEY, 'none')
    else if (v === 'on') localStorage.removeItem(WS_KEY)
  } catch { /* noop */ }
}
function goTo(rawN: number, article: string | null = null, mode: string | null = null) {
  if (rawN === WS_SCREEN && !hasWorkspace()) {
    rawN = WS_APPLY_SCREEN
    toast(t('아직 소속된 워크스페이스가 없어요. 이용 신청부터 해 주세요.'))
  }
  const legacy = legacyStudioTarget(device.value, rawN, mode)
  const n = legacy.n
  if (n === screenN.value && article === currentArticle() && legacy.mode === studioMode.value) return
  void router.push({ path: '/service', query: serviceQuery(n, device.value, lang.value, article, legacy.mode) })
}
// 같은 화면 안에서 모드만 바꾼다 (화면 재마운트 없이 주소만 모드 주소로).
function setStudioMode(mode: string) {
  studioMode.value = mode
  void router.replace({ path: '/service', query: serviceQuery(screenN.value, device.value, lang.value, currentArticle(), mode) })
}
// 허브는 서비스 안 화면으로 만들지 않는다 (정책 제49조, Cha 결정 2026-12-12).
// 가이드·도움말 진입점은 외부 허브를 새 창으로 연다.
function openGuide(_slug: string) {
  window.open('https://hub.xconda.ai', '_blank', 'noopener')
}

function switchDevice(d: Device) {
  if (d === device.value) return
  switcherOpen.value = false
  try { sessionStorage.setItem(DEVICE_PICKED_KEY, d) } catch { /* noop */ }
  // 화면 번호는 기기 공통이라 같은 번호로 이동한다.
  const owner = studioModeOwner(studioMode.value)
  const target = owner
    ? (d === 'mo' ? (owner.mode.moScreen ?? owner.def.moScreen) : (owner.mode.screen ?? owner.def.screen))
    : removedHomeTarget(d, screenN.value)
  void router.push({ path: '/service', query: serviceQuery(target, d, lang.value, currentArticle(), studioMode.value) })
}

function switchLang(l: Lang) {
  langSwitcherOpen.value = false
  if (l === lang.value) return
  void router.replace({ path: '/service', query: serviceQuery(screenN.value, device.value, l, currentArticle(), studioMode.value) })
}

// 1208 뷰어와 같은 CSS zoom 스케일링: 프레임 너비에 뷰포트 너비를 맞춘다.
// zoom은 transform과 달리 레이아웃 자체가 축소돼서 높이 보정이 필요 없고
// sticky(모달 카드) 동작도 깨지지 않는다. 모바일 390px 프레임은 390px 뷰포트에
// 딱 맞으므로 scale 1 유지.
function applyScale() {
  // 반응형 정본 (Cha 2026-12-19): 1440 프레임을 zoom으로 축소하지 않는다.
  // 화면 너비는 뷰포트 100%, 내부 레이아웃은 CSS 미디어쿼리로 접힌다.
  const screen = stageRef.value?.querySelector<HTMLElement>('.screen')
  if (!screen) return
  screen.style.removeProperty('width')
  screen.style.setProperty('zoom', '1')
}

// 사이드바 카테고리 합병 (Cha 2026-12-16): 인물·공간 준비 → 이미지,
// 보드 → 스튜디오. 화면 파일마다 고치지 않고 셸 공통 변환 한 곳에서
// 전 화면(PC·태블릿 사이드바/가로 스트립, MCP 사이드바)에 적용한다.
// 툴 항목은 옮기기만 하고 없애지 않는다.
const SIDEBAR_CATEGORIES = [
  '홈', '스튜디오', '인물·공간 준비', '보드', '연출 — 둘 중 하나',
  '연출 — 둘 중 하나를 골라요', '이미지', '영상', '오디오', '오디오 · 커뮤니티', '커뮤니티', 'MCP',
]
function sidebarCategoryKey(el: HTMLElement): string {
  if (!['P', 'SPAN', 'DIV'].includes(el.tagName)) return ''
  if (el.querySelector('a, button, input')) return ''
  const text = normalizeKey(el.textContent || '')
  if (!text) return ''
  return SIDEBAR_CATEGORIES.find(key =>
    labelsFor(key).some(label => normalizeKey(label) === text)) || ''
}
function isSidebarTool(el: HTMLElement): boolean {
  return el.tagName === 'A' || el.tagName === 'BUTTON'
    || !!el.querySelector(':scope > a, :scope > button')
}
// IA 트리 (Cha 2026-12-17, IA v0.9): 프로젝트 최상위, 스튜디오는
// 이미지 3 · 영상 3 = 화면 6개, 단계(준비·제작·다듬기) 표기. 오디오 분류 없음.
// 항목이 1개뿐인 그룹(커뮤니티)은 접지 않고 바로 표시한다(개수·화살표 없음).
type SidebarItem = { label: string, screen?: number, tool?: string, mode?: string }
const SIDEBAR_IA: ({ top: SidebarItem } | { head: string, visible: number, items: SidebarItem[] })[] = [
  { top: { label: '프로젝트', screen: 18 } },
  { head: '스튜디오', visible: 0, items: [] },
  { head: '이미지', visible: 3, items: [
    { label: '준비·시트', screen: 7, mode: 'character' },
    { label: '제작·이미지 생성', screen: 10, mode: 'generate' },
    { label: '다듬기·이미지 다듬기', screen: 12, mode: 'face-swap' },
  ] },
  { head: '영상', visible: 4, items: [
    { label: '플렉스보드', screen: 41, mode: 'flex' },
    { label: '블로킹보드', screen: 42, mode: 'blocking' },
    { label: '제작·영상', screen: 13, mode: 'general' },
    { label: '다듬기', screen: 16, mode: 'cine-grade' },
  ] },
  { top: { label: '라이브러리', screen: 19 } },
  { head: '커뮤니티', visible: 1, items: [
    { label: '밈', screen: 22 },
  ] },
]
function mergeSidebarCategories(screen: HTMLElement) {
  screen.querySelectorAll<HTMLElement>('aside, nav').forEach((container) => {
    if (container.dataset.sidebarMerged) return
    const links = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="#screen"], a[href^="#mo-"]')]
    if (links.length < 3) return
    // 내비게이션 사이드바만: 카테고리 제목이 있는 컨테이너 (모바일 하단 내비 제외)
    const children = [...container.children] as HTMLElement[]
    const heads = children.filter(el => sidebarCategoryKey(el))
    if (!heads.length) return
    const prefix = (links[0]!.getAttribute('href') || '').match(/^#(?:screen-ta-|screen-|mo-)/)?.[0]
      || (device.value === 'ta' ? '#screen-ta-' : device.value === 'mo' ? '#mo-' : '#screen-')
    const headTpl = heads[0]! // heads.length 확인 후
    const toolTpl = children.find(el => isSidebarTool(el) && el.tagName === 'A')
      || children.find(el => isSidebarTool(el))
    const projectCount = children
      .find(el => normalizeKey(el.textContent || '').startsWith('프로젝트'))
      ?.textContent?.match(/\d+/)?.[0]
    const makeHead = (label: string, visible: number) => {
      const el = document.createElement('p')
      el.className = headTpl.className
      el.textContent = label
      el.dataset.sideVisible = String(visible)
      if (label === '스튜디오') el.classList.add('service-side-studio')
      return el
    }
    const makeItem = (item: SidebarItem, top = false) => {
      const el = document.createElement('a')
      el.className = toolTpl?.className || ''
      el.href = item.screen ? `${prefix}${String(item.screen).padStart(2, '0')}` : '#'
      if (item.tool) el.dataset.opTool = item.tool
      if (item.mode && item.screen) {
        const targetScreen = item.screen
        const targetMode = item.mode
        el.addEventListener('click', (e) => { e.preventDefault(); goTo(targetScreen, null, targetMode) })
      }
      el.classList.add('service-side-item')
      if (top) el.classList.add('service-side-top')
      el.innerHTML = item.label === '프로젝트' && projectCount
        ? `프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">${projectCount}</span>`
        : item.label
      return el
    }
    const nodes: HTMLElement[] = []
    SIDEBAR_IA.forEach((section) => {
      if ('top' in section) nodes.push(makeItem(section.top, true))
      else {
        nodes.push(makeHead(section.head, section.visible))
        section.items.forEach(item => nodes.push(makeItem(item)))
      }
    })
    // 기존 카테고리·툴은 IA 노드로 교체하고, 검색 입력·스페이서·접기 버튼은 유지한다
    const removable = children.filter(el =>
      sidebarCategoryKey(el)
      || isSidebarTool(el))
    const anchor = children.find(el => !removable.includes(el)
      && !el.classList.contains('service-sidebar-search')
      && el.tagName !== 'INPUT')
    removable.forEach(el => el.remove())
    if (anchor) anchor.before(...nodes)
    else container.append(...nodes)
    container.dataset.sidebarMerged = '1'
    if (container.tagName === 'NAV') container.classList.add('service-ia-strip')
    container.querySelectorAll<HTMLElement>('[data-op-tool]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault()
        openStudioTool(screen, el.dataset.opTool || '', el.textContent?.trim() || '')
      })
    })
  })
}

// 프리뷰에 전용 화면이 없는 툴: 운영 레포 페이지(app/pages/studio/*.vue,
// app/pages/seedaudio/studio.vue)의 구조(왼쪽 작업 패널·오른쪽 결과)와
// 라벨(i18n ko_KR)을 가져와 공통 패널로 재구현한다. 계산 로직은 복사하지 않는다.
type OpField = { label: string, kind: 'upload' | 'select' | 'text' | 'textarea' | 'chips', hint?: string, options?: string[] }
const OPERATING_TOOLS: Record<string, { desc: string, fields: OpField[] }> = {
  'face-swap': { desc: '원본 이미지의 얼굴을 다른 얼굴로 교체하세요. 브러시로 교체할 얼굴의 영역을 선택한 뒤, 새로운 얼굴 이미지를 업로드하면 얼굴이 교체됩니다.', fields: [
    { label: '모델', kind: 'select' },
    { label: '원본 이미지', kind: 'upload', hint: '교체하고자 하는 영역을 브러시로 색칠' },
    { label: '교체할 이미지', kind: 'upload' },
  ] },
  'expression': { desc: '이미지 속 캐릭터의 표정을 자유롭게 변경하세요. 카메라 조건(시점, 샷, 앵글)을 활용해 이미지 속 인물의 표정을 자유롭게 변경할 수 있습니다.', fields: [
    { label: '원본 이미지', kind: 'upload' },
    { label: '프롬프트', kind: 'textarea' },
    { label: '카메라 시점/ 위치 (선택 사항)', kind: 'chips' },
    { label: '샷 크기/ 촬영 거리', kind: 'chips' },
    { label: '카메라 앵글/ 높이', kind: 'chips' },
  ] },
  'cloth-swap': { desc: '교체할 의상 영역을 브러시로 선택한 뒤, 참조 의상 이미지를 업로드하면 AI가 의상을 교체합니다.', fields: [
    { label: '원본 이미지', kind: 'upload', hint: '교체할 의상 영역을 브러시로 칠하세요.' },
    { label: '참조 의상', kind: 'upload' },
  ] },
  'upscale': { desc: '저해상도 이미지를 4K 화질로 변환하세요. AI가 디테일을 높여, 더 선명하고 또렷한 결과물을 만듭니다.', fields: [
    { label: '모델', kind: 'select' },
    { label: '원본 이미지', kind: 'upload' },
    { label: '보정 모델', kind: 'select' },
    { label: '보정 기준', kind: 'select' },
    { label: '결과물 형식', kind: 'select' },
    { label: '얼굴 보정', kind: 'chips' },
    { label: '변형 정도', kind: 'chips' },
  ] },
  'cine-grade': { desc: '참조할 영화 스틸 이미지를 업로드하면 AI가 색보정, 대비, 분위기를 당신의 사진에 즉시 적용합니다.', fields: [
    { label: '내 사진', kind: 'upload', hint: '편집할 사진 업로드' },
    { label: '참조할 영화 스틸', kind: 'upload', hint: '참조할 사진 업로드' },
  ] },
  'background-blend': { desc: '인물과 배경을 하나의 이미지로 자연스럽게 합성하여 시네마틱한 분위기를 연출합니다.', fields: [
    { label: '인물 이미지 업로드', kind: 'upload' },
    { label: '배경 이미지 업로드', kind: 'upload' },
    { label: '프롬프트', kind: 'textarea' },
  ] },
  'auto-angle': { desc: '이미지 한 장으로 최대 34개의 카메라 앵글을 자동으로 생성하세요.', fields: [
    { label: '원본 이미지', kind: 'upload' },
    { label: '카메라 앵글', kind: 'chips', hint: '전체 선택 / 전체 해제' },
  ] },
  'spin-angle': { desc: '원을 그려 카메라 위치를 지정하고 화살표로 방향을 표시하세요. AI가 해당 시점의 이미지를 생성합니다.', fields: [
    { label: '원본 이미지', kind: 'upload', hint: '시작하려면 이미지를 업로드하세요.' },
    { label: '원 = 카메라 · 화살표 = 방향', kind: 'chips', options: ['원', '화살표', '지우기', '새 이미지'] },
  ] },
  'arw-view': { desc: '이미지를 업로드한 뒤, 화살표를 그려 원하는 시점을 지정하면 AI가 해당 시점의 장면을 생성합니다.', fields: [
    { label: '원본 이미지', kind: 'upload', hint: '시작하려면 이미지를 업로드하세요.' },
  ] },
  'directors-cut': { desc: '이미지 엔진과 감독/아트 스타일을 선택한 뒤 시나리오를 작성하세요. AI가 9컷 스토리보드를 생성합니다.', fields: [
    { label: '이미지 엔진 선택', kind: 'chips' },
    { label: '연도', kind: 'text' },
    { label: '장소', kind: 'text' },
    { label: '시나리오', kind: 'textarea', hint: '시나리오 입력.' },
    { label: '감독 스타일', kind: 'chips' },
    { label: '아트 스타일', kind: 'chips' },
    { label: '제품/ 모델 이미지 (선택 사항)', kind: 'upload', hint: '제품 · 모델' },
  ] },
  'art-director': { desc: 'AI가 얼굴, 의상, 배경의 일관성을 유지하는 9컷 시네마틱 스토리보드를 생성합니다.', fields: [
    { label: '이미지 엔진 선택', kind: 'chips' },
    { label: '시나리오', kind: 'textarea', hint: '시나리오 입력.' },
    { label: '배경 이미지', kind: 'upload', hint: '배경 이미지를 업로드하면 모든 컷에서 건축 구조, 가구, 조명, 소품 배치가 동일하게 유지됩니다.' },
    { label: '배역 이름', kind: 'text' },
    { label: '얼굴 ID', kind: 'upload' },
    { label: '의상 참조', kind: 'upload' },
  ] },
  'scene-snap': { desc: '참조 이미지를 업로드하면 AI가 이를 분석해 6개의 키프레임으로 구성된 시네마틱 스토리보드를 생성합니다.', fields: [
    { label: '참조 이미지', kind: 'upload' },
  ] },
  'youtube-ref': { desc: '영상 링크를 붙여넣으면 AI가 영상의 비주얼 스타일을 분석해 9컷 시네마틱 스토리보드를 생성합니다.', fields: [
    { label: '유튜브 주소', kind: 'text' },
    { label: '인물 레퍼런스 (선택 사항)', kind: 'upload', hint: '신체/ 의상 · 얼굴' },
  ] },
  'drct-seq': { desc: '키프레임을 업로드해 캐릭터를 고정하고 시놉시스를 작성하면 AI가 하나의 이야기로 이어지는 8컷을 생성합니다.', fields: [
    { label: '키프레임', kind: 'upload', hint: '시작하려면 키프레임을 업로드하세요.' },
    { label: '시놉시스 (선택 사항)', kind: 'textarea', hint: '스토리, 분위기, 배경을 작성하세요.' },
    { label: '연출 노트', kind: 'textarea', hint: '다음 장면은 시네마틱한 긴장감을 강조해 연출하세요.' },
  ] },
  'video-upscale': { desc: '영상의 해상도를 최대 4K까지 높입니다. 만든 영상을 고르거나 직접 올리세요.', fields: [
    { label: '원본 영상', kind: 'upload' },
    { label: '목표 해상도', kind: 'chips' },
    { label: '프레임률', kind: 'select' },
    { label: '장면', kind: 'select' },
    { label: '비트레이트', kind: 'select' },
    { label: '색심도', kind: 'chips' },
  ] },
  'lipsync': { desc: '영상과 오디오 파일을 업로드하면 AI가 음성에 맞춰 입 모양을 자동으로 동기화합니다.', fields: [
    { label: '원본 영상', kind: 'upload' },
    { label: '오디오', kind: 'upload' },
  ] },
  'bgm': { desc: '영상의 분위기에 맞는 배경음악을 만들어요. 만든 음악은 립싱크 결과와 라이브러리에서 바로 쓸 수 있어요.', fields: [
    { label: '원본 영상 (선택 사항)', kind: 'upload', hint: '영상을 넣으면 장면 분위기를 읽어요' },
    { label: '분위기', kind: 'chips', options: ['잔잔한', '긴장감', '밝은', '웅장한'] },
    { label: '길이', kind: 'chips', options: ['15초', '30초', '1분'] },
    { label: '프롬프트', kind: 'textarea', hint: '원하는 악기와 분위기를 적어 주세요' },
  ] },
  'seed-audio': { desc: '시드오디오 스튜디오', fields: [
    { label: '스튜디오 설정', kind: 'select' },
    { label: '목소리', kind: 'select' },
    { label: '길이', kind: 'chips' },
  ] },
}
const TOOL_KO_LABEL: Record<string, string> = {
  'face-swap': '얼굴 교체', 'expression': '표정 변환', 'cloth-swap': '의상 교체',
  'upscale': '업스케일러', 'cine-grade': '시네그레이드', 'background-blend': '이미지 블렌더',
  'auto-angle': '자동 각도', 'spin-angle': '스핀 앵글', 'arw-view': '화살표 뷰',
  'directors-cut': '디렉터스 컷', 'art-director': '아트 디렉터', 'scene-snap': '씬 스냅',
  'youtube-ref': '유튜브 레퍼런스', 'drct-seq': '디렉터 시퀀스',
  'video-upscale': '영상 업스케일러', 'lipsync': '립싱크', 'bgm': '배경음악 생성',
}
// 도구 진입은 소속 6화면의 모드로 연다 (다른 화면 소속이면 그 화면으로 이동).
function openStudioTool(screen: HTMLElement, toolKey: string, label: string) {
  const modeId = toolKey === 'upscale' ? 'upscale-image' : toolKey === 'video-upscale' ? 'upscale-video' : toolKey
  const owner = studioModeOwner(modeId)
  if (!owner) { openOperatingTool(screen, toolKey, label); return }
  const current = studioScreenFor(device.value, screenN.value)
  if (current?.id === owner.def.id) { selectStudioMode(screen, owner.def, owner.mode); return }
  const target = device.value === 'mo' ? (owner.mode.moScreen ?? owner.def.moScreen) : (owner.mode.screen ?? owner.def.screen)
  goTo(target, null, owner.mode.id)
}

// 결과 액션은 프로젝트로 보내기 중심 (Cha 2026-12-17): 툴로 보내는 버튼은
// 전부 빼고, 결과가 있을 때만 프로젝트로 보내기(강조)·커뮤니티에 올리기를 보여준다.
const RESULT_ACTIONS = ['프로젝트로 보내기', '커뮤니티에 올리기']
function resultActionBar(screen: HTMLElement) {
  const bar = document.createElement('div')
  bar.className = 'service-result-actions'
  bar.setAttribute('aria-label', '결과 액션')
  RESULT_ACTIONS.forEach((label, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'service-result-next-btn' + (i === 0 ? ' is-primary' : '')
    b.textContent = label
    b.dataset.resultAction = label
    b.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation()
      if (label === '이 레퍼런스로 다음 컷') goTo(13, null, 'general')
      else if (label === '프로젝트로 보내기') openUiuxScreen(screen, 'project', 0)
      else if (label === '커뮤니티에 올리기') openUiuxScreen(screen, 'share', 0)
      else if (label === '업스케일') goTo(16, null, 'upscale-video')
      else if (label === '수정하기') goTo(13, null, 'general')
    })
    bar.appendChild(b)
  })
  return bar
}
function resultActionHtml() {
  return `<div class="service-result-actions" aria-label="결과 액션">${RESULT_ACTIONS.map((label, i) => `<button type="button" class="service-result-next-btn${i === 0 ? ' is-primary' : ''}" data-result-action="${label}">${label}</button>`).join('')}</div>`
}
function setUnderPanelInert(screen: HTMLElement, on: boolean) {
  // 셸 헤더는 패널 위에도 보이게 (Cha 2026-12-17): 모바일 화면은 헤더가
  // 래퍼 div 안에 있어 래퍼째 숨기면 헤더까지 사라진다 (mo9·10·27).
  // 헤더를 품은 래퍼는 헤더만 남기고 형제 요소만 숨긴다.
  const apply = (el: HTMLElement) => {
    if (el.classList.contains('service-op-tool') || el.classList.contains('service-common-header') || el.tagName === 'HEADER') return
    if (on && el.querySelector('header') && el.children.length) {
      ;[...el.children].forEach((c) => apply(c as HTMLElement))
      return
    }
    if (on) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); el.dataset.underPanel = '1'; el.style.visibility = 'hidden' }
    else if (el.dataset.underPanel) { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); delete el.dataset.underPanel; el.style.removeProperty('visibility') }
    if (!on) [...el.children].forEach((c) => apply(c as HTMLElement))
  }
  ;[...screen.children].forEach((child) => apply(child as HTMLElement))
}
function openOperatingTool(screen: HTMLElement, key: string, label: string) {
  const spec = OPERATING_TOOLS[key]
  if (!spec) return
  screen.querySelector('.service-op-tool')?.remove()
  // 작업 화면 하나로 통일 (Cha 2026-12-17): 왼쪽 레퍼런스 슬롯,
  // 가운데 프롬프트·선택지·견적·승인, 오른쪽 결과 고정.
  // 도구마다 다른 것은 레퍼런스 슬롯 개수·이름과 프롬프트 아래 선택지뿐이다.
  const fieldHtml = spec.fields.map((f, i) => {
    const control = f.kind === 'upload'
      ? '<button type="button" class="service-op-upload">파일 올리기 · 라이브러리에서 고르기</button>'
      : f.kind === 'textarea'
        ? `<textarea rows="3" placeholder="${f.hint || ''}"></textarea>`
        : f.kind === 'text'
          ? `<input type="text" placeholder="${f.hint || ''}">`
          : f.kind === 'chips'
            ? `<div class="service-op-chips">${(f.options || ['기본']).map(o => `<button type="button">${o}</button>`).join('')}</div>`
            : '<button type="button" class="service-op-select">고르기 ▾</button>'
    return `<label class="service-op-field" data-op-index="${i}"><span>${f.label}</span>${control}${f.kind !== 'textarea' && f.kind !== 'text' && f.hint ? `<small>${f.hint}</small>` : ''}</label>`
  })
  const refHtml = spec.fields.map((f, i) => f.kind === 'upload' ? fieldHtml[i] : '').join('')
  // 프롬프트가 먼저, 도구별 추가 기능(선택지)은 그 아래에만 붙는다.
  const promptOrder = spec.fields.map((f, i) => ({ f, i })).filter(x => x.f.kind !== 'upload')
    .sort((a, b) => (a.f.kind === 'textarea' ? 0 : 1) - (b.f.kind === 'textarea' ? 0 : 1))
  const promptHtml = promptOrder.map(x => fieldHtml[x.i]).join('')
  const overlay = document.createElement('div')
  overlay.className = 'service-op-tool'
  // 도구 패널은 페이지로 (Cha 2026-12-17): 딤 위 카드가 아니라 전체 페이지로 연다.
  overlay.innerHTML = `
    <div class="service-op-card" role="region" aria-label="${label}">
      <div class="service-op-head"><button type="button" class="service-op-close" aria-label="돌아가기">← 돌아가기</button><h2>${label}</h2><span class="service-op-head-spacer"></span></div>
      <p class="service-op-desc">${spec.desc}</p>
      <div class="service-op-body">
        <section class="service-op-ref" aria-label="레퍼런스">
          <p class="service-op-col-label">레퍼런스</p>
          ${refHtml || '<p class="service-op-col-empty">레퍼런스 없이 만들 수 있어요</p>'}
        </section>
        <section class="service-op-panel" aria-label="프롬프트">
          <p class="service-op-col-label">프롬프트</p>
          ${promptHtml || '<p class="service-op-col-empty">추가 입력 없이 생성해요</p>'}
          <p class="service-op-quote">개인 지갑에서 차감 · 개인 라이브러리 자동 저장 · 프로젝트 연결은 선택 · 청구는 여유 구간 포함 실제 생성 길이 기준</p>
          <button type="button" class="service-op-cta">생성하기</button>
        </section>
        <section class="service-op-result" aria-label="결과">
          <p class="service-op-col-label">결과</p>
          <p class="service-project-area-empty">아직 결과가 없습니다</p><div data-op-actions></div>
        </section>
      </div>
    </div>`
  overlay.dataset.opTool = key
  // 스튜디오 6화면 모드 도구면 패널 안에도 모드 탭을 둔다 (화면 이동 없이 전환).
  const owner = STUDIO_SCREENS.flatMap(d => d.modes.map(m => ({ def: d, mode: m }))).find(x => x.mode.tool === key)
  const def = owner?.def
  const mode = owner?.mode
  if (def && mode) {
    const card = overlay.querySelector('.service-op-card')
    card?.prepend(buildStudioModeBar(screen, def, mode.id))
  }
  // 생성 버튼은 조용히 죽어 있으면 안 된다 (Cha 2026-12-17 "버튼 안눌러짐"):
  // 조건이 안 맞으면 무엇이 필요한지 안내하고, 맞으면 견적 확인→생성→결과 목업이 돈다.
  const fieldEls = [...overlay.querySelectorAll<HTMLElement>('.service-op-field')]
  fieldEls.forEach((fieldEl) => {
    const specField = spec.fields[Number(fieldEl.dataset.opIndex)]
    if (!specField) return
    fieldEl.dataset.opKind = specField.kind
    fieldEl.dataset.opLabel = specField.label
    const uploadBtn = fieldEl.querySelector<HTMLButtonElement>('.service-op-upload')
    uploadBtn?.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation()
      const filled = fieldEl.dataset.filled === '1'
      fieldEl.dataset.filled = filled ? '' : '1'
      uploadBtn.textContent = filled ? '파일 올리기 · 라이브러리에서 고르기' : `선택됨 · ${specField.label} 샘플 파일`
      uploadBtn.classList.toggle('service-selected', !filled)
      fieldEl.classList.remove('service-op-missing')
      toast(filled ? `${specField.label} 선택을 해제했어요` : `${specField.label} 파일을 골랐어요`)
    })
    const selectBtn = fieldEl.querySelector<HTMLButtonElement>('.service-op-select')
    selectBtn?.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation()
      fieldEl.dataset.filled = '1'
      selectBtn.textContent = '기본값 선택됨 ▾'
      selectBtn.classList.add('service-selected')
      toast(`${specField.label} 기본값을 골랐어요`)
    })
    fieldEl.querySelectorAll<HTMLButtonElement>('.service-op-chips button').forEach((chip) => {
      chip.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation()
        fieldEl.querySelectorAll('.service-op-chips button').forEach(b => b.classList.remove('service-selected'))
        chip.classList.add('service-selected')
        fieldEl.dataset.filled = '1'
      })
    })
  })
  overlay.querySelector<HTMLButtonElement>('.service-op-cta')?.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation()
    const missing = fieldEls.filter((fieldEl) => {
      const specField = spec.fields[Number(fieldEl.dataset.opIndex)]
      if (!specField || /선택\s*사항/.test(specField.label)) return false
      if (specField.kind === 'upload') return fieldEl.dataset.filled !== '1'
      if (specField.kind === 'text' || specField.kind === 'textarea') {
        const input = fieldEl.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea')
        return !input?.value.trim()
      }
      return false
    })
    fieldEls.forEach(f => f.classList.toggle('service-op-missing', missing.includes(f)))
    if (missing.length) {
      const names = missing.map(f => f.dataset.opLabel).join(', ')
      toast(`${names}부터 채워 주세요. 그래야 생성할 수 있어요`)
      missing[0]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    openShellDialog({
      title: '비용 확인',
      desc: '견적은 여유 구간을 포함한 실제 생성 길이 기준이에요. 개인 지갑에서 차감되고 개인 라이브러리에 자동 저장돼요. 프로젝트 연결은 선택이에요. 프로토타입이라 실제로 차감되지는 않아요.',
      confirmLabel: '생성하기', danger: false, input: null,
      onConfirm: () => {
        const empty = overlay.querySelector<HTMLElement>('.service-project-area-empty')
        if (empty) empty.textContent = '생성하고 있어요…'
        generatingToast('생성하고 있어요', '생성이 완료됐어요')
        setTimeout(() => {
          if (empty) empty.textContent = '결과가 준비됐어요'
          const host = overlay.querySelector('[data-op-actions]')
          if (host && !host.children.length) host.appendChild(resultActionBar(screen))
        }, 1500)
      },
    })
  })
  overlay.addEventListener('click', (e) => {
    const t = e.target as HTMLElement
    if (t.closest('.service-op-close')) {
      overlay.remove()
      setUnderPanelInert(screen, false)
      // 돌아가면 기본 모드(생성·일반·다듬기 첫 탭)로 주소와 탭을 되돌린다.
      const base = def?.modes.find(m => m.screen || m.moScreen) || def?.modes[0]
      if (def && mode && base && base.id !== mode.id) {
        setStudioMode(base.id)
        refreshStudioModeBars(screen, def, base.id)
      }
    }
  })
  screen.append(overlay)
  setUnderPanelInert(screen, true)
}

// 스튜디오 6화면 모드 탭 (Cha 2026-12-17): 이미지 다듬기·영상 다듬기(오디오 탭 포함)는 탭,
// 영상 만들기는 프롬프트 패널 연출 선택지, 시트·보드는 모드 탭으로 화면을 바꾼다.
function studioModeLabel(mode: StudioMode): string {
  return lang.value === 'ko' ? mode.label : mode.en
}
function buildStudioModeBar(screen: HTMLElement, def: StudioScreen, activeId: string | null): HTMLElement {
  const bar = document.createElement('nav')
  bar.className = 'service-studio-modes'
  bar.dataset.studioScreen = def.id
  bar.dataset.activeMode = activeId || ''
  bar.setAttribute('aria-label', def.id === 'video' ? '연출 선택' : `${def.label || def.stage} 모드`)
  if (def.id === 'video') {
    const label = document.createElement('span')
    label.className = 'service-studio-modes-label'
    label.textContent = t('연출')
    bar.appendChild(label)
  }
  def.modes.forEach((mode) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'service-studio-mode' + (mode.id === activeId ? ' is-on' : '')
    b.dataset.mode = mode.id
    b.setAttribute('aria-pressed', String(mode.id === activeId))
    b.textContent = studioModeLabel(mode)
    b.addEventListener('click', (e) => {
      e.preventDefault()
      e.stopPropagation()
      selectStudioMode(screen, def, mode)
    })
    bar.appendChild(b)
  })
  return bar
}
function refreshStudioModeBars(screen: HTMLElement, def: StudioScreen, activeId: string) {
  screen.querySelectorAll<HTMLElement>(`.service-studio-modes[data-studio-screen="${def.id}"]`).forEach((bar) => {
    bar.dataset.activeMode = activeId
    bar.querySelectorAll<HTMLElement>('.service-studio-mode').forEach((b) => {
      const on = b.dataset.mode === activeId
      b.classList.toggle('is-on', on)
      b.setAttribute('aria-pressed', String(on))
    })
  })
}
function selectStudioMode(screen: HTMLElement, def: StudioScreen, mode: StudioMode) {
  const target = device.value === 'mo' ? mode.moScreen : mode.screen
  if (target && target !== screenN.value) {
    goTo(target, null, mode.id)
    return
  }
  if (mode.tool) {
    setStudioMode(mode.id)
    screen.dataset.studioOpened = `${def.id}:${mode.id}`
    openOperatingTool(screen, mode.tool, studioModeLabel(mode))
    refreshStudioModeBars(screen, def, mode.id)
    return
  }
  screen.querySelector('.service-op-tool')?.remove()
  setUnderPanelInert(screen, false)
  setStudioMode(mode.id)
  refreshStudioModeBars(screen, def, mode.id)
}
function ensureStudioModes(screen: HTMLElement) {
  const def = studioScreenFor(device.value, screenN.value)
  if (!def) return
  const owner = studioModeOwner(studioMode.value)
  const byScreen = def.modes.find(m => (device.value === 'mo' ? m.moScreen : m.screen) === screenN.value)
  const active = owner?.def.id === def.id ? owner.mode : (byScreen || def.modes[0]!)
  const existing = screen.querySelector<HTMLElement>(`.service-studio-modes[data-studio-screen="${def.id}"]:not(.service-op-tool .service-studio-modes)`)
  if (!existing || existing.dataset.activeMode !== active.id) {
    existing?.remove()
    const bar = buildStudioModeBar(screen, def, active.id)
    if (def.id === 'video') {
      // 연출 선택지는 프롬프트 패널 안에 둔다 (IA v0.7).
      const promptLabel = [...screen.querySelectorAll<HTMLElement>('p, span')]
        .find(p => ['프롬프트', '장면 설명'].includes(normalizeKey(p.textContent || '')) && !p.closest('.service-op-tool'))
      const row = promptLabel?.parentElement
      if (row) row.before(bar)
      else screen.querySelector('main')?.prepend(bar)
    } else {
      const header = screen.querySelector<HTMLElement>('.service-common-header, header')
      if (header?.parentElement) header.after(bar)
      else screen.prepend(bar)
    }
  }
  // 모드 딥링크·메뉴 진입: 도구 모드면 같은 화면에서 패널을 연다.
  // 한 번 연 뒤에는 닫아도 다시 열지 않는다 (돌아가기 존중).
  const toolMode = owner?.def.id === def.id && owner.mode.tool ? owner.mode : null
  const openKey = toolMode ? `${def.id}:${toolMode.id}` : ''
  if (toolMode?.tool && screen.dataset.studioOpened !== openKey
    && !screen.querySelector(`.service-op-tool[data-op-tool="${toolMode.tool}"]`)) {
    screen.dataset.studioOpened = openKey
    openOperatingTool(screen, toolMode.tool, studioModeLabel(toolMode))
  }
}

// 사이드바 위계: 카테고리명 아래에 툴 이름이 들어간다 (Cha 2026-12-16).
// 카테고리 뒤 항목에 들여쓰기 클래스를 붙여 제목/하위 항목을 구분한다.
function tagSidebarHierarchy(screen: HTMLElement) {
  screen.querySelectorAll<HTMLElement>('aside').forEach((aside) => {
    let inCategory = false
    ;[...aside.children].forEach((el) => {
      const node = el as HTMLElement
      if (sidebarCategoryKey(node)) {
        inCategory = true
        node.classList.add('service-side-cat')
      } else if (node.classList.contains('service-side-top')) {
        inCategory = false
      } else if (inCategory && isSidebarTool(node)) {
        node.classList.add('service-side-tool')
      }
    })
  })
}

// 사이드바 공통 (Cha 2026-12-16): 접기 버튼 + 카테고리별 핵심 2개만 남기고
// 나머지는 더보기로 접는다. 화면 파일마다 고치지 않고 셸 한 곳에서 적용한다.
function setupSidebar(screen: HTMLElement) {
  // 태블릿 가로 스트립(nav)도 같은 카테고리·더보기 규칙을 따른다 (접기 버튼만 제외)
  screen.querySelectorAll<HTMLElement>('aside, nav').forEach((aside) => {
    if (aside.dataset.shellSidebar) return
    const navLinks = aside.querySelectorAll('a[href^="#screen"], a[href^="#mo-"]').length
    if (navLinks < 3) return
    aside.dataset.shellSidebar = '1'
    // 접힘 레일용 첫 글자
    ;[...aside.children].forEach((el) => {
      const node = el as HTMLElement
      const text = (node.textContent || '').trim()
      if (text && (node.tagName === 'A' || node.tagName === 'BUTTON')) node.dataset.initial = text.slice(0, 1)
    })
    // 카테고리별 더보기: 기본 핵심 2개만 노출. 합쳐진 카테고리와 영상은
    // mergeSidebarCategories가 정한 개수(스튜디오 3·이미지 4·영상 1)를 따른다.
    let tools: HTMLElement[] = []
    let visibleLimit = 2
    const flush = () => {
      if (tools.length > visibleLimit) {
        const extras = tools.slice(visibleLimit)
        extras.forEach((el) => { el.dataset.moreHidden = '1'; el.hidden = true })
        const more = document.createElement('button')
        more.type = 'button'
        more.className = 'service-side-more'
        more.textContent = '더보기 ▾'
        more.setAttribute('aria-expanded', 'false')
        more.addEventListener('click', () => {
          const open = more.getAttribute('aria-expanded') !== 'true'
          more.setAttribute('aria-expanded', String(open))
          more.textContent = open ? '닫기 ▴' : '더보기 ▾'
          extras.forEach((el) => { el.hidden = !open; el.dataset.moreOpen = open ? '1' : '' })
        })
        tools[tools.length - 1]!.after(more)
      }
      tools = []
    }
    let inCategory = false
    ;[...aside.children].forEach((el) => {
      const node = el as HTMLElement
      if (sidebarCategoryKey(node)) {
        flush()
        inCategory = true
        visibleLimit = Number(node.dataset.sideVisible) || 2
      } else if (node.classList.contains('service-side-top')) {
        flush()
        inCategory = false
      } else if (inCategory && isSidebarTool(node)) tools.push(node)
    })
    flush()
    // 접기 버튼 삭제 (Cha 2026-12-16): 사이드바는 항상 펼친 상태
  })
}

// 도구 화면 배치 (Cha 2026-12-16): 왼쪽=작업 패널, 오른쪽=결과.
// 프로젝트 선행 선택은 필요 없다 (Cha 2026-12-17): 바로 생성 화면으로 들어가고,
// 프로젝트 연결은 선택, 기본 저장은 개인 라이브러리 자동 저장이다.
const TOOL_TITLE = /이미지 생성|영상 생성|오디오|립싱크|조직 결제 보류/
function setupToolLayout(screen: HTMLElement) {
  const title = screen.dataset.title || ''
  if (!TOOL_TITLE.test(title)) return
  if (screen.querySelector('.service-project-area')) return
  // 결과(생성 기록)와 작업 패널(모델·프롬프트)이 나란히 있는 컨테이너 찾기
  // forEach 콜백 안에서 대입하므로 TS가 null로 좁히지 않게 단언으로 선언한다
  let layout = null as HTMLElement | null
  let panel = null as HTMLElement | null
  let results = null as HTMLElement | null
  screen.querySelectorAll<HTMLElement>('div').forEach((div) => {
    if (layout || div.children.length < 2) return
    const kids = [...div.children] as HTMLElement[]
    const p = kids.find(k => k.querySelector('textarea') && /프롬프트/.test(k.textContent || ''))
    const r = kids.find(k => k !== p && /생성 기록|결과/.test(k.textContent || ''))
    if (p && r) { layout = div; panel = p; results = r }
  })
  const main = screen.querySelector<HTMLElement>('main')
  const anchor = layout || main
  if (!anchor) return
  if (layout && panel && results) {
    layout.classList.add('service-tool-layout')
    panel.classList.add('service-tool-panel')
    results.classList.add('service-tool-results')
    // 전 도구 3열 통일 (Cha 확정 2026-12-19): 왼쪽 레퍼런스 / 가운데
    // 프롬프트·견적·생성 / 오른쪽 결과. 왼쪽 메뉴 사이드바 없음(헤더 이동).
    if (device.value !== 'mo' && !layout.querySelector('.service-tool-refcol')) {
      const refCol = document.createElement('div')
      refCol.className = 'service-tool-refcol'
      const head = document.createElement('p')
      head.className = 'service-tool-refcol-head'
      head.textContent = '레퍼런스'
      refCol.appendChild(head)
      const isRefBlock = (el: HTMLElement) => {
        if (el.querySelector('textarea, select')) return false
        const t = (el.textContent || '').trim()
        if (/^(모델|Seedance|Seedream|GPT Image|FLUX)/.test(t)) return false
        return /참조 이미지|레퍼런스 입력|라이브러리에서 가져오기|@Image\d+/.test(t)
          && !/프롬프트/.test(t.split('참조')[0]!.slice(-30))
      }
      ;[...panel.children].forEach((child) => {
        const el = child as HTMLElement
        if (isRefBlock(el)) refCol.appendChild(el)
      })
      // 패널 안쪽 한 단계 더: 참조 영역이 래퍼 안에 있으면 그 블록만 옮긴다
      if (refCol.children.length === 1) {
        panel.querySelectorAll<HTMLElement>(':scope > div > div').forEach((el) => {
          if (isRefBlock(el) && !el.querySelector('textarea')) refCol.appendChild(el)
        })
      }
      if (refCol.children.length > 1) layout.insertBefore(refCol, panel)
    }
    // 오른쪽은 프로젝트 영역으로 단순하게 (Cha 2026-12-16): 생성 기록 카드 목록 제거,
    // 프로젝트 이름과 결과 썸네일만 남긴다.
    if (!results.querySelector('.service-project-area')) {
      // 결과 썸네일만 (로고·워터마크 제외), 영상은 포스터를 쓴다 (UX F1 2026-12-20)
      const thumbs = [
        ...[...results.querySelectorAll('video[poster]')].map(v => v.getAttribute('poster') || ''),
        ...[...results.querySelectorAll('img')].map(img => img.getAttribute('src') || ''),
      ]
        .filter(src => src && !/xconda-logo|logo/i.test(src))
        .filter((src, i, arr) => arr.indexOf(src) === i)
        .slice(0, 6)
      results.innerHTML = `
        <div class="service-project-area">
          ${thumbs.length ? `<div class="service-project-thumbs">${thumbs.map(src => `<img src="${src}" alt="결과 썸네일" />`).join('')}</div>${resultActionHtml()}` : '<p class="service-project-area-empty">아직 결과가 없습니다</p>'}
        </div>`
    }
  }
}

// 액션 과다 정리 (Cha 2026-12-16): 버튼이 한 컨테이너에 12개 넘게 몰린
// 그룹(레이어 칩·필터 등)은 핵심 8개만 남기고 나머지는 더보기로 접는다.
// 기능은 없애지 않고, 화면별 수정 없이 공통 규칙으로만 적용한다.
function collapseActionGroups(screen: HTMLElement) {
  // 홈 작품 카드 아래 더보기 삭제 (Cha 2026-12-16): 카드 그룹을 접지 않는다
  if (screenN.value === 1) return
  screen.querySelectorAll<HTMLElement>('div').forEach((box) => {
    if (box.dataset.actionCollapsed) return
    if (box.closest('aside, nav, header, footer, .service-footer-nav')) return
    if (box.querySelector(':scope > .service-top-flex')) return
    const actions = [...box.children].filter((el): el is HTMLElement =>
      (el.tagName === 'BUTTON' || el.tagName === 'A') && !(el as HTMLElement).hidden)
    if (actions.length <= 12) return
    box.dataset.actionCollapsed = '1'
    const extras = actions.slice(8)
    extras.forEach((el) => { el.hidden = true; el.style.display = 'none' })
    const more = document.createElement('button')
    more.type = 'button'
    more.className = 'service-action-more'
    more.textContent = `더보기 ${extras.length}개 ▾`
    more.setAttribute('aria-expanded', 'false')
    more.addEventListener('click', () => {
      const open = more.getAttribute('aria-expanded') !== 'true'
      more.setAttribute('aria-expanded', String(open))
      more.textContent = open ? '닫기 ▴' : `더보기 ${extras.length}개 ▾`
      extras.forEach((el) => { el.hidden = !open; el.style.display = open ? '' : 'none' })
    })
    box.append(more)
  })
  // 반복 카드 그룹(결과·기록·에셋 목록): 카드가 9개 넘고 버튼이 40개 넘으면
  // 앞 4개만 남기고 나머지는 더보기로 접는다.
  screen.querySelectorAll<HTMLElement>('div, section').forEach((box) => {
    if (box.dataset.actionCollapsed) return
    if (box.closest('aside, nav, header, footer, .service-footer-nav')) return
    const kids = [...box.children].filter((el): el is HTMLElement => !(el as HTMLElement).hidden)
    if (kids.length < 9) return
    const withAction = kids.filter(el => el.querySelector('button, a[href]'))
    if (withAction.length < kids.length * 0.2) return
    const total = box.querySelectorAll('button, a[href]').length
    if (total <= 40) return
    box.dataset.actionCollapsed = '1'
    const extras = kids.slice(kids.length >= 20 ? 24 : 4)
    extras.forEach((el) => { el.hidden = true; el.style.display = 'none' })
    const more = document.createElement('button')
    more.type = 'button'
    more.className = 'service-action-more'
    more.textContent = `더보기 ${extras.length}개 ▾`
    more.setAttribute('aria-expanded', 'false')
    more.addEventListener('click', () => {
      const open = more.getAttribute('aria-expanded') !== 'true'
      more.setAttribute('aria-expanded', String(open))
      more.textContent = open ? '닫기 ▴' : `더보기 ${extras.length}개 ▾`
      extras.forEach((el) => { el.hidden = !open; el.style.display = open ? '' : 'none' })
    })
    box.append(more)
  })
  // 카드 안 액션 과다(기록·에셋 카드 등): 핵심 3개만 남기고 더보기로 접는다.
  screen.querySelectorAll<HTMLElement>('article, [data-slot="card"]').forEach((card) => {
    if (card.dataset.actionCollapsed) return
    const actions = [...card.querySelectorAll<HTMLElement>('button, a[href]')]
      .filter(el => !el.hidden && !el.closest('aside, nav, header, .service-ref-zone') && !el.classList.contains('x-ref-slot'))
    if (actions.length <= 5) return
    card.dataset.actionCollapsed = '1'
    const extras = actions.slice(3)
    extras.forEach((el) => { el.hidden = true; el.style.display = 'none' })
    const more = document.createElement('button')
    more.type = 'button'
    more.className = 'service-action-more'
    more.textContent = `더보기 ${extras.length}개 ▾`
    more.setAttribute('aria-expanded', 'false')
    more.addEventListener('click', () => {
      const open = more.getAttribute('aria-expanded') !== 'true'
      more.setAttribute('aria-expanded', String(open))
      more.textContent = open ? '닫기 ▴' : `더보기 ${extras.length}개 ▾`
      extras.forEach((el) => { el.hidden = !open; el.style.display = open ? '' : 'none' })
    })
    card.append(more)
  })
}


// 공통 정리 (Cha 2026-12-16 11장 지적): 헤더·사이드바·버튼·참조 영역·시작 카드를
// 화면 파일이 아니라 셸 공통 규칙 한 곳에서 전 화면에 적용한다.
function applyCommonFixes(screen: HTMLElement) {
  // 홈 작품 카드 더보기 삭제 + 생성 패널 접기 삭제 + 사이드바 접기 삭제
  screen.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    const label = normalizeKey(el.textContent || '')
    if (screenN.value === 1 && /^더보기 \d+개/.test(label)) { el.remove(); return }
    // 결과 액션(프로젝트로 보내기·커뮤니티에 올리기)과 중복, 결과 전에도 떠 있던 공유 버튼 제거
    if (label === '커뮤니티에 공유하기') { el.remove(); return }
    if (el.closest('aside') && (label.includes('메뉴 접기') || label === '« 접기' || label === '접기')) { el.remove(); return }
    if (!el.closest('aside, header, nav') && /^(접기|접기 [▴^])$/.test(label)) el.remove()
  })
  screen.querySelectorAll('aside.service-aside-collapsed').forEach(el => el.classList.remove('service-aside-collapsed'))
  screen.querySelectorAll('.service-side-toggle').forEach(el => el.remove())
  // 헤더 고정: 가이드·허브·MCP 중복 제거, 반복 텍스트 제거, 더보기 제거
  const first = screen.firstElementChild as HTMLElement | null
  const header = (first?.tagName === 'HEADER' ? first : first?.querySelector<HTMLElement>('header')) || first
  if (header && device.value !== 'mo') {
    const seen = new Set<string>()
    header.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
      if (el.closest('.service-account-menu, .service-topnav-panel')) return
      const label = normalizeKey(el.textContent || '')
      if (/(가이드허브|허브가이드){2,}/.test(label.replace(/\s/g, ''))) { el.remove(); return }
      for (const key of ['가이드', '허브', 'MCP']) {
        if (labelsFor(key).includes(label)) {
          if (seen.has(key)) el.remove()
          else seen.add(key)
        }
      }
      if (labelsFor('더보기').includes(label)) el.remove()
    })
  }
  // 참조 이미지 영역: 이미지 넣는 곳으로 보이게 점선 영역 + 버튼 강조
  screen.querySelectorAll<HTMLElement>('p, span').forEach((el) => {
    if (normalizeKey(el.textContent || '') !== '참조 이미지') return
    const zone = el.closest('div')?.parentElement as HTMLElement | null
    if (zone && !zone.classList.contains('service-ref-zone')) zone.classList.add('service-ref-zone')
  })
  screen.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    const label = normalizeKey(el.textContent || '')
    if (/^\+ @Image\d+ 선택$/.test(label)) el.classList.add('service-ref-slot-btn')
    if (label.includes('라이브러리에서 가져오기')) el.classList.add('service-ref-import-btn')
    if (/^(Seedream|GPT Image|Nano|Imagen|FLUX)/.test(label)) el.classList.add('service-model-btn')
  })
  // 모델 아래 중복 안내(참조 이미지 N장까지)는 참조 영역 제목과 겹쳐 숨긴다
  screen.querySelectorAll<HTMLElement>('p').forEach((el) => {
    if (/^참조 이미지 \d+장까지$/.test(normalizeKey(el.textContent || ''))) el.style.display = 'none'
  })
  // 어떻게 시작할까요: 단계 행과 카드 그리드에 공통 클래스
  screen.querySelectorAll<HTMLElement>('h1').forEach((h1) => {
    if (!normalizeKey(h1.textContent || '').includes('어떻게 시작할까요')) return
    const main = h1.closest('main') as HTMLElement | null
    if (!main) return
    main.classList.add('service-start')
    main.querySelectorAll<HTMLElement>('div').forEach((div) => {
      const text = normalizeKey(div.textContent || '')
      if (text.startsWith('1대본') && text.includes('영상으로 보내기') && div.children.length >= 8) div.classList.add('service-start-steps')
      if (div.classList.contains('grid') && text.includes('Flex Board') && text.includes('Blocking Board')) div.classList.add('service-start-grid')
    })
  })
}

// ---- 앱 셸 보강: 푸터 하단 붙임 + 모바일 AI 제작 버튼 ----
// 화면 컴포넌트는 건드리지 않고, 마운트된 DOM에 서비스 동작만 얹는다. 멱등하게
// 만들어 화면 전환·리사이즈·클릭 뒤 재렌더링 때마다 다시 불러도 안전하다.
function enhanceScreen() {
  const stage = stageRef.value
  const screen = stage?.querySelector<HTMLElement>('.screen')
  if (!stage || !screen) return
  // 화면 루트의 인라인 height:890px·overflow:hidden을 인라인으로 덮는다
  // (CSS 우선순위 강제 없이 셸 스크롤을 확보하기 위함).
  screen.style.margin = '0 auto'
  screen.style.height = '100%'
  screen.style.overflowY = 'auto'
  screen.style.overflowX = 'hidden'
  wrapFooter(screen)
  ensureFooterNav(screen)
  if (device.value === 'mo') {
    hideMobileAiDuplicates(screen)
    watchMobileHeader(screen)
  }
  // 네비게이션 통합 (Cha 2026-12-16): 가능한 항목은 상단 네비게이션에 다 넣고
  // 사이드바는 꺼내지 않는다. 모바일은 햄버거 메뉴에 같은 항목을 넣는다.
  // 헤더는 기기 무관 공통 헤더 하나 (2026-12-19): 모바일도 화면 자체 헤더를
  // 쓰지 않고 같은 셸 헤더의 축약 구성을 쓴다.
  removeSidebar(screen)
  buildTopNav(screen, ensureCommonHeader(screen))
  ensureMobileMenu(screen) // 좁은 폭에서만 보이는 햄버거 (CSS로 표시 제어)
  foldMoreTools(screen)
  ensureLogoHome(screen)
  remapRemovedHomeLinks(screen)
  screen.querySelectorAll<HTMLAnchorElement>('a[href$="-12"]').forEach(a => { if (/이미지 도구/.test(a.textContent || '')) a.href = a.href.replace(/-12$/, '-10') })
  groupHeader(screen)
  setupToolLayout(screen)
  ensureStudioModes(screen)
  ensureOrgBillingNotice(screen)
  ensureDeductionLine(screen)
  ensureUiuxEntries(screen)
  // 더보기 삭제 (Cha 2026-12-16): 액션 그룹을 더보기로 접지 않는다
  applyCommonFixes(screen)
  ensureLandmarksAndTitle(screen)
  applyMobileMotion(screen)
  updateNavOffset(screen)
  syncHeaderOffset(screen)
  hasHelpButton.value = [...screen.querySelectorAll('button')].some((btn) => {
    const label = normalizeKey(btn.getAttribute('aria-label') || '')
    return labelsFor('사용법').includes(label) || normalizeKey(btn.textContent || '') === '?'
  })
  // 맥락 버튼이 전부 같은 AI 패널을 연다는 것을 툴팁으로 드러낸다.
  screen.querySelectorAll('a, button').forEach((el) => {
    const label = normalizeKey(el.textContent || '')
    if (label === 'AI 제작 맡기기' || label.startsWith('AI 제작 맡기기 ')) {
      if (!el.getAttribute('title')) el.setAttribute('title', '같은 AI 패널에서 열려요')
    }
  })
}

// 셸 헤더 아래 경계 (Cha 2026-12-17 "여기 헤더 없어짐"): 도구 패널
// (.service-op-tool, fixed)이 헤더를 덮지 않게 실제 헤더 하단을 CSS 변수로 넘긴다.
// 화면 zoom·기기별 헤더 높이 차이는 실측 rect가 흡수한다.
function syncHeaderOffset(screen: HTMLElement) {
  const root = rootRef.value
  if (!root) return
  const header = [...screen.querySelectorAll<HTMLElement>('header')]
    .find(el => el.getBoundingClientRect().height > 0 && getComputedStyle(el).display !== 'none')
  const bottom = header ? Math.max(0, Math.round(header.getBoundingClientRect().bottom)) : 56
  root.style.setProperty('--service-header-bottom', `${bottom}px`)
}

// 기기 전환 버튼이 고정된 하단 내비의 가운데 항목을 가리지 않게 내비 높이만큼
// 위로 올린다. 화면이 뷰포트 높이를 꽉 채울 때(zoom 1)만.
function updateNavOffset(screen: HTMLElement) {
  const root = rootRef.value
  if (!root) return
  const nav = device.value === 'mo'
    ? screen.querySelector<HTMLElement>('nav[class*="border-t"]')
    : null
  const zoom = parseFloat(screen.style.zoom || '1') || 1
  const h = nav && zoom >= 0.99 ? nav.getBoundingClientRect().height : 0
  root.style.setProperty('--service-nav-h', `${Math.round(h)}px`)
}

// 법적 푸터(이용약관·개인정보·사업자등록번호 블록)를 감싸서 margin-top:auto로
// 하단에 붙인다 (항상 떠 있는 게 아니라 콘텐츠 끝에 위치).
// 푸터가 없는 화면(대부분의 도구 화면)은 그대로 둔다.
function wrapFooter(screen: HTMLElement) {
  if (screen.querySelector('.service-footer-wrap')) return
  // 푸터가 있을 수 있는 컨테이너 후보: 화면 자체(모바일은 래퍼 div),
  // 그리고 태블릿처럼 내부 스크롤 영역 안에 푸터가 든 경우 그 영역.
  const containers: HTMLElement[] = []
  // 내부 스크롤 영역을 먼저 본다 — 화면 자체를 후보로 보면 스크롤 영역 전체를
  // 푸터로 오인할 수 있다.
  screen.querySelectorAll<HTMLElement>(':scope > :is(div, main)[class*="overflow-y-auto"]').forEach((el) => containers.push(el))
  if (device.value === 'mo') {
    const first = screen.firstElementChild as HTMLElement | null
    if (first && first.tagName === 'DIV' && first.querySelector('header')) containers.push(first)
  }
  containers.push(screen)
  screen.querySelectorAll<HTMLElement>(':scope > :is(div, main)[class*="overflow-y-auto"]').forEach((el) => containers.push(el))
  for (const container of containers) {
    if (tryWrapFooterTail(screen, container)) return
  }
}

function tryWrapFooterTail(screen: HTMLElement, container: HTMLElement): boolean {
  const children = [...container.children] as HTMLElement[]
  const start = children.findIndex((el) => el.textContent?.includes('이용약관'))
  // 화면 전체(첫 자식)가 푸터일 수는 없다. 도구 화면 래퍼(display:contents)는
  // 헤더·본문·푸터를 다 품어 이용약관이 섞이고 높이가 0이라 푸터로 오인돼
  // 본문이 통째로 삭제됐다 (s11 이미지 결과 편집, 2026-12-19).
  if (start <= 0 || start < children.length - 3) return false
  const tail = children.slice(start)
  if (tail.some((el) => el.querySelector('header, aside, [data-tool]'))) return false
  // 스크롤 영역 자체는 푸터가 아니다.
  if ((tail[0]?.className || '').includes('overflow-y-auto')) return false
  // 본문(main)을 품은 컨테이너는 푸터가 아니다: 공통 푸터가 스크롤 main 안에
  // 붙은 화면(시트 7·8·9 등)은 컨테이너 텍스트에 이용약관·사업자 정보가 섞여
  // 본문 전체가 푸터로 오인·삭제됐다 (axe landmark-one-main/region 잔여 2건).
  if (tail.some((el) => el.tagName === 'MAIN' || el.querySelector('main'))) return false
  const tailText = tail.map((el) => el.textContent || '').join(' ')
  // 가입 동의 문구처럼 본문 속 이용약관 언급을 푸터로 오인하지 않게
  // 회사 정보(사업자등록번호·주식회사 큐브베리)가 함께 있을 때만 법적 푸터로 본다.
  const isLegalFooter = tailText.includes('사업자등록번호') || tailText.includes('주식회사 큐브베리')
  if (!isLegalFooter) return false
  // 푸터가 화면 대부분을 차지하면 감지 오류로 보고 건너뛴다.
  const zoom = parseFloat(screen.style.zoom || '1') || 1
  const tailH = tail.reduce((sum, el) => sum + el.getBoundingClientRect().height, 0) / zoom
  if (tailH > screen.clientHeight * 0.4) return false
  const wrap = document.createElement('div')
  wrap.className = 'service-footer-wrap'
  container.insertBefore(wrap, tail[0] ?? null)
  tail.forEach((el) => wrap.appendChild(el))
  return true
}




// 남은 UIUX 화면 (Cha 2026-12-16): 공유·프로젝트 상세·Workspace 하위·결과 저장/공유를
// 공통 전체 화면 패널 한 곳에서 만든다. 화면 파일마다 만들지 않는다.
type UiuxKind = 'share' | 'project' | 'workspace' | 'result-save' | 'image-tools' | 'personal-wallet'
const UIUX_TABS: Record<UiuxKind, { title: string, desc: string, tabs: [string, string][] }> = {
  share: { title: '공유', desc: '링크를 받은 사람만 볼 수 있어요. 공유 상태는 언제든 바꿀 수 있어요.', tabs: [
    ['링크 공유', '<p class="service-uiux-line">공유 상태 <strong>링크 있는 사람만</strong></p><div class="service-uiux-row"><input readonly value="https://www.xconda.ai/share/division0-cut1"><button type="button" class="service-uiux-btn" data-uiux-copy>링크 복사</button></div><div class="service-uiux-chips"><button type="button" class="is-on">링크 있는 사람만</button><button type="button">비공개</button><button type="button">커뮤니티 공개</button></div>'],
    ['프로젝트에 공유', '<p class="service-uiux-line">팀 공유 결과는 프로젝트 출력물에 저장돼요.</p><div class="service-uiux-list"><button type="button">연3 가족 SUV 광고 · 조직 프로젝트</button><button type="button">개인 프로젝트</button></div>'],
  ] },
  project: { title: '프로젝트 상세', desc: '개인 프로젝트와 조직 프로젝트를 함께 보여요. 조직이 없어도 개인 프로젝트를 만들 수 있어요.', tabs: [
    ['상세', '<p class="service-uiux-line"><span class="service-uiux-badge">개인</span> 연3 가족 SUV 광고</p><div class="service-uiux-grid"><div><strong>최근 출력물</strong><span>영상 12 · 이미지 34</span></div><div><strong>저장 위치</strong><span>프로젝트 출력물</span></div><div><strong>공유 상태</strong><span>팀 공유</span></div></div>'],
    ['예산', '<p class="service-uiux-line">프로젝트 예산 <strong>✦ 12,000</strong> · 사용 ✦ 4,380 · 남은 예산 ✦ 7,620</p><div class="service-uiux-bar"><i style="width:36%"></i></div><p class="service-uiux-note">생성 전에 차감 대상과 예상 크레딧을 한 줄로 보여 줘요.</p>'],
    ['멤버', '<div class="service-uiux-list"><span>나 · 소유자</span><span>팀원 · 편집 가능</span><span>팀원 · 보기만</span></div><button type="button" class="service-uiux-btn">멤버 초대</button>'],
    ['출력물', '<div class="service-uiux-grid"><div><strong>영상 컷 1</strong><span>프로젝트 출력물 · 팀 공유</span></div><div><strong>캐릭터 시트</strong><span>라이브러리 · 비공개</span></div><div><strong>배경 시트</strong><span>라이브러리 · 비공개</span></div></div>'],
  ] },
  workspace: { title: 'Workspace', desc: '조직 멤버·설정·사용량·결제를 한곳에서 봐요.', tabs: [
    ['멤버', '<div class="service-uiux-list"><span>소유자 1명</span><span>관리자 2명</span><span>멤버 8명</span></div><button type="button" class="service-uiux-btn">멤버 초대</button>'],
    ['설정', '<div class="service-uiux-list"><span>조직 이름</span><span>기본 저장 위치 · 프로젝트 출력물</span><span>로그인 유지 · 자동 연장</span></div>'],
    ['사용량', '<p class="service-uiux-line">이번 달 사용 <strong>✦ 18,240</strong></p><div class="service-uiux-bar"><i style="width:46%"></i></div><p class="service-uiux-note">조직 지갑 사용량이에요.</p>'],
    ['감사 로그', '<div class="service-uiux-list"><span>멤버 초대 · 오늘</span><span>크레딧 배분 · 어제</span><span>프로젝트 공유 상태 변경 · 어제</span></div>'],
    ['결제', '<p class="service-uiux-line">조직 결제는 준비 중이에요. 조직 소유자만 결제할 수 있고, 관리자는 결제 상태만 볼 수 있어요.</p><button type="button" class="service-uiux-btn" disabled>조직 결제 (준비 중)</button>'],
    ['운영자 콘솔', '<div class="service-uiux-list"><span>상담 신청 승인 대기</span><span>조직 검색</span><span>크레딧 발행·회수</span><span>환불 기록</span></div><p class="service-uiux-note">관리자 화면과 분리해 권한 있는 운영자만 봐요.</p>'],
  ] },
  'result-save': { title: '저장·공유', desc: '결과 저장 위치와 공유 상태를 확인해요.', tabs: [
    ['저장·공유', '<p class="service-uiux-line">저장 위치 <strong>프로젝트 출력물</strong> · 공유 상태 <strong>팀 공유</strong></p><button type="button" class="service-uiux-btn" data-uiux-open="share">공유하기</button>'],
  ] },
  'personal-wallet': { title: '개인 지갑', desc: '내 크레딧 사용량과 잔액만 보여요.', tabs: [
    ['사용량·잔액', '<div class="service-wallet-grid"><div><span>남은 크레딧</span><strong>' + CREDIT_BALANCE_LABEL + '</strong></div><div><span>이번 달 사용</span><strong>✦ 18,240</strong></div></div><div class="service-uiux-bar"><i style="width:26%"></i></div><p class="service-uiux-note">이번 달 사용한 크레딧과 지금 남은 크레딧이에요.</p><div data-verify-slot></div><div class="service-uiux-actions" data-verify-actions><button type="button" class="service-uiux-btn" data-uiux-pricing>요금제 보기</button></div>'],
  ] },
  'image-tools': { title: '이미지 도구', desc: '이미지 생성 안에서 캐릭터·배경 시트와 함께 골라요.', tabs: [
    ['도구', '<div class="service-uiux-grid" data-uiux-tools></div>'],
  ] },
}
function openUiuxScreen(screen: HTMLElement, kind: UiuxKind, tab = 0) {
  screen.querySelector('.service-uiux-screen')?.remove()
  const spec = UIUX_TABS[kind]
  const el = document.createElement('section')
  el.className = 'service-shell-screen service-uiux-screen'
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', spec.title)
  el.innerHTML = `<div class="service-shell-screen-inner service-uiux-inner">
    <button type="button" class="service-shell-screen-close" aria-label="닫기">✕</button>
    <h2 class="x-h1">${spec.title}</h2><p class="service-shell-screen-desc x-subtitle">${spec.desc}</p>
    ${spec.tabs.length > 1 ? `<div class="service-uiux-tabs" role="tablist">${spec.tabs.map(([label], i) => `<button type="button" role="tab" aria-selected="${i === tab}" class="${i === tab ? 'is-on' : ''}" data-uiux-tab="${i}">${label}</button>`).join('')}</div>` : ''}
    <div class="service-uiux-body">${spec.tabs[tab]?.[1] ?? ''}</div></div>`
  // 인증하기는 개인 지갑 화면에만, 인증 완료 후에는 숨긴다 (Cha 2026-12-19)
  const verifySlot = el.querySelector('[data-verify-slot]')
  if (verifySlot) {
    let verified = false
    try { verified = localStorage.getItem('xconda-verified') === '1' } catch { /* 무시 */ }
    verifySlot.innerHTML = verified
      ? '<p class="service-uiux-note">인증 완료 · 이용 제한이 풀렸어요.</p>'
      : '<p class="service-uiux-note">신규 가입 인증 보상(500 크레딧)은 2026년 11월 29일부터 일시 중단됐어요. 재개되면 따로 알려 드려요.</p>'
    // 버튼은 한 줄 액션 영역에 간격을 두고 나란히 (2026-12-20 간격 검수)
    if (!verified) el.querySelector('[data-verify-actions]')?.insertAdjacentHTML('afterbegin', '<button type="button" class="service-uiux-btn" data-uiux-verify>인증하기</button>')
  }
  const toolsHost = el.querySelector('[data-uiux-tools]')
  if (toolsHost) {
    ;([['얼굴 바꾸기','face-swap'],['표정 변환','expression'],['의상 바꾸기','cloth-swap'],['이미지 업스케일','upscale'],['색보정','cine-grade'],['이미지 블렌드','background-blend'],['자동 앵글','auto-angle'],['스핀 앵글','spin-angle'],['화살표 시점','arw-view']] as [string, string][]).forEach(([label, key]) => {
      const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<strong>${label}</strong>`
      b.addEventListener('click', () => { el.remove(); openStudioTool(screen, key, label) })
      toolsHost.appendChild(b)
    })
  }
  el.addEventListener('click', (e) => {
    const t = e.target as HTMLElement
    if (t.closest('.service-shell-screen-close')) { el.remove(); return }
    const tabBtn = t.closest<HTMLElement>('[data-uiux-tab]')
    if (tabBtn) { openUiuxScreen(screen, kind, Number(tabBtn.dataset.uiuxTab)); return }
    const openBtn = t.closest<HTMLElement>('[data-uiux-open]')
    if (openBtn) { openUiuxScreen(screen, openBtn.dataset.uiuxOpen as UiuxKind); return }
    if (t.closest('[data-uiux-verify]')) {
      try { localStorage.setItem('xconda-verified', '1') } catch { /* 무시 */ }
      openUiuxScreen(screen, kind, tab); return
    }
    if (t.closest('[data-uiux-pricing]')) { el.remove(); location.hash = device.value === 'mo' ? '#mo-20' : device.value === 'ta' ? '#screen-ta-20' : '#screen-20'; return }
    if (t.closest('[data-uiux-copy]')) { (t.closest('[data-uiux-copy]') as HTMLElement).textContent = '복사됨'; return }
    const chip = t.closest<HTMLElement>('.service-uiux-chips button')
    if (chip) { chip.parentElement?.querySelectorAll('button').forEach(b => b.classList.remove('is-on')); chip.classList.add('is-on') }
  })
  screen.appendChild(el)
}
// 보조 액션 줄은 상단 탭 줄과 겹치지 않게 결과 영역에 둔다
// (Cha 2026-12-17 "탭 줄은 하나로 통일"). 상단에는 화면 모드 탭만 남긴다.
function uiuxActionBar(screen: HTMLElement, items: [string, UiuxKind, number?][], place: 'result' | 'top' = 'result') {
  if (screen.querySelector('.service-uiux-bar-actions')) return
  const bar = document.createElement('div'); bar.className = 'service-uiux-bar-actions'
  items.forEach(([label, kind, tab]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label
    b.addEventListener('click', () => openUiuxScreen(screen, kind, tab || 0))
    bar.appendChild(b)
  })
  const main = screen.querySelector('main') || screen
  if (place === 'top') {
    // 화면 머리말(.x-page-head) 아래에 둔다 — 제목 위치가 화면마다 같게 (2026-12-20)
    const pageHead = screen.querySelector('.x-page-head')
    const header = screen.querySelector('.service-common-header, header')
    if (pageHead) pageHead.after(bar)
    else if (header && main.contains(header)) header.after(bar); else main.prepend(bar)
    return
  }
  bar.classList.add('is-result')
  const anchor = screen.querySelector<HTMLElement>('[data-community-share], [data-community-upload], .service-result-next-bar')
  if (anchor?.parentElement) { anchor.parentElement.after(bar); return }
  const nextWrap = screen.querySelector('.service-screen-next-wrap')
  if (nextWrap) { nextWrap.before(bar); return }
  const footer = main.querySelector('.service-site-footer, .service-footer-wrap')
  if (footer) footer.before(bar); else main.appendChild(bar)
}
// ⋯ 더보기 메뉴: 자주 쓰지 않는 화면 단위 작업을 머리말 오른쪽 메뉴 하나로 묶는다 (F7)
function uiuxMoreMenu(screen: HTMLElement, items: [string, UiuxKind, number?][]) {
  if (screen.querySelector('.service-uiux-more')) return
  const anchor = screen.querySelector<HTMLElement>('[data-asset-upload]')
  if (!anchor?.parentElement) { uiuxActionBar(screen, items, 'top'); return }
  const wrap = document.createElement('div'); wrap.className = 'service-uiux-more'
  const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'service-uiux-more-btn'
  toggle.setAttribute('aria-label', '프로젝트 작업 더보기'); toggle.setAttribute('aria-haspopup', 'menu'); toggle.setAttribute('aria-expanded', 'false')
  toggle.textContent = '⋯'
  const menu = document.createElement('div'); menu.className = 'service-uiux-more-menu'; menu.setAttribute('role', 'menu'); menu.hidden = true
  const close = () => { menu.hidden = true; toggle.setAttribute('aria-expanded', 'false') }
  items.forEach(([label, kind, tab]) => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.textContent = label
    b.addEventListener('click', () => { close(); openUiuxScreen(screen, kind, tab || 0) })
    menu.appendChild(b)
  })
  toggle.addEventListener('click', (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; toggle.setAttribute('aria-expanded', String(!menu.hidden)) })
  document.addEventListener('click', (e) => { if (!wrap.contains(e.target as Node)) close() })
  wrap.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); toggle.focus() } })
  wrap.append(toggle, menu)
  anchor.after(wrap)
}
// 결과 다음 행동 (Cha 2026-12-17): 영상이 생성되면 결과 카드에서 바로
// 커뮤니티에 올리거나, 업스케일링하거나, 수정으로 이어지게 한다.
// 커뮤니티 공유 버튼 옆에 업스케일링·수정하기를 같은 크기로 붙인다.
function ensureResultNextActions(screen: HTMLElement) {
  const mk = (label: string, tab: number) => {
    const b = document.createElement('button')
    b.type = 'button'; b.className = 'service-result-next-btn'; b.textContent = label
    b.dataset.resultNext = label; b.dataset.bound = '1'
    // 업스케일은 다듬기 업스케일 영상 탭으로, 수정하기는 영상 생성으로 돌아간다.
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); if (tab === 1) goTo(16, null, 'upscale-video'); else goTo(13, null, 'general') })
    return b
  }

  screen.querySelectorAll<HTMLElement>('[data-result-action]').forEach((b) => {
    if (b.dataset.bound) return; b.dataset.bound = '1'
    b.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation()
      const label = b.dataset.resultAction
      if (label === '이 레퍼런스로 다음 컷') goTo(13, null, 'general')
      else if (label === '프로젝트로 보내기') openUiuxScreen(screen, 'project', 0)
      else if (label === '커뮤니티에 올리기') openUiuxScreen(screen, 'share', 0)
      else if (label === '업스케일') goTo(16, null, 'upscale-video')
      else if (label === '수정하기') goTo(13, null, 'general')
    })
  })
  screen.querySelectorAll<HTMLElement>('[data-community-upload]').forEach((b) => {
    if (b.dataset.bound) return; b.dataset.bound = '1'
    b.addEventListener('click', () => openUiuxScreen(screen, 'share', 0))
  })
  screen.querySelectorAll<HTMLElement>('[data-result-next]').forEach((b) => {
    if (b.dataset.bound) return; b.dataset.bound = '1'
    b.addEventListener('click', () => { if (b.dataset.resultNext === '수정하기') goTo(13, null, 'general'); else goTo(16, null, 'upscale-video') })
  })
}
function ensureUiuxEntries(screen: HTMLElement) {
  const n = screenN.value
  ensureResultNextActions(screen)
  // 다음으로 연결 버튼은 뺐다 (Cha 2026-12-17). 결과 액션은 프로젝트로 보내기·커뮤니티에 올리기만.
  // Seed Audio 카드 제거: 메뉴뿐 아니라 오디오 화면 본문 카드까지
  screen.querySelectorAll<HTMLElement>('a, [data-slot="card"], article').forEach((el) => {
    if (/SeedAudio|Seed Audio/.test(el.textContent || '') && el.querySelector('span, strong')) {
      const card = el.closest('a') || el
      if ((card.textContent || '').length < 220) card.remove()
    }
  })
  screen.querySelectorAll<HTMLElement>('p, span').forEach((el) => {
    if (/SeedAudio|Seed Audio/.test(el.textContent || '') && !el.querySelector('a, button')) el.remove()
  })
  if (n === 46) screen.querySelectorAll('aside').forEach(a => ((a as HTMLElement).style.display = 'none'))
  // F7: 상단 3버튼은 머리말 오른쪽 ⋯ 메뉴 하나로 (시선 분산·결과 카드 밀림 해소)
  if ([18, 19, 31].includes(n)) uiuxMoreMenu(screen, [['새 프로젝트 만들기', 'project', 0], ['프로젝트 상세·예산·멤버·출력물', 'project', 0], ['공유하기', 'share', 0]])
  // 워크스페이스(45)는 화면 안 일상/관리 2묶음으로 전환 (Cha 2026-12-17), 탭 바 없음
  if ([39, 11, 8].includes(n)) uiuxActionBar(screen, [['저장 위치·공유 상태', 'result-save', 0], ['공유하기', 'share', 0]])
  if (n === 16) uiuxActionBar(screen, [['저장 위치·공유 상태', 'result-save', 0], ['공유하기', 'share', 0]])
  // 12번은 PC·태블릿만 이미지 도구, 모바일은 요금제라 다이얼로그를 열지 않는다
  if (n === 12 && !screen.dataset.uiuxToolsOpened) { screen.dataset.uiuxToolsOpened = '1'; openUiuxScreen(screen, 'image-tools') }
  // 공유 버튼은 어디서든 공유 화면으로
  screen.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    if (el.dataset.uiuxShare) return
    const label = normalizeKey(el.textContent || '')
    if (/^(공유|공유하기|링크공유)$/.test(label)) {
      el.dataset.uiuxShare = '1'
      el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openUiuxScreen(screen, 'share') }, true)
    }
  })
  // MCP 상단 상태별 이동: 연결 전 소개(43), 연결 후 관리(44)
  const connected = (() => { try { return localStorage.getItem('xconda-mcp-connected') === '1' } catch { return false } })()
  const prefix = device.value === 'mo' ? '#mo-' : device.value === 'ta' ? '#screen-ta-' : '#screen-'
  screen.querySelectorAll<HTMLAnchorElement>('a').forEach((a) => {
    if (normalizeKey(a.textContent || '') === 'MCP') a.href = `${prefix}${connected ? '44' : '43'}`
  })

}

// Q&A·체험 선택 화면 (Cha 2026-12-16 결정표 8·9): 전용 화면이 없어 셸 공통
// 전체 화면 패널로 연다. 체험은 Flex/Blocking 중 고르고, Q&A는 로그인 후 사용.
function openShellScreen(screen: HTMLElement, kind: 'qna' | 'trial') {
  screen.querySelector('.service-shell-screen')?.remove()
  const prefix = device.value === 'mo' ? '#mo-' : device.value === 'ta' ? '#screen-ta-' : '#screen-'
  const el = document.createElement('section')
  el.className = 'service-shell-screen'
  el.setAttribute('role', 'dialog')
  el.setAttribute('aria-modal', 'true')
  el.setAttribute('aria-label', kind === 'qna' ? 'Q&A' : '체험 선택')
  // 허브 Q&A(hub.xconda.ai) 실제 질문·답변을 가져왔다 (Cha 2026-12-16).
  const qa = [
    ['같은 사람 얼굴 사진을 여러 장 넣으면 더 정확해지나요?', '오히려 반대예요. 같은 얼굴 사진이 여러 장이면 특징이 섞여 흐려질 수 있어요. 인물 한 명에 얼굴 이미지 1장이 원칙이에요.'],
    ['Turn은 사진 없이도 쓸 수 있나요?', '네. 앞·왼쪽·오른쪽·뒤 네 칸을 비워 두면 설명만으로 공간을 만들어요. 앞 사진 한 장만 있어도 되고, 있는 방향 사진만 넣어도 돼요.'],
    ['가격에 세금이 포함돼 있나요?', '한국 가격은 부가세 10%가 포함돼 있어요. 한국 밖 가격은 세금이 빠져 있어 결제 때 거주지에 따라 세금이 붙을 수 있고, 최종 금액은 결제 확인 전에 보여 드려요.'],
    ['스킬은 어떻게 설치하나요?', '허브에서 스킬 ZIP을 내려받아 Claude의 Customize > Skills에서 + 를 누르고 Create skill > Upload a skill로 올린 뒤, 목록에 나타나면 켜 주세요. 설정에서 코드 실행이 켜져 있어야 해요.'],
    ['결과가 마음에 안 들면 프롬프트를 처음부터 다시 써야 하나요?', '아니요. 프롬프트 스킬에서 고칠 점을 말하면 편집기의 프롬프트가 바뀌고, 그걸로 다시 생성하면 돼요. 원하는 컷이 될 때까지 반복할 수 있어요.'],
    ['가격이나 약관이 바뀌면 미리 알려 주나요?', '네. 가격 변경은 시행 30일 전에 알리고, 이미 결제한 금액은 옛 가격으로 청구돼요. 약관 변경은 7일 전, 회원에게 불리한 변경은 30일 전에 알려요.'],
    ['실사 촬영본과 AI 영상을 섞을 수 있나요?', '레퍼런스 모드에서 영상을 최대 10개까지 참고로 넣을 수 있어 직접 찍은 촬영본도 쓸 수 있어요. 얼마나 반영되는지는 프롬프트와 촬영본에 따라 달라 짧은 클립으로 먼저 시험해 보세요.'],
    ['이미지와 영상을 한 작업 공간에서 만들 수 있나요?', '네. 한 곳에서 하나의 크레딧 잔액으로 둘 다 만들어요. 캐릭터 시트·키프레임·스토리보드 컷을 만들어 다른 도구로 내보내지 않고 바로 스토리보드와 영상 생성 레퍼런스로 쓸 수 있어요.'],
  ]
  el.innerHTML = kind === 'qna' ? `
    <div class="service-shell-screen-inner">
      <button type="button" class="service-shell-screen-close" aria-label="닫기">✕</button>
      <h2 class="x-h1">Q&A</h2>
      <p class="service-shell-screen-desc x-subtitle">허브(hub.xconda.ai) Q&A에서 가져온 질문이에요. 답을 못 찾으면 상담 신청으로 이어져요.</p>
      ${qa.map(([q, a]) => `<details class="service-qna-item"><summary>${q}</summary><p>${a}</p></details>`).join('')}
      <a class="service-shell-screen-cta" href="${prefix}46">상담 신청하기</a>
    </div>` : `
    <div class="service-shell-screen-inner">
      <button type="button" class="service-shell-screen-close" aria-label="닫기">✕</button>
      <h2 class="x-h1">체험 선택</h2>
      <p class="service-shell-screen-desc x-subtitle">가입 없이 먼저 눌러 볼 수 있어요. 로그인해도 고른 체험이 이어져요.</p>
      <div class="service-trial-grid">
        <a class="service-trial-card" href="${prefix}41"><strong>Flex Board 체험</strong><span>대본을 컷으로 나누고 컷마다 그림을 고쳐요</span></a>
        <a class="service-trial-card" href="${prefix}42"><strong>Blocking Board 체험</strong><span>인물 위치와 카메라를 3D로 먼저 잡아요</span></a>
      </div>
    </div>`
  el.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('.service-shell-screen-close, a')) el.remove()
  })
  screen.appendChild(el)
}
// 조직 결제 비활성 표시 (결정표 12): 정책·구현 간극 해소 전까지 비활성 안내,
// 결제 권한은 조직 소유자만. 요금·워크스페이스 화면 공통.
function ensureOrgBillingNotice(screen: HTMLElement) {
  if (![15, 20].includes(screenN.value)) {
    // 가이드 등 다른 화면에 안내 박스가 남지 않게 전 화면에서 제거 (Cha 2026-12-19)
    document.querySelectorAll('.service-org-billing-notice').forEach(el => el.remove())
    return
  }
  if (screen.querySelector('.service-org-billing-notice')) return
  // F6: 요금제(20)는 조직 탭 안에서만 안내한다 — 첫 화면은 계산기·추천 버튼
  if (screenN.value === 20) { disableOrgBillingButtons(screen); return }
  const mains = [...screen.querySelectorAll<HTMLElement>('main')]
  const main = mains[mains.length - 1] || screen
  const banner = document.createElement('p')
  banner.className = 'service-org-billing-notice'
  banner.textContent = '조직 결제는 준비 중이에요. 조직 소유자만 결제할 수 있고, 관리자는 결제 상태만 볼 수 있어요.'
  // 화면 머리말 아래에 둔다 — 제목 위치는 모든 화면이 같다 (doc/ui-layout-guide.md)
  const pageHead = screen.querySelector('.x-page-head')
  const hdr = screen.querySelector('header')
  if (pageHead) pageHead.after(banner)
  else if (hdr) hdr.after(banner); else main.prepend(banner)
  disableOrgBillingButtons(screen)
}
function disableOrgBillingButtons(screen: HTMLElement) {
  screen.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    const label = normalizeKey(el.textContent || '')
    if (!el.classList.contains('service-disabled') && /조직.*(결제|구독|시작하기)/.test(label)) {
      el.setAttribute('aria-disabled', 'true')
      el.classList.add('service-disabled')
      el.addEventListener('click', e => e.preventDefault())
    }
  })
}
// 생성 전 차감·저장 위치 한 줄 (결정표 6): 생성 버튼 위에 차감 대상·
// 프로젝트·예상 크레딧·저장 위치를 한 줄로 보여 준다.
function ensureDeductionLine(screen: HTMLElement) {
  // 도구 패널 안에는 같은 안내(.service-op-quote)가 이미 있어 중복으로 넣지 않는다.
  screen.querySelectorAll('.service-op-tool .service-deduction-line').forEach(el => el.remove())
  if (screen.querySelector('.service-deduction-line')) return
  if ([18, 19, 22, 31, 32, 33, 47].includes(screenN.value)) return // 프로젝트(18·19·31~33)의 '생성 기록' 탭에 붙으면 탭이 눌린다. 47 어드민은 '생성 오류 알림' 메뉴가 생성 버튼으로 오인된다
  const btn = [...screen.querySelectorAll<HTMLElement>('a, button')]
    .find(el => !el.closest('.x-scrim, .service-op-tool') && el.getAttribute('role') !== 'tab' && /^(생성|영상 만들기|장면 만들기)/.test(normalizeKey(el.textContent || '')))
  if (!btn || !btn.parentElement) return
  const credit = normalizeKey(btn.textContent || '').match(/✦\s*([\d,]+)/)?.[1]
  const line = document.createElement('p')
  line.className = 'service-deduction-line'
  // 설명은 호버로 (Cha 2026-12-20): 화면에는 짧은 한 줄만, 세부는 (i) 말풍선.
  const video = /영상|장면/.test(normalizeKey(btn.textContent || ''))
  const detail = `개인 지갑에서 차감 · 개인 라이브러리 자동 저장 · 프로젝트 미연결${video ? ' · 청구는 여유 구간 포함 실제 생성 길이 기준' : ''} · 실패하면 자동 복구`
  line.textContent = '개인 지갑 차감'
  const hint = document.createElement('span')
  hint.className = 'x-hint'
  hint.dataset.side = 'top'
  // 버튼은 DOM API로 만든다: 라벨이 생성 시점부터 붙고, 문자열 속 <button>을
  // lint(아이콘 버튼 aria-label 검사)가 오탐하지 않는다.
  const hintBtn = document.createElement('button')
  hintBtn.type = 'button'
  hintBtn.className = 'x-hint-btn'
  hintBtn.setAttribute('aria-label', detail)
  hintBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>'
  const hintTip = document.createElement('span')
  hintTip.className = 'x-hint-tip'
  hintTip.setAttribute('role', 'tooltip')
  hintTip.textContent = detail
  hint.append(hintBtn, hintTip)
  line.appendChild(hint)
  btn.parentElement.insertBefore(line, btn)
}

// 사이드바 제거 (Cha 2026-12-16): 내비게이션 사이드바·태블릿 가로 스트립을
// 화면에서 없앤다. 블로킹보드 내부 패널(aside지만 화면 링크 없음)은 건드리지 않는다.

// 로고 클릭 → 랜딩 (Cha 2026-12-16): 헤더·푸터 로고 전 화면.
function ensureLogoHome(screen: HTMLElement) {
  const href = device.value === 'mo' ? '#mo-01' : device.value === 'ta' ? '#screen-ta-01' : '#screen-01'
  screen.querySelectorAll<HTMLImageElement>('header img[alt="Xconda"], footer img[alt="Xconda"]').forEach((img) => {
    if (!img.src.endsWith(logoUrl)) img.src = logoUrl
    const a = img.closest('a')
    if (a) { a.setAttribute('href', href); return }
    const link = document.createElement('a')
    link.href = href
    link.setAttribute('aria-label', 'Xconda 홈으로')
    img.replaceWith(link)
    link.appendChild(img)
  })
}
// 제거된 스튜디오 홈으로 가는 옛 링크 교체: 로고·홈은 랜딩으로,
// 가입·결제 등 나머지 진입은 영상 생성 도구로 보낸다.
function remapRemovedHomeLinks(screen: HTMLElement) {
  const removedHref = device.value === 'mo' ? '#mo-03' : device.value === 'ta' ? '#screen-ta-03' : '#screen-03'
  const prefix = device.value === 'mo' ? '#mo-' : device.value === 'ta' ? '#screen-ta-' : '#screen-'
  screen.querySelectorAll<HTMLAnchorElement>(`a[href="${removedHref}"]`).forEach((a) => {
    const label = normalizeKey(a.textContent || '')
    const isHome = !!a.querySelector('img[alt="Xconda"]') || labelsFor('홈').includes(label)
    a.setAttribute('href', isHome ? `${prefix}01` : `${prefix}13`)
  })
}
// 더 많은 도구 접기 (Cha 2026-12-16): 기본 접힌 상태, 전체 도구 보기를
// 눌러야 펼쳐진다. SeedAudio는 운영 메뉴 제외 결정대로 목록에서 뺀다.
function foldMoreTools(screen: HTMLElement) {
  {
    screen.querySelectorAll<HTMLElement>('a').forEach((a) => {
      if (/SeedAudio/.test(a.textContent || '') && a.querySelector('[data-slot="card"], .tool-icon'))
        a.remove()
    })
  }
  screen.querySelectorAll<HTMLElement>('h2, h3').forEach((heading) => {
    if (normalizeKey(heading.textContent || '') !== '더 많은 도구') return
    let head: HTMLElement | null = heading
    while (head && !(head.querySelector('a, button') && head.nextElementSibling)) {
      head = head.parentElement
      if (head === screen) { head = null; break }
    }
    if (!head || head.dataset.toolsFolded) return
    const grid = head.nextElementSibling as HTMLElement | null
    const btn = [...head.querySelectorAll<HTMLElement>('a, button')]
      .find(el => normalizeKey(el.textContent || '').startsWith('전체 도구 보기'))
    if (!grid || !btn) return
    head.dataset.toolsFolded = '1'
    // SeedAudio 제거로 줄어든 개수 반영
    head.querySelectorAll<HTMLElement>('p').forEach((p) => {
      p.textContent = (p.textContent || '').replace(/도구 (\d+)개/, (_, n) => `도구 ${Number(n) - 1}개`)
    })
    grid.hidden = true
    btn.setAttribute('aria-expanded', 'false')
    btn.textContent = '전체 도구 보기 →'
    btn.addEventListener('click', (e) => {
      e.preventDefault()
      e.stopPropagation()
      const open = grid.hidden
      grid.hidden = !open
      btn.setAttribute('aria-expanded', String(open))
      btn.textContent = open ? '접기 ↑' : '전체 도구 보기 →'
    })
  })
}

function removeSidebar(screen: HTMLElement) {
  screen.querySelectorAll<HTMLElement>('aside, nav').forEach((el) => {
    if (el.classList.contains('service-topnav') || el.classList.contains('service-footer-nav') || el.classList.contains('service-mo-menu')) return
    if (el.closest('header, footer')) return
    const links = el.querySelectorAll('a[href^="#screen"], a[href^="#mo-"]').length
    const heads = [...el.children].filter(c => sidebarCategoryKey(c as HTMLElement)).length
    const isBottomNav = /border-t/.test(el.className || '')
    if (!isBottomNav && (links >= 3 || heads >= 1)) el.remove()
  })
  screen.querySelectorAll<HTMLElement>('main').forEach((m) => {
    m.style.flex = '1 1 auto'
    m.style.minWidth = '0'
  })
}

const TOPNAV_REMOVE = ['스튜디오', '이미지', '영상', '오디오', '커뮤니티', 'AI 제작 맡기기',
  'Flex Board', 'Blocking Board', 'Turn', '라이브러리', '가이드', '허브', 'Hub', 'MCP',
  'Workspace', '워크스페이스', '프로젝트', '더보기', '요금', '이용 신청', '새 소식']
function topnavLink(label: string, href: string, cls = '') {
  const a = document.createElement('a')
  a.href = href
  a.textContent = label
  a.className = `service-topnav-item ${cls}`.trim()
  if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener' }
  return a
}
// 스튜디오 메뉴 (Cha 2026-12-17, IA v0.9): 이미지 3 · 영상 3, 단계(준비·제작·다듬기) 표기.
// 오디오 분류는 없다 — 다듬기 화면 오디오 탭으로 들어간다. 접기·개수·화살표 없음.
// 도구 이름은 메뉴에서 빼고 모드 탭과 아래 도구 검색에 남긴다.
// 한글 외 버전 도구명 (운영 표기)
const TOOL_LABEL_EN: Record<string, string> = {
  '이미지 생성': 'Image Generator', '턴': 'Turn', '얼굴 교체': 'Face Swap',
  '표정 변환': 'Expression Transformer', '의상 교체': 'ClothSwap',
  '자동 각도': 'Auto Angle Generator', '스핀 앵글': 'SpinAngle', '화살표 뷰': 'Arrow View',
  '업스케일러': 'Upscaler', '시네그레이드': 'CineGrade AI', '이미지 블렌더': 'Cinematic Image Blender',
  '영상 생성': 'Video Generator', '플렉스 보드': 'Flex Board', '블로킹 보드': 'Blocking Board',
  '디렉터스 컷': "Director's Cut", '아트 디렉터': 'Art Director Pro', '씬 스냅': 'SceneSnap',
  '유튜브 레퍼런스': 'YouTube Ref', '디렉터 시퀀스': "Director's Sequence",
  '영상 업스케일러': 'Video Upscaler', '립싱크': 'Lip Sync', '배경음악 생성': 'Background Music',
}
function toolLabel(label: string) {
  return lang.value === 'ko' ? label : (TOOL_LABEL_EN[label] || t(label))
}
function studioScreenLabel(def: StudioScreen): string {
  return lang.value === 'ko' ? (def.label ? `${def.stage}·${def.label}` : def.stage) : def.en
}
// 메뉴 행 (Cha 2026-12-17): 준비·스토리보드는 플렉스보드·블로킹보드 한 행씩.
// 영상 준비 화면은 메뉴 행만 나눠 각 모드로 바로 들어간다.
type StudioMenuRow = { label: string, screen: number, moScreen: number, mode: string }
function studioMenuRows(def: StudioScreen): StudioMenuRow[] {
  if (def.id === 'board') {
    return [
      { label: lang.value === 'ko' ? '플렉스보드' : 'Flex Board', screen: 41, moScreen: 41, mode: 'flex' },
      { label: lang.value === 'ko' ? '블로킹보드' : 'Blocking Board', screen: 42, moScreen: 42, mode: 'blocking' },
    ]
  }
  return [{ label: studioScreenLabel(def), screen: def.screen, moScreen: def.moScreen, mode: def.modes[0]!.id }]
}
// 도구 검색: 모드 이름(한글·영문)으로 찾아 해당 화면의 모드로 바로 간다.
function studioToolSearch(onPick: () => void): HTMLElement {
  const wrap = document.createElement('div')
  wrap.className = 'service-studio-search'
  const input = document.createElement('input')
  input.type = 'search'
  input.placeholder = t('도구 찾기')
  input.setAttribute('aria-label', t('도구 찾기'))
  const results = document.createElement('div')
  results.className = 'service-studio-search-results'
  results.hidden = true
  const entries = [
    ...STUDIO_SCREENS.flatMap(def => def.modes.map(mode => ({ def, mode }))),
    ...STUDIO_ABSORBED.map(mode => ({ def: STUDIO_SCREENS.find(d => d.id === mode.screenId)!, mode })),
  ]
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase()
    results.innerHTML = ''
    if (!q) { results.hidden = true; return }
    const hits = entries.filter(({ def, mode }) =>
      `${mode.label} ${mode.en} ${def.label} ${def.en}`.toLowerCase().includes(q)).slice(0, 8)
    hits.forEach(({ def, mode }) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.className = 'service-studio-search-hit'
      b.innerHTML = `<strong>${studioModeLabel(mode)}</strong><span>${t(def.head)} · ${studioScreenLabel(def)}</span>`
      b.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()
        onPick()
        const target = device.value === 'mo' ? (mode.moScreen ?? def.moScreen) : (mode.screen ?? def.screen)
        goTo(target, null, mode.id)
      })
      results.appendChild(b)
    })
    results.hidden = !hits.length
  })
  input.addEventListener('click', e => e.stopPropagation())
  wrap.append(input, results)
  return wrap
}
function studioPanel(screen: HTMLElement, prefix: string) {
  void screen
  const panel = document.createElement('div')
  panel.className = 'service-topnav-panel'
  panel.appendChild(studioToolSearch(() => {}))
  const cols = document.createElement('div')
  cols.className = 'service-topnav-cols'
  for (const head of ['이미지', '영상']) {
    const col = document.createElement('div')
    col.className = 'service-topnav-col'
    const h = document.createElement('p')
    h.textContent = t(head)
    col.appendChild(h)
    STUDIO_SCREENS.filter(def => def.head === head).forEach((def) => {
      studioMenuRows(def).forEach((row) => {
        const a = topnavLink(row.label, `${prefix}${String(row.screen).padStart(2, '0')}`, 'service-topnav-tool service-studio-menu-item')
        a.dataset.studioScreen = def.id
        a.dataset.studioMode = row.mode
        a.addEventListener('click', (e) => {
          e.preventDefault()
          goTo(row.screen, null, row.mode)
        })
        col.appendChild(a)
      })
    })
    cols.appendChild(col)
  }
  panel.appendChild(cols)
  return panel
}

// 계정 표시 (Cha 확정 2026-12-19): 썸네일은 1개만. 클릭하면 계정 전환 메뉴에서
// 개인/조직을 바꿔 쓰고, 헤더 크레딧은 현재 선택된 계정 것만 보인다.
type AccountKind = 'personal' | 'org'
const ORG_CREDIT_LABEL = '✦ 60,000'
let currentAccount: AccountKind = 'personal'
try { if (localStorage.getItem('xconda-account') === 'org') currentAccount = 'org' } catch { /* 무시 */ }
function accountCreditText() {
  return currentAccount === 'org' ? `${t('조직')} ${ORG_CREDIT_LABEL}` : `${t('개인')} ${CREDIT_BALANCE_LABEL}`
}
function refreshAccountHeaders() {
  document.querySelectorAll<HTMLElement>('.service-account-credit').forEach((el) => {
    el.textContent = accountCreditText()
    el.setAttribute('aria-label', `${accountCreditText()} 크레딧`)
  })
  document.querySelectorAll<HTMLButtonElement>('.service-account-thumb').forEach((btn) => {
    btn.textContent = currentAccount === 'org' ? '큐' : 'J'
    btn.classList.toggle('service-org-thumb', currentAccount === 'org')
    btn.title = currentAccount === 'org' ? '조직 · 큐브베리' : '개인 계정'
    btn.setAttribute('aria-label', '계정 전환 메뉴 열기')
  })
}
function switchAccount(kind: AccountKind) {
  currentAccount = kind
  try { localStorage.setItem('xconda-account', kind) } catch { /* 무시 */ }
  refreshAccountHeaders()
  toast(kind === 'org' ? '조직 계정으로 전환했어요.' : '개인 계정으로 전환했어요.')
}
function accountCredit() {
  const a = document.createElement('a')
  a.href = '#'
  a.className = 'service-account-credit'
  a.textContent = accountCreditText()
  a.setAttribute('aria-label', `${accountCreditText()} 크레딧`)
  a.addEventListener('click', (e) => {
    e.preventDefault()
    const screen = a.closest<HTMLElement>('.screen')
    if (screen) openUiuxScreen(screen, currentAccount === 'org' ? 'workspace' : 'personal-wallet', currentAccount === 'org' ? 2 : 0)
  })
  return a
}
function accountAvatar(prefix: string) {
  const wrap = document.createElement('span')
  wrap.className = 'service-account-wrap'
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'service-account-thumb' + (currentAccount === 'org' ? ' service-org-thumb' : '')
  btn.textContent = currentAccount === 'org' ? '큐' : 'J'
  btn.title = currentAccount === 'org' ? '조직 · 큐브베리' : '개인 계정'
  btn.setAttribute('aria-label', '계정 전환 메뉴 열기')
  btn.setAttribute('aria-haspopup', 'true')
  btn.setAttribute('aria-expanded', 'false')
  const menu = document.createElement('nav')
  menu.className = 'service-account-menu'
  menu.setAttribute('aria-label', t('계정 전환 메뉴'))
  menu.hidden = true
  const mo = prefix === '#mo-'
  const renderMenu = () => {
    menu.innerHTML = ''
    const h = document.createElement('p')
    h.className = 'service-account-menu-group'
    h.textContent = t('계정 전환')
    menu.appendChild(h)
    const rows: [AccountKind, string, string][] = [
      ['personal', 'J · 개인 계정', CREDIT_BALANCE_LABEL],
      ['org', '큐 · 조직 · 큐브베리', ORG_CREDIT_LABEL],
    ]
    // 워크스페이스 소속이 없으면 조직 계정 행을 보이지 않는다
    rows.filter(([kind]) => kind !== 'org' || hasWorkspace()).forEach(([kind, label, credit]) => {
      const a = document.createElement('a')
      a.href = '#'
      a.textContent = `${currentAccount === kind ? '✓ ' : ''}${t(label)} · ${credit}`
      a.setAttribute('aria-current', currentAccount === kind ? 'true' : 'false')
      a.addEventListener('click', (e) => {
        e.preventDefault()
        switchAccount(kind)
        renderMenu()
      })
      menu.appendChild(a)
    })
    const groups: [string, [string, string][]][] = currentAccount === 'org'
      ? [['조직 · 큐브베리', [['워크스페이스', `${prefix}45`]]]]
      : [
          ['내 계정', [['프로젝트', `${prefix}18`], ['어드민', `${prefix}47`]]],
          ['', [['로그아웃', `${prefix}01`]]],
        ]
    groups.forEach(([group, items]) => {
      if (group) {
        const gh = document.createElement('p')
        gh.className = 'service-account-menu-group'
        gh.textContent = t(group)
        menu.appendChild(gh)
      }
      items.forEach(([label, href]) => {
        const a = document.createElement('a')
        a.href = href
        a.textContent = t(label)
        if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener' }
        if (href === '#personal-wallet') {
          a.addEventListener('click', (e) => {
            e.preventDefault()
            const screen = wrap.closest<HTMLElement>('.screen')
            if (screen) openUiuxScreen(screen, 'personal-wallet')
          })
        }
        menu.appendChild(a)
      })
    })
  }
  renderMenu()
  let closeSelf = () => {}
  const setOpen = (open: boolean) => {
    if (open) { closeHeaderMenus(closeSelf); renderMenu() }
    menu.hidden = !open
    btn.setAttribute('aria-expanded', String(open))
    if (open) {
      const r = btn.getBoundingClientRect()
      menu.style.top = `${r.bottom + 8}px`
      menu.style.right = `${Math.max(8, window.innerWidth - r.right)}px`
    }
  }
  closeSelf = registerHeaderMenu(() => setOpen(false))
  // 모바일 첫 탭이 투어 오버레이 등에 먹혀 메뉴가 안 열리던 문제: pointerdown에서 토글
  let lastToggle = 0
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault(); e.stopPropagation()
    lastToggle = Date.now()
    setOpen(menu.hidden)
  })
  btn.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation()
    if (Date.now() - lastToggle < 500) return
    setOpen(menu.hidden)
  })
  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target as Node) && !menu.contains(e.target as Node)) setOpen(false)
  })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false) })
  wrap.appendChild(btn)
  document.body.appendChild(menu) // 헤더·화면 overflow 클리핑 방지 (모바일 메뉴 안 열림 수정)
  return wrap
}
// 공통 헤더 (Cha 2026-12-16 확정, 헤더 하나로 통일 2026-12-17):
// 전 화면 셸 헤더 하나만 둔다. 화면 자체 헤더(옛 메뉴 포함)는 전부 숨기고,
// 보드 도구 막대(data-board-toolbar)만 헤더 아래 도구 줄로 남긴다.
function hideScreenHeaders(screen: HTMLElement, shellHeader: HTMLElement) {
  screen.querySelectorAll<HTMLElement>('header').forEach((el) => {
    if (el !== shellHeader && !el.hasAttribute('data-board-toolbar')) el.style.display = 'none'
  })
}
function ensureCommonHeader(screen: HTMLElement): HTMLElement {
  const existing = screen.querySelector<HTMLElement>(':scope > .service-common-header')
  if (existing) { hideScreenHeaders(screen, existing); return existing }
  const mo = device.value === 'mo'
  const prefix = mo ? '#mo-' : device.value === 'ta' ? '#screen-ta-' : '#screen-'
  const header = document.createElement('header')
  header.className = 'service-common-header service-header-nav' + (mo ? ' service-common-header--mo' : '')
  header.dataset.grouped = '1'
  header.dataset.device = device.value
  const logoA = document.createElement('a')
  logoA.href = `${prefix}01`
  logoA.className = 'service-common-logo'
  logoA.setAttribute('aria-label', 'Xconda 홈')
  const logo = document.createElement('img')
  logo.src = logoUrl
  logo.alt = 'Xconda'
  logoA.appendChild(logo)
  const spacer = document.createElement('div')
  spacer.className = 'flex-1'
  const ko = document.createElement('button')
  ko.type = 'button'
  ko.className = 'service-common-ko'
  ko.textContent = `🌐 ${lang.value.toUpperCase()} ▾`
  ko.setAttribute('aria-label', `🌐 ${lang.value.toUpperCase()} ▾ 언어 선택`)
  ko.setAttribute('aria-haspopup', 'menu')
  ko.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation()
    openGenericMenu(ko, {
      options: LANGS.map((l) => ({ value: l, label: l.toUpperCase() })),
      current: lang.value,
      apply: (v) => { switchLang(v as Lang); ko.textContent = `🌐 ${v.toUpperCase()} ▾` },
    })
  })
  // 로그인 상태 (Cha 2026-12-16): 랜딩(1)·로그인(2)만 비로그인, 나머지는
  // 로그인·가입 버튼 대신 크레딧과 계정 썸네일·프로필 메뉴를 보인다.
  // 기기별 차이는 구성 축약뿐이다 (2026-12-19 헤더 통일):
  // PC·태블릿 = 로고 + 주 메뉴(스튜디오·가이드·허브·MCP·워크스페이스·체험하기·Q&A)
  //             + 언어 + (로그인+가입 | 크레딧+개인/조직 아바타)
  // 모바일     = 로고 + Q&A + 언어 + (로그인 | 개인/조직 아바타) + ≡
  //             빠진 주 메뉴·크레딧·가입은 ≡ 메뉴 안에 같은 항목으로 있다.
  const loggedOut = screenN.value <= 2 || isGuest()
  if (mo) {
    const qna = topnavLink('Q&A', '#', 'service-mo-qna-header')
    qna.addEventListener('click', (e) => { e.preventDefault(); openShellScreen(screen, 'qna') })
    header.append(logoA, spacer, qna, ko)
    // 로그인/비로그인 메뉴 개수 동일하게 (Cha 2026-12-19): 비로그인 로그인+가입 2개 = 로그인 크레딧+아바타 2개
    if (loggedOut) header.append(topnavLink(t('로그인'), '#mo-02', 'service-common-login'), topnavLink(t('가입'), '#mo-02', 'service-common-join'))
    else header.append(accountCredit(), accountAvatar(prefix))
  } else {
    header.append(logoA, spacer, ko)
    if (loggedOut) {
      header.append(
        topnavLink(t('로그인'), `${prefix}02`, 'service-common-login'),
        topnavLink(t('가입하고 시작하기'), `${prefix}02`, 'service-common-join'),
      )
    } else {
      header.append(accountCredit(), accountAvatar(prefix))
    }
  }
  screen.prepend(header)
  hideScreenHeaders(screen, header)
  if (!screen.querySelector('header:not(.service-common-header):not([data-board-toolbar])')) {
    const first = [...screen.children].find(el => el !== header) as HTMLElement | undefined
    if (first && first.querySelector('img[alt="Xconda"]') && !first.querySelector('main')
      && first.getBoundingClientRect().height <= 100) first.style.display = 'none'
  }
  return header
}
// 상단 네비게이션 (Cha 2026-12-16, 바로가기 제거 2026-12-17): 스튜디오·
// 가이드·허브·MCP·워크스페이스·체험하기·Q&A. Flex·Blocking·Turn은 스튜디오 안.
// 로그인·가입이 잘리지 않게 기존 중복 항목을 걷어내고 간격을 좁힌다.
function buildTopNav(screen: HTMLElement, givenHeader?: HTMLElement) {
  const first = screen.firstElementChild as HTMLElement | null
  if (!first) return
  const header = givenHeader || (first.tagName === 'HEADER' ? first : first.querySelector<HTMLElement>('header')) || first
  if (!header || header.querySelector('.service-topnav')) return
  const prefix = device.value === 'ta' ? '#screen-ta-' : '#screen-'
  if (!givenHeader) header.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    const label = normalizeKey(el.textContent || '').replace(/\s*▾$/, '')
    if (TOPNAV_REMOVE.some(k => labelsFor(k).some(l => normalizeKey(l).replace(/\s*▾$/, '') === label))
      || /^프로젝트\s*\d+$/.test(label)) el.remove()
  })
  const nav = document.createElement('nav')
  nav.className = 'service-topnav'
  nav.setAttribute('aria-label', '주 메뉴')
  const studio = document.createElement('span')
  studio.className = 'service-topnav-studio'
  const studioBtn = document.createElement('button')
  studioBtn.type = 'button'
  studioBtn.className = 'service-topnav-item'
  studioBtn.textContent = `${t('스튜디오')} ▾`
  studioBtn.setAttribute('aria-haspopup', 'true')
  studioBtn.setAttribute('aria-expanded', 'false')
  const panel = studioPanel(screen, prefix)
  studio.append(studioBtn, panel)
  // 드롭다운: 클릭으로 열고 닫는다. 패널은 fixed라 네비·헤더 overflow에
  // 잘리지 않고, 버튼 위치 기준으로 붙는다 (Cha 2026-12-16 "드롭 메뉴가 안 나옴").
  const placePanel = () => {
    const r = studioBtn.getBoundingClientRect()
    panel.style.left = `${Math.max(8, Math.min(r.left, window.innerWidth - panel.offsetWidth - 8))}px`
    panel.style.top = `${r.bottom + 6}px`
  }
  let closeSelf = () => {}
  const setOpen = (open: boolean) => {
    if (open) closeHeaderMenus(closeSelf)
    studio.classList.toggle('is-open', open)
    studioBtn.setAttribute('aria-expanded', String(open))
    if (open) placePanel()
  }
  closeSelf = registerHeaderMenu(() => setOpen(false))
  studioBtn.addEventListener('click', (e) => {
    e.stopPropagation()
    setOpen(!studio.classList.contains('is-open'))
  })
  studio.addEventListener('mouseenter', () => { if (studio.classList.contains('is-open')) placePanel() })
  panel.addEventListener('click', () => setOpen(false))
  document.addEventListener('click', (e) => {
    if (!studio.contains(e.target as Node)) setOpen(false)
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false)
  })
  nav.appendChild(studio)
  // Flex Board · Blocking Board · Turn은 헤더 바로가기 없이 스튜디오 안에서만
  // 진입한다 (Cha 2026-12-17: 헤더가 무겁다 — 기존 헤더 바로가기 유지 결정 대체).
  // 영상 준비·스토리보드(Flex 기본·Blocking 모드), 이미지 준비·시트(Turn 모드).
  nav.append(
    topnavLink(t('가이드'), `${prefix}24`, 'service-topnav-sub'),
    topnavLink(t('허브'), 'https://hub.xconda.ai', 'service-topnav-sub'),
    topnavLink('MCP', `${prefix}43`, 'service-topnav-sub'),
    topnavLink(t('워크스페이스'), `${prefix}45`, 'service-topnav-sub'),
    topnavLink(t('요금제'), `${prefix}20`, 'service-topnav-sub'),
    topnavLink('Q&A', '#', 'service-topnav-sub service-topnav-qna'),
  )
  // 체험하기는 랜딩 CTA와 중복이라 헤더에서 뺀다 (Cha 2026-12-19 메뉴 축소)
  nav.querySelector('.service-topnav-qna')?.addEventListener('click', (e) => { e.preventDefault(); openShellScreen(screen, 'qna') })
  const logo = [...header.children].find(el => el.querySelector('img[alt="Xconda"]')) as HTMLElement | undefined
  if (logo?.nextSibling) header.insertBefore(nav, logo.nextSibling)
  else if (logo) header.appendChild(nav)
  else header.prepend(nav)
  header.classList.add('service-header-nav')
}
// 모바일 햄버거 (Cha 2026-12-16): 상단 네비와 같은 항목을 햄버거 메뉴에 넣는다.
function ensureMobileMenu(screen: HTMLElement) {
  if (screen.querySelector('.service-mo-menu-btn')) return
  const header = screen.querySelector<HTMLElement>(':scope > .service-common-header')
  if (!header) return
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'service-mo-menu-btn'
  btn.textContent = '☰'
  btn.setAttribute('aria-label', '메뉴 열기')
  btn.setAttribute('aria-expanded', 'false')
  const panel = document.createElement('nav')
  panel.className = 'service-mo-menu'
  panel.setAttribute('aria-label', '주 메뉴')
  panel.hidden = true
  let closeSelf = () => {}
  const setOpen = (open: boolean) => {
    if (open) closeHeaderMenus(closeSelf)
    panel.hidden = !open
    btn.setAttribute('aria-expanded', String(open))
    btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기')
  }
  closeSelf = registerHeaderMenu(() => setOpen(false))
  const add = (label: string, href: string, cls = '') => panel.appendChild(topnavLink(label, href, cls))
  const addHead = (label: string) => {
    const h = document.createElement('p')
    h.className = 'service-mo-menu-head'
    h.textContent = t(label)
    panel.appendChild(h)
  }
  // 그룹으로 묶고 중복 제거 (Cha 2026-12-19): Q&A는 헤더에만, 가입은 헤더에만,
  // 프로젝트는 라이브러리(#screen-18)와 같은 화면이라 뺀다.
  // 크레딧은 모바일 헤더에도 보이므로 햄버거에서는 뺀다 (중복 진입점 제거).
  addHead('제작')
  // 스튜디오 6화면 (이미지 3 · 영상 3): 접기·개수·화살표 없이 단계 표기로 바로 표시한다.
  panel.appendChild(studioToolSearch(() => setOpen(false)))
  for (const head of ['이미지', '영상']) {
    const h = document.createElement('p')
    h.className = 'service-mo-menu-head'
    h.textContent = t(head)
    panel.appendChild(h)
    STUDIO_SCREENS.filter(def => def.head === head).forEach((def) => {
      studioMenuRows(def).forEach((row) => {
        const a = topnavLink(row.label, `#screen-${String(row.moScreen).padStart(2, '0')}`, 'service-mo-menu-tool service-studio-menu-item')
        a.dataset.studioScreen = def.id
        a.dataset.studioMode = row.mode
        a.addEventListener('click', (e) => {
          e.preventDefault()
          setOpen(false)
          goTo(row.moScreen, null, row.mode)
        })
        panel.appendChild(a)
      })
    })
  }
  addHead('내 공간')
  add(t('라이브러리'), '#screen-18', 'service-mo-menu-top')
  add(t('워크스페이스'), '#screen-45', 'service-mo-menu-top')
  addHead('둘러보기')
  add(t('커뮤니티'), '#screen-22', 'service-mo-menu-top')
  add(t('체험하기'), '#', 'service-mo-menu-top service-mo-trial')
  add(t('가이드'), '#screen-24', 'service-mo-menu-top')
  add(t('허브'), 'https://hub.xconda.ai', 'service-mo-menu-top')
  addHead('서비스')
  add('Q&A', '#', 'service-mo-menu-top service-mo-qna')
  add('MCP', '#screen-43', 'service-mo-menu-top')
  add(t('요금제'), '#screen-20', 'service-mo-menu-top')
  panel.querySelector('.service-mo-trial')?.addEventListener('click', (e) => { e.preventDefault(); setOpen(false); openShellScreen(screen, 'trial') })
  panel.querySelector('.service-mo-qna')?.addEventListener('click', (e) => { e.preventDefault(); setOpen(false); openShellScreen(screen, 'qna') })
  btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(panel.hidden) })
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target as Node) && !btn.contains(e.target as Node)) setOpen(false)
  })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false) })
  header.appendChild(btn)
  screen.appendChild(panel)
}

// 공통 푸터 내비 (Cha 2026-12-16): Hub / 회사(회사 소개) /
// 약관 및 정책(이용약관·개인정보처리방침·환불정책).
// 화면 파일마다 넣지 않고 셸 한 곳에서 전 화면에 적용한다.
// 법적 푸터가 있는 화면은 그 위에 붙이고 기존 약관 링크 행은 중복이라 숨긴다.
// 푸터가 없는 화면은 콘텐츠 끝에 푸터로 붙인다.
// Flex(41)·Blocking(42) 무대 화면은 제로UI라 넣지 않는다.
function ensureFooterNav(screen: HTMLElement) {
  if (screenN.value === 41 || screenN.value === 42) {
    screen.querySelectorAll('.service-site-footer, .service-footer-wrap').forEach((f) => f.remove())
    return
  }
  let host: HTMLElement = screen
  // 긴 스크롤 화면(MCP 소개·관리 등)은 푸터를 스크롤 콘텐츠 끝에 붙인다.
  // 화면 flex 자식으로 붙이면 푸터가 항상 화면을 차지해 본문이 눌린다.
  // 푸터 고정 금지 (Cha 2026-12-17): 내부 스크롤 영역이 있으면 푸터를 그
  // 스크롤 콘텐츠 맨 끝에 넣는다. 화면 flex 자식으로 붙이면 본문이 눌리고
  // 푸터가 중간에 고정돼 콘텐츠를 가린다.
  // 가이드처럼 스크롤 영역이 main이 아닌 div인 화면도 포함한다 (Cha 2026-12-18
  // 가이드 푸터가 고정돼 본문을 가림). 사이드바·메뉴 스크롤은 제외.
  const scrollMains = [...screen.querySelectorAll<HTMLElement>('main.mcp-scroll, [class*="overflow-y-auto"]')]
    .filter(el => !el.closest('.service-shell-screen, aside, nav, header, .service-op-tool') && el.clientHeight > 200)
  const scrollMain = scrollMains.sort((a, b) => b.scrollHeight - a.scrollHeight)[0]
  if (scrollMain) host = scrollMain
  else if (device.value === 'mo') {
    // 모바일 시트 등: 푸터를 flex 루트에 붙이면 본문과 겹친다. main 끝에 넣는다.
    host = screen.querySelector<HTMLElement>('main') || screen
  } else if (device.value === 'ta') {
    host = screen.querySelector<HTMLElement>(':scope div[class*="overflow-y-auto"]:has(> main)') || screen.querySelector<HTMLElement>(':scope > :is(div, main)[class*="overflow-y-auto"]') || screen
  }
  screen.querySelectorAll<HTMLElement>('.service-site-footer').forEach((f) => { if (f.parentElement !== host) f.remove() })
  let footer = host.querySelector<HTMLElement>(':scope > .service-site-footer')
  if (!footer?.querySelector('.service-footer-inner')) {
    footer?.remove()
    footer = document.createElement('footer')
    footer.className = 'service-site-footer'
    const inner = document.createElement('div')
    inner.className = 'service-footer-inner'

    // 왼쪽: 로고 + 회사 정보 (전 화면 같은 푸터)
    const brand = document.createElement('div')
    brand.className = 'service-footer-brand'
    const logo = document.createElement('img')
    logo.src = logoUrl
    logo.alt = 'Xconda'
    logo.className = 'service-footer-logo'
    const company = document.createElement('p')
    company.className = 'service-footer-company'
    company.innerHTML = 'Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee · 사업자등록번호 480-88-03079 · 통신판매업 2026-광주동구-0289<br>전남광주통합특별시 동구 충장로 69-12, 2층 (충장로3가) (61482) · +82-70-8095-2302 · cubeberry@cuberry.kr · 업무 시간 10:00~17:00(한국 시간)<br>Xconda는 주식회사 큐브베리가 개발·운영합니다.'
    const logoLink = document.createElement('a')
    logoLink.href = device.value === 'mo' ? '#mo-01' : device.value === 'ta' ? '#screen-ta-01' : '#screen-01'
    logoLink.setAttribute('aria-label', 'Xconda 홈으로')
    logoLink.className = 'service-footer-logo-link'
    logoLink.appendChild(logo)
    brand.append(logoLink, company)

    // 오른쪽: Hub · 회사 · 커뮤니티 · 약관 및 정책 열
    const nav = document.createElement('nav')
    nav.className = 'service-footer-nav'
    nav.setAttribute('aria-label', '푸터')
    const prefix = device.value === 'mo' ? '#mo-' : device.value === 'ta' ? '#screen-ta-' : '#screen-'
    const col = (head: string, links: [string, string][]) => {
      const div = document.createElement('div')
      div.className = 'service-footer-col'
      const h = document.createElement('p')
      h.className = 'service-footer-head'
      h.textContent = t(head)
      div.appendChild(h)
      links.forEach(([label, href]) => {
        const a = document.createElement('a')
        a.href = href
        if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener' }
        a.textContent = t(label)
        div.appendChild(a)
      })
      return div
    }
    nav.append(
      col('회사', [['회사 소개', 'https://www.xconda.ai/']]),
      col('커뮤니티', [['커뮤니티 갤러리', `${prefix}22`]]),
      col('어드민', [['어드민', `${prefix}47`]]),
      col('약관 및 정책', [
        ['이용약관', 'https://www.xconda.ai/legal/terms'],
        ['개인정보처리방침', 'https://www.xconda.ai/legal/privacy'],
        ['환불정책', 'https://www.xconda.ai/legal/refund'],
      ]),
    )
    inner.append(brand, nav)
    footer.appendChild(inner)
  }
  // 기존 법적 푸터(갤러리 버튼·약관 링크·사업자 정보)는 공통 푸터로 대체한다.
  // 모달처럼 푸터가 아닌 요소가 함께 감싸였으면 본문 쪽으로 되돌린다.
  const wrap = screen.querySelector<HTMLElement>('.service-footer-wrap')
  if (wrap) {
    ;[...wrap.children].forEach((child) => {
      const el = child as HTMLElement
      const text = el.textContent || ''
      const isFooterPart = /갤러리|사업자등록번호|이용약관|개인정보/.test(text)
        && !el.classList.contains('x-modal') && el.getAttribute('role') !== 'dialog'
        && el.tagName !== 'MAIN' && !el.querySelector('main')
      if (!isFooterPart) host.appendChild(el)
    })
    wrap.remove()
  }
  // 항상 본문 뒤 맨 끝
  if (host.lastElementChild !== footer) host.appendChild(footer)
}

// 헤더 진입점 보장 (PC·태블릿): 가이드·허브·MCP가 항상 보인다.
// Hub 영문 표기는 허브로 통일한다 (메뉴 패널 안 항목 포함 — 언어별 표기는
// 번역 사전이 바꾼다). 허브가 없는 헤더(태블릿 등)에도 셋 다 넣는다.
function elRect(el: HTMLElement) {
  const r = el.getBoundingClientRect()
  if (r.width > 0 && r.height > 0) return r
  const child = el.firstElementChild as HTMLElement | null
  return child ? child.getBoundingClientRect() : r
}
function ensureHeaderEntries(header: HTMLElement) {
  header.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    if (normalizeKey(el.textContent || '') === 'Hub') el.textContent = t('허브')
  })
  // 숨김·넘침으로 크기가 0이어도 항목이 있으면 중복으로 넣지 않는다
  // (가이드·허브가 반복 삽입되던 버그, Cha 2026-12-16)
  const visible = [...header.querySelectorAll<HTMLElement>('a, button')].filter((el) => {
    if (el.closest('details, .service-more-menu')) return false
    return true
  })
  const has = (key: string) => visible.find(el => labelsFor(key).includes(normalizeKey(el.textContent || '')))
  const guide = has('가이드') || has('도움말')
  const hub = has('허브')
  const mcp = has('MCP')
  const prefix0 = device.value === 'ta' ? '#screen-ta-' : '#screen-'
  if (guide && hub && mcp) { applyMenuTreeHeader(header, guide, hub, prefix0); return }
  const prefix = device.value === 'ta' ? '#screen-ta-' : '#screen-'
  const make = (label: string, href: string, like?: HTMLElement) => {
    const a = document.createElement('a')
    a.href = href
    a.textContent = t(label)
    a.className = like?.className || 'service-header-entry'
    if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener' }
    return a
  }
  const spacer = [...header.children].find(el => typeof el.className === 'string' && el.className.includes('flex-1')) as HTMLElement | undefined
  const parent = hub?.parentElement || spacer?.parentElement || header
  const insert = (node: HTMLElement, ref?: HTMLElement | null) =>
    parent.insertBefore(node, ref && ref.parentElement === parent ? ref : null)
  if (!guide && !hub && !mcp) {
    insert(make('가이드', `${prefix}24`), spacer)
    insert(make('허브', 'https://hub.xconda.ai'), spacer)
    insert(make('MCP', `${prefix}43`), spacer)
    return
  }
  if (!guide) insert(make('가이드', `${prefix}24`, hub || mcp), hub ?? mcp ?? spacer)
  if (!hub) insert(make('허브', 'https://hub.xconda.ai', guide || mcp), mcp ?? spacer)
  if (!mcp) {
    const anchor = hub || guide
    if (anchor?.parentElement) anchor.parentElement.insertBefore(make('MCP', `${prefix}43`, anchor), anchor.nextSibling)
    else parent.insertBefore(make('MCP', `${prefix}43`), spacer ?? null)
  }
  const g2 = [...header.querySelectorAll<HTMLElement>('a, button')].find(el => [...labelsFor('가이드'), ...labelsFor('도움말')].includes(normalizeKey(el.textContent || '')))
  const h2 = [...header.querySelectorAll<HTMLElement>('a, button')].find(el => labelsFor('허브').includes(normalizeKey(el.textContent || '')))
  if (g2 && h2) applyMenuTreeHeader(header, g2, h2, prefix)
}

// 메뉴 트리 결정표 (Cha 2026-12-16 15:53): 라이브러리 상단,
// 도움말(가이드·Hub·Q&A 하위). 셸 공통 한 곳에서 적용한다.
// Flex·Blocking·Turn 상단 바로가기는 Cha 2026-12-17 지시로 제거(스튜디오 안에서만).
function applyMenuTreeHeader(header: HTMLElement, guide: HTMLElement, hub: HTMLElement, prefix: string) {
  void guide; void hub
  const spacer = [...header.children].find(el => typeof el.className === 'string' && el.className.includes('flex-1')) as HTMLElement | undefined
  const parent = spacer?.parentElement || header
  const aiBtn = [...header.querySelectorAll<HTMLElement>('a, button')].find(el => normalizeKey(el.textContent || '').startsWith('AI 제작 맡기기'))
  let anchor: HTMLElement | null = aiBtn && aiBtn.parentElement === parent ? aiBtn : null
  const add = (label: string, screen: number, cls: string) => {
    if (header.querySelector(`.${cls}`)) return
    const a = document.createElement('a')
    a.href = `${prefix}${String(screen).padStart(2, '0')}`
    a.textContent = label
    a.className = `service-header-entry ${cls}`
    if (anchor) { anchor.after(a); anchor = a }
    else parent.insertBefore(a, spacer && spacer.parentElement === parent ? spacer : null)
  }
  add(t('라이브러리'), 19, 'service-top-library')
}

// 사이드바 중복 정리: 그룹 라벨과 같은 이름의 항목, 선택 박스와 같은 이름의
// 버튼(홈 두 번)을 숨긴다. "메뉴 찾기"는 ensureSidebarSearch가 입력으로 통일한다.
function dedupeSidebar(screen: HTMLElement) {
  screen.querySelectorAll('aside').forEach((aside) => {
    const kids = [...aside.children] as HTMLElement[]
    kids.forEach((el, i) => {
      const text = normalizeKey(el.textContent || '')
      if (!text) return
      const next = kids[i + 1]
      if (!next) return
      const nextText = normalizeKey(next.textContent || '')
      if ((el.tagName === 'P' || el.tagName === 'SPAN') && text === nextText) el.style.display = 'none'
      if ((el.tagName === 'A' || el.tagName === 'BUTTON') && text === nextText && next.tagName === 'DIV') el.style.display = 'none'
    })
  })
}

// 사이드바 "메뉴 찾기" 통일: 입력이 있는 화면(pc-13·20 등)과 라벨만 있어
// 숨겨지던 화면(pc-03 등)이 섞여 있었다. 라벨을 같은 입력으로 교체하고,
// 입력이 아예 없는 사이드바에는 맨 위에 넣는다. 입력하면 항목이 걸러진다.
// 태블릿 가로 스트립의 가짜 라벨은 제거한다 (검색은 메뉴 패널 입력 몫).
function ensureSidebarSearch(screen: HTMLElement) {
  if (device.value === 'ta') {
    screen.querySelectorAll<HTMLElement>('nav[class*="h-[48px]"] > p').forEach((el) => {
      if (normalizeKey(el.textContent || '') === '메뉴 찾기') el.style.display = 'none'
    })
  }
  screen.querySelectorAll('aside').forEach((aside) => {
    const existing = aside.querySelector<HTMLInputElement>('input[placeholder="메뉴 찾기"], input.service-sidebar-search')
    if (existing) {
      existing.classList.add('service-sidebar-search')
      wireSidebarSearch(aside as HTMLElement, existing)
      return
    }
    const label = [...aside.children].find(el => normalizeKey(el.textContent || '') === '메뉴 찾기') as HTMLElement | undefined
    // 내비게이션 사이드바만 대상: 블로킹 아코디언·인스펙터 같은 aside에
    // 메뉴 찾기 입력을 넣으면 화면이 겹쳐 보인다.
    const navLinks = aside.querySelectorAll('a[href^="#screen"], a[href^="#mo-"]').length
    if (!label && navLinks < 3) return
    const input = document.createElement('input')
    input.type = 'text'
    input.placeholder = t('메뉴 찾기')
    input.setAttribute('aria-label', t('메뉴 찾기'))
    input.className = 'service-sidebar-search'
    if (label) label.replaceWith(input)
    else aside.prepend(input)
    wireSidebarSearch(aside as HTMLElement, input)
  })
}

function wireSidebarSearch(aside: HTMLElement, input: HTMLInputElement) {
  if (input.dataset.shellSearch) return
  input.dataset.shellSearch = '1'
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase()
    let groupLabel: HTMLElement | null = null
    let groupHasVisible = false
    const flushGroup = () => {
      if (groupLabel) groupLabel.style.display = !q || groupHasVisible ? '' : 'none'
    }
    ;[...aside.children].forEach((node) => {
      const el = node as HTMLElement
      if (el === input) return
      const text = normalizeKey(el.textContent || '')
      const isGroupLabel = el.classList.contains('service-side-cat')
        || ((el.tagName === 'P' || el.tagName === 'SPAN') && !el.querySelector('a, button'))
      if (isGroupLabel) {
        flushGroup()
        groupLabel = el
        groupHasVisible = false
        return
      }
      if (el.classList.contains('service-side-top')) {
        flushGroup()
        groupLabel = null
        groupHasVisible = false
      }
      const match = !q || text.toLowerCase().includes(q) || text.includes('메뉴 접기') || el.classList.contains('service-side-toggle')
      el.style.display = match ? '' : 'none'
      if (q && match) el.hidden = false
      if (!q) el.hidden = el.dataset.moreHidden === '1' && el.dataset.moreOpen !== '1'
      if (match) groupHasVisible = true
    })
    flushGroup()
  })
}

// landmark·제목 구조 보강: 화면 안 main이 둘 이상이면 나머지는 landmark에서
// 빼고, 이름 없는 nav/aside에 이름을 주고, h1이 없는 화면(pc-13 등)에는
// 화면 제목을 시각적으로 숨긴 h1으로 넣는다.
function ensureLandmarksAndTitle(screen: HTMLElement) {
  // axe region/landmark (2026-12-17): 화면 파일마다 header/main/footer가
  // div 안에 중첩되거나 빠져 있어 랜드마크가 끊긴다. 셸에서 한 번에 맞춘다.
  const visible = (el: HTMLElement) => el.style.display !== 'none' && !el.hidden
  const headers = [...screen.querySelectorAll<HTMLElement>('header')].filter(visible)
  const banner = headers.find(h => h.classList.contains('service-common-header')) || headers[0]
  headers.forEach((h) => {
    if (h === banner) h.setAttribute('role', 'banner')
    else if (h.hasAttribute('data-board-toolbar')) {
      h.setAttribute('role', 'region')
      if (!h.getAttribute('aria-label')) h.setAttribute('aria-label', '보드 도구')
    } else h.setAttribute('role', 'none')
  })
  screen.querySelectorAll<HTMLElement>('[data-board-toolbar]').forEach((el) => {
    if (el !== banner) el.setAttribute('role', 'region')
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', '보드 도구')
  })
  document.querySelector('#nprogress')?.setAttribute('aria-hidden', 'true')
  const footers = [...screen.querySelectorAll<HTMLElement>('footer')].filter(visible)
  const contentinfo = footers.find(f => f.classList.contains('service-site-footer')) || footers[footers.length - 1]
  footers.forEach(f => f.setAttribute('role',
    f === contentinfo && !f.closest('main, [role="main"]') ? 'contentinfo' : 'none'))

  let mains = [...screen.querySelectorAll<HTMLElement>('main')].filter(visible)
  mains.slice(1).forEach(m => m.setAttribute('role', 'none'))
  const mainCandidates = () => [...screen.children].filter((el): el is HTMLElement =>
    el instanceof HTMLElement && visible(el)
    && !['HEADER', 'FOOTER', 'NAV', 'H1', 'H2', 'H3', 'P', 'SPAN'].includes(el.tagName)
    && el.children.length >= 1 && (el.textContent || '').length > 50
    && !el.classList.contains('service-op-tool')
    && !el.classList.contains('service-studio-modes')
    && !el.classList.contains('service-shell-screen')
    && el.getAttribute('role') !== 'dialog')
  if (mains.length) {
    const outside = mainCandidates().filter(el => !el.contains(mains[0]!) && el !== mains[0])
    const outsideText = outside.reduce((n, el) => n + (el.textContent || '').length, 0)
    const host = mainCandidates().find(el => el.contains(mains[0]!) && el !== mains[0])
    if (host && outsideText > (mains[0]!.textContent || '').length / 3) {
      mains[0]!.setAttribute('role', 'none')
      host.setAttribute('role', 'main')
      host.dataset.serviceMain = '1'
      mains = [host]
    }
  }
  if (!mains.length) {
    // main이 없는 화면은 헤더·푸터·모드 바를 뺀 가장 큰 본문 컨테이너를 main으로.
    const candidates = mainCandidates()
    const host = candidates.sort((a, b) =>
      (b.querySelector('h1, h2') ? 1 : 0) - (a.querySelector('h1, h2') ? 1 : 0)
      || (b.textContent || '').length - (a.textContent || '').length)[0]
    if (host) {
      host.setAttribute('role', 'main')
      host.dataset.serviceMain = '1'
      mains = [host]
    }
  }
  // 같은 이름의 nav/aside가 여럿이면 번호를 붙여 구분한다 (landmark-unique).
  const uniquify = (els: HTMLElement[], fallback: string) => {
    const seen = new Map<string, number>()
    els.filter(visible).forEach((el) => {
      const base = el.getAttribute('aria-label') || fallback
      const n = (seen.get(base) || 0) + 1
      seen.set(base, n)
      el.setAttribute('aria-label', n > 1 ? `${base} ${n}` : base)
    })
  }
  uniquify([...screen.querySelectorAll<HTMLElement>('nav')], '메뉴')
  uniquify([...screen.querySelectorAll<HTMLElement>('aside')], '사이드바 메뉴')
  if (screen.querySelector('h1')) return
  const h1 = document.createElement('h1')
  h1.className = 'service-sr-only'
  h1.textContent = currentTitle.value
  const main = mains[0]
  if (main) main.prepend(h1)
  else screen.insertBefore(h1, screen.firstElementChild?.nextSibling ?? null)
}

// 헤더 그룹 정리 (Cha 2026-12-16): 왼쪽 로고+주 메뉴+CTA, 오른쪽 보조·잔액·프로필.
// 오른쪽 항목을 헤더 끝으로 모으고 앞에 구분선을 둔다. 모바일·블로킹 도구는 제외.
const HEADER_RIGHT = ['도움말', '가이드', 'Guide', '허브', 'Hub', 'MCP', '라이브러리', 'KO', 'EN', 'JA', 'ZH', '프로젝트', 'Project', '개인', 'Personal', '조직', 'Workspace', '워크스페이스', '로그인', '가입하고 시작하기', '새 소식']
function groupHeader(screen: HTMLElement) {
  if (device.value === 'mo' || screenN.value === 42) return
  const first = screen.firstElementChild as HTMLElement | null
  if (!first) return
  const header = (first.tagName === 'HEADER' ? first : first.querySelector<HTMLElement>('header')) || first
  if (!header || header.dataset.grouped) return
  const kids = [...header.children] as HTMLElement[]
  const isRight = (el: HTMLElement) => {
    const t = (el.textContent || '').trim()
    return HEADER_RIGHT.some((k) => t === k || t.startsWith(k + ' ') || t.startsWith(k + '✦') || t.startsWith(k + ' ✦'))
      || /^[A-Z]$/.test(t) || t.includes('✦')
  }
  const right = kids.filter(isRight)
  if (right.length < 2) return
  header.dataset.grouped = '1'
  // 오른쪽 그룹 구분: 보조 링크(가이드·허브·MCP) | 언어 | 프로젝트·크레딧 | 프로필
  const groupOf = (el: HTMLElement) => {
    const txt = (el.textContent || '').trim()
    if (txt.startsWith('로그인') || txt.startsWith('가입')) return 'auth'
    if (/^[A-Z]$/.test(txt)) return 'profile'
    if (['KO', 'EN', 'JA', 'ZH'].includes(txt)) return 'lang'
    if (txt.includes('✦') || txt.startsWith('프로젝트') || txt.startsWith('Project') || txt.startsWith('개인') || txt.startsWith('Personal') || txt.startsWith('조직') || txt.startsWith('Workspace') || txt.startsWith('워크스페이스')) return 'account'
    return 'links'
  }
  const order = ['links', 'lang', 'account', 'profile', 'auth']
  const groups = new Map<string, HTMLElement[]>()
  right.forEach((el) => {
    const g = groupOf(el)
    el.classList.add('service-header-right-item', `service-header-right-${g}`)
    if (!groups.has(g)) groups.set(g, [])
    groups.get(g)!.push(el)
  })
  let isFirstGroup = true
  order.forEach((g) => {
    const items = groups.get(g)
    if (!items?.length) return
    const wrap = document.createElement('span')
    wrap.className = `service-header-group service-header-group-${g}` + (isFirstGroup ? ' service-header-right' : '')
    wrap.setAttribute('aria-label', g === 'links' ? '보조 메뉴' : g === 'lang' ? '언어' : g === 'account' ? '프로젝트와 크레딧' : '프로필')
    items.forEach((el) => wrap.appendChild(el))
    header.appendChild(wrap)
    isFirstGroup = false
  })
}

// 헤더 보조 링크 접기 (Cha "버튼 개수 줄이기로 했는데 뭐가 줄었지?"):
// 요금·Hub·MCP·이용 신청·오디오·Workspace는 더보기 메뉴로 접어 (커뮤니티는 밈·에셋 진입이라 항상 보이게, Cha 2026-12-15)
// 보이는 헤더 버튼을 줄인다. 링크 자체는 그대로 옮겨 기능은 유지한다.
function foldHeaderSecondary(screen: HTMLElement) {
  if (device.value === 'mo') return
  // MCP(43·44)는 전용 상단바가 이미 정리돼 있어 더보기로 접지 않는다
  // (Cha 2026-12-15 MCP 유저플로우 우선, 더보기 접힘 미해소 해소).
  if (screenN.value === 43 || screenN.value === 44) {
    const first = screen.firstElementChild as HTMLElement | null
    const header = (first?.tagName === 'HEADER' ? first : first?.querySelector<HTMLElement>('header')) || first
    if (header) ensureHeaderEntries(header)
    return
  }
  const first = screen.firstElementChild as HTMLElement | null
  if (!first) return
  // 가이드·MCP·워크스페이스 화면은 스크롤 래퍼 안에 header가 들어 있다.
  const header = (first.tagName === 'HEADER' ? first : first.querySelector<HTMLElement>('header')) || first
  // 가이드·허브·MCP는 헤더에 항상 보인다 (Cha 2026-12-13 "Pc버전은 가이드 허브 mcp 헤더에서 빠짐")
  // 단, 블로킹보드(42)는 운영 도구 상단바(파일/편집/보기/추가)가 헤더라
  // 끼워 넣으면 두 번째 줄로 밀려 레이아웃이 깨진다.
  if (screenN.value !== 42) ensureHeaderEntries(header)
  // 헤더 더보기 삭제 (Cha 2026-12-16): 보조·중복 항목은 접지 않고 숨긴다.
  // 같은 진입은 사이드바·푸터·가이드/허브/MCP 고정 항목에 있다.
  const keys = ['오디오', 'Workspace', '워크스페이스', '요금', '이용 신청', '새 소식', '더보기']
  if (screen.querySelector('aside')) keys.push('스튜디오 ▾', '이미지 ▾', '영상 ▾', '스튜디오', '이미지', '영상')
  const labelSet = new Set(keys.flatMap((k) => labelsFor(k)))
  header.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    if (el.closest('.service-more-menu')) return
    const label = normalizeKey(el.textContent || '')
    if (labelSet.has(label)) el.style.display = 'none'
  })
  header.querySelectorAll('.service-more-wrap').forEach(el => el.remove())
}

// 모바일 모션 (Cha "모션안움직임"): 모바일 화면에는 x-rise/kenburns가 없어
// 정적으로 보였다. 본문 블록에 스태거 등장, 큰 이미지에 줌·팬을 얹는다.
// reduced-motion에서는 CSS가 애니메이션을 끄고 콘텐츠는 그대로 보인다.
function applyMobileMotion(screen: HTMLElement) {
  if (device.value !== 'mo' || screen.dataset.motionDone) return
  screen.dataset.motionDone = '1'
  const main = screen.querySelector('main') || screen
  const blocks = [...main.querySelectorAll<HTMLElement>(':scope > *, :scope > * > *')]
    .filter((el) => el.getBoundingClientRect().height > 40)
    .slice(0, 8)
  blocks.forEach((el, i) => {
    if (!el.classList.contains('x-rise')) {
      el.style.setProperty('--i', String(i))
      el.classList.add('x-rise')
    }
  })
  const imgs = [...screen.querySelectorAll<HTMLImageElement>('img')]
    .filter((img) => img.getBoundingClientRect().width >= 200)
  imgs.slice(0, 2).forEach((img) => img.classList.add('x-kenburns'))
}

// 유저플로우 연결 (Cha "연결해"): 랜딩→가입→복귀(생성)→비용 확인→생성→
// 결과→다듬기/라이브러리, 요금→결제 확인→스튜디오를 실제 화면 이동으로 잇는다.
function flowAction(el: HTMLElement): boolean {
  const label = normalizeKey(el.textContent || '').replace(/^[▶✦·\s]+/, '').trim()
  const mo = device.value === 'mo'
  const S = {
    signup: mo ? 22 : 2, gen: mo ? 6 : 13, imgGen: mo ? 5 : 10,
    result: mo ? 8 : 14, imgResult: mo ? 26 : 11, library: mo ? 11 : 19,
    pricing: mo ? 12 : 20, pay: mo ? 29 : 21, post: mo ? 9 : 16, studio: mo ? 3 : 6,
  }
  const inChrome = !!el.closest('header, nav, aside')
  if (labelIs(label, '가입하고 계속')) {
    toast.success(t('가입했어요. 만들던 화면으로 돌아가요'))
    let back = S.gen
    try { const r = Number(sessionStorage.getItem(GUEST_RETURN_KEY)); if (r > 2) back = r; sessionStorage.removeItem(GUEST_RETURN_KEY) } catch { /* noop */ }
    setGuest(false)
    goTo(back); return true
  }
  // 둘러보기 중 생성(크레딧 필요) → 가입 창. 가입 후 이 화면으로 돌아온다.
  if (isGuest() && screenN.value > 2 && !inChrome && /^(생성하기|생성 ·|생성$|영상 만들기|이미지 만들기)/.test(label)) {
    openShellDialog({
      title: t('가입하고 만들기'),
      desc: t('만들려면 크레딧이 필요해요. 가입하면 지금 화면으로 돌아와 바로 이어서 만들 수 있어요.'),
      confirmLabel: t('가입하고 계속'), danger: false, input: null,
      onConfirm: () => {
        try { sessionStorage.setItem(GUEST_RETURN_KEY, String(screenN.value)) } catch { /* noop */ }
        goTo(S.signup)
      },
    })
    return true
  }
  if (labelIs(label, '가입하고 시작하기')) {
    goTo(screenN.value === S.signup ? S.gen : S.signup); return true
  }
  const onGen = screenN.value === S.gen || screenN.value === S.imgGen
  if (onGen && labelIs(label, '길이를 골라 주세요')) {
    // 비용 확인 단계로 가려면 길이부터: 길이 선택 메뉴를 바로 연다.
    const screen = stageRef.value?.querySelector<HTMLElement>('.screen')
    const lenBtn = [...(screen?.querySelectorAll<HTMLElement>('a, button') || [])]
      .find((b) => normalizeKey(b.textContent || '').startsWith('길이'))
    if (lenBtn && lenBtn !== el) lenBtn.click()
    else toast(t('먼저 길이를 골라 주세요'))
    return true
  }
  if (onGen && /^(생성하기|생성 ·)/.test(label)) {
    const credit = label.match(/✦\s*([\d,]+)/)?.[1] || label.match(/([\d,]+)\s*크레딧/)?.[1]
    openShellDialog({
      title: t('비용 확인'),
      desc: (credit ? `${t('이번 생성에')} ✦ ${credit} ${t('크레딧이 차감돼요.')}` : t('생성 전에 크레딧이 차감돼요.')) + ' ' + t('청구는 여유 구간을 포함한 실제 생성 길이 기준이에요. 결과 길이와 생성 길이는 견적에서 함께 보여 드려요.') + ' ' + t('생성 실패 시 차감된 크레딧은 자동 복구됩니다.'),
      confirmLabel: t('생성하기'), danger: false, input: null,
      onConfirm: () => {
        if ((window as any).__xGenBusy) return
        ;(window as any).__xGenBusy = true
        setTimeout(() => { (window as any).__xGenBusy = false }, 1200)
        generatingToast('생성하고 있어요', '생성이 완료됐어요')
        setTimeout(() => goTo(screenN.value === S.imgGen ? S.imgResult : S.result), 1100)
      },
    })
    return true
  }
  const onResult = screenN.value === S.result || screenN.value === S.imgResult
  if (onResult && !inChrome) {
    if (labelHas(label, '라이브러리')) { goTo(S.library); return true }
    if (labelIs(label, '업스케일', '업스케일링')) { goTo(S.post, null, 'upscale-video'); return true }
    if (labelIs(label, '수정하기')) { goTo(S.gen, null, 'general'); return true }
    if (labelHas(label, '다시 생성', '다시 만들기')) { goTo(S.gen); return true }
  }
  if (screenN.value === S.pricing && !inChrome && labelHas(label, '구독', '결제', '구매')) {
    goTo(S.pay); return true
  }
  if (screenN.value === S.pay && !inChrome && labelHas(label, '결제하기', '결제 확인', '구독 시작')) {
    openShellDialog({
      title: t('결제 확인'), desc: t('프로토타입이라 실제 결제는 일어나지 않아요.'),
      confirmLabel: t('확인'), danger: false, input: null,
      onConfirm: () => { toast.success(t('구독이 시작됐어요')); goTo(S.studio) },
    })
    return true
  }
  return false
}

// 비동기 화면은 늦게 그려져 공통 헤더가 지워지거나 자체 헤더가 뒤늦게
// 나타날 수 있다 — 공통 헤더가 없을 때만 다시 넣고 자체 헤더를 숨긴다.
const moHeaderObserved = new WeakSet<HTMLElement>()
function watchMobileHeader(screen: HTMLElement) {
  if (moHeaderObserved.has(screen)) return
  moHeaderObserved.add(screen)
  const observer = new MutationObserver(() => {
    const shell = screen.querySelector<HTMLElement>(':scope > .service-common-header')
    if (!shell) {
      ensureCommonHeader(screen)
      ensureMobileMenu(screen)
    } else {
      hideScreenHeaders(screen, shell)
    }
    hideMobileAiDuplicates(screen)
  })
  observer.observe(screen, { childList: true, subtree: true })
  setTimeout(() => observer.disconnect(), 15000)
}

// 모바일 AI 입구는 하단 플로팅 하나로 통일 (Cha 2026-12-16): 헤더·본문에
// 있던 같은 이름 버튼은 숨긴다. 다른 이름의 맥락 버튼은 그대로 둔다.
function hideMobileAiDuplicates(screen: HTMLElement) {
  const aiLabels = labelsFor('AI 제작 맡기기')
  screen.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    if (el.closest('[data-service-mo-header]')) return
    const label = normalizeKey(el.textContent || '')
    if (aiLabels.includes(label)) el.style.display = 'none'
  })
}

// 맥락 버튼 라벨 → 시작 모드. 진입점은 'AI 제작 맡기기' 하나로 통일됐고
// 질문 모드는 패널 안 토글로 바꾼다. 번역된 상태에서도 동작하게 전 언어 라벨을 본다.
function vibeModeForLabel(label: string): 'create' | null {
  const groups: ['create', string[]][] = [
    ['create', ['AI 제작 맡기기']],
  ]
  for (const [mode, keys] of groups) {
    if (keys.some((k) => label.includes(k))) return mode
    for (const dict of Object.values(dicts)) {
      if (!dict) continue
      for (const k of keys) {
        const t = dict[k]
        if (t && label.includes(t)) return mode
      }
    }
  }
  return null
}

function onServiceClick(e: MouseEvent) {
  // 화면 안 토글 등으로 Vue가 다시 그리면 주입한 버튼·푸터 래퍼가 지워질 수 있어
  // 클릭 뒤에 한 번 더 보강한다 (멱등이라 이미 있으면 아무 일도 안 한다).
  nextTick(() => enhanceScreen())
  const target = e.target as HTMLElement | null
  // 사이드패널 안 클릭은 패널이 처리한다.
  if (target?.closest?.('.vibe-panel, .vibe-backdrop')) return
  if (genericMenu.value && !target?.closest?.('.generic-menu')) closeGenericMenu()
  const flowEl = target?.closest?.('a, button') as HTMLElement | null
  // 랜딩(로그인 전)에서 다른 화면으로 가면 둘러보기 상태로 표시한다 (가입 창으로 가는 것은 제외)
  if (screenN.value === 1 && flowEl) {
    const href = flowEl.getAttribute('href') || ''
    const m = href.match(/#(?:screen-|mo-|screen-ta-)?(\d+)$/)
    if (m && Number(m[1]) > 2) setGuest(true)
  }
  if (flowEl && !flowEl.closest('.generic-menu, .shell-dialog, .service-more-menu') && flowAction(flowEl)) {
    e.preventDefault()
    return
  }
  const a = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
  if (!a) {
    // 순서 바꾸기 드래그 핸들은 끌어야 동작한다 — 클릭만으로는 힌트를 준다.
    const handle = target?.closest?.('.cut-drag-handle') as HTMLElement | null
    if (handle) toast(t('끌어서 순서를 바꿀 수 있어요'))
    const plainBtn = target?.closest?.('button, [role="button"]') as HTMLElement | null
    // 이미 선택된 토글·필터·탭을 다시 눌러도 반응이 보이게 펄스를 준다.
    if (plainBtn && !plainBtn.hasAttribute('disabled')) {
      plainBtn.classList.remove('x-selected-pulse')
      void plainBtn.offsetWidth
      plainBtn.classList.add('x-selected-pulse')
      setTimeout(() => plainBtn.classList.remove('x-selected-pulse'), 500)
    }
    if (plainBtn && !plainBtn.closest('.generic-menu, .shell-dialog, .vibe-panel') && plainButtonAction(plainBtn)) return
    // 복사·다운로드 일반 버튼은 토스트로 반응한다 (기존 클릭 동작은 그대로 둔다).
    // 라벨은 번역된 상태일 수 있어 전 언어 표기를 함께 본다.
    const btnLabel = normalizeKey(target?.closest?.('button')?.textContent || '')
    if (btnLabel && btnLabel.length <= 24) {
      if (/복사|copy|コピー|复制/i.test(btnLabel)) toast.success(t('복사했어요'))
      else if (/다운로드|download|ダウンロード|下载/i.test(btnLabel)) toast.success(t('다운로드를 시작했어요'))
    }
    return
  }
  // 허브 관련 링크와 화면별 ? 버튼은 외부 허브를 새 창으로 연다 (정책 제49조).
  const hubArticle = a.dataset.hubArticle
  if (hubArticle && hubItemBySlug(hubArticle)) {
    e.preventDefault()
    openGuide(hubArticle)
    return
  }
  const helpButton = a.querySelector('button') || a
  const helpLabel = normalizeKey(helpButton.getAttribute('aria-label') || '')
  const isHelpButton = labelsFor('사용법').includes(helpLabel) || normalizeKey(helpButton.textContent || '') === '?'
  if (isHelpButton && guideSlug.value) {
    e.preventDefault()
    openGuide(guideSlug.value)
    return
  }
  // 맥락 버튼은 화면 이동이 아니라 하나의 AI 패널 진입점이다(시작 모드만 다름).
  const label = a.textContent || ''
  const vibeMode = vibeModeForLabel(label)
  if (vibeMode) {
    e.preventDefault()
    openAiEntry()
    return
  }
  // 화면 링크는 번호만 취해서 현재 기기 안에서 이동한다
  // (PC 화면의 #screen-13, 태블릿 화면의 #screen-ta-13 모두 13번 화면).
  const id = (a.getAttribute('href') || '').slice(1)
  const parsedN = parseScreenId(id)
  if (!parsedN) return // 화면 이동이 아닌 앵커는 네이티브 동작 유지
  const n = removedHomeTarget(device.value, parsedN)
  e.preventDefault()
  if (n === screenN.value) {
    // 드롭다운형 설정 버튼(비율·품질·길이·소리·모델 등)은 선택지 메뉴를 연다.
    // Button as="a"로 바뀐 화면은 앵커 자체가 버튼이라 안쪽 button이 없다.
    const btn = (a.querySelector('button') || a) as HTMLElement
    const menu = matchGenericMenu(btn)
    if (menu) openGenericMenu(btn, menu)
    else if (shellAction(a, btn)) { /* 액션 라벨은 실제 동작으로 반응 */ }
    else markSelected(a) // 그 외 화면 안 컨트롤(토글·탭·칩)은 선택 표시로 반응
  } else goTo(n)
}

// ---- 셸 액션: 자기 화면 링크 중 액션 라벨(저장·복사·생성·편집 등)은
// 선택 링만으로 끝내지 않고 실제 동작(토스트·모달·토글·파일 선택·이동)으로 반응한다.
// 삭제·결제처럼 되돌리기 어려운 것은 확인 모달을 거치고, 아직 없는 기능은
// '준비 중'이라고 솔직히 알린다. 라벨은 번역된 상태일 수 있어 전 언어 표기를 본다.
interface ShellDialog {
  title: string
  desc: string
  confirmLabel: string
  danger: boolean
  input: string | null
  onConfirm: (input: string) => void
}
const shellDialog = ref<ShellDialog | null>(null)
const shellDialogInputRef = ref<HTMLInputElement | null>(null)
let shellDialogOpener: HTMLElement | null = null
function openShellDialog(d: ShellDialog) {
  shellDialogOpener = document.activeElement as HTMLElement | null
  shellDialog.value = d
  nextTick(() => {
    const input = shellDialogInputRef.value
    if (input) { input.focus(); input.select() }
    else rootRef.value?.querySelector<HTMLElement>('.shell-dialog-cancel')?.focus()
  })
}
function closeShellDialog() {
  shellDialog.value = null
  nextTick(() => shellDialogOpener?.focus?.())
}
function confirmShellDialog() {
  const d = shellDialog.value
  if (!d) return
  shellDialog.value = null
  d.onConfirm(d.input ?? '')
  nextTick(() => shellDialogOpener?.focus?.())
}

function labelIs(label: string, ...keys: string[]): boolean {
  return keys.some((k) => labelsFor(k).includes(label))
}
function labelHas(label: string, ...keys: string[]): boolean {
  return keys.some((k) => labelsFor(k).some((v) => v && label.includes(v)))
}
// 버튼이 속한 카드/행 컨테이너와 그 안의 프롬프트·이미지를 찾는다.
function cardOf(el: HTMLElement): HTMLElement {
  return (el.closest('article, li, [data-slot="card"]') as HTMLElement | null)
    || (el.parentElement?.parentElement as HTMLElement | null) || el
}
function promptTextOf(el: HTMLElement): string {
  const card = cardOf(el)
  const ta = card.querySelector('textarea') as HTMLTextAreaElement | null
  if (ta?.value.trim()) return ta.value.trim()
  const ps = [...card.querySelectorAll('p')].map((p) => normalizeKey(p.textContent || ''))
    .filter((v) => v.length >= 8)
  return ps.sort((x, y) => y.length - x.length)[0] || ''
}
function pickFile(el: HTMLElement, done: string) {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*,video/*,audio/*'
  input.style.display = 'none'
  document.body.appendChild(input)
  input.addEventListener('change', () => {
    const name = input.files?.[0]?.name
    if (name) {
      toast.success(`${t(done)}: ${name}`)
      el.classList.add('service-selected')
    }
    input.remove()
  })
  input.click()
}
function togglePressed(el: HTMLElement, onMsg: string, offMsg: string) {
  const on = el.getAttribute('aria-pressed') !== 'true'
  el.setAttribute('aria-pressed', on ? 'true' : 'false')
  el.classList.toggle('service-selected', on)
  toast(on ? t(onMsg) : t(offMsg))
}
function applyFilter(el: HTMLElement, filter: string, msg: string) {
  const img = cardOf(el).querySelector('img') as HTMLImageElement | null
    || stageRef.value?.querySelector('.screen img') as HTMLImageElement | null
  if (img) {
    const cur = img.dataset.shellFilter || ''
    img.dataset.shellFilter = cur === filter ? '' : filter
    img.style.filter = img.dataset.shellFilter
    toast(img.dataset.shellFilter ? t(msg) : t('효과를 껐어요'))
  } else toast(t(msg))
  el.classList.toggle('service-selected')
}
function generatingToast(startMsg: string, doneMsg: string) {
  const id = toast.loading(t(startMsg))
  setTimeout(() => toast.success(t(doneMsg), { id }), 1400)
}
// 정보/편집 패널: 카드 아래에 셸 패널을 토글한다.
function toggleCardPanel(el: HTMLElement, kind: 'info' | 'edit') {
  const card = cardOf(el)
  const existing = card.parentElement?.querySelector(`:scope > .shell-card-panel[data-kind="${kind}"]`)
  const expanded = el.getAttribute('aria-expanded') === 'true'
  if (existing && expanded) {
    existing.remove()
    el.setAttribute('aria-expanded', 'false')
    el.classList.remove('service-selected')
    return
  }
  existing?.remove()
  const panel = document.createElement('div')
  panel.className = 'shell-card-panel'
  panel.dataset.kind = kind
  if (kind === 'info') {
    const lines = [...card.querySelectorAll('p')]
      .map((p) => normalizeKey(p.textContent || '')).filter(Boolean)
    panel.textContent = [...new Set(lines)].slice(0, 6).join(' · ') || t('정보가 없어요')
  } else {
    const tools: [string, string][] = [
      ['자르기·회전', 'rotate(-1deg)'], ['밝기', 'brightness(1.15)'], ['색 보정', 'saturate(1.3) contrast(1.05)'],
    ]
    for (const [name, fx] of tools) {
      const b = document.createElement('button')
      b.type = 'button'
      b.textContent = name
      b.addEventListener('click', () => {
        const img = card.querySelector('img') as HTMLImageElement | null
        if (img) {
          if (fx.startsWith('rotate')) img.style.transform = img.style.transform ? '' : fx
          else img.style.filter = img.style.filter === fx ? '' : fx
        }
        b.classList.toggle('service-selected')
        toast(t('적용했어요'))
      })
      panel.appendChild(b)
    }
  }
  card.after(panel)
  el.setAttribute('aria-expanded', 'true')
  el.classList.add('service-selected')
}

// 일반 버튼 중 핸들러가 없거나 이미 선택된 상태라 반응이 없는 라벨을 셸이 받는다.
// (런타임 클릭 감사에서 죽은 것으로 실측된 라벨만 — 동작하는 버튼은 건드리지 않는다.)
function plainButtonAction(btn: HTMLElement): boolean {
  const raw = normalizeKey(btn.textContent || '')
  const aria = normalizeKey(btn.getAttribute('aria-label') || '')
  const label = raw.replace(/^[▶✦·\s]+/, '').trim()
  const screen = stageRef.value?.querySelector<HTMLElement>('.screen')
  const done = (fn: () => void) => { fn(); return true }
  const selectedAlready = btn.classList.contains('toggle-active')
    || btn.getAttribute('aria-pressed') === 'true' || btn.getAttribute('aria-selected') === 'true'

  if (labelIs(label, '가입하고 시작하기') && screen?.querySelector('.x-scrim')) {
    return done(() => toast(t('이미 가입 창이 열려 있어요')))
  }
  if (/^전체\d*$/.test(label) && selectedAlready) return done(() => toast(t('이미 전체를 보고 있어요')))
  if (labelIs(label, '따뜻한', '드라마', '시트', '차분한 남성') && selectedAlready) {
    return done(() => toast(`${label} ${t('선택 중이에요')}`))
  }
  if (labelIs(label, '전체화면') || aria === '전체화면') {
    return done(() => {
      const video = screen?.querySelector('video') as HTMLVideoElement | null
      const target = (video?.closest('div') || screen) as HTMLElement | null
      target?.requestFullscreen?.().catch(() => toast(t('전체화면을 열 수 없어요')))
      toast(t('전체화면으로 봐요'))
    })
  }
  if (labelIs(label, '재생') || aria === '재생') {
    return done(() => {
      const video = screen?.querySelector('video') as HTMLVideoElement | null
      if (video) {
        if (video.paused) { void video.play().catch(() => {}); toast(t('재생해요')) }
        else { video.pause(); toast(t('일시정지했어요')) }
      } else toast(t('재생해요'))
    })
  }
  if (labelIs(label, '텍스트로 영상 만들기', '이미지로 영상 만들기')) {
    return done(() => goTo(13))
  }
  if (labelHas(label, '영상 한 컷 만들기')) return done(() => goTo(13))
  if (labelIs(label, '오디오')) return done(() => goTo(16, null, 'lipsync'))
  if (labelIs(label, '그리드 보기')) {
    return done(() => {
      btn.classList.toggle('service-selected')
      toast(t('그리드로 봐요'))
    })
  }
  if (labelIs(label, '구독', '월간 결제', '연간 결제')) {
    return done(() => openShellDialog({
      title: label, desc: t('프로토타입이라 실제 결제는 일어나지 않아요.'), confirmLabel: t('확인'),
      danger: false, input: null, onConfirm: () => toast(t('확인했어요')),
    }))
  }
  if (labelIs(label, '예시 보기')) {
    return done(() => { if (guideSlug.value) openGuide(guideSlug.value); else toast(t('예시를 보여드려요')) })
  }
  if (aria.includes('끌어 옮기기')) return done(() => toast(t('끌어서 옮길 수 있어요')))
  if (aria.includes('레이어 앞으로')) {
    return done(() => {
      const row = btn.closest('li, [class*="layer"]') as HTMLElement | null
      const prev = row?.previousElementSibling
      if (row && prev) row.parentElement?.insertBefore(row, prev)
      toast(t('레이어를 앞으로 옮겼어요'))
    })
  }
  // 워크스페이스 탭: 같은 이름의 섹션으로 스크롤한다.
  if (labelIs(label, '소유자', '조직 개요', '구성원', '초대', '프로젝트 예산')) {
    return done(() => {
      btn.classList.add('service-selected')
      const heads = [...(screen?.querySelectorAll('h1, h2, h3, h4, strong, p') || [])]
      const hit = heads.find((h) => normalizeKey(h.textContent || '') === label)
      if (hit) hit.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else toast(label)
    })
  }
  // 신청 폼 안내 버튼: 해당 입력칸으로 포커스한다.
  if (labelHas(label, '입력해 주세요')) {
    return done(() => {
      const inputs = [...(screen?.querySelectorAll('input') || [])] as HTMLInputElement[]
      const target = label.includes('이메일')
        ? inputs.find((i) => i.type === 'email' || (i.placeholder || '').includes('메일')) || inputs[1]
        : inputs[0]
      target?.focus()
      toast(label)
    })
  }
  // MCP 안내 단계 카드·앵글 변경
  if (/^01설정/.test(label)) return done(() => toast(t('설정 → 플러그인 → 추가 순서로 연결해요')))
  if (labelIs(label, '앵글 변경')) {
    return done(() => openGenericMenu(btn, {
      options: ['정면', '부감', '앙각', '측면'].map((v) => ({ value: v, label: v })),
      current: '', apply: (v) => toast.success(`${v} ${t('적용했어요')}`),
    }))
  }
  if (labelHas(label, '프롬프트 자동 보정', '프롬프트 다시 쓰기')) return done(() => openSidePanel('create'))
  if (labelIs(label, '즐겨찾기만')) return done(() => togglePressed(btn, '즐겨찾기만 보여요', '전부 보여요'))
  // 블로킹보드 도구 막대
  if (labelIs(label, '단축키')) {
    return done(() => openShellDialog({
      title: t('단축키'), desc: 'V 이동 · H 탐색 · T 태그 · Space 재생 · ←/→ 프레임 이동',
      confirmLabel: t('확인'), danger: false, input: null, onConfirm: () => {},
    }))
  }
  if (labelIs(label, '컷 삭제')) {
    return done(() => openShellDialog({
      title: t('컷을 삭제할까요?'), desc: t('삭제하면 되돌릴 수 없어요.'), confirmLabel: t('삭제'),
      danger: true, input: null, onConfirm: () => toast.success(t('삭제했어요')),
    }))
  }
  if (labelIs(label, '컷 복사')) return done(() => toast.success(t('컷을 복사했어요')))
  if (/^(이미지→공간|영상 프롬프트 묘사|스킬 영상 프롬프트)✦\d+$/.test(label)) {
    return done(() => openShellDialog({
      title: label, desc: t('크레딧이 차감돼요. 프로토타입이라 실제로 차감되지는 않아요.'),
      confirmLabel: t('실행'), danger: false, input: null,
      onConfirm: () => generatingToast('생성하고 있어요', '생성이 완료됐어요'),
    }))
  }
  if (labelIs(label, '기본', '이동', '사진 동선', '연출안', '선택 도구', '탐색 도구', '태그 도구',
    '전체 보기', '레이어', '컷·액션', '이전 프레임', '추가', '이벤트', '연출 검사 패널')) {
    return done(() => {
      const group = btn.parentElement
      group?.querySelectorAll('button').forEach((b) => b.classList.remove('service-selected'))
      btn.classList.add('service-selected')
      btn.setAttribute('aria-pressed', 'true')
      toast(`${label} ${t('도구를 골랐어요')}`)
    })
  }
  return false
}

function shellAction(a: HTMLAnchorElement, btn: HTMLElement): boolean {
  const raw = normalizeKey(btn.textContent || '')
  const aria = normalizeKey(btn.getAttribute('aria-label') || '')
  const label = raw.replace(/^[▼▲⤴⧉↻▶«»+✕✓·\s]+/, '').trim()
  const screen = stageRef.value?.querySelector<HTMLElement>('.screen')
  const done = (fn: () => void) => { fn(); return true }

  // 아직 없는 기능: 가짜 성공 대신 솔직히 알린다.
  if (labelHas(raw, '곧 출시', '별도 개발')) return done(() => toast(t('아직 준비 중이에요')))
  // 언어 선택 (KO 버튼·언어 행)
  if (/^(🌐\s*)?(KO|EN|JA|ZH)(\s*▾)?$/.test(raw) || labelIs(label, '언어 한국어 ›', '언어')) {
    return done(() => openGenericMenu(btn, {
      options: LANGS.map((l) => ({ value: l, label: l.toUpperCase() })),
      current: lang.value,
      apply: (v) => { switchLang(v as Lang); replaceToken(btn, ['KO', 'EN', 'JA', 'ZH'], v.toUpperCase()) },
    }))
  }
  // 글자 크기 A−/A+: 카드 프롬프트 글자를 키우고 줄인다.
  if (raw === 'A−' || raw === 'A+') {
    return done(() => {
      const card = cardOf(btn)
      const ps = [...card.querySelectorAll('p')].filter((p) => (p.textContent || '').trim().length >= 8)
      const target = (ps.sort((x, y) => (y.textContent || '').length - (x.textContent || '').length)[0]
        || screen) as HTMLElement | undefined
      if (!target) return
      const cur = parseFloat(target.dataset.shellFont || '13')
      const next = Math.min(20, Math.max(10, cur + (raw === 'A+' ? 1.5 : -1.5)))
      target.dataset.shellFont = String(next)
      target.style.fontSize = `${next}px`
      toast(`${t('글자 크기')} ${next}px`)
    })
  }
  // 전체 프롬프트 보기: 펼치고 접는다.
  if (labelHas(label, '전체 프롬프트 보기', '프롬프트 접기')) {
    return done(() => {
      const expanded = btn.getAttribute('aria-expanded') === 'true'
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true')
      replaceToken(btn, ['▼', '▲'], expanded ? '▼' : '▲')
      const card = cardOf(btn)
      card.querySelectorAll('p').forEach((p) => p.classList.toggle('service-prompt-expanded', !expanded))
      btn.classList.toggle('service-selected', !expanded)
    })
  }
  // 복사: 카드 프롬프트를 실제로 클립보드에 넣는다.
  if (labelHas(label, '복사')) {
    return done(() => {
      const text = promptTextOf(btn)
      if (text && navigator.clipboard) void navigator.clipboard.writeText(text).catch(() => {})
      toast.success(t('복사했어요'))
    })
  }
  // 다운로드: 카드 이미지가 있으면 실제로 내려받는다.
  if (labelHas(label, '다운로드')) {
    return done(() => {
      const img = cardOf(btn).querySelector('img') as HTMLImageElement | null
      if (img?.src) {
        const link = document.createElement('a')
        link.href = img.src
        link.download = 'xconda-result'
        link.click()
      }
      toast.success(t('다운로드를 시작했어요'))
    })
  }
  // 삭제·결제 등 되돌리기 어려운 액션: 확인 모달.
  if (labelIs(label, '삭제', '지우기') || labelHas(label, '삭제하기')) {
    return done(() => openShellDialog({
      title: t('삭제할까요?'), desc: t('삭제하면 되돌릴 수 없어요.'), confirmLabel: t('삭제'),
      danger: true, input: null,
      onConfirm: () => { cardOf(btn).style.display = 'none'; toast.success(t('삭제했어요')) },
    }))
  }
  if (labelHas(label, '결제', '구매', '충전', '구독하기', '해지', '환불')) {
    return done(() => openShellDialog({
      title: label, desc: t('프로토타입이라 실제 결제는 일어나지 않아요.'), confirmLabel: t('확인'),
      danger: false, input: null, onConfirm: () => toast(t('확인했어요')),
    }))
  }
  if (labelIs(label, '검색어 지우기')) {
    return done(() => {
      const input = screen?.querySelector('input[type="search"], input[placeholder*="검색"]') as HTMLInputElement | null
      if (input) { input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); input.focus() }
      toast(t('검색어를 지웠어요'))
    })
  }
  // 생성류: 진행 → 완료 토스트.
  if (labelIs(label, '영상 생성', '이미지 생성', '텍스트 프리뷰 생성 · 무료', '다시 실행', '생성하기', '만들기')) {
    return done(() => generatingToast('생성하고 있어요', '생성이 완료됐어요'))
  }
  if (labelHas(label, '다른 모델로 시도')) {
    return done(() => {
      replaceToken(btn, ['Kling 4.0', 'Seedance 2.5'], label.includes('Kling') ? 'Seedance 2.5' : 'Kling 4.0')
      generatingToast('다른 모델로 다시 생성하고 있어요', '생성이 완료됐어요')
    })
  }
  if (labelIs(label, '생성 대기 중', '영상 생성 중')) {
    return done(() => toast(t('생성이 끝나면 알려드릴게요')))
  }
  // 프롬프트·참조 가져오기: 화면 입력칸에 프롬프트를 채운다.
  if (labelHas(label, '가져오기')) {
    return done(() => {
      const text = promptTextOf(btn)
      const ta = screen?.querySelector('textarea') as HTMLTextAreaElement | null
      if (ta && text) {
        ta.value = text
        ta.dispatchEvent(new Event('input', { bubbles: true }))
        ta.focus()
      }
      toast.success(t('프롬프트와 참조를 가져왔어요'))
    })
  }
  // AI 다듬기류: 같은 AI 패널을 연다.
  if (labelHas(label, '프롬프트 다시 쓰기', '프롬프트 자동 보정', '글자 고치기')) {
    return done(() => openSidePanel('create'))
  }
  // 저장류
  if (labelHas(label, '저장')) {
    return done(() => { btn.classList.add('service-selected'); toast.success(t('저장했어요')) })
  }
  if (labelIs(label, '이번만 쓰기')) {
    return done(() => togglePressed(btn, '이번 생성에만 써요', '이번만 쓰기를 껐어요'))
  }
  // 정보/편집 패널 토글 (결과 카드)
  if (labelIs(label, '정보')) return done(() => toggleCardPanel(btn, 'info'))
  if (labelIs(label, '편집')) return done(() => toggleCardPanel(btn, 'edit'))
  // 메뉴 접기/펼치기: 사이드바를 실제로 접는다.
  if (labelHas(label, '메뉴 접기', '메뉴 펼치기')) {
    return done(() => {
      const aside = btn.closest('aside') as HTMLElement | null
      const collapsed = aside?.classList.toggle('service-aside-collapsed')
      replaceToken(btn, ['« 메뉴 접기', '» 메뉴 펼치기', '메뉴 접기', '메뉴 펼치기'],
        collapsed ? '» 메뉴 펼치기' : '« 메뉴 접기')
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true')
    })
  }
  // 파일 넣기류
  if (labelIs(label, '사진 넣기', '파일 올리기', '바꾸기') || /^@Image\d+ (선택|필수)$/.test(label) || raw === '+') {
    return done(() => pickFile(btn, '파일을 넣었어요'))
  }
  // 이름 바꾸기: 입력 모달로 카드 제목을 바꾼다.
  if (labelIs(label, '이름 바꾸기')) {
    return done(() => {
      const card = cardOf(btn)
      const title = card.querySelector('h1, h2, h3, strong, p') as HTMLElement | null
      openShellDialog({
        title: t('이름 바꾸기'), desc: '', confirmLabel: t('저장'), danger: false,
        input: normalizeKey(title?.textContent || ''),
        onConfirm: (v) => { if (title && v.trim()) title.textContent = v.trim(); toast.success(t('저장했어요')) },
      })
    })
  }
  // 조명/앵글/필터: 선택지 메뉴 + 이미지 효과
  if (labelIs(label, '조명 바꾸기', '앵글 바꾸기', '필터')) {
    const opts: [string, string][] = labelIs(label, '필터')
      ? [['원본', ''], ['밝게', 'brightness(1.15)'], ['선명하게', 'contrast(1.15) saturate(1.2)'], ['흑백', 'grayscale(1)']]
      : labelIs(label, '조명 바꾸기')
        ? [['자연광', 'brightness(1.05)'], ['노을', 'sepia(0.35) saturate(1.3)'], ['밤', 'brightness(0.75) hue-rotate(15deg)']]
        : [['정면', ''], ['부감', 'perspective(600px) rotateX(6deg)'], ['앙각', 'perspective(600px) rotateX(-6deg)']]
    return done(() => openGenericMenu(btn, {
      options: opts.map(([v]) => ({ value: v, label: v })),
      current: '',
      apply: (v) => {
        const fx = opts.find(([name]) => name === v)?.[1] || ''
        const img = cardOf(btn).querySelector('img') as HTMLImageElement | null
          || screen?.querySelector('img') as HTMLImageElement | null
        if (img) { if (fx.includes('perspective')) img.style.transform = fx; else img.style.filter = fx }
        toast.success(`${v} ${t('적용했어요')}`)
      },
    }))
  }
  // 이미지 보정 도구: 실제 CSS 효과 토글
  const fxMap: Record<string, string> = {
    '자르기·회전 무료': 'rotate(-1deg)', '밝기 무료': 'brightness(1.15)', '색 보정': 'saturate(1.3) contrast(1.05)',
    '업스케일': 'contrast(1.08) saturate(1.1)', '디테일 보정': 'contrast(1.12)', '바깥 늘리기': 'scale(1.04)',
    '부분 고치기': 'brightness(1.08)',
  }
  const fx = fxMap[label]
  if (fx) {
    return done(() => {
      const img = cardOf(btn).querySelector('img') as HTMLImageElement | null
        || screen?.querySelector('img') as HTMLImageElement | null
      if (img) {
        if (fx.startsWith('rotate') || fx.startsWith('scale')) img.style.transform = img.style.transform === fx ? '' : fx
        else img.style.filter = img.style.filter === fx ? '' : fx
      }
      btn.classList.toggle('service-selected')
      toast(t('적용했어요'))
    })
  }
  // 사용법 따라 하기: 가이드 영상으로
  if (labelHas(label, '사용법 따라 하기')) {
    return done(() => { if (guideSlug.value) openGuide(guideSlug.value); else goTo(24) })
  }
  // 토글류
  if (labelIs(label, '끝나면 알림')) return done(() => togglePressed(btn, '끝나면 알려드릴게요', '알림을 껐어요'))
  if (labelIs(label, '즐겨찾기') || aria === '즐겨찾기') return done(() => togglePressed(btn, '즐겨찾기에 추가했어요', '즐겨찾기에서 뺐어요'))
  if (labelIs(label, '즐겨찾기만')) return done(() => togglePressed(btn, '즐겨찾기만 보여요', '전부 보여요'))
  // 더보기(⋯): 액션 메뉴
  if (labelIs(label, '더보기') || aria === '더보기') {
    return done(() => openGenericMenu(btn, {
      options: ['이름 바꾸기', '공유', '삭제'].map((v) => ({ value: v, label: v })),
      current: '',
      apply: (v) => {
        if (v === '삭제') {
          openShellDialog({
            title: t('삭제할까요?'), desc: t('삭제하면 되돌릴 수 없어요.'), confirmLabel: t('삭제'),
            danger: true, input: null,
            onConfirm: () => { cardOf(btn).style.display = 'none'; toast.success(t('삭제했어요')) },
          })
        } else if (v === '공유') toast.success(t('공유 링크를 복사했어요'))
        else toast(t('이름을 바꿀 수 있어요'))
      },
    }))
  }
  if (labelHas(label, '공유')) {
    return done(() => {
      if (navigator.clipboard) void navigator.clipboard.writeText(window.location.href).catch(() => {})
      toast.success(t('공유 링크를 복사했어요'))
    })
  }
  // 추가류: 목록에 새 항목을 실제로 넣는다.
  if (labelIs(label, '+ 컷', '컷', '+ 씬', '씬', '+ 에피소드', '에피소드', '+ 새 폴더', '새 폴더') || raw.startsWith('+ ')) {
    return done(() => {
      const name = label.replace(/^\+\s*/, '')
      const row = document.createElement('div')
      row.className = 'shell-added-row'
      row.textContent = `${t('새')} ${name}`
      const parent = a.parentElement
      if (parent) parent.insertBefore(row, a)
      toast.success(`${name} ${t('추가했어요')}`)
    })
  }
  // 화면 이동 매핑 (자기 링크로 남은 도구 진입점)
  const navMap: Record<string, number> = device.value === 'mo'
    ? { '텍스트로 영상 만들기': 6, '이미지로 영상 만들기': 6, '추가하러 가기 →': 11, '추가하러 가기': 11 }
    : { '텍스트로 영상 만들기': 13, '이미지로 영상 만들기': 13, '추가하러 가기 →': 19, '추가하러 가기': 19 }
  const navTarget = navMap[label]
  if (navTarget && navTarget !== screenN.value) return done(() => goTo(navTarget))
  // 영상 보기: 화면 영상을 재생한다.
  if (labelIs(label, '영상 보기')) {
    return done(() => {
      const video = screen?.querySelector('video') as HTMLVideoElement | null
      if (video) { void video.play().catch(() => {}); video.scrollIntoView({ behavior: 'smooth', block: 'center' }) }
      else toast(t('영상을 재생해요'))
    })
  }
  // 로그인/계정: 입력칸으로 포커스
  if (labelIs(label, '로그인', '이미 계정이 있어요')) {
    return done(() => {
      const input = screen?.querySelector('input') as HTMLInputElement | null
      input?.focus()
      btn.classList.add('service-selected')
    })
  }
  // 상단 드롭다운(스튜디오 ▾ 등): 하위 메뉴
  if (/^(스튜디오|이미지|영상) ▾$/.test(raw)) {
    // 스튜디오 6화면만 (이미지 3 · 영상 3)
    const defs = STUDIO_SCREENS.filter(def => raw.startsWith('스튜디오') || def.head === raw.replace(' ▾', ''))
    return done(() => openGenericMenu(btn, {
      options: defs.map(def => ({ value: def.id, label: `${def.head} · ${studioScreenLabel(def)}` })),
      current: studioScreenFor(device.value, screenN.value)?.id || '',
      apply: (v) => {
        const def = STUDIO_SCREENS.find(d => d.id === v)
        if (def) goTo(device.value === 'mo' ? def.moScreen : def.screen, null, def.modes[0]!.id)
      },
    }))
  }
  // 튜토리얼 화살표: 다음/이전 단계 화면으로
  if (raw === '→' && screenN.value < SCREEN_COUNT) return done(() => goTo(screenN.value + 1))
  if (raw === '‹' && screenN.value > 1) return done(() => goTo(screenN.value - 1))
  // 크레딧 잔액: 안내 토스트
  if (/^개인 ✦/.test(raw)) return done(() => toast(raw))
  // 아이콘 전용 토글 (별·체크·플러스)
  if (!raw) {
    const svg = btn.querySelector('svg')
    const cls = svg?.getAttribute('class') || ''
    if (cls.includes('lucide-star')) return done(() => togglePressed(btn, '즐겨찾기에 추가했어요', '즐겨찾기에서 뺐어요'))
    if (cls.includes('lucide-check')) return done(() => togglePressed(btn, '선택했어요', '선택을 풀었어요'))
    if (cls.includes('lucide-plus')) return done(() => pickFile(btn, '파일을 넣었어요'))
    if (aria) return done(() => { btn.classList.toggle('service-selected'); toast(aria) })
  }
  if (labelIs(label, '다시 불러오기')) {
    return done(() => generatingToast('다시 불러오고 있어요', '불러왔어요'))
  }
  if (labelIs(label, '영상 늘리기') || labelHas(label, '립싱크 오디오에')) {
    return done(() => openGenericMenu(btn, {
      options: ['5초 늘리기', '10초 늘리기', '15초 늘리기'].map((v) => ({ value: v, label: v })),
      current: '', apply: (v) => toast.success(`${v} ${t('적용했어요')}`),
    }))
  }
  // 로고 등 이미지 전용 자기 링크: 맨 위로 스크롤한다.
  if (!raw && btn.querySelector('img')) {
    return done(() => { markSelected(a); screen?.scrollTo({ top: 0, behavior: 'smooth' }) })
  }
  // 현재 화면 내비게이션(사이드바·상단 바 현재 항목): 맨 위로 스크롤해 반응한다.
  if (btn.closest('aside, header') || labelIs(label, '어떻게 시작할까요?', '전체 도구 보기', '생성 기록 0', '생성 기록 –', '생성 기록 14')) {
    return done(() => {
      markSelected(a)
      screen?.scrollTo({ top: 0, behavior: 'smooth' })
      if (labelHas(label, '생성 기록')) toast(label)
    })
  }
  return false
}

// 토글·탭·칩처럼 화면 안에서 상태를 바꾸는 컨트롤은 목적지가 자기 화면이라
// 이동이 없다. 대신 같은 그룹 안에서 선택 표시를 옮겨 눌린 게 보이게 한다.
// Button as="a" 화면은 앵커 자체가 버튼이라, 안쪽 button이 있는 옛 구조와
// 앵커 자체인 새 구조를 모두 받는다. aria 상태가 고정된 정적 토글(필터 칩·
// 생성 방식·생성 수 등)은 aria 값과 선택 스타일까지 그룹 안에서 옮긴다.
const TOGGLE_ARIA_ATTRS = ['aria-pressed', 'aria-checked', 'aria-selected']
function markSelected(a: HTMLAnchorElement) {
  const btn = (a.querySelector('button') || a) as HTMLElement
  const isToggle = TOGGLE_ARIA_ATTRS.some((attr) => btn.hasAttribute(attr))
  let group: HTMLElement | null = a.parentElement
  for (let depth = 0; group && depth < 4; depth++) {
    const siblings = [...group.children].filter(
      (el): el is HTMLElement =>
        el.tagName === 'A' || !!el.querySelector(':scope > a[href^="#"]'),
    )
    if (siblings.length >= 2) {
      siblings.forEach((el) => {
        const anchor = (el.tagName === 'A' ? el : el.querySelector('a[href^="#"]')) as HTMLElement | null
        const target = (anchor?.querySelector('button') || anchor) as HTMLElement | null
        if (!target) return
        target.classList.remove('service-selected', 'service-selected-strong', 'service-deselected')
        el.classList.remove('service-selected')
        for (const attr of TOGGLE_ARIA_ATTRS) {
          if (target.hasAttribute(attr)) {
            const on = target === btn
            target.setAttribute(attr, on ? 'true' : 'false')
            if (isToggle) target.classList.add(on ? 'service-selected-strong' : 'service-deselected')
          }
        }
      })
      break
    }
    group = group.parentElement
  }
  btn.classList.add('service-selected')
  if (isToggle) {
    btn.classList.remove('service-deselected')
    btn.classList.add('service-selected-strong')
    for (const attr of TOGGLE_ARIA_ATTRS) {
      if (btn.hasAttribute(attr)) btn.setAttribute(attr, 'true')
    }
  }
}


function closeSidePanel() {
  sidePanelOpen.value = false
  // 닫으면 열었던 버튼으로 포커스를 돌려준다 (키보드 흐름 유지)
  nextTick(() => sidePanelOpener?.focus?.())
}

// 에이전트 패널 결과 액션(라이브러리에서 보기·다듬기로 보내기 등)의 화면 이동.
function onVibeNavigate(n: number) {
  closeSidePanel()
  goTo(n)
}

useEventListener('resize', () => { applyScale(); enhanceScreen() })

// 모달/바텀시트 공통 키보드 (2026-12-12 Cha "모달로 해야지" 후속):
// Esc는 가장 위 스크림을 눌러 닫는다 — 각 화면의 @click.self 닫기와 같은 경로라
// 정적 화면 시트(가입·메뉴·결제·삭제)도 Esc로 닫힌다. 라이트박스는 자체 캡처
// 핸들러가 먼저 처리하고 preventDefault하므로 여기서 다시 닫지 않는다.
// Tab은 포커스가 이미 다이얼로그 안에 있을 때만 안에서 순환시킨다
// (화면 진입 시 모달이 열려 있어도 초기 포커스를 탈취하지 않기 위해).
function topVisibleScrim() {
  const scrims = [...document.querySelectorAll<HTMLElement>('.x-scrim')]
    .filter((el) => el.checkVisibility?.() ?? el.offsetParent !== null)
  return scrims[scrims.length - 1] || null
}
function trapDialogTab(e: KeyboardEvent) {
  const active = document.activeElement as HTMLElement | null
  const dialog = active?.closest?.('[aria-modal="true"]') as HTMLElement | null
  if (!dialog || dialog.closest('.vibe-panel')) return // Vibe 패널은 Reka Drawer가 트랩한다
  const items = [...dialog.querySelectorAll<HTMLElement>(
    'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])',
  )].filter((el) => el.checkVisibility?.() ?? true)
  if (!items.length) return
  const first = items[0]
  const last = items[items.length - 1]
  if (e.shiftKey && active === first) { e.preventDefault(); last?.focus() }
  else if (!e.shiftKey && active === last) { e.preventDefault(); first?.focus() }
}
useEventListener('keydown', (e: KeyboardEvent) => {
  if (e.defaultPrevented) return
  if (e.key === 'Tab') { trapDialogTab(e); return }
  if (e.key !== 'Escape') return
  if (genericMenu.value) closeGenericMenu(true)
  else if (sidePanelOpen.value) closeSidePanel()
  else topVisibleScrim()?.click()
})

// 뒤로/앞으로·외부 딥링크: 쿼리가 바뀌면 상태를 동기화한다.
watch(() => route.query, () => syncFromRoute())

// 패널이 열리면 내부 문구(동적 문자열 포함)에도 언어를 적용한다.
watch(sidePanelOpen, (open) => { if (open) nextTick(() => void applyLang()); scheduleFabAvoidance() })

let stageObserver: MutationObserver | null = null
onMounted(() => {
  mounted.value = true
  syncFromRoute()
  // 비동기 화면(블로킹보드 등)은 헤더가 늦게 떠서 보강 시점을 놓칠 수 있다.
  // 셸 헤더가 사라졌을 때만 다시 보강한다 (전 기기, 헤더 하나 보장).
  if (stageRef.value) {
    stageObserver = new MutationObserver(() => {
      const screen = stageRef.value?.querySelector('.screen')
      if (!screen) return
      const missing = device.value === 'mo'
        ? !screen.querySelector('[data-service-mo-header]')
        : !screen.querySelector(':scope > .service-common-header')
      if (missing) enhanceScreen()
    })
    stageObserver.observe(stageRef.value, { childList: true, subtree: true })
  }
  // 플로팅 버튼: 저장된 위치 복원 + 패널·모달 등장 감시 + 화면 크기 변화 시 경계 안으로
  try {
    const saved = JSON.parse(localStorage.getItem(FAB_POS_KEY) || 'null')
    if (saved && typeof saved.left === 'number' && typeof saved.top === 'number') {
      // 저장 위치가 화면 가운데면 탭을 가리므로 초기화해 기본 위치(오른쪽 아래)로 (Cha 2026-12-19)
      const cx = saved.left + 42
      const cy = saved.top + 42
      const inCenter = cx > window.innerWidth * 0.25 && cx < window.innerWidth * 0.75
        && cy > window.innerHeight * 0.25 && cy < window.innerHeight * 0.75
      if (inCenter) localStorage.removeItem(FAB_POS_KEY)
      else fabPos.value = clampFabPos(saved.left, saved.top)
    }
  } catch { /* 무시 */ }
  // 영상 재생 여부를 직접 확인해 포스터 위에 얹을지 정한다 (@playing이 안 오는 환경 대비)
  setInterval(() => {
    const v = aiFabRef.value?.querySelector('video')
    logoMotionPlaying.value = !!v && v.readyState >= 2 && !v.paused
  }, 600)
  const applyFabAppearance = () => {
    try {
      const v = JSON.parse(localStorage.getItem('xconda-fab-appearance') || 'null')
      if (v) {
        document.documentElement.style.setProperty('--fab-opacity', String(v.opacity ?? 0.7))
        document.documentElement.style.setProperty('--fab-scale', String(v.scale ?? 1))
      }
    } catch { /* 무시 */ }
  }
  applyFabAppearance()
  window.addEventListener('xconda-fab-appearance', applyFabAppearance)
  // 질문 창이 떠 있어도 로고 버튼은 보이게 둔다 (Cha 2026-12-20): 숨기면
  // 제작 패널을 열 길이 없다. 대신 창과 겹치지 않는 자리로 비켜난다.
  window.addEventListener('xconda-float-count', (() => {
    fabExpanded.value = false
    scheduleFabAvoidance()
  }) as EventListener)
  fabObserver = new MutationObserver(scheduleFabAvoidance)
  fabObserver.observe(document.body, { childList: true, subtree: true })
  window.addEventListener('resize', () => {
    if (fabPos.value) fabPos.value = clampFabPos(fabPos.value.left, fabPos.value.top)
    scheduleFabAvoidance()
    // 폭이 바뀌면 기기·헤더를 폭 기준으로 다시 고정한다 (Cha 2026-12-19)
    const resolved = resolveDevice(device.value)
    if (resolved !== device.value) {
      device.value = resolved
      void router.replace({ path: '/service', query: serviceQuery(screenN.value, resolved, lang.value, currentArticle(), studioMode.value) })
    }
  })
})

onUnmounted(() => {
  if (canonicalizeTimer) { clearTimeout(canonicalizeTimer); canonicalizeTimer = null }
  stopLangObserver()
  stageObserver?.disconnect()
  fabObserver?.disconnect()
})
</script>

<style src="~/assets/css/service-shell.css"></style>
