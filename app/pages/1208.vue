<!-- 1208_대표공지_VIVE_AI — 개발자 핸드오프: PC 40 + 태블릿 40 + 모바일 40 정적 목업 (route: /1208)
     Figma 원본 기준. API·백엔드·로직 없음. 뷰어 크롬(화면 목록·전환 바·카운터·이전/다음) 없음.
     화면별 한 줄 표기(번호 · 제목)는 플로우 순서를 보여주는 최소 단계 표시.
     레이지 렌더링: 뷰포트 근처 화면만 실제 DOM에 렌더링하고 나머지는 높이 확보 플레이스홀더로 둔다
     (폰 사파리 반복 충돌 대응 — 초기 HTML 4.46MB·요소 24,500개 → 뷰포트+버퍼만 렌더링). -->
<template>
  <div ref="handoffRef" class="handoff" @click="onHandoffClick">
    <section class="device" aria-label="PC">
      <h2 class="device-title">PC · 1440×890</h2>
      <div v-for="s in pcScreens" :key="s.n" class="screen-wrap" :data-screen-id="screenId('pc', s.n)" data-device="pc">
        <div class="screen-label-row">
          <p class="screen-label">{{ String(s.n).padStart(2, '0') }} · {{ s.title }}</p>
          <button type="button" class="zoom-btn" @click="openOverlay('pc', s.n)">크게 보기</button>
        </div>
        <component :is="s.comp" v-if="isVisible(screenId('pc', s.n))" />
        <div v-else class="screen-placeholder" :style="{ height: placeholderHeight('pc', s.n) + 'px' }" aria-hidden="true" />
      </div>
    </section>
    <section class="device" aria-label="태블릿">
      <h2 class="device-title">태블릿 · 768×1024</h2>
      <div v-for="s in taScreens" :key="s.n" class="screen-wrap" :data-screen-id="screenId('ta', s.n)" data-device="ta">
        <div class="screen-label-row">
          <p class="screen-label">{{ String(s.n).padStart(2, '0') }} · {{ s.title }}</p>
          <button type="button" class="zoom-btn" @click="openOverlay('ta', s.n)">크게 보기</button>
        </div>
        <component :is="s.comp" v-if="isVisible(screenId('ta', s.n))" />
        <div v-else class="screen-placeholder" :style="{ height: placeholderHeight('ta', s.n) + 'px' }" aria-hidden="true" />
      </div>
    </section>
    <section class="device" aria-label="모바일">
      <h2 class="device-title">모바일 · 390×844</h2>
      <div v-for="s in moScreens" :key="s.n" class="screen-wrap" :data-screen-id="screenId('mo', s.n)" data-device="mo">
        <div class="screen-label-row">
          <p class="screen-label">{{ String(s.n).padStart(2, '0') }} · {{ s.title }}</p>
          <button type="button" class="zoom-btn" @click="openOverlay('mo', s.n)">크게 보기</button>
        </div>
        <component :is="s.comp" v-if="isVisible(screenId('mo', s.n))" />
        <div v-else class="screen-placeholder" :style="{ height: placeholderHeight('mo', s.n) + 'px' }" aria-hidden="true" />
      </div>
    </section>

    <VibePanel :open="sidePanelOpen" :context="panelContext" @close="closeSidePanel" />

    <!-- Panzoom "크게 보기" 오버레이: 같은 화면 컴포넌트를 새로 렌더링한다 (기존 DOM 이동 아님).
         .screen-wrap 밖에 있어서 applyScale의 zoom이 안 걸리고, 프레임 원본 크기 그대로 Panzoom을 건다. -->
    <div v-if="overlayOpen" class="x-fade-in zoom-overlay" role="dialog" aria-modal="true" aria-label="화면 크게 보기" @click.self="closeOverlay">
      <div ref="zoomHeadRef" class="zoom-head">
        <p class="zoom-title">{{ overlayTitle }}</p>
        <p class="zoom-scale">{{ zoomPct }}%</p>
        <div class="zoom-head-btns">
          <button type="button" class="zoom-mini zoom-reset" @click="resetZoom">배율 초기화</button>
          <button type="button" class="zoom-mini zoom-close" aria-label="크게 보기 닫기" @click="closeOverlay"><X :size="16" aria-hidden="true" /></button>
        </div>
      </div>
      <div ref="zoomStageRef" class="zoom-stage" @click.self="closeOverlay">
        <div ref="zoomFrameRef" class="zoom-frame" :style="{ width: FRAME_W[overlayDevice] + 'px', height: FRAME_H[overlayDevice] + 'px' }">
          <component :is="overlayComp" v-if="overlayComp" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import Panzoom from '@panzoom/panzoom'
