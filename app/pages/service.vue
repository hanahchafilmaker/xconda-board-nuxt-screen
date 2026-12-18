<!-- /service — 서비스처럼 동작하는 프로토타입: 한 번에 한 화면만, 전체 뷰포트, 핸드오프 크롬 없음.
     진입은 S-00 랜딩(기기별 01번 화면). 화면 안 링크는 같은 기기 안에서 화면 이동,
     'AI에게 제작 맡기기' 버튼은 AI 패널을 연다.
     URL은 /service?s=12&device=pc 형태 — 새로고침·딥링크·뒤로가기가 화면을 복원한다.
     언어는 ?lang=en|ja|zh (없으면 한국어). 화면 원문은 그대로 두고
     app/locales/*.json 사전으로 DOM 텍스트만 갈아끼운다.
     앱 셸 동작: 페이지는 스크롤되지 않고 화면 안에서만 스크롤되며, 헤더는 상단에,
     모바일 하단 내비(스튜디오·이미지·영상·프로젝트·더보기)는 하단에 고정된다.
     법적 푸터(있는 화면만)는 콘텐츠 끝에 붙는다(짧으면 화면 하단).
     모바일에서는 헤더에 'AI에게 제작 맡기기' 버튼을 항상 넣어 사이드패널 진입점을 보장한다.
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
    <button type="button" class="service-tools-fab" aria-label="도구 메뉴" :aria-expanded="toolsOpen" @click="toolsOpen = !toolsOpen">⋯</button>
    <nav v-if="toolsOpen" class="device-switcher" :class="{ open: switcherOpen }" aria-label="기기 전환">
      <button v-if="!switcherOpen" type="button" class="switcher-fab" aria-label="기기 전환 열기" @click="switcherOpen = true"><MonitorSmartphone :size="18" /></button>
      <template v-else>
        <button v-for="d in DEVICE_OPTIONS" :key="d.id" type="button" :class="{ active: device === d.id }" @click="switchDevice(d.id)">{{ d.label }}</button>
        <button type="button" class="switcher-close" aria-label="기기 전환 닫기" @click="switcherOpen = false">✕</button>
      </template>
    </nav>
    <nav v-if="toolsOpen" class="lang-switcher" :class="{ open: langSwitcherOpen }" aria-label="Language">
      <button v-if="!langSwitcherOpen" type="button" class="switcher-fab" :aria-label="`${lang.toUpperCase()} Language`" @click="langSwitcherOpen = true">{{ lang.toUpperCase() }}</button>
      <template v-else>
        <button v-for="l in LANGS" :key="l" type="button" :class="{ active: lang === l }" @click="switchLang(l)">{{ l.toUpperCase() }}</button>
        <button type="button" class="switcher-close" aria-label="Close language switcher" @click="langSwitcherOpen = false">✕</button>
      </template>
    </nav>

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
    <div v-if="shellDialog" class="x-scrim shell-dialog-scrim" @click.self="closeShellDialog">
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
    </div>
    <button v-if="toolsOpen && guideSlug && !hasHelpButton" type="button" class="service-guide-fab" aria-label="관련 가이드 영상 보기" title="가이드 영상" @click="openGuide(guideSlug)">
      <span aria-hidden="true"><GraduationCap :size="17" /></span><span class="service-guide-fab-label">가이드 영상</span>
    </button>
    <!-- AI 입구 하나로 통일: PC·태블릿은 우하단 플로팅 [AI에게 제작 맡기기] 하나가 입구다.
         모바일은 헤더 노란 버튼이 같은 입구라 플로팅을 중복으로 띄우지 않는다
         (하단 내비·콘텐츠를 가리지 않기 위해). 맥락 버튼(AI에게 제작 맡기기)도
         전부 같은 패널을 열고 시작 모드만 다르다. -->
    <button
      v-if="device !== 'mo' && !sidePanelOpen"
      type="button"
      class="service-ai-fab x-beam"
      style="--x-beam-color:var(--x-brand);--x-beam-hot:var(--x-white)"
      aria-label="AI에게 제작 맡기기 열기"
      @click="openSidePanel('create')"
    ><XcondaLogoMark :size="20" animated tone="dark" /><span>AI에게 제작 맡기기</span></button>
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
import { FRAME_W, findScreenEntry, parseScreenId, screensFor } from '~/data/viewer-screens'
import type { Device } from '~/data/viewer-screens'
// 큰 패널은 필요할 때만 불러온다 (고도화 ④ 동적 로드).
const VibePanel = defineAsyncComponent(() => import('~/components/VibePanel.vue'))
import { HUB_CONTEXT_BY_SCREEN, hubItemBySlug } from '~/data/hub-content'
import { GraduationCap, MonitorSmartphone } from '@lucide/vue'
import { motion } from 'motion-v'
import { Toaster, toast } from 'vue-sonner'
import 'vue-sonner/style.css'
import { LANGS, useServiceI18n } from '~/composables/useServiceI18n'
import type { Lang } from '~/composables/useServiceI18n'
import { DEVICE_PICKED_KEY, detectDevice, resolveDevice } from '~/composables/useDeviceDetect'
import { useGenericMenu } from '~/composables/useGenericMenu'

const route = useRoute()
const router = useRouter()

// ---- 상태: URL 쿼리가 유일한 진실의 원천. SSR과 하이드레이션 일치를 위해
// 초기값은 고정(pc, 1)으로 두고, 쿼리·뷰포트 기반 동기화는 onMounted에서만 한다.
const device = ref<Device>('pc')
const DEVICE_OPTIONS: { id: Device; label: string }[] = [
  { id: 'pc', label: 'PC' }, { id: 'ta', label: '태블릿' }, { id: 'mo', label: '모바일' },
]
const screenN = ref(1)
const mounted = ref(false)
const sidePanelOpen = ref(false)
const sidePanelMode = ref<'question' | 'create'>('create')
const sidePanelNonce = ref(0)
let sidePanelOpener: HTMLElement | null = null
function openSidePanel(mode: 'question' | 'create') {
  sidePanelOpener = document.activeElement as HTMLElement | null
  sidePanelMode.value = mode
  sidePanelNonce.value += 1
  sidePanelOpen.value = true
}
const switcherOpen = ref(false)
const toolsOpen = ref(false)

// 언어: 화면 컴포넌트(한국어 원문)는 건드리지 않고, app/locales/{en,ja,zh}.json
// 사전(한국어 원문 키)으로 DOM 텍스트만 갈아끼운다. URL ?lang=en 으로 유지.
const lang = ref<Lang>('ko')
const langSwitcherOpen = ref(false)

// 마지막으로 유효했던 화면. Nuxt가 진입 URL의 trailing slash를 정리하면서
// 쿼리를 떼어내는 경우가 있어(초기 로드 직후 /service/ -> /service),
// 쿼리가 비면 이전 화면으로 복원한다 — 새로고침·딥링크가 s=1로 튀는 것을 막는다.
// setup 시점(클라이언트 한정)에 한 번 더 일찍 읽어 둔다: 스트립이 onMounted보다
// 먼저 일어나도 딥링크를 잃지 않게.
const lastGood = ref<{ device: Device; n: number; lang: Lang; article: string | null } | null>(null)
if (typeof window !== 'undefined') {
  const params = new URLSearchParams(window.location.search)
  const d = params.get('device')
  const s = params.get('s')
  const n = s ? parseInt(s, 10) : NaN
  const l = params.get('lang')
  const lang0: Lang = l === 'en' || l === 'ja' || l === 'zh' ? l : 'ko'
  if ((d === 'pc' || d === 'ta' || d === 'mo') && Number.isFinite(n) && n >= 1 && n <= 46) {
    const article = params.get('article')
    lastGood.value = { device: d, n, lang: lang0, article: hubItemBySlug(article) ? article : null }
  }
}

const rootRef = ref<HTMLElement | null>(null)
const stageRef = ref<HTMLElement | null>(null)
const { dicts, t, applyLang, stopLangObserver, normalizeKey } = useServiceI18n(lang, rootRef, () => enhanceScreen())
const { genericMenu, labelsFor, matchGenericMenu, openGenericMenu, closeGenericMenu, pickGeneric, onGenericMenuKeydown, replaceToken } = useGenericMenu({ dicts, normalizeKey, rootRef, screenN, device })

const currentComp = computed(() => findScreenEntry(device.value, screenN.value)?.comp)
const currentTitle = computed(() => screensFor(device.value)[screenN.value - 1]?.title ?? '프로젝트 홈')
const guideSlug = computed(() => HUB_CONTEXT_BY_SCREEN[device.value][screenN.value] ?? null)
// 헤더 ? 버튼이 있는 화면에서는 가이드 FAB를 띄우지 않는다(역할 중복·본문 가림 해소).
const hasHelpButton = ref(false)

function readQuery(): { device: Device; n: number; lang: Lang; article: string | null; valid: boolean } {
  const q = route.query
  const d = q.device
  const resolved: Device = resolveDevice(d === 'pc' || d === 'ta' || d === 'mo' ? d : detectDevice())
  const raw = q.s
  const parsed = typeof raw === 'string' ? parseInt(raw, 10) : NaN
  const n = Number.isFinite(parsed) && parsed >= 1 && parsed <= 46 ? parsed : 1
  // lang은 선택 항목: 없으면 ko, en/ja/zh만 인정한다(그 외 값은 ko로 본다).
  const l = q.lang
  const lang0: Lang = l === 'en' || l === 'ja' || l === 'zh' ? l : 'ko'
  // 정식 형태: s는 n의 10진 표기, device는 해석된 값과 일치해야 한다.
  const rawArticle = q.article
  const article = typeof rawArticle === 'string' && hubItemBySlug(rawArticle) ? rawArticle : null
  const valid = d === resolved && typeof raw === 'string' && String(parsed) === raw && parsed === n
  return { device: resolved, n, lang: lang0, article, valid }
}

// 현재 언어를 유지한 쿼리. ko는 기본값이라 URL에 쓰지 않는다.
function serviceQuery(s: number, d: Device, l: Lang = lang.value, article: string | null = null): Record<string, string> {
  const q: Record<string, string> = { s: String(s), device: d }
  if (l !== 'ko') q.lang = l
  if (article && hubItemBySlug(article)) q.article = article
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
      void router.replace({ path: '/service', query: serviceQuery(screenN.value, device.value, lang.value, currentArticle()) })
    }
  }, 1000)
}

function syncFromRoute() {
  const { device: d, n, lang: l, article, valid } = readQuery()
  if (valid) {
    lastGood.value = { device: d, n, lang: l, article }
    device.value = d
    screenN.value = n
    lang.value = l
  } else if (lastGood.value) {
    const g = lastGood.value
    device.value = resolveDevice(g.device)
    screenN.value = g.n
    lang.value = g.lang
    void router.replace({ path: '/service', query: serviceQuery(g.n, g.device, g.lang, g.article) })
  } else {
    device.value = d
    screenN.value = n
    lang.value = l
    scheduleCanonicalize()
  }
  nextTick(() => { applyScale(); enhanceScreen(); void applyLang() })
}

function goTo(n: number, article: string | null = null) {
  if (n === screenN.value && article === currentArticle()) return
  void router.push({ path: '/service', query: serviceQuery(n, device.value, lang.value, article) })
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
  void router.push({ path: '/service', query: serviceQuery(screenN.value, d, lang.value, currentArticle()) })
}

function switchLang(l: Lang) {
  langSwitcherOpen.value = false
  if (l === lang.value) return
  void router.replace({ path: '/service', query: serviceQuery(screenN.value, device.value, l, currentArticle()) })
}

// 1208 뷰어와 같은 CSS zoom 스케일링: 프레임 너비에 뷰포트 너비를 맞춘다.
// zoom은 transform과 달리 레이아웃 자체가 축소돼서 높이 보정이 필요 없고
// sticky(모달 카드) 동작도 깨지지 않는다. 모바일 390px 프레임은 390px 뷰포트에
// 딱 맞으므로 scale 1 유지.
function applyScale() {
  const stage = stageRef.value
  if (!stage) return
  const screen = stage.querySelector<HTMLElement>('.screen')
  if (!screen) return
  const avail = stage.clientWidth
  if (!avail) return
  // 태블릿은 768px 고정이 아니다: 768 이상에서는 CSS 너비(min(100%,1024px))로
  // 뷰포트를 채우고, 768 미만에서만 768 프레임 + zoom 축소로 맞춘다.
  if (device.value === 'ta' && avail >= FRAME_W.ta) {
    screen.style.removeProperty('width')
    screen.style.setProperty('zoom', '1')
    return
  }
  if (device.value === 'ta') screen.style.setProperty('width', `${FRAME_W.ta}px`, 'important')
  const scale = Math.min(1, avail / FRAME_W[device.value])
  screen.style.setProperty('zoom', scale.toFixed(4))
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
  if (device.value === 'mo') injectAiButton(screen)
  foldHeaderSecondary(screen)
  dedupeSidebar(screen)
  ensureSidebarSearch(screen)
  ensureLandmarksAndTitle(screen)
  applyMobileMotion(screen)
  updateNavOffset(screen)
  hasHelpButton.value = [...screen.querySelectorAll('button')].some((btn) => {
    const label = normalizeKey(btn.getAttribute('aria-label') || '')
    return labelsFor('사용법').includes(label) || normalizeKey(btn.textContent || '') === '?'
  })
  // 맥락 버튼이 전부 같은 AI 패널을 연다는 것을 툴팁으로 드러낸다.
  screen.querySelectorAll('a, button').forEach((el) => {
    const label = normalizeKey(el.textContent || '')
    if (label === 'AI에게 제작 맡기기' || label.startsWith('AI에게 제작 맡기기 ')) {
      if (!el.getAttribute('title')) el.setAttribute('title', '같은 AI 패널에서 열려요')
    }
  })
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
  if (start < 0 || start < children.length - 3) return false
  const tail = children.slice(start)
  // 스크롤 영역 자체는 푸터가 아니다.
  if ((tail[0]?.className || '').includes('overflow-y-auto')) return false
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



// 헤더 진입점 보장 (PC·태블릿): 가이드·허브·MCP가 항상 보인다.
// Hub 영문 표기는 허브로 통일한다 (메뉴 패널 안 항목 포함 — 언어별 표기는
// 번역 사전이 바꾼다). 허브가 없는 헤더(태블릿 등)에도 셋 다 넣는다.
function ensureHeaderEntries(header: HTMLElement) {
  header.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    if (normalizeKey(el.textContent || '') === 'Hub') el.textContent = t('허브')
  })
  const visible = [...header.querySelectorAll<HTMLElement>('a, button')].filter((el) => {
    if (el.closest('details, .service-more-menu')) return false
    const r = el.getBoundingClientRect()
    return r.width > 0 && r.height > 0
  })
  const has = (key: string) => visible.find(el => labelsFor(key).includes(normalizeKey(el.textContent || '')))
  const guide = has('가이드')
  const hub = has('허브')
  const mcp = has('MCP')
  if (guide && hub && mcp) return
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
      const isGroupLabel = (el.tagName === 'P' || el.tagName === 'SPAN') && !el.querySelector('a, button')
      if (isGroupLabel) {
        flushGroup()
        groupLabel = el
        groupHasVisible = false
        return
      }
      const match = !q || text.toLowerCase().includes(q) || text.includes('메뉴 접기')
      el.style.display = match ? '' : 'none'
      if (match) groupHasVisible = true
    })
    flushGroup()
  })
}

// landmark·제목 구조 보강: 화면 안 main이 둘 이상이면 나머지는 landmark에서
// 빼고, 이름 없는 nav/aside에 이름을 주고, h1이 없는 화면(pc-13 등)에는
// 화면 제목을 시각적으로 숨긴 h1으로 넣는다.
function ensureLandmarksAndTitle(screen: HTMLElement) {
  const mains = [...screen.querySelectorAll('main')]
  mains.slice(1).forEach(m => m.setAttribute('role', 'none'))
  const navs = [...screen.querySelectorAll('nav:not([aria-label])')]
  navs.forEach((nav, i) => nav.setAttribute('aria-label', navs.length > 1 ? `메뉴 ${i + 1}` : '메뉴'))
  screen.querySelectorAll('aside:not([aria-label])').forEach(a => a.setAttribute('aria-label', '사이드바 메뉴'))
  if (screen.querySelector('h1')) return
  const h1 = document.createElement('h1')
  h1.className = 'service-sr-only'
  h1.textContent = currentTitle.value
  const main = mains[0]
  if (main) main.prepend(h1)
  else screen.insertBefore(h1, screen.firstElementChild?.nextSibling ?? null)
}

// 헤더 보조 링크 접기 (Cha "버튼 개수 줄이기로 했는데 뭐가 줄었지?"):
// 요금·Hub·MCP·이용 신청·커뮤니티·오디오·Workspace는 더보기 메뉴로 접어
// 보이는 헤더 버튼을 줄인다. 링크 자체는 그대로 옮겨 기능은 유지한다.
function foldHeaderSecondary(screen: HTMLElement) {
  if (device.value === 'mo') return
  const first = screen.firstElementChild as HTMLElement | null
  if (!first) return
  // 가이드·MCP·워크스페이스 화면은 스크롤 래퍼 안에 header가 들어 있다.
  const header = (first.tagName === 'HEADER' ? first : first.querySelector<HTMLElement>('header')) || first
  // 가이드·허브·MCP는 헤더에 항상 보인다 (Cha 2026-12-13 "Pc버전은 가이드 허브 mcp 헤더에서 빠짐")
  // 단, 블로킹보드(42)는 운영 도구 상단바(파일/편집/보기/추가)가 헤더라
  // 끼워 넣으면 두 번째 줄로 밀려 레이아웃이 깨진다.
  if (screenN.value !== 42) ensureHeaderEntries(header)
  if (header.querySelector('.service-more-wrap')) return
  const keys = ['오디오', '커뮤니티', 'Workspace', '워크스페이스', '요금', '이용 신청', '새 소식']
  // 사이드바가 있는 화면은 헤더 카테고리(스튜디오/이미지/영상)가 사이드바와
  // 중복이라 더보기로 접는다 (중복 전수 조사 2026-12-13).
  if (screen.querySelector('aside')) keys.push('스튜디오 ▾', '이미지 ▾', '영상 ▾')
  const labelSet = new Set(keys.flatMap((k) => labelsFor(k)))
  const candidates = [...header.querySelectorAll<HTMLElement>('a, button')].filter((el) => {
    const label = normalizeKey(el.textContent || '')
    const r = el.getBoundingClientRect()
    return labelSet.has(label) && r.width > 0 && r.height > 0 && !el.closest('.service-more-menu')
  })
  if (candidates.length < 2) return
  const wrap = document.createElement('span')
  wrap.className = 'service-more-wrap'
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'service-more-btn'
  btn.textContent = t('더보기')
  btn.setAttribute('aria-haspopup', 'menu')
  btn.setAttribute('aria-expanded', 'false')
  const menu = document.createElement('span')
  menu.className = 'service-more-menu'
  menu.setAttribute('role', 'menu')
  btn.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation()
    const open = wrap.classList.toggle('open')
    btn.setAttribute('aria-expanded', open ? 'true' : 'false')
  })
  menu.addEventListener('click', () => { wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false') })
  wrap.append(btn, menu)
  candidates[0]?.parentElement?.insertBefore(wrap, candidates[0] ?? null)
  candidates.forEach((el) => menu.appendChild(el))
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
// 결과→편집/라이브러리, 요금→결제 확인→스튜디오를 실제 화면 이동으로 잇는다.
function flowAction(el: HTMLElement): boolean {
  const label = normalizeKey(el.textContent || '').replace(/^[▶✦·\s]+/, '').trim()
  const mo = device.value === 'mo'
  const S = {
    signup: mo ? 22 : 2, gen: mo ? 6 : 13, imgGen: mo ? 5 : 10,
    result: mo ? 8 : 14, imgResult: mo ? 26 : 11, library: mo ? 11 : 19,
    pricing: mo ? 12 : 20, pay: mo ? 29 : 21, edit: mo ? 9 : 16, studio: mo ? 3 : 6,
  }
  const inChrome = !!el.closest('header, nav, aside')
  if (labelIs(label, '가입하고 계속')) {
    toast.success(t('가입했어요. 만들던 화면으로 돌아가요'))
    goTo(S.gen); return true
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
      desc: (credit ? `${t('이번 생성에')} ✦ ${credit} ${t('크레딧이 차감돼요.')}` : t('생성 전에 크레딧이 차감돼요.')) + ' ' + t('생성 실패 시 차감된 크레딧은 자동 복구됩니다.'),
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
    if (labelIs(label, '편집', '영상 편집')) { goTo(S.edit); return true }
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

// 모바일 헤더에는 AI 제작 진입점이 없어서(본문·메뉴 안에만 있음) 항상 보이게 넣는다.
// PC 상단 바의 노란 'AI에게 제작 맡기기'와 같은 역할 — 누르면 사이드패널이 열린다.
function injectAiButton(screen: HTMLElement) {
  const header = screen.querySelector('header')
  if (!header || header.querySelector('[data-service-ai-btn]')) return
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.dataset.serviceAiBtn = '1'
  btn.textContent = 'AI에게 제작 맡기기'
  btn.style.cssText = 'flex-shrink:0;white-space:nowrap;height:36px;padding:0 12px;border:0;border-radius:var(--x-radius-md);background:var(--x-brand);color:var(--x-on-brand);font-size:12px;font-weight:700;cursor:pointer;font-family:inherit'
  btn.setAttribute('aria-label', 'AI에게 제작 맡기기 열기')
  btn.addEventListener('click', (e) => {
    e.preventDefault()
    e.stopPropagation()
    openSidePanel('create')
  })
  const spacer = header.querySelector('.flex-1')
  if (spacer?.nextSibling) header.insertBefore(btn, spacer.nextSibling)
  else header.appendChild(btn)
}

// 맥락 버튼 라벨 → 시작 모드. 진입점은 'AI에게 제작 맡기기' 하나로 통일됐고
// 질문 모드는 패널 안 토글로 바꾼다. 번역된 상태에서도 동작하게 전 언어 라벨을 본다.
function vibeModeForLabel(label: string): 'create' | null {
  const groups: ['create', string[]][] = [
    ['create', ['AI에게 제작 맡기기']],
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
    openSidePanel(vibeMode)
    return
  }
  // 화면 링크는 번호만 취해서 현재 기기 안에서 이동한다
  // (PC 화면의 #screen-13, 태블릿 화면의 #screen-ta-13 모두 13번 화면).
  const id = (a.getAttribute('href') || '').slice(1)
  const n = parseScreenId(id)
  if (!n) return // 화면 이동이 아닌 앵커는 네이티브 동작 유지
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
    return done(() => goTo(device.value === 'mo' ? 6 : 13))
  }
  if (labelHas(label, '영상 한 컷 만들기')) return done(() => goTo(device.value === 'mo' ? 6 : 13))
  if (labelIs(label, '오디오')) return done(() => goTo(device.value === 'mo' ? 10 : 17))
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
  if (/^(KO|EN|JA|ZH)$/.test(raw) || labelIs(label, '언어 한국어 ›', '언어')) {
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
    return done(() => { if (guideSlug.value) openGuide(guideSlug.value); else goTo(device.value === 'mo' ? 20 : 24) })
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
    ? { '텍스트로 영상 만들기': 6, '이미지로 영상 만들기': 6, '영상 편집': 9, '추가하러 가기 →': 11, '추가하러 가기': 11 }
    : { '텍스트로 영상 만들기': 13, '이미지로 영상 만들기': 13, '영상 편집': 16, '추가하러 가기 →': 19, '추가하러 가기': 19 }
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
    const items: Record<string, [string, number][]> = device.value === 'mo'
      ? { '스튜디오': [['스튜디오 홈', 3]], '이미지': [['이미지 생성', 5], ['이미지 도구', 27]], '영상': [['영상 생성', 6], ['영상 편집', 9]] }
      : { '스튜디오': [['스튜디오 홈', 6], ['캐릭터 시트', 7], ['Turn', 9]], '이미지': [['이미지 생성', 10], ['이미지 도구', 12]], '영상': [['영상 생성', 13], ['영상 편집', 16], ['오디오', 17]] }
    const list = items[raw.replace(' ▾', '')] || []
    return done(() => openGenericMenu(btn, {
      options: list.map(([v, n]) => ({ value: String(n), label: v })),
      current: String(screenN.value),
      apply: (v) => goTo(parseInt(v, 10)),
    }))
  }
  // 튜토리얼 화살표: 다음/이전 단계 화면으로
  if (raw === '→' && screenN.value < 46) return done(() => goTo(screenN.value + 1))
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

// 에이전트 패널 결과 액션(라이브러리에서 보기·편집으로 보내기 등)의 화면 이동.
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
watch(sidePanelOpen, (open) => { if (open) nextTick(() => void applyLang()) })

onMounted(() => {
  mounted.value = true
  syncFromRoute()
})

onUnmounted(() => {
  if (canonicalizeTimer) { clearTimeout(canonicalizeTimer); canonicalizeTimer = null }
  stopLangObserver()
})
</script>

<style src="~/assets/css/service-shell.css"></style>
