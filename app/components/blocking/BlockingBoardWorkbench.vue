<!-- Blocking Board 워크벤치 — 블로킹보드 레포(hanahchafilmaker/xconda-board) UI 그대로 (apbar·파일 메뉴·워크플로 탭·무대 PLAN+3D·
     인스펙터·컷 연동 스트립·타임라인 도크·상태바). 정적 목업, 계산 로직 없음.
     프로토타입 토큰(var(--x-panel)·var(--x-brand)·Lucide)과 운영 bb-ui 토큰(컨트롤 28px·라운드 6·켜짐=노란 테두리)을 통일. -->
<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { Camera, Check, Globe, Clapperboard, Copy, Expand, Hand, House, Keyboard, Layers, Link2, Lock, Maximize, Menu, MousePointer2, Move, PanelLeft, PanelRight, Pause, Play, Plus, RotateCw, Scaling, ShieldCheck, MoveVertical, Square, Circle, Paintbrush, Ruler, Eraser, Undo2, Redo2, WandSparkles, SkipBack, SkipForward, SlidersHorizontal, StepBack, StepForward, Tag, Timer, Trash2, GraduationCap } from '@lucide/vue'
import BbSidePanel from './BbSidePanel.vue'
import BbInspector from './BbInspector.vue'
import BbExportPanel from './BbExportPanel.vue'
import { toast } from 'vue-sonner'
import { useFlexBlockingLink } from '~/composables/useFlexBlockingLink'
import { buildPrototypeScene, validateBridgeScene } from '~/data/blender-bridge'

const props = defineProps({ device: { type: String, default: 'pc' } })
const link = useFlexBlockingLink()
const isMo = computed(() => props.device === 'mo')
const isTa = computed(() => props.device === 'ta')
const ctlH = computed(() => isMo.value ? 'h-11' : 'h-7') // 운영 28px / 모바일 터치 44px
const href = (n) => props.device === 'ta' ? `#screen-ta-${n}` : props.device === 'mo' ? `#mo-${n}` : `#screen-${n}`

// ---- 상단바 메뉴 ----
const openMenu = ref(null)
const boardMode = ref('stage') // stage(3D 무대) | cut(CUT 감상) — 레포 워크플로 탭
const promptOpen = ref(false)
const exportOpen = ref(false) // 레포 내보내기 화면 (영문 프롬프트·MP4·ZIP)
const promptStep = ref(1) // stepNav: 1 공간 준비 → 2 장면 프롬프트
const roomName = ref('사무실')
const roomW = ref(8)
const roomD = ref(6)
const roomH = ref(2.7)
const spaceJson = ref('') // ← 프롬프트: 공간 준비·장면 프롬프트 패널
const spaceChoice = ref('그려서 만들기')
const spaceChoices = [
  { title: '그려서 만들기', desc: '그림판처럼 판을 잡고 문·벽·가구·도형을 콕콕 찍어요' },
  { title: '도면 이미지 넣기', desc: '도면 사진을 밑그림으로 깔고 따라 그려요' },
  { title: 'JSON 코드로 넣기', desc: '공간 JSON을 붙여넣거나 파일로 불러와요' },
  { title: '건너뛰기', desc: '공간 없이 바로 장면 프롬프트로' },
]
const scenePrompt = ref('')
const view = ref('split') // 2d | 3d | split (기존 3D 무대/CUT 세그먼트 통합)
const toggles = ref({ grid: true, labels: true, path: true, axis: true, problems: true, snap: true, side: true, inspector: props.device !== 'ta', timeline: true })
const toggle = (k) => { toggles.value[k] = !toggles.value[k] }

const menus = computed(() => ({
  file: {
    label: '파일',
    items: [
      { label: '🧩 새 씬 · 프롬프트', run: () => { promptOpen.value = true } },
      { label: '🏠 공간 JSON 불러오기' },
      { label: '📂 보드 / Blender JSON 불러오기', run: () => bridgeFileInput.value?.click() },
      { label: '✦ XCONDA 씬' },
      { label: '💾 저장' },
      { label: '🧊 Blender JSON 내보내기', run: exportBlender },
      { label: '🏠 씬 공간으로 저장' },
      { label: '📤 내보내기 화면', run: () => { exportOpen.value = true } },
      { label: '🐞 오류 보고 복사' },
      { label: '📜 오픈소스 고지' },
      { label: 'Blender 애드온 다운로드 (.zip)', run: downloadAddon },
      { label: '목록으로', href: href('18') },
    ],
  },
  edit: {
    label: '편집',
    items: [
      { label: '되돌리기' }, { label: '다시 하기' }, { label: '되돌리기 기록' },
      { label: '복제' }, { label: '삭제' }, { label: '공간 설정' }, { label: '이미지 동선…' },
    ],
  },
  view: {
    label: '보기',
    items: [
      { label: '2D', check: view.value === '2d', run: () => { view.value = '2d' } },
      { label: '3D', check: view.value === '3d', run: () => { view.value = '3d' } },
      { label: '분할', check: view.value === 'split', run: () => { view.value = 'split' } },
      { label: '격자', check: toggles.value.grid, run: () => toggle('grid') },
      { label: '이름표', check: toggles.value.labels, run: () => toggle('labels') },
      { label: '동선', check: toggles.value.path, run: () => toggle('path') },
      { label: '180° 축선', check: toggles.value.axis, run: () => toggle('axis') },
      { label: '문제 표시', check: toggles.value.problems, run: () => toggle('problems') },
      { label: '스냅', check: toggles.value.snap, run: () => toggle('snap') },
      { label: '시야 전부', check: true },
      { label: '시야 선택' },
      { label: '지금 컷' },
      { label: '시야 없음' },
      { label: '사이드 패널', check: toggles.value.side, run: () => toggle('side') },
      { label: '속성 패널', check: toggles.value.inspector, run: () => toggle('inspector') },
      { label: '타임라인', check: toggles.value.timeline, run: () => toggle('timeline') },
      { label: '단축키 안내' },
    ],
  },
  add: {
    label: '추가',
    items: ['장소', '소품', '사람', '동물', '크리처', '벽', '문', '창', '카메라'].map((label) => ({ label })),
  },
  more: {
    label: '더보기 메뉴',
    items: [
      { label: '도움말' }, { label: '단축키 안내' }, { label: '언어' },
      { label: 'Flex Board로 돌아가기', href: href('41') },
      { label: '목록으로', href: href('18') },
    ],
  },
}))

function onMenuKeydown(e) {
  const items = [...e.currentTarget.querySelectorAll('[role="menuitem"]:not([disabled])')]
  const idx = items.indexOf(document.activeElement)
  if (e.key === 'Escape') { openMenu.value = null; return }
  const dir = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
  if (!dir || !items.length) return
  e.preventDefault()
  items[(idx + dir + items.length) % items.length]?.focus()
}
function pickItem(item) {
  if (item.disabled) return
  if (item.run) item.run()
  else toast(`'${item.label}' — 목업 화면이라 실제 동작은 하지 않아요`)
  openMenu.value = null
}

// ---- 무대 ----
const camera = ref(1)
const selected = ref('카메라 1')
const planTool = ref('기본')
const planTools = [
  { label: '기본', icon: MousePointer2 },
  { label: '탐색', icon: Hand },
  { label: '태그', icon: Tag },
]
const fitTool = ref('전체')
const transform = ref('이동')
const transforms = [
  { label: '이동', icon: Move },
  { label: '회전', icon: RotateCw },
  { label: '크기', icon: Scaling },
  { label: '밀당', icon: MoveVertical },
]
// 레포 stage-tools 기타 도구 (사각형·원·페인트·줄자·지우개)
const extraTool = ref('')
const extraTools = [
  { label: '사각형', icon: Square }, { label: '원', icon: Circle },
  { label: '페인트', icon: Paintbrush }, { label: '줄자', icon: Ruler }, { label: '지우개', icon: Eraser },
]
const railTool = ref('선택 도구')
const railTools = [
  { label: '선택 도구', icon: MousePointer2 }, { label: '탐색 도구', icon: Hand },
  { label: '태그 도구', icon: Tag }, { label: '전체 보기', icon: Maximize }, { label: '레이어', icon: Layers },
]
const fps = ref('24')
const moveCurve = ref('등속')
const viewOptions = [
  { value: '2d', label: '2D' },
  { value: '3d', label: '3D' },
  { value: 'split', label: '분할' },
]