import { pcScreens, taScreens, moScreens, screenId, knownIds, findScreenEntry, screenTitleById } from '~/data/viewer-screens'
import type { Device } from '~/data/viewer-screens'
import VibePanel from '~/components/VibePanel.vue'
import { X } from '@lucide/vue'

/**
 * 모바일 반응형 스케일링: 각 화면 프레임을 래퍼 너비에 맞게 축소한다.
 * - zoom 사용: transform과 달리 레이아웃 자체가 축소돼서 높이 보정이 필요 없고,
 *   sticky(모달 카드) 동작도 깨지지 않는다. iOS Safari(인앱 브라우저 포함)에서도
 *   오래전부터 지원하는 속성이라 인앱 브라우저에서도 동작한다.
 * - scale = min(1, 래퍼 너비 / 프레임 원본 너비). 1920px 데스크톱에서는 전부 1.
 * - 모바일 390px 프레임은 390px 뷰포트에 딱 맞으므로 scale 1 유지
 *   (480px 이하에서는 .handoff 좌우 패딩을 0으로 줄여서 래퍼 너비 = 뷰포트 너비).
 * - 프레임 원본 너비는 첫 측정 시 data-frame-width에 저장한다
 *   (zoom 적용 후 offsetWidth는 축소된 값을 돌려주기 때문).
 * - 프리렌더된 정적 페이지라 onMounted 이후 클라이언트에서만 동작한다.
 */
const handoffRef = ref<HTMLElement | null>(null)

// ---- 레이지 렌더링 (뷰포트 근처 화면만 실제 DOM에 렌더링) ----
// 화면 파일의 루트 id: PC screen-01~40, 태블릿 screen-ta-01~40, 모바일 mo-01~40.
// 래퍼(.screen-wrap)는 항상 DOM에 있고, 안의 화면 컴포넌트만 v-if로 토글한다.
// 플레이스홀더 높이는 첫 렌더 후 측정한 래퍼 높이를 캐시해서 재사용하고,
// 측정 전에는 프레임 높이 × zoom 스케일 + 래퍼 크롬(라벨 ~31px + 패딩 56px)으로 추정한다.
const FRAME_W: Record<Device, number> = { pc: 1440, ta: 768, mo: 390 }
const FRAME_H: Record<Device, number> = { pc: 890, ta: 1024, mo: 844 }
const CHROME_PX = 87

// SSR·클라이언트 동일 초기값: PC 첫 10개 화면만 렌더링.
// 마운트 후 IntersectionObserver가 뷰포트+버퍼(위·아래 4000px) 기준으로 다시 정한다.
const visibleIds = ref(new Set<string>(Array.from({ length: 10 }, (_, i) => screenId('pc', i + 1))))
const heightCache = reactive<Record<string, number>>({})
const scaleByDevice = reactive<Record<Device, number>>({ pc: 1, ta: 1, mo: 1 })

function isVisible(id: string): boolean {
  return visibleIds.value.has(id)
}

