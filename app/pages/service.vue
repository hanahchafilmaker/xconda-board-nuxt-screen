<!-- /service — 서비스처럼 동작하는 프로토타입: 한 번에 한 화면만, 전체 뷰포트, 핸드오프 크롬 없음.
     진입은 S-00 랜딩(기기별 01번 화면). 화면 안 링크는 같은 기기 안에서 화면 이동,
     'AI 제작 맡기기' 버튼은 AI 패널을 연다.
     URL은 /service?s=12&device=pc 형태 — 새로고침·딥링크·뒤로가기가 화면을 복원한다.
     언어는 ?lang=en|ja|zh (없으면 한국어). 화면 원문은 그대로 두고
     app/locales/*.json 사전으로 DOM 텍스트만 갈아끼운다.
     앱 셸 동작: 페이지는 스크롤되지 않고 화면 안에서만 스크롤되며, 헤더는 상단에,
     모바일 하단 내비(스튜디오·이미지·영상·프로젝트·더보기)는 하단에 고정된다.
     법적 푸터(있는 화면만)는 콘텐츠 끝에 붙는다(짧으면 화면 하단).
     모바일에서는 'AI 제작 맡기기'를 하단 플로팅 버튼 하나로 통일하고,
     헤더에는 워크스페이스·언어 토글을 노출하고 허브는 더보기로 접는다 (Cha 2026-12-16).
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
    <!-- 언어 전환은 상단 헤더(🌐 KO ▾·모바일 헤더 KO) 하나만 둔다. 도구 메뉴 쪽 떠 있는 KO 토글은 중복이라 뺐다 (Cha 2026-12-18 "언어 토글 2개임"). -->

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
    <button v-if="toolsOpen && guideSlug && !hasHelpButton" type="button" class="service-guide-fab" aria-label="관련 가이드 영상 보기" title="가이드 영상" @click="openGuide(guideSlug)">
      <span aria-hidden="true"><GraduationCap :size="17" /></span><span class="service-guide-fab-label">가이드 영상</span>
    </button>
    <!-- 하단 플로팅 AI 제작 맡기기 (Cha 2026-12-16 되살림·크게) -->
    <button type="button" class="service-ai-fab" :class="{ 'service-ai-fab-tool': screenN === 42 }" aria-label="AI 제작 맡기기 열기" title="AI 제작 맡기기" @click="openAiEntry">
      <video class="service-ai-logo-motion" :src="logoMotionSrc" poster="/logo-motion/xconda-motion-poster.png" autoplay muted playsinline aria-hidden="true" @ended="nextLogoMotion" />
      <span class="service-ai-fab-label">AI 제작 맡기기</span>
    </button>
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
import { CREDIT_BALANCE_LABEL, CREDIT_BALANCE_TEXT } from '~/data/wallet'
import { GraduationCap, MonitorSmartphone } from '@lucide/vue'
import { motion } from 'motion-v'
import { Toaster, toast } from 'vue-sonner'
import 'vue-sonner/style.css'
import { LANGS, useServiceI18n } from '~/composables/useServiceI18n'
import { fillRefSlots, imagesIn, installReferenceClipboard } from '~/composables/useReferenceClipboard'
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
  // 태블릿은 PC 화면을 같이 쓴다 (Cha 2026-12-18 "태블릿 없애고 PC랑 공유해")
  { id: 'pc', label: 'PC' }, { id: 'mo', label: '모바일' },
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
const LOGO_MOTIONS = ['/logo-motion/xconda-motion-1.webm', '/logo-motion/xconda-motion-2.webm', '/logo-motion/xconda-motion-3.webm']
const logoMotionIdx = ref(0)
const logoMotionSrc = computed(() => LOGO_MOTIONS[logoMotionIdx.value])
function nextLogoMotion() { logoMotionIdx.value = (logoMotionIdx.value + 1) % LOGO_MOTIONS.length }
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
  { id: 'sheet', head: '이미지', stage: '준비', label: '시트', en: 'Prepare · Sheets', screen: 7, moScreen: 24, screens: [7, 8, 9], moScreens: [24, 25, 4], modes: [
    { id: 'character', label: '인물 시트', en: 'Character Sheet', screen: 7, moScreen: 24 },
    { id: 'background', label: '공간 시트', en: 'Background Sheet', screen: 8, moScreen: 25 },
    { id: 'turn', label: '360° 공간 Turn', en: 'Turn', screen: 9, moScreen: 4 },
  ] },
  { id: 'image-create', head: '이미지', stage: '제작', label: '이미지 생성', en: 'Create · Image Generator', screen: 10, moScreen: 5, screens: [10], moScreens: [5], modes: [
    { id: 'generate', label: '생성 Image Generator', en: 'Image Generator', screen: 10, moScreen: 5 },
  ] },
  { id: 'image-polish', head: '이미지', stage: '다듬기', label: '이미지 다듬기', en: 'Polish · Image', screen: 12, moScreen: 27, screens: [12], moScreens: [27], modes: [
    { id: 'face-swap', label: '얼굴 바꾸기 Face Swap', en: 'Face Swap', tool: 'face-swap' },
    { id: 'cloth-swap', label: '얼굴 바꾸기 ClothSwap', en: 'ClothSwap', tool: 'cloth-swap' },
    { id: 'expression', label: '보정 Expression Transformer', en: 'Expression Transformer', tool: 'expression' },
    { id: 'art-director', label: '보정 Art Director Pro', en: 'Art Director Pro', tool: 'art-director' },
    { id: 'background-blend', label: '블렌드 Cinematic Image Blender', en: 'Cinematic Image Blender', tool: 'background-blend' },
    { id: 'auto-angle', label: '앵글 Auto Angle Generator', en: 'Auto Angle Generator', tool: 'auto-angle' },
    { id: 'spin-angle', label: '앵글 SpinAngle', en: 'SpinAngle', tool: 'spin-angle' },
    { id: 'arw-view', label: '앵글 Arrow View', en: 'Arrow View', tool: 'arw-view' },
  ] },
  { id: 'board', head: '영상', stage: '준비', label: '스토리보드', en: 'Prepare · Storyboard', screen: 41, moScreen: 41, screens: [41, 42], moScreens: [41, 42], modes: [
    { id: 'flex', label: 'Flex Board', en: 'Flex Board', screen: 41, moScreen: 41 },
    { id: 'blocking', label: 'Blocking Board', en: 'Blocking Board', screen: 42, moScreen: 42 },
  ] },
  { id: 'video', head: '영상', stage: '제작', label: '영상', en: 'Create · Video', screen: 13, moScreen: 6, screens: [13], moScreens: [6, 7], modes: [
    { id: 'general', label: '일반', en: 'General', screen: 13, moScreen: 6 },
    { id: 'directors-cut', label: "컷 Director's Cut", en: "Director's Cut", tool: 'directors-cut' },
    { id: 'drct-seq', label: "시퀀스 Director's Sequence", en: "Director's Sequence", tool: 'drct-seq' },
  ] },
  { id: 'post', head: '영상', stage: '다듬기', label: '', en: 'Polish', screen: 16, moScreen: 9, screens: [16], moScreens: [9], modes: [
    { id: 'cine-grade', label: '색보정 CineGrade AI', en: 'CineGrade AI', tool: 'cine-grade' },
    { id: 'upscale-image', label: '업스케일 이미지 Upscaler', en: 'Upscaler', tool: 'upscale' },
    { id: 'upscale-video', label: '업스케일 영상 Video Upscaler', en: 'Video Upscaler', tool: 'video-upscale' },
    { id: 'lipsync', label: '오디오 Lip Sync', en: 'Audio · Lip Sync', tool: 'lipsync' },
    { id: 'bgm', label: '오디오 배경음악 생성', en: 'Audio · Background Music', tool: 'bgm' },
  ] },
]
// 레퍼런스 소스로 흡수된 도구(독립 화면 없음): 검색에서만 찾고 만들기 화면에서 연다.
const STUDIO_ABSORBED: (StudioMode & { screenId: string })[] = [
  { id: 'scene-snap', label: 'SceneSnap', en: 'SceneSnap', tool: 'scene-snap', screenId: 'video' },
  { id: 'youtube-ref', label: 'YouTube Ref', en: 'YouTube Ref', tool: 'youtube-ref', screenId: 'video' },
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
// 기존 주소 → 6화면 모드 주소. 옛 이미지 작업 주소(10·mo-5)는 제작·이미지 생성으로 연결한다. 옛 오디오 주소(17·mo-10)는 다듬기 화면 오디오 탭으로. 옛 편집 모드 주소는 색보정으로 연결한다. 모드가 다른 화면 소속이면 그 화면으로 옮긴다.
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
  const legacy: Record<number, string> = d === 'mo'
    ? { 24: 'character', 25: 'background', 4: 'turn', 5: 'generate', 27: 'face-swap', 6: 'general', 7: 'general', 41: 'flex', 42: 'blocking', 9: 'cine-grade', 10: 'lipsync' }
    : { 7: 'character', 8: 'background', 9: 'turn', 10: 'generate', 12: 'face-swap', 13: 'general', 41: 'flex', 42: 'blocking', 16: 'cine-grade', 17: 'lipsync' }
  const legacyMode = legacy[n] || null
  if (legacyMode) {
    const def = studioScreenFor(d, n) || studioModeOwner(legacyMode)?.def
    // 이미지 도구(12)·모바일 이미지 도구(27)는 이미지 다듬기 화면이다.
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
  if ((d === 'pc' || d === 'ta' || d === 'mo') && Number.isFinite(n) && n >= 1 && n <= 46) {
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
// PC·태블릿 3번, 모바일 23번(같은 화면의 모바일본) → 영상 생성 도구.
function removedHomeTarget(d: Device, n: number): number {
  if (d === 'mo') return n === 23 ? 6 : n
  return n === 3 ? 13 : n
}

function readQuery(): { device: Device; n: number; lang: Lang; article: string | null; mode: string | null; valid: boolean; removed: boolean } {
  const q = route.query
  const d = q.device
  const resolved: Device = resolveDevice(d === 'pc' || d === 'ta' || d === 'mo' ? d : detectDevice())
  const raw = q.s
  const parsed = typeof raw === 'string' ? parseInt(raw, 10) : NaN
  const rawMode = typeof q.mode === 'string' ? q.mode : null
  const legacy = legacyStudioTarget(resolved, Number.isFinite(parsed) && parsed >= 1 && parsed <= 46 ? parsed : 1, rawMode)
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

// PC 화면 번호 → 같은 내용의 모바일 화면 번호 (data/viewer-screens.ts 제목 대응)
const PC_TO_MO: Record<number, number> = {
  2: 22, 3: 23, 4: 2, 5: 14, 6: 3, 7: 24, 8: 25, 9: 4, 10: 5, 11: 26, 12: 27, 13: 6, 14: 7, 15: 28,
  16: 9, 17: 10, 18: 11, 19: 11, 20: 12, 21: 29, 22: 30, 23: 31, 24: 20, 25: 16, 26: 17, 27: 17,
  28: 19, 29: 21, 30: 20, 31: 32, 32: 33, 33: 34, 34: 35, 35: 36, 36: 37, 37: 38, 38: 39, 39: 8,
}

function goTo(rawN: number, article: string | null = null, mode: string | null = null) {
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
  // 스튜디오 6화면은 기기별 화면 번호가 달라 모드 기준으로 대응 화면을 찾는다.
  const owner = studioModeOwner(studioMode.value)
  const target = owner
    ? (d === 'mo' ? (owner.mode.moScreen ?? owner.def.moScreen) : (owner.mode.screen ?? owner.def.screen))
    : removedHomeTarget(d, screenN.value)
  void router.push({ path: '/service', query: serviceQuery(target, d, lang.value, currentArticle(), studioMode.value) })
}

function switchLang(l: Lang) {
  if (l === lang.value) return
  void router.replace({ path: '/service', query: serviceQuery(screenN.value, device.value, l, currentArticle(), studioMode.value) })
}

// 1208 뷰어와 같은 CSS zoom 스케일링: 프레임 너비에 뷰포트 너비를 맞춘다.
// zoom은 transform과 달리 레이아웃 자체가 축소돼서 높이 보정이 필요 없고
// sticky(모달 카드) 동작도 깨지지 않는다. 모바일 390px 프레임은 390px 뷰포트에
// 딱 맞으므로 scale 1 유지.
const PC_MIN_W = 1024
function applyScale() {
  const stage = stageRef.value
  if (!stage) return
  const screen = stage.querySelector<HTMLElement>('.screen')
  if (!screen) return
  const avail = stage.clientWidth
  if (!avail) return
  // PC 화면은 태블릿 폭에서도 쓴다 (태블릿 전용 화면 없앰, Cha 2026-12-18).
  // 1024~1440은 틀을 뷰포트 폭으로 늘여 그대로 보이고, 1024 미만은 1024 틀을 축소한다.
  if (device.value === 'pc' && avail < FRAME_W.pc) {
    const w = Math.max(avail, PC_MIN_W)
    screen.style.setProperty('width', `${w}px`, 'important')
    screen.style.setProperty('zoom', (avail / w).toFixed(4))
    return
  }
  if (device.value === 'pc') screen.style.removeProperty('width')
  const scale = Math.min(1, avail / FRAME_W[device.value])
  screen.style.setProperty('zoom', scale.toFixed(4))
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
    const prefix = (links[0].getAttribute('href') || '').match(/^#(?:screen-ta-|screen-|mo-)/)?.[0]
      || (device.value === 'ta' ? '#screen-ta-' : device.value === 'mo' ? '#mo-' : '#screen-')
    const headTpl = heads[0]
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
        ? `프로젝트<span class="ml-auto text-[12px] text-(--x-text-3)">${projectCount}</span>`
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
    { label: 'Models', kind: 'select' },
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
    { label: 'Models', kind: 'select' },
    { label: '원본 이미지', kind: 'upload' },
    { label: '보정 모델', kind: 'select' },
    { label: '보정 기준', kind: 'select' },
    { label: '결과물 형식', kind: 'select' },
    { label: '얼굴 보정', kind: 'chips' },
    { label: '변형 정도', kind: 'chips' },
  ] },
  'cine-grade': { desc: '참조할 영화 스틸 이미지를 업로드하면 AI가 색보정, 대비, 분위기를 당신의 사진에 즉시 적용합니다.', fields: [
    { label: 'Your Photo', kind: 'upload', hint: '편집할 사진 업로드' },
    { label: 'Reference Movie Still', kind: 'upload', hint: '참조할 사진 업로드' },
  ] },
  'background-blend': { desc: '인물과 배경을 하나의 이미지로 자연스럽게 합성하여 시네마틱한 분위기를 연출합니다.', fields: [
    { label: '인물 이미지 업로드', kind: 'upload' },
    { label: '배경 이미지 업로드', kind: 'upload' },
    { label: '프롬프트', kind: 'textarea' },
  ] },
  'auto-angle': { desc: '이미지 한 장으로 최대 34개의 카메라 앵글을 자동으로 생성하세요.', fields: [
    { label: '원본 이미지', kind: 'upload' },
    { label: '카메라 앵글', kind: 'chips', hint: 'Select All / Deselect All' },
  ] },
  'spin-angle': { desc: '원을 그려 카메라 위치를 지정하고 화살표로 방향을 표시하세요. AI가 해당 시점의 이미지를 생성합니다.', fields: [
    { label: '원본 이미지', kind: 'upload', hint: '시작하려면 이미지를 업로드하세요.' },
    { label: 'Circle = Camera · Arrow = Direction', kind: 'chips', options: ['Circle', 'Arrow', 'Clear', 'New Image'] },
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
    { label: 'Face ID', kind: 'upload' },
    { label: '의상 참조', kind: 'upload' },
  ] },
  'scene-snap': { desc: '참조 이미지를 업로드하면 AI가 이를 분석해 6개의 키프레임으로 구성된 시네마틱 스토리보드를 생성합니다.', fields: [
    { label: '참조 이미지', kind: 'upload' },
  ] },
  'youtube-ref': { desc: '영상 링크를 붙여넣으면 AI가 영상의 비주얼 스타일을 분석해 9컷 시네마틱 스토리보드를 생성합니다.', fields: [
    { label: 'YouTube URL', kind: 'text' },
    { label: 'Character References (선택 사항)', kind: 'upload', hint: '신체/ 의상 · 얼굴' },
  ] },
  'drct-seq': { desc: '키프레임을 업로드해 캐릭터를 고정하고 시놉시스를 작성하면 AI가 하나의 이야기로 이어지는 8컷을 생성합니다.', fields: [
    { label: '키프레임', kind: 'upload', hint: '시작하려면 키프레임을 업로드하세요.' },
    { label: '시놉시스 (선택 사항)', kind: 'textarea', hint: '스토리, 분위기, 배경을 작성하세요.' },
    { label: "Director's Note", kind: 'textarea', hint: '다음 장면은 시네마틱한 긴장감을 강조해 연출하세요.' },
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
  'seed-audio': { desc: 'SeedAudio Studio', fields: [
    { label: 'Configure Studio', kind: 'select' },
    { label: 'Voice', kind: 'select' },
    { label: 'Duration', kind: 'chips' },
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
      if (label === '이 레퍼런스로 다음 컷') goTo(device.value === 'mo' ? 6 : 13, null, 'general')
      else if (label === '프로젝트로 보내기') openUiuxScreen(screen, 'project', 0)
      else if (label === '커뮤니티에 올리기') openUiuxScreen(screen, 'share', 0)
      else if (label === '업스케일') goTo(device.value === 'mo' ? 9 : 16, null, 'upscale-video')
      else if (label === '수정하기') goTo(device.value === 'mo' ? 6 : 13, null, 'general')
    })
    bar.appendChild(b)
  })
  return bar
}
function resultActionHtml() {
  return `<div class="service-result-actions" aria-label="결과 액션">${RESULT_ACTIONS.map((label, i) => `<button type="button" class="service-result-next-btn${i === 0 ? ' is-primary' : ''}" data-result-action="${label}">${label}</button>`).join('')}</div>`
}
function setUnderPanelInert(screen: HTMLElement, on: boolean) {
  ;[...screen.children].forEach((child) => {
    const el = child as HTMLElement
    if (el.classList.contains('service-op-tool') || el.classList.contains('service-common-header') || el.tagName === 'HEADER') return
    if (on) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); el.dataset.underPanel = '1' }
    else if (el.dataset.underPanel) { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); delete el.dataset.underPanel }
  })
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
        tools[tools.length - 1].after(more)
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
const TOOL_TITLE = /이미지 생성|영상 생성|오디오|립싱크|이미지 결과 편집/
function setupToolLayout(screen: HTMLElement) {
  const title = screen.dataset.title || ''
  if (!TOOL_TITLE.test(title)) return
  if (screen.querySelector('.service-project-area')) return
  // 결과(생성 기록)와 작업 패널(모델·프롬프트)이 나란히 있는 컨테이너 찾기
  let layout: HTMLElement | null = null
  let panel: HTMLElement | null = null
  let results: HTMLElement | null = null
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
    // 오른쪽은 프로젝트 영역으로 단순하게 (Cha 2026-12-16): 생성 기록 카드 목록 제거,
    // 프로젝트 이름과 결과 썸네일만 남긴다.
    if (!results.querySelector('.service-project-area')) {
      const thumbs = [...results.querySelectorAll('img')]
        .map(img => img.getAttribute('src') || '')
        .filter(Boolean)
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
    if (/^(Seedream|GPT Image|Nano|Imagen|FLUX)/.test(label) && el.closest('main')) el.classList.add('service-model-btn')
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
    ensureMobileHeader(screen)
    hideMobileAiDuplicates(screen)
    watchMobileHeader(screen)
  }
  // 네비게이션 통합 (Cha 2026-12-16): 가능한 항목은 상단 네비게이션에 다 넣고
  // 사이드바는 꺼내지 않는다. 모바일은 햄버거 메뉴에 같은 항목을 넣는다.
  removeSidebar(screen)
  if (device.value === 'mo') { ensureMobileMenu(screen); ensureMobileQnaHeader(screen); ensureMobileAccount(screen) }
  else buildTopNav(screen, ensureCommonHeader(screen))
  foldMoreTools(screen)
  ensureLogoHome(screen)
  remapRemovedHomeLinks(screen)
  screen.querySelectorAll<HTMLAnchorElement>('a[href$="-12"]').forEach(a => { if (/이미지 도구/.test(a.textContent || '')) a.href = a.href.replace(/-12$/, device.value === 'mo' ? '-05' : '-10') })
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
  if (start < 0 || start < children.length - 3) return false
  const tail = children.slice(start)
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
const UIUX_TABS: Record<string, { title: string, desc: string, tabs: [string, string][] }> = {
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
    ['사용량·잔액', '<div class="service-wallet-grid"><div><span>남은 크레딧</span><strong>' + CREDIT_BALANCE_LABEL + '</strong></div><div><span>이번 달 사용</span><strong>✦ 18,240</strong></div></div><div class="service-uiux-bar"><i style="width:26%"></i></div><p class="service-uiux-note">이번 달 사용한 크레딧과 지금 남은 크레딧이에요.</p><button type="button" class="service-uiux-btn" data-uiux-pricing>요금제 보기</button>'],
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
    <h2>${spec.title}</h2><p class="service-shell-screen-desc">${spec.desc}</p>
    <div class="service-uiux-tabs" role="tablist">${spec.tabs.map(([label], i) => `<button type="button" role="tab" aria-selected="${i === tab}" class="${i === tab ? 'is-on' : ''}" data-uiux-tab="${i}">${label}</button>`).join('')}</div>
    <div class="service-uiux-body">${spec.tabs[tab][1]}</div></div>`
  const toolsHost = el.querySelector('[data-uiux-tools]')
  if (toolsHost) {
    ;[['Face Swap','face-swap'],['Expression Transformer','expression'],['ClothSwap','cloth-swap'],['Upscaler','upscale'],['CineGrade AI','cine-grade'],['Cinematic Image Blender','background-blend'],['Auto Angle Generator','auto-angle'],['SpinAngle','spin-angle'],['Arrow View','arw-view']].forEach(([label, key]) => {
      const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<strong>${label}</strong><span>이미지 도구</span>`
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
    if (t.closest('[data-uiux-pricing]')) { el.remove(); location.hash = device.value === 'mo' ? '#mo-12' : device.value === 'ta' ? '#screen-ta-20' : '#screen-20'; return }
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
    const header = screen.querySelector('.service-common-header, header')
    if (header && main.contains(header)) header.after(bar); else main.prepend(bar)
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
// 결과 다음 행동 (Cha 2026-12-17): 영상이 생성되면 결과 카드에서 바로
// 커뮤니티에 올리거나, 업스케일링하거나, 수정으로 이어지게 한다.
// 커뮤니티 공유 버튼 옆에 업스케일링·수정하기를 같은 크기로 붙인다.
function ensureResultNextActions(screen: HTMLElement) {
  const mk = (label: string, tab: number) => {
    const b = document.createElement('button')
    b.type = 'button'; b.className = 'service-result-next-btn'; b.textContent = label
    b.dataset.resultNext = label; b.dataset.bound = '1'
    // 업스케일은 다듬기 업스케일 영상 탭으로, 수정하기는 영상 생성으로 돌아간다.
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); if (tab === 1) goTo(device.value === 'mo' ? 9 : 16, null, 'upscale-video'); else goTo(device.value === 'mo' ? 6 : 13, null, 'general') })
    return b
  }

  screen.querySelectorAll<HTMLElement>('[data-result-action]').forEach((b) => {
    if (b.dataset.bound) return; b.dataset.bound = '1'
    b.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation()
      const label = b.dataset.resultAction
      if (label === '이 레퍼런스로 다음 컷') goTo(device.value === 'mo' ? 6 : 13, null, 'general')
      else if (label === '프로젝트로 보내기') openUiuxScreen(screen, 'project', 0)
      else if (label === '커뮤니티에 올리기') openUiuxScreen(screen, 'share', 0)
      else if (label === '업스케일') goTo(device.value === 'mo' ? 9 : 16, null, 'upscale-video')
      else if (label === '수정하기') goTo(device.value === 'mo' ? 6 : 13, null, 'general')
    })
  })
  screen.querySelectorAll<HTMLElement>('[data-community-upload]').forEach((b) => {
    if (b.dataset.bound) return; b.dataset.bound = '1'
    b.addEventListener('click', () => openUiuxScreen(screen, 'share', 0))
  })
  screen.querySelectorAll<HTMLElement>('[data-result-next]').forEach((b) => {
    if (b.dataset.bound) return; b.dataset.bound = '1'
    b.addEventListener('click', () => { if (b.dataset.resultNext === '수정하기') goTo(device.value === 'mo' ? 6 : 13, null, 'general'); else goTo(device.value === 'mo' ? 9 : 16, null, 'upscale-video') })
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
  if ([18, 19, 31].includes(n)) uiuxActionBar(screen, [['+ 새 프로젝트 만들기', 'project', 0], ['프로젝트 상세·예산·멤버·출력물', 'project', 0], ['공유하기', 'share', 0]], 'top')
  // 워크스페이스(45)는 화면 안 일상/관리 2묶음으로 전환 (Cha 2026-12-17), 탭 바 없음
  if ([39, 11, 8].includes(n)) uiuxActionBar(screen, [['저장 위치·공유 상태', 'result-save', 0], ['공유하기', 'share', 0]])
  if (n === 16) uiuxActionBar(screen, [['저장 위치·공유 상태', 'result-save', 0], ['공유하기', 'share', 0]])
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
      <h2>Q&A</h2>
      <p class="service-shell-screen-desc">허브(hub.xconda.ai) Q&A에서 가져온 질문이에요. 답을 못 찾으면 상담 신청으로 이어져요.</p>
      ${qa.map(([q, a]) => `<details class="service-qna-item"><summary>${q}</summary><p>${a}</p></details>`).join('')}
      <a class="service-shell-screen-cta" href="${prefix}46">상담 신청하기</a>
    </div>` : `
    <div class="service-shell-screen-inner">
      <button type="button" class="service-shell-screen-close" aria-label="닫기">✕</button>
      <h2>체험 선택</h2>
      <p class="service-shell-screen-desc">가입 없이 먼저 눌러 볼 수 있어요. 로그인해도 고른 체험이 이어져요.</p>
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
  if (![15, 20].includes(screenN.value)) return // 워크스페이스(45)는 결제 탭 안에서만 안내 (Cha 2026-12-17)
  if (screen.querySelector('.service-org-billing-notice')) return
  const mains = [...screen.querySelectorAll<HTMLElement>('main')]
  const main = mains[mains.length - 1] || screen
  const banner = document.createElement('p')
  banner.className = 'service-org-billing-notice'
  banner.textContent = '조직 결제는 준비 중이에요. 조직 소유자만 결제할 수 있고, 관리자는 결제 상태만 볼 수 있어요.'
  const hdr = screen.querySelector('header')
  if (hdr) hdr.after(banner); else main.prepend(banner)
  screen.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    const label = normalizeKey(el.textContent || '')
    if (/조직.*(결제|구독|시작하기)/.test(label)) {
      el.setAttribute('aria-disabled', 'true')
      el.classList.add('service-disabled')
      el.addEventListener('click', e => e.preventDefault())
    }
  })
}
// 생성 전 차감·저장 위치 한 줄 (결정표 6): 생성 버튼 위에 차감 대상·
// 프로젝트·예상 크레딧·저장 위치를 한 줄로 보여 준다.
function ensureDeductionLine(screen: HTMLElement) {
  if (screen.querySelector('.service-deduction-line')) return
  if ((device.value !== 'mo' && screenN.value === 22) || (device.value === 'mo' && screenN.value === 30)) return
  const btn = [...screen.querySelectorAll<HTMLElement>('a, button')]
    .find(el => !el.closest('.x-scrim') && /^(생성|영상 만들기|장면 만들기)/.test(normalizeKey(el.textContent || '')))
  if (!btn || !btn.parentElement) return
  const credit = normalizeKey(btn.textContent || '').match(/✦\s*([\d,]+)/)?.[1]
  const line = document.createElement('p')
  line.className = 'service-deduction-line'
  line.textContent = `개인 지갑에서 차감 · 개인 라이브러리 자동 저장 · 프로젝트 미연결${credit ? ` · 예상 ✦ ${credit}` : ''} · 청구는 여유 구간 포함 실제 생성 길이 기준 · 실패하면 자동 복구`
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
  const removedHref = device.value === 'mo' ? '#mo-23' : device.value === 'ta' ? '#screen-ta-03' : '#screen-03'
  const prefix = device.value === 'mo' ? '#mo-' : device.value === 'ta' ? '#screen-ta-' : '#screen-'
  screen.querySelectorAll<HTMLAnchorElement>(`a[href="${removedHref}"]`).forEach((a) => {
    const label = normalizeKey(a.textContent || '')
    const isHome = !!a.querySelector('img[alt="Xconda"]') || labelsFor('홈').includes(label)
    a.setAttribute('href', isHome ? `${prefix}01` : `${prefix}${device.value === 'mo' ? '06' : '13'}`)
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

function accountCredit() {
  const a = document.createElement('a')
  a.href = '#'
  a.className = 'service-account-credit'
  a.textContent = `${t('개인')} ${CREDIT_BALANCE_LABEL}`
  a.setAttribute('aria-label', `${t('개인')} ${CREDIT_BALANCE_LABEL} 크레딧`)
  a.addEventListener('click', (e) => {
    e.preventDefault()
    const screen = a.closest<HTMLElement>('.screen')
    if (screen) openUiuxScreen(screen, 'personal-wallet')
  })
  return a
}
function accountAvatar(prefix: string, kind: 'personal' | 'org' = 'personal') {
  const wrap = document.createElement('span')
  wrap.className = 'service-account-wrap'
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = kind === 'org' ? 'service-account-thumb service-org-thumb' : 'service-account-thumb'
  btn.textContent = kind === 'org' ? '큐' : 'J'
  btn.title = kind === 'org' ? '조직 · 큐브베리' : '개인 계정'
  btn.setAttribute('aria-label', kind === 'org' ? '조직 메뉴 열기' : '개인 계정 메뉴 열기')
  btn.setAttribute('aria-haspopup', 'true')
  btn.setAttribute('aria-expanded', 'false')
  const menu = document.createElement('nav')
  menu.className = 'service-account-menu'
  menu.setAttribute('aria-label', kind === 'org' ? '조직 메뉴' : '개인 계정 메뉴')
  menu.hidden = true
  const mo = prefix === '#mo-'
  // 개인 지갑은 워크스페이스와 상관없다 (Cha 2026-12-17): 메뉴에서도 분리해
  // 개인 지갑 전용 화면(사용량·잔액)으로 열고, Workspace는 조직 영역에 둔다.
  // 개인·조직 썸네일 분리 (Cha 2026-12-17): 개인 메뉴와 조직 메뉴를 나눈다
  const groups: [string, [string, string][]][] = kind === 'org'
    ? [
        ['조직 · 큐브베리', [['조직 지갑', `${prefix}${mo ? '13' : '45'}`], ['워크스페이스', `${prefix}${mo ? '13' : '45'}`]]],
      ]
    : [
        ['내 계정', [['프로젝트', `${prefix}${mo ? '11' : '18'}`], ['개인 지갑', '#personal-wallet'], ['인증하기', `${prefix}${mo ? '13' : '45'}`], ['요금제', `${prefix}${mo ? '12' : '20'}`]]],
        ['', [['허브', 'https://hub.xconda.ai'], ['MCP 연결 안내', `${prefix}43`], ['로그아웃', `${prefix}01`]]],
      ]
  groups.forEach(([group, items]) => {
    if (group) {
      const h = document.createElement('p')
      h.className = 'service-account-menu-group'
      h.textContent = t(group)
      menu.appendChild(h)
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
  let closeSelf = () => {}
  const setOpen = (open: boolean) => {
    if (open) closeHeaderMenus(closeSelf)
    menu.hidden = !open
    btn.setAttribute('aria-expanded', String(open))
    if (open) {
      const r = btn.getBoundingClientRect()
      menu.style.top = `${r.bottom + 8}px`
      menu.style.right = `${Math.max(8, window.innerWidth - r.right)}px`
    }
  }
  closeSelf = registerHeaderMenu(() => setOpen(false))
  btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(menu.hidden) })
  menu.addEventListener('click', () => setOpen(false))
  document.addEventListener('click', (e) => { if (!wrap.contains(e.target as Node)) setOpen(false) })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false) })
  wrap.append(btn, menu)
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
  const prefix = device.value === 'ta' ? '#screen-ta-' : '#screen-'
  const header = document.createElement('header')
  header.className = 'service-common-header service-header-nav'
  header.dataset.grouped = '1'
  const logoA = document.createElement('a')
  logoA.href = `${prefix}01`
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
  header.append(logoA, spacer, ko)
  // 로그인 상태 (Cha 2026-12-16): 랜딩(1)·로그인(2)만 비로그인, 나머지는
  // 로그인·가입 버튼 대신 크레딧과 계정 썸네일·프로필 메뉴를 보인다.
  if (screenN.value <= 2) {
    header.append(
      topnavLink(t('로그인'), `${prefix}02`, 'service-common-login'),
      topnavLink(t('가입하고 시작하기'), `${prefix}02`, 'service-common-join'),
    )
  } else {
    header.append(accountCredit(), accountAvatar(prefix), accountAvatar(prefix, 'org'))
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
    topnavLink(t('체험하기'), '#', 'service-topnav-trial'),
    topnavLink('Q&A', '#', 'service-topnav-sub service-topnav-qna'),
  )
  nav.querySelector('.service-topnav-trial')?.addEventListener('click', (e) => { e.preventDefault(); openShellScreen(screen, 'trial') })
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
  const header = screen.querySelector<HTMLElement>('header')
  if (!header) return
  header.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    const label = normalizeKey(el.textContent || '')
    if (label === '≡' || label === '☰' || el.getAttribute('aria-label') === '메뉴' || (!label && el.querySelector('svg'))) el.remove()
  })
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
  // Flex Board · Blocking Board · Turn 바로가기는 모바일 메뉴에도 두지 않는다
  // (Cha 2026-12-17). 아래 스튜디오 항목 안에서만 진입한다.
  add(t('프로젝트'), '#mo-11', 'service-mo-menu-top')
  // 스튜디오 6화면 (이미지 3 · 영상 3): 접기·개수·화살표 없이 단계 표기로 바로 표시한다.
  panel.appendChild(studioToolSearch(() => setOpen(false)))
  for (const head of ['이미지', '영상']) {
    const h = document.createElement('p')
    h.className = 'service-mo-menu-head'
    h.textContent = t(head)
    panel.appendChild(h)
    STUDIO_SCREENS.filter(def => def.head === head).forEach((def) => {
      studioMenuRows(def).forEach((row) => {
        const a = topnavLink(row.label, `#mo-${String(row.moScreen).padStart(2, '0')}`, 'service-mo-menu-tool service-studio-menu-item')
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
  add(t('라이브러리'), '#mo-11', 'service-mo-menu-top')
  add(t('커뮤니티'), '#mo-30', 'service-mo-menu-top')
  add(t('체험하기'), '#', 'service-mo-menu-top service-mo-trial')
  add('Q&A', '#', 'service-mo-menu-top service-mo-qna')
  add(t('가이드'), '#mo-20', 'service-mo-menu-top')
  add(t('허브'), 'https://hub.xconda.ai', 'service-mo-menu-top')
  add('MCP', '#mo-43', 'service-mo-menu-top')
  add(t('워크스페이스'), '#mo-13', 'service-mo-menu-top')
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

function ensureMobileAccount(screen: HTMLElement) {
  if (screenN.value <= 2) return
  const header = screen.querySelector<HTMLElement>('header')
  if (!header || header.querySelector('.service-account-thumb')) return
  header.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    const label = normalizeKey(el.textContent || '')
    if (label.startsWith('로그인') || label.startsWith('가입')) el.remove()
  })
  const avatar = accountAvatar('#mo-')
  const orgAvatar = accountAvatar('#mo-', 'org')
  const menuBtn = header.querySelector('.service-mo-menu-btn')
  if (menuBtn) menuBtn.before(avatar, orgAvatar)
  else header.append(avatar, orgAvatar)
}
// Q&A 로그인 전 공개 (Cha 2026-12-16 확정 · 허브 연동): PC·태블릿은 상단
// 네비게이션에 항상 있고, 모바일도 햄버거 안에만 두지 않고 헤더에 보이게 둔다.
function ensureMobileQnaHeader(screen: HTMLElement) {
  const header = screen.querySelector<HTMLElement>('header')
  if (!header || header.querySelector('.service-mo-qna-header')) return
  const a = document.createElement('a')
  a.href = '#'
  a.textContent = 'Q&A'
  a.className = 'service-mo-header-entry service-mo-qna-header'
  a.addEventListener('click', (e) => { e.preventDefault(); openShellScreen(screen, 'qna') })
  const menuBtn = header.querySelector('.service-mo-menu-btn')
  if (menuBtn) menuBtn.before(a)
  else header.appendChild(a)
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
      col('Hub', [['허브', 'https://hub.xconda.ai']]),
      col('회사', [['회사 소개', 'https://www.xconda.ai/']]),
      col('커뮤니티', [['커뮤니티 갤러리', device.value === 'mo' ? '#mo-30' : `${prefix}22`]]),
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

// 모바일 헤더 보장 (Cha 2026-12-16): 워크스페이스·언어 토글은 헤더에 노출하고
// 허브는 더보기 안에 접는다. 화면마다 헤더가 달라 셸이 공통으로
// 넣고, 이미 헤더에 있는 항목은 중복으로 넣지 않는다. 로고·크레딧과 겹치지
// 않게 작은 텍스트 버튼으로 두고, 제목 등 기존 요소가 줄어들게 한다.
function ensureMobileHeader(screen: HTMLElement) {
  // 헤더는 하나만 (Cha 2026-12-17): 보이는 첫 헤더를 셸 헤더로 쓰고
  // 나머지 헤더 요소는 숨긴다. 블로킹보드 도구 막대는 헤더가 아니다.
  const headers = [...screen.querySelectorAll<HTMLElement>('header, xheader')]
    .filter(el => !el.hasAttribute('data-board-toolbar'))
  let header = headers.find(el => el.getBoundingClientRect().height > 0 && getComputedStyle(el).display !== 'none') || headers[0]
  headers.forEach((el) => { if (el !== header) el.style.display = 'none' })
  if (!header) {
    // 헤더 없는 모바일 화면(예: 5 이미지 생성)에도 공통 헤더를 만든다.
    header = document.createElement('header')
    header.className = 'service-mo-common-header'
    const a = document.createElement('a')
    a.href = '#mo-01'
    a.setAttribute('aria-label', 'Xconda 홈')
    const img = document.createElement('img')
    img.src = logoUrl
    img.alt = 'Xconda'
    a.appendChild(img)
    const spacer = document.createElement('span')
    spacer.className = 'flex-1'
    header.append(a, spacer)
    screen.prepend(header)
  }
  const existing = header.querySelector('[data-service-mo-header]')
  if (existing) {
    // 헤더가 늦게 완성돼 원래 항목이 뒤늦게 나타나면 주입한 중복을 걷어낸다
    const outside = [...header.querySelectorAll<HTMLElement>('a, button')]
      .filter(el => !el.closest('[data-service-mo-header]'))
      .map(el => normalizeKey(el.textContent || ''))
    // 원래 허브가 뒤늦게 나타나면 주입한 허브를 걷어낸다
    if ([...header.querySelectorAll<HTMLElement>('a, button')].some(el => !el.closest('[data-service-mo-header]') && labelsFor('허브').includes(normalizeKey(el.textContent || '')))) {
      existing.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
        if (labelsFor('허브').includes(normalizeKey(el.textContent || ''))) el.remove()
      })
    }
    existing.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
      const label = normalizeKey(el.textContent || '')
      const dup = labelsFor('워크스페이스').includes(label) && labelsFor('워크스페이스').some(l => outside.includes(l))
        || ['KO', 'EN', 'JA', 'ZH'].includes(label) && outside.some(l => ['KO', 'EN', 'JA', 'ZH'].includes(l) || l.includes('한국어'))
      if (dup) (el.closest('.service-mo-lang-wrap') || el).remove()
    })
    return
  }
  // 로고 보장 (Cha 2026-12-16 "로고 안보여"): 모바일 하위 화면 33개는
  // 뒤로+제목만 있어 로고가 없었다. 없으면 넣고, 너비 확보를 위해
  // 화면 제목은 숨긴다(제목은 본문 h1에도 있다).
  if (!header.querySelector('img[alt="Xconda"]')) {
    const a = document.createElement('a')
    a.href = '#mo-01'
    a.className = 'contents'
    const img = document.createElement('img')
    img.src = logoUrl
    img.alt = 'Xconda'
    img.className = 'shrink-0'
    a.appendChild(img)
    const back = header.querySelector(':scope > a, :scope > button')
    if (back?.nextSibling) header.insertBefore(a, back.nextSibling)
    else header.prepend(a)
    header.querySelectorAll<HTMLElement>(':scope > strong').forEach((el) => { el.style.display = 'none' })
    header.classList.add('service-mo-logo-injected')
  }
  const labels = [...header.querySelectorAll<HTMLElement>('a, button')]
    .map(el => normalizeKey(el.textContent || ''))
  const has = (key: string) => labelsFor(key).some(l => labels.includes(l))
  // 화면 제목이 워크스페이스/허브면 링크가 그 자리를 대신한다 (중복·너비 절약)
  header.querySelectorAll<HTMLElement>(':scope > strong').forEach((el) => {
    const label = normalizeKey(el.textContent || '')
    if (labelsFor('워크스페이스').includes(label) || labelsFor('허브').includes(label)) el.style.display = 'none'
  })
  const group = document.createElement('span')
  group.dataset.serviceMoHeader = '1'
  group.className = 'service-mo-header-entries'
  // 워크스페이스·허브 등 주 메뉴는 햄버거 메뉴로 (Cha 2026-12-16)
  // 언어 토글: 현재 언어 코드 버튼 + KO/EN/JA/ZH 선택 메뉴.
  // 이미 언어 선택이 있는 헤더(블로킹보드 한국어 ⌄)에는 중복으로 넣지 않는다.
  if (labels.some(l => l.includes('한국어') || l === '언어' || ['KO', 'EN', 'JA', 'ZH'].includes(l))) {
    placeMobileHeaderGroup(header, group)
    return
  }
  const langWrap = document.createElement('span')
  langWrap.className = 'service-mo-lang-wrap'
  const langBtn = document.createElement('button')
  langBtn.type = 'button'
  langBtn.className = 'service-mo-header-entry service-mo-lang-btn'
  langBtn.textContent = lang.value.toUpperCase()
  langBtn.setAttribute('aria-label', `${lang.value.toUpperCase()} Language`)
  langBtn.setAttribute('aria-haspopup', 'menu')
  langBtn.setAttribute('aria-expanded', 'false')
  const menu = document.createElement('span')
  menu.className = 'service-mo-lang-menu'
  menu.setAttribute('role', 'menu')
  for (const l of LANGS) {
    const opt = document.createElement('button')
    opt.type = 'button'
    opt.textContent = l.toUpperCase()
    opt.className = 'service-mo-lang-opt' + (l === lang.value ? ' current' : '')
    opt.setAttribute('role', 'menuitemradio')
    opt.setAttribute('aria-checked', l === lang.value ? 'true' : 'false')
    opt.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation()
      setOpen(false)
      switchLang(l)
    })
    menu.appendChild(opt)
  }
  let closeSelf = () => {}
  const setOpen = (open: boolean) => {
    if (open) closeHeaderMenus(closeSelf)
    langWrap.classList.toggle('open', open)
    langBtn.setAttribute('aria-expanded', open ? 'true' : 'false')
  }
  closeSelf = registerHeaderMenu(() => setOpen(false))
  langBtn.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation()
    setOpen(!langWrap.classList.contains('open'))
  })
  document.addEventListener('click', (e) => {
    if (!langWrap.contains(e.target as Node)) setOpen(false)
  })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false) })
  langWrap.append(langBtn, menu)
  group.appendChild(langWrap)
  placeMobileHeaderGroup(header, group)
}

function placeMobileHeaderGroup(header: HTMLElement, group: HTMLElement) {
  const spacer = header.querySelector('.flex-1, [class*="spacer"]')
  if (spacer?.parentElement) { spacer.parentElement.insertBefore(group, spacer.nextSibling); return }
  if (spacer) { header.appendChild(group); return }
  // 블로킹보드처럼 행이 여러 개인 도구 헤더는 첫 행 오른쪽에 넣는다
  const firstRow = header.querySelector(':scope > div')
  if (firstRow) firstRow.appendChild(group)
  else header.appendChild(group)
}

// 비동기 화면은 헤더가 늦게 그려져 주입이 지워질 수 있다 — 그룹이 들어갈
// 때까지만 화면 변화를 지켜본다.
const moHeaderObserved = new WeakSet<HTMLElement>()
function watchMobileHeader(screen: HTMLElement) {
  if (screen.querySelector('[data-service-mo-header]') || moHeaderObserved.has(screen)) return
  moHeaderObserved.add(screen)
  const observer = new MutationObserver(() => {
    ensureMobileHeader(screen)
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
  const rawN = parseScreenId(id)
  if (!rawN) return // 화면 이동이 아닌 앵커는 네이티브 동작 유지
  // 모바일은 화면 번호 체계가 PC와 다르다. 공용 부품이 PC 번호(#screen-N)로 적은
  // 링크는 같은 내용의 모바일 화면으로 옮긴다 (Cha 2026-12-18 "PC 기준으로 모바일이 맞춰라").
  const parsedN = device.value === 'mo' && !id.startsWith('mo-') ? (PC_TO_MO[rawN] ?? rawN) : rawN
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
    return done(() => goTo(device.value === 'mo' ? 6 : 13))
  }
  if (labelHas(label, '영상 한 컷 만들기')) return done(() => goTo(device.value === 'mo' ? 6 : 13))
  if (labelIs(label, '오디오')) return done(() => goTo(device.value === 'mo' ? 9 : 16, null, 'lipsync'))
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
      // 그 기록에 쓴 참조 이미지도 참조 칸에 다시 채운다 (허PD 요청 2026-12-18)
      const scope = (stageRef.value?.querySelector('.screen') as HTMLElement | null) ?? null
      const filledN = scope ? fillRefSlots(scope, imagesIn(cardOf(btn))) : 0
      toast.success(t(filledN ? '프롬프트와 참조를 가져왔어요' : '프롬프트를 가져왔어요'))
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
watch(sidePanelOpen, (open) => { if (open) nextTick(() => void applyLang()) })

let stageObserver: MutationObserver | null = null
let stopRefClipboard: (() => void) | null = null
onMounted(() => {
  mounted.value = true
  stopRefClipboard = installReferenceClipboard({
    root: () => stageRef.value?.querySelector<HTMLElement>('.screen'),
    notify: (msg) => toast(t(msg)),
  })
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
})

onUnmounted(() => {
  if (canonicalizeTimer) { clearTimeout(canonicalizeTimer); canonicalizeTimer = null }
  stopLangObserver()
  stageObserver?.disconnect()
  stopRefClipboard?.()
})
</script>

<style src="~/assets/css/service-shell.css"></style>
