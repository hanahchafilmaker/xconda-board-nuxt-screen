<!-- /service — 서비스처럼 동작하는 프로토타입: 한 번에 한 화면만, 전체 뷰포트, 핸드오프 크롬 없음.
     진입은 S-00 랜딩(기기별 01번 화면). 화면 안 링크는 같은 기기 안에서 화면 이동,
     'AI에게 제작 맡기기' / 'AI 제작하기'는 같은 AI 패널을 연다.
     URL은 /service?s=12&device=pc 형태 — 새로고침·딥링크·뒤로가기가 화면을 복원한다.
     언어는 ?lang=en|ja|zh (없으면 한국어). 화면 원문은 그대로 두고
     app/locales/*.json 사전으로 DOM 텍스트만 갈아끼운다.
     앱 셸 동작: 페이지는 스크롤되지 않고 화면 안에서만 스크롤되며, 헤더는 상단에,
     모바일 하단 내비(스튜디오·이미지·영상·프로젝트·더보기)는 하단에 고정된다.
     법적 푸터(있는 화면만)는 콘텐츠 끝에 붙는다(짧으면 화면 하단).
     모바일에서는 헤더에 'AI 제작하기' 버튼을 항상 넣어 사이드패널 진입점을 보장한다.
     화면 파일 자체는 건드리지 않는다. API·백엔드·로직 없음 (정적 목업). -->
<template>
  <div ref="rootRef" class="service" @click="onServiceClick">
    <main ref="stageRef" class="service-stage" :class="['device-' + device, 'lang-' + lang]">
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
    </main>
    <nav class="device-switcher" :class="{ open: switcherOpen }" aria-label="기기 전환">
      <button v-if="!switcherOpen" type="button" class="switcher-fab" aria-label="기기 전환 열기" @click="switcherOpen = true"><MonitorSmartphone :size="18" /></button>
      <template v-else>
        <button type="button" :class="{ active: device === 'pc' }" @click="switchDevice('pc')">PC</button>
        <button type="button" :class="{ active: device === 'ta' }" @click="switchDevice('ta')">태블릿</button>
        <button type="button" :class="{ active: device === 'mo' }" @click="switchDevice('mo')">모바일</button>
        <button type="button" class="switcher-close" aria-label="기기 전환 닫기" @click="switcherOpen = false">✕</button>
      </template>
    </nav>
    <nav class="lang-switcher" :class="{ open: langSwitcherOpen }" aria-label="Language">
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
    <button v-if="guideSlug && !hasHelpButton" type="button" class="service-guide-fab" aria-label="관련 가이드 영상 보기" title="가이드 영상" @click="openGuide(guideSlug)">
      <span aria-hidden="true"><GraduationCap :size="17" /></span><span class="service-guide-fab-label">가이드 영상</span>
    </button>
    <!-- AI 입구 하나로 통일: PC·태블릿은 우하단 플로팅 [AI 제작하기] 하나가 입구다.
         모바일은 헤더 노란 버튼이 같은 입구라 플로팅을 중복으로 띄우지 않는다
         (하단 내비·콘텐츠를 가리지 않기 위해). 맥락 버튼(제작 맡기기/물어보기)도
         전부 같은 패널을 열고 시작 모드만 다르다. -->
    <button
      v-if="device !== 'mo' && !sidePanelOpen"
      type="button"
      class="service-ai-fab x-beam"
      style="--x-beam-color:#141000;--x-beam-hot:var(--x-white)"
      aria-label="AI 제작하기 열기"
      @click="openSidePanel('create')"
    ><XcondaLogoMark :size="20" animated tone="dark" /><span>AI 제작하기</span></button>
    <VibePanel :open="sidePanelOpen" :context="currentTitle" :initial-mode="sidePanelMode" :open-nonce="sidePanelNonce" @close="closeSidePanel" @navigate="onVibeNavigate" />
    <!-- 토스트(vue-sonner): 다크 테마, 하단 내비·언어 FAB 위쪽에 띄운다. -->
    <Toaster
      v-if="mounted"
      theme="dark"
      position="bottom-right"
      :duration="2200"
      :offset="{ bottom: 'calc(64px + var(--service-nav-h, 0px))', right: '12px' }"
      :mobile-offset="{ bottom: 'calc(64px + var(--service-nav-h, 0px))', right: '12px', left: '12px' }"
      :toast-options="{ style: { background: '#222228', border: '1px solid #2e2e33', color: 'var(--x-text)' } }"
    />
  </div>
</template>

<script setup lang="ts">
import { FRAME_W, findScreenEntry, parseScreenId, screensFor } from '~/data/viewer-screens'
import type { Device } from '~/data/viewer-screens'
import VibePanel from '~/components/VibePanel.vue'
import { HUB_CONTEXT_BY_SCREEN, hubItemBySlug } from '~/data/hub-content'
import { GraduationCap, MonitorSmartphone } from '@lucide/vue'
import { motion } from 'motion-v'
import { Toaster, toast } from 'vue-sonner'
import 'vue-sonner/style.css'

const route = useRoute()
const router = useRouter()

// ---- 상태: URL 쿼리가 유일한 진실의 원천. SSR과 하이드레이션 일치를 위해
// 초기값은 고정(pc, 1)으로 두고, 쿼리·뷰포트 기반 동기화는 onMounted에서만 한다.
const device = ref<Device>('pc')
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

// 언어: 화면 컴포넌트(한국어 원문)는 건드리지 않고, app/locales/{en,ja,zh}.json
// 사전(한국어 원문 키)으로 DOM 텍스트만 갈아끼운다. URL ?lang=en 으로 유지.
type Lang = 'ko' | 'en' | 'ja' | 'zh'
const LANGS: Lang[] = ['ko', 'en', 'ja', 'zh']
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

const currentComp = computed(() => findScreenEntry(device.value, screenN.value)?.comp)
const currentTitle = computed(() => screensFor(device.value)[screenN.value - 1]?.title ?? '프로젝트 홈')
const guideSlug = computed(() => HUB_CONTEXT_BY_SCREEN[device.value][screenN.value] ?? null)
// 헤더 ? 버튼이 있는 화면에서는 가이드 FAB를 띄우지 않는다(역할 중복·본문 가림 해소).
const hasHelpButton = ref(false)

// Safari 페이지 줌(aA)은 innerWidth를 흔들 수 있어, 기기 화면 너비와 함께 본다.
// 폰(screen.width ≤480)은 줌 상태와 무관하게 모바일로 잡힌다.
function effectiveWidth(): number {
  const screenW = window.screen?.width || window.innerWidth
  return Math.min(window.innerWidth, screenW)
}
function detectDevice(): Device {
  const w = effectiveWidth()
  return w >= 1024 ? 'pc' : w >= 481 ? 'ta' : 'mo'
}

// 폰에서 ?device=pc 링크를 열면 PC 레이아웃이 축소돼 보인다. 기기 전환기로
// 직접 고른 경우(sessionStorage 표시)가 아니면, 폰 너비에서는 모바일로 강제한다.
const DEVICE_PICKED_KEY = 'xconda-device-picked'
function resolveDevice(requested: Device): Device {
  if (typeof window === 'undefined') return requested
  if (effectiveWidth() <= 480 && requested !== 'mo') {
    try {
      if (sessionStorage.getItem(DEVICE_PICKED_KEY) === requested) return requested
    } catch { /* 저장소 차단 시 모바일 우선 */ }
    return 'mo'
  }
  return requested
}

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
  wrapFooter(screen)
  if (device.value === 'mo') injectAiButton(screen)
  updateNavOffset(screen)
  hasHelpButton.value = [...screen.querySelectorAll('button')].some((btn) => {
    const label = normalizeKey(btn.getAttribute('aria-label') || '')
    return labelsFor('사용법').includes(label) || normalizeKey(btn.textContent || '') === '?'
  })
  // 맥락 버튼이 전부 같은 AI 패널을 연다는 것을 툴팁으로 드러낸다.
  screen.querySelectorAll('a, button').forEach((el) => {
    const label = normalizeKey(el.textContent || '')
    if (['AI에게 제작 맡기기', 'AI에게 물어보기', 'AI 제작하기'].some(k => label === k || label.startsWith(k + ' '))) {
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
  screen.querySelectorAll<HTMLElement>(':scope > div[class*="overflow-y-auto"]').forEach((el) => containers.push(el))
  if (device.value === 'mo') {
    const first = screen.firstElementChild as HTMLElement | null
    if (first && first.tagName === 'DIV' && first.querySelector('header')) containers.push(first)
  }
  containers.push(screen)
  screen.querySelectorAll<HTMLElement>(':scope > div[class*="overflow-y-auto"]').forEach((el) => containers.push(el))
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
  if ((tail[0].className || '').includes('overflow-y-auto')) return false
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
  container.insertBefore(wrap, tail[0])
  tail.forEach((el) => wrap.appendChild(el))
  return true
}

// 모바일 헤더에는 AI 제작 진입점이 없어서(본문·메뉴 안에만 있음) 항상 보이게 넣는다.
// PC 상단 바의 노란 'AI에게 제작 맡기기'와 같은 역할 — 누르면 사이드패널이 열린다.
function injectAiButton(screen: HTMLElement) {
  const header = screen.querySelector('header')
  if (!header || header.querySelector('[data-service-ai-btn]')) return
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.dataset.serviceAiBtn = '1'
  btn.textContent = 'AI 제작하기'
  btn.style.cssText = 'flex-shrink:0;white-space:nowrap;height:36px;padding:0 12px;border:0;border-radius:var(--x-radius-md);background:var(--x-brand);color:#000;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit'
  btn.setAttribute('aria-label', 'AI 제작하기 열기')
  btn.addEventListener('click', (e) => {
    e.preventDefault()
    e.stopPropagation()
    openSidePanel('create')
  })
  const spacer = header.querySelector('.flex-1')
  if (spacer?.nextSibling) header.insertBefore(btn, spacer.nextSibling)
  else header.appendChild(btn)
}

// ---- 언어 JSON 적용 ----
// 사전 키는 한국어 원문(공백 정규화). DOM 텍스트 노드와 aria-label/placeholder/
// alt/title 속성을 원문 기준으로 찾아 번역으로 갈아끼우고, ko로 돌아오면 원문을
// 복원한다. 사전에 없는 문자열은 한국어로 남는다. 화면 전환·패널 열림·Vue 재렌더
// (MutationObserver) 때마다 재적용한다.
const dicts: Partial<Record<Exclude<Lang, 'ko'>, Record<string, string>>> = {}
const textOriginals = new WeakMap<Text, string>()
const attrOriginals = new WeakMap<Element, Map<string, string>>()
const TRANSLATABLE_ATTRS = ['aria-label', 'placeholder', 'alt', 'title']
let langObserver: MutationObserver | null = null

function normalizeKey(s: string): string {
  return s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()
}

// 동적 문구 패턴 키: 사전 키에 {n}/{v} 자리표시자가 있으면 정규식으로 맞춘다.
// 예) "{n}개가 한도를 넘어요" → "{n} over the limit"
const patternCache = new WeakMap<Record<string, string>, { re: RegExp; tpl: string }[]>()
function lookupDict(dict: Record<string, string>, key: string): string | undefined {
  const exact = dict[key]
  if (exact) return exact
  let patterns = patternCache.get(dict)
  if (!patterns) {
    patterns = Object.entries(dict)
      .filter(([k]) => k.includes('{'))
      .sort((a, b) => b[0].length - a[0].length)
      .map(([k, tpl]) => ({
        re: new RegExp('^' + k.split(/(\{[nv]\})/).map((part) =>
          part === '{n}' ? '([0-9][0-9,]*)' : part === '{v}' ? '(.+?)' : part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        ).join('') + '$'),
        tpl,
      }))
    patternCache.set(dict, patterns)
  }
  for (const { re, tpl } of patterns) {
    const m = key.match(re)
    if (m) {
      let idx = 0
      return tpl.replace(/\{[nv]\}/g, () => m[++idx] ?? '')
    }
  }
  return undefined
}

async function loadDict(l: Exclude<Lang, 'ko'>): Promise<Record<string, string>> {
  if (!dicts[l]) {
    const mod = l === 'en'
      ? await import('~/locales/en.json')
      : l === 'ja'
        ? await import('~/locales/ja.json')
        : await import('~/locales/zh.json')
    dicts[l] = (mod.default ?? mod) as Record<string, string>
  }
  return dicts[l]!
}

// 셸이 직접 띄우는 문구(토스트 등)를 현재 언어로. 사전이 아직 안 실렸으면
// 한국어로 띄우고 MutationObserver가 뒤이어 번역한다.
function t(koKey: string): string {
  if (lang.value === 'ko') return koKey
  return dicts[lang.value]?.[koKey] ?? koKey
}

function translateTextNode(node: Text, dict: Record<string, string> | null) {
  const current = node.nodeValue ?? ''
  // 한국어가 보이면 (재)렌더된 원문으로 보고 원본을 갱신한다.
  if (/[가-힣]/.test(current)) textOriginals.set(node, current)
  const original = textOriginals.get(node)
  if (original === undefined) return
  if (!dict) {
    if (current !== original) node.nodeValue = original
    return
  }
  const key = normalizeKey(original)
  const translated = lookupDict(dict, key)
  if (!translated) return
  const lead = original.match(/^\s*/)?.[0] ?? ''
  const trail = original.match(/\s*$/)?.[0] ?? ''
  const next = lead + translated + trail
  if (current !== next) node.nodeValue = next
}

function translateAttrs(el: Element, dict: Record<string, string> | null) {
  for (const attr of TRANSLATABLE_ATTRS) {
    const current = el.getAttribute(attr)
    if (current === null) continue
    let originals = attrOriginals.get(el)
    if (!originals) { originals = new Map(); attrOriginals.set(el, originals) }
    if (/[가-힣]/.test(current)) originals.set(attr, current)
    const original = originals.get(attr)
    if (original === undefined) continue
    if (!dict) {
      if (current !== original) el.setAttribute(attr, original)
      continue
    }
    const translated = lookupDict(dict, normalizeKey(original))
    if (translated && current !== translated) el.setAttribute(attr, translated)
  }
}

function translateSubtree(root: Node, dict: Record<string, string> | null) {
  // Vue가 텍스트 노드 자체를 갈아끼우면 addedNodes로 그 노드가 오는데,
  // TreeWalker는 루트 자신을 포함하지 않아 동적 라벨이 번역되지 않았다.
  if (root.nodeType === Node.TEXT_NODE) translateTextNode(root as Text, dict)
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node: Node | null
  while ((node = walker.nextNode())) translateTextNode(node as Text, dict)
  if (root instanceof Element) {
    translateAttrs(root, dict)
    root.querySelectorAll('*').forEach((el) => translateAttrs(el, dict))
  }
}

async function applyLang() {
  const root = rootRef.value
  if (!root) return
  const l = lang.value
  document.documentElement.lang = l
  const dict = l === 'ko' ? null : await loadDict(l)
  // 언어가 그새 또 바뀌었으면 최신 적용이 이긴다.
  if (lang.value !== l) return
  stopLangObserver()
  translateSubtree(root, dict)
  if (l !== 'ko') startLangObserver()
}

function startLangObserver() {
  const root = rootRef.value
  if (!root || langObserver) return
  langObserver = new MutationObserver((mutations) => {
    const l = lang.value
    if (l === 'ko') return
    const dict = dicts[l]
    if (!dict) return
    stopLangObserver()
    // 새로 렌더된 화면은 푸터 감지·AI 버튼 주입이 한국어 기준이라 먼저 보강한다.
    enhanceScreen()
    for (const m of mutations) {
      if (m.type === 'characterData') translateTextNode(m.target as Text, dict)
      else if (m.type === 'attributes') translateAttrs(m.target as Element, dict)
      else m.addedNodes.forEach((n) => translateSubtree(n, dict))
    }
    startLangObserver()
  })
  langObserver.observe(root, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: TRANSLATABLE_ATTRS,
  })
}

function stopLangObserver() {
  langObserver?.disconnect()
  langObserver = null
}

// 맥락 버튼 라벨 → 시작 모드. 번역된 상태에서도 동작하게 전 언어 라벨을 모은다.
// 'AI에게 물어보기'는 질문 모드, 'AI에게 제작 맡기기'/'AI 제작하기'는 제작 모드.
// EN에서는 제작 맡기기와 AI 제작하기 번역이 같아 질문 라벨을 먼저 본다.
function vibeModeForLabel(label: string): 'question' | 'create' | null {
  const groups: ['question' | 'create', string[]][] = [
    ['question', ['AI에게 물어보기']],
    ['create', ['AI에게 제작 맡기기', 'AI 제작하기', 'Vibe AI 제작하기']],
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
    const opts = labelIs(label, '필터')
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
  if (fxMap[label]) {
    return done(() => {
      const fx = fxMap[label]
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
  if (navMap[label] && navMap[label] !== screenN.value) return done(() => goTo(navMap[label]))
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


// ---- 일괄 드롭다운 메뉴 ----
// 주요 제작 화면은 SelectMenu 컴포넌트로 교체됐고, 나머지 화면에 남은 같은 모양의
// 설정 버튼(비율·품질·길이·소리·화질·배경·장수·모델·이어서)은 셸이 패턴으로
// 알아채 선택지를 띄운다. 선택하면 버튼 라벨의 값만 갈아끼운다(한국어 원문으로
// 넣으면 언어 관찰자가 현재 언어로 번역한다).
interface GenericOption { value: string; label: string; desc?: string }
interface GenericMenuDef {
  options: GenericOption[]
  current: string
  apply: (value: string) => void
}
const genericMenu = ref<(GenericMenuDef & { x: number; y: number }) | null>(null)

const VIDEO_MODELS: GenericOption[] = [
  { value: 'Seedance 2.5', label: 'Seedance 2.5', desc: '최대 30초 · ~1080p · 소리 · 참조 30장' },
  { value: 'Kling 4.0', label: 'Kling 4.0' },
  { value: 'Veo 3.1', label: 'Veo 3.1' },
]
const IMAGE_MODELS: GenericOption[] = [
  { value: 'Seedream 5.5', label: 'Seedream 5.5', desc: '참조 10장까지 · 4K UHD까지 · 레이어 분리 · New' },
  { value: 'GPT Image 2', label: 'GPT Image 2' },
]
const RATIO_OPTIONS: GenericOption[] = ['16:9', '9:16', '1:1', '4:3'].map((v) => ({ value: v, label: v }))
const VIDEO_QUALITY: GenericOption[] = [
  { value: 'Draft 480p', label: 'Draft 480p', desc: '초당 41크레딧' },
  { value: '720p', label: '720p', desc: '초당 92크레딧' },
  { value: '1080p', label: '1080p', desc: '초당 226크레딧' },
]
const IMAGE_QUALITY: GenericOption[] = ['1K', '1.5K', '2K'].map((v) => ({ value: v, label: v }))
const LENGTH_OPTIONS: GenericOption[] = ['5초', '10초', '15초', '30초'].map((v) => ({ value: v, label: v }))
const SOUND_OPTIONS: GenericOption[] = [
  { value: '켬', label: '켬' },
  { value: '끔', label: '끔' },
]
const BG_OPTIONS: GenericOption[] = ['자동', '투명', '흰색', '검정'].map((v) => ({ value: v, label: v }))
const COUNT_OPTIONS: GenericOption[] = ['1장', '2장', '4장'].map((v) => ({ value: v, label: v }))
const CONTINUE_OPTIONS: GenericOption[] = ['이어서 만들기', '일부 고치기', '뒤로 늘리기'].map((v) => ({ value: v, label: v }))

// 사전 키의 전 언어 표기(한국어 + 로드된 사전). 번역된 라벨도 패턴에 걸리게 한다.
function labelsFor(key: string): string[] {
  const out = [key]
  for (const dict of Object.values(dicts)) {
    const t = dict?.[key]
    if (t) out.push(t)
  }
  return out
}
function startsWithAny(label: string, keys: string[]): boolean {
  return keys.some((k) => labelsFor(k).some((t) => label.startsWith(t)))
}
// 버튼 안 텍스트 노드에서 값 토큰(전 언어 표기)을 새 한국어 값으로 교체한다.
function replaceToken(btn: HTMLElement, tokens: string[], next: string) {
  const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT)
  let node: Node | null
  while ((node = walker.nextNode())) {
    const text = node.nodeValue ?? ''
    for (const token of tokens) {
      if (token && text.includes(token)) {
        node.nodeValue = text.replace(token, next)
        return
      }
    }
  }
}
function optionTokens(options: GenericOption[]): string[] {
  return options.flatMap((o) => labelsFor(o.label))
}
function currentOf(label: string, options: GenericOption[]): string {
  const hit = options.find((o) => labelsFor(o.label).some((t) => label.includes(t)))
  return hit?.value ?? ''
}
function tokenMenu(btn: HTMLElement, label: string, options: GenericOption[]): GenericMenuDef {
  return {
    options,
    current: currentOf(label, options),
    apply: (value) => {
      const strong = btn.querySelector('strong')
      if (strong) strong.textContent = value
      else replaceToken(btn, optionTokens(options), value)
    },
  }
}

function matchGenericMenu(btn: HTMLElement): GenericMenuDef | null {
  const label = normalizeKey(btn.textContent || '')
  if (!label || label.length > 80) return null
  if (/^(Seedance|Kling|Veo) /.test(label)) return tokenMenu(btn, label, VIDEO_MODELS)
  if (/^(Seedream|GPT Image) /.test(label)) return tokenMenu(btn, label, IMAGE_MODELS)
  if (startsWithAny(label, ['이어서'])) {
    return { options: CONTINUE_OPTIONS, current: '', apply: () => {} }
  }
  if (startsWithAny(label, ['비율']) || /^(16:9|9:16|1:1|4:3)/.test(label)) return tokenMenu(btn, label, RATIO_OPTIONS)
  if (startsWithAny(label, ['화질']) || /^(1K|1\.5K|2K|4K)/.test(label)) return tokenMenu(btn, label, IMAGE_QUALITY)
  if (startsWithAny(label, ['품질']) || /^(Draft|480p|720p|1080p)/.test(label)) return tokenMenu(btn, label, VIDEO_QUALITY)
  if (startsWithAny(label, ['길이']) || /^\d+(초|s|秒)/.test(label)) return tokenMenu(btn, label, LENGTH_OPTIONS)
  if (startsWithAny(label, ['소리', '켬', '끔'])) return tokenMenu(btn, label, SOUND_OPTIONS)
  if (startsWithAny(label, ['배경'])) return tokenMenu(btn, label, BG_OPTIONS)
  if (/^\d+(장| images?|枚|张)/.test(label)) return tokenMenu(btn, label, COUNT_OPTIONS)
  return null
}

let genericTrigger: HTMLElement | null = null
function openGenericMenu(btn: HTMLElement, def: GenericMenuDef) {
  const rect = btn.getBoundingClientRect()
  const width = 340
  const estHeight = def.options.length * 46 + 12
  const x = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8))
  // 화면 하단이면 위로 연다.
  const y = rect.bottom + 6 + estHeight > window.innerHeight
    ? Math.max(8, rect.top - estHeight - 6)
    : rect.bottom + 6
  genericTrigger = btn
  btn.setAttribute('aria-haspopup', 'menu')
  btn.setAttribute('aria-expanded', 'true')
  genericMenu.value = { ...def, x, y }
  // 키보드 조작: 현재 선택(없으면 첫 항목)에 포커스.
  nextTick(() => {
    const items = rootRef.value?.querySelectorAll<HTMLElement>('.generic-menu button')
    if (!items?.length) return
    const idx = Math.max(0, def.options.findIndex((o) => o.value === def.current))
    items[idx]?.focus()
  })
}
function closeGenericMenu(refocus = false) {
  genericMenu.value = null
  genericTrigger?.setAttribute('aria-expanded', 'false')
  if (refocus) genericTrigger?.focus()
  genericTrigger = null
}
function pickGeneric(value: string) {
  genericMenu.value?.apply(value)
  closeGenericMenu(true)
}
function onGenericMenuKeydown(e: KeyboardEvent) {
  const items = [...(rootRef.value?.querySelectorAll<HTMLElement>('.generic-menu button') ?? [])]
  if (!items.length) return
  const idx = items.indexOf(document.activeElement as HTMLElement)
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    const dir = e.key === 'ArrowDown' ? 1 : -1
    items[(idx + dir + items.length) % items.length]?.focus()
  } else if (e.key === 'Home' || e.key === 'End') {
    e.preventDefault()
    items[e.key === 'Home' ? 0 : items.length - 1]?.focus()
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    items[idx]?.click()
  } else if (e.key === 'Tab') {
    closeGenericMenu()
  }
}
// 스크롤·리사이즈 시 메뉴를 닫아 위치 어긋남을 막는다.
useEventListener('scroll', () => { if (genericMenu.value) closeGenericMenu() }, { capture: true, passive: true })
useEventListener('resize', () => { if (genericMenu.value) closeGenericMenu() })
watch([screenN, device], () => closeGenericMenu())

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
  if (e.shiftKey && active === first) { e.preventDefault(); last.focus() }
  else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus() }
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

<style>
/* 앱 셸: 페이지는 스크롤되지 않고 화면 안에서만 스크롤된다. */
.service { background: var(--x-bg); color: var(--x-text); height: 100dvh; overflow: hidden; }
.service-stage { height: 100%; display: flex; justify-content: center; align-items: flex-start; }
/* Motion 화면 전환 컨테이너: 스테이지를 꽉 채우고 화면을 가운데 둔다.
   애니메이션 transform은 이 래퍼에만 걸린다. */
.service-screen-anim { height: 100%; width: 100%; display: flex; justify-content: center; }
/* main.css의 .screen{display:none}은 구 뷰어(한 번에 한 화면)용이라 여기서도 전 화면 표시로 덮어쓴다.
   화면이 뷰포트 높이를 꽉 채우고 내부 스크롤을 맡는다. 카드처럼 보이지 않게
   테두리·둥근 모서리·하단 여백도 제거한다 (화면 컴포넌트 자체는 건드리지 않음).
   flex-col이라 푸터 래퍼의 margin-top:auto가 짧은 콘텐츠에서도 푸터를
   화면 하단에 붙인다 (긴 콘텐츠에서는 스크롤 끝에 위치). */
.service .screen { display: flex; flex-direction: column; margin: 0 auto !important; height: 100% !important; overflow-y: auto !important; overflow-x: hidden !important; border: 0 !important; border-radius: 0 !important; scrollbar-width: none; }
.service .screen::-webkit-scrollbar { width: 0; height: 0; }
/* flex 자식이 컨테이너에 맞춰 찌그러지지 않게 — 넘치면 스크롤한다. */
.service .screen > *,
.service-stage.device-ta .screen > div[class*="overflow-y-auto"] > * { flex-shrink: 0; }
/* 모바일 래퍼(헤더·본문·푸터를 담은 div)는 짧은 화면에서도 뷰포트 높이를 채워
   푸터가 하단에 붙게 한다. */
.service-stage.device-mo .screen > div:has(> header) { flex: 1 0 auto; }
/* 태블릿 내부 스크롤 영역도 flex-col로 만들어 푸터 하단 붙임을 적용한다. */
.service-stage.device-ta .screen > div[class*="overflow-y-auto"] { display: flex; flex-direction: column; }
/* 헤더 고정: 스크롤해도 상단 바가 위에 붙어 있다. 배경을 화면 배경색으로 채워
   아래 내용이 비쳐 보이지 않게 한다. PC·태블릿은 첫 자식이 상단 바, 모바일은 header 요소. */
.service-stage.device-pc .screen > :first-child,
.service-stage.device-ta .screen > :first-child,
.service-stage.device-mo .screen header { position: sticky; top: 0; z-index: 40; }
.service-stage.device-pc .screen > :first-child,
.service-stage.device-ta .screen > :first-child { background: var(--x-panel); }
.service-stage.device-mo .screen header { background: var(--x-bg); }
/* 하단 내비(푸터) 고정: 모바일 앱처럼 스튜디오·이미지·영상·프로젝트·더보기 바가
   스크롤해도 하단에 붙어 있다. */
.service-stage.device-mo .screen nav[class*="border-t"] { position: sticky; bottom: 0; z-index: 40; background: var(--x-bg); }
/* 푸터 하단 붙임: JS가 법적 푸터 블록을 감싼 요소. 항상 떠 있는 게 아니라
   콘텐츠 끝에 위치하되, 콘텐츠가 짧으면 화면 하단에 붙는다. */
.service-footer-wrap { margin-top: auto; }
/* 겹침 방지: 상단 바·모바일 헤더는 EN처럼 라벨이 길어져도 화면 밖으로 나가지 않게
   자식이 줄어들고 텍스트는 말줄임된다. 주입된 AI 제작하기 버튼은 줄어들지 않는다. */
.service-stage.device-pc .screen > :first-child,
.service-stage.device-ta .screen > :first-child,
.service-stage.device-mo .screen header { overflow: hidden; }
.service-stage.device-pc .screen > :first-child > *,
.service-stage.device-ta .screen > :first-child > *,
.service-stage.device-mo .screen header > * { min-width: 0; }
.service-stage.device-pc .screen > :first-child nav,
.service-stage.device-ta .screen > :first-child nav { overflow: hidden; }
.service-stage.device-pc .screen > :first-child a,
.service-stage.device-pc .screen > :first-child button,
.service-stage.device-pc .screen > :first-child span,
.service-stage.device-ta .screen > :first-child a,
.service-stage.device-ta .screen > :first-child button,
.service-stage.device-ta .screen > :first-child span,
.service-stage.device-mo .screen header p,
.service-stage.device-mo .screen header strong,
.service-stage.device-mo .screen header span,
.service-stage.device-mo .screen header button { overflow: hidden; text-overflow: ellipsis; }
.service-stage.device-mo .screen header [data-service-ai-btn] { flex-shrink: 0; padding: 0 8px; font-size: 11px; }
.service-stage.device-mo .screen header { gap: 6px; padding-left: 8px; padding-right: 8px; }
/* PC 상단 바 간격 기준 (2026-12-12 Cha "간격도 이상하고"): 항목 간격 6px·좌우 20px.
   랜딩·가입(px-[100px] 본문 정렬)은 화면 쪽 여백을 그대로 둔다.
   EN 길이에서도 우측 크레딧·아바타가 잘리지 않는지 실측 기준. */
.service-stage.device-pc .screen > :first-child:not([class*="px-[100px]"]) { gap: 6px; padding-left: 20px; padding-right: 20px; }
.service-stage.device-pc .screen > :first-child button,
.service-stage.device-pc .screen > :first-child nav a,
.service-stage.device-pc .screen > :first-child nav span { padding-left: 8px; padding-right: 8px; }
.service-stage.device-pc .screen > :first-child img { width: auto; height: 22px; object-fit: contain; }
.service-stage.device-pc .screen > :first-child nav { font-size: 11px; gap: 0; }
/* EN은 라벨이 길어 같은 헤더가 넘친다 — EN에서만 간격·글자를 줄여 아바타까지 보이게 */
.service-stage.device-pc.lang-en .screen > :first-child:not([class*="px-[100px]"]) { gap: 2px; padding-left: 8px; padding-right: 8px; }
.service-stage.device-pc.lang-en .screen > :first-child button,
.service-stage.device-pc.lang-en .screen > :first-child nav a,
.service-stage.device-pc.lang-en .screen > :first-child nav span { padding-left: 4px; padding-right: 4px; font-size: 11px; }
/* PC 간격 재작업 (2026-12-13 Cha "PC 간격이 별로야"): 헤더 알약 테두리를 걷어
   텍스트 내비로 바꾸고 간격을 넓힌다. 브랜드/노랑 버튼만 테두리·면을 유지. */
.service-stage.device-pc .screen > :first-child { gap: 4px; padding-left: 24px; padding-right: 24px; }
/* 랜딩은 본문 좌우 72px와 헤더 로고·CTA 정렬선을 맞춘다 (EN은 40px) */
.service-stage.device-pc .screen#screen-01 > :first-child { padding-left: 72px; padding-right: 72px; }
.service-stage.device-pc.lang-en .screen#screen-01 > :first-child { padding-left: 40px; padding-right: 40px; }
.service-stage.device-pc .screen > :first-child a,
.service-stage.device-pc .screen > :first-child button { font-size: 13px; padding-left: 8px; padding-right: 8px; }
.service-stage.device-pc .screen > :first-child a:not([class*="text-(--x-brand)"]):not([class*="bg-(--x-brand)"]),
.service-stage.device-pc .screen > :first-child button:not([class*="text-(--x-brand)"]):not([class*="bg-(--x-brand)"]) { border-color: transparent; background: transparent; }
.service-stage.device-pc .screen > :first-child a:hover,
.service-stage.device-pc .screen > :first-child button:hover { background: var(--x-hover); }
/* 본문 리듬: 제목 위 여백·섹션 간격을 한 기준으로 */
.service-stage.device-pc .screen main { padding-top: 40px; }
.service-stage.device-pc .screen main h1 { letter-spacing: -0.02em; line-height: 1.25; }
.service-stage.device-pc .screen main h2 { margin-top: 8px; letter-spacing: -0.01em; }
/* 하단 플로팅이 콘텐츠를 가리지 않게 PC 스크롤 끝 여백 확대 */
.service-stage.device-pc .screen::after { flex-basis: 72px; }
/* PC 가이드 FAB는 좌측 사이드바(206px) 위에 겹치지 않게 본문 쪽에 둔다 */
.service-stage.device-pc ~ .service-guide-fab, .service:has(.device-pc) .service-guide-fab { left: 20px; bottom: 76px; }
.service:has(.device-pc) .device-switcher { left: 20px; transform: none; bottom: 20px; }
.service:has(.device-pc) .service-ai-fab { right: 20px; bottom: 76px; }
.service:has(.device-pc) .lang-switcher { right: 20px; bottom: 20px; }
/* 고정 높이 행은 EN 줄바꿈 시 텍스트가 넘쳐 겹치지 않게 최소 높이로 바꾼다 */
.service .screen div[class*="h-[18px]"] { height:auto; min-height:18px; }
.service .screen div[class*="h-[28px]"] { height:auto; min-height:28px; }
.service .screen div[class*="h-[32px]"] { height:auto; min-height:32px; }
.service .screen div[class*="h-[34px]"] { height:auto; min-height:34px; }
/* flex-wrap 행의 shrink-0 문구가 옆 칩을 덮지 않게 줄어들 수 있게 */
.service .screen .flex-wrap > p { flex-shrink:1; min-width:0; }

/* 태블릿(768) 간격·배치 정리: 본문 좌우 32px, 섹션 간격 16px, 표 행 여백 확보.
   PC 축소판처럼 보이지 않게 태블릿 전용 리듬을 준다. */
.service-stage.device-ta .screen > div[class*="overflow-y-auto"] { padding-left: 32px; padding-right: 32px; }
.service-stage.device-ta .screen .flex.flex-col.gap-3 { gap: 16px; }
.service-stage.device-ta .screen .grid { gap: 14px; }
.service-stage.device-ta .screen h1 { letter-spacing: -0.02em; }
.service-stage.device-ta .screen h2 { letter-spacing: -0.01em; line-height: 1.35; }
/* 하단 FAB(가이드·기기·언어)가 마지막 콘텐츠를 영구히 가리지 않게 스크롤 끝 여백 확보 */
.service .screen::after { content: ''; flex: 0 0 76px; }
/* 튜토리얼 화면: 허브 관련 패널이 본문 열을 짓누르지 않게 고정 폭 열로 두고,
   왼쪽 고정 폭 열은 줄어들 수 있게 한다. 모드 버튼 라벨은 EN에서 줄바꿈 허용. */
.service .screen main:has(> .hub-related-links) > div:first-child { flex-shrink: 1; min-width: 0; }
.service .screen main > .hub-related-links { flex: 0 0 320px; min-width: 0; margin-top: 0; }
.service .screen main > .hub-related-links .hub-related-grid { grid-template-columns: 1fr; }
.service .screen main [class*="w-[91.2px]"] span { white-space: normal; text-align: center; }
.service-loading { min-height: 60vh; }
.x-selected-pulse { animation: x-selected-pulse .45s ease-out; }
@keyframes x-selected-pulse { 0% { box-shadow: 0 0 0 0 rgba(253,203,29,.55); } 100% { box-shadow: 0 0 0 8px rgba(253,203,29,0); } }
@media (prefers-reduced-motion: reduce) { .x-selected-pulse { animation: none; outline: 2px solid var(--x-brand); outline-offset: 2px; } }
/* mo-05의 absolute 라디오 input이 main.css의 .screen input{width:100%} 때문에
   containing block(뷰포트) 너비로 커지는 문제 — /1208과 같은 페이지 한정 덮어쓰기. */
.service .screen input.absolute { width: auto; }
/* 슬라이더 엄지 터치 영역 확대 (계산기 등 Nuxt UI USlider) */
.service .screen [data-slot="slider-thumb"] { width: 26px; height: 26px; touch-action: none; }
.service .screen [data-slot="slider"] { touch-action: pan-y; }
/* 버튼 반응: 누르는 순간 밝아지고, 토글·탭·칩은 선택 링이 남는다. */
.service .screen button:active { filter: brightness(1.3); }
/* 카드 링크 탭 보장: iOS Safari는 display:contents 앵커·cursor 없는 div를
   클릭 가능한 요소로 보지 않아 탭이 click으로 합성되지 않을 수 있다.
   홈·스튜디오 카드는 실제 박스 앵커로 바꿨고, 여기서는 남은 앵커까지
   자식 포함 cursor:pointer + touch-action으로 탭 반응을 보장한다. */
.service .screen a[href^="#"] { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
.service .screen a[href^="#"], .service .screen a[href^="#"] * { cursor: pointer; }
.service .screen a:active > [data-slot="card"] { filter: brightness(1.25); }
.service .screen button.service-selected, .service .screen a.service-selected { box-shadow: inset 0 0 0 1.5px var(--x-brand); }
/* 정적 토글(aria 고정 앵커) 선택 이동: 새로 고른 쪽은 브랜드 면으로, 이전 선택은 가라앉힌다.
   원래 선택 스타일(노랑 면·노랑 글자)이 인라인 유틸리티라로 덮는다. */
.service .screen .service-selected-strong { background: var(--x-brand); color: var(--x-on-brand); border-color: var(--x-brand); font-weight: 700; }
.service .screen .service-deselected { background: var(--x-elevated); color: var(--x-text-2); border-color: var(--x-border); }
/* 가이드 FAB는 콘텐츠를 가리지 않게 원형 아이콘 버튼으로 둔다(라벨은 title·aria). */
.service-guide-fab { position:fixed; left:12px; bottom:calc(12px + var(--service-nav-h, 0px)); z-index:79; display:inline-flex; width:44px; height:44px; min-height:44px; align-items:center; justify-content:center; padding:0; border:1px solid var(--x-border-strong); border-radius:var(--x-radius-pill); background:rgba(28,28,31,.94); color:var(--x-text); font-size:12px; font-weight:750; box-shadow:0 8px 28px rgba(0,0,0,.45); }
.service-guide-fab > span:first-child { display:flex; width:26px; height:26px; align-items:center; justify-content:center; border-radius:var(--x-radius-pill); background:var(--x-brand); color:var(--x-black); font-size:14px; font-weight:900; }
.service-guide-fab-label { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
.service-guide-fab:hover { border-color:var(--x-brand); }
.service-guide-fab:focus-visible { outline:2px solid var(--x-brand); outline-offset:3px; }
/* 기기 전환: 하단 중앙 플로팅 알약 버튼. 패널(z 90/100)보다 아래에 둔다.
   평소에는 작은 원형 버튼 하나만 떠서 화면 내용을 가리지 않고, 누르면 알약이 열린다.
   고정된 하단 내비가 있으면 그 높이만큼 위로 올라가 가운데 항목을 가리지 않는다. */
.service-ai-fab { position: fixed; right: 12px; bottom: calc(68px + var(--service-nav-h, 0px)); z-index: 79; display: inline-flex; align-items: center; gap: 7px; min-height: 48px; padding: 0 18px; border: 0; border-radius: var(--x-radius-pill); background: var(--x-brand); color: var(--x-on-brand); font-size: 14px; font-weight: 800; cursor: pointer; box-shadow: 0 10px 32px rgba(0,0,0,.5); }
.service-ai-fab:hover { background: var(--x-brand-hover); }
.service-ai-fab:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 3px; }
.device-switcher { position: fixed; left: 50%; bottom: calc(12px + var(--service-nav-h, 0px)); transform: translateX(-50%); z-index: 80; display: flex; gap: 4px; background: rgba(34, 34, 40, 0.92); border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); padding: 4px; box-shadow: 0 4px 24px rgba(0, 0, 0, 0.5); }
.device-switcher button { border: 0; background: transparent; color: var(--x-text-3); font-size: 12px; padding: 6px 12px; border-radius: var(--x-radius-pill); white-space: nowrap; }
.device-switcher button.active { background: var(--x-brand); color: var(--x-black); font-weight: 700; }
.device-switcher .switcher-fab { display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; padding: 0; color: var(--x-text); }
.device-switcher .switcher-close { padding: 6px 8px; }
/* 언어 전환: 기기 전환과 같은 알약 패턴, 하단 오른쪽. 평소에는 현재 언어 코드
   버튼 하나만 떠 있고, 누르면 KO/EN/JA/ZH가 열린다. */
.lang-switcher { position: fixed; right: 12px; bottom: calc(12px + var(--service-nav-h, 0px)); z-index: 80; display: flex; gap: 4px; background: rgba(34, 34, 40, 0.92); border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); padding: 4px; box-shadow: 0 4px 24px rgba(0, 0, 0, 0.5); }
.lang-switcher button { border: 0; background: transparent; color: var(--x-text-3); font-size: 12px; padding: 6px 10px; border-radius: var(--x-radius-pill); white-space: nowrap; }
.lang-switcher button.active { background: var(--x-brand); color: var(--x-black); font-weight: 700; }
.lang-switcher .switcher-fab { display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; padding: 0; color: var(--x-text); font-weight: 700; }
.lang-switcher .switcher-close { padding: 6px 8px; }