function placeholderHeight(device: Device, n: number): number {
  const id = screenId(device, n)
  const cached = heightCache[id]
  if (cached) return cached
  return Math.round(FRAME_H[device] * (scaleByDevice[device] ?? 1)) + CHROME_PX
}

function ensureVisible(id: string) {
  if (!visibleIds.value.has(id)) visibleIds.value.add(id)
}

// 목표 화면이 아직 렌더링 안 됐으면 먼저 렌더링한 뒤 스크롤한다.
// 네이티브 앵커 점프는 렌더링 안 된 목표에는 안 통하므로 클릭을 가로챈다.
async function goToScreen(id: string) {
  ensureVisible(id)
  // 목표 화면 주변(±2)도 함께 렌더링해서 점선 자리표시자가 덜 보이게 한다.
  const m = id.match(/^(?:screen-ta-|screen-|mo-)(\d+)$/)
  if (m) {
    const n = parseInt(m[1], 10)
    const prefix = id.startsWith('screen-ta-') ? 'screen-ta-' : id.startsWith('screen-') ? 'screen-' : 'mo-'
    for (let d = -2; d <= 2; d++) {
      const nn = n + d
      if (nn >= 1 && nn <= 46) ensureVisible(prefix + String(nn).padStart(2, '0'))
    }
  }
  await nextTick()
  applyScale()
  await nextTick()
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'auto', block: 'start' })
    try { history.replaceState(null, '', '#' + id) } catch { /* ignore */ }
  } else {
    // 목표가 아직 렌더링 안 됐으면 (옵저버가 지웠거나 렌더 전) 다시 렌더링하고 재시도
    ensureVisible(id)
    setTimeout(() => {
      const el2 = document.getElementById(id)
      if (el2) {
        applyScale()
        el2.scrollIntoView({ behavior: 'auto', block: 'start' })
        try { history.replaceState(null, '', '#' + id) } catch { /* ignore */ }
      }
    }, 300)
  }
}

function onHandoffClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null
  // 화면 탭해서 크게 보기: 화면(또는 라벨 행)의 비인터랙티브 영역을 탭하면 오버레이로 연다.
  // 폰에서 화면이 작게 보여서 페이지를 확대하면 레이아웃이 잘리는데, 이게 그 대신 쓰는 길이다.
  // 오버레이·사이드패널 안의 클릭은 제외하고, 링크·버튼·입력·클릭 가능한 요소·모달 배경은 기존 동작을 유지한다.
  if (target && !target.closest?.('.zoom-overlay, .vibe-panel, .vibe-backdrop')) {
    const interactive = target.closest?.('a, button, input, select, textarea, [role="button"], [class*="cursor-pointer"], [class*="bg-black/60"]')
    if (!interactive) {
      const wrap = target.closest?.('.screen-wrap') as HTMLElement | null
      const inScreen = !!target.closest?.('.screen')
      const inLabelRow = !!target.closest?.('.screen-label-row')
      if (wrap && (inScreen || inLabelRow)) {
        const device = wrap.getAttribute('data-device') as Device | null
        const id = wrap.getAttribute('data-screen-id') || ''
        const n = Number(id.replace(/^(screen-|screen-ta-|mo-)/, ''))
        if (device && Number.isFinite(n) && n >= 1 && n <= 46) {
          void openOverlay(device, n)
          return
        }
      }
    }
  }
  const a = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
  if (!a) return
  // 오버레이 안에서 링크를 눌렀으면 오버레이를 먼저 닫고 메인 페이지에서 처리한다
  // (화면 이동·사이드패널 열기). 오버레이가 닫히면 getElementById는 메인 화면을 가리킨다.
  if (overlayOpen.value && target?.closest?.('.zoom-overlay')) closeOverlay()
  // 'AI에게 제작 맡기기' / 'AI 제작하기'는 화면 이동이 아니라 같은 AI 패널 진입점이다.
  const label = a.textContent || ''
  if (label.includes('AI에게 제작 맡기기') || label.includes('AI 제작하기') || label.includes('Vibe AI 제작하기')) {
    e.preventDefault()
    openSidePanel(a)
    return
  }
  const id = (a.getAttribute('href') || '').slice(1)
  if (!id || !knownIds.has(id)) return // 화면 이동이 아닌 앵커는 네이티브 동작 유지
  e.preventDefault()
  void goToScreen(id)
}

