<!-- 에셋 라이브러리 허브 — 프로젝트(생성 기록/에셋) 공용. 모든 툴이 여기서 에셋을 가져가고, 여기서 어느 툴로든 보낸다. -->
<script setup>
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue'
import { useVirtualizer } from '@tanstack/vue-virtual'
import { useEventListener, useMediaQuery } from '@vueuse/core'
import {
  ArrowUpDown, AudioLines, Box, Building2, Check, ChevronDown, ChevronUp, Clapperboard, CopyPlus, Download, Film,
  Copy, FolderMinus, FolderOpen, FolderPlus, Image as ImageIcon, Info, LayoutGrid, List, MoreHorizontal, Orbit, Pencil, Play, RefreshCw,
  Plus, RotateCcw, Scissors, Search, Star, Trash2, Upload, User, X,
} from '@lucide/vue'
import { toast } from 'vue-sonner'
import { isProjectAdmin, hasWorkspace, libraryAccount, saveAccount } from '~/composables/useAccount'
import { assetSpecFor, checkAssets, DEFAULT_SPEC_MODEL, readAssetFile } from '~/data/asset-spec'
import { modelLabel } from '~/data/models'
import { createLibraryCatalog, LIBRARY_PROJECTS, ORG_LIBRARY_PROJECTS } from '~/data/library-assets'
import { hasLinks, inProject, isLinkedTo, linkTo, renameProjectIn, unlinkFrom } from '~/data/library-links'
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
  { id: 'flex', label: '플렉스보드', desc: '컷에 에셋 연결하기', icon: LayoutGrid, screen: toolScreens.value.flex },
  { id: 'blocking', label: '블로킹보드', desc: '장면에 에셋 배치하기', icon: Box, screen: toolScreens.value.blocking },
  { id: 'turn', label: 'Turn', desc: '캐릭터·배경 시트 만들기', icon: Orbit, screen: toolScreens.value.turn },
])

// 개인과 조직은 라이브러리가 따로다 (2026-12-25 Cha). 헤더의 계정을 따라 통째로 바뀌고 서로 가져오지 못한다.
const makeLibrary = (account, projects) => ({ ...createLibraryCatalog(account), projects: [...projects], current: projects[0] })
const libraries = reactive({ personal: makeLibrary('personal', LIBRARY_PROJECTS), org: makeLibrary('org', ORG_LIBRARY_PROJECTS) })
const libraryField = key => computed({ get: () => libraries[libraryAccount.value][key], set: (v) => { libraries[libraryAccount.value][key] = v } })
const assets = libraryField('assets')
const history = libraryField('history')
const libraryOptions = [{ value: 'personal', label: '개인 라이브러리' }, { value: 'org', label: '조직 라이브러리' }]
const canUseOrg = ref(false)
onMounted(() => { canUseOrg.value = hasWorkspace() })
const libraryChoice = computed({
  get: () => libraryAccount.value,
  set: (kind) => {
    saveAccount(kind)
    toast(kind === 'org' ? '조직 계정으로 전환했어요.' : '개인 계정으로 전환했어요.')
  },
})
let seq = Math.max(...Object.values(libraries).flatMap(l => [...l.assets, ...l.history]).map(i => i.id))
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
const projects = libraryField('projects')
const currentProject = libraryField('current')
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
const projectCount = (name, list = items.value) => list.filter(i => inProject(i, name)).length
const projectOptions = computed(() => [
  { value: '__all__', label: '전체 프로젝트', badge: String(items.value.length) },
  ...projects.value.map(name => ({ value: name, label: name, badge: String(projectCount(name)) })),
])
const scopedItems = computed(() => scope.value === 'all' ? items.value : items.value.filter(i => inProject(i, currentProject.value)))
const scopedCount = (t) => {
  const list = t === 'assets' ? assets.value : history.value
  return scope.value === 'all' ? list.length : list.filter(i => inProject(i, currentProject.value)).length
}
const tabItems = computed(() => [
  { value: 'history', label: '생성 기록', count: scopedCount('history') },
  { value: 'assets', label: '에셋', count: scopedCount('assets') },
])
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
// 모달의 Esc·포커스는 XModal이 맡는다. 여기서는 프로젝트 ⋯ 메뉴만 Esc로 닫는다.
function onMenuKey(e) {
  if (e.key === 'Escape') projMenuOpen.value = false
}

// 삭제와 빼기는 다르다: 원본은 삭제, 연결만 된 에셋은 이 프로젝트에서 빼고 원본은 남긴다.
const linkedHere = item => scope.value === 'project' && isLinkedTo(item, currentProject.value)
const selectedLinked = computed(() => selectedItems.value.filter(linkedHere))
const selectedOriginals = computed(() => selectedItems.value.filter(i => !linkedHere(i)))
const deleteAsk = ref(null) // 연결된 프로젝트가 있는 에셋을 지우기 전 확인
function askDelete(list) {
  if (tab.value === 'assets' && list.some(hasLinks)) deleteAsk.value = list
  else removeItems(list)
}
function confirmDelete() {
  removeItems(deleteAsk.value)
  deleteAsk.value = null
}
function deselect(list) {
  const ids = new Set(list.map(i => i.id))
  selected.value = new Set([...selected.value].filter(id => !ids.has(id)))
  return ids
}
function keepBackup(backup) {
  deletedBackup.value = backup
  clearTimeout(undoTimer)
  undoTimer = setTimeout(() => { deletedBackup.value = null }, 8000)
}
function removeItems(list) {
  const ids = deselect(list)
  if (tab.value === 'assets') assets.value = assets.value.filter(i => !ids.has(i.id))
  else history.value = history.value.filter(i => !ids.has(i.id))
  keepBackup({ tab: tab.value, items: list })
}
function unlinkItems(list) {
  assets.value = unlinkFrom(assets.value, deselect(list), currentProject.value)
  keepBackup({ unlinkedFrom: currentProject.value, items: list })
}
function undoDelete() {
  if (!deletedBackup.value) return
  const { tab: t, items: list, unlinkedFrom } = deletedBackup.value
  if (unlinkedFrom) assets.value = linkTo(assets.value, new Set(list.map(i => i.id)), unlinkedFrom)
  else if (t === 'assets') assets.value = [...list, ...assets.value]
  else history.value = [...list, ...history.value]
  deletedBackup.value = null
}
function saveToAssets(item) {
  if (assets.value.some(a => a.name === item.name && a.project === item.project)) { toast('이미 이 프로젝트에 있어요'); return }
  assets.value = [{ ...item, id: ++seq, date: seq }, ...assets.value]
  toast.success('에셋에 저장했어요')
}
// 다른 프로젝트 에셋 가져오기: 복사본을 만들지 않고 원본에 연결한다 (2026-12-25 Cha)
const canImport = item => tab.value === 'assets' && scope.value === 'all' && canManageProject.value && !inProject(item, currentProject.value)
function importItems(list) {
  assets.value = linkTo(assets.value, new Set(list.map(i => i.id)), currentProject.value)
  clearSelection()
  toast.success('이 프로젝트에 원본을 연결했어요')
}
const importableSelected = computed(() => selectedItems.value.filter(canImport))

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
    .filter(i => i.kind === 'video' && inProject(i, currentProject.value))
    .filter(i => !seen.has(i.name) && seen.add(i.name))
})
// 컷 편집에서 고를 영상. 목업 길이("0:08")를 초로 바꾸고, 길이가 없으면 5초로 본다.
const cardEditClips = computed(() => projectVideos.value.filter(v => !v.expired).map((v) => {
  const [m, sec] = (v.duration || '').split(':').map(Number)
  return { name: v.name, thumb: v.thumb, sec: (m || 0) * 60 + (sec || 0) || 5 }
}))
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
    assets.value = linkTo(assets.value, new Set(assets.value.filter(a => inProject(a, from)).map(a => a.id)), name)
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
  assets.value = renameProjectIn(assets.value, from, name)
  history.value = renameProjectIn(history.value, from, name)
  currentProject.value = name
  deletedBackup.value = null
  renameOpen.value = false
  toast.success('프로젝트 이름을 바꿨어요')
}