// 라이트박스: 도면/무대 SVG를 직렬화해 크게 연다 (기존 동작 보존)
const boardLightboxIndex = ref(null)
const boardItems = ref([
  { label: '도면 — 위에서 내려다보기', kind: '도면', meta: '동선' },
  { label: '무대 (3D)', kind: '3D 무대', meta: '렌즈 — 카메라가 보는 화면' },
])
function openBoardLightbox(e, index) {
  try {
    const svg = e.currentTarget.closest('figure')?.querySelector('svg')
    if (svg) {
      const clone = svg.cloneNode(true)
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
      clone.setAttribute('width', '1200')
      clone.setAttribute('height', '780')
      clone.removeAttribute('class')
      boardItems.value[index] = {
        ...boardItems.value[index],
        src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone)),
      }
    }
  } catch { /* 플레이스홀더로 연다 */ }
  boardLightboxIndex.value = index
}

// ---- 타임라인 도크 ----
// 컷 폭(%)이 곧 시간 비율 — 전체 30초(마스터 라벨), 컷 6개.
const dockTab = ref('cuts')
const playing = ref(false)
const playhead = ref(35) // 0~100 (%)
const TOTAL_SEC = 30
const timelineCuts = ref([
  { n: 1, w: 14 }, { n: 2, w: 16 }, { n: 3, w: 20 },
  { n: 4, w: 14 }, { n: 5, w: 14 }, { n: 6, w: 22 },
])
const cutStarts = computed(() => timelineCuts.value.reduce((acc, c, i) => [...acc, (acc.at(-1) ?? 0) + (i ? timelineCuts.value[i - 1].w : 0)], []))
function renumberCuts() {
  const total = timelineCuts.value.reduce((a, c) => a + c.w, 0) || 1
  timelineCuts.value.forEach((c, i) => { c.n = i + 1; c.w = Math.round((c.w / total) * 1000) / 10 })
}
function addCut(copy = false) {
  const idx = Math.max(0, timelineCuts.value.findIndex(c => c.n === selectedCut.value))
  const src = timelineCuts.value[idx]
  timelineCuts.value.splice(idx + 1, 0, { n: 0, w: copy && src ? src.w : 14 })
  renumberCuts()
  selectedCut.value = idx + 2
  toast.success(copy ? `CUT ${idx + 1}을 복사했어요` : '새 컷을 추가했어요')
}
function deleteCut() {
  if (timelineCuts.value.length <= 1) { toast.info('컷이 하나뿐이라 삭제할 수 없어요'); return }
  const idx = Math.max(0, timelineCuts.value.findIndex(c => c.n === selectedCut.value))
  timelineCuts.value.splice(idx, 1)
  renumberCuts()
  selectedCut.value = Math.min(idx + 1, timelineCuts.value.length)
  toast.success('선택한 컷을 삭제했어요')
}
const selectedCut = ref(link.value.cutNumber)
const playSec = computed(() => (playhead.value / 100) * TOTAL_SEC)
const fmtSec = (s) => `0:${String(Math.floor(s)).padStart(2, '0')}`
function syncCutFromPlayhead() {
  let n = timelineCuts.value.at(-1).n
  for (let i = 0; i < timelineCuts.value.length; i++) {
    if (playhead.value < cutStarts.value[i] + timelineCuts.value[i].w) { n = timelineCuts.value[i].n; break }
  }
  selectedCut.value = n
}
function seekPlayhead(pct) {
  playhead.value = Math.min(100, Math.max(0, pct))
  syncCutFromPlayhead()
}
function pickCut(cut) {
  selectedCut.value = cut.n
  playhead.value = cutStarts.value[cut.n - 1]
}
let rafId = null
let lastTs = null
function stopRaf() { if (rafId) cancelAnimationFrame(rafId); rafId = null; lastTs = null }
function tick(ts) {
  if (!playing.value) return
  if (lastTs != null) {
    const next = playhead.value + ((ts - lastTs) / 1000 / TOTAL_SEC) * 100
    if (next >= 100) { seekPlayhead(100); playing.value = false; stopRaf(); return }
    seekPlayhead(next)
  }
  lastTs = ts
  rafId = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) { playing.value = false; stopRaf(); return }
  if (playhead.value >= 100) seekPlayhead(0) // 끝에서 재생 = 처음부터
  playing.value = true
  lastTs = null
  rafId = requestAnimationFrame(tick)
}
onUnmounted(stopRaf)