function onHashChange() {
  const id = (window.location.hash || '').slice(1)
  if (id && knownIds.has(id)) void goToScreen(id)
}

function refreshScales() {
  const root = handoffRef.value
  if (!root) return
  root.querySelectorAll<HTMLElement>('.screen-wrap').forEach((wrap) => {
    const device = wrap.dataset.device as Device | undefined
    if (!device) return
    const avail = wrap.clientWidth
    if (!avail) return
    scaleByDevice[device] = Math.min(1, avail / FRAME_W[device])
  })
}

function measureVisible() {
  const root = handoffRef.value
  if (!root) return
  root.querySelectorAll<HTMLElement>('.screen-wrap').forEach((wrap) => {
    const id = wrap.dataset.screenId
    if (!id || !wrap.querySelector('.screen')) return
    const h = wrap.offsetHeight
    if (h > 0) heightCache[id] = h
  })
}

// VueUse useIntersectionObserver의 타깃 목록. setupLazyObserver(onMounted에서 호출)가
// .screen-wrap 120개를 채우면 post-flush watch가 하나의 IntersectionObserver로 전부 관찰한다.
// (VueUse 15.1.0 소스 확인: targets computed가 배열 타깃을 받아 하나의 observer로 observe,
// unmount 시 tryOnScopeDispose(stop)으로 자동 disconnect — 수동 disconnect 없음.)
const wrapEls = ref<HTMLElement[]>([])

const { isSupported: ioSupported } = useIntersectionObserver(
  wrapEls,
  (entries) => {
    let changed = false
    for (const en of entries) {
      const id = (en.target as HTMLElement).dataset.screenId
      if (!id) continue
      if (en.isIntersecting) {
        if (!visibleIds.value.has(id)) { visibleIds.value.add(id); changed = true }
      } else if (visibleIds.value.has(id) && id !== (window.location.hash || '').slice(1)) {
        // 해시 목표 화면은 지우지 않는다 (첫 진입 딥링크: 옵저버 초기 콜백이
        // goToScreen보다 먼저 목표를 지워서 스크롤이 안 되던 문제 방지)
        visibleIds.value.delete(id); changed = true
      }
    }
    if (changed) {
      nextTick(() => {
        applyScale()
        measureVisible()
      })
    }
  },
  { rootMargin: '4000px 0px 4000px 0px', threshold: 0 },
)

function setupLazyObserver() {
  const root = handoffRef.value
  if (!root) return
  // 타깃 목록만 채운다 — 관찰 시작은 useIntersectionObserver의 post-flush watch가 한다.
  wrapEls.value = Array.from(root.querySelectorAll<HTMLElement>('.screen-wrap'))
  if (!ioSupported.value) {
    // IntersectionObserver 미지원(구형 브라우저): 전부 렌더링해서 기능 유지
    for (let n = 1; n <= 46; n++) {
      visibleIds.value.add(screenId('pc', n))
      visibleIds.value.add(screenId('ta', n))
      visibleIds.value.add(screenId('mo', n))
    }
    nextTick(() => applyScale())
  }
}

function applyScale() {
  const root = handoffRef.value
  if (!root) return
  const wraps = root.querySelectorAll<HTMLElement>('.screen-wrap')
  wraps.forEach((wrap) => {
    const screen = wrap.querySelector<HTMLElement>('.screen')
    if (!screen) return
    let frameWidth = Number(screen.dataset.frameWidth || 0)
    if (!frameWidth) {
      frameWidth = screen.offsetWidth
      if (!frameWidth) return
      screen.dataset.frameWidth = String(frameWidth)
    }
    const avail = wrap.clientWidth
    if (!avail) return
    const scale = Math.min(1, avail / frameWidth)
    screen.style.setProperty('zoom', scale.toFixed(4))
  })
  refreshScales()
}