// 새 프로젝트: 만들면 바로 그 프로젝트로 옮겨 간다
const createOpen = ref(false)
function doCreateProject(name) {
  projects.value = [name, ...projects.value]
  projectValue.value = name
  createOpen.value = false
  toast.success('프로젝트를 만들었어요')
}

// 생성물 상세: 프롬프트·모델·옵션·레퍼런스·크레딧·일시
const detail = ref(null)
const toolScreenByOrigin = computed(() => ({
  '영상 생성': toolScreens.value.video, '이미지 생성': toolScreens.value.image,
  '플렉스보드': toolScreens.value.flex, '블로킹보드': toolScreens.value.blocking, '오디오': 17,
}))
async function copyPrompt(item) {
  try { await navigator.clipboard.writeText(item.prompt || '') } catch { /* 클립보드 불가 환경에서도 안내는 띄운다 */ }
  toast.success('프롬프트를 복사했어요')
}
// 올린 파일이 스펙에 안 맞으면 경고창을 띄운다 (2026-12-27). 맞는 파일은 바로 올린다.
// 파일마다 따로 본다: 합계 길이는 레퍼런스로 넣을 때 확인한다.
const specRejected = ref([])
async function onUpload(e) {
  const files = [...(e.target.files || [])]
  e.target.value = ''
  const read = await Promise.all(files.map(async raw => ({ raw, name: raw.name, file: await readAssetFile(raw) })))
  const results = read.map(item => checkAssets([item], assetSpecFor(DEFAULT_SPEC_MODEL)))
  addUploads(results.flatMap(r => r.ok))
  specRejected.value = [...specRejected.value, ...results.flatMap(r => r.rejected)]
}
const specKeepable = computed(() => specRejected.value.map(r => r.item).filter(i => i.file.kind))
function keepRejected() {
  addUploads(specKeepable.value)
  specRejected.value = []
}
function addUploads(list) {
  for (const { raw: f, file } of list) {
    const kind = file.kind
    const type = kind === 'video' ? '영상' : kind === 'audio' ? '오디오' : '이미지'
    assets.value = [{
      id: ++seq, name: f.name.replace(/\.[^.]+$/, ''), kind, type, project: currentProject.value,
      origin: '업로드', meta: `${Math.max(1, Math.round(f.size / 1024))}KB`,
      thumb: kind === 'audio' ? thumbs[seq % thumbs.length] : URL.createObjectURL(f),
      fav: false, date: seq, prompt: '', model: '—', options: '', refs: [], credit: '—',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '), file,
    }, ...assets.value]
  }
  if (list.length) { switchTab('assets'); scope.value = 'project' }
}
// PC 정본 반응형: 기기가 아니라 폭으로 열 수를 정한다 (모바일 2열)
const narrow = useMediaQuery('(max-width: 640px)')
const medium = useMediaQuery('(max-width: 1023px)')
const colCount = computed(() => narrow.value ? 2 : medium.value ? 3 : 4)
const gridCols = computed(() => `repeat(${colCount.value},minmax(0,1fr))`)
const isMo = computed(() => props.device === 'mo')
// 제목 옆 (i)에 넣는 설명
const aboutText = computed(() => tab.value === 'assets'
  ? '에셋은 프로젝트별로 쌓입니다. 전체 보기에서 다른 프로젝트 에셋을 연결해 모든 도구에서 다시 쓸 수 있어요. 서버 라이브러리가 원본이고, 프로젝트 멤버만 볼 수 있어요.'
  : '만든 결과와 사용한 프롬프트가 프로젝트별로 기한 없이 보관돼요. 다시 로그인해도 그대로 있어요. 서버 라이브러리가 원본이고, 프로젝트 멤버만 볼 수 있어요.')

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
// 라이브러리(개인/조직)가 바뀌면 고르던 것과 열린 창을 모두 비운다.
watch(libraryAccount, () => {
  scope.value = 'project'
  clearSelection()
  resetFilters()
  deletedBackup.value = null
  deleteAsk.value = null
  detail.value = null
  closeSend()
  projMenuOpen.value = createOpen.value = copyOpen.value = renameOpen.value = downloadOpen.value = cardEditOpen.value = false
  showSkeleton()
})
// ---- 위쪽 메뉴 접기 (2026-12-27 큐브베리CEO) ----
// 프로젝트 줄·찾기 줄은 버튼으로 접고, 아래로 스크롤하면 저절로 접힌다. 맨 위로 돌아오면 다시 펴진다.
// 목록 상자가 스크롤되는 PC·태블릿은 줄을 실제로 숨긴다.
// 화면 전체가 스크롤되는 휴대폰은 줄이 저절로 밀려 올라간다. 이때 펼치면 제목 줄 아래에 붙여(sticky) 보여 준다.
const stacked = useMediaQuery('(max-width: 767px)')
const rootEl = ref(null)
const foldEl = ref(null)
const folded = ref(false)
const pinned = ref(false) // 휴대폰: 스크롤한 자리에서 펼침
const scrolledPast = ref(false) // 휴대폰: 접히는 줄이 화면 밖으로 밀려남
let autoFolded = false // 저절로 접힌 것만 저절로 편다
let foldBase = 0 // 여기서 FOLD_AFTER만큼 내려가면 접는다
const FOLD_AFTER = 24
const foldOpen = computed(() => !folded.value && (!scrolledPast.value || pinned.value))
const screenScroller = ref(null)
onMounted(() => { screenScroller.value = rootEl.value?.closest('.screen') })
// 휴대폰에서는 목록 상자가 내용만큼 늘어나 스스로 스크롤되지 않는다
const pageScrolls = () => stacked.value && !!listScrollEl.value && listScrollEl.value.scrollHeight <= listScrollEl.value.clientHeight + 1
const scrollTopNow = () => (pageScrolls() ? screenScroller.value : listScrollEl.value)?.scrollTop ?? 0
function toggleFold() {
  foldBase = scrollTopNow()
  autoFolded = false
  projMenuOpen.value = false
  if (foldOpen.value) {
    if (pinned.value) pinned.value = false
    else folded.value = true
    return
  }
  folded.value = false
  pinned.value = pageScrolls() && foldBase > 0
}
useEventListener(listScrollEl, 'scroll', () => {
  const el = listScrollEl.value
  if (!el || pageScrolls()) return
  const top = el.scrollTop
  foldBase = Math.min(foldBase, top)
  if (folded.value) {
    if (autoFolded && top <= 2) { folded.value = false; autoFolded = false; foldBase = 0 }
    return
  }
  // 접으면 목록 상자가 그만큼 커진다. 목록이 짧으면 맨 위로 튕겨 접힘·펼침이 반복되므로 접지 않는다.
  const room = el.scrollHeight - el.clientHeight - (foldEl.value?.offsetHeight ?? 0)
  if (top - foldBase > FOLD_AFTER && room > FOLD_AFTER * 2) {
    folded.value = autoFolded = true
    projMenuOpen.value = false
  }
}, { passive: true })
useEventListener(screenScroller, 'scroll', () => {
  if (!pageScrolls()) return
  const top = scrollTopNow()
  foldBase = Math.min(foldBase, top)
  scrolledPast.value = !folded.value && top > Math.max(8, (foldEl.value?.offsetHeight ?? 0) - 8)
  if (pinned.value && (top <= 2 || top - foldBase > FOLD_AFTER)) { pinned.value = false; projMenuOpen.value = false }
}, { passive: true })
watch(stacked, () => { folded.value = pinned.value = scrolledPast.value = autoFolded = false; foldBase = 0 })
// 접혀 있을 때 지금 무엇을 보고 있는지 한 줄로 알린다
const foldSummary = computed(() => [
  scope.value === 'all' ? '전체 프로젝트' : currentProject.value,
  kindFilter.value !== 'all' && kindChips.find(c => c.id === kindFilter.value)?.label,
  favOnly.value && '즐겨찾기만',
  query.value.trim(),
].filter(Boolean))
// 탭·프로젝트·보기 방식이 바뀌면 맨 위부터 보여준다.
watch([tab, scope, currentProject, view], () => {
  nextTick(() => virtualizer.value.scrollToOffset(0))
})
</script>

