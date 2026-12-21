<!-- 에셋 라이브러리 허브 — 프로젝트(생성 기록/에셋) 공용. 모든 툴이 여기서 에셋을 가져가고, 여기서 어느 툴로든 보낸다. -->
<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useVirtualizer } from '@tanstack/vue-virtual'
import { useMediaQuery } from '@vueuse/core'
import {
  ArrowUpDown, AudioLines, Box, Building2, Check, ChevronDown, Clapperboard, CopyPlus, Download, Film,
  Copy, FolderOpen, Image as ImageIcon, Info, LayoutGrid, List, Lock, MoreHorizontal, Orbit, Pencil, Play, RefreshCw,
  Plus, RotateCcw, Search, Star, Trash2, Upload, User, X,
} from '@lucide/vue'
import { toast } from 'vue-sonner'
import { createLibraryCatalog, LIBRARY_PROJECTS } from '~/data/library-assets'
import { useReferenceTransferStore } from '~/stores/reference-transfer'

const props = defineProps({
  device: { type: String, default: 'pc' }, // pc | ta | mo
  initialTab: { type: String, default: 'assets' }, // assets | history
})

const pad = n => String(n).padStart(2, '0')
const href = n => props.device === 'mo' ? `#mo-${pad(n)}` : props.device === 'ta' ? `#screen-ta-${pad(n)}` : `#screen-${pad(n)}`
// 툴별 화면 번호 (기기마다 다름)
// 화면 번호는 기기 공통 정본 (2026-12-19 통일)
const toolScreens = computed(() => ({ image: 10, video: 13, flex: 41, blocking: 42, turn: 9, create: 10 }))
const tools = computed(() => [
  { id: 'video', label: '영상 생성', desc: '레퍼런스 영상', icon: Clapperboard, screen: toolScreens.value.video },
  { id: 'image', label: '이미지 생성', desc: '레퍼런스로 이미지 만들기', icon: ImageIcon, screen: toolScreens.value.image },
  { id: 'flex', label: 'Flex Board', desc: '컷에 에셋 연결하기', icon: LayoutGrid, screen: toolScreens.value.flex },
  { id: 'blocking', label: 'Blocking Board', desc: '장면에 에셋 배치하기', icon: Box, screen: toolScreens.value.blocking },
  { id: 'turn', label: 'Turn', desc: '인물·공간 시트 만들기', icon: Orbit, screen: toolScreens.value.turn },
])

const catalog = createLibraryCatalog()
const assets = ref(catalog.assets)
const history = ref(catalog.history)
let seq = Math.max(0, ...assets.value.map(i => i.id), ...history.value.map(i => i.id))
const thumbs = assets.value.map(i => i.thumb)
const tab = ref(props.initialTab)
const loading = ref(true)
let loadingTimer = null
function showSkeleton() {
  loading.value = true
  clearTimeout(loadingTimer)
  loadingTimer = setTimeout(() => { loading.value = false }, 700)
}
onMounted(showSkeleton)
const items = computed(() => tab.value === 'assets' ? assets.value : history.value)

// 프로젝트 단위 관리: 기본은 현재 프로젝트만 보고, 전체 보기에서 다른 프로젝트 에셋을 가져온다.
// 기본 프로젝트는 에셋이 가장 많은 대표 프로젝트(안3 가족 SUV 광고).
const projects = ref([...LIBRARY_PROJECTS])
const currentProject = ref('안3 가족 SUV 광고')
const scope = ref('project') // project | all
const projectValue = computed({
  get: () => scope.value === 'all' ? '__all__' : currentProject.value,
  set: (v) => {
    if (v === '__all__') scope.value = 'all'
    else { currentProject.value = v; scope.value = 'project' }
    clearSelection()
    showSkeleton()
  },
})
const projectCount = (name, list = items.value) => list.filter(i => i.project === name).length
const projectOptions = computed(() => [
  { value: '__all__', label: '전체 프로젝트', badge: String(items.value.length) },
  ...projects.value.map(name => ({ value: name, label: name, badge: String(projectCount(name)) })),
])
const scopedItems = computed(() => scope.value === 'all' ? items.value : items.value.filter(i => i.project === currentProject.value))
const scopedCount = (t) => {
  const list = t === 'assets' ? assets.value : history.value
  return scope.value === 'all' ? list.length : list.filter(i => i.project === currentProject.value).length
}
const isProjectEmpty = computed(() => scope.value === 'project' && scopedItems.value.length === 0)
const query = ref('')
const kindFilter = ref('all')
const favOnly = ref(false)
const sort = ref('recent')
const view = ref('grid')
const selected = ref(new Set())
const sendOpen = ref(false)
const sendTarget = ref(null) // null이면 선택 전체
const fileInput = ref(null)
const deletedBackup = ref(null)
let undoTimer = null

const kindChips = [
  { id: 'all', label: '전체', icon: LayoutGrid },
  { id: 'image', label: '이미지', icon: ImageIcon },
  { id: 'video', label: '영상', icon: Film },
  { id: 'audio', label: '오디오', icon: AudioLines },
  { id: 'character', label: '캐릭터', icon: User },
  { id: 'background', label: '배경', icon: ImageIcon },
]
const kindCount = id => scopedItems.value.filter(i => id === 'all' || i.kind === id).length

const visible = computed(() => {
  const q = query.value.trim().toLowerCase()
  let list = scopedItems.value.filter(i =>
    (kindFilter.value === 'all' || i.kind === kindFilter.value)
    && (!favOnly.value || i.fav)
    && (!q || `${i.name} ${i.project} ${i.type} ${i.origin} ${i.prompt || ''} ${i.model || ''}`.toLowerCase().includes(q)))
  list = [...list].sort((a, b) => sort.value === 'name' ? a.name.localeCompare(b.name, 'ko') : b.date - a.date)
  return list
})
const selectedItems = computed(() => items.value.filter(i => selected.value.has(i.id)))
const sendCount = computed(() => sendTarget.value ? 1 : selectedItems.value.length)

function switchTab(t) { tab.value = t; selected.value = new Set(); kindFilter.value = 'all'; query.value = ''; showSkeleton() }
function toggleSelect(item) {
  const next = new Set(selected.value)
  next.has(item.id) ? next.delete(item.id) : next.add(item.id)
  selected.value = next
}
function selectAllVisible() { selected.value = new Set(visible.value.map(i => i.id)) }
function clearSelection() { selected.value = new Set() }
function resetFilters() { query.value = ''; kindFilter.value = 'all'; favOnly.value = false }
function openSend(item = null) { sendTarget.value = item; sendOpen.value = true }
function closeSend() { sendOpen.value = false; sendTarget.value = null }
const referenceTransfer = useReferenceTransferStore()
function sendToTool(tool) {
  const list = sendTarget.value ? [sendTarget.value] : selectedItems.value
  // 화면 이동 전에 Pinia에 실어 두면 도착 화면의 레퍼런스 슬롯이 소비한다.
  referenceTransfer.stage(tool.id, list)
  closeSend()
}
function onSendKey(e) { onDialogKey(e) }

