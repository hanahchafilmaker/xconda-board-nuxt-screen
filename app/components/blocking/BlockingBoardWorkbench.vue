<!-- Blocking Board 워크벤치 — 운영레포(Cubeberry-Xconda/xconda-fullstack blocking-board.vue + bb/) UI 구조 재구현.
     view 3종(list 프로젝트 목록 / start 새 장면 만들기 / workbench 작업공간), 내보내기는 작업공간 위 서랍(BbExportDrawer 형태).
     왼쪽 아이콘 레일(BbSideRail 형태: 촬영/오브젝트 추가/연출 검사/목록·검증 + 히스토리/홈) + 아코디언(BbSideAccordion 형태).
     상단바 54px + 안내 띠 28px, 메뉴 파일/편집/보기/추가, 단계 내비 ①탑뷰→②프롬프트→③PLAN→④사이드 패널→⑤내보내기.
     목업 상호작용만, 계산 로직 복사 없음. @click은 루트 위임 1개(자식 컴포넌트도 각 1개). -->
<script setup>
import { computed, onUnmounted, reactive, watch } from 'vue'
import { Camera, Check, FolderPlus, History, House, ListTree, Plus, Search, ShieldCheck, Trash2, X } from '@lucide/vue'
import { toast } from 'vue-sonner'
import BbSidePanel from './BbSidePanel.vue'
import BbStage from './BbStage.vue'
import BbTimeline from './BbTimeline.vue'
import BbExportPanel from './BbExportPanel.vue'

const props = defineProps({ device: { type: String, default: 'pc' } })
const isMo = computed(() => props.device === 'mo')
const isTa = computed(() => props.device === 'ta')
const ctl = computed(() => (isMo.value ? 'h-11' : 'h-8'))
const homeHref = computed(() => (props.device === 'ta' ? '#screen-ta-03' : props.device === 'mo' ? '#mo-03' : '#screen-03'))

const s = reactive({
  viewState: 'workbench', // list | start | workbench (운영 view 3종)
  exportOpen: false, // 내보내기 서랍 (별도 화면 아님)
  historyOpen: false,
  historyIdx: 3,
  shotListOpen: false,
  menu: null,
  step: 3,
  projectName: '새 공간',
  editingName: false,
  saved: true,
  helpOpen: false,
  // 만들기 폼
  createStep: 1,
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
  toggles: { grid: true, labels: true, path: true, axis: true, snap: true, sight: true, side: true },
  selected: { type: '인물', name: '주인공' },
  inspectorOpen: true,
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
  dockTab: 'cuts',
  detail: true,
  selectedCut: 3,
  // 프로젝트 목록
  query: '',
  projects: [
    { id: 1, title: '0과 사무실 — 아침', parts: 1, updated: '2026-12-13 16:20' },
    { id: 2, title: '새 공간', parts: 1, updated: '2026-12-13 14:19' },
    { id: 3, title: '새 공간', parts: 1, updated: '2026-10-30 15:53' },
    { id: 4, title: '새 공간', parts: 15, updated: '2026-10-28 13:41' },
  ],
})
const filteredProjects = computed(() =>
  s.projects.filter((p) => p.title.includes(s.query.trim())),
)