<template>
<div ref="rootEl" class="relative flex min-h-0 flex-1 flex-col" @keydown="onMenuKey">
  <!-- 머리말: 결과가 먼저 보이게 얇게 둔다 (2026-12-27). 설명 문장은 제목 옆 (i)에, 좁은 화면은 이 줄이 헤더 아래에 붙어 있고 라이브러리·탭은 접히는 줄로 내려간다. -->
  <div class="px-6 py-2 max-md:sticky max-md:top-(--service-header-bottom,56px) max-md:z-20 max-md:bg-(--x-panel)" :class="{ 'border-b border-(--x-elevated)': !foldOpen }">
    <div class="flex items-center gap-x-3">
      <div class="flex shrink-0 items-center gap-1.5">
        <h2 :class="isMo ? 'text-(length:--x-text-base) font-bold' : 'text-(length:--x-text-xl) font-semibold'">라이브러리</h2>
        <XHint :text="aboutText" side="bottom" align="start" />
      </div>
      <!-- 개인·조직 라이브러리는 따로다. 고르면 헤더의 계정과 크레딧도 함께 바뀐다. -->
      <SegmentControl v-if="canUseOrg && !stacked" v-model="libraryChoice" class="x-seg-keep w-60 min-w-0 p-0!" aria-label="라이브러리 고르기" :options="libraryOptions" />
      <XTabs v-if="!stacked" v-model="tab" class="shrink-0 flex-nowrap!" label="프로젝트 보기" :tabs="tabItems" />
      <p v-if="!foldOpen && !stacked" class="flex min-w-0 flex-1 max-lg:hidden items-center gap-1.5 truncate text-(length:--x-text-xs) text-(--x-text-2)">
        <template v-for="(part, i) in foldSummary" :key="i"><span v-if="i" aria-hidden="true">·</span><span class="truncate">{{ part }}</span></template>
      </p>
      <div class="ml-auto flex shrink-0 items-center gap-2">
        <XButton size="lg" variant="outline" data-asset-upload aria-label="에셋 올리기" title="에셋 올리기" class="flex items-center gap-2 px-4 text-(length:--x-text-sm) max-sm:w-11 max-sm:justify-center max-sm:px-0 md:max-lg:w-11 md:max-lg:justify-center md:max-lg:px-0" @click="fileInput?.click()">
          <Upload :size="16" /><span class="max-sm:hidden md:max-lg:hidden">에셋 올리기</span>
        </XButton>
        <input ref="fileInput" type="file" accept="image/*,video/*,audio/*" multiple class="hidden" aria-label="에셋 올리기" @change="onUpload">
        <XButton size="icon-lg" variant="outline" :aria-expanded="foldOpen" aria-controls="library-fold" :aria-label="foldOpen ? '위쪽 메뉴 접기' : '위쪽 메뉴 펼치기'" :title="foldOpen ? '위쪽 메뉴 접기' : '위쪽 메뉴 펼치기'" class="flex items-center justify-center px-0" data-own-action @click="toggleFold">
          <ChevronUp v-if="foldOpen" :size="18" /><ChevronDown v-else :size="18" />
        </XButton>
      </div>
    </div>
  </div>

  <!-- 접히는 줄: 프로젝트·찾기 도구막대 -->
  <Transition name="library-fold">
  <div v-show="!folded" id="library-fold" ref="foldEl" class="library-fold bg-(--x-panel)" :class="{ 'is-pinned': pinned }">
  <div class="library-fold-body">
  <div class="px-6">
    <div v-if="stacked" class="mb-2 flex flex-col gap-2">
      <SegmentControl v-if="canUseOrg" v-model="libraryChoice" class="x-seg-keep w-full p-0!" aria-label="라이브러리 고르기" :options="libraryOptions" />
      <XTabs v-model="tab" label="프로젝트 보기" fill :tabs="tabItems" />
    </div>
    <!-- 프로젝트 선택 -->
    <div class="flex flex-wrap items-center gap-2">
      <SelectMenu v-model="projectValue" :options="projectOptions" aria-label="프로젝트 선택" searchable>
        <template #default="{ selected }">
          <XButton size="lg" variant="outline" class="flex items-center gap-2 px-3 text-(length:--x-text-sm) max-sm:min-w-0 max-sm:flex-1 sm:min-w-55">
            <FolderOpen :size="16" class="shrink-0 text-(--x-brand)" />
            <span class="min-w-0 flex-1 truncate text-left">{{ selected?.label }}</span>
            <XChip class="shrink-0 px-1.5 py-px text-(length:--x-text-xs) font-semibold text-(--x-text-2)">{{ selected?.badge }}</XChip>
            <ChevronDown :size="15" class="shrink-0 text-(--x-text-3)" />
          </XButton>
        </template>
      </SelectMenu>
      <XButton size="lg" v-if="isProjectAdmin" variant="outline" class="flex items-center gap-2 px-4 text-(length:--x-text-sm)" data-own-action @click="createOpen = true"><FolderPlus :size="16" />새 프로젝트</XButton>
      <div v-if="isProjectAdmin" class="relative">
        <XButton size="icon-lg" variant="outline" aria-label="프로젝트 메뉴" aria-haspopup="menu" :aria-expanded="projMenuOpen" :disabled="!canManageProject"
          class="flex items-center justify-center disabled:opacity-40"
          @click="projMenuOpen = !projMenuOpen"><MoreHorizontal :size="18" /></XButton>
        <div v-if="projMenuOpen" class="x-popover absolute left-0 top-12 z-30 w-55 max-sm:left-auto max-sm:right-0 rounded-xl border border-(--x-border) bg-(--x-elevated) p-1.5 shadow-2xl" role="menu" aria-label="프로젝트 메뉴">
          <XMenuItem type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2.5 whitespace-nowrap break-keep rounded-(--x-radius-md) px-3 text-left text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="openCopy"><CopyPlus :size="16" class="shrink-0 text-(--x-brand)" />프로젝트 복사</XMenuItem>
          <XMenuItem type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2.5 whitespace-nowrap break-keep rounded-(--x-radius-md) px-3 text-left text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="openRename"><Pencil :size="16" class="shrink-0 text-(--x-brand)" />프로젝트 이름 변경</XMenuItem>
        </div>
      </div>
      <!-- 좁은 화면에서는 줄을 늘리지 않고 옆으로 민다 (종류 필터와 같은 방식) -->
      <div class="flex min-w-0 items-center gap-2 max-lg:overflow-x-auto max-sm:basis-full sm:max-lg:flex-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span class="flex h-11 shrink-0 items-center rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 text-(length:--x-text-xs) font-bold text-(--x-text-2)">{{ projectKind }} 프로젝트</span>
        <a v-if="projectKind === '블로킹보드'" :href="href(42)" class="flex h-10 shrink-0 items-center gap-2 rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) no-underline hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><FolderOpen :size="15" />블로킹보드에서 열기</a>
        <XButton size="lg" variant="outline" :disabled="!canManageProject" title="영상을 컷 카드로 이어 붙이고 AI에게 맡겨요" class="flex shrink-0 items-center gap-2 px-4 text-(length:--x-text-sm) disabled:opacity-40" data-own-action @click="cardEditOpen = true"><Scissors :size="15" />컷 편집</XButton>
        <XButton size="lg" variant="outline" :disabled="!canManageProject || !projectVideos.length" :title="projectVideos.length ? undefined : '이 프로젝트에는 영상이 없어요'" class="flex shrink-0 items-center gap-2 px-4 text-(length:--x-text-sm) disabled:opacity-40" data-own-action @click="downloadOpen = true"><Download :size="15" />영상 전체 다운로드</XButton>
        <a :href="href(45)" class="flex h-10 shrink-0 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-(length:--x-text-sm) font-semibold text-(--x-text) no-underline transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Building2 :size="16" class="text-(--x-brand)" />워크스페이스</a>
      </div>
      <p v-if="!isProjectAdmin" class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><Info :size="13" />프로젝트 만들기와 이름 변경은 조직 관리자(소유자)만 할 수 있어요</p>
      <p v-if="scope === 'all'" class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-2)">
        <span>현재 프로젝트</span><span class="rounded-md bg-white/[0.06] px-1.5 py-0.5 font-semibold text-(--x-text)">{{ currentProject }}</span><span>가져오기 대상</span>
      </p>
    </div>
  </div>

  <!-- 찾기 도구막대 -->
  <div class="border-b border-(--x-elevated) px-6 py-2">
    <div class="flex flex-wrap items-center gap-2">
      <label class="relative min-w-50 flex-1" :class="isMo ? 'w-full basis-full' : 'max-w-75'">
        <XInput v-model="query" type="search" placeholder="이름·프로젝트·프롬프트로 찾기" aria-label="이름·프로젝트·프롬프트로 찾기" class="w-full"><template #icon><Search :size="16" /></template><template #end><XIconButton v-if="query" type="button" aria-label="검색어 지우기" class="flex h-8 w-8 items-center justify-center rounded-lg text-(--x-text-2) hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="query = ''"><X :size="16" /></XIconButton></template></XInput>
      </label>
      <XSelect v-model="sort" aria-label="정렬"><template #icon><ArrowUpDown :size="14" /></template>
          <option value="recent">최신순</option>
          <option value="name">이름순</option>
        </XSelect>
      <div role="group" aria-label="보기 방식" class="flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted)">
        <XIconButton type="button" aria-label="그리드 보기" :aria-pressed="view === 'grid'" class="flex h-9 w-11 items-center justify-center rounded-(--x-radius-md) transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="view === 'grid' ? 'bg-white/10 text-(--x-text)' : 'text-(--x-text-3) hover:bg-white/5'" @click="view = 'grid'"><LayoutGrid :size="17" /></XIconButton>
        <XIconButton type="button" aria-label="리스트 보기" :aria-pressed="view === 'list'" class="flex h-9 w-11 items-center justify-center rounded-(--x-radius-md) transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="view === 'list' ? 'bg-white/10 text-(--x-text)' : 'text-(--x-text-3) hover:bg-white/5'" @click="view = 'list'"><List :size="17" /></XIconButton>
      </div>
      <!-- F7: 종류 필터·즐겨찾기를 같은 줄에 (도구막대 1줄) -->
      <div class="flex gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" :class="isMo ? 'w-full basis-full' : ''" role="group" aria-label="종류 필터">
      <XChip as="button" type="button" :selected="kindFilter === chip.id" v-for="chip in kindChips" :key="chip.id" :aria-pressed="kindFilter === chip.id"
        class="flex h-11 shrink-0 items-center gap-2 px-3.5 text-(length:--x-text-sm)"
        
        @click="kindFilter = chip.id">
        {{ chip.label }}<span class="text-(length:--x-text-xs) opacity-70">{{ kindCount(chip.id) }}</span>
      </XChip>
      <XChip as="button" type="button" :selected="favOnly" :aria-pressed="favOnly"
        class="flex h-11 shrink-0 items-center gap-2 px-3.5 text-(length:--x-text-sm)"
        
        @click="favOnly = !favOnly">
        <Star :size="14" :class="favOnly ? 'fill-(--x-brand)' : 'fill-none'" /><span>즐겨찾기만</span>
      </XChip>
      </div>
    </div>
  </div>
  </div>
  </div>
  </Transition>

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
          <XHitArea type="button" aria-label="상세 보기" title="상세 보기" class="absolute inset-0 block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="detail = item">
            <img :src="item.thumb" :alt="item.name" class="h-full w-full object-cover" loading="lazy">
            <span v-if="item.kind === 'video'" class="absolute inset-0 flex items-center justify-center text-white"><span class="flex h-10 w-10 items-center justify-center rounded-full bg-black/55"><Play :size="18" /></span></span>
            <span v-if="item.kind === 'audio'" class="absolute inset-0 flex items-center justify-center bg-black/35 text-(--x-brand)"><AudioLines :size="30" /></span>
          </XHitArea>
          <XIconButton type="button" :aria-pressed="selected.has(item.id)" aria-label="선택" :class="{ 'is-shown': selected.size > 0 }"
            class="lib-hover-action absolute left-1.5 top-1.5 z-10 flex h-11 w-11 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            @click="toggleSelect(item)">
            <span class="flex h-6 w-6 items-center justify-center rounded-md border transition" :class="selected.has(item.id) ? 'border-(--x-brand) bg-(--x-brand) text-black' : 'border-white/50 bg-black/50 text-transparent group-hover:border-white'">
              <Check :size="15" stroke-width="3" />
            </span>
          </XIconButton>
          <XIconButton type="button" :aria-pressed="item.fav" aria-label="즐겨찾기" :class="{ 'is-shown': item.fav }"
            class="lib-hover-action absolute right-1.5 top-1.5 z-10 flex h-11 w-11 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            @click="item.fav = !item.fav">
            <Star :size="18" :class="item.fav ? 'fill-(--x-brand) text-(--x-brand)' : 'fill-black/45 text-white'" />
          </XIconButton>
          <span class="absolute bottom-2 left-2 rounded-md bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) font-semibold text-white">{{ item.type }}</span>
          <span v-if="item.duration" class="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) text-white">{{ item.duration }}</span>
        </div>
        <div class="p-3">
          <p class="line-clamp-2 break-keep text-(length:--x-text-sm) font-semibold leading-snug text-(--x-text)" :title="item.name">{{ item.name }}</p>
          <p class="mt-0.5 truncate text-(length:--x-text-xs) text-(--x-text-3)"><span>{{ item.project }}</span> › <span>{{ item.type }}</span> · <span>{{ item.meta }}</span><span v-if="item.dateLabel"> · </span><span v-if="item.dateLabel">{{ item.dateLabel }}</span></p>
          <p class="mt-1.5 flex flex-wrap items-center gap-2"><span v-if="linkedHere(item)" class="text-(length:--x-text-xs) text-(--x-text-3)">원본 프로젝트</span><span v-if="linkedHere(item)" class="rounded-md bg-(--x-brand)/15 px-1.5 py-0.5 text-(length:--x-text-xs) font-semibold text-(--x-brand)">{{ item.project }}</span></p>
          <p v-if="item.expired" class="mt-1.5 text-(length:--x-text-xs) text-(--x-error)">다운로드 링크가 만료됐어요</p>
          <div class="mt-2.5 flex flex-wrap gap-2">
            <XButton size="lg" variant="outline" class="flex min-w-35 flex-1 items-center justify-center gap-1 whitespace-nowrap px-3 text-(length:--x-text-sm)" @click="openSend(item)">
              레퍼런스로 쓰기<ChevronDown :size="14" />
            </XButton>
            <XButton size="icon-lg" variant="outline" v-if="tab === 'history'" aria-label="에셋으로 저장" title="에셋으로 저장" class="flex shrink-0 items-center justify-center" @click="saveToAssets(item)"><Plus :size="17" /></XButton>
            <a :href="item.thumb" :download="item.name" aria-label="다운로드" title="다운로드" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Download :size="16" /></a>
          </div>
          <XButton size="lg" variant="outline" v-if="canImport(item)"
            class="mt-1.5 flex w-full items-center justify-center gap-2 px-3 text-(length:--x-text-sm)"
            @click="importItems([item])"><CopyPlus :size="15" />이 프로젝트로 가져오기</XButton>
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
        <XIconButton type="button" :aria-pressed="selected.has(item.id)" aria-label="선택" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="toggleSelect(item)">
          <span class="flex h-6 w-6 items-center justify-center rounded-md border transition" :class="selected.has(item.id) ? 'border-(--x-brand) bg-(--x-brand) text-black' : 'border-(--x-border-strong) text-transparent'"><Check :size="15" stroke-width="3" /></span>
        </XIconButton>
        <div class="relative h-13.5 w-24 shrink-0 overflow-hidden rounded-lg bg-(--x-elevated)">
          <img :src="item.thumb" :alt="item.name" class="h-full w-full object-cover" loading="lazy">
          <span v-if="item.duration" class="absolute bottom-1 right-1 rounded-sm bg-black/70 px-1 py-px text-(length:--x-text-xs) text-white">{{ item.duration }}</span>
        </div>
        <div class="min-w-0 flex-1">
          <p class="truncate text-(length:--x-text-sm) font-semibold text-(--x-text)">{{ item.name }}</p>
          <p class="mt-0.5 truncate text-(length:--x-text-xs) text-(--x-text-3)"><span>{{ item.project }}</span> › <span>{{ item.type }}</span> · <span>{{ item.meta }}</span> · <span>{{ item.origin }}</span><span v-if="linkedHere(item)"> · </span><span v-if="linkedHere(item)">원본 프로젝트</span></p>
        </div>
        <span class="hidden shrink-0 rounded-md bg-white/[0.06] px-1.5 py-0.5 text-(length:--x-text-xs) font-semibold text-(--x-text-soft) sm:block">{{ item.type }}</span>
        <XButton size="lg" variant="outline" v-if="canImport(item)" class="flex shrink-0 items-center gap-2 px-3 text-(length:--x-text-sm)" @click="importItems([item])"><CopyPlus :size="15" />이 프로젝트로 가져오기</XButton>
        <XButton size="icon-lg" variant="outline" aria-label="상세 보기" title="상세 보기" class="flex shrink-0 items-center justify-center" @click="detail = item"><Info :size="16" /></XButton>
        <XButton size="lg" variant="outline" class="flex shrink-0 items-center gap-1 px-3 text-(length:--x-text-sm)" @click="openSend(item)">레퍼런스로 쓰기<ChevronDown :size="14" /></XButton>
        </template>
      </li>
    </ul>

    <!-- 빈 상태 -->
    <div v-else class="flex flex-col items-center rounded-2xl border border-dashed border-(--x-border) bg-(--x-panel) px-6 py-16 text-center">
      <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05] text-(--x-text-3)"><ImageIcon :size="26" /></span>
      <template v-if="isProjectEmpty">
        <p class="mt-4 text-(length:--x-text-sm) font-bold text-(--x-text)">이 프로젝트에 에셋이 없어요</p>
        <p class="mt-1 max-w-95 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">다른 프로젝트 에셋을 가져오거나 새로 올려서 이 프로젝트에 쌓아보세요.</p>
        <div class="mt-5 flex flex-wrap justify-center gap-2">
          <XButton size="lg" class="flex items-center gap-2 px-4 text-(length:--x-text-sm)" @click="scope = 'all'"><CopyPlus :size="16" />전체에서 가져오기</XButton>
          <XButton size="lg" variant="outline" class="flex items-center gap-2 px-4 text-(length:--x-text-sm)" @click="fileInput?.click()"><Upload :size="16" />에셋 올리기</XButton>
        </div>
      </template>
      <template v-else-if="scopedItems.length">
        <p class="mt-4 text-(length:--x-text-sm) font-bold text-(--x-text)">검색 결과가 없어요</p>
        <p class="mt-1 text-(length:--x-text-sm) text-(--x-text-3)">검색어나 필터를 바꿔보세요.</p>
        <XButton size="lg" variant="outline" class="mt-5 flex items-center px-4 text-(length:--x-text-sm)" @click="resetFilters">필터 초기화</XButton>
      </template>
      <template v-else>
        <p class="mt-4 text-(length:--x-text-sm) font-bold text-(--x-text)">{{ tab === 'assets' ? '아직 에셋이 없어요' : '아직 만든 결과가 없어요' }}</p>
        <p class="mt-1 max-w-90 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">인물·배경·소품을 올려두면 모든 도구에서 레퍼런스로 바로 쓸 수 있어요.</p>
        <div class="mt-5 flex flex-wrap justify-center gap-2">
          <XButton size="lg" class="flex items-center gap-2 px-4 text-(length:--x-text-sm)" @click="fileInput?.click()"><Upload :size="16" />에셋 올리기</XButton>
          <a :href="href(toolScreens.create)" class="flex h-10 items-center rounded-xl border border-(--x-border) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-semibold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">이미지 만들기</a>
        </div>
      </template>
    </div>
  </div>

  <!-- 삭제 되돌리기 -->
  <div v-if="deletedBackup" class="absolute bottom-24 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-(--x-border) bg-(--x-elevated) py-2 pl-4 pr-2 shadow-2xl" role="status">
    <span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><span>{{ deletedBackup.items.length }}</span><span>{{ deletedBackup.unlinkedFrom ? '개를 이 프로젝트에서 뺐어요' : '개를 삭제했어요' }}</span></span>
    <XTextButton type="button" class="flex h-11 items-center gap-1 rounded-lg px-3 text-(length:--x-text-sm) font-bold text-(--x-brand) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="undoDelete"><RotateCcw :size="15" />되돌리기</XTextButton>
  </div>

  <!-- 선택 액션 바 -->
  <div v-if="selected.size" class="inset-x-0 z-20 px-4 pb-4" :class="isMo ? 'sticky bottom-19' : 'absolute bottom-0'">
    <div class="mx-auto flex max-w-215 flex-wrap items-center gap-2 rounded-2xl border border-(--x-border-strong) bg-(--x-elevated)/97 p-2 shadow-2xl backdrop-blur">
      <span class="px-2 text-(length:--x-text-sm) font-bold text-(--x-text)"><span>{{ selected.size }}</span><span>개 선택됨</span></span>
      <XTextButton type="button" class="flex h-11 items-center rounded-xl px-3 text-(length:--x-text-sm) font-bold text-(--x-text-soft) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="selectAllVisible">보이는 것 모두 선택</XTextButton>
      <span class="flex-1" />
      <XButton size="lg" variant="outline" v-if="importableSelected.length" class="flex items-center gap-2 px-3 text-(length:--x-text-sm)" @click="importItems(importableSelected)"><CopyPlus :size="15" />이 프로젝트로 가져오기</XButton>
      <XButton size="lg" class="flex items-center gap-1 px-4 text-(length:--x-text-sm)" @click="openSend()">레퍼런스로 쓰기<ChevronDown :size="15" /></XButton>
      <a v-if="selectedItems[0]" :href="selectedItems[0].thumb" :download="selectedItems[0].name" class="flex h-10 items-center gap-2 rounded-xl border border-(--x-border) px-3.5 text-(length:--x-text-sm) font-semibold text-(--x-text) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Download :size="15" />다운로드</a>
      <XButton size="lg" v-if="selectedLinked.length" variant="outline" class="flex items-center gap-2 px-3 text-(length:--x-text-sm)" @click="unlinkItems(selectedLinked)"><FolderMinus :size="15" />이 프로젝트에서 빼기</XButton>
      <XButton size="lg" v-if="selectedOriginals.length" variant="outline" class="flex items-center gap-2 px-3 text-(length:--x-text-sm) text-(--x-error-soft)" @click="askDelete(selectedOriginals)"><Trash2 :size="15" />삭제</XButton>
      <XIconButton type="button" aria-label="선택 해제" class="flex h-11 w-11 items-center justify-center rounded-xl text-(--x-text-2) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="clearSelection"><X :size="17" /></XIconButton>
    </div>
  </div>

  <AssetSpecDialog
    v-if="specRejected.length" :rejected="specRejected" :model="modelLabel(DEFAULT_SPEC_MODEL)"
    note="그래도 올리면 라이브러리에는 보관되지만, 영상을 만들 때 쓰지 못할 수 있어요."
    ok-label="이 파일 빼기" :keep-label="specKeepable.length ? '그래도 올리기' : undefined"
    @close="specRejected = []" @ok="specRejected = []" @keep="keepRejected"
  />

  <!-- 어느 툴로 보낼지 -->
  <XModal sheet v-if="sendOpen" class="z-40" title="어느 도구에서 쓸까요?" @close="closeSend">
    <template #subtitle>{{ sendTarget ? sendTarget.name : '' }}<span v-if="!sendTarget"><span>{{ sendCount }}</span><span>개 에셋을 레퍼런스로 가져갑니다</span></span></template>
      <a v-for="tool in tools" :key="tool.id" :href="href(tool.screen)" class="flex min-h-(--x-h-48) items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="sendToTool(tool)">
        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-(--x-brand)"><component :is="tool.icon" :size="19" /></span>
        <span class="min-w-0 flex-1">
          <span class="block text-(length:--x-text-sm) font-bold text-(--x-text)">{{ tool.label }}</span>
          <span class="block truncate text-(length:--x-text-xs) text-(--x-text-3)">{{ tool.desc }}</span>
        </span>
        <span class="text-(--x-text-3)">›</span>
      </a>
  </XModal>

  <!-- 삭제 전 확인: 연결된 프로젝트가 있다는 사실만 알린다 (2026-12-25 Cha) -->
  <XModal sheet v-if="deleteAsk" class="z-40" title="연결된 프로젝트가 있어요" @close="deleteAsk = null">
      <p class="text-(length:--x-text-sm) text-(--x-text-2)">삭제하면 연결된 프로젝트에서도 보이지 않아요.</p>
      <div class="mt-4 flex gap-2">
        <XButton size="lg" variant="outline" class="flex flex-1 items-center justify-center text-(length:--x-text-sm)" @click="deleteAsk = null">취소</XButton>
        <XButton size="lg" variant="outline" class="flex flex-1 items-center justify-center gap-2 text-(length:--x-text-sm) text-(--x-error-soft)" data-own-action @click="confirmDelete"><Trash2 :size="15" />삭제</XButton>
      </div>
  </XModal>

  <LibraryCreateProject v-if="createOpen" :account="libraryAccount" :projects="projects" @close="createOpen = false" @create="doCreateProject" />

  <!-- 프로젝트 복사 -->
  <XModal sheet v-if="copyOpen" class="z-40" title="프로젝트 복사" :subtitle="currentProject" @close="copyOpen = false">
      <label class="block text-(length:--x-text-xs) font-bold text-(--x-text-2)">새 프로젝트 이름</label>
      <XInput v-model="copyName" aria-label="새 프로젝트 이름" class="mt-1.5 w-full" @keydown.enter="doCopyProject" />
      <p class="mt-4 text-(length:--x-text-xs) font-bold text-(--x-text-2)">포함 범위</p>
      <div role="radiogroup" aria-label="포함 범위" class="mt-1.5 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
        <XMenuItem type="button" role="radio" :aria-checked="copyScope === 'assets'" class="flex h-11 flex-1 items-center justify-center rounded-(--x-radius-md) text-(length:--x-text-sm) font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="copyScope === 'assets' ? 'bg-(--x-brand) text-(--x-on-brand)' : 'text-(--x-text-2) hover:bg-(--x-elevated)'" @click="copyScope = 'assets'">에셋 포함</XMenuItem>
        <XMenuItem type="button" role="radio" :aria-checked="copyScope === 'settings'" class="flex h-11 flex-1 items-center justify-center rounded-(--x-radius-md) text-(length:--x-text-sm) font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="copyScope === 'settings' ? 'bg-(--x-brand) text-(--x-on-brand)' : 'text-(--x-text-2) hover:bg-(--x-elevated)'" @click="copyScope = 'settings'">설정만</XMenuItem>
      </div>
      <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">생성 기록은 복사되지 않아요. 에셋은 복사하지 않고 원본에 연결해요.</p>
      <label class="mt-3 flex min-h-11 cursor-pointer items-center gap-2.5 text-(length:--x-text-sm) font-semibold text-(--x-text)">
        <input v-model="copySwitch" type="checkbox" class="h-5 w-5 accent-(--x-brand)">복사 후 새 프로젝트로 전환
      </label>
      <div class="mt-4 flex gap-2">
        <XButton size="lg" variant="outline" class="flex flex-1 items-center justify-center text-(length:--x-text-sm)" @click="copyOpen = false">취소</XButton>
        <XButton size="lg" class="flex flex-1 items-center justify-center gap-2 text-(length:--x-text-sm)" @click="doCopyProject"><CopyPlus :size="16" />복사하기</XButton>
      </div>
  </XModal>

  <!-- 프로젝트 이름 변경 -->
  <XModal sheet v-if="renameOpen" class="z-40" title="프로젝트 이름 변경" @close="renameOpen = false">
      <label class="block text-(length:--x-text-xs) font-bold text-(--x-text-2)">새 프로젝트 이름</label>
      <XInput v-model="renameName" aria-label="새 프로젝트 이름" class="mt-1.5 w-full" @keydown.enter="doRenameProject" />
      <div class="mt-4 flex gap-2">
        <XButton size="lg" variant="outline" class="flex flex-1 items-center justify-center text-(length:--x-text-sm)" @click="renameOpen = false">취소</XButton>
        <XButton size="lg" class="flex flex-1 items-center justify-center text-(length:--x-text-sm)" @click="doRenameProject">이름 변경</XButton>
      </div>
  </XModal>

  <!-- 영상 전체 다운로드 -->
  <XModal sheet v-if="downloadOpen" class="z-40" title="영상 전체 다운로드" @close="downloadOpen = false">
      <p class="text-(length:--x-text-sm) text-(--x-text-2)">{{ `${currentProject}의 영상 ${projectVideos.length}개를 ZIP 파일 하나로 받아요.` }}</p>
      <div class="mt-4 flex gap-2.5 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-3.5">
        <Info :size="16" class="mt-0.5 shrink-0 text-(--x-brand)" aria-hidden="true" />
        <div class="text-(length:--x-text-xs) text-(--x-text-2)">
          <p class="font-bold text-(--x-text)">크레딧은 조직 사이에 옮길 수 없어요.</p>
          <p class="mt-1">영상은 받아서 새 조직 워크스페이스에 올려 주세요.</p>
        </div>
      </div>
      <div class="mt-4 flex gap-2">
        <XButton size="lg" variant="outline" class="flex flex-1 items-center justify-center text-(length:--x-text-sm)" @click="downloadOpen = false">취소</XButton>
        <XButton size="lg" class="flex flex-1 items-center justify-center gap-2 text-(length:--x-text-sm)" data-own-action @click="doDownloadAll"><Download :size="15" />ZIP으로 받기</XButton>
      </div>
  </XModal>

  <!-- 생성물 상세: 프롬프트 보관 -->
  <XModal sheet v-if="detail" class="z-40" size="lg" label="상세 보기" closable flush @close="detail = null">
      <div class="relative aspect-video bg-(--x-elevated)">
        <div v-if="detail.kind === 'video'" class="absolute inset-0">
          <ResultVideoPlayer :key="detail.id" :poster="detail.thumb" autoplay class="h-full w-full" />
        </div>
        <img v-else :src="detail.thumb" :alt="detail.name" class="h-full w-full object-cover">
        <span v-if="detail.kind !== 'video'" class="absolute bottom-3 left-3 rounded-md bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) font-semibold text-white">{{ detail.type }}</span>
        <span v-if="detail.kind !== 'video' && detail.duration" class="absolute bottom-3 right-3 rounded-md bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) text-white">{{ detail.duration }}</span>
      </div>
      <div class="p-5">
        <p class="text-(length:--x-text-base) font-bold text-(--x-text)">{{ detail.name }}</p>
        <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)"><span v-if="linkedHere(detail)">원본 프로젝트</span><span v-if="linkedHere(detail)"> · </span><span>{{ detail.project }}</span></p>

        <div class="mt-4 flex items-center gap-2">
          <p class="flex-1 text-(length:--x-text-xs) font-bold text-(--x-text-2)">사용한 프롬프트</p>
          <XButton size="lg" variant="outline" v-if="detail.prompt" class="flex items-center gap-2 px-3 text-(length:--x-text-sm)" @click="copyPrompt(detail)"><Copy :size="14" />프롬프트 복사</XButton>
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
          <a :href="href(14)" class="mt-2.5 flex h-10 items-center justify-center rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" @click="detail = null">1080p 최종 생성</a>
        </div>

        <div class="mt-5 flex flex-wrap gap-2">
          <a v-if="toolScreenByOrigin[detail.origin]" :href="href(toolScreenByOrigin[detail.origin])" class="flex h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" @click="detail = null"><RefreshCw :size="15" />같은 설정으로 다시 만들기</a>
          <XButton size="lg" variant="outline" class="flex flex-1 items-center justify-center gap-1 whitespace-nowrap px-4 text-(length:--x-text-sm)" @click="detail = null; openSend(detail)">레퍼런스로 쓰기<ChevronDown :size="15" /></XButton>
          <a :href="detail.thumb" :download="detail.name" aria-label="다운로드" title="다운로드" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Download :size="16" /></a>
        </div>
      </div>
  </XModal>
  <CardEditScreen v-if="cardEditOpen" :project="currentProject" :kind="projectKind" :clips="cardEditClips" :thumbs="thumbs" :device="device" @close="cardEditOpen = false" />