/* 일괄 드롭다운 메뉴 (SelectMenu와 같은 다크+노랑) */
.generic-menu { position: fixed; z-index: 85; width: max-content; min-width: 200px; max-width: min(340px, calc(100vw - 16px)); border-radius: var(--x-radius-md); border: 1px solid var(--x-border-strong); background: var(--x-elevated); padding: 6px; box-shadow: 0 20px 56px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.06); animation: generic-menu-in 0.16s cubic-bezier(0.32,0.72,0,1); }
.generic-menu button { display: flex; width: 100%; min-height: 44px; align-items: center; gap: 8px; border-radius: var(--x-radius-md); padding: 8px 10px; text-align: left; font-size: 13px; color: var(--x-text); outline: none; }
.generic-menu button:hover, .generic-menu button:focus-visible { background: var(--x-hover); }
.generic-menu button:active { background: var(--x-border); }
.generic-menu button.current { font-weight: 700; color: var(--x-brand); }
.generic-menu-check { width: 16px; flex-shrink: 0; text-align: center; color: var(--x-brand); }
.generic-menu-label { white-space: nowrap; }
.generic-menu-desc { margin-left: auto; white-space: nowrap; font-size: 11px; color: var(--x-text-3); }
@keyframes generic-menu-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } to { opacity: 1; transform: scale(1) translateY(0); } }
@media (prefers-reduced-motion: reduce) { .generic-menu { animation: none; } }

