<!-- 라이브러리 레퍼런스 슬롯 + 가져오기 피커.
     라이브러리에서 "레퍼런스로 쓰기"로 넘어온 에셋(Pinia)을 소비해 슬롯에 꽂고,
     반대 방향으로 피커(검색·종류 필터·그리드)에서 골라 가져올 수 있다.
     external=true면 슬롯 표시는 부모 화면의 기존 칩이 맡고, 이 컴포넌트는
     가져오기 버튼·피커·전달 수신만 담당한다(@add로 부모에 넘김). -->
<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { Check, FolderOpen, GripVertical, Play, Search, X } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { createLibraryCatalog } from '~/data/library-assets'
import { useReferenceTransferStore } from '~/stores/reference-transfer'
import { referenceTags, useReferenceReorder } from '~/composables/useReferenceReorder'

const props = defineProps({
  target: { type: String, required: true }, // image | video | flex
  limit: { type: Number, default: 0 }, // 0이면 한도 없음
  accept: { type: Array, default: () => ['image', 'character', 'background', 'video', 'audio'] },
  external: { type: Boolean, default: false },
  currentCount: { type: Number, default: 0 },
  compact: { type: Boolean, default: false },
  emptySlots: { type: Boolean, default: false }, // 빈 썸네일 칸 표시(자체 슬롯이 없는 화면만)
})
const emit = defineEmits(['add'])

const store = useReferenceTransferStore()
const slots = ref([]) // external=false일 때 이 패널이 직접 표시하는 슬롯
const pickerOpen = ref(false)
const pickerLoading = ref(false)
const query = ref('')
const kindFilter = ref('all')
const picked = ref(new Set())

const catalog = createLibraryCatalog().assets
const kindChips = computed(() => [
  { id: 'all', label: '전체' },
  { id: 'image', label: '이미지' },
  { id: 'character', label: '캐릭터' },
  { id: 'background', label: '배경' },
  { id: 'video', label: '영상' },
  { id: 'audio', label: '오디오' },
].filter(c => c.id === 'all' || props.accept.includes(c.id)))
const pickerItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  return catalog.filter(a =>
    props.accept.includes(a.kind)
    && (kindFilter.value === 'all' || a.kind === kindFilter.value)
    && (!q || `${a.name} ${a.project} ${a.type} ${a.origin}`.toLowerCase().includes(q)))
})
const totalCount = computed(() => (props.external ? props.currentCount : slots.value.length))
const overLimit = computed(() => props.limit > 0 && totalCount.value > props.limit)
const limitText = computed(() => props.limit > 0 ? `이 모델은 ${props.limit}개까지 쓸 수 있어요` : '쓸 에셋을 골라주세요')
const confirmText = computed(() => `${picked.value.size}개 가져오기`)

function deliver(list, { silent = false } = {}) {
  if (!list.length) return
  if (props.external) {
    emit('add', list)
  } else {
    const seen = new Set(slots.value.map(a => a.id))
    slots.value = [...slots.value, ...list.filter(a => !seen.has(a.id))]
  }
  if (!silent) {
    if (props.limit > 0 && totalCount.value + (props.external ? list.length : 0) > props.limit) {
      toast('모델 한도를 넘어요. 넘은 레퍼런스는 비활성으로 남아요')
    } else {
      toast.success('라이브러리 에셋을 레퍼런스에 넣었어요')
    }
  }
}

onMounted(() => {
  // 라이브러리에서 넘어온 에셋을 슬롯에 꽂는다.
  const pending = store.consume(props.target)
  if (pending.length) deliver(pending)
  window.addEventListener('paste', onPasteImage)
})
onUnmounted(() => window.removeEventListener('paste', onPasteImage))

// 썸네일 클릭: 큰 화면 라이트박스 (Cha 2026-12-19)
const lightboxIndex = ref(null)
const lightboxItems = computed(() => slots.value.map(a => ({ src: a.thumb, label: a.name, kind: a.type || a.kind })))