function removeItems(list) {
  deletedBackup.value = { tab: tab.value, items: list }
  const ids = new Set(list.map(i => i.id))
  if (tab.value === 'assets') assets.value = assets.value.filter(i => !ids.has(i.id))
  else history.value = history.value.filter(i => !ids.has(i.id))
  clearSelection()
  clearTimeout(undoTimer)
  undoTimer = setTimeout(() => { deletedBackup.value = null }, 8000)
}
function undoDelete() {
  if (!deletedBackup.value) return
  const { tab: t, items: list } = deletedBackup.value
  if (t === 'assets') assets.value = [...list, ...assets.value]
  else history.value = [...list, ...history.value]
  deletedBackup.value = null
}
function saveToAssets(item) {
  if (assets.value.some(a => a.name === item.name && a.project === item.project)) { toast('이미 이 프로젝트에 있어요'); return }
  assets.value = [{ ...item, id: ++seq, date: seq }, ...assets.value]
  toast.success('에셋에 저장했어요')
}
// 다른 프로젝트 에셋 가져오기: 복사본을 현재 프로젝트에 만들고 원본 프로젝트를 출처로 남긴다
function importItems(list) {
  const targets = list.filter(i => i.project !== currentProject.value)
  const fresh = targets.filter(i => !assets.value.some(a => a.project === currentProject.value && a.name === i.name && a.sourceProject === i.project))
  if (!fresh.length) { toast('이미 이 프로젝트에 있어요'); return }
  assets.value = [
    ...fresh.map(i => ({ ...i, id: ++seq, date: seq, project: currentProject.value, sourceProject: i.project, fav: false })),
    ...assets.value,
  ]
  clearSelection()
  toast.success('이 프로젝트로 가져왔어요')
}
const importableSelected = computed(() => selectedItems.value.filter(i => i.project !== currentProject.value))

// 프로젝트 메뉴(복사·이름 변경)
const projMenuOpen = ref(false)
const copyOpen = ref(false)
const renameOpen = ref(false)
const copyName = ref('')
const copyScope = ref('assets') // assets | settings
const copySwitch = ref(true)
const renameName = ref('')
const canManageProject = computed(() => currentProject.value !== '프로젝트 없음')
// 프로젝트 종류: 영상 / 블로킹보드 등. 원본은 서버 라이브러리.
const PROJECT_KINDS = { '디비전 제로': '블로킹보드', '판타지 숲': '블로킹보드' }
const projectKind = computed(() => PROJECT_KINDS[currentProject.value] || '영상')
const cardEditOpen = ref(false)
// 영상 전체 다운로드: 현재 프로젝트의 영상(에셋+생성 기록, 같은 이름은 하나)을 ZIP 하나로 받는다.
// 조직 사이에 크레딧은 옮길 수 없으므로, 새 조직으로 옮길 때 영상을 받아 다시 올리는 길이다. 실제 압축은 서버가 만든다.
const downloadOpen = ref(false)
const projectVideos = computed(() => {
  const seen = new Set()
  return [...assets.value, ...history.value]
    .filter(i => i.kind === 'video' && i.project === currentProject.value)
    .filter(i => !seen.has(i.name) && seen.add(i.name))
})
function doDownloadAll() {
  downloadOpen.value = false
  toast.success(`영상 ${projectVideos.value.length}개를 ZIP으로 준비했어요`)
}
function openCopy() {
  projMenuOpen.value = false
  copyName.value = `${currentProject.value} 복사본`
  copyScope.value = 'assets'
  copySwitch.value = true
  copyOpen.value = true
}
function uniqueProjectName(name) {
  let n = name.trim()
  if (!projects.value.includes(n)) return n
  let i = 2
  while (projects.value.includes(`${n} ${i}`)) i++
  return `${n} ${i}`
}
function doCopyProject() {
  const name = uniqueProjectName(copyName.value || `${currentProject.value} 복사본`)
  const from = currentProject.value
  const idx = projects.value.indexOf(from)
  projects.value = [...projects.value.slice(0, idx + 1), name, ...projects.value.slice(idx + 1)]
  if (copyScope.value === 'assets') {
    const copies = assets.value.filter(a => a.project === from)
      .map(a => ({ ...a, id: ++seq, date: seq, project: name, sourceProject: from }))
    assets.value = [...copies, ...assets.value]
  }
  copyOpen.value = false
  if (copySwitch.value) { currentProject.value = name; scope.value = 'project'; clearSelection() }
  toast.success('프로젝트를 복사했어요')
}
function openRename() {
  projMenuOpen.value = false
  renameName.value = currentProject.value
  renameOpen.value = true
}
function doRenameProject() {
  const name = renameName.value.trim()
  if (!name || name === currentProject.value) { renameOpen.value = false; return }
  if (projects.value.includes(name)) { toast('이미 있는 프로젝트 이름이에요'); return }
  const from = currentProject.value
  projects.value = projects.value.map(p => p === from ? name : p)
  const fix = list => list.map(i => ({
    ...i,
    project: i.project === from ? name : i.project,
    sourceProject: i.sourceProject === from ? name : i.sourceProject,
  }))
  assets.value = fix(assets.value)
  history.value = fix(history.value)
  currentProject.value = name
  renameOpen.value = false
  toast.success('프로젝트 이름을 바꿨어요')
}

// 생성물 상세: 프롬프트·모델·옵션·레퍼런스·크레딧·일시
const detail = ref(null)
const toolScreenByOrigin = computed(() => ({
  '영상 생성': toolScreens.value.video, '이미지 생성': toolScreens.value.image,
  'Flex Board': toolScreens.value.flex, 'Blocking Board': toolScreens.value.blocking, '오디오': 17,
}))
async function copyPrompt(item) {
  try { await navigator.clipboard.writeText(item.prompt || '') } catch { /* 클립보드 불가 환경에서도 안내는 띄운다 */ }
  toast.success('프롬프트를 복사했어요')
}
// 다이얼로그가 열리면 안쪽 첫 입력/버튼으로 포커스 이동 (Esc·Tab 순환 시작점)
const dialogEls = {}
watch([sendOpen, copyOpen, renameOpen, detail, downloadOpen], ([send, copy, rename, det, dl]) => {
  const el = send ? dialogEls.send : copy ? dialogEls.copy
    : rename ? dialogEls.rename : det ? dialogEls.detail : dl ? dialogEls.download : null
  if (el) nextTick(() => el.querySelector('input,button,a[href]')?.focus())
})
function onDialogKey(e) {
  if (e.key !== 'Escape') return
  closeSend(); detail.value = null; copyOpen.value = false; renameOpen.value = false; downloadOpen.value = false; projMenuOpen.value = false
}
function onUpload(e) {
  const files = [...(e.target.files || [])]
  for (const f of files) {
    const kind = f.type.startsWith('video') ? 'video' : f.type.startsWith('audio') ? 'audio' : 'image'
    const type = kind === 'video' ? '영상' : kind === 'audio' ? '오디오' : '이미지'
    assets.value = [{
      id: ++seq, name: f.name.replace(/\.[^.]+$/, ''), kind, type, project: currentProject.value,
      origin: '업로드', meta: `${Math.max(1, Math.round(f.size / 1024))}KB`,
      thumb: kind === 'audio' ? thumbs[seq % thumbs.length] : URL.createObjectURL(f),
      fav: false, date: seq, prompt: '', model: '—', options: '', refs: [], credit: '—',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    }, ...assets.value]
  }
  if (files.length) { switchTab('assets'); scope.value = 'project' }
  e.target.value = ''
}
// PC 정본 반응형: 기기가 아니라 폭으로 열 수를 정한다 (모바일 2열)
const narrow = useMediaQuery('(max-width: 640px)')
const medium = useMediaQuery('(max-width: 1023px)')
const colCount = computed(() => narrow.value ? 2 : medium.value ? 3 : 4)
const gridCols = computed(() => `repeat(${colCount.value},minmax(0,1fr))`)
const isMo = computed(() => props.device === 'mo')