const menus = computed(() => ({
  file: {
    label: '파일',
    items: [
      { label: '새 씬 · 프롬프트', act: 'go-create' },
      { label: '프롬프트 / 씬 불러오기', act: 'toast:프롬프트 / 씬 불러오기 — 목업이라 파일은 열지 않아요' },
      { label: '저장', act: 'save' },
      { label: '내보내기', act: 'go-export' },
      { label: '목록으로', act: 'go-list' },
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
  if (a === 'go-list') { s.viewState = 'list'; s.exportOpen = false }
  else if (a === 'go-create') { s.viewState = 'start'; s.createStep = 1; s.step = 2; s.exportOpen = false }
  else if (a === 'go-space') { s.viewState = 'start'; s.createStep = 1; s.exportOpen = false }
  else if (a === 'go-export') { s.viewState = 'workbench'; s.exportOpen = true; s.step = 5 }
  else if (a === 'go-workbench') { s.viewState = 'workbench'; s.exportOpen = false; s.step = 3 }
  else if (a === 'save') { s.saved = true; toast.success('저장했어요') }
  else if (a === 'help') s.helpOpen = true
  else if (a === 'help-close') { if (!el || e.target === el || el.dataset.val === 'btn') s.helpOpen = false }
  else if (a === 'step') goStep(Number(v))
  else if (a === 'edit-name') s.editingName = true
  else if (a === 'lang') toast('언어: 한국어 (KO) — 영문 전환은 목업이에요')
  else if (a === 'rail-sec') {
    if (s.toggles.side && s.railSec === v && s.openSec[v]) s.toggles.side = false
    else openRailSection(v)
  }
  else if (a === 'history') { s.viewState = 'workbench'; s.historyOpen = !s.historyOpen }
  else if (a === 'history-close') s.historyOpen = false
  else if (a === 'history-pick') { s.historyIdx = Number(v); toast('되돌렸어요') }
  else if (a === 'export-close') { if (!el || e.target === el || el.dataset.val === 'btn') { s.exportOpen = false; s.step = 3 } }
  else if (a === 'rail-home') { s.viewState = 'list'; s.exportOpen = false }
  else if (a === 'view') { s.stageView = v; s.viewState = 'workbench' }
  else if (a === 'toggle') s.toggles[v] = !s.toggles[v]
  else if (a === 'add') {
    if (v === '카메라') {
      const n = Math.max(...s.cameras) + 1
      s.cameras.push(n); s.camera = n
      s.selected = { type: '카메라', name: `카메라 ${n}` }
    } else if (v === '인물') s.selected = { type: '인물', name: '주인공' }
    else s.selected = { type: '소품', name: '테이블' }
    s.inspectorOpen = true; s.viewState = 'workbench'
    toast.success(`${v}을(를) 무대에 추가했어요`)
  }
  else if (a === 'project-open') {
    const p = s.projects.find((x) => x.id === Number(v))
    if (p) { s.projectName = p.title; s.viewState = 'workbench'; s.step = 3; toast.success(`'${p.title}'을 열었어요`) }
  }
  else if (a === 'project-delete') {
    s.projects = s.projects.filter((x) => x.id !== Number(v))
    toast.success('프로젝트를 삭제했어요')
  }
  else if (a === 'project-new') { s.viewState = 'start'; s.createStep = 1; s.step = 2 }
  else if (a === 'create-step') s.createStep = Number(v)
  else if (a === 'sample') { s.sample = v; s.place = v; toast.success(`샘플 '${v}'을 골랐어요`) }
  else if (a === 'plan-image') toast('도면 이미지 선택 — 이미지→공간 ✦15 · 목업이라 파일은 열지 않아요')
  else if (a === 'toggle-json') s.showJson = !s.showJson
  else if (a === 'json-apply') { toast.success('공간 JSON을 적용했어요'); s.createStep = 2 }
  else if (a === 'empty-space') { s.sample = ''; s.place = '빈 공간'; s.createStep = 2; toast.success('빈 공간으로 시작해요') }
  else if (a === 'example-fill') s.scenePrompt = '카페 / 민수, 지현이 있다 / 0~3초: 민수가 일어난다 / 3~6초: 지현이 문 쪽을 본다 / 카메라 1대: 정면에서 촬영'
  else if (a === 'toggle-advanced') s.advanced = !s.advanced
  else if (a === 'ref-add') { s.refCount += 1; toast.success('레퍼런스 이미지를 추가했어요') }
  else if (a === 'make') {
    s.projectName = s.place || s.sample || '새 공간'
    s.viewState = 'workbench'; s.step = 3; s.saved = true
    toast.success('장면을 만들었어요 — 장면 초안 ✦40')
  }
  else if (a.startsWith('toast:')) toast(a.slice(6))
}
function onKeydown(e) {
  if (e.key === 'Escape') { s.menu = null; s.helpOpen = false; s.historyOpen = false; if (s.exportOpen) { s.exportOpen = false; s.step = 3 } }
  if (e.key === 'Enter' && e.target.dataset?.nameInput !== undefined) {
    s.editingName = false; s.saved = true
  }
}
function onFocusout(e) {
  if (e.target.dataset?.nameInput !== undefined) { s.editingName = false; s.saved = true }
}
</script>

<template>
  <div class="bb-ui relative flex min-h-0 flex-1 flex-col bg-(--x-panel) text-(--x-text)" @click="onClick" @keydown="onKeydown" @focusout="onFocusout">
    <!-- ===== 상단바 54px ===== -->
    <header class="relative z-30 shrink-0 border-b border-(--x-border) bg-(--x-panel)">
      <div class="flex min-h-[54px] flex-wrap items-center gap-x-3 gap-y-1 px-3 py-1.5">
        <a :href="homeHref" aria-label="Xconda 홈" class="flex shrink-0 items-center">
          <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" width="113" height="24" class="h-6 w-[113px] max-w-[132px] object-cover" :class="isMo ? 'h-5 w-[94px]' : ''">
        </a>
        <span class="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-bold text-(--x-text)">
          XCONDA
          <span class="rounded-full bg-(--x-brand) px-1.5 py-0.5 text-[12px] font-bold leading-none text-(--x-on-brand)">베타</span>
        </span>

        <!-- 메뉴 파일/편집/보기/추가 -->
        <nav class="flex shrink-0 items-center gap-0.5" aria-label="블로킹 보드 메뉴">
          <div v-for="(menu, key) in menus" :key="key" class="relative">
            <button type="button" class="rounded-md px-2.5 text-[13px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctl, s.menu === key ? 'bg-(--x-chip) font-bold' : '']" aria-haspopup="menu" :aria-expanded="s.menu === key" data-act="menu" :data-val="key">{{ menu.label }}</button>
            <div v-if="s.menu === key" role="menu" :aria-label="menu.label" class="x-popover absolute left-0 top-full z-40 mt-1 w-56 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) p-1 shadow-[var(--x-shadow-pop)]">
              <button v-for="item in menu.items" :key="item.label" type="button" role="menuitem" class="flex w-full items-center gap-2 whitespace-nowrap rounded-md px-2 text-left text-[13px] hover:bg-(--x-hover) focus-visible:outline-none focus-visible:bg-(--x-hover)" :class="[isMo ? 'h-11' : 'h-8', item.check ? 'font-semibold text-(--x-brand)' : 'text-(--x-text)']" data-act="menu-item" :data-val="item.act">
                <Check v-if="item.check" :size="13" class="shrink-0" /><span v-else class="w-[13px] shrink-0" />{{ item.label }}
              </button>
            </div>
          </div>
        </nav>

        <div class="min-w-2 flex-1" />

        <!-- 프로젝트 이름 인라인 편집 + 저장됨 -->
        <input v-if="s.editingName" v-model="s.projectName" data-name-input aria-label="프로젝트 이름" class="w-36 rounded-md border border-(--x-brand) bg-(--x-card-muted) px-2 text-[13px] text-(--x-text) outline-none" :class="ctl">
        <button v-else type="button" title="프로젝트 이름 바꾸기" class="max-w-[180px] truncate rounded-md px-2 text-[13px] font-semibold text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="edit-name">{{ s.projectName }}</button>
        <span class="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-(--x-border) px-2 py-0.5 text-[12px] text-(--x-text-3)">
          <i class="h-1.5 w-1.5 rounded-full bg-(--x-success)" aria-hidden="true" />{{ s.saved ? '저장됨 · 방금' : '저장 중' }}
        </span>
        <button type="button" aria-label="도움말" title="도움말" class="flex shrink-0 items-center justify-center rounded-full border border-(--x-border) text-[13px] font-bold text-(--x-text-2) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-8 w-8'" data-act="help">?</button>

        <!-- 단계 내비 -->
        <nav class="flex shrink-0 items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" :class="isTa || isMo ? 'order-last w-full pb-1' : ''" aria-label="단계">
          <template v-for="(st, i) in steps" :key="st.n">
            <span v-if="i" aria-hidden="true" class="text-(--x-text-3)">→</span>
            <button type="button" class="flex shrink-0 items-center whitespace-nowrap rounded-full px-3 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctl, s.step === st.n ? 'bg-(--x-brand) font-bold text-(--x-on-brand)' : 'text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)']" :aria-current="s.step === st.n ? 'step' : undefined" data-act="step" :data-val="st.n">{{ s.step > st.n ? '✓ ' + st.n : st.n }}<span v-if="!isMo" class="ml-1">{{ st.label.replace(/^[①②③④⑤] /, '') }}</span></button>
          </template>
        </nav>
        <button type="button" aria-label="언어 선택 — 한국어" class="flex shrink-0 items-center gap-1 rounded-full border border-(--x-border-strong) px-3 text-[12px] font-bold text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="lang">한국어 <span aria-hidden="true">⌄</span></button>
      </div>
      <!-- 안내 띠 28px -->
      <p class="m-0 flex min-h-[28px] items-center justify-center px-3 py-1 border-t border-(--x-border) bg-(--x-warning-bg)/60 px-3 text-center text-[12px] font-semibold text-(--x-brand)">
        {{ s.step === 3 && s.viewState === 'workbench' && !s.exportOpen ? 'PLAN — 만든 장면을 위에서 봅니다. 배우를 클릭해 동선을 바꾸고, 카메라 위치와 무빙을 조정합니다.' : '베타 기간에는 모든 기능을 무료로 쓸 수 있어요 · 2027년 1월 31일부터 크레딧이 차감돼요' }}
      </p>
    </header>

    <!-- ===== view: list (프로젝트 목록) ===== -->
    <main v-if="s.viewState === 'list'" class="bb-grid-bg min-h-0 flex-1 overflow-y-auto px-4 py-5" aria-label="프로젝트 목록">
      <div class="mx-auto w-full max-w-[980px]">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="m-0 flex items-center gap-2 text-[22px] font-bold">내 프로젝트 <span class="rounded-full border border-(--x-brand) px-2 py-0.5 text-[12px] font-bold text-(--x-brand)">베타</span></h2>
          <button type="button" class="flex items-center gap-1.5 rounded-md bg-(--x-brand) px-4 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-9'" data-act="project-new"><Plus :size="14" />새 프로젝트</button>
        </div>
        <label class="mt-4 flex items-center gap-2 rounded-md border border-(--x-border) bg-(--x-card-muted) px-3 focus-within:border-(--x-brand)">
          <Search :size="15" class="shrink-0 text-(--x-text-3)" />
          <input v-model="s.query" type="search" aria-label="프로젝트 찾기" placeholder="프로젝트 찾기" class="min-w-0 flex-1 bg-transparent text-[13px] text-(--x-text) outline-none placeholder:text-(--x-text-3)" :class="isMo ? 'h-11' : 'h-9'">
        </label>

        <div v-if="filteredProjects.length" class="mt-4 grid gap-3" :class="isMo ? 'grid-cols-1' : isTa ? 'grid-cols-2' : 'grid-cols-3'">
          <button type="button" class="flex min-h-[132px] flex-col items-center justify-center gap-2 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) bg-transparent text-[13px] font-bold text-(--x-text-2) hover:border-(--x-brand) hover:text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" data-act="project-new">
            <FolderPlus :size="22" />새 프로젝트
          </button>
          <article v-for="p in filteredProjects" :key="p.id" class="flex min-h-[132px] flex-col rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card) p-4">
            <h3 class="m-0 truncate text-[15px] font-bold text-(--x-text)">{{ p.title }}</h3>
            <p class="m-0 mt-1.5 text-[12px] text-(--x-text-3)">{{ p.parts }}파트&nbsp;&nbsp;수정 {{ p.updated }}</p>
            <div class="mt-auto flex gap-1.5 pt-3">
              <button type="button" class="flex-1 rounded-md bg-(--x-brand) text-[12px] font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="project-open" :data-val="p.id">열기</button>
              <button type="button" class="flex items-center gap-1 rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-error-soft) hover:bg-(--x-error-bg) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="project-delete" :data-val="p.id"><Trash2 :size="13" />삭제</button>
            </div>
          </article>
        </div>
        <div v-else class="mt-4 flex flex-col items-center gap-2 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) px-4 py-12 text-center">
          <p class="m-0 text-[15px] font-bold text-(--x-text)">{{ s.query ? '찾는 프로젝트가 없어요' : '아직 프로젝트가 없어요' }}</p>
          <p class="m-0 text-[13px] text-(--x-text-3)">{{ s.query ? '다른 이름으로 찾아보거나 새 프로젝트를 만들어 보세요' : '새 프로젝트를 만들어 첫 장면을 시작해 보세요' }}</p>
          <button type="button" class="mt-2 flex items-center gap-1.5 rounded-md bg-(--x-brand) px-4 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-9'" data-act="project-new"><Plus :size="14" />새 프로젝트</button>
        </div>
      </div>
    </main>

    <!-- ===== view: start (새 장면 만들기 ①공간 ②프롬프트) ===== -->
    <main v-else-if="s.viewState === 'start'" class="min-h-0 flex-1 overflow-y-auto px-4 py-5" aria-label="새 장면 만들기">
      <div class="mx-auto w-full max-w-[980px]">
        <h2 class="m-0 text-[22px] font-bold">새 장면 만들기</h2>
        <nav class="mt-3 flex items-center gap-2 text-[13px]" aria-label="만들기 단계">
          <button type="button" class="rounded-full px-3.5 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'h-11' : 'h-8', s.createStep === 1 ? 'bg-(--x-brand) text-(--x-on-brand)' : 'border border-(--x-border) text-(--x-text-3)']" :aria-current="s.createStep === 1 ? 'step' : undefined" data-act="create-step" data-val="1">① 공간</button>
          <span aria-hidden="true" class="text-(--x-text-3)">→</span>
          <button type="button" class="rounded-full px-3.5 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'h-11' : 'h-8', s.createStep === 2 ? 'bg-(--x-brand) text-(--x-on-brand)' : 'border border-(--x-border) text-(--x-text-3)']" :aria-current="s.createStep === 2 ? 'step' : undefined" data-act="create-step" data-val="2">② 프롬프트</button>
          <div class="flex-1" />
          <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="go-list">목록으로</button>
        </nav>

        <!-- ① 공간 -->
        <div v-if="s.createStep === 1" class="mt-4 grid gap-4" :class="isMo ? 'grid-cols-1' : 'grid-cols-2'">
          <section class="rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card) p-4" aria-label="공간 설정">
            <h3 class="m-0 text-[15px] font-bold">공간</h3>
            <button type="button" class="mt-3 flex w-full flex-col items-center gap-1.5 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) bg-transparent px-4 py-5 text-[13px] font-semibold text-(--x-text-2) hover:border-(--x-brand) hover:text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" data-act="plan-image">
              도면 이미지 선택
              <span class="text-[12px] font-normal text-(--x-text-3)">이미지→공간 <strong class="text-(--x-brand)">✦15</strong> · 도면·현장 사진을 밑그림으로 깔아요</span>
            </button>
            <p class="m-0 mt-4 text-[12px] font-semibold text-(--x-text-3)">샘플 공간</p>
            <div class="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label="샘플 공간">
              <button v-for="sample in ['오피스', '한옥 마당', '골목']" :key="sample" type="button" role="radio" :aria-checked="s.sample === sample" class="rounded-full border px-3.5 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctl, s.sample === sample ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) text-(--x-text-3) hover:text-(--x-text)']" data-act="sample" :data-val="sample">{{ sample }}</button>
            </div>
            <div class="mt-4 grid grid-cols-3 gap-2">
              <label class="col-span-3 text-[12px] font-semibold text-(--x-text-3)">장소
                <input v-model="s.place" aria-label="장소" placeholder="예: 오피스" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[13px] text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)" :class="ctl">
              </label>
              <label class="text-[12px] font-semibold text-(--x-text-3)">가로 (m)
                <input v-model.number="s.roomW" type="number" min="1" aria-label="가로 미터" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[13px] text-(--x-text) outline-none focus:border-(--x-brand)" :class="ctl">
              </label>
              <label class="text-[12px] font-semibold text-(--x-text-3)">세로 (m)
                <input v-model.number="s.roomD" type="number" min="1" aria-label="세로 미터" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[13px] text-(--x-text) outline-none focus:border-(--x-brand)" :class="ctl">
              </label>
              <label class="text-[12px] font-semibold text-(--x-text-3)">높이 (m)
                <input v-model.number="s.roomH" type="number" min="1" step="0.1" aria-label="높이 미터" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[13px] text-(--x-text) outline-none focus:border-(--x-brand)" :class="ctl">
              </label>
            </div>
            <div class="mt-4 flex flex-wrap gap-2">
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" :aria-expanded="s.showJson" data-act="toggle-json">공간 JSON</button>
              <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="empty-space">빈 공간으로 시작</button>
              <div class="flex-1" />
              <button type="button" class="rounded-md bg-(--x-brand) px-4 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-9'" data-act="create-step" data-val="2">다음 · 프롬프트 →</button>
            </div>
            <div v-if="s.showJson" class="mt-3">
              <label class="text-[12px] font-semibold text-(--x-text-3)" for="bb-space-json">공간 JSON 붙여넣기</label>
              <textarea id="bb-space-json" v-model="s.spaceJson" rows="3" class="mt-1.5 w-full resize-y rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-3 font-mono text-[12px] text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)" placeholder='{"room": {"w": 8, "d": 6}}' />
              <button type="button" class="mt-2 rounded-md bg-(--x-brand) px-3 text-[12px] font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="json-apply">JSON 적용</button>
            </div>
          </section>

          <section class="rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card) p-4" aria-label="공간 미리보기">
            <h3 class="m-0 text-[15px] font-bold">공간 미리보기</h3>
            <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">{{ s.place || s.sample || '빈 공간' }} · {{ s.roomW }}m × {{ s.roomD }}m</p>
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

        <!-- ② 프롬프트 -->
        <section v-else class="mt-4 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card) p-4" aria-label="장면 프롬프트">
          <h3 class="m-0 text-[15px] font-bold">프롬프트</h3>
          <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-3)">{{ s.place || s.sample || '빈 공간' }} · 장소, 인물, 시간에 따른 행동, 카메라가 보는 모습을 적어 주세요</p>
          <label class="mt-3 block text-[12px] font-semibold text-(--x-text-3)" for="bb-scene-prompt">장면 입력</label>
          <textarea id="bb-scene-prompt" v-model="s.scenePrompt" rows="4" class="mt-1.5 w-full resize-y rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-3 text-[13px] leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)" placeholder="예: 카페 / 민수가 앉아 있다 / 0~3초: 민수가 일어난다 / 카메라 1대: 정면에서 촬영" />
          <div class="mt-2 flex flex-wrap gap-2">
            <button type="button" class="rounded-full border border-(--x-brand) bg-(--x-brand)/10 px-3 text-[12px] font-bold text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="example-fill">예시 채우기</button>
            <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" :aria-expanded="s.advanced" data-act="toggle-advanced">고급 설정 {{ s.advanced ? '접기' : '펼치기' }}</button>
          </div>
          <div v-if="s.advanced" class="mt-3 grid gap-2" :class="isMo ? 'grid-cols-1' : 'grid-cols-3'">
            <label class="text-[12px] font-semibold text-(--x-text-3)">카메라 수
              <select aria-label="카메라 수" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[13px] text-(--x-text)" :class="ctl"><option>1대</option><option>2대</option><option>3대</option></select>
            </label>
            <label class="text-[12px] font-semibold text-(--x-text-3)">시간대
              <select v-model="s.sunTime" aria-label="시간대" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[13px] text-(--x-text)" :class="ctl"><option>주간</option><option>석양</option><option>밤</option><option>흐림</option></select>
            </label>
            <label class="text-[12px] font-semibold text-(--x-text-3)">분위기
              <select aria-label="분위기" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[13px] text-(--x-text)" :class="ctl"><option>차분함</option><option>긴장감</option><option>따뜻함</option><option>코믹</option></select>
            </label>
          </div>
          <p class="m-0 mt-4 text-[12px] font-semibold text-(--x-text-3)">레퍼런스 이미지</p>
          <div class="mt-1.5 flex flex-wrap gap-2">
            <span v-for="n in s.refCount" :key="n" class="flex h-16 w-24 items-center justify-center rounded-md border border-(--x-border) bg-(--x-elevated) text-[12px] text-(--x-text-3)">레퍼런스 {{ n }}</span>
            <button type="button" class="flex h-16 w-24 flex-col items-center justify-center gap-1 rounded-md border border-dashed border-(--x-border-strong) bg-transparent text-[12px] font-semibold text-(--x-text-2) hover:border-(--x-brand) hover:text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" data-act="ref-add"><Plus :size="16" />이미지 추가</button>
          </div>
          <div class="mt-5 flex flex-wrap items-center gap-2">
            <button type="button" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="create-step" data-val="1">← 공간으로 돌아가기</button>
            <div class="flex-1" />
            <span class="text-[12px] text-(--x-text-3)">장면 초안 <strong class="text-(--x-brand)">✦40</strong> · 사진+장면 <strong class="text-(--x-brand)">✦50</strong></span>
            <button type="button" class="rounded-md bg-(--x-brand) px-5 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11' : 'h-9'" data-act="make">이 결과로 만들기</button>
          </div>
          <p class="m-0 mt-2 text-[12px] text-(--x-text-3)">2027년 1월 31일부터 차감돼요. 그전까지는 무료예요</p>
        </section>
      </div>
    </main>

    <!-- ===== view: workbench (작업공간) ===== -->
    <template v-else>
      <div class="relative flex min-h-0 flex-1" :class="isMo ? 'flex-col overflow-y-auto' : ''">
        <!-- 왼쪽 아이콘 레일 (BbSideRail 형태: 카테고리 클릭 → 아코디언 해당 섹션 열기) -->
        <div class="flex shrink-0 gap-1 border-(--x-border) bg-(--x-panel) p-1" :class="isMo ? 'flex-row flex-wrap border-b px-2' : 'w-14 flex-col items-stretch border-r py-2'" aria-label="왼쪽 레일">
          <button v-for="item in railItems" :key="item.key" type="button" :aria-label="item.aria" :title="item.aria" :aria-expanded="s.toggles.side && s.openSec[item.key]" class="flex flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1.5 text-[12px] leading-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'min-h-11 min-w-11 flex-1' : '', s.toggles.side && s.railSec === item.key && s.openSec[item.key] ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)']" data-act="rail-sec" :data-val="item.key">
            <component :is="item.icon" :size="16" /><span>{{ item.label }}</span>
          </button>
          <div v-if="!isMo" class="flex-1" />
          <button type="button" aria-label="되돌리기 기록" title="히스토리" :aria-expanded="s.historyOpen" class="flex flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1.5 text-[12px] leading-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'min-h-11 min-w-11 flex-1' : '', s.historyOpen ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)']" data-act="history">
            <History :size="16" /><span>히스토리</span>
          </button>
          <button type="button" aria-label="홈 — 프로젝트 목록" title="홈" class="flex flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1.5 text-[12px] leading-tight text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'min-h-11 min-w-11 flex-1' : ''" data-act="rail-home">
            <House :size="16" /><span>홈</span>
          </button>
        </div>

        <!-- 아코디언 316px (pc/ta) -->
        <aside v-if="!isMo && s.toggles.side" class="w-[316px] shrink-0 overflow-y-auto border-r border-(--x-border) bg-(--x-panel)" aria-label="사이드 패널">
          <BbSidePanel :device="device" :s="s" />
        </aside>

        <!-- 무대 + 타임라인 도크 -->
        <main class="relative flex min-w-0 flex-1 flex-col" :class="isMo ? 'flex-none' : 'min-h-0'" aria-label="무대">
          <div class="flex min-h-0 flex-1 flex-col" :class="isMo ? '' : 'pb-[254px]'">
            <BbStage :device="device" :s="s" />
          </div>
          <div v-if="!isMo" class="absolute inset-x-2.5 bottom-2.5 z-30">
            <BbTimeline :device="device" :s="s" />
          </div>
        </main>

        <!-- 히스토리 패널 (BbHistoryPanel 형태: 되돌리기 목록 목업) -->
        <aside v-if="s.historyOpen" class="absolute z-40 w-[280px] max-w-[86%] rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated)/97 p-2 shadow-[var(--x-shadow-pop)]" :class="isMo ? 'left-2 top-14' : 'left-16 top-2'" aria-label="되돌리기 기록">
          <div class="flex items-center justify-between gap-2 px-1">
            <h3 class="m-0 flex items-center gap-1.5 text-[13px] font-bold text-(--x-text)"><History :size="14" class="text-(--x-brand)" />히스토리</h3>
            <button type="button" aria-label="닫기" class="flex shrink-0 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-7 w-7'" data-act="history-close"><X :size="14" /></button>
          </div>
          <div class="mt-1 flex flex-col" role="listbox" aria-label="히스토리 목록">
            <button v-for="(entry, i) in historyEntries" :key="entry" type="button" role="option" :aria-selected="s.historyIdx === i" class="flex items-center gap-2 rounded-md px-2 text-left text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[isMo ? 'h-11' : 'h-8', s.historyIdx === i ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : i > s.historyIdx ? 'text-(--x-text-3) hover:bg-(--x-chip)' : 'text-(--x-text) hover:bg-(--x-chip)']" data-act="history-pick" :data-val="i">
              <span aria-hidden="true" class="h-1.5 w-1.5 shrink-0 rounded-full" :class="s.historyIdx === i ? 'bg-(--x-brand)' : 'bg-(--x-border-strong)'" />
              <span class="min-w-0 flex-1 truncate">{{ entry }}</span>
              <span v-if="s.historyIdx === i" class="shrink-0 rounded-full border border-(--x-brand)/50 px-1.5 py-0.5 text-[12px] font-bold leading-none">현재</span>
            </button>
          </div>
        </aside>

        <!-- 모바일: 세로 쌓기 (사이드 패널 → 타임라인) -->
        <template v-if="isMo">
          <aside v-if="s.toggles.side" class="shrink-0 border-t border-(--x-border) bg-(--x-panel)" aria-label="사이드 패널">
            <BbSidePanel :device="device" :s="s" />
          </aside>
          <div class="shrink-0 p-2.5">
            <BbTimeline :device="device" :s="s" />
          </div>
        </template>
      </div>

      <!-- 하단 상태바: 단축키 힌트 -->
      <footer class="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-t border-(--x-border) bg-(--x-panel) px-3 py-1.5 text-[12px] text-(--x-text-3)" aria-label="단축키 힌트">
        <span class="flex items-center gap-1"><Check :size="11" class="text-(--x-success)" />{{ s.saved ? '저장됨 · 방금' : '저장 중' }}</span>
        <span>선택: {{ s.selected.name }}</span>
        <span v-if="!isMo">보기: {{ s.stageView === '2d' ? '도면' : s.stageView === '3d' ? '무대' : '분할' }}</span>
        <span v-if="!isMo && !isTa">180° 축선 정상</span>
        <div class="flex-1" />
        <span v-for="[key, label] in shortcuts.slice(0, isMo ? 3 : 7)" :key="key" class="flex items-center gap-1">
          <kbd class="rounded border border-(--x-border-strong) bg-(--x-chip) px-1.5 py-0.5 font-mono text-[12px] leading-none text-(--x-text-2)">{{ key }}</kbd>{{ label }}
        </span>
      </footer>
    </template>

    <!-- 내보내기 서랍 (BbExportDrawer 형태: 작업공간 위 오른쪽 서랍) -->
    <div v-if="s.exportOpen" class="x-scrim absolute inset-0 z-40 bg-(--x-black)/50" data-act="export-close">
      <aside role="dialog" aria-modal="true" aria-label="내보내기" class="absolute inset-y-0 right-0 flex w-[min(720px,94%)] flex-col border-l border-(--x-border-strong) bg-(--x-panel) shadow-[var(--x-shadow-pop)]">
        <BbExportPanel :device="device" :s="s" />
      </aside>
    </div>

    <!-- 도움말 / 단축키 안내 -->
    <div v-if="s.helpOpen" class="x-scrim absolute inset-0 z-50 flex items-center justify-center bg-(--x-black)/60 p-4" data-act="help-close">
      <div role="dialog" aria-modal="true" aria-label="도움말과 단축키 안내" class="x-modal max-h-[86%] w-full max-w-[480px] overflow-y-auto rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) p-5 shadow-[var(--x-shadow-pop)]">
        <div class="flex items-start justify-between gap-3">
          <h2 class="m-0 text-[17px] font-bold">도움말 · 단축키 안내</h2>
          <button type="button" aria-label="닫기" class="flex shrink-0 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-8 w-8'" data-act="help-close" data-val="btn">✕</button>
        </div>
        <p class="m-0 mt-2 text-[13px] leading-relaxed text-(--x-text-3)">① 탑뷰에서 공간을 잡고 ② 프롬프트로 장면을 만들고 ③ PLAN에서 동선·카메라를 다듬은 뒤 ④ 사이드 패널에서 검사하고 ⑤ 내보내기로 영문 프롬프트와 무빙 영상을 받아 가세요.</p>
        <table class="mt-4 w-full border-collapse text-left text-[13px]">
          <tbody>
            <tr v-for="[key, label] in shortcuts" :key="key" class="border-b border-(--x-border)">
              <td class="py-2 pr-3"><kbd class="rounded border border-(--x-border-strong) bg-(--x-chip) px-1.5 py-0.5 font-mono text-[12px] text-(--x-text)">{{ key }}</kbd></td>
              <td class="py-2 text-(--x-text-soft)">{{ label }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style>
.bb-ui select { line-height: 1.25; padding-top: 0; padding-bottom: 0; }
.bb-grid-bg { background-image: linear-gradient(var(--x-chip) 1px, transparent 1px), linear-gradient(90deg, var(--x-chip) 1px, transparent 1px); background-size: 44px 44px; }
</style>