// ---- Panzoom "크게 보기" 오버레이 ----
// 같은 화면 컴포넌트를 오버레이 안에 새로 렌더링한다 (기존 DOM 이동 아님 —
// 노드를 옮기면 Vue가 추적 못 해서 깨진다). 오버레이는 .screen-wrap 밖에
// 있어서 applyScale의 zoom이 안 걸리고, 프레임(div)은 원본 크기 그대로 둔다.
// 시작 스케일 = 스테이지 너비 / 프레임 너비 (데스크톱에서는 최대 1),
// minScale = 시작 스케일, maxScale = 1 (원본 크기까지만 확대).
// contain은 안 쓴다: contain:'outside'는 세로 비율 때문에 시작 스케일을
// 끌어올리고(부모 높이/프레임 높이), contain:'inside'는 maxScale을 시작
// 스케일로 묶어서 확대가 안 된다. 대신 배율 초기화 버튼으로 복귀한다.
// Panzoom 기본 handleStartEvent는 pointerdown에 preventDefault를 걸어서
// 프레임 안 링크 클릭이 안 되므로, a/button/input 등 인터랙티브 요소
// 위에서는 건드리지 않는 커스텀 핸들러를 쓴다.
const overlayOpen = ref(false)
const overlayComp = ref<Component | null>(null)
const overlayTitle = ref('')
const overlayDevice = ref<Device>('pc')
const overlayScale = ref(1)
const zoomStageRef = ref<HTMLElement | null>(null)
const zoomFrameRef = ref<HTMLElement | null>(null)
const zoomHeadRef = ref<HTMLElement | null>(null)
let panzoom: ReturnType<typeof Panzoom> | null = null
// Panzoom translate y에 현재 적용된 중앙 정렬 이동량 (getPan() 단위).
// 프레임은 flex로 스테이지 중앙에 오는데, 스테이지는 헤더 아래라 뷰포트 중앙보다
// 헤더 높이/2만큼 아래다. 그 차이만큼 위로 올려야 뷰포트 중앙에 맞는다.
let overlayShiftY = 0
// openOverlay 때 startY로 넘긴 초기 이동량. reset()은 여기로 되돌린다.
let overlayStartY = 0
let savedBodyOverflow = ''
let panzoomChangeHandler: ((e: Event) => void) | null = null

const zoomPct = computed(() => Math.round(overlayScale.value * 100))

async function openOverlay(device: Device, n: number) {
  const entry = findScreenEntry(device, n)
  if (!entry) return
  if (overlayOpen.value) {
    closeOverlay()
    await nextTick()
  }
  overlayDevice.value = device
  overlayTitle.value = `${String(n).padStart(2, '0')} · ${entry.title}`
  overlayComp.value = entry.comp as Component
  overlayOpen.value = true
  savedBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  await nextTick()
  const stage = zoomStageRef.value
  const frame = zoomFrameRef.value
  const head = zoomHeadRef.value
  if (!stage || !frame || !head) {
    closeOverlay()
    return
  }
  // 시작 배율: 너비·높이 둘 다 스테이지 안에 들어가게 (모바일 390×844 화면은
  // 너비만 맞추면 높이가 헤더 아래로 잘린다 — 높이까지 맞춰야 전체가 보인다).
  const startScale = Math.min(1, stage.clientWidth / FRAME_W[device], stage.clientHeight / FRAME_H[device])
  overlayScale.value = startScale
  // 뷰포트 중앙 정렬: flex는 스테이지(헤더 아래) 중앙에 두는데, 뷰포트 중앙은
  // 헤더 높이/2만큼 위다. Panzoom translate는 scale이 적용된 단위라
  // 이동량 = -헤더높이/2/scale. 프레임이 스테이지에 딱 맞는 경우(모바일 화면)는
  // 위로 올리면 잘리니 스테이지 중앙에 둔다.
  overlayShiftY = overlayCenterShift(stage, head, FRAME_H[device], startScale)
  overlayStartY = overlayShiftY
  panzoom = Panzoom(frame, {
    startScale,
    startX: 0,
    startY: overlayShiftY,
    minScale: startScale,
    maxScale: 1,
    handleStartEvent: (e: PointerEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest?.('a, button, input, select, textarea, [role="button"]')) return
      e.preventDefault()
      e.stopPropagation()
    },
  })
  panzoomChangeHandler = (e: Event) => {
    const d = (e as CustomEvent).detail as { scale?: number } | undefined
    if (d && typeof d.scale === 'number') overlayScale.value = d.scale
  }
  frame.addEventListener('panzoomchange', panzoomChangeHandler)
}