/* 셸 액션: 확인 모달·카드 패널·메뉴 접기·프롬프트 펼침 */
.shell-dialog-scrim { position: fixed; inset: 0; z-index: 95; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,.62); padding: 16px; }
.shell-dialog { width: min(360px, 100%); border-radius: var(--x-radius-lg); border: 1px solid var(--x-border-strong); background: var(--x-elevated); padding: 20px; box-shadow: 0 24px 64px rgba(0,0,0,.6); }
.shell-dialog-title { margin: 0; font-size: 16px; font-weight: 800; color: var(--x-text); }
.shell-dialog-desc { margin: 8px 0 0; font-size: 13px; line-height: 1.55; color: var(--x-text-2); }
.shell-dialog-input { margin-top: 14px; width: 100%; height: 42px; border-radius: var(--x-radius-md); border: 1px solid var(--x-border); background: var(--x-bg); color: var(--x-text); padding: 0 12px; font-size: 14px; }
.shell-dialog-actions { display: flex; gap: 8px; margin-top: 18px; }
.shell-dialog-actions button { flex: 1; min-height: 44px; border-radius: var(--x-radius-md); font-size: 13px; font-weight: 700; cursor: pointer; }
.shell-dialog-cancel { border: 1px solid var(--x-border); background: transparent; color: var(--x-text); }
.shell-dialog-confirm { border: 0; background: var(--x-brand); color: var(--x-on-brand); }
.shell-dialog-confirm.danger { background: var(--x-error); color: #fff; }
.shell-card-panel { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; padding: 10px 12px; border: 1px solid var(--x-border); border-radius: var(--x-radius-md); background: var(--x-elevated); color: var(--x-text-2); font-size: 12px; line-height: 1.6; }
.shell-card-panel button { min-height: 36px; padding: 0 12px; border-radius: var(--x-radius-md); border: 1px solid var(--x-border); background: transparent; color: var(--x-text); font-size: 12px; cursor: pointer; }
.shell-added-row { padding: 8px 10px; border: 1px dashed var(--x-border-strong); border-radius: var(--x-radius-md); color: var(--x-text-2); font-size: 12px; margin: 4px 0; }
.service .screen aside.service-aside-collapsed { width: 64px; min-width: 64px; overflow: hidden; }
.service .screen aside.service-aside-collapsed a, .service .screen aside.service-aside-collapsed button { white-space: nowrap; }
.service .screen p.service-prompt-expanded { max-height: none; -webkit-line-clamp: unset; display: block; overflow: visible; }
</style>