// 복사·붙여넣기로 참조 이미지 넣기 (Cha 2026-12-19): Ctrl+V / 붙여넣기 버튼
let pasteSeq = 0
function addPastedFiles(files) {
  const images = [...files].filter(f => f.type?.startsWith('image/'))
  if (!images.length) return false
  deliver(images.map(f => ({
    id: `paste-${Date.now()}-${++pasteSeq}`,
    name: f.name && f.name !== 'image.png' ? f.name : '붙여넣은 이미지',
    kind: 'image', type: '이미지', thumb: URL.createObjectURL(f), origin: '', project: '',
  })))
  return true
}
function onPasteImage(e) {
  const files = e.clipboardData?.files
  if (files?.length && addPastedFiles(files)) e.preventDefault()
}
async function pasteFromClipboard() {
  try {
    const items = await navigator.clipboard.read()
    const files = []
    for (const item of items) {
      const type = item.types.find(t => t.startsWith('image/'))
      if (type) files.push(await item.getType(type))
    }
    if (!addPastedFiles(files)) toast('클립보드에 이미지가 없어요. 이미지를 복사한 뒤 Ctrl+V로 붙여넣어 주세요')
  } catch {
    toast('붙여넣기 권한이 없어요. Ctrl+V로 붙여넣어 주세요')
  }
}

const pickerRef = ref(null)
function openPicker() {
  pickerOpen.value = true
  nextTick(() => pickerRef.value?.querySelector('input[type="search"]')?.focus())
  picked.value = new Set()
  query.value = ''
  kindFilter.value = 'all'
  pickerLoading.value = true
  setTimeout(() => { pickerLoading.value = false }, 550)
}
function togglePick(item) {
  const next = new Set(picked.value)
  next.has(item.id) ? next.delete(item.id) : next.add(item.id)
  picked.value = next
}
function confirmPick() {
  const list = catalog.filter(a => picked.value.has(a.id))
  pickerOpen.value = false
  deliver(list)
}
// 되돌리기·참조 모두 빼기 (Cha 2026-12-17): 빼기 전 상태를 쌓아 되돌린다
const undoStack = ref([])
function removeSlot(id) {
  undoStack.value.push([...slots.value])
  slots.value = slots.value.filter(a => a.id !== id)
}
function clearSlots() {
  if (!slots.value.length) return
  undoStack.value.push([...slots.value])
  slots.value = []
}
function undoSlots() {
  const prev = undoStack.value.pop()
  if (prev) slots.value = prev
}
// 슬롯 순서 = 프롬프트 참조 순서(@Image1·@Video1…). 끌어서/방향키로 바꾼다.
const slotTags = computed(() => referenceTags(slots.value, a => a.kind))
const slotOrderText = computed(() => slots.value.map((a, i) => `${slotTags.value[i]} ${a.name}`).join(' · '))
const reorder = useReferenceReorder({
  items: () => slots.value,
  setItems: list => { slots.value = list },
  label: (asset, i, list) => `${asset.name} ${referenceTags(list, a => a.kind)[i]}`,
})
function onPickerKey(e) {
  if (e.key === 'Escape') pickerOpen.value = false
}
</script>