// 뷰포트 중앙에 맞추기 위한 Panzoom translate y (getPan() 단위).
// Panzoom transform은 scale(s) translate(x,y)이고 origin이 요소 중앙이라,
// 시각 중심 = flex 중앙 + (x,y)·s. 스테이지 중앙은 뷰포트 중앙보다 헤더/2 아래라
// y = -헤더/2/s 만큼 올려야 한다. 프레임이 스테이지에 들어갈 때만 적용하고,
// 프레임이 스테이지보다 크면(확대 중) 스테이지 위로 나가지 않게 0에 가깝게 둔다.
function overlayCenterShift(stage: HTMLElement, head: HTMLElement, frameH: number, scale: number) {
  const headH = head.offsetHeight
  const fitY = frameH * scale <= stage.clientHeight
    ? -(stage.clientHeight - frameH * scale) / (2 * scale)
    : -Infinity
  return Math.max(-headH / (2 * scale), fitY)
}

// 리사이즈(회전 등)로 스테이지·헤더 크기가 바뀌면 중앙 정렬을 다시 맞춘다.
// 사용자의 pan 위치는 유지하고 정렬 기준 이동분만큼만 옮긴다.
function centerOverlayPan() {
  if (!panzoom || !overlayOpen.value || !zoomStageRef.value || !zoomHeadRef.value) return
  const targetY = overlayCenterShift(zoomStageRef.value, zoomHeadRef.value, FRAME_H[overlayDevice.value], panzoom.getScale())
  const { x, y } = panzoom.getPan()
  const delta = targetY - overlayShiftY
  if (Math.abs(delta) > 0.01) panzoom.pan(x, y + delta, { animate: false, force: true })
  overlayShiftY = targetY
}

function closeOverlay() {
  if (panzoom) {
    try { panzoom.destroy() } catch { /* ignore */ }
    try { panzoom.resetStyle() } catch { /* ignore */ }
    panzoom = null
  }
  if (zoomFrameRef.value && panzoomChangeHandler) {
    zoomFrameRef.value.removeEventListener('panzoomchange', panzoomChangeHandler)
    panzoomChangeHandler = null
  }
  if (overlayOpen.value) {
    overlayOpen.value = false
    overlayComp.value = null
    document.body.style.overflow = savedBodyOverflow
  }
}

function resetZoom() {
  // 시작 스케일 + 중앙 정렬 위치(startX/startY)로 복귀. animate:false로 즉시 적용.
  if (!panzoom) return
  panzoom.reset({ animate: false })
  overlayScale.value = panzoom.getScale()
  // reset()은 pan을 startX/startY(열 때의 이동량)로 되돌리므로, 그 값을 기준으로
  // 열린 뒤 리사이즈된 만큼만 다시 맞춘다.
  overlayShiftY = overlayStartY
  centerOverlayPan()
}