// ---- Blender 연동 (xconda-blocking-bridge v1) ----
const bridgeScene = ref(buildPrototypeScene())
const bridgeDialog = ref(false)
const bridgeFileInput = ref(null)
const bridgeStatus = ref('Blender 연동 준비됨')
const bridgeErrors = ref([])
const bridgeSummary = computed(() => {
  const s = bridgeScene.value
  return `컷 ${s.cuts.length} · 카메라 ${s.cameras.length} · 오브젝트 ${s.objects.length}`
})
function downloadAddon() {
  const a = document.createElement('a')
  a.href = '/downloads/blocking-blender-addon.zip'
  a.download = 'blocking-blender-addon.zip'
  document.body.appendChild(a)
  a.click()
  a.remove()
}
function exportBlender() {
  const scene = { ...bridgeScene.value, exportedAt: new Date().toISOString(), source: 'xconda-blocking-board' }
  const blob = new Blob([JSON.stringify(scene, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'xconda-blocking-scene.blender.json'
  a.click()
  URL.revokeObjectURL(url)
  bridgeErrors.value = []
  bridgeStatus.value = 'Blender로 내보냈어요'
}
async function importBlender(e) {
  const file = e.target.files?.[0]
  e.target.value = ''
  if (!file) return
  let parsed
  try { parsed = JSON.parse(await file.text()) } catch { parsed = null }
  const result = validateBridgeScene(parsed)
  if (!result.ok) {
    bridgeErrors.value = result.errors
    bridgeStatus.value = 'Blender 가져오기 실패'
    bridgeDialog.value = true
    return
  }
  bridgeScene.value = result.scene
  bridgeErrors.value = []
  bridgeStatus.value = 'Blender에서 가져왔어요'
  const firstCut = result.scene.cuts[0]
  if (firstCut) {
    selectedCut.value = firstCut.number
    const camIdx = result.scene.cameras.findIndex((c) => c.id === firstCut.cameraId)
    if (camIdx >= 0) { camera.value = camIdx + 1; selected.value = result.scene.cameras[camIdx].name }
  }
  bridgeDialog.value = true
}

function onPromptAction(e) {
  const a = e.target.closest('[data-pact]')?.dataset.pact
  if (!a) return
  if (a === 'step1') promptStep.value = 1
  else if (a === 'step2') promptStep.value = 2
  else if (a === 'close') promptOpen.value = false
  else if (a === 'make') { promptOpen.value = false; boardMode.value = 'stage'; toast.success('장면을 만들었어요') }
  else if (a === 'example3') scenePrompt.value = '카페 / 민수, 지현, 사장님이 있다 / 0~3초: 민수가 일어난다 / 3~6초: 지현이 문 쪽을 본다 / 카메라 1대: 정면에서 촬영'
  else if (a === 'json-example') spaceJson.value = '{"room": {"w": 8, "d": 6, "h": 2.7}}'
  else if (a === 'draw') spaceChoice.value = '그려서 만들기'
  else if (a.startsWith('room:')) { roomName.value = a.slice(5); toast.success(`${a.slice(5)} 예시로 채웠어요`) }
  else if (a.startsWith('toast:')) toast(a.slice(6))
  else if (a.startsWith('ok:')) toast.success(a.slice(3))
  else if (a === 'export') exportOpen.value = true
  else if (a === 'play') togglePlay()
  else if (a === 'stop') playing.value = false
}
// ---- 모바일 바텀시트 ----
const sheet = ref(null) // shoot | add | check | inspector
const sheetTabs = [
  { value: 'shoot', label: '촬영', icon: Camera },
  { value: 'add', label: '추가', icon: Plus },
  { value: 'check', label: '검사', icon: ShieldCheck },
  { value: 'inspector', label: '인스펙터', icon: SlidersHorizontal },
]
</script>

<template>
  <div class="relative flex min-h-0 flex-1 flex-col bg-(--x-panel) text-(--x-text)" @keydown.escape="openMenu = null; sheet = null">
    <!-- ===== apbar (블로킹보드 레포 상단바 그대로) ===== -->
    <div class="relative z-30 shrink-0 border-b border-(--x-border) bg-(--x-panel)">
      <div class="flex items-center gap-3 px-3.5" :class="isMo ? 'h-12 gap-1.5 px-2.5' : 'h-[50px]'">
        <a :href="href('03')" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" width="113" height="24" class="h-6 w-[113px] shrink-0 object-cover" :class="isMo ? 'h-4 w-[76px]' : ''"></a>
        <span v-if="!isMo" class="max-w-[150px] shrink-0 truncate whitespace-nowrap text-[13px] text-(--x-text-3)">엑스콘다 블로킹 보드</span>
        <nav v-if="!isMo" class="flex shrink-0 items-center gap-1" aria-label="파일 메뉴" @click="onPromptAction">
          <div class="relative">
            <button type="button" class="flex h-9 items-center gap-1.5 rounded-lg border border-(--x-border) bg-white/[0.035] px-3 text-[12px] text-(--x-text) hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-haspopup="menu" :aria-expanded="openMenu === 'file'" title="불러오기 · 저장 · 내보내기를 한 메뉴에 모았습니다" @click="openMenu = openMenu === 'file' ? null : 'file'"><span>📂 파일</span><span class="text-[12px] text-(--x-text-3)">▼</span></button>
            <div v-if="openMenu === 'file'" role="menu" aria-label="파일" class="x-popover absolute left-0 top-full z-40 mt-1 max-h-[70vh] w-[280px] overflow-y-auto overflow-x-hidden rounded-(--x-radius-md) border border-(--x-border) bg-(--x-elevated) p-1 shadow-[0_12px_40px_rgba(0,0,0,0.55)]" @keydown="onMenuKeydown">
              <template v-for="item in menus.file.items" :key="item.label">
                <a v-if="item.href" :href="item.href" role="menuitem" class="flex h-[38px] w-full items-center gap-2 whitespace-nowrap break-keep rounded-md px-2 text-left text-[13px] text-(--x-text) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:bg-(--x-hover)">{{ item.label }}</a>
                <button v-else type="button" role="menuitem" class="flex h-[38px] w-full items-center gap-2 whitespace-nowrap break-keep rounded-md px-2 text-left text-[13px] text-(--x-text) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:bg-(--x-hover)" @click="pickItem(item)">{{ item.label }}</button>
              </template>
            </div>
          </div>
          <button type="button" class="ml-1.5 flex h-9 items-center rounded-lg border border-(--x-border) bg-white/[0.035] px-3 text-[12px] text-(--x-text) hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" title="장면 만들기 — 대본·글콘티를 붙여넣는 첫 화면으로 돌아갑니다" aria-label="프롬프트로 돌아가기" @click="promptOpen = true">← 프롬프트</button>
          <span class="mx-1 h-5 w-px shrink-0 bg-(--x-border)" aria-hidden="true" />
          <button type="button" class="flex h-9 items-center rounded-lg px-3 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="boardMode === 'stage' ? 'bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)'" :aria-pressed="boardMode === 'stage'" title="배우 동선·대사·카메라 커버리지를 한 무대에서 편집합니다" @click="boardMode = 'stage'">🎭 3D 무대</button>
          <button type="button" class="flex h-9 items-center rounded-lg px-3 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="boardMode === 'cut' ? 'bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)'" :aria-pressed="boardMode === 'cut'" title="편집 컷만 남긴 감상 화면 — 카메라 시야콘·기즈모·조작 패널이 숨습니다" @click="boardMode = 'cut'">🎬 CUT</button>
          <span class="mx-1 h-5 w-px shrink-0 bg-(--x-border)" aria-hidden="true" />
          <button type="button" class="flex h-9 items-center rounded-lg px-3 text-[12px] text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" title="실제 사진 위에서 같은 동선을 세밀하게 조정합니다" @click="toast('사진 동선은 사진 위에서 같은 동선을 조정하는 화면이에요')">📷 사진 동선</button>
          <button type="button" class="flex h-9 items-center rounded-lg px-3 text-[12px] text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" title="같은 씬의 여러 연출안을 이름 붙여 저장하고 비교합니다" @click="toast('연출안은 같은 씬을 이름 붙여 저장하고 비교해요')">🅰 연출안</button>
          <button type="button" class="flex h-9 items-center rounded-lg px-3 text-[12px] text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" title="영문 프롬프트·MP4 동선 가이드·ZIP 내보내기" data-pact="export">📤 내보내기</button>
        </nav>
        <div class="flex-1" />
        <nav v-if="!isMo && !isTa" class="flex shrink-0 items-center gap-0.5" aria-label="주요 메뉴">
          <a :href="href('45')" class="rounded-md px-2 py-1 text-[12px] text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)">Workspace</a>
          <a href="https://hub.xconda.ai" target="_blank" rel="noopener" class="rounded-md px-2 py-1 text-[12px] text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)">Hub</a>
          <a :href="href('43')" class="rounded-md px-2 py-1 text-[12px] text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)">MCP</a>
          <a v-if="!isMo" :href="href('42')" class="flex items-center gap-1 rounded-md border border-(--x-border) px-2 py-1 text-[12px] font-bold text-(--x-text) hover:bg-(--x-chip)" aria-label="언어 선택"><Globe :size="14" aria-hidden="true" />KO</a>
        </nav>
        <span v-if="!isMo" class="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-(--x-border) bg-white/[0.025] px-2.5 py-1 text-[12px] text-(--x-text-3)"><i class="h-1.5 w-1.5 rounded-full bg-(--x-success)" aria-hidden="true" />자동 저장 · 폴더 미연결</span>
        <span v-if="!isMo && !isTa" class="max-w-[150px] shrink-0 truncate whitespace-nowrap text-[12px] text-(--x-text-3)">프로젝트 없음</span>
        <button v-if="!isMo" type="button" class="flex h-9 shrink-0 items-center gap-1 rounded-lg border border-(--x-border) bg-white/[0.035] px-2.5 text-[12px] text-(--x-text) hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" title="영어로 전환" aria-label="영어로 전환">🌐 <b>한국어</b></button>
        <div v-if="isMo" class="relative shrink-0">
          <button type="button" class="flex h-11 w-9 items-center justify-center rounded-md text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-haspopup="menu" :aria-expanded="openMenu === 'more'" aria-label="더보기 메뉴" @click="openMenu = openMenu === 'more' ? null : 'more'"><Menu :size="18" /></button>
          <div v-if="openMenu === 'more'" role="menu" aria-label="더보기 메뉴" class="x-popover absolute right-0 top-full z-40 mt-1 max-h-[70vh] w-[280px] overflow-y-auto overflow-x-hidden rounded-(--x-radius-md) border border-(--x-border) bg-(--x-elevated) p-1 shadow-[0_12px_40px_rgba(0,0,0,0.55)]" @keydown="onMenuKeydown">
            <template v-for="key in ['file', 'edit', 'view', 'add']" :key="key">
              <p class="m-0 px-2 pb-0.5 pt-2 text-[12px] font-bold text-(--x-text-3)">{{ menus[key].label }}</p>
              <template v-for="item in menus[key].items" :key="item.label">
                <a v-if="item.href" :href="item.href" role="menuitem" class="flex h-11 w-full items-center gap-2 whitespace-nowrap break-keep rounded-md px-2 text-left text-[13px] text-(--x-text) hover:bg-(--x-hover)">{{ item.label }}</a>
                <button v-else type="button" role="menuitem" :disabled="item.disabled" class="flex h-11 w-full items-center gap-2 whitespace-nowrap break-keep rounded-md px-2 text-left text-[13px] hover:bg-(--x-hover) disabled:opacity-40" :class="item.check ? 'font-semibold text-(--x-brand)' : 'text-(--x-text)'" @click="pickItem(item)">{{ item.label }}</button>
              </template>
            </template>
          </div>
        </div>
      </div>
    </div>
    <button v-if="openMenu" type="button" aria-hidden="true" tabindex="-1" class="fixed inset-0 z-20 cursor-default bg-transparent" @click="openMenu = null" />

    <!-- ===== 프롬프트 패널 (레포 stepNav: 공간 준비 → 장면 프롬프트) ===== -->
    <div v-if="promptOpen" class="x-scrim absolute inset-0 z-40 flex items-start justify-center overflow-y-auto bg-black/60 p-4" @click.self="promptOpen = false">
      <div role="dialog" aria-modal="true" aria-label="공간 준비와 장면 프롬프트" @click="onPromptAction" class="x-modal my-auto w-full max-w-[720px] rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-5 shadow-[0_12px_40px_rgba(0,0,0,0.55)]">
        <nav class="mb-4 flex items-center gap-2 text-[13px]" aria-label="단계">
          <button type="button" class="rounded-full px-3 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'h-11' : 'h-8', promptStep === 1 ? 'bg-(--x-brand) text-black' : 'border border-(--x-border) text-(--x-text-3)']" :aria-current="promptStep === 1 ? 'step' : undefined" data-pact="step1">1 · 공간 준비</button>
          <span aria-hidden="true" class="text-(--x-text-3)">→</span>
          <button type="button" class="rounded-full px-3 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'h-11' : 'h-8', promptStep === 2 ? 'bg-(--x-brand) text-black' : 'border border-(--x-border) text-(--x-text-3)']" :aria-current="promptStep === 2 ? 'step' : undefined" data-pact="step2">2 · 장면 프롬프트</button>
          <div class="flex-1" />
          <button type="button" aria-label="닫기" class="flex shrink-0 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-8 w-8'" data-pact="close">✕</button>
        </nav>
        <template v-if="promptStep === 1">
          <h2 class="m-0 text-[20px] font-bold">📐 공간 준비</h2>
          <p class="m-0 mt-1 text-[13px] text-(--x-text-3)">장면이 벌어질 방을 준비해요. 네 가지 중 편한 방법을 고르세요.</p>
          <div class="mt-4 grid gap-2" :class="isMo ? 'grid-cols-1' : 'grid-cols-2'">
            <button v-for="c in spaceChoices" :key="c.title" type="button" class="rounded-(--x-radius-md) border p-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="spaceChoice === c.title ? 'border-(--x-brand) bg-(--x-brand)/10' : 'border-(--x-border) bg-(--x-panel) hover:bg-(--x-chip)'" :aria-pressed="spaceChoice === c.title" @click="spaceChoice = c.title">
              <strong class="block text-[14px]">{{ c.title }}</strong>
              <span class="mt-1 block text-[12px] leading-relaxed text-(--x-text-3)">{{ c.desc }}</span>
            </button>
          </div>
          <div v-if="spaceChoice === '도면 이미지 넣기'" class="mt-4 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-3.5">
            <p class="m-0 text-[13px] font-semibold">① 도면 이미지 넣기</p>
            <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">도면·현장 사진을 고르면 아래 판에 밑그림으로 깔려요.</p>
            <div class="mt-2 flex flex-wrap gap-2">
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-pact="toast:그림 고르기 — 목업이라 파일은 열지 않아요">🖼 그림 고르기</button>
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-pact="toast:밑그림을 지웠어요">밑그림 지우기</button>
            </div>
          </div>
          <div v-if="spaceChoice === 'JSON 코드로 넣기'" class="mt-4 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-3.5">
            <p class="m-0 text-[12px] leading-relaxed text-(--x-text-3)">공간 JSON(room · openings · furniture)을 붙여넣고 적용을 누르세요. 모양이 궁금하면 예시 넣기를 눌러 보세요.</p>
            <label class="mt-2 block text-[12px] font-semibold" for="bb-space-json">공간 JSON</label>
            <textarea id="bb-space-json" v-model="spaceJson" rows="3" class="mt-1.5 w-full resize-y rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-3 font-mono text-[12px] text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)" placeholder='{"room": {"w": 8, "d": 6}}' />
            <div class="mt-2 flex flex-wrap gap-2">
              <button type="button" class="rounded-md bg-(--x-brand) px-3 text-[12px] font-bold text-black hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-pact="ok:공간 JSON을 적용했어요">적용</button>
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-pact="json-example">예시 넣기</button>
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-pact="toast:파일에서 열기 — 목업이라 파일은 열지 않아요">🏠 파일에서 열기</button>
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-pact="draw">✏️ 그림으로 열기</button>
            </div>
          </div>
          <div v-if="spaceChoice !== '건너뛰기'" class="mt-4 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-3.5">
            <p class="m-0 text-[12px] text-(--x-text-3)">가구를 고른 뒤 판을 누르면 놓여요 · 방 크기는 오른쪽 아래 노란 점을 끌어요</p>
            <div class="mt-2 flex flex-wrap items-end gap-2 text-[12px]">
              <label class="flex flex-col gap-1 font-semibold">방 이름<input v-model="roomName" class="w-28 rounded-md border border-(--x-border) bg-(--x-card-muted) px-2 text-[13px] text-(--x-text) outline-none focus:border-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'"></label>
              <label class="flex flex-col gap-1 font-semibold">크기<input v-model.number="roomW" type="number" min="1" class="w-16 rounded-md border border-(--x-border) bg-(--x-card-muted) px-2 text-[13px] text-(--x-text) outline-none focus:border-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'"></label>
              <span class="pb-2 text-(--x-text-3)">×</span>
              <label class="flex flex-col gap-1 font-semibold">깊이 (m)<input v-model.number="roomD" type="number" min="1" class="w-16 rounded-md border border-(--x-border) bg-(--x-card-muted) px-2 text-[13px] text-(--x-text) outline-none focus:border-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'"></label>
              <label class="flex flex-col gap-1 font-semibold">높이 (m)<input v-model.number="roomH" type="number" min="1" step="0.1" class="w-16 rounded-md border border-(--x-border) bg-(--x-card-muted) px-2 text-[13px] text-(--x-text) outline-none focus:border-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'"></label>
            </div>
            <div class="mt-2 flex flex-wrap gap-2">
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-pact="toast:돌리기 (R)">⟳ 돌리기 (R)</button>
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-pact="toast:지우기 (Del)">🗑 지우기 (Del)</button>
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-pact="toast:전부 비웠어요">전부 비우기</button>
              <span class="flex items-center gap-1.5 text-[12px] text-(--x-text-3)">예시로 채우기…
                <button v-for="ex in ['사무실', '카페', '거실']" :key="ex" type="button" class="rounded-full border border-(--x-border) px-2.5 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-7'" :data-pact="`room:${ex}`">{{ ex }}</button>
              </span>
            </div>
          </div>
          <div class="mt-4 flex flex-wrap gap-2">
            <button type="button" class="rounded-md bg-(--x-brand) px-4 text-[13px] font-bold text-black hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-9'" data-pact="step2">다음 · 프롬프트 입력 →</button>
            <button v-if="spaceChoice !== '건너뛰기'" type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-9'" data-pact="ok:이 공간을 적용했어요">이 공간 적용</button>
          </div>
        </template>
        <template v-else>
          <h2 class="m-0 text-[20px] font-bold">🎬 장면 프롬프트</h2>
          <p class="m-0 mt-1 text-[13px] text-(--x-text-3)">장소, 인물과 시간에 따른 행동을 입력해 장면을 만들어 보세요.</p>
          <div class="mt-3 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-3.5 text-[12px] leading-relaxed text-(--x-text-3)">
            <p class="m-0 font-semibold text-(--x-text)">입력 도움말</p>
            <p class="m-0 mt-1">쉽게 시작하려면 한 번에 한 장면, 카메라 한 대로 만들어 보세요. 장소와 인물, 시간에 따른 행동, 카메라가 보는 모습을 적어 주세요.</p>
            <p class="m-0 mt-1">예: 카페 / 민수가 앉아 있다 / 0~3초: 민수가 일어난다 / 카메라 1대: 민수를 정면에서 촬영</p>
            <p class="m-0 mt-1">장면이 여러 개라면 하나씩 나누어 작업하세요. 필요하면 카메라를 더 추가할 수 있습니다.</p>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" class="rounded-full border border-(--x-brand) bg-(--x-brand)/10 px-3 text-[12px] font-bold text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-pact="example3">✓ 3명 장면 프롬프트</button>
          </div>
          <label class="mt-3 block text-[12px] font-semibold" for="bb-scene-prompt">장면 프롬프트</label>
          <textarea id="bb-scene-prompt" v-model="scenePrompt" rows="4" class="mt-1.5 w-full resize-y rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-3 text-[13px] leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)" placeholder="예: 카페 / 민수가 앉아 있다 / 0~3초: 민수가 일어난다 / 카메라 1대: 민수를 정면에서 촬영" />
          <p class="m-0 mt-2 text-[12px] leading-relaxed text-(--x-text-3)">시간에 따른 행동을 적어 주세요.</p>
          <div class="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-9'" data-pact="step1">← 공간 준비로 돌아가기</button>
            <button type="button" class="rounded-md bg-(--x-brand) px-4 text-[13px] font-bold text-black hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-9'" data-pact="make">장면 만들기</button>
            <span class="text-[12px] text-(--x-text-3)">⚠ 다시 배치하면 현재 장면은 새로 분석됩니다. 기존 장면에 이어 붙이지 않습니다.</span>
          </div>
        </template>
      </div>
    </div>
    <BbExportPanel v-if="exportOpen" :device="device" @close="exportOpen = false" />

    <!-- ===== 워크벤치 그리드 ===== -->
    <div class="relative flex min-h-0 flex-1">
      <!-- 왼쪽 사이드 레일 -->
      <div v-if="!isMo" class="flex w-12 shrink-0 flex-col items-center gap-1 border-r border-(--x-border) bg-(--x-panel) py-2">
        <a :href="href('06')" aria-label="홈 — 장면 만들기" title="장면 만들기" class="flex h-9 w-9 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><House :size="16" /></a>
        <button type="button" aria-label="촬영 패널" title="촬영" class="flex h-9 w-9 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="toggles.side ? 'bg-(--x-brand)/10 text-(--x-brand)' : 'text-(--x-text-3) hover:bg-(--x-chip)'" @click="toggle('side')"><Camera :size="16" /></button>
        <button type="button" aria-label="오브젝트 추가 패널" title="오브젝트 추가" class="flex h-9 w-9 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="toggles.side = true"><Plus :size="16" /></button>
        <button type="button" aria-label="연출 검사 패널" title="연출 검사" class="flex h-9 w-9 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="toggles.side = true"><ShieldCheck :size="16" /></button>
        <div class="flex-1" />
        <button type="button" aria-label="인스펙터 열기/닫기" title="인스펙터" :aria-expanded="toggles.inspector" class="flex h-9 w-9 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="toggles.inspector ? 'bg-(--x-brand)/10 text-(--x-brand)' : 'text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)'" @click="toggle('inspector')"><PanelRight :size="16" /></button>
        <button type="button" aria-label="사이드 패널 열기/닫기" :aria-expanded="toggles.side" class="flex h-9 w-9 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="toggle('side')"><PanelLeft :size="16" /></button>
      </div>

      <!-- 사이드 아코디언 패널 -->
      <aside v-if="!isMo && toggles.side && boardMode !== 'cut'" class="shrink-0 overflow-y-auto border-r border-(--x-border) bg-(--x-panel)" :class="isTa ? 'w-[176px]' : 'w-[248px]'" aria-label="사이드 패널">
        <BbSidePanel :device="device" v-model:camera="camera" />
      </aside>

      <!-- 가운데 무대 -->
      <main class="flex min-w-0 flex-1 flex-col bg-(--x-panel)" aria-label="무대">
        <div class="flex shrink-0 items-center gap-1.5 overflow-x-auto px-2.5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div class="flex shrink-0 rounded-full border border-(--x-border) bg-(--x-panel) p-0.5" role="radiogroup" aria-label="보기 전환">
            <button v-for="opt in viewOptions" :key="opt.value" type="button" role="radio" :aria-checked="view === opt.value" class="rounded-full px-3 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'h-11' : 'h-6', view === opt.value ? 'bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:text-(--x-text)']" @click="view = opt.value">{{ opt.label }}</button>
          </div>
          <div class="flex shrink-0 items-center gap-0.5 rounded-md border border-(--x-border) bg-(--x-panel) p-0.5" role="radiogroup" aria-label="플랜 도구">
            <button v-for="t in planTools" :key="t.label" type="button" role="radio" :aria-checked="planTool === t.label" class="flex items-center gap-1 rounded px-2 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, planTool === t.label ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:text-(--x-text)']" @click="planTool = t.label"><component :is="t.icon" :size="13" />{{ t.label }}</button>
          </div>
          <div class="flex shrink-0 items-center gap-0.5 rounded-md border border-(--x-border) bg-(--x-panel) p-0.5" role="radiogroup" aria-label="시점">
            <button v-for="f in ['전체', '선택']" :key="f" type="button" role="radio" :aria-checked="fitTool === f" class="rounded px-2 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, fitTool === f ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:text-(--x-text)']" @click="fitTool = f">{{ f }}</button>
          </div>
          <div class="flex shrink-0 items-center gap-0.5 rounded-md border border-(--x-border) bg-(--x-panel) p-0.5" role="radiogroup" aria-label="변형">
            <button v-for="t in transforms" :key="t.label" type="button" role="radio" :aria-checked="transform === t.label" class="flex items-center gap-1 rounded px-2 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, transform === t.label ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:text-(--x-text)']" @click="transform = t.label"><component :is="t.icon" :size="13" />{{ t.label }}</button>
          </div>
          <div class="flex shrink-0 items-center gap-0.5 rounded-md border border-(--x-border) bg-(--x-panel) p-0.5" role="radiogroup" aria-label="기타 도구">
            <button v-for="t in extraTools" :key="t.label" type="button" role="radio" :aria-checked="extraTool === t.label" :aria-label="t.label" :title="t.label" class="flex items-center gap-1 rounded px-2 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, extraTool === t.label ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:text-(--x-text)']" @click="extraTool = extraTool === t.label ? '' : t.label"><component :is="t.icon" :size="13" /><span v-if="!isMo && !isTa">{{ t.label }}</span></button>
          </div>
          <div class="flex-1" />
          <button v-for="b in [{ label: '사진 동선', msg: '사진 동선은 사진 위에서 같은 동선을 조정하는 화면이에요' }, { label: '연출안', msg: '연출안은 같은 씬을 이름 붙여 저장하고 비교해요' }]" :key="b.label" type="button" class="shrink-0 whitespace-nowrap rounded-md border border-(--x-border) bg-transparent px-2.5 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" @click="toast(b.msg)">{{ b.label }}</button>
        </div>

        <div class="relative min-h-0 flex-1 px-2.5 pb-2.5" :class="isMo ? 'h-[260px] flex-none' : ''">
          <div class="grid h-full gap-2" :class="[view === 'split' ? 'grid-cols-2' : 'grid-cols-1']">
            <figure v-if="view !== '3d'" class="m-0 flex min-w-0 flex-col overflow-hidden rounded-md border border-(--x-border) bg-(--x-panel)">
              <figcaption class="flex items-center justify-between px-2.5 py-1.5 text-[12px] font-semibold">PLAN <span class="flex items-center gap-2"><span v-if="!isTa && !isMo" class="font-normal text-(--x-text-3)">도면 — 위에서 내려다보기</span><button type="button" aria-label="크게 보기" class="flex shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card-muted) text-(--x-text-soft) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-7 w-7'" @click="openBoardLightbox($event, 0)"><Expand :size="13" /></button></span></figcaption>
              <div class="min-h-0 flex-1">
                <svg viewBox="30 10 340 240" class="h-full w-full" role="img" aria-label="도면 탑뷰" preserveAspectRatio="xMidYMid meet">
                  <defs><pattern id="bb-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="var(--x-chip)" stroke-width="1" /></pattern></defs>
                  <rect width="400" height="260" fill="var(--x-panel)" />
                  <rect v-if="toggles.grid" width="400" height="260" fill="url(#bb-grid)" />
                  <rect x="50" y="30" width="300" height="200" fill="none" stroke="var(--x-border-strong)" stroke-width="3" />
                  <rect x="50" y="30" width="90" height="8" fill="var(--x-panel)" />
                  <rect x="150" y="100" width="100" height="44" rx="4" fill="var(--x-chip)" stroke="var(--x-border-strong)" />
                  <rect x="70" y="180" width="70" height="30" rx="4" fill="var(--x-chip)" stroke="var(--x-border-strong)" />
                  <rect x="290" y="60" width="44" height="90" rx="4" fill="var(--x-chip)" stroke="var(--x-border-strong)" />
                  <line v-if="toggles.axis" x1="60" y1="225" x2="240" y2="95" stroke="var(--x-error)" stroke-width="1" stroke-dasharray="6 4" opacity="0.7" />
                  <path v-if="toggles.path" d="M95 195 Q160 150 185 128" fill="none" class="stroke-(--x-brand)" stroke-width="2" stroke-dasharray="5 4" />
                  <circle cx="95" cy="195" r="11" class="fill-(--x-brand)" /><text x="95" y="199" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--x-on-brand)">A</text>
                  <circle cx="185" cy="128" r="11" fill="var(--x-text)" /><text x="185" y="132" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--x-on-brand)">B</text>
                  <polygon points="320,215 255,120 300,105" class="fill-(--x-brand)" opacity="0.14" />
                  <rect x="308" y="205" width="24" height="16" rx="3" fill="var(--x-card-muted)" class="stroke-(--x-brand)" />
                  <text x="320" y="217" text-anchor="middle" font-size="10" class="fill-(--x-brand)">{{ camera }}</text>
                  <g v-if="toggles.labels" font-size="10" fill="var(--x-text-3)">
                    <text x="95" y="222" text-anchor="middle">주인공</text>
                    <text x="185" y="112" text-anchor="middle">상대</text>
                    <text x="320" y="240" text-anchor="middle">카메라 {{ camera }}</text>
                    <text x="200" y="125" text-anchor="middle">테이블</text>
                  </g>
                  <g v-if="toggles.problems">
                    <circle cx="312" cy="70" r="8" fill="var(--x-warning)" /><text x="312" y="74" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--x-on-brand)">!</text>
                  </g>
                </svg>
              </div>
            </figure>
            <figure v-if="view !== '2d'" class="m-0 flex min-w-0 flex-col overflow-hidden rounded-md border border-(--x-border) bg-(--x-panel)">
              <figcaption class="flex items-center justify-between px-2.5 py-1.5 text-[12px] font-semibold">3D <span class="flex items-center gap-2"><span v-if="!isTa && !isMo" class="font-normal text-(--x-text-3)">무대 (3D) · 렌즈 — 카메라가 보는 화면</span><button type="button" aria-label="크게 보기" class="flex shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card-muted) text-(--x-text-soft) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-7 w-7'" @click="openBoardLightbox($event, 1)"><Expand :size="13" /></button></span></figcaption>
              <div class="min-h-0 flex-1">
                <svg viewBox="0 15 400 245" class="h-full w-full" role="img" aria-label="3D 무대" preserveAspectRatio="xMidYMid meet">
                  <rect width="400" height="260" fill="var(--x-panel)" />
                  <polygon points="0,260 120,140 280,140 400,260" fill="var(--x-bg)" />
                  <g v-if="toggles.grid" stroke="var(--x-chip)" stroke-width="1">
                    <line x1="60" y1="260" x2="150" y2="140" /><line x1="140" y1="260" x2="180" y2="140" />
                    <line x1="220" y1="260" x2="215" y2="140" /><line x1="300" y1="260" x2="250" y2="140" />
                    <line x1="30" y1="215" x2="370" y2="215" /><line x1="75" y1="180" x2="325" y2="180" />
                  </g>
                  <rect x="120" y="40" width="160" height="100" fill="var(--x-card-muted)" stroke="var(--x-border)" />
                  <rect x="140" y="58" width="52" height="64" fill="var(--x-elevated)" stroke="var(--x-border-strong)" />
                  <g fill="var(--x-text-3)"><circle cx="170" cy="128" r="10" /><rect x="158" y="138" width="24" height="58" rx="10" /></g>
                  <g fill="var(--x-text-2)"><circle cx="238" cy="120" r="11" /><rect x="225" y="131" width="26" height="66" rx="11" /></g>
                  <rect x="185" y="168" width="70" height="10" rx="3" fill="var(--x-chip)" />
                  <polygon points="330,235 250,130 300,118" class="fill-(--x-brand)" opacity="0.10" />
                  <rect x="318" y="226" width="26" height="17" rx="3" fill="var(--x-card-muted)" class="stroke-(--x-brand)" />
                  <text x="331" y="238" text-anchor="middle" font-size="10" class="fill-(--x-brand)">{{ camera }}</text>
                  <g v-if="toggles.labels" font-size="10" fill="var(--x-text-3)">
                    <text x="170" y="212" text-anchor="middle">주인공</text>
                    <text x="238" y="212" text-anchor="middle">상대</text>
                  </g>
                </svg>
              </div>
            </figure>
          </div>
          <!-- 우측 도구 -->
          <div class="absolute right-4 top-12 flex flex-col gap-1 rounded-md border border-(--x-border) bg-(--x-panel)/90 p-1">
            <button v-for="t in railTools" :key="t.label" type="button" :aria-label="t.label" :title="t.label" :aria-pressed="railTool === t.label" class="flex items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'h-11 w-11' : 'h-7 w-7', railTool === t.label ? 'bg-(--x-brand)/10 text-(--x-brand)' : 'text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)']" @click="railTool = t.label"><component :is="t.icon" :size="14" /></button>
          </div>
        </div>
      </main>

      <!-- 오른쪽 인스펙터 -->
      <aside v-if="!isMo && toggles.inspector && boardMode !== 'cut'" class="overflow-y-auto border-l border-(--x-border) bg-(--x-panel)" :class="isTa ? 'absolute inset-y-0 right-0 z-30 w-[264px] shadow-[-12px_0_40px_rgba(0,0,0,0.55)]' : 'w-[264px] shrink-0'" aria-label="인스펙터">
        <BbInspector :device="device" :camera="camera" :selected="selected" />
      </aside>
    </div>

    <!-- ===== 컷 연동 스트립 (BbCutLinkStrip) ===== -->
    <div class="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-t border-(--x-border) bg-(--x-panel) px-3 py-2 text-[12px]" aria-label="Flex 컷 연동">
      <span class="flex shrink-0 items-center gap-1 rounded-full border border-(--x-brand) bg-(--x-brand)/10 px-2 py-0.5 font-bold text-(--x-brand)"><Link2 :size="12" />Flex CUT {{ link.cutNumber }} 연동됨</span>
      <span class="shrink-0 text-(--x-text-3)">{{ link.sync }}</span>
      <span v-if="link.confirmed" class="flex shrink-0 items-center gap-0.5 rounded-full bg-(--x-brand) px-2 py-0.5 font-bold text-black"><Check :size="11" />Blocking 확정</span>
      <span class="min-w-0 flex-1 truncate text-(--x-text-soft)" :class="isMo ? 'order-last basis-full' : ''">{{ link.desc }}</span>
      <span v-if="!isMo" class="shrink-0 text-(--x-text-3)">{{ link.camera }}</span>
      <span v-if="!isMo && !isTa" class="shrink-0 text-(--x-text-3)">{{ link.people }}</span>
      <a :href="href('41')" class="shrink-0 whitespace-nowrap rounded-md border border-(--x-border) bg-transparent px-2.5 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH">Flex Board로 돌아가기</a>
      <button type="button" class="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-2 py-0.5 text-[12px] text-(--x-text-3) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : ''" @click="bridgeDialog = true">
        <Link2 :size="11" /><span>{{ bridgeStatus }}</span><span aria-hidden="true">·</span><span>{{ bridgeSummary }}</span>
      </button>
    </div>

    <!-- ===== 타임라인 도크 ===== -->
    <div v-if="toggles.timeline" @click="onPromptAction" class="shrink-0 border-t border-(--x-border) bg-(--x-panel) px-3 pb-2 pt-1.5" aria-label="타임라인">
      <div class="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" :class="isMo || isTa ? 'flex-nowrap [&>*]:shrink-0' : 'flex-wrap'">
        <div class="flex shrink-0 rounded-md border border-(--x-border) bg-(--x-card-muted) p-0.5" role="tablist" aria-label="타임라인 탭">
          <button type="button" role="tab" :aria-selected="dockTab === 'cuts'" class="flex items-center gap-1 rounded px-2 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, dockTab === 'cuts' ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text-3)']" @click="dockTab = 'cuts'"><Clapperboard :size="13" />컷·액션</button>
          <button type="button" role="tab" :aria-selected="dockTab === 'master'" class="flex items-center gap-1 rounded px-2 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, dockTab === 'master' ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text-3)']" @click="dockTab = 'master'"><Timer :size="13" />마스터 타임라인</button>
        </div>
        <div class="flex items-center gap-0.5" aria-label="재생 컨트롤">
          <button type="button" aria-label="처음으로" class="flex items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-7 w-7'" @click="seekPlayhead(0)"><SkipBack :size="14" /></button>
          <button type="button" aria-label="이전 프레임" class="flex items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-7 w-7'" @click="seekPlayhead(playhead - 2)"><StepBack :size="14" /></button>
          <button type="button" :aria-label="playing ? '일시정지' : '재생'" class="flex items-center justify-center rounded-md bg-(--x-brand) font-bold text-black hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-7 w-9'" @click="togglePlay"><Pause v-if="playing" :size="14" /><Play v-else :size="14" /></button>
          <button type="button" aria-label="다음 프레임" class="flex items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-7 w-7'" @click="seekPlayhead(playhead + 2)"><StepForward :size="14" /></button>
          <button type="button" aria-label="끝으로" class="flex items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-7 w-7'" @click="seekPlayhead(100)"><SkipForward :size="14" /></button>
        </div>
        <span class="whitespace-nowrap text-[12px] tabular-nums text-(--x-text-3)">{{ fmtSec(playSec) }} / {{ fmtSec(TOTAL_SEC) }} · 컷 길이 <strong class="text-(--x-text)">5초</strong></span>
        <button v-for="b in [{ label: '실행취소', icon: Undo2 }, { label: '다시실행', icon: Redo2 }]" :key="b.label" type="button" class="flex items-center gap-1 whitespace-nowrap rounded-md border border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" @click="toast(`${b.label}했어요`)"><component :is="b.icon" :size="13" /><span v-if="!isMo">{{ b.label }}</span></button>
        <label class="flex shrink-0 items-center gap-1 text-[12px] text-(--x-text-3)">fps
          <select v-model="fps" aria-label="fps" class="rounded-md border border-(--x-border) bg-(--x-card-muted) px-1 text-[12px] text-(--x-text)" :class="ctlH"><option v-for="f in ['24', '25', '30']" :key="f">{{ f }}</option></select>
        </label>
        <label v-if="!isMo" class="flex shrink-0 items-center gap-1 text-[12px] text-(--x-text-3)">무빙 곡선
          <select v-model="moveCurve" aria-label="무빙 곡선" class="rounded-md border border-(--x-border) bg-(--x-card-muted) px-1 text-[12px] text-(--x-text)" :class="ctlH"><option v-for="c in ['등속', '가감속', '감속 착지']" :key="c">{{ c }}</option></select>
        </label>
        <button v-if="!isMo" type="button" class="flex items-center gap-1 whitespace-nowrap rounded-md border border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" data-pact="ok:빈 구간에 Gap 컷을 자동으로 맞췄어요"><WandSparkles :size="13" />Gap 컷 자동 매핑</button>
        <div class="flex-1" />
        <button type="button" class="flex items-center gap-1 whitespace-nowrap rounded-md border border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" @click="addCut(false)"><Plus :size="13" />추가</button>
        <button type="button" class="flex items-center gap-1 whitespace-nowrap rounded-md border border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" data-pact="ok:선택한 컷에 이벤트를 추가했어요"><Plus :size="13" />이벤트</button>
        <button type="button" aria-label="컷 복사" class="flex items-center gap-1 whitespace-nowrap rounded-md border border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" @click="addCut(true)"><Copy :size="13" /><span v-if="!isMo">복사</span></button>
        <button type="button" aria-label="컷 삭제" class="flex items-center gap-1 whitespace-nowrap rounded-md border border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" @click="deleteCut"><Trash2 :size="13" /><span v-if="!isMo">삭제</span></button>
        <a v-if="!isMo" :href="href('13')" class="h-7 whitespace-nowrap rounded-md bg-(--x-brand) px-3 text-[12px] font-bold text-black hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">영상으로 보내기</a>
      </div>
      <!-- 컷 블록 + 세부 트랙 -->
      <div class="relative mt-1.5">
        <div class="ml-16 flex gap-1" role="listbox" aria-label="컷 목록">
          <button v-for="cut in timelineCuts" :key="cut.n" type="button" role="option" :aria-selected="selectedCut === cut.n" class="flex min-w-0 items-center justify-center gap-1 truncate rounded-md border px-1 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :style="{ width: cut.w + '%' }" :class="[isMo ? 'h-11' : 'h-8', selectedCut === cut.n ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-3) hover:text-(--x-text)']" @click="pickCut(cut)">
            CUT {{ cut.n }}<Link2 v-if="cut.n === link.cutNumber" :size="11" aria-label="Flex 연동 컷" />
          </button>
        </div>
        <div v-if="dockTab === 'cuts'" class="mt-1 flex flex-col gap-1 text-[12px]">
          <div class="flex items-center gap-2"><span class="w-14 shrink-0 text-(--x-text-3)">카메라</span><div class="relative h-3.5 flex-1 rounded bg-(--x-card-muted)"><span class="absolute left-[30%] top-0 h-full w-[20%] rounded bg-(--x-track-camera)" /></div></div>
          <div class="flex items-center gap-2"><span class="w-14 shrink-0 text-(--x-text-3)">주인공 A</span><div class="relative h-3.5 flex-1 rounded bg-(--x-card-muted)"><span class="absolute left-[8%] top-0 h-full w-[34%] rounded bg-(--x-track-actor)" /></div></div>
          <div class="flex items-center gap-2"><span class="w-14 shrink-0 text-(--x-text-3)">상대 B</span><div class="relative h-3.5 flex-1 rounded bg-(--x-card-muted)"><span class="absolute left-[16%] top-0 h-full w-[30%] rounded bg-(--x-warning)" /></div></div>
        </div>
        <div v-else class="mt-1 flex flex-col gap-1 text-[12px]">
          <div class="flex flex-wrap items-center gap-2" @click="onPromptAction"><span class="w-14 shrink-0 font-semibold">🎬 카메라 키</span>
            <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" data-pact="ok:카메라 키를 추가했어요">◆ 키 추가</button>
            <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" data-pact="play">▶ 시작</button>
            <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" data-pact="stop">■ 멈춤</button>
            <span class="text-(--x-text-3)">가감속 · {{ moveCurve }}</span>
          </div>
          <div class="flex items-center gap-2"><span class="w-14 shrink-0 text-(--x-text-3)">⏱ 타이밍</span><div class="relative h-3.5 flex-1 rounded bg-(--x-card-muted)"><span class="absolute left-[10%] top-0 h-full w-[25%] rounded bg-(--x-track-camera)" /><span class="absolute left-[45%] top-0 h-full w-[20%] rounded bg-(--x-track-actor)" /></div><span class="shrink-0 text-(--x-text-3)">🎞 모션 클립</span></div>
          <div class="flex items-center gap-2"><span class="w-14 shrink-0 text-(--x-text-3)">💬 대사</span><div class="relative h-3.5 flex-1 rounded bg-(--x-card-muted)"><span class="absolute left-[18%] top-0 h-full w-[22%] rounded bg-(--x-warning)" /></div><span class="hidden shrink-0 text-(--x-text-3) min-[900px]:inline">더블클릭: 클립 시작점·대사 추가 · 드래그: 시간 조정 · 우클릭: 삭제</span></div>
          <div class="flex items-center gap-2"><span class="w-14 shrink-0 text-(--x-text-3)">마스터</span><div class="relative h-3.5 flex-1 rounded bg-(--x-card-muted)"><span class="absolute left-0 top-0 h-full w-full rounded bg-(--x-border)" /></div><span class="shrink-0 text-(--x-text-3)">30초</span></div></div>
        <span aria-hidden="true" class="pointer-events-none absolute -top-0.5 bottom-0 w-0.5 bg-(--x-brand)" :style="{ left: `calc(64px + (100% - 64px) * ${playhead / 100})` }" />
      </div>
    </div>

    <!-- ===== 상태바 ===== -->
    <div class="flex h-6 shrink-0 items-center gap-3 overflow-hidden whitespace-nowrap border-t border-(--x-border) bg-(--x-panel) px-3 text-[12px] text-(--x-text-3)">
      <span class="flex items-center gap-1"><Check :size="11" class="text-(--x-success)" />자동 저장 · 폴더 미연결</span>
      <span v-if="!isMo">선택: {{ selected }}</span>
      <span v-if="!isMo">보기: {{ view === 'split' ? '분할' : view.toUpperCase() }}</span>
      <span class="hidden min-[900px]:inline">180° 축선 정상</span>
      <div class="flex-1" />
      <span>개인 ✦ 52,587</span>
    </div>

    <!-- ===== 모바일 하단 탭 + 바텀시트 ===== -->
    <template v-if="isMo">
      <div v-if="sheet" class="x-scrim absolute inset-0 z-40 bg-black/50" @click="sheet = null" />
      <div v-if="sheet" role="dialog" aria-modal="true" :aria-label="sheetTabs.find((t) => t.value === sheet)?.label" class="x-sheet absolute inset-x-0 bottom-0 z-50 max-h-[62%] overflow-y-auto rounded-t-[16px] border-t border-(--x-border) bg-(--x-panel) pb-4">
        <div class="x-sheet-handle mt-2.5" aria-hidden="true" />
        <div class="sticky top-0 flex items-center justify-between bg-(--x-elevated) px-4 py-2">
          <strong class="text-[14px]">{{ sheetTabs.find((t) => t.value === sheet)?.label }}</strong>
          <button type="button" aria-label="닫기" class="flex h-11 w-11 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="sheet = null">✕</button>
        </div>
        <BbInspector v-if="sheet === 'inspector'" :device="device" :camera="camera" :selected="selected" />
        <BbSidePanel v-else :device="device" v-model:camera="camera" />
      </div>
      <nav class="flex shrink-0 border-t border-(--x-border) bg-(--x-bg) px-1 py-1" aria-label="패널 탭">
        <button v-for="tab in sheetTabs" :key="tab.value" type="button" :aria-expanded="sheet === tab.value" class="flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-md text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="sheet === tab.value ? 'font-bold text-(--x-brand)' : 'text-(--x-text)'" @click="sheet = sheet === tab.value ? null : tab.value">
          <component :is="tab.icon" :size="16" /><span>{{ tab.label }}</span>
        </button>
      </nav>
    </template>

    <!-- ===== Blender 연동 다이얼로그 ===== -->
    <input ref="bridgeFileInput" type="file" accept=".json,application/json" class="hidden" aria-label="Blender 연동 파일 선택" @change="importBlender">
    <div v-if="bridgeDialog" class="x-scrim absolute inset-0 z-50 flex items-center justify-center bg-black/60 p-4" @click.self="bridgeDialog = false">
      <div role="dialog" aria-modal="true" aria-label="Blender 연동" class="x-modal max-h-[86%] w-full max-w-[560px] overflow-y-auto rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-4 shadow-[0_12px_40px_rgba(0,0,0,0.55)]">
        <div class="flex items-center justify-between gap-2">
          <strong class="text-[14px]">Blender 연동</strong>
          <button type="button" aria-label="닫기" class="flex shrink-0 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-7 w-7'" @click="bridgeDialog = false">✕</button>
        </div>
        <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-3)">씬을 JSON으로 내보내 Blender 애드온에서 열고, Blender에서 고친 뒤 같은 파일로 다시 가져올 수 있어요. 단위는 m, 좌표는 Blender Z-up으로 자동 변환돼요.</p>
        <p class="m-0 mt-2 flex gap-1.5 text-[12px] font-semibold text-(--x-text)"><span>{{ bridgeStatus }}</span><span aria-hidden="true">·</span><span>{{ bridgeSummary }}</span></p>
        <ul v-if="bridgeErrors.length" class="m-0 mt-2 list-none rounded-md border border-(--x-error)/50 bg-(--x-error)/10 p-2.5 text-[12px] text-(--x-error-soft)" role="alert">
          <li v-for="err in bridgeErrors" :key="err">{{ err }}</li>
        </ul>
        <table class="mt-3 w-full border-collapse text-left text-[12px]">
          <thead>
            <tr class="border-b border-(--x-border) text-(--x-text-3)">
              <th class="py-1.5 pr-2 font-semibold">컷</th>
              <th class="py-1.5 pr-2 font-semibold">길이</th>
              <th class="py-1.5 pr-2 font-semibold">카메라</th>
              <th class="py-1.5 font-semibold">오브젝트</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="cut in bridgeScene.cuts" :key="cut.id" class="border-b border-(--x-chip)">
              <td class="py-1.5 pr-2 font-semibold text-(--x-brand)">CUT {{ cut.number }}</td>
              <td class="py-1.5 pr-2 text-(--x-text-soft)">{{ cut.durationSec }}초</td>
              <td class="py-1.5 pr-2 text-(--x-text-soft)">{{ bridgeScene.cameras.find((c) => c.id === cut.cameraId)?.name }} · {{ bridgeScene.cameras.find((c) => c.id === cut.cameraId)?.lensMm }}mm</td>
              <td class="py-1.5 text-(--x-text-soft)">{{ cut.objectIds.length }}개<span v-if="Object.keys(cut.keyframes || {}).length" class="text-(--x-text-3)"> · 키프레임 있음</span></td>
            </tr>
          </tbody>
        </table>
        <div class="mt-4 flex flex-wrap gap-2">
          <button type="button" class="rounded-md bg-(--x-brand) px-3 text-[12px] font-bold text-black hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" @click="exportBlender">JSON 내려받기</button>
          <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" @click="bridgeFileInput?.click()">Blender 파일 가져오기</button>
          <a href="/downloads/blocking-blender-addon.zip" download class="inline-flex items-center rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] font-bold text-(--x-brand) no-underline hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'">Blender 애드온 다운로드</a>
        </div>
      </div>
    </div>

    <ReferenceLightbox v-model="boardLightboxIndex" :items="boardItems" />
  </div>
</template>