<template>
  <div class="library-ref-panel">
    <div v-if="!external && slots.length" class="mb-2 flex flex-wrap gap-2">
      <div
        v-for="(asset, i) in slots" :key="asset.id" v-bind="reorder.bind(asset, i)"
        tabindex="0" :aria-label="`${slotTags[i]} ${asset.name}, 전체 ${slots.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`"
        class="relative w-[176px] max-w-full shrink-0 rounded-xl border border-(--x-border) bg-(--x-card-muted) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
        :class="limit > 0 && i >= limit ? 'opacity-40 grayscale' : ''"
      >
        <div class="relative aspect-video overflow-hidden bg-(--x-elevated)">
          <button type="button" data-ref-nodrag :aria-label="`${asset.name} 크게 보기`" class="block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="lightboxIndex = i">
            <img :src="asset.thumb" :alt="asset.name" class="h-full w-full object-cover">
          </button>
          <span v-if="asset.kind === 'video'" class="absolute inset-0 flex items-center justify-center text-white"><span class="flex h-7 w-7 items-center justify-center rounded-full bg-black/55"><Play :size="13" /></span></span>
          <span class="absolute bottom-1 left-1 rounded-sm bg-black/70 px-1 py-px text-(length:--x-text-xs) font-semibold text-white">역할 · {{ asset.type }}</span>
          <span class="absolute left-1 top-1 rounded-sm bg-(--x-brand) px-1 py-px text-(length:--x-text-xs) font-bold text-black">{{ slotTags[i] }}</span>
          <span data-ref-handle aria-hidden="true" class="ref-chip-handle absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-md bg-black/70 text-white"><GripVertical :size="13" /></span>
        </div>
        <div class="p-1.5">
          <p class="truncate text-(length:--x-text-xs) font-semibold text-(--x-text)" :title="asset.name">{{ asset.name }}</p>
        </div>
        <button type="button" data-ref-nodrag :aria-label="`${asset.name} 빼기`" class="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/85 text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="removeSlot(asset.id)"><X :size="12" /></button>
      </div>
    </div>
    <div v-if="!external && (slots.length || undoStack.length)" class="mb-2 flex items-center gap-2">
      <button type="button" class="h-8 shrink-0 whitespace-nowrap rounded-lg border border-(--x-border) px-3 text-(length:--x-text-sm) text-(--x-text) disabled:opacity-40" :disabled="!undoStack.length" @click="undoSlots">되돌리기</button>
      <button type="button" class="ml-auto h-8 shrink-0 whitespace-nowrap rounded-lg border border-(--x-border) px-3 text-(length:--x-text-sm) text-(--x-text) disabled:opacity-40" :disabled="!slots.length" @click="clearSlots">참조 모두 빼기</button>
    </div>
    <p v-if="!external && slots.length" class="mb-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">프롬프트에서 <span class="font-semibold text-(--x-text)">{{ slotOrderText }}</span>로 불러요{{ slots.length > 1 ? ' · 끌어서 순서 바꾸기' : '' }}</p>
    <span class="sr-only" role="status" aria-live="polite">{{ reorder.liveMessage.value }}</span>
    <p v-if="overLimit" class="mb-2 text-(length:--x-text-xs) font-semibold text-(--x-error-soft)">모델 한도를 넘어요. 넘은 레퍼런스는 비활성으로 남아요</p>
    <div v-if="emptySlots && !external && !slots.length" class="mb-2 grid grid-cols-3 gap-2">
      <XReferenceSlot label="@Image1" hint="이미지 넣기" @click="openPicker" />
      <XReferenceSlot label="@Image2" hint="이미지 넣기" @click="openPicker" />
      <XReferenceSlot label="@Image3" hint="이미지 넣기" @click="openPicker" />
    </div>
    <div class="rounded-xl border-[1.5px] border-dashed border-(--x-border-strong) bg-white/[0.02] p-3 text-center">
      <p class="mb-2 text-(length:--x-text-xs) font-semibold text-(--x-text-2)">참조 이미지를 여기에 넣어요 · 복사한 이미지는 Ctrl+V로 붙여넣기</p>
      <button
        type="button"
        class="service-ref-import-btn flex h-12 items-center gap-2 whitespace-nowrap rounded-xl border-[1.5px] border-(--x-brand) bg-(--x-brand)/10 px-4 text-(length:--x-text-sm) font-bold text-(--x-brand) transition hover:bg-(--x-brand)/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
        :class="compact ? 'w-full justify-center' : ''"
        @click="openPicker"
      >
        <FolderOpen :size="16" />라이브러리에서 가져오기
      </button>
      <button
        type="button"
        class="mt-2 flex h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-(--x-border) px-4 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
        :class="compact ? 'w-full justify-center' : ''"
        @click="pasteFromClipboard"
      >붙여넣기</button>
    </div>

    <!-- 가져오기 피커: 라이브러리와 같은 검색·종류 필터·그리드 -->
    <XModal sheet v-if="pickerOpen" class="z-[90] p-3" @close="pickerOpen = false" @keydown="onPickerKey">
      <div ref="pickerRef" role="dialog" aria-modal="true" aria-label="라이브러리에서 가져오기" class="x-modal flex max-h-[86dvh] w-full max-w-[680px] flex-col rounded-2xl border border-(--x-border) bg-(--x-card) shadow-2xl">
        <div class="flex items-center gap-2 px-4 pb-2 pt-4">
          <div class="min-w-0 flex-1">
            <p class="text-(length:--x-text-sm) font-bold text-(--x-text)">라이브러리에서 가져오기</p>
            <p class="mt-0.5 text-(length:--x-text-xs) text-(--x-text-3)">{{ limitText }}</p>
          </div>
          <button type="button" aria-label="닫기" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-(--x-text-2) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="pickerOpen = false"><X :size="18" /></button>
        </div>
        <div class="px-4">
          <label class="relative block">
            <Search :size="16" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-(--x-text-3)" />
            <input v-model="query" type="search" placeholder="이름·프로젝트로 찾기" aria-label="이름·프로젝트로 찾기" style="padding-left:40px" class="h-11 w-full rounded-xl border border-(--x-border) bg-(--x-elevated) pr-4 text-sm text-(--x-text) placeholder:text-(--x-text-3) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">
          </label>
          <div class="mt-2.5 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="종류 필터">
            <button
              v-for="chip in kindChips" :key="chip.id" type="button" :aria-pressed="kindFilter === chip.id"
              class="flex h-11 shrink-0 items-center rounded-full border px-3.5 text-(length:--x-text-sm) font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
              :class="kindFilter === chip.id ? 'border-(--x-brand) bg-(--x-brand)/15 text-(--x-brand)' : 'border-(--x-border) bg-(--x-elevated) text-(--x-text-soft) hover:bg-(--x-hover)'"
              @click="kindFilter = chip.id"
            >{{ chip.label }}</button>
          </div>
        </div>
        <div class="min-h-0 flex-1 overflow-y-auto px-4 py-3">
          <div v-if="pickerLoading" class="picker-skeleton" role="status" aria-label="라이브러리 불러오는 중">
            <span class="sr-only">라이브러리 불러오는 중</span>
            <div v-for="n in 8" :key="n" class="picker-skeleton-card"><div class="picker-skeleton-thumb" /><div class="picker-skeleton-line" /></div>
          </div>
          <div v-else-if="pickerItems.length" class="grid grid-cols-2 items-start gap-2.5 [grid-auto-rows:max-content] sm:grid-cols-3">
            <button
              v-for="item in pickerItems" :key="item.id" type="button" :aria-pressed="picked.has(item.id)"
              class="overflow-hidden rounded-xl border bg-(--x-card-muted) text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
              :class="picked.has(item.id) ? 'border-(--x-brand) ring-1 ring-(--x-brand)' : 'border-(--x-border) hover:border-(--x-border-strong)'"
              @click="togglePick(item)"
            >
              <span class="relative block aspect-video overflow-hidden bg-(--x-elevated)">
                <img :src="item.thumb" :alt="item.name" class="h-full w-full object-cover" loading="lazy">
                <span v-if="picked.has(item.id)" class="absolute left-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-md bg-(--x-brand) text-black"><Check :size="15" stroke-width="3" /></span>
                <span class="absolute bottom-1.5 left-1.5 rounded-sm bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) font-semibold text-white">{{ item.type }}</span>
              </span>
              <span class="block p-2">
                <span class="block truncate text-(length:--x-text-xs) font-semibold text-(--x-text)">{{ item.name }}</span>
                <span class="mt-0.5 block truncate text-(length:--x-text-xs) text-(--x-text-3)">{{ item.project }}</span>
              </span>
            </button>
          </div>
          <p v-else class="py-14 text-center text-(length:--x-text-sm) text-(--x-text-3)">검색 결과가 없어요</p>
        </div>
        <div class="flex items-center gap-2 border-t border-(--x-chip) p-3">
          <span class="px-1 text-(length:--x-text-sm) font-bold text-(--x-text)"><span>{{ picked.size }}</span><span>개 선택됨</span></span>
          <span class="flex-1" />
          <button type="button" class="flex h-11 items-center rounded-xl border border-(--x-border) px-4 text-(length:--x-text-sm) font-bold text-(--x-text) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="pickerOpen = false">취소</button>
          <button type="button" :disabled="!picked.size" class="flex h-11 items-center rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) transition hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-40 x-btn-primary" @click="confirmPick">{{ confirmText }}</button>
        </div>
      </div>
    </XModal>
    <ReferenceLightbox v-model="lightboxIndex" :items="lightboxItems" />
  </div>
</template>

<style scoped>
.picker-skeleton { display:grid; grid-template-columns:repeat(auto-fill,minmax(130px,1fr)); gap:10px; }
.picker-skeleton-card { overflow:hidden; border:1px solid var(--x-border); border-radius:var(--x-radius-md); background:var(--x-card-muted); padding-bottom:10px; }
.picker-skeleton-thumb,.picker-skeleton-line { background:linear-gradient(100deg,var(--x-elevated) 40%,var(--x-border) 50%,var(--x-elevated) 60%); background-size:200% 100%; animation:picker-skeleton-shimmer 1.2s ease-in-out infinite; }
.picker-skeleton-thumb { aspect-ratio:16/9; }
.picker-skeleton-line { height:11px; margin:12px 10px 0; border-radius:var(--x-radius-sm); width:70%; }
@keyframes picker-skeleton-shimmer { from { background-position:120% 0; } to { background-position:-80% 0; } }
@media (prefers-reduced-motion: reduce) { .picker-skeleton-thumb,.picker-skeleton-line { animation:none; } }
</style>