// ---- VueUse: ResizeObserver + window 리스너 (수동 등록/해제 대신, unmount 시 자동 정리) ----
// useResizeObserver는 handoffRef가 마운트되면 관찰 시작, unmount 시 자동 disconnect.
// useEventListener('resize' | 'hashchange' | 'keydown', ...)는 문자열 오버로드로 window가
// 타깃이다 (SSR에서는 defaultWindow가 없어 등록 안 됨). setup 스코프의 watch라
// unmount 시 자동 해제된다 — onUnmounted의 수동 removeEventListener는 제거함.
useResizeObserver(handoffRef, () => applyScale())
useEventListener('resize', applyScale)
useEventListener('resize', centerOverlayPan)
useEventListener('hashchange', onHashChange)
useEventListener('keydown', onPanelKey)

onMounted(() => {
  applyScale()
  // 초기 해시(#screen-XX로 직접 연 경우): 목표 화면을 렌더링한 뒤 이동
  const initialHash = (window.location.hash || '').slice(1)
  if (initialHash && knownIds.has(initialHash)) {
    void goToScreen(initialHash)
  }
  setupLazyObserver()
})

onUnmounted(() => {
  if (overlayOpen.value) closeOverlay()
})


// ---- Vibe AI 사이드패널 ('AI에게 제작 맡기기' 진입점이 여는 실행 패널) ----
// 크롬 사이드패널 시안(vibe-ai-saideupaeneol-sian)과 동일 구조·문구. 실제 MCP 연동이
// 아니라 목업 흐름이다: 도구명은 예시, 진행률은 시뮬레이션.
const sidePanelOpen = ref(false)
const panelContext = ref('프로젝트 홈')
function openSidePanel(anchor: HTMLElement | null) {
  const wrap = anchor?.closest?.('.screen-wrap') as HTMLElement | null
  panelContext.value = screenTitleById(wrap?.dataset.screenId || '')
  // 패널 내부 상태 초기화는 VibePanel이 open 전이(false→true) 때 한다.
  // 이미 열려 있으면 맥락만 바꾸고 진행 상태는 유지한다 (기존 동작과 동일).
  sidePanelOpen.value = true
}

function closeSidePanel() {
  sidePanelOpen.value = false
}

function onPanelKey(e: KeyboardEvent) {
  if (e.defaultPrevented) return
  // Tab: 포커스가 다이얼로그 안에 있을 때만 안에서 순환 (service.vue와 같은 규칙).
  if (e.key === 'Tab') {
    const active = document.activeElement as HTMLElement | null
    const dialog = active?.closest?.('[aria-modal="true"]') as HTMLElement | null
    if (!dialog || dialog.closest('.vibe-panel')) return
    const items = [...dialog.querySelectorAll<HTMLElement>(
      'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])',
    )].filter((el) => el.checkVisibility?.() ?? true)
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && active === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus() }
    return
  }
  if (e.key !== 'Escape') return
  // 오버레이가 열려 있으면 사이드패널보다 오버레이를 먼저 닫는다.
  if (overlayOpen.value) { closeOverlay(); return }
  if (sidePanelOpen.value) { closeSidePanel(); return }
  // 그다음은 가장 위 모달/시트 스크림을 눌러 닫는다 (@click.self 닫기와 같은 경로).
  const scrims = [...document.querySelectorAll<HTMLElement>('.x-scrim')]
    .filter((el) => el.checkVisibility?.() ?? el.offsetParent !== null)
  scrims[scrims.length - 1]?.click()
}
</script>