// ---- 가상 스크롤(TanStack Virtual) ----
// 그리드는 열 개수만큼 묶은 행 단위, 리스트는 항목 단위로 가상화한다.
// 보이는 행 + 오버스캔만 DOM에 있어 에셋이 수백 개여도 스크롤이 부드럽다.
// 행 높이는 measureElement로 실측하므로 가져오기 버튼 등으로 카드가 커져도 맞는다.
const cols = colCount
const rows = computed(() => {
  if (view.value === 'list') return visible.value.map(item => [item])
  const out = []
  for (let i = 0; i < visible.value.length; i += cols.value) out.push(visible.value.slice(i, i + cols.value))
  return out
})
const listScrollEl = ref(null)
const virtualizer = useVirtualizer(computed(() => ({
  count: rows.value.length,
  getScrollElement: () => listScrollEl.value,
  estimateSize: () => view.value === 'grid' ? 340 : 76,
  overscan: 5,
  getItemKey: index => rows.value[index]?.[0]?.id ?? index,
})))
const virtualRows = computed(() => virtualizer.value.getVirtualItems())
const totalSize = computed(() => virtualizer.value.getTotalSize())
function measureRow(el) {
  if (el) virtualizer.value.measureElement(el)
}
// 탭·프로젝트·보기 방식이 바뀌면 맨 위부터 보여준다.
watch([tab, scope, currentProject, view], () => {
  nextTick(() => virtualizer.value.scrollToOffset(0))
})
</script>