</div>
</template>

<style scoped>
/* 카드의 선택·즐겨찾기는 마우스를 올리거나 키보드로 들어왔을 때만 (UX-038, 2026-12-27).
   하나라도 고르는 중이거나 이미 즐겨찾기면 계속 보인다. 마우스가 없는 기기는 항상 보인다. */
@media (hover: hover) and (pointer: fine) {
  .lib-hover-action { opacity: 0; transition: opacity .15s; }
  .group:hover .lib-hover-action, .group:focus-within .lib-hover-action, .lib-hover-action.is-shown { opacity: 1; }
}
.library-skeleton { display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:12px; }
.library-skeleton-card { overflow:hidden; border:1px solid var(--x-border); border-radius:var(--x-radius-lg); background:var(--x-card-muted); padding-bottom:12px; }
.library-skeleton-thumb,.library-skeleton-line,.library-skeleton-button { background:linear-gradient(100deg,var(--x-elevated) 40%,var(--x-border) 50%,var(--x-elevated) 60%); background-size:200% 100%; animation:library-skeleton-shimmer 1.2s ease-in-out infinite; }
.library-skeleton-thumb { aspect-ratio:16/9; }
.library-skeleton-line { height:12px; margin:14px 12px 0; border-radius:var(--x-radius-sm); width:55%; }
.library-skeleton-line.wide { width:78%; }
.library-skeleton-button { height:44px; margin:16px 12px 0; border-radius:var(--x-radius-md); }
@keyframes library-skeleton-shimmer { from { background-position:120% 0; } to { background-position:-80% 0; } }
@media (prefers-reduced-motion: reduce) { .library-skeleton-thumb,.library-skeleton-line,.library-skeleton-button { animation:none; } }
/* 위쪽 메뉴 접기: 움직이는 동안만 넘치는 부분을 가린다 (프로젝트 ⋯ 메뉴가 잘리지 않게) */
.library-fold { display: grid; grid-template-rows: 1fr; }
.library-fold-body { min-width: 0; min-height: 0; }
.library-fold.is-pinned { position: sticky; top: calc(var(--service-header-bottom, 56px) + 60px); z-index: 15; box-shadow: 0 16px 32px rgba(0,0,0,.45); }
.library-fold-enter-active, .library-fold-leave-active { transition: grid-template-rows .18s ease-out; }
.library-fold-enter-active .library-fold-body, .library-fold-leave-active .library-fold-body { overflow: hidden; }
.library-fold-enter-from, .library-fold-leave-to { grid-template-rows: 0fr; }
@media (prefers-reduced-motion: reduce) { .library-fold-enter-active, .library-fold-leave-active { transition: none; } }
</style>