<style>
/* main.css의 .screen{display:none}은 구 뷰어(한 번에 한 화면)용이라 핸드오프 페이지에서는 전 화면 표시로 덮어쓴다. */
.handoff { background: var(--x-bg); color: var(--x-text); padding: 40px 24px 80px; }
.handoff .device { margin-bottom: 72px; }
.handoff .device-title { font-size: 20px; font-weight: 700; margin: 0 0 8px; }
.handoff .screen-wrap { width: 100%; overflow-x: auto; padding: 24px 0 32px; border-top: 1px solid var(--x-border); }
.handoff .screen-label-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 0 12px; cursor: pointer; }
.handoff .screen-label { font-size: 13px; color: var(--x-text-3); margin: 0; flex: 1; min-width: 0; }
.handoff .zoom-btn { flex-shrink: 0; background: var(--x-elevated); color: var(--x-text); border: 1px solid var(--x-border); border-radius: var(--x-radius-sm); padding: 4px 10px; font-size: 12px; cursor: pointer; }
.handoff .zoom-btn:hover { border-color: var(--x-brand); color: var(--x-brand); }
/* Panzoom "크게 보기" 오버레이 */
.zoom-overlay { position: fixed; inset: 0; background: var(--x-black); z-index: 120; display: flex; flex-direction: column; cursor: pointer; }
.zoom-head { display: flex; align-items: center; gap: 16px; padding: 12px 16px; border-bottom: 1px solid var(--x-border); flex-shrink: 0; }
.zoom-title { font-size: 14px; font-weight: 600; color: var(--x-text); margin: 0; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.zoom-scale { font-size: 13px; color: var(--x-brand); margin: 0; flex-shrink: 0; font-variant-numeric: tabular-nums; }
.zoom-head-btns { display: flex; gap: 6px; flex-shrink: 0; }
.zoom-mini { background: var(--x-elevated); color: var(--x-text); border: 1px solid var(--x-border); border-radius: var(--x-radius-sm); padding: 5px 9px; font-size: 12px; cursor: pointer; }
.zoom-mini:hover { border-color: var(--x-brand); color: var(--x-brand); }
.zoom-stage { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; overflow: hidden; cursor: pointer; }
.zoom-frame { flex-shrink: 0; background: var(--x-panel); }
.zoom-frame .screen { margin-left: 0; margin-right: 0; }
.handoff .screen { display: block; margin-left: auto; margin-right: auto; }
/* 화면 탭해서 크게 보기: 아이폰 사파리는 클릭 리스너만 있는 일반 div의 탭을 클릭으로 안 바꿔서,
   cursor:pointer을 줘야 탭이 클릭 이벤트로 들어온다. 오버레이 안(.zoom-frame) 화면에는 적용 안 함. */
.handoff .screen-wrap .screen { cursor: pointer; }
/* 레이지 렌더링 플레이스홀더: 뷰포트 밖 화면은 높이를 확보한 빈 박스로만 둔다.
   높이는 첫 렌더 후 측정한 래퍼 높이를 캐시해서 재사용하고, 측정 전에는
   프레임 높이 × zoom 스케일 + 래퍼 크롬으로 추정한다 (JS placeholderHeight). */
.handoff .screen-placeholder { background: var(--x-card-muted); border: 1px dashed var(--x-border); border-radius: var(--x-radius-md); }
/* 480px 이하(폰): .handoff 좌우 패딩을 0으로 줄여서 390px 모바일 프레임이
   뷰포트에 딱 맞게 scale 1로 들어가게 한다. 제목·라벨만 좌우 여백을 둔다. */
@media (max-width: 480px) {
  .handoff { padding: 24px 0 48px; }
  .handoff .device-title, .handoff .screen-label-row { padding-left: 12px; padding-right: 12px; }
}
/* mo-05의 absolute 라디오 input이 main.css의 .screen input{width:100%} 때문에
   containing block(뷰포트) 너비로 커져서 문서 가로 스크롤(519px)을 만든다.
   화면 파일·main.css는 건드리지 않고 이 페이지에서만 덮어쓴다.
   absolute input은 mo-05의 라디오 9개가 전부다. */
.handoff .screen input.absolute { width: auto; }
</style>
