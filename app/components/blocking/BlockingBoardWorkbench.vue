<!-- Blocking Board 워크벤치 — 운영레포(Cubeberry-Xconda/xconda-fullstack blocking-board.vue + bb/) UI 구조 재구현.
     view 3종(list 프로젝트 목록 / start 새 장면 만들기 / workbench 작업공간), 내보내기는 작업공간 위 서랍(BbExportDrawer 형태).
     왼쪽 아이콘 레일(BbSideRail 형태: 촬영/오브젝트 추가/연출 검사/목록·검증 + 히스토리) + 아코디언(BbSideAccordion 형태).
     도구 막대(헤더는 셸 헤더 하나), 메뉴 파일/편집/보기/추가, 단계 내비 ①탑뷰→②프롬프트→③PLAN→④사이드 패널→⑤내보내기.
     목업 상호작용만, 계산 로직 복사 없음. @click은 루트 위임 1개(자식 컴포넌트도 각 1개). -->
<script setup>
import { computed, onUnmounted, reactive, watch } from 'vue'
import { Camera, Check, FolderPlus, History, ListTree, Plus, Search, ShieldCheck, Sparkles, Trash2, X } from '@lucide/vue'
import { toast } from 'vue-sonner'
import BbExportPanel from './BbExportPanel.vue'
import BbSidePanel from './BbSidePanel.vue'
import BbStage from './BbStage.vue'
import { FLEX_SAMPLE_CUTS, flexCutsChanged, saveFlexBlockingProjectLink, useFlexBlockingArrive, useFlexBlockingLink, useFlexBlockingProjectLink, useFlexCurrentCuts } from '~/composables/useFlexBlockingLink'