<template>
<div class="relative flex min-h-0 flex-1 flex-col" @keydown="onSendKey">
  <!-- 머리말 -->
  <div :class="isMo ? 'px-4 pt-4' : 'px-6 pt-6'">
    <p v-if="!isMo" class="text-(length:--x-text-xs) text-(--x-text-3)">홈 / 프로젝트</p>
    <div class="mt-1 flex flex-wrap items-center gap-3">
      <h2 :class="isMo ? 'text-(length:--x-text-base) font-bold' : 'text-(length:--x-text-xl) font-semibold'">프로젝트</h2>
      <span class="flex-1" />
      <button type="button" data-asset-upload class="flex h-11 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="fileInput?.click()">
        <Upload :size="16" />에셋 올리기
      </button>
      <input ref="fileInput" type="file" accept="image/*,video/*,audio/*" multiple class="hidden" aria-label="에셋 올리기" @change="onUpload">
    </div>
    <p class="mt-1.5 max-w-[640px] text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">
      {{ tab === 'assets' ? '에셋은 프로젝트별로 쌓입니다. 전체 보기에서 다른 프로젝트 에셋을 가져와 모든 도구에서 다시 쓸 수 있어요.' : '만든 결과와 사용한 프롬프트가 프로젝트별로 기한 없이 보관돼요. 다시 로그인해도 그대로 있어요.' }}
    </p>
    <!-- 프로젝트 선택 -->
    <div class="mt-4 flex flex-wrap items-center gap-2">
      <SelectMenu v-model="projectValue" :options="projectOptions" aria-label="프로젝트 선택" searchable :class="isMo ? 'w-full basis-full' : ''">
        <template #default="{ selected }">
          <button type="button" class="flex h-11 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'w-full min-w-0' : 'min-w-[220px]'">
            <FolderOpen :size="16" class="shrink-0 text-(--x-brand)" />
            <span class="min-w-0 flex-1 truncate text-left">{{ selected?.label }}</span>
            <XChip class="shrink-0 px-1.5 py-px text-(length:--x-text-xs) font-semibold text-(--x-text-2)">{{ selected?.badge }}</XChip>
            <ChevronDown :size="15" class="shrink-0 text-(--x-text-3)" />
          </button>
        </template>
      </SelectMenu>
      <div class="relative">
        <button type="button" aria-label="프로젝트 메뉴" aria-haspopup="menu" :aria-expanded="projMenuOpen" :disabled="!canManageProject"
          class="flex h-11 w-11 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) disabled:opacity-40"
          @click="projMenuOpen = !projMenuOpen"><MoreHorizontal :size="18" /></button>
        <div v-if="projMenuOpen" class="x-popover absolute left-0 top-[48px] z-30 w-[220px] rounded-xl border border-(--x-border) bg-(--x-elevated) p-1.5 shadow-2xl" role="menu" aria-label="프로젝트 메뉴">
          <button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2.5 whitespace-nowrap break-keep rounded-(--x-radius-md) px-3 text-left text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="openCopy"><CopyPlus :size="16" class="shrink-0 text-(--x-brand)" />프로젝트 복사</button>
          <button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2.5 whitespace-nowrap break-keep rounded-(--x-radius-md) px-3 text-left text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="openRename"><Pencil :size="16" class="shrink-0 text-(--x-brand)" />프로젝트 이름 변경</button>
        </div>
      </div>
      <span class="flex h-11 items-center rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 text-(length:--x-text-xs) font-bold text-(--x-text-2)">{{ projectKind }} 프로젝트</span>
      <a v-if="projectKind === '블로킹보드'" :href="href(42)" class="flex h-11 items-center gap-2 rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) no-underline hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><FolderOpen :size="15" />블로킹보드에서 열기</a>
      <button v-else type="button" :disabled="!canManageProject" class="flex h-11 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) disabled:opacity-40" @click="cardEditOpen = true"><FolderOpen :size="15" />프로젝트 불러오기</button>
      <button type="button" :disabled="!canManageProject || !projectVideos.length" :title="projectVideos.length ? undefined : '이 프로젝트에는 영상이 없어요'" class="flex h-11 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) disabled:opacity-40" data-own-action @click="downloadOpen = true"><Download :size="15" />영상 전체 다운로드</button>
      <p class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><Lock :size="13" />서버 라이브러리가 원본 · 프로젝트 멤버만 볼 수 있어요</p>
      <a :href="href(45)" class="flex h-11 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-(length:--x-text-sm) font-semibold text-(--x-text) no-underline transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Building2 :size="16" class="text-(--x-brand)" />워크스페이스</a>
      <p v-if="scope === 'all'" class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-2)">
        <span>현재 프로젝트</span><span class="rounded-md bg-white/[0.06] px-1.5 py-0.5 font-semibold text-(--x-text)">{{ currentProject }}</span><span>가져오기 대상</span>
      </p>
    </div>
    <!-- 탭 -->
    <div role="tablist" aria-label="프로젝트 보기" class="mt-4 flex w-fit gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1" :class="isMo ? 'w-full' : ''">
      <button type="button" role="tab" :aria-selected="tab === 'history'" class="flex h-11 items-center justify-center gap-2 rounded-(--x-radius-md) px-4 text-(length:--x-text-sm) font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[tab === 'history' ? 'bg-(--x-brand) text-(--x-on-brand)' : 'text-(--x-text-2) hover:bg-(--x-elevated)', isMo ? 'flex-1' : '']" @click="switchTab('history')">
        생성 기록<span class="text-(length:--x-text-xs) font-semibold opacity-70">{{ scopedCount('history') }}</span>
      </button>
      <button type="button" role="tab" :aria-selected="tab === 'assets'" class="flex h-11 items-center justify-center gap-2 rounded-(--x-radius-md) px-4 text-(length:--x-text-sm) font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[tab === 'assets' ? 'bg-(--x-brand) text-(--x-on-brand)' : 'text-(--x-text-2) hover:bg-(--x-elevated)', isMo ? 'flex-1' : '']" @click="switchTab('assets')">
        에셋<span class="text-(length:--x-text-xs) font-semibold opacity-70">{{ scopedCount('assets') }}</span>
      </button>
    </div>
  </div>

  <!-- 찾기 도구막대 -->
  <div class="sticky top-0 z-10 border-b border-(--x-elevated) bg-(--x-panel)/95 backdrop-blur" :class="isMo ? 'px-4 py-3' : 'px-6 py-3'">
    <div class="flex flex-wrap items-center gap-2">
      <label class="relative min-w-[200px] flex-1" :class="isMo ? 'w-full basis-full' : 'max-w-[300px]'">
        <Search :size="16" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-(--x-text-3)" />
        <input v-model="query" type="search" placeholder="이름·프로젝트·프롬프트로 찾기" aria-label="이름·프로젝트·프롬프트로 찾기"
          style="padding-left:40px" class="h-11 w-full rounded-xl border border-(--x-border) bg-(--x-elevated) pr-10 text-sm text-(--x-text) placeholder:text-(--x-text-3) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">
        <button v-if="query" type="button" aria-label="검색어 지우기" class="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-(--x-text-2) hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="query = ''"><X :size="16" /></button>
      </label>
      <label class="relative flex items-center">
        <ArrowUpDown :size="14" class="pointer-events-none absolute left-3 text-(--x-text-3)" />
        <select v-model="sort" aria-label="정렬" style="padding-left:var(--x-space-32)" class="h-11 appearance-none rounded-xl border border-(--x-border) bg-(--x-elevated) pr-8 text-(length:--x-text-sm) text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">
          <option value="recent">최신순</option>
          <option value="name">이름순</option>
        </select>
        <ChevronDown :size="14" class="pointer-events-none absolute right-2.5 text-(--x-text-3)" />
      </label>
      <div role="group" aria-label="보기 방식" class="flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
        <button type="button" aria-label="그리드 보기" :aria-pressed="view === 'grid'" class="flex h-9 w-11 items-center justify-center rounded-(--x-radius-md) transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="view === 'grid' ? 'bg-white/10 text-(--x-text)' : 'text-(--x-text-3) hover:bg-white/5'" @click="view = 'grid'"><LayoutGrid :size="17" /></button>
        <button type="button" aria-label="리스트 보기" :aria-pressed="view === 'list'" class="flex h-9 w-11 items-center justify-center rounded-(--x-radius-md) transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="view === 'list' ? 'bg-white/10 text-(--x-text)' : 'text-(--x-text-3) hover:bg-white/5'" @click="view = 'list'"><List :size="17" /></button>
      </div>
      <!-- F7: 종류 필터·즐겨찾기를 같은 줄에 (도구막대 1줄) -->
      <div class="flex gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" :class="isMo ? 'w-full basis-full' : ''" role="group" aria-label="종류 필터">
      <button v-for="chip in kindChips" :key="chip.id" type="button" :aria-pressed="kindFilter === chip.id"
        class="flex h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 text-(length:--x-text-sm) font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
        :class="kindFilter === chip.id ? 'border-(--x-brand) bg-(--x-brand)/15 text-(--x-brand)' : 'border-(--x-border) bg-(--x-elevated) text-(--x-text-soft) hover:bg-(--x-hover)'"
        @click="kindFilter = chip.id">
        {{ chip.label }}<span class="text-(length:--x-text-xs) opacity-70">{{ kindCount(chip.id) }}</span>
      </button>
      <button type="button" :aria-pressed="favOnly"
        class="flex h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 text-(length:--x-text-sm) font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
        :class="favOnly ? 'border-(--x-brand) bg-(--x-brand)/15 text-(--x-brand)' : 'border-(--x-border) bg-(--x-elevated) text-(--x-text-soft) hover:bg-(--x-hover)'"
        @click="favOnly = !favOnly">
        <Star :size="14" :class="favOnly ? 'fill-(--x-brand)' : 'fill-none'" /><span>즐겨찾기만</span>
      </button>
      </div>
    </div>
  </div>

  <!-- 목록 -->
  <div ref="listScrollEl" class="min-h-0 flex-1 overflow-y-auto" :class="isMo ? 'px-4 pb-28 pt-3' : 'px-6 pb-28 pt-4'">
    <p aria-live="polite" class="mb-3 text-(length:--x-text-xs) text-(--x-text-3)"><span>{{ visible.length }}</span><span>개</span><span v-if="selected.size"> · </span><span v-if="selected.size">{{ selected.size }}</span><span v-if="selected.size">개 선택됨</span></p>

    <div v-if="loading" class="library-skeleton" role="status" aria-label="라이브러리 불러오는 중"><span class="sr-only">라이브러리 불러오는 중</span><div v-for="n in 8" :key="n" class="library-skeleton-card"><div class="library-skeleton-thumb" /><div class="library-skeleton-line wide" /><div class="library-skeleton-line" /><div class="library-skeleton-button" /></div></div>
    <div v-else-if="visible.length && view === 'grid'" class="relative w-full" :style="{ height: totalSize + 'px' }">
     <div v-for="vrow in virtualRows" :key="vrow.key" :data-index="vrow.index" :ref="measureRow"
       class="absolute left-0 top-0 w-full pb-3" :style="{ transform: `translateY(${vrow.start}px)` }">
      <div class="grid gap-3" :style="{ gridTemplateColumns: gridCols }">
      <article v-for="item in rows[vrow.index]" :key="item.id"
        class="group overflow-hidden rounded-2xl border bg-(--x-card-muted) transition"
        :class="selected.has(item.id) ? 'border-(--x-brand) ring-1 ring-(--x-brand)' : 'border-(--x-border) hover:border-(--x-border-strong)'">
        <div class="relative aspect-video overflow-hidden bg-(--x-elevated)">
          <button type="button" aria-label="상세 보기" class="absolute inset-0 block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="detail = item">
            <img :src="item.thumb" :alt="item.name" class="h-full w-full object-cover" loading="lazy">
            <span v-if="item.kind === 'video'" class="absolute inset-0 flex items-center justify-center text-white"><span class="flex h-10 w-10 items-center justify-center rounded-full bg-black/55"><Play :size="18" /></span></span>
            <span v-if="item.kind === 'audio'" class="absolute inset-0 flex items-center justify-center bg-black/35 text-(--x-brand)"><AudioLines :size="30" /></span>
          </button>
          <button type="button" :aria-pressed="selected.has(item.id)" aria-label="선택"
            class="absolute left-1.5 top-1.5 z-10 flex h-11 w-11 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            @click="toggleSelect(item)">
            <span class="flex h-6 w-6 items-center justify-center rounded-md border transition" :class="selected.has(item.id) ? 'border-(--x-brand) bg-(--x-brand) text-black' : 'border-white/50 bg-black/50 text-transparent group-hover:border-white'">
              <Check :size="15" stroke-width="3" />
            </span>
          </button>
          <button type="button" :aria-pressed="item.fav" aria-label="즐겨찾기"
            class="absolute right-1.5 top-1.5 z-10 flex h-11 w-11 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            @click="item.fav = !item.fav">
            <Star :size="18" :class="item.fav ? 'fill-(--x-brand) text-(--x-brand)' : 'fill-black/45 text-white'" />
          </button>
          <span class="absolute bottom-2 left-2 rounded-md bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) font-semibold text-white">{{ item.type }}</span>
          <span v-if="item.duration" class="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) text-white">{{ item.duration }}</span>
        </div>
        <div class="p-3">
          <p class="line-clamp-2 break-keep text-(length:--x-text-sm) font-semibold leading-snug text-(--x-text)" :title="item.name">{{ item.name }}</p>
          <p class="mt-0.5 truncate text-(length:--x-text-xs) text-(--x-text-3)"><span>{{ item.project }}</span> › <span>{{ item.type }}</span> · <span>{{ item.meta }}</span><span v-if="item.dateLabel"> · </span><span v-if="item.dateLabel">{{ item.dateLabel }}</span></p>
          <p class="mt-1.5 flex flex-wrap items-center gap-2"><span v-if="item.sourceProject" class="text-(length:--x-text-xs) text-(--x-text-3)">원본 프로젝트</span><span v-if="item.sourceProject" class="rounded-md bg-(--x-brand)/15 px-1.5 py-0.5 text-(length:--x-text-xs) font-semibold text-(--x-brand)">{{ item.sourceProject }}</span></p>
          <p v-if="item.expired" class="mt-1.5 text-(length:--x-text-xs) text-(--x-error)">다운로드 링크가 만료됐어요</p>
          <div class="mt-2.5 flex flex-wrap gap-2">
            <button type="button" class="flex h-11 min-w-[140px] flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="openSend(item)">
              레퍼런스로 쓰기<ChevronDown :size="14" />
            </button>
            <button v-if="tab === 'history'" type="button" aria-label="에셋으로 저장" title="에셋으로 저장" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="saveToAssets(item)"><Plus :size="17" /></button>
            <button type="button" aria-label="상세 보기" title="상세 보기" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="detail = item"><Info :size="16" /></button>
            <a :href="item.thumb" :download="item.name" aria-label="다운로드" title="다운로드" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Download :size="16" /></a>
          </div>
          <button v-if="tab === 'assets' && scope === 'all' && item.project !== currentProject" type="button"
            class="mt-1.5 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-(--x-brand)/50 bg-(--x-brand)/10 px-3 text-(length:--x-text-sm) font-bold text-(--x-brand) transition hover:bg-(--x-brand)/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            @click="importItems([item])"><CopyPlus :size="15" />이 프로젝트로 가져오기</button>
        </div>
      </article>
      </div>
     </div>
    </div>

    <ul v-else-if="visible.length" class="relative overflow-hidden rounded-2xl border border-(--x-border) bg-(--x-card-muted)" :style="{ height: totalSize + 'px' }">
      <li v-for="vrow in virtualRows" :key="vrow.key" :data-index="vrow.index" :ref="measureRow"
        class="absolute left-0 top-0 flex w-full items-center gap-3 border-b border-(--x-chip) p-2.5 transition"
        :style="{ transform: `translateY(${vrow.start}px)` }"
        :class="selected.has(rows[vrow.index][0].id) ? 'bg-(--x-brand)/[0.07]' : 'hover:bg-white/[0.03]'">
        <template v-for="item in rows[vrow.index]" :key="item.id">
        <button type="button" :aria-pressed="selected.has(item.id)" aria-label="선택" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="toggleSelect(item)">
          <span class="flex h-6 w-6 items-center justify-center rounded-md border transition" :class="selected.has(item.id) ? 'border-(--x-brand) bg-(--x-brand) text-black' : 'border-(--x-border-strong) text-transparent'"><Check :size="15" stroke-width="3" /></span>
        </button>
        <div class="relative h-[54px] w-[96px] shrink-0 overflow-hidden rounded-lg bg-(--x-elevated)">
          <img :src="item.thumb" :alt="item.name" class="h-full w-full object-cover" loading="lazy">
          <span v-if="item.duration" class="absolute bottom-1 right-1 rounded-sm bg-black/70 px-1 py-px text-(length:--x-text-xs) text-white">{{ item.duration }}</span>
        </div>
        <div class="min-w-0 flex-1">
          <p class="truncate text-(length:--x-text-sm) font-semibold text-(--x-text)">{{ item.name }}</p>
          <p class="mt-0.5 truncate text-(length:--x-text-xs) text-(--x-text-3)"><span>{{ item.project }}</span> › <span>{{ item.type }}</span> · <span>{{ item.meta }}</span> · <span>{{ item.origin }}</span><span v-if="item.sourceProject"> · </span><span v-if="item.sourceProject">원본 프로젝트</span><span v-if="item.sourceProject"> {{ item.sourceProject }}</span></p>
        </div>
        <span class="hidden shrink-0 rounded-md bg-white/[0.06] px-1.5 py-0.5 text-(length:--x-text-xs) font-semibold text-(--x-text-soft) sm:block">{{ item.type }}</span>
        <button v-if="tab === 'assets' && scope === 'all' && item.project !== currentProject" type="button" class="flex h-11 shrink-0 items-center gap-2 rounded-xl border border-(--x-brand)/50 bg-(--x-brand)/10 px-3 text-(length:--x-text-sm) font-bold text-(--x-brand) transition hover:bg-(--x-brand)/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="importItems([item])"><CopyPlus :size="15" />이 프로젝트로 가져오기</button>
        <button type="button" aria-label="상세 보기" title="상세 보기" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="detail = item"><Info :size="16" /></button>
        <button type="button" class="flex h-11 shrink-0 items-center gap-1 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="openSend(item)">레퍼런스로 쓰기<ChevronDown :size="14" /></button>
        </template>
      </li>
    </ul>

    <!-- 빈 상태 -->
    <div v-else class="flex flex-col items-center rounded-2xl border border-dashed border-(--x-border) bg-(--x-panel) px-6 py-16 text-center">
      <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05] text-(--x-text-3)"><ImageIcon :size="26" /></span>
      <template v-if="isProjectEmpty">
        <p class="mt-4 text-(length:--x-text-sm) font-bold text-(--x-text)">이 프로젝트에 에셋이 없어요</p>
        <p class="mt-1 max-w-[380px] text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">다른 프로젝트 에셋을 가져오거나 새로 올려서 이 프로젝트에 쌓아보세요.</p>
        <div class="mt-5 flex flex-wrap justify-center gap-2">
          <button type="button" class="flex h-11 items-center gap-2 rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white x-btn-primary" @click="scope = 'all'"><CopyPlus :size="16" />전체에서 가져오기</button>
          <button type="button" class="flex h-11 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="fileInput?.click()"><Upload :size="16" />에셋 올리기</button>
        </div>
      </template>
      <template v-else-if="scopedItems.length">
        <p class="mt-4 text-(length:--x-text-sm) font-bold text-(--x-text)">검색 결과가 없어요</p>
        <p class="mt-1 text-(length:--x-text-sm) text-(--x-text-3)">검색어나 필터를 바꿔보세요.</p>
        <button type="button" class="mt-5 flex h-11 items-center rounded-xl border border-(--x-border) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="resetFilters">필터 초기화</button>
      </template>
      <template v-else>
        <p class="mt-4 text-(length:--x-text-sm) font-bold text-(--x-text)">{{ tab === 'assets' ? '아직 에셋이 없어요' : '아직 만든 결과가 없어요' }}</p>
        <p class="mt-1 max-w-[360px] text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">인물·배경·소품을 올려두면 모든 도구에서 레퍼런스로 바로 쓸 수 있어요.</p>
        <div class="mt-5 flex flex-wrap justify-center gap-2">
          <button type="button" class="flex h-11 items-center gap-2 rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white x-btn-primary" @click="fileInput?.click()"><Upload :size="16" />에셋 올리기</button>
          <a :href="href(toolScreens.create)" class="flex h-11 items-center rounded-xl border border-(--x-border) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-semibold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">이미지 만들기</a>
        </div>
      </template>
    </div>
  </div>

  <!-- 삭제 되돌리기 -->
  <div v-if="deletedBackup" class="absolute bottom-24 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-(--x-border) bg-(--x-elevated) py-2 pl-4 pr-2 shadow-2xl" role="status">
    <span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><span>{{ deletedBackup.items.length }}</span><span>개를 삭제했어요</span></span>
    <button type="button" class="flex h-11 items-center gap-1 rounded-lg px-3 text-(length:--x-text-sm) font-bold text-(--x-brand) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="undoDelete"><RotateCcw :size="15" />되돌리기</button>
  </div>

  <!-- 선택 액션 바 -->
  <div v-if="selected.size" class="inset-x-0 z-20 px-4 pb-4" :class="isMo ? 'sticky bottom-[76px]' : 'absolute bottom-0'">
    <div class="mx-auto flex max-w-[860px] flex-wrap items-center gap-2 rounded-2xl border border-(--x-border-strong) bg-(--x-elevated)/97 p-2 shadow-2xl backdrop-blur">
      <span class="px-2 text-(length:--x-text-sm) font-bold text-(--x-text)"><span>{{ selected.size }}</span><span>개 선택됨</span></span>
      <button type="button" class="flex h-11 items-center rounded-xl px-3 text-(length:--x-text-sm) font-bold text-(--x-text-soft) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="selectAllVisible">보이는 것 모두 선택</button>
      <span class="flex-1" />
      <button v-if="tab === 'assets' && scope === 'all' && importableSelected.length" type="button" class="flex h-11 items-center gap-2 rounded-xl border border-(--x-brand)/50 bg-(--x-brand)/10 px-3 text-(length:--x-text-sm) font-bold text-(--x-brand) transition hover:bg-(--x-brand)/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="importItems(importableSelected)"><CopyPlus :size="15" />이 프로젝트로 가져오기</button>
      <button type="button" class="flex h-11 items-center gap-1 rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white x-btn-primary" @click="openSend()">레퍼런스로 쓰기<ChevronDown :size="15" /></button>
      <a v-if="selectedItems[0]" :href="selectedItems[0].thumb" :download="selectedItems[0].name" class="flex h-11 items-center gap-2 rounded-xl border border-(--x-border) px-3.5 text-(length:--x-text-sm) font-semibold text-(--x-text) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Download :size="15" />다운로드</a>
      <button type="button" class="flex h-11 items-center gap-2 rounded-xl border border-(--x-border) px-3 text-(length:--x-text-sm) font-bold text-(--x-error-soft) transition hover:bg-(--x-error)/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-error)" @click="removeItems(selectedItems)"><Trash2 :size="15" />삭제</button>
      <button type="button" aria-label="선택 해제" class="flex h-11 w-11 items-center justify-center rounded-xl text-(--x-text-2) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="clearSelection"><X :size="17" /></button>
    </div>
  </div>

  <!-- 어느 툴로 보낼지 -->
  <XModal sheet v-if="sendOpen" class="z-40 p-4 sm:items-center" @close="closeSend">
    <div :ref="(el) => { dialogEls.send = el }" role="dialog" aria-modal="true" aria-label="어느 도구에서 쓸까요?" class="x-modal w-full max-w-[420px] rounded-2xl border border-(--x-border) bg-(--x-card) p-3 shadow-2xl">
      <div class="flex items-center gap-2 px-2 pb-2 pt-1">
        <div class="min-w-0 flex-1">
          <p class="text-(length:--x-text-sm) font-bold text-(--x-text)">어느 도구에서 쓸까요?</p>
          <p class="mt-0.5 truncate text-(length:--x-text-xs) text-(--x-text-3)">{{ sendTarget ? sendTarget.name : '' }}<span v-if="!sendTarget"><span>{{ sendCount }}</span><span>개 에셋을 레퍼런스로 가져갑니다</span></span></p>
        </div>
        <button type="button" aria-label="닫기" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-(--x-text-2) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="closeSend"><X :size="18" /></button>
      </div>
      <a v-for="tool in tools" :key="tool.id" :href="href(tool.screen)" class="flex min-h-[48px] items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="sendToTool(tool)">
        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-(--x-brand)"><component :is="tool.icon" :size="19" /></span>
        <span class="min-w-0 flex-1">
          <span class="block text-(length:--x-text-sm) font-bold text-(--x-text)">{{ tool.label }}</span>
          <span class="block truncate text-(length:--x-text-xs) text-(--x-text-3)">{{ tool.desc }}</span>
        </span>
        <span class="text-(--x-text-3)">›</span>
      </a>
    </div>
  </XModal>

  <!-- 프로젝트 복사 -->
  <XModal sheet v-if="copyOpen" class="z-40 p-4 sm:items-center" @close="copyOpen = false">
    <div :ref="(el) => { dialogEls.copy = el }" role="dialog" aria-modal="true" aria-label="프로젝트 복사" class="x-modal w-full max-w-[440px] rounded-2xl border border-(--x-border) bg-(--x-card) p-5 shadow-2xl">
      <div class="flex items-start gap-2">
        <div class="min-w-0 flex-1">
          <p class="text-(length:--x-text-base) font-bold text-(--x-text)">프로젝트 복사</p>
          <p class="mt-0.5 truncate text-(length:--x-text-xs) text-(--x-text-3)">{{ currentProject }}</p>
        </div>
        <button type="button" aria-label="닫기" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-(--x-text-2) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="copyOpen = false"><X :size="18" /></button>
      </div>
      <label class="mt-4 block text-(length:--x-text-xs) font-bold text-(--x-text-2)">새 프로젝트 이름</label>
      <input v-model="copyName" type="text" aria-label="새 프로젝트 이름" class="mt-1.5 h-11 w-full rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-sm text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @keydown.enter="doCopyProject">
      <p class="mt-4 text-(length:--x-text-xs) font-bold text-(--x-text-2)">포함 범위</p>
      <div role="radiogroup" aria-label="포함 범위" class="mt-1.5 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
        <button type="button" role="radio" :aria-checked="copyScope === 'assets'" class="flex h-11 flex-1 items-center justify-center rounded-(--x-radius-md) text-(length:--x-text-sm) font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="copyScope === 'assets' ? 'bg-(--x-brand) text-(--x-on-brand)' : 'text-(--x-text-2) hover:bg-(--x-elevated)'" @click="copyScope = 'assets'">에셋 포함</button>
        <button type="button" role="radio" :aria-checked="copyScope === 'settings'" class="flex h-11 flex-1 items-center justify-center rounded-(--x-radius-md) text-(length:--x-text-sm) font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="copyScope === 'settings' ? 'bg-(--x-brand) text-(--x-on-brand)' : 'text-(--x-text-2) hover:bg-(--x-elevated)'" @click="copyScope = 'settings'">설정만</button>
      </div>
      <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">생성 기록은 복사되지 않아요. 복사된 에셋에는 원본 프로젝트가 출처로 표시됩니다.</p>
      <label class="mt-3 flex min-h-[44px] cursor-pointer items-center gap-2.5 text-(length:--x-text-sm) font-semibold text-(--x-text)">
        <input v-model="copySwitch" type="checkbox" class="h-5 w-5 accent-(--x-brand)">복사 후 새 프로젝트로 전환
      </label>
      <div class="mt-4 flex gap-2">
        <button type="button" class="flex h-11 flex-1 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="copyOpen = false">취소</button>
        <button type="button" class="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white x-btn-primary" @click="doCopyProject"><CopyPlus :size="16" />복사하기</button>
      </div>
    </div>
  </XModal>

  <!-- 프로젝트 이름 변경 -->
  <XModal sheet v-if="renameOpen" class="z-40 p-4 sm:items-center" @close="renameOpen = false">
    <div :ref="(el) => { dialogEls.rename = el }" role="dialog" aria-modal="true" aria-label="프로젝트 이름 변경" class="x-modal w-full max-w-[440px] rounded-2xl border border-(--x-border) bg-(--x-card) p-5 shadow-2xl">
      <p class="text-(length:--x-text-base) font-bold text-(--x-text)">프로젝트 이름 변경</p>
      <label class="mt-4 block text-(length:--x-text-xs) font-bold text-(--x-text-2)">새 프로젝트 이름</label>
      <input v-model="renameName" type="text" aria-label="새 프로젝트 이름" class="mt-1.5 h-11 w-full rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-sm text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @keydown.enter="doRenameProject">
      <div class="mt-4 flex gap-2">
        <button type="button" class="flex h-11 flex-1 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="renameOpen = false">취소</button>
        <button type="button" class="flex h-11 flex-1 items-center justify-center rounded-xl bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white x-btn-primary" @click="doRenameProject">이름 변경</button>
      </div>
    </div>
  </XModal>

  <!-- 영상 전체 다운로드 -->
  <XModal sheet v-if="downloadOpen" class="z-40 p-4 sm:items-center" @close="downloadOpen = false">
    <div :ref="(el) => { dialogEls.download = el }" role="dialog" aria-modal="true" aria-label="영상 전체 다운로드" class="x-modal w-full max-w-[440px] rounded-2xl border border-(--x-border) bg-(--x-card) p-5 shadow-2xl">
      <p class="text-(length:--x-text-base) font-bold text-(--x-text)">영상 전체 다운로드</p>
      <p class="mt-2 text-(length:--x-text-sm) text-(--x-text-2)">{{ `${currentProject}의 영상 ${projectVideos.length}개를 ZIP 파일 하나로 받아요.` }}</p>
      <div class="mt-4 flex gap-2.5 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-3.5">
        <Info :size="16" class="mt-0.5 shrink-0 text-(--x-brand)" aria-hidden="true" />
        <div class="text-(length:--x-text-xs) text-(--x-text-2)">
          <p class="font-bold text-(--x-text)">크레딧은 조직 사이에 옮길 수 없어요.</p>
          <p class="mt-1">영상은 받아서 새 조직 워크스페이스에 올려 주세요.</p>
        </div>
      </div>
      <div class="mt-4 flex gap-2">
        <button type="button" class="flex h-11 flex-1 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="downloadOpen = false">취소</button>
        <button type="button" class="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white x-btn-primary" data-own-action @click="doDownloadAll"><Download :size="15" />ZIP으로 받기</button>
      </div>
    </div>
  </XModal>

  <!-- 생성물 상세: 프롬프트 보관 -->
  <XModal sheet v-if="detail" class="z-40 sm:items-center sm:p-4" @close="detail = null">
    <div :ref="(el) => { dialogEls.detail = el }" role="dialog" aria-modal="true" aria-label="상세 보기" class="x-modal max-h-[92dvh] w-full max-w-[560px] overflow-y-auto rounded-t-2xl border border-(--x-border) bg-(--x-card) shadow-2xl sm:rounded-2xl">
      <div class="relative aspect-video bg-(--x-elevated)">
        <div v-if="detail.kind === 'video'" class="absolute inset-0">
          <ResultVideoPlayer :key="detail.id" :poster="detail.thumb" autoplay class="h-full w-full" />
        </div>
        <img v-else :src="detail.thumb" :alt="detail.name" class="h-full w-full object-cover">
        <button type="button" aria-label="닫기" class="absolute right-3 top-3 z-30 flex h-11 w-11 items-center justify-center rounded-xl bg-black/55 text-white transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="detail = null"><X :size="18" /></button>
        <span v-if="detail.kind !== 'video'" class="absolute bottom-3 left-3 rounded-md bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) font-semibold text-white">{{ detail.type }}</span>
        <span v-if="detail.kind !== 'video' && detail.duration" class="absolute bottom-3 right-3 rounded-md bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) text-white">{{ detail.duration }}</span>
      </div>
      <div class="p-5">
        <p class="text-(length:--x-text-base) font-bold text-(--x-text)">{{ detail.name }}</p>
        <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)"><span>{{ detail.project }}</span><span v-if="detail.sourceProject"> · </span><span v-if="detail.sourceProject">원본 프로젝트</span><span v-if="detail.sourceProject"> {{ detail.sourceProject }}</span></p>

        <div class="mt-4 flex items-center gap-2">
          <p class="flex-1 text-(length:--x-text-xs) font-bold text-(--x-text-2)">사용한 프롬프트</p>
          <button v-if="detail.prompt" type="button" class="flex h-11 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="copyPrompt(detail)"><Copy :size="14" />프롬프트 복사</button>
        </div>
        <p v-if="detail.prompt" class="mt-1.5 rounded-xl border border-(--x-border) bg-(--x-panel) p-3.5 text-(length:--x-text-sm) leading-relaxed text-(--x-text)">{{ detail.prompt }}</p>
        <p v-else class="mt-1.5 rounded-xl border border-dashed border-(--x-border) p-3.5 text-(length:--x-text-sm) text-(--x-text-3)">직접 올린 파일이라 프롬프트가 없어요</p>

        <dl class="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-(length:--x-text-sm)">
          <div><dt class="text-(length:--x-text-xs) font-bold text-(--x-text-3)">모델</dt><dd class="mt-0.5 font-semibold text-(--x-text)">{{ detail.model }}</dd></div>
          <div><dt class="text-(length:--x-text-xs) font-bold text-(--x-text-3)">옵션</dt><dd class="mt-0.5 font-semibold text-(--x-text)">{{ detail.options || detail.meta }}</dd></div>
          <div><dt class="text-(length:--x-text-xs) font-bold text-(--x-text-3)">크레딧</dt><dd class="mt-0.5 font-semibold text-(--x-text)">{{ detail.credit }}</dd></div>
          <div><dt class="text-(length:--x-text-xs) font-bold text-(--x-text-3)">생성 일시</dt><dd class="mt-0.5 font-semibold text-(--x-text)">{{ detail.createdAt }}</dd></div>
          <div><dt class="text-(length:--x-text-xs) font-bold text-(--x-text-3)">종류</dt><dd class="mt-0.5 font-semibold text-(--x-text)">{{ detail.type }}</dd></div>
        </dl>

        <template v-if="detail.refs && detail.refs.length">
          <p class="mt-4 text-(length:--x-text-xs) font-bold text-(--x-text-2)">사용한 레퍼런스</p>
          <div class="mt-1.5 flex flex-wrap gap-2">
            <span v-for="r in detail.refs" :key="r" class="rounded-lg bg-white/[0.06] px-2.5 py-1.5 text-(length:--x-text-xs) font-semibold text-(--x-text)">{{ r }}</span>
          </div>
        </template>

        <div v-if="detail.kind === 'video'" class="mt-5 rounded-xl border border-(--x-border) bg-(--x-panel) p-3">
          <p class="text-(length:--x-text-xs) font-bold text-(--x-text)">1080p 최종 생성</p>
          <p class="mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안 결과는 1080p 최종으로 올릴 수 있어요. 전환 기한 D-11 · 기한이 지나면 최종 생성 버튼이 사라지고 초안만 남아요.</p>
          <a :href="href(14)" class="mt-2.5 flex h-11 items-center justify-center rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" @click="detail = null">1080p 최종 생성</a>
        </div>

        <div class="mt-5 flex flex-wrap gap-2">
          <a v-if="toolScreenByOrigin[detail.origin]" :href="href(toolScreenByOrigin[detail.origin])" class="flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" @click="detail = null"><RefreshCw :size="15" />같은 설정으로 다시 만들기</a>
          <button type="button" class="flex h-11 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-(--x-border) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="detail = null; openSend(detail)">레퍼런스로 쓰기<ChevronDown :size="15" /></button>
          <a :href="detail.thumb" :download="detail.name" aria-label="다운로드" title="다운로드" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Download :size="16" /></a>
        </div>
      </div>
    </div>
  </XModal>
  <CardEditScreen v-if="cardEditOpen" :project="currentProject" :kind="projectKind" :thumbs="thumbs" :device="device" @close="cardEditOpen = false" />
</div>
</template>

<style scoped>
.library-skeleton { display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:12px; }
.library-skeleton-card { overflow:hidden; border:1px solid var(--x-border); border-radius:var(--x-radius-lg); background:var(--x-card-muted); padding-bottom:12px; }
.library-skeleton-thumb,.library-skeleton-line,.library-skeleton-button { background:linear-gradient(100deg,var(--x-elevated) 40%,var(--x-border) 50%,var(--x-elevated) 60%); background-size:200% 100%; animation:library-skeleton-shimmer 1.2s ease-in-out infinite; }
.library-skeleton-thumb { aspect-ratio:16/9; }
.library-skeleton-line { height:12px; margin:14px 12px 0; border-radius:var(--x-radius-sm); width:55%; }
.library-skeleton-line.wide { width:78%; }
.library-skeleton-button { height:44px; margin:16px 12px 0; border-radius:var(--x-radius-md); }
@keyframes library-skeleton-shimmer { from { background-position:120% 0; } to { background-position:-80% 0; } }
@media (prefers-reduced-motion: reduce) { .library-skeleton-thumb,.library-skeleton-line,.library-skeleton-button { animation:none; } }
</style>