const props = defineProps({ device: { type: String, default: 'pc' } })
const isMo = computed(() => props.device === 'mo')
const isTa = computed(() => props.device === 'ta')
const ctl = computed(() => (isMo.value ? 'h-11' : 'h-8'))
const flexHref = computed(() => (props.device === 'ta' ? '#screen-ta-41' : props.device === 'mo' ? '#mo-41' : '#screen-41'))
const videoHref = computed(() => (props.device === 'ta' ? '#screen-ta-13' : props.device === 'mo' ? '#mo-13' : '#screen-13'))
// Flex Board 연결 (UI1219-P0-01): 연결된 프로젝트면 무대 위에 컷 목록 띠 + 다시 반영·카메라 반영
const flexLink = useFlexBlockingProjectLink()
const bbLink = useFlexBlockingLink()
const flexArrive = useFlexBlockingArrive()
const flexCuts = computed(() => (flexLink.value?.cuts?.length ? flexLink.value.cuts : FLEX_SAMPLE_CUTS))
const flexTotal = computed(() => flexCuts.value.reduce((t, c) => t + c.sec, 0))
// 보낸 뒤 Flex 컷(순서·길이·개수)이 바뀌었을 때만 다시 반영을 보여 준다
const flexNow = useFlexCurrentCuts()
const flexChanged = computed(() => flexCutsChanged(flexLink.value?.cuts, flexNow.value))
// 헤더 배지 호버: 연결된 Flex 프로젝트 이름 · 보낸 시각
const flexBadgeTitle = computed(() => {
  const l = flexLink.value
  if (!l) return ''
  const d = new Date(l.linkedAt)
  const pad = (n) => String(n).padStart(2, '0')
  return `${l.flexProjectName || '카페 장면'} · 보낸 시각 ${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
})

const s = reactive({
  viewState: 'list',
  reapplyOpen: false, // Flex 다시 반영 확인 창 // list(프로젝트) | start(공간/프롬프트) | workbench(무대) — Cha 2026-12-16 뎁스
  exportOpen: false, // 내보내기 서랍 (별도 화면 아님)
  historyOpen: false,
  historyIdx: 3,
  shotListOpen: false,
  menu: null,
  step: 1,
  projectName: '새 공간',
  editingName: false,
  saved: true,
  helpOpen: false,
  // 만들기 폼
  createStep: 1,
  drawPanel: false,
  sample: '오피스',
  place: '',
  roomW: 8,
  roomD: 6,
  roomH: 2.7,
  spaceJson: '',
  showJson: false,
  scenePrompt: '',
  advanced: false,
  refCount: 2,
  // 무대
  stageView: '2d',
  tool: '기본 탐색',
  fit: '전체',
  transform: '이동',
  extra: '',
  toggles: { grid: true, labels: true, path: true, axis: true, snap: true, sight: true, side: props.device !== 'pc' },
  selected: { type: '인물', name: '주인공' },
  inspectorOpen: props.device !== 'pc',
  camera: 1,
  cameras: [1, 2],
  lens: '35mm',
  move: '돌리 인',
  speed: '보통',
  zoom: 100,
  pip: true,
  // 사이드 패널
  openSec: { shoot: true, add: true, check: true, list: false },
  railSec: 'shoot',
  shootTab: 'camera',
  listTab: 'objects',
  sceneInput: '사무실, 낮',
  shotInput: '미디엄 투샷',
  sunDir: '동',
  sunTime: '주간',
  checkAxis: true,
  checkSight: true,
  checked: false,
  // 타임라인
  playing: false,
  playhead: 35,
  part: '파트 1',
  cutLen: 5,
  dockTab: 'actor',
  timelineOpen: props.device !== 'pc',
  addModal: null,
  drawPath: false,
  keyframes: 3,
  motion: '걷기',
  actorStyle: 'mannequin', // mannequin | block (Cha 2026-12-15 22:45 2지 선택)
  detail: true,
  selectedCut: 3,
  // 프로젝트 목록
  query: '',
  projects: [
    { id: 5, title: '카페 장면', parts: 1, updated: '2026-12-22 10:05', flex: true },
    { id: 1, title: '0과 사무실 — 아침', parts: 1, updated: '2026-12-13 16:20' },
    { id: 2, title: '새 공간', parts: 1, updated: '2026-12-13 14:19' },
    { id: 3, title: '새 공간', parts: 1, updated: '2026-10-30 15:53' },
    { id: 4, title: '새 공간', parts: 15, updated: '2026-10-28 13:41' },
  ],
})
// Flex Board에서 보내기로 들어오면 프로젝트 목록을 건너뛰고 같은 무대로 바로 연다
if (flexArrive.value && flexLink.value) { s.viewState = 'workbench'; s.step = 3; s.projectName = '카페 장면'; flexArrive.value = false }
const filteredProjects = computed(() =>
  s.projects.filter((p) => p.title.includes(s.query.trim())),
)

const menus = computed(() => ({
  file: {
    label: '파일 ▼',
    items: [
      { label: '새 씬 · 프롬프트', act: 'go-create' },
      { label: 'JSON 불러오기', act: 'toast:JSON 불러오기 — 목업이라 파일은 열지 않아요' },
      { label: 'XCONDA 씬', act: 'toast:XCONDA 씬 — 목업이에요' },
      { label: '라이브러리에 저장', act: 'save' },
      { label: 'Blender JSON 내보내기', act: 'toast:Blender JSON 내보내기 — 목업이라 파일은 만들지 않아요' },
      { label: '오류 보고 복사', act: 'toast:오류 보고를 복사했어요 — 목업이에요' },
      { label: '오픈소스 고지', act: 'open-oss' },
    ],
  },
  edit: {
    label: '편집',
    items: [
      { label: '되돌리기', act: 'toast:되돌렸어요' },
      { label: '다시 하기', act: 'toast:다시 했어요' },
      { label: '되돌리기 기록', act: 'history' },
      { label: '복제', act: 'toast:선택한 오브젝트를 복제했어요' },
      { label: '삭제', act: 'toast:선택한 오브젝트를 삭제했어요' },
      { label: '공간 설정', act: 'go-space' },
    ],
  },
  view: {
    label: '보기',
    items: [
      { label: '2D', check: s.stageView === '2d', act: 'view:2d' },
      { label: '3D', check: s.stageView === '3d', act: 'view:3d' },
      { label: '분할', check: s.stageView === 'split', act: 'view:split' },
      { label: '격자', check: s.toggles.grid, act: 'toggle:grid' },
      { label: '이름표', check: s.toggles.labels, act: 'toggle:labels' },
      { label: '동선', check: s.toggles.path, act: 'toggle:path' },
      { label: '180° 축선', check: s.toggles.axis, act: 'toggle:axis' },
      { label: '스냅', check: s.toggles.snap, act: 'toggle:snap' },
      { label: '단축키 안내', act: 'help' },
    ],
  },
  add: {
    label: '추가',
    items: [
      { label: '인물', act: 'add:인물' },
      { label: '카메라', act: 'add:카메라' },
      { label: '소품', act: 'add:소품' },
    ],
  },
}))
const steps = [
  { n: 1, label: '① 탑뷰' },
  { n: 2, label: '② 프롬프트' },
  { n: 3, label: '③ PLAN' },
  { n: 4, label: '④ 사이드 패널' },
  { n: 5, label: '⑤ 내보내기' },
]
const railItems = [
  { key: 'shoot', label: '촬영', aria: '촬영 패널', icon: Camera },
  { key: 'add', label: '추가', aria: '오브젝트 추가 패널', icon: Plus },
  { key: 'check', label: '검사', aria: '연출 검사 패널', icon: ShieldCheck },
  { key: 'list', label: '목록', aria: '목록 · 검증', icon: ListTree },
]
const historyEntries = ['장면 만들기', '테이블 추가', '카메라 1 이동', '주인공 동선 수정', '렌즈 35mm 변경']
const shortcuts = [
  ['V', '기본 탐색'], ['H', '탐색'], ['G', '이동'], ['R', '회전'], ['S', '크기'],
  ['Space', '재생 / 일시정지'], ['← →', '이전 / 다음 프레임'],
  ['Ctrl+Z', '되돌리기'], ['Ctrl+Shift+Z', '다시 하기'], ['Del', '삭제'], ['?', '단축키 안내'],
]

// 재생 목업: playhead만 전진 (계산 로직 아님)
let timer = null
watch(() => s.playing, (playing) => {
  clearInterval(timer)
  if (!playing) return
  timer = setInterval(() => {
    s.playhead = Math.min(100, s.playhead + 0.7)
    if (s.playhead >= 100) s.playing = false
  }, 100)
})
onUnmounted(() => clearInterval(timer))

function openRailSection(key) {
  s.toggles.side = true
  s.railSec = key
  for (const k of Object.keys(s.openSec)) s.openSec[k] = k === key
}
function goStep(n) {
  s.step = n
  if (n === 1) { s.viewState = 'workbench'; s.stageView = '2d'; s.exportOpen = false }
  else if (n === 2) { s.viewState = 'start'; s.createStep = 2; s.exportOpen = false }
  else if (n === 3) { s.viewState = 'workbench'; s.exportOpen = false }
  else if (n === 4) { s.viewState = 'workbench'; s.exportOpen = false; openRailSection('list') }
  else if (n === 5) { s.viewState = 'workbench'; s.exportOpen = true }
}

function onClick(e) {
  const el = e.target.closest('[data-act]')
  if (!el) { if (s.menu) s.menu = null; return }
  const a = el.dataset.act
  const v = el.dataset.val
  if (a !== 'menu' && a !== 'menu-item') s.menu = null
  if (a === 'menu') s.menu = s.menu === v ? null : v
  else if (a === 'menu-item') { s.menu = null; runAction(v) }
  else runAction(a, v, el, e)
}
function runAction(a, v, el, e) {
  // 메뉴 항목 액션 접두사 파싱: view:2d / toggle:grid / add:인물
  const prefixed = a.match(/^(view|toggle|add):(.+)$/)
  if (prefixed) { a = prefixed[1]; v = prefixed[2] }
  if (a === 'open-oss') {
    // 오픈소스 고지 페이지(/legal/open-source)를 새 탭으로, 지금 언어를 이어서
    const lang = new URLSearchParams(location.search).get('lang')
    window.open(`/legal/open-source/${lang && lang !== 'ko' ? `?lang=${lang}` : ''}`, '_blank', 'noopener')
  }
  else if (a === 'go-list') { s.viewState = 'list'; s.exportOpen = false }
  else if (a === 'go-create') { s.viewState = 'start'; s.createStep = 0; s.step = 2; s.exportOpen = false }
  else if (a === 'go-space') { s.viewState = 'start'; s.createStep = 1; s.exportOpen = false }
  else if (a === 'go-export') { s.viewState = 'workbench'; s.exportOpen = true; s.step = 5 }
  else if (a === 'go-workbench') { s.viewState = 'workbench'; s.exportOpen = false; s.step = 3 }
  else if (a === 'save') { s.saved = true; toast.success('서버 라이브러리에 저장했어요 — 라이브러리에서 다시 열 수 있어요') }
  else if (a === 'help') s.helpOpen = true
  else if (a === 'step') goStep(Number(v))
  else if (a === 'edit-name') s.editingName = true
  else if (a === 'lang') toast('언어: 한국어 (KO) — 영문 전환은 목업이에요')
  else if (a === 'rail-sec') {
    if (props.device === 'pc' && v === 'add') s.addModal = 'add'
    else if (s.toggles.side && s.railSec === v && s.openSec[v]) s.toggles.side = false
    else openRailSection(v)
  }
  else if (a === 'history') { s.viewState = 'workbench'; s.historyOpen = !s.historyOpen }
  else if (a === 'history-close') s.historyOpen = false
  else if (a === 'history-pick') { s.historyIdx = Number(v); toast('되돌렸어요') }
  else if (a === 'export-close') { if (!el || e.target === el || el.dataset.val === 'btn') { s.exportOpen = false; s.step = 3 } }
  else if (a === 'view') { s.stageView = v; s.viewState = 'workbench' }
  else if (a === 'toggle') s.toggles[v] = !s.toggles[v]
  else if (a === 'add') {
    if (v === '카메라') {
      const n = Math.max(...s.cameras) + 1
      s.cameras.push(n); s.camera = n
      s.selected = { type: '카메라', name: `카메라 ${n}` }
    } else if (v === '인물') s.selected = { type: '인물', name: '주인공' }
    else s.selected = { type: '소품', name: '테이블' }
    s.inspectorOpen = true; s.viewState = 'workbench'; s.addModal = null
    if (v === '인물') { s.timelineOpen = true; s.dockTab = 'actor' }
    if (v === '카메라') { s.timelineOpen = true; s.dockTab = 'camera' }
    toast.success(`${v}을(를) 무대에 추가했어요`)
  }
  else if (a === 'project-open') {
    const p = s.projects.find((x) => x.id === Number(v))
    if (p?.flex && !flexLink.value) flexLink.value = { flexProjectId: 'flex-cafe-scene', blockingProjectId: 'blocking-cafe-scene', linkedAt: new Date().toISOString() }
    if (p) { s.projectName = p.title; s.viewState = 'workbench'; s.step = 3; s.exportOpen = false; toast.success(`'${p.title}' 무대로 바로 들어왔어요`) }
  }
  else if (a === 'project-delete') {
    s.projects = s.projects.filter((x) => x.id !== Number(v))
    toast.success('프로젝트를 삭제했어요')
  }
  else if (a === 'flex-cut') s.selectedCut = Number(v)
  else if (a === 'flex-reapply') s.reapplyOpen = true
  else if (a === 'flex-reapply-confirm') {
    s.reapplyOpen = false
    if (flexLink.value && flexNow.value) { flexLink.value = { ...flexLink.value, cuts: flexNow.value.map((c) => ({ ...c })), linkedAt: new Date().toISOString() }; saveFlexBlockingProjectLink(flexLink.value) } toast.success('컷 시간과 카메라 정보를 갱신했어요. 짜 둔 동선은 그대로예요') }
  else if (a === 'flex-camera') { bbLink.value.confirmed = true; toast.success(`Flex Board 컷 ${flexCuts.value.length}개에 카메라를 반영했어요`) }
  else if (a === 'project-new') { s.viewState = 'start'; s.createStep = 0; s.step = 2 }
  else if (a === 'create-step') s.createStep = Number(v)
  else if (a === 'space-card') {
    if (v === 'skip') { s.sample = ''; s.place = '빈 공간'; s.createStep = 2; toast.success('공간 없이 장면 프롬프트로 가요') }
    else if (v === 'json') { s.createStep = 1; s.showJson = true }
    else if (v === 'plan') { s.createStep = 1; toast('도면 이미지 선택 — 그림 생성은 장당 별도예요 · 목업이라 파일은 열지 않아요') }
    else s.drawPanel = !s.drawPanel
  }
  else if (a === 'draw-tool') toast(`${v} — 목업이에요`)
  else if (a === 'draw-json') { s.createStep = 1; s.showJson = true }
  else if (a === 'draw-apply') { s.place = '내 공간'; s.createStep = 2; toast.success('공간을 적용했어요 — 장면 프롬프트로 가요') }
  else if (a === 'sample') { s.sample = v; s.place = v; toast.success(`샘플 '${v}'을 골랐어요`) }
  else if (a === 'plan-image') toast('도면 이미지 선택 — 그림 생성은 장당 별도예요 · 목업이라 파일은 열지 않아요')
  else if (a === 'toggle-json') s.showJson = !s.showJson
  else if (a === 'json-apply') { toast.success('공간 JSON을 적용했어요'); s.createStep = 2 }
  else if (a === 'empty-space') { s.sample = ''; s.place = '빈 공간'; s.createStep = 2; toast.success('빈 공간으로 시작해요') }
  else if (a === 'example-fill') s.scenePrompt = '장면: 콘크리트 카페 / 겨울 오후, 창가 바와 왼쪽 카운터가 있는 따뜻한 카페\n인물: 예은, 진서, 서영\n0-10초: 예은은 2번 테이블 왼쪽 의자에 처음부터 앉아서 기다리고, 서영은 카운터 뒤에서 커피머신으로 커피를 내리고, 진서가 정문으로 들어와 서쪽 복도를 따라 북쪽 복도로 가서 카운터 앞에서 서영을 마주보고 주문한다\n카메라 1대: 카페 전체를 와이드로 촬영, 남쪽 바닥을 따라 천천히 아크로 이동하며 진서를 따라간다'
  else if (a === 'toggle-advanced') s.advanced = !s.advanced
  else if (a === 'ref-add') { s.refCount += 1; toast.success('레퍼런스 이미지를 추가했어요') }
  else if (a === 'make') {
    s.projectName = s.place || s.sample || '새 공간'
    s.viewState = 'workbench'; s.step = 3; s.saved = true
    toast.success('장면을 만들었어요 — AI 처음 실행 ✦100')
  }
  else if (a === 'add-modal') s.addModal = 'add'
  else if (a === 'motion-modal') s.addModal = 'motion'
  else if (a === 'motion-pick') s.motion = v
  else if (a === 'motion-apply') { s.addModal = null; s.selected = { type: '인물', name: '주인공' }; s.timelineOpen = true; s.dockTab = 'actor'; toast.success(`모션 '${s.motion}'을 적용했어요 — AI 처음 실행 ✦100 · 재생성 ✦50`) }
  else if (a === 'draw-path') { s.drawPath = !s.drawPath; s.toggles.path = true; toast(s.drawPath ? '동선 그리기 — 무대에서 배우 동선을 그어 주세요' : '동선 그리기를 마쳤어요') }
  else if (a === 'vibe-ai') { document.querySelector('.service-ai-fab')?.click() }
  else if (a === 'timeline-open') s.timelineOpen = true
  else if (a.startsWith('toast:')) toast(a.slice(6))
}
function onKeydown(e) {
  if (e.key === 'Escape') { s.menu = null; s.helpOpen = false; s.historyOpen = false; if (s.exportOpen) { s.exportOpen = false; s.step = 3 } }
  if (e.key === 'Enter' && e.target.dataset?.nameInput !== undefined) {
    s.editingName = false; s.saved = true
  }
}
let pressTimer = null
function onStagePointerDown(e) {
  if (e.target.closest('button, a, input, select, textarea, [data-act="select"]')) return
  clearTimeout(pressTimer)
  pressTimer = setTimeout(() => { s.addModal = 'add' }, 550)
}
function onStagePointerUp() { clearTimeout(pressTimer) }
function onFocusout(e) {
  if (e.target.dataset?.nameInput !== undefined) { s.editingName = false; s.saved = true }
}
</script>

<template>
  <div class="bb-ui relative flex min-h-0 flex-1 flex-col bg-(--x-panel) text-(--x-text)" @click="onClick" @keydown="onKeydown" @focusout="onFocusout">
    <!-- 보드 도구 막대: 헤더는 셸 헤더 하나만 (Cha 2026-12-17). 로고·언어는 셸 헤더 몫. -->
    <div data-board-toolbar role="toolbar" aria-label="블로킹 보드 도구" class="relative z-40 shrink-0 border-b border-(--x-border) bg-(--x-panel)">
      <div class="flex min-h-[54px] flex-wrap items-center gap-x-3 gap-y-1 px-3 py-1.5">

        <!-- 메뉴 파일/편집/보기/추가 -->
        <nav class="flex shrink-0 items-center gap-0.5" aria-label="블로킹 보드 메뉴">
          <div v-for="(menu, key) in { file: menus.file }" :key="key" class="relative">
            <button type="button" class="rounded-md px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctl, s.menu === key ? 'bg-(--x-chip) font-bold' : '']" aria-haspopup="menu" :aria-expanded="s.menu === key" data-act="menu" :data-val="key">{{ menu.label }}</button>
            <div v-if="s.menu === key" role="menu" :aria-label="menu.label" class="x-popover absolute left-0 top-full z-40 mt-1 w-56 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) p-1 shadow-[var(--x-shadow-pop)]">
              <button v-for="item in menu.items" :key="item.label" type="button" role="menuitem" class="flex w-full items-center gap-2 whitespace-nowrap rounded-md px-3 text-left text-(length:--x-text-sm) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:bg-(--x-hover)" :class="[isMo ? 'h-11' : 'h-8', item.check ? 'font-semibold text-(--x-brand)' : 'text-(--x-text)']" data-act="menu-item" :data-val="item.act">
                <Check v-if="item.check" :size="13" class="shrink-0" /><span v-else class="w-[13px] shrink-0" />{{ item.label }}
              </button>
            </div>
          </div>
        </nav>

        <div class="min-w-2 flex-1" />
        <span v-if="!isMo" class="shrink-0 text-(length:--x-text-xs) text-(--x-text-3)">폴더를 열면 자동 저장이 켜집니다</span>
        <a v-if="flexLink" :href="flexHref" :title="flexBadgeTitle" class="flex shrink-0 items-center rounded-full border border-(--x-brand)/45 bg-(--x-brand)/10 px-2.5 text-(length:--x-text-xs) font-bold text-(--x-brand) hover:bg-(--x-brand)/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-6'" data-flex-badge>Flex Board 연결</a>
        <span class="shrink-0 text-(length:--x-text-xs) font-semibold text-(--x-text-2)">프로젝트 없음</span>

        <button type="button" aria-label="도움말" title="도움말" class="flex shrink-0 items-center justify-center rounded-md border border-(--x-border) text-(length:--x-text-sm) font-bold text-(--x-text-2) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-8 w-8'" data-act="help">?</button>

      </div>
    </div>

    <!-- 뎁스: 프로젝트 → 공간/프롬프트 → 무대 (Cha 2026-12-16) -->
    <nav class="flex shrink-0 items-center gap-2 border-b border-(--x-border) px-4 py-2 text-(length:--x-text-xs)" aria-label="블로킹보드 단계">
      <button type="button" class="rounded-full px-3 font-bold" :class="[ctl, s.viewState === 'list' ? 'border border-(--x-brand) bg-(--x-brand)/10 text-(--x-brand)' : 'border border-(--x-border) text-(--x-text-3)']" :aria-current="s.viewState === 'list' ? 'step' : undefined" data-act="go-list">1 프로젝트</button>
      <span aria-hidden="true" class="text-(--x-text-3)">→</span>
      <button type="button" class="rounded-full px-3 font-bold" :class="[ctl, s.viewState === 'start' ? 'border border-(--x-brand) bg-(--x-brand)/10 text-(--x-brand)' : 'border border-(--x-border) text-(--x-text-3)']" :aria-current="s.viewState === 'start' ? 'step' : undefined" data-act="go-create">2 공간/프롬프트 (새 프로젝트)</button>
      <span aria-hidden="true" class="text-(--x-text-3)">→</span>
      <button type="button" class="rounded-full px-3 font-bold" :class="[ctl, s.viewState === 'workbench' ? 'border border-(--x-brand) bg-(--x-brand)/10 text-(--x-brand)' : 'border border-(--x-border) text-(--x-text-3)']" :aria-current="s.viewState === 'workbench' ? 'step' : undefined" data-act="go-workbench">3 무대</button>
      <a :href="flexHref" class="ml-1 flex items-center gap-2 rounded-full border border-(--x-border) px-3.5 font-bold text-(--x-text) hover:border-(--x-brand)" :class="ctl">플렉스 보드로 보내기</a>
      <a :href="videoHref" title="무대의 동선과 카메라를 참조로 영상 생성에 넘겨요" class="flex items-center gap-2 rounded-full bg-(--x-brand) px-3.5 font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) x-btn-primary" :class="ctl" data-act="to-video">영상으로 만들기</a>
    </nav>

    <!-- ===== view: list (프로젝트 목록) ===== -->
    <main v-if="s.viewState === 'list'" class="bb-grid-bg min-h-0 flex-1 overflow-y-auto px-4 py-5" aria-label="프로젝트 목록">
      <div class="mx-auto w-full max-w-245">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="m-0 flex items-center gap-2 text-(length:--x-text-xl) font-bold">내 프로젝트 <span class="rounded-full border border-(--x-brand) px-2 py-0.5 text-(length:--x-text-xs) font-bold text-(--x-brand)">베타</span></h2>
          <button type="button" class="flex items-center gap-2 rounded-md bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" :class="isMo ? 'h-11' : 'h-9'" data-act="project-new"><Plus :size="14" />새 프로젝트</button>
        </div>
        <label class="mt-4 flex items-center gap-2 rounded-md border border-(--x-border) bg-(--x-card-muted) px-3 focus-within:border-(--x-brand)">
          <Search :size="15" class="shrink-0 text-(--x-text-3)" />
          <input v-model="s.query" type="search" aria-label="프로젝트 찾기" placeholder="프로젝트 찾기" class="min-w-0 flex-1 bg-transparent text-(length:--x-text-sm) text-(--x-text) outline-none placeholder:text-(--x-text-3)" :class="isMo ? 'h-11' : 'h-9'">
        </label>

        <div v-if="filteredProjects.length" class="mt-4 grid gap-3" :class="isMo ? 'grid-cols-1' : isTa ? 'grid-cols-2' : 'grid-cols-3'">
          <article v-for="p in filteredProjects" :key="p.id" class="flex min-h-33 flex-col rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card) p-5">
            <div class="flex min-w-0 items-center gap-2"><button type="button" class="min-w-0 truncate text-left text-(length:--x-text-base) font-bold text-(--x-text) hover:text-(--x-brand)" data-act="project-open" :data-val="p.id">{{ p.title }}</button><XChip v-if="p.flex" active class="shrink-0 px-2 py-0.5 text-(length:--x-text-xs) font-bold" title="Flex Board 프로젝트와 1:1로 연결돼 있어요">Flex Board</XChip></div>
            <p class="m-0 mt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">{{ p.parts }}파트&nbsp;&nbsp;수정 {{ p.updated }}</p>
            <div class="mt-auto flex gap-2 pt-3">
              <button type="button" class="flex-1 rounded-md bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" :class="ctl" data-act="project-open" :data-val="p.id">열기</button>
              <button type="button" class="flex items-center gap-1 rounded-md border border-(--x-border) bg-transparent px-3 text-(length:--x-text-sm) text-(--x-error-soft) hover:bg-(--x-error-bg) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="project-delete" :data-val="p.id"><Trash2 :size="13" />삭제</button>
            </div>
          </article>
        </div>
        <div v-else class="mt-4 flex flex-col items-center gap-2 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) px-4 py-12 text-center">
          <p class="m-0 text-(length:--x-text-base) font-bold text-(--x-text)">{{ s.query ? '찾는 프로젝트가 없어요' : '아직 프로젝트가 없어요' }}</p>
          <p class="m-0 text-(length:--x-text-sm) text-(--x-text-3)">{{ s.query ? '다른 이름으로 찾아보거나 새 프로젝트를 만들어 보세요' : '새 프로젝트를 만들어 첫 장면을 시작해 보세요' }}</p>
          <button type="button" class="mt-2 flex items-center gap-2 rounded-md bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" :class="isMo ? 'h-11' : 'h-9'" data-act="project-new"><Plus :size="14" />새 프로젝트</button>
        </div>
      </div>
    </main>

    <!-- ===== view: start (새 장면 만들기 ①공간 ②프롬프트) ===== -->
    <main v-else-if="s.viewState === 'start'" class="min-h-0 flex-1 overflow-y-auto px-4 py-5" :class="s.createStep !== 1 ? 'bg-black' : ''" aria-label="새 장면 만들기">
      <div class="mx-auto w-full max-w-245">
        <h2 v-if="s.createStep === 1" class="m-0 text-(length:--x-text-xl) font-bold">새 장면 만들기</h2>
        <nav v-if="s.createStep === 1" class="mt-3 flex items-center gap-2 text-(length:--x-text-sm)" aria-label="만들기 단계">
          <button type="button" class="rounded-full px-3.5 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'h-11' : 'h-8', s.createStep === 1 ? 'bg-(--x-brand) text-(--x-on-brand)' : 'border border-(--x-border) text-(--x-text-3)']" :aria-current="s.createStep === 1 ? 'step' : undefined" data-act="create-step" data-val="1">① 공간</button>
          <span aria-hidden="true" class="text-(--x-text-3)">→</span>
          <button type="button" class="rounded-full px-3.5 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'h-11' : 'h-8', s.createStep === 2 ? 'bg-(--x-brand) text-(--x-on-brand)' : 'border border-(--x-border) text-(--x-text-3)']" :aria-current="s.createStep === 2 ? 'step' : undefined" data-act="create-step" data-val="2">② 프롬프트</button>
          <div class="flex-1" />
          <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="go-list">목록으로</button>
        </nav>

        <!-- ⓪ 공간 준비 (xconda-board zip 진입 게이트) -->
        <div v-if="s.createStep === 0" class="mt-10">
          <h3 class="m-0 flex items-center gap-2.5 text-(length:--x-text-xl) font-bold text-white"><span class="flex h-9 w-9 items-center justify-center rounded-lg border border-(--x-brand)/50 bg-(--x-brand)/10 text-(length:--x-text-base)">◣</span>공간 준비</h3>
          <p class="m-0 mt-2 text-(length:--x-text-sm) text-white/60">장면이 벌어질 방을 준비해요. 네 가지 중 편한 방법을 고르세요.</p>
          <div class="mt-4 grid gap-3" :class="isMo ? 'grid-cols-1' : isTa ? 'grid-cols-2' : 'grid-cols-4'">
            <button type="button" class="min-h-11 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) p-4 text-left hover:border-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" style="border:1px solid var(--x-chip);background:var(--x-card);border-radius:14px;min-height:128px" data-act="space-card" data-val="draw">
              <span class="block text-(length:--x-text-lg) text-(--x-brand-hover)">▭✎</span><span class="mt-2 block text-(length:--x-text-base) font-bold text-white">그려서 만들기</span>
              <span class="mt-1 block text-(length:--x-text-xs) leading-relaxed text-white/50">그림판처럼 판을 잡고 문·벽·가구·도형을 콕콕 찍어요</span>
            </button>
            <button type="button" class="min-h-11 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) p-4 text-left hover:border-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" style="border:1px solid var(--x-chip);background:var(--x-card);border-radius:14px;min-height:128px" data-act="space-card" data-val="plan">
              <span class="block text-(length:--x-text-lg) text-(--x-brand-hover)">▭〰</span><span class="mt-2 block text-(length:--x-text-base) font-bold text-white">도면 이미지 넣기</span>
              <span class="mt-1 block text-(length:--x-text-xs) leading-relaxed text-white/50">도면 사진을 밑그림으로 깔고 따라 그려요</span>
            </button>
            <button type="button" class="min-h-11 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) p-4 text-left hover:border-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" style="border:1px solid var(--x-chip);background:var(--x-card);border-radius:14px;min-height:128px" data-act="space-card" data-val="json">
              <span class="block text-(length:--x-text-lg) text-(--x-brand-hover)">&lt;/&gt;</span><span class="mt-2 block text-(length:--x-text-base) font-bold text-white">JSON 코드로 넣기</span>
              <span class="mt-1 block text-(length:--x-text-xs) leading-relaxed text-white/50">공간 JSON을 붙여넣거나 파일로 불러와요</span>
            </button>
            <button type="button" class="min-h-11 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) bg-(--x-elevated) p-4 text-left hover:border-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" style="border:1px solid var(--x-chip);background:var(--x-card);border-radius:14px;min-height:128px" data-act="space-card" data-val="skip">
              <span class="block text-(length:--x-text-lg) text-(--x-brand-hover)">»</span><span class="mt-2 block text-(length:--x-text-base) font-bold text-white">건너뛰기</span>
              <span class="mt-1 block text-(length:--x-text-xs) leading-relaxed text-white/50">공간 없이 바로 장면 프롬프트로</span>
            </button>
          </div>
        </div>


          <!-- 그려서 만들기 패널 -->
          <section v-if="s.drawPanel" class="mt-3 rounded-2xl border border-(--x-chip) bg-(--x-panel) p-4" aria-label="그려서 만들기">
            <div class="flex flex-wrap items-center gap-2">
              <h4 class="m-0 text-(length:--x-text-base) font-bold text-white">그려서 만들기</h4>
              <span class="flex-1" />
              <span class="text-(length:--x-text-xs) text-white/45">가구를 고른 뒤 판을 누르면 놓여요 · 방 크기는 오른쪽 아래 노란 점을 끌어요</span>
            </div>
            <label class="mt-3 flex items-center gap-2 text-(length:--x-text-xs) text-white/60">방 이름
              <input value="내 공간" aria-label="방 이름" class="h-9 w-32 rounded-md border border-white/15 bg-black/50 px-2.5 text-(length:--x-text-sm) font-semibold text-white outline-none">
            </label>
            <div class="mt-3 flex flex-wrap items-center gap-2">
              <button v-for="tool in ['▭ 문', '▭ 창문', '✎ 벽 긋기', '+ 책상', '+ 의자', '+ 나무', '+ 자동차', '+ 건물']" :key="tool" type="button" class="rounded-full border border-white/15 px-3 text-(length:--x-text-xs) font-semibold text-white/85 hover:border-(--x-brand) hover:text-(--x-brand-hover)" :class="isMo ? 'h-11' : 'h-8'" data-act="draw-tool" :data-val="tool">{{ tool }}</button>
              <span class="mx-1 text-(length:--x-text-xs) text-white/40">도형</span>
              <button type="button" class="rounded-full border border-white/15 px-3 text-(length:--x-text-xs) font-semibold text-white/85 hover:border-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-act="draw-tool" data-val="사각형">■ 사각형</button>
              <button type="button" class="rounded-full border border-white/15 px-3 text-(length:--x-text-xs) font-semibold text-white/85 hover:border-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-act="draw-tool" data-val="원기둥">● 원기둥</button>
            </div>
            <div class="relative mt-3 flex h-80 items-center justify-center overflow-hidden rounded-xl bg-black/60">
              <div class="relative h-65 w-[min(420px,80%)] border-4 border-(--x-disabled)" style="background:var(--x-bb-paper-100);background-image:linear-gradient(var(--x-bb-paper-300) 1px,transparent 1px),linear-gradient(90deg,var(--x-bb-paper-300) 1px,transparent 1px);background-size:52px 52px">
                <span class="absolute -top-6 left-1/2 -translate-x-1/2 text-(length:--x-text-xs) text-white/50">8 m</span>
                <span class="absolute -left-7 top-1/2 -translate-y-1/2 -rotate-90 text-(length:--x-text-xs) text-white/50">6 m</span>
                <span aria-hidden="true" class="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 bg-(--x-brand)" />
              </div>
            </div>
            <div class="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" class="rounded-lg bg-white/10 px-3 text-(length:--x-text-sm) font-bold text-white hover:bg-white/15" :class="isMo ? 'h-11' : 'h-9'" data-act="draw-tool" data-val="돌리기">⟳ 돌리기 (R)</button>
              <button type="button" class="rounded-lg bg-white/10 px-3 text-(length:--x-text-sm) font-bold text-white hover:bg-white/15" :class="isMo ? 'h-11' : 'h-9'" data-act="draw-tool" data-val="지우기">🗑 지우기 (Del)</button>
              <button type="button" class="rounded-lg bg-white/10 px-3 text-(length:--x-text-sm) font-bold text-white hover:bg-white/15" :class="isMo ? 'h-11' : 'h-9'" data-act="draw-tool" data-val="전부 비우기">전부 비우기</button>
              <select aria-label="예시로 채우기" class="rounded-lg bg-white/10 px-2.5 text-(length:--x-text-xs) font-semibold text-white outline-none" :class="isMo ? 'h-11' : 'h-9'"><option>예시로 채우기…</option><option>카페</option><option>오피스</option></select>
              <span class="flex-1" />
              <button type="button" class="rounded-lg bg-white/10 px-3 text-(length:--x-text-sm) font-bold text-white hover:bg-white/15" :class="isMo ? 'h-11' : 'h-9'" data-act="draw-json">{ } JSON으로 보기</button>
              <button type="button" class="bb-fill-brand rounded-lg bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-black" :class="isMo ? 'h-11' : 'h-9'" data-act="draw-apply">이 공간 적용</button>
            </div>
          </section>

        <!-- ① 공간 -->
        <div v-else-if="s.createStep === 1" class="mt-4 grid gap-4" :class="isMo ? 'grid-cols-1' : 'grid-cols-2'">
          <section class="rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card) p-5" aria-label="공간 설정">
            <h3 class="m-0 text-(length:--x-text-base) font-bold">공간</h3>
            <button type="button" class="mt-3 flex w-full flex-col items-center gap-2 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) bg-transparent px-4 py-5 text-(length:--x-text-sm) font-bold text-(--x-text-2) hover:border-(--x-brand) hover:text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" data-act="plan-image">
              도면 이미지 선택
              <span class="text-(length:--x-text-xs) font-normal text-(--x-text-3)">그림 생성은 장당 별도 · 도면·현장 사진을 밑그림으로 깔아요</span>
            </button>
            <p class="m-0 mt-4 text-(length:--x-text-xs) font-semibold text-(--x-text-3)">샘플 공간</p>
            <div class="mt-1.5 flex flex-wrap gap-2" role="radiogroup" aria-label="샘플 공간">
              <button v-for="sample in ['오피스', '한옥 마당', '골목']" :key="sample" type="button" role="radio" :aria-checked="s.sample === sample" class="rounded-full border px-3.5 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctl, s.sample === sample ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) text-(--x-text-3) hover:text-(--x-text)']" data-act="sample" :data-val="sample">{{ sample }}</button>
            </div>
            <div class="mt-4 grid grid-cols-3 gap-2">
              <label class="col-span-3 text-(length:--x-text-xs) font-semibold text-(--x-text-3)">장소
                <input v-model="s.place" aria-label="장소" placeholder="예: 오피스" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-(length:--x-text-sm) text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)" :class="ctl">
              </label>
              <label class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">가로 (m)
                <input v-model.number="s.roomW" type="number" min="1" aria-label="가로 미터" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-(length:--x-text-sm) text-(--x-text) outline-none focus:border-(--x-brand)" :class="ctl">
              </label>
              <label class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">세로 (m)
                <input v-model.number="s.roomD" type="number" min="1" aria-label="세로 미터" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-(length:--x-text-sm) text-(--x-text) outline-none focus:border-(--x-brand)" :class="ctl">
              </label>
              <label class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">높이 (m)
                <input v-model.number="s.roomH" type="number" min="1" step="0.1" aria-label="높이 미터" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-(length:--x-text-sm) text-(--x-text) outline-none focus:border-(--x-brand)" :class="ctl">
              </label>
            </div>
            <div class="mt-4 flex flex-wrap gap-2">
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" :aria-expanded="s.showJson" data-act="toggle-json">공간 JSON</button>
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="empty-space">빈 공간으로 시작</button>
              <div class="flex-1" />
              <button type="button" class="rounded-md bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" :class="isMo ? 'h-11' : 'h-9'" data-act="create-step" data-val="2">다음 · 프롬프트 →</button>
            </div>
            <div v-if="s.showJson" class="mt-3">
              <label class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)" for="bb-space-json">공간 JSON 붙여넣기</label>
              <textarea id="bb-space-json" v-model="s.spaceJson" rows="3" class="mt-1.5 w-full resize-y rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-3 font-mono text-(length:--x-text-xs) text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)" placeholder='{"room": {"w": 8, "d": 6}}' />
              <button type="button" class="mt-2 rounded-md bg-(--x-brand) px-3 text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" :class="ctl" data-act="json-apply">JSON 적용</button>
            </div>
          </section>

          <section class="rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card) p-5" aria-label="공간 미리보기">
            <h3 class="m-0 text-(length:--x-text-base) font-bold">공간 미리보기</h3>
            <p class="m-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">{{ s.place || s.sample || '빈 공간' }} · {{ s.roomW }}m × {{ s.roomD }}m</p>
            <svg viewBox="0 0 480 320" class="mt-3 w-full rounded-md border border-(--x-border) bg-(--x-bg)" role="img" aria-label="공간 미리보기 평면도">
              <rect x="50" y="40" width="380" height="240" fill="var(--x-panel)" stroke="var(--x-border-strong)" stroke-width="5" />
              <g stroke="var(--x-link)" stroke-width="2"><line x1="140" y1="36" x2="240" y2="36" /><line x1="140" y1="44" x2="240" y2="44" /></g>
              <rect x="320" y="272" width="56" height="12" fill="var(--x-bg)" />
              <path d="M320 280 A56 56 0 0 1 376 224" fill="none" stroke="var(--x-text-3)" stroke-dasharray="4 4" />
              <rect x="195" y="140" width="90" height="38" rx="4" fill="var(--x-chip)" stroke="var(--x-border-strong)" />
              <rect x="75" y="110" width="70" height="48" rx="5" fill="var(--x-chip)" stroke="var(--x-border-strong)" />
              <circle cx="150" cy="230" r="13" fill="var(--x-brand)" />
              <text x="150" y="235" text-anchor="middle" font-size="12" font-weight="bold" fill="var(--x-on-brand)">A</text>
              <circle cx="255" cy="125" r="13" fill="var(--x-text)" />
              <text x="255" y="130" text-anchor="middle" font-size="12" font-weight="bold" fill="var(--x-on-brand)">B</text>
              <polygon points="395,255 270,110 340,95" fill="var(--x-brand)" opacity="0.13" />
              <rect x="381" y="244" width="28" height="20" rx="3" fill="var(--x-card-muted)" stroke="var(--x-brand)" stroke-width="2" />
              <text x="395" y="258" text-anchor="middle" font-size="12" font-weight="bold" fill="var(--x-brand)">1</text>
              <g font-size="12" fill="var(--x-text-2)">
                <text x="240" y="163" text-anchor="middle">테이블</text>
                <text x="110" y="180" text-anchor="middle">소파</text>
                <text x="190" y="30" text-anchor="middle">창</text>
                <text x="348" y="302" text-anchor="middle">문</text>
              </g>
            </svg>
          </section>
        </div>

        <!-- ② 장면 프롬프트 (실제 화면 기준) -->
        <section v-else-if="s.createStep === 2" class="mt-6" aria-label="장면 프롬프트">
          <button type="button" class="rounded-lg bg-white/10 px-3 text-(length:--x-text-sm) font-bold text-white hover:bg-white/15" :class="isMo ? 'h-11' : 'h-9'" data-act="create-step" data-val="0">← 공간 준비로 돌아가기</button>
          <div class="mt-3 rounded-2xl border border-(--x-brand)/40 bg-(--x-panel) p-5">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="text-(length:--x-text-lg) font-extrabold text-white">장면 프롬프트</span>
              <span class="rounded-full border border-(--x-brand)/60 px-3 py-1 text-(length:--x-text-xs) font-semibold text-(--x-brand-hover)">입력 도움말</span>
            </div>
            <button type="button" class="mt-3.5 rounded-full border border-white/20 px-3.5 text-(length:--x-text-sm) font-semibold text-white hover:border-(--x-brand) hover:text-(--x-brand-hover)" :class="ctl" data-act="example-fill">✓ 3명 장면 프롬프트</button>
            <textarea id="bb-scene-prompt" v-model="s.scenePrompt" rows="7" aria-label="장면 프롬프트 입력" class="mt-3 w-full resize-y rounded-xl border border-white/15 bg-black/50 p-4 text-(length:--x-text-base) font-semibold leading-[1.9] text-white outline-none placeholder:text-white/40 focus:border-(--x-brand)" placeholder="장면: 콘크리트 카페 / 겨울 오후, 창가 바와 왼쪽 카운터가 있는 따뜻한 카페&#10;인물: 예은, 진서, 서영&#10;0-10초: 예은은 2번 테이블 왼쪽 의자에 처음부터 앉아서 기다리고, 서영은 카운터 뒤에서 커피머신으로 커피를 내리고, 진서가 정문으로 들어와 서쪽 복도를 따라 북쪽 복도로 가서 카운터 앞에서 서영을 마주보고 주문한다&#10;카메라 1대: 카페 전체를 와이드로 촬영, 남쪽 바닥을 따라 천천히 아크로 이동하며 진서를 따라간다" />
            <div class="mt-3 border-t border-dashed border-white/15 pt-3 text-(length:--x-text-sm) leading-[1.9] text-white/55" aria-label="미리보기">
              <p class="m-0">미리보기 — 아래 ✦ 1-Click 을 눌러야 반영됩니다:</p>
              <p class="m-0">· 장소: 카페</p>
              <p class="m-0">· 인물 3명: 예은(정지), 진서(정지), 서영(정지)</p>
              <p class="m-0">· 소품 5개: 커피머신, 테이블, 카운터, 의자, 창문</p>
              <p class="m-0">· 카메라 1대: CAM 1 · arc(left) · 와이드/아이레벨 · 예은 팔로우</p>
              <p class="m-0 truncate">· 비트 1개 (총 10.0초): 0~10초 · 예은은 2번 테이블 왼쪽 의자에 처음부터 앉아서 기다리고, 서영은 카운터 뒤에서 커피머신으로 커피를 내리고, 진서가 정문으로 들어와 서쪽 복도를…</p>
            </div>
            <button type="button" class="mt-4 w-full rounded-xl text-(length:--x-text-base) font-bold" style="background:var(--x-brand);color:var(--x-black)" :class="isMo ? 'h-12' : 'h-12'" data-act="make">장면 만들기 · 처음 ✦100 · 재생성 ✦50</button>
            <p class="m-0 mt-3 rounded-lg border border-(--x-brand)/25 bg-(--x-brand)/5 px-3.5 py-2.5 text-(length:--x-text-xs) text-white/60">⚠ 다시 배치하면 현재 장면은 <strong class="text-(--x-brand-hover)">새로 분석</strong>됩니다. 기존 장면에 이어 붙이지 않습니다. 되돌리기 Ctrl+Z</p>
          </div>
        </section>
      </div>
    </main>

    <!-- ===== view: workbench (작업공간 — 실제 화면 기준: 무대 전체, 레일·패널 없음) ===== -->
    <template v-else>
      <section v-if="flexLink" class="flex shrink-0 flex-wrap items-center gap-2 border-b border-(--x-border) bg-(--x-card-muted) px-4 py-2" aria-label="Flex Board 연결" data-flex-strip>
        <div class="flex min-w-50 flex-1 gap-1" role="listbox" aria-label="Flex Board 컷 목록" :title="`${flexCuts.length}컷 · ${flexTotal.toFixed(1)}초`">
          <button v-for="(c, i) in flexCuts" :key="c.id" type="button" role="option" :aria-selected="s.selectedCut === i + 1" :title="`CUT ${i + 1} · ${c.sec.toFixed(1)}초`" class="flex min-w-0 items-center justify-center gap-1 truncate rounded-sm border px-1 text-(length:--x-text-xs) tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :style="{ flexGrow: c.sec }" :class="[ctl, s.selectedCut === i + 1 ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card) text-(--x-text-3) hover:text-(--x-text)']" data-act="flex-cut" :data-val="i + 1">CUT {{ i + 1 }}</button>
        </div>
        <button v-if="flexChanged" type="button" title="Flex Board에서 바뀐 컷 시간과 카메라 정보만 가져와요. 짜 둔 동선은 그대로예요" class="shrink-0 whitespace-nowrap rounded-md border border-(--x-border) px-3 text-(length:--x-text-sm) font-semibold text-(--x-text) hover:border-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="flex-reapply">플렉스 내용 다시 반영</button>
        <button type="button" title="무대에서 정한 카메라를 Flex Board 컷에 넣어요" class="shrink-0 whitespace-nowrap rounded-md border border-(--x-border) px-3 text-(length:--x-text-sm) font-semibold text-(--x-text) hover:border-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="flex-camera">플렉스에 카메라 반영</button>
      </section>
      <main class="relative flex min-h-0 flex-1 flex-col" aria-label="무대" @pointerdown="onStagePointerDown" @pointerup="onStagePointerUp" @pointerleave="onStagePointerUp">
        <BbStage :device="device" :s="s" />
      </main>
      <aside v-if="s.historyOpen" class="absolute z-40 w-70 max-w-[86%] rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated)/97 p-2 shadow-[var(--x-shadow-pop)]" :class="isMo ? 'left-2 top-14' : 'left-3 top-16'" aria-label="되돌리기 기록">
        <div class="flex items-center justify-between gap-2 px-1">
          <h3 class="m-0 flex items-center gap-2 text-(length:--x-text-sm) font-bold text-(--x-text)"><History :size="14" class="text-(--x-brand)" />히스토리</h3>
          <button type="button" aria-label="닫기" class="flex shrink-0 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-7 w-7'" data-act="history-close"><X :size="14" /></button>
        </div>
        <div class="mt-1 flex flex-col" role="listbox" aria-label="히스토리 목록">
          <button v-for="(entry, i) in historyEntries" :key="entry" type="button" role="option" :aria-selected="s.historyIdx === i" class="flex items-center gap-2 rounded-md px-3 text-left text-(length:--x-text-sm) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'h-11' : 'h-8', s.historyIdx === i ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text) hover:bg-(--x-chip)']" data-act="history-pick" :data-val="i">{{ entry }}</button>
        </div>
      </aside>

      <!-- 하단 상태바: 단축키 힌트 -->
      <XFooter variant="plain" class="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-t border-(--x-border) bg-(--x-panel) px-3 py-1.5 text-(length:--x-text-xs) text-(--x-text-3)" aria-label="단축키 힌트">
        <span class="flex items-center gap-1"><Check :size="11" class="text-(--x-success)" />{{ s.saved ? '저장됨 · 방금' : '저장 중' }}</span>
        <span>선택: {{ s.selected.name }}</span>
        <span v-if="!isMo">보기: {{ s.stageView === '2d' ? '도면' : s.stageView === '3d' ? '무대' : '분할' }}</span>
        <span v-if="!isMo && !isTa">180° 축선 정상</span>
        <div class="flex-1" />
        <span v-for="[key, label] in shortcuts.slice(0, isMo ? 3 : 7)" :key="key" class="flex items-center gap-1">
          <kbd class="rounded-sm border border-(--x-border-strong) bg-(--x-chip) px-1.5 py-0.5 font-mono text-(length:--x-text-xs) leading-none text-(--x-text-2)">{{ key }}</kbd>{{ label }}
        </span>
      </XFooter>
    </template>


    <!-- 추가 모달 (왼쪽 추가 버튼·무대 빈 공간 길게 누르기) / 인물=모션 모달 -->
    <XModal v-if="s.addModal === 'motion'" class="z-50" :title="s.addModal === 'motion' ? '인물 모션' : '무대에 추가'" @close="s.addModal = null">
      <template v-if="s.addModal === 'add'">
        <p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">카메라·소품·인물을 골라 무대에 넣어요</p>
        <div class="mt-4 grid grid-cols-3 gap-2">
          <button type="button" class="flex h-20 flex-col items-center justify-center gap-2 rounded-(--x-radius-md) border border-(--x-border) text-(length:--x-text-sm) font-bold hover:border-(--x-brand) hover:text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" data-act="add" data-val="카메라"><Camera :size="20" />카메라</button>
          <button type="button" class="flex h-20 flex-col items-center justify-center gap-2 rounded-(--x-radius-md) border border-(--x-border) text-(length:--x-text-sm) font-bold hover:border-(--x-brand) hover:text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" data-act="add" data-val="소품"><Plus :size="20" />소품</button>
          <button type="button" class="flex h-20 flex-col items-center justify-center gap-2 rounded-(--x-radius-md) border border-(--x-border) text-(length:--x-text-sm) font-bold hover:border-(--x-brand) hover:text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" data-act="motion-modal"><Sparkles :size="20" />인물</button>
        </div>
      </template>
      <template v-else>
        <p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">인물을 넣고 모션을 지정해요 · AI 처음 <strong class="text-(--x-brand)">✦100</strong> · 재생성 <strong class="text-(--x-brand)">✦50</strong></p>
        <div class="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="모션 선택">
          <button v-for="m in ['걷기', '앉기', '일어서기', '돌아보기', '손 흔들기', '뛰기']" :key="m" type="button" role="radio" :aria-checked="s.motion === m" class="h-9 rounded-full border px-3.5 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="s.motion === m ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) text-(--x-text-3) hover:text-(--x-text)'" data-act="motion-pick" :data-val="m">{{ m }}</button>
        </div>
        <button type="button" class="mt-5 h-11 w-full rounded-md bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" data-act="motion-apply">인물 추가하고 모션 적용 · ✦100</button>
      </template>
    </XModal>

    <!-- 내보내기 서랍 — 영상 툴로 보내기 없음 (Cha 2026-12-17, Vibe 다듬기로 보내기만 유지) -->
    <div v-if="s.exportOpen" class="absolute inset-0 z-40 bg-(--x-panel)" role="dialog" aria-modal="true" aria-label="내보내기">
      <BbExportPanel :device="props.device" :s="s" />
    </div>

    <!-- 도움말 / 단축키 안내 -->
    <XModal v-if="s.reapplyOpen" class="z-50" size="sm" role="alertdialog" title="플렉스 내용을 다시 반영할까요?" @close="s.reapplyOpen = false">
      <p class="m-0 text-(length:--x-text-sm) text-(--x-text-3)">컷 시간·카메라 정보만 갱신하고, 짜 둔 동선은 그대로 둬요.</p>
      <div class="mt-4 flex justify-end gap-2">
        <XButton variant="outline" class="h-10 whitespace-nowrap" @click="s.reapplyOpen = false">취소</XButton>
        <XButton class="h-10 whitespace-nowrap font-bold" data-act="flex-reapply-confirm">다시 반영</XButton>
      </div>
    </XModal>
    <XModal v-if="s.helpOpen" class="z-50" title="도움말 · 단축키 안내" @close="s.helpOpen = false">
      <p class="m-0 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">① 탑뷰에서 공간을 잡고 ② 프롬프트로 장면을 만들고 ③ PLAN에서 동선·카메라를 다듬은 뒤 ④ 사이드 패널에서 검사하고 ⑤ 내보내기로 영문 프롬프트와 무빙 영상을 받아 가세요.</p>
      <table class="mt-4 w-full border-collapse text-left text-(length:--x-text-sm)">
        <tbody>
          <tr v-for="[key, label] in shortcuts" :key="key" class="border-b border-(--x-border)">
            <td class="py-2 pr-3"><kbd class="rounded-sm border border-(--x-border-strong) bg-(--x-chip) px-1.5 py-0.5 font-mono text-(length:--x-text-xs) text-(--x-text)">{{ key }}</kbd></td>
            <td class="py-2 text-(--x-text-soft)">{{ label }}</td>
          </tr>
        </tbody>
      </table>
    </XModal>
  </div>
</template>

<style>
.bb-ui select { line-height: 1.25; padding-top: 0; padding-bottom: 0; }
.bb-grid-bg { background-image: linear-gradient(var(--x-chip) 1px, transparent 1px), linear-gradient(90deg, var(--x-chip) 1px, transparent 1px); background-size: 44px 44px; }
</style>
