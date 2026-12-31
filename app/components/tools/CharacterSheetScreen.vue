<!-- 캐릭터 시트 — 실제 동작 화면 (2026-12-31)
     인물 사진과 프롬프트를 왼쪽 열에 같이 둔다(탭으로 나누지 않음, 2026-12-31 Cha).
     왼쪽 열에 입력(사진/프롬프트/이름/의상), 중앙 열에 미리보기·결과와
     그 아래 모델·해상도/저장 안내/만들기 버튼을 둔다(2026-12-31 Cha 자리 교체).
     둘 중 하나는 필수, 둘 다 넣어도 된다. 둘 다 있으면 사진이 정본이고
     프롬프트는 추가 지시로 붙는다. 의상은 하나로 통합(액세서리 포함, 사진 최대 6장,
     의상 프롬프트)이며 선택이다(2026-12-31 Cha).
     생성 전 중앙은 템플릿 예시, 생성 후에는 최신 결과가 그 자리에 표시되고
     오른쪽 목록에서 고른 시트도 중앙에 표시된다.
     → 견적 확인·승인 → 서버 생성 → 이 화면 세션에서만 표시
     → 로컬 저장(기기 다운로드)·라이브러리 저장(계정, 운영 연동 전 안내만)
     → 플렉스보드·영상 생성으로 전달 (2026-12-31 Cha 저장 버튼 2개).
     과금은 모델별 정책 단가(별표5). 기본 Nano Banana Pro 2K = 59cr 확정(2026-12-31 Cha).
     우선 Nano Banana Pro만 연다(2026-12-31 Cha). 토큰 미설정·단가 미확인은
     가짜 차감·가짜 성공 없이 안내로 막는다. 레이아웃은 폭 기준 반응형, 헤더·메뉴는 공통 셸. -->
<script setup>
import { computed, ref, watch } from 'vue'
import { Check, Download, ImagePlus, Library, Pencil, Plus, RefreshCw, Trash2, X } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { libraryAccount } from '~/composables/useAccount'
import { createLibraryCatalog } from '~/data/library-assets'
import { useReferenceTransferStore } from '~/stores/reference-transfer'
import { IMAGE_MODELS, imagePrice } from '~/data/models'
import {
  CHARACTER_SHEET_DEFAULT_MODEL, CHARACTER_SHEET_DEFAULT_RESOLUTION, CHARACTER_SHEET_LIMITS,
  characterSheetPrice, checkSheetFile, isCharacterSheetGeneratable,
  validateCharacterSheetInputs,
} from '#shared/character-sheet'
defineProps({
  device: { type: String, required: true }, // 호환용. 레이아웃은 폭 기준 반응형
})

// ── 입력 ────────────────────────────────────────────────────────────────
// 인물 사진과 프롬프트를 같이 둔다. 둘 중 하나는 필수, 둘 다 넣어도 된다.
const sheetName = ref('')
const extraPrompt = ref('')
const reference = ref(null) // { name, dataUrl }
// 의상은 하나로 통합한다 (착용 액세서리 포함). 사진은 최대 6장.
const outfit = ref({ text: '', images: [] }) // images: [{ name, dataUrl }]
const outfitImagesMax = CHARACTER_SHEET_LIMITS.outfitImagesMax
const fieldError = ref({}) // field -> message
const formError = ref('')

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}
async function pickFile(event, apply, field) {
  const file = event.target.files?.[0]
  event.target.value = ''
  if (!file) return
  const problem = checkSheetFile(file)
  if (problem) {
    fieldError.value = { ...fieldError.value, [field]: problem }
    return
  }
  fieldError.value = { ...fieldError.value, [field]: '' }
  apply({ name: file.name, dataUrl: await readFile(file) })
}

async function pickOutfitFiles(event) {
  const files = [...(event.target.files ?? [])]
  event.target.value = ''
  if (!files.length) return
  const room = outfitImagesMax - outfit.value.images.length
  if (room <= 0) {
    fieldError.value = { ...fieldError.value, outfitImages: `의상 사진은 최대 ${outfitImagesMax}장까지 넣을 수 있어요.` }
    return
  }
  const accepted = []
  let problem = files.length > room ? `의상 사진은 최대 ${outfitImagesMax}장까지 넣을 수 있어요.` : ''
  for (const file of files.slice(0, room)) {
    const fileProblem = checkSheetFile(file)
    if (fileProblem) { problem = fileProblem; continue }
    accepted.push({ name: file.name, dataUrl: await readFile(file) })
  }
  outfit.value.images = [...outfit.value.images, ...accepted]
  fieldError.value = { ...fieldError.value, outfitImages: problem }
}
function removeOutfitImage(index) {
  outfit.value.images = outfit.value.images.filter((_, i) => i !== index)
  fieldError.value = { ...fieldError.value, outfitImages: '' }
}

// 의상 참고 이미지는 프로젝트 에셋에서도 여러 장 고를 수 있다 (기존 피커 유지)
const catalog = computed(() => createLibraryCatalog(libraryAccount.value).assets.filter(a => a.kind === 'image'))
const projects = computed(() => ['전체', ...new Set(catalog.value.map(a => a.project))])
const pickerOpen = ref(false)
const project = ref('전체')
const draft = ref([]) // 고른 에셋 id 배열 (여러 장)
const pickerItems = computed(() => catalog.value.filter(a => project.value === '전체' || a.project === project.value))
const pickerRoom = computed(() => outfitImagesMax - outfit.value.images.length)
function openPicker() { pickerOpen.value = true; project.value = '전체'; draft.value = [] }
function togglePick(id) {
  if (draft.value.includes(id)) draft.value = draft.value.filter(v => v !== id)
  else if (draft.value.length < pickerRoom.value) draft.value = [...draft.value, id]
}
function confirmPick() {
  const picked = draft.value
    .map(id => catalog.value.find(a => a.id === id))
    .filter(Boolean)
    .slice(0, pickerRoom.value)
    .map(asset => ({ name: asset.name, dataUrl: asset.thumb }))
  outfit.value.images = [...outfit.value.images, ...picked]
  fieldError.value = { ...fieldError.value, outfitImages: '' }
  pickerOpen.value = false
}

// ── 모델·해상도·품질 (우선 Nano Banana Pro만 연다, 2026-12-31 Cha) ──────
// 다른 모델 단가표(shared/character-sheet.ts)는 남겨 두고 화면 노출만 제거한다.
const sheetModels = IMAGE_MODELS.filter(m => m.id === CHARACTER_SHEET_DEFAULT_MODEL)
const modelId = ref(CHARACTER_SHEET_DEFAULT_MODEL)
const spec = computed(() => sheetModels.find(m => m.id === modelId.value) ?? sheetModels[0])
const resolution = ref(CHARACTER_SHEET_DEFAULT_RESOLUTION)
const quality = ref('Medium')
const modelOptions = computed(() => sheetModels.map(m => ({
  value: m.id,
  label: m.label,
  desc: m.desc,
})))
const resolutionOptions = computed(() => spec.value.resolutions.map(v => ({ value: v, label: v })))
const qualityOptions = computed(() => (spec.value.qualityOptions ?? []).map(v => ({ value: v, label: v })))
const generatable = computed(() => isCharacterSheetGeneratable(modelId.value))
watch(modelId, () => {
  resolution.value = spec.value.resolutions.includes('2K') ? '2K' : spec.value.resolutions[0]
  quality.value = (spec.value.qualityOptions ?? []).includes('Medium')
    ? 'Medium'
    : (spec.value.qualityOptions?.[0] ?? 'Medium')
})
const refCount = computed(() => (reference.value ? 1 : 0) + outfit.value.images.length)
// 견적 1장 기준. imagePrice가 null인 Kling Image O1·Grok Imagine Pro는
// 정책 별표5의 개명 단가(Kling Image 4.0·Grok Imagine Image 2.0)로 보완한다.
const localPrice = computed(() =>
  imagePrice(spec.value, resolution.value, 1, { refImages: refCount.value, quality: quality.value })
  ?? characterSheetPrice(modelId.value, resolution.value, refCount.value, quality.value))

function currentInputs() {
  return {
    name: sheetName.value.trim(),
    referenceImage: reference.value?.dataUrl || '',
    outfitText: outfit.value.text.trim(),
    outfitImages: outfit.value.images.map(image => image.dataUrl),
    extraPrompt: extraPrompt.value.trim(),
  }
}

// ── 견적 → 승인 → 생성 ──────────────────────────────────────────────────
const serverQuote = ref(null) // 서버 재계산 견적 { creditCost, generatable, tokenConfigured, configured }
const quoteLoading = ref(false)
const confirmOpen = ref(false)
const making = ref(false)
const pendingInputs = ref(null)
const pendingSelection = ref(null) // { model, resolution, quality, refCount }

const quoteLabel = computed(() =>
  localPrice.value === null ? '단가 확인 중' : `${localPrice.value.toLocaleString('ko-KR')}크레딧`)

async function loadServerQuote(selection) {
  quoteLoading.value = true
  try {
    serverQuote.value = await $fetch('/api/character-sheet/quote', { query: selection })
  } catch {
    // 정적 배포 등 서버 라우트가 없는 환경 — 미연결로 취급한다 (가짜 견적 금지)
    serverQuote.value = {
      creditCost: localPrice.value,
      generatable: generatable.value,
      tokenConfigured: false,
      configured: false,
    }
  } finally {
    quoteLoading.value = false
  }
}

function askMake(inputs = currentInputs()) {
  if (making.value) return
  formError.value = ''
  const errors = validateCharacterSheetInputs(inputs)
  fieldError.value = Object.fromEntries(errors.map(e => [e.field, e.message]))
  if (errors.length) {
    formError.value = errors[0].message
    return
  }
  pendingInputs.value = inputs
  pendingSelection.value = {
    model: modelId.value,
    resolution: resolution.value,
    quality: qualityOptions.value.length ? quality.value : undefined,
    refCount: (inputs.referenceImage?.trim() ? 1 : 0) + (inputs.outfitImages?.length ?? 0),
  }
  serverQuote.value = null
  confirmOpen.value = true
  loadServerQuote(pendingSelection.value)
}

async function confirmMake() {
  if (making.value || !pendingInputs.value || !serverQuote.value?.configured) return
  making.value = true
  formError.value = ''
  try {
    const result = await $fetch('/api/character-sheet/generate', {
      method: 'POST',
      body: { ...pendingInputs.value, ...pendingSelection.value, approved: true, approvedCreditCost: serverQuote.value.creditCost },
    })
    // 브라우저 저장은 안 한다. 이 화면 세션에서만 보여주고, 저장은 버튼으로 한다.
    const made = {
      id: `sheet-${Date.now()}-${sheets.value.length}`,
      name: pendingInputs.value.name,
      image: result.image,
      model: result.model,
      promptVersion: result.promptVersion,
      createdAt: Date.now(),
      inputs: { ...pendingInputs.value },
    }
    sheets.value = [made, ...sheets.value]
    selectedSheetId.value = made.id // 최신 결과를 중앙 예시 자리에 보여준다
    confirmOpen.value = false
    toast.success('캐릭터 시트를 만들었어요 · 이 화면에서만 보여요')
  } catch (e) {
    // 입력은 그대로 두고 재시도할 수 있게 한다. 차감 흉내는 내지 않는다.
    formError.value = e?.data?.message || e?.response?._data?.message
      || '생성에 실패했어요. 입력은 그대로 있으니 다시 시도해 주세요.'
    confirmOpen.value = false
  } finally {
    making.value = false
  }
}

// ── 만든 시트 (이 화면 세션에서만 표시) ─────────────────────────────────
// 새로고침하면 사라진다. 로컬 저장은 기기 다운로드, 라이브러리 저장은
// 계정 저장이라 운영 연동 전에는 안내만 띄운다 (2026-12-31 Cha).
const sheets = ref([])
// 중앙에 보여줄 시트. 생성 직후에는 최신 결과, 목록에서 고르면 그 시트.
// 고른 시트가 삭제되면 최신 시트로 돌아가고, 없으면 템플릿 예시를 보여준다.
const selectedSheetId = ref(null)
const selectedSheet = computed(() =>
  sheets.value.find(s => s.id === selectedSheetId.value) ?? sheets.value[0] ?? null)

const renameTarget = ref(null)
const renameText = ref('')
function confirmRename() {
  const name = renameText.value.trim()
  if (!name || !renameTarget.value) return
  const sheet = sheets.value.find(s => s.id === renameTarget.value.id)
  if (sheet) sheet.name = name
  renameTarget.value = null
  toast.success('이름을 바꿨어요')
}
const deleteTarget = ref(null)
function confirmDelete() {
  if (!deleteTarget.value) return
  sheets.value = sheets.value.filter(s => s.id !== deleteTarget.value.id)
  deleteTarget.value = null
  toast.success('시트를 삭제했어요')
}
function saveSheetLocally(sheet) {
  const a = document.createElement('a')
  a.href = sheet.image
  a.download = `${sheet.name || 'character-sheet'}.png`
  a.click()
}
function saveSheetToLibrary() {
  // 운영 연동 전에는 저장된 것처럼 하지 않는다.
  toast.info('운영 연동 후 계정 라이브러리에 저장돼요')
}
function regenerate(sheet) {
  askMake({ name: sheet.name, ...sheet.inputs })
}

// ── 플렉스보드·영상 생성으로 전달 ───────────────────────────────────────
// 기존 라이브러리 전달 방식(Pinia 스토어 + #screen-N 이동)을 그대로 쓴다.
// 도착 화면의 레퍼런스 슬롯이 소비한다. 슬롯 한도를 넘으면 도착 화면이
// 넘은 레퍼런스를 비활성으로 표시한다 (LibraryReferencePanel 기존 동작).
const referenceTransfer = useReferenceTransferStore()
function stageSheet(sheet, target) {
  referenceTransfer.stage(target, [{
    id: sheet.id,
    name: sheet.name,
    kind: 'character',
    type: '인물',
    project: '캐릭터 시트',
    origin: '캐릭터 시트',
    meta: '3패널',
    thumb: sheet.image,
    fav: false,
    date: sheet.createdAt,
    prompt: '',
    model: sheet.model,
    options: '3패널',
    refs: [],
    credit: '',
    createdAt: new Date(sheet.createdAt).toISOString().slice(0, 16).replace('T', ' '),
  }])
  toast.success(target === 'flex' ? '프로젝트를 열면 장면 설정 레퍼런스에 들어가요' : '영상 생성 레퍼런스에 넣었어요')
}
</script>

<template>
    <main class="x-responsive-tool x-page-tool" data-own-action>
      <div class="x-page-head mb-0!">
        <div class="flex items-center gap-2">
        <h1 class="x-h1">캐릭터 시트</h1>
        <span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">차기</span>
        </div>
        <p class="x-subtitle max-w-(--x-w-885)">회색 배경에 정면 전신 · 후면 전신 · 얼굴 클로즈업 3패널로 만들어요. 항상 이 템플릿 형태예요.</p>
      </div>
      <!-- 전 도구 3열 (결-45): 입력(사진·프롬프트·이름·의상) / 미리보기·견적·만들기 / 결과 -->
      <div class="mt-4 flex gap-4 service-tool-layout">
        <div class="service-tool-refcol">
          <p class="service-tool-refcol-head">레퍼런스</p>
          <div>
            <p class="text-(length:--x-text-xs)">인물 사진 · 선택 (프롬프트와 둘 중 하나)</p>
            <div v-if="reference" class="relative mt-2 overflow-hidden rounded-(--x-radius-md) border border-(--x-border)">
              <img :src="reference.dataUrl" :alt="reference.name" class="block aspect-[4/3] w-full object-cover">
              <span class="block truncate px-2 py-1 text-(length:--x-text-xs) text-(--x-text)">{{ reference.name }}</span>
              <XIconButton type="button" aria-label="인물 사진 빼기" title="빼기" class="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-md bg-(--x-black)/60 text-(--x-white)" @click="reference = null"><X :size="13" /></XIconButton>
            </div>
            <label v-else class="mt-2 flex h-49.5 cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-(--x-border) bg-(--x-white)/3 px-3 text-center focus-within:ring-2 focus-within:ring-(--x-brand)">
              <ImagePlus :size="20" aria-hidden="true" />
              <span class="text-(length:--x-text-sm) font-semibold">사진 넣기</span>
              <span class="text-(length:--x-text-xs) text-(--x-text-3)">JPG·PNG·WebP · 10MB까지</span>
              <input type="file" accept="image/jpeg,image/png,image/webp" class="sr-only" aria-label="인물 레퍼런스 사진 넣기" data-reference-input @change="pickFile($event, v => (reference = v), 'referenceImage')">
            </label>
            <p v-if="fieldError.referenceImage" class="mt-1.5 text-(length:--x-text-xs) font-semibold text-(--x-error-soft)" role="alert">{{ fieldError.referenceImage }}</p>
          </div>
          <div>
            <label for="pc-07-extra-prompt" class="block text-(length:--x-text-xs)">프롬프트 · 선택 (사진과 둘 중 하나)</label>
            <XTextarea id="pc-07-extra-prompt" v-model="extraPrompt" rows="3" maxlength="1000" placeholder="예) 30대 여성, 긴 검은 머리 / 표정은 부드럽게" aria-label="프롬프트" :invalid="Boolean(fieldError.extraPrompt)" class="mt-2 w-full" data-extra-prompt />
            <p class="mt-1.5 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">사진이나 프롬프트 둘 중 하나만 쓰면 돼요. 둘 다 넣어도 되는데, 그때는 사진이 기준이고 프롬프트는 추가 지시로 붙어요. 3패널 템플릿 구조는 바뀌지 않아요. {{ extraPrompt.length.toLocaleString('ko-KR') }} / 1,000자</p>
            <p v-if="fieldError.extraPrompt" class="mt-1.5 text-(length:--x-text-xs) font-semibold text-(--x-error-soft)" role="alert">{{ fieldError.extraPrompt }}</p>
          </div>
          <div>
            <label for="pc-07-name" class="block text-(length:--x-text-xs)">이름 · 필수</label>
            <XInput id="pc-07-name" v-model="sheetName" placeholder="예) 유나 — 해변 운전자" maxlength="60" :invalid="Boolean(fieldError.name)" class="mt-2 w-full" data-sheet-name />
            <p v-if="fieldError.name" class="mt-1.5 text-(length:--x-text-xs) font-semibold text-(--x-error-soft)" role="alert">{{ fieldError.name }}</p>
          </div>
          <div>
            <p class="text-(length:--x-text-xs)">의상 · 선택</p>
            <p class="mt-1.5 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">의상 사진이나 의상 프롬프트 둘 중 하나만 쓰면 돼요. 둘 다 넣어도 돼요.</p>
            <div v-if="outfit.images.length" class="mt-2 flex flex-wrap gap-2" data-outfit-images>
              <div v-for="(image, index) in outfit.images" :key="`${image.name}-${index}`" class="relative w-[calc((100%-1rem)/3)] shrink-0 overflow-hidden rounded-(--x-radius-md) border border-(--x-border)">
                <img :src="image.dataUrl" :alt="image.name" class="block aspect-square w-full object-cover">
                <span class="block truncate px-2 py-1 text-(length:--x-text-xs) text-(--x-text)">{{ image.name }}</span>
                <XIconButton type="button" :aria-label="`의상 사진 빼기 ${image.name}`" title="빼기" class="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-md bg-(--x-black)/60 text-(--x-white)" data-remove-outfit @click="removeOutfitImage(index)"><X :size="13" /></XIconButton>
              </div>
            </div>
            <div class="mt-2 flex flex-wrap items-center gap-1.5">
              <label class="inline-flex cursor-pointer items-center gap-1 rounded-md border border-(--x-border) px-3 py-1.5 text-(length:--x-text-sm) focus-within:ring-2 focus-within:ring-(--x-brand)" :class="outfit.images.length >= outfitImagesMax ? 'pointer-events-none opacity-50' : ''">
                <Plus :size="14" aria-hidden="true" />사진 올리기
                <input type="file" accept="image/jpeg,image/png,image/webp" multiple class="sr-only" aria-label="의상 사진 올리기" data-outfit-input @change="pickOutfitFiles">
              </label>
              <XButton size="sm" variant="outline" class="gap-1 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" :disabled="outfit.images.length >= outfitImagesMax" data-pick="outfit" @click="openPicker"><Plus :size="14" />프로젝트에서</XButton>
              <span class="text-(length:--x-text-xs) text-(--x-text-3)">최대 {{ outfitImagesMax }}장 · {{ outfit.images.length }}장 넣음</span>
            </div>
            <label for="pc-07-outfit-prompt" class="mt-3 block text-(length:--x-text-xs)">의상 프롬프트</label>
            <XInput id="pc-07-outfit-prompt" v-model="outfit.text" placeholder="예) 검은 정장, 흰 셔츠, 안경" aria-label="의상 프롬프트" maxlength="300" class="mt-2 w-full" data-outfit-prompt />
            <p v-if="fieldError.outfitImages || fieldError.outfitText" class="mt-1.5 text-(length:--x-text-xs) font-semibold text-(--x-error-soft)" role="alert">{{ fieldError.outfitImages || fieldError.outfitText }}</p>
          </div>
          <p class="pt-3 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">손에 드는 소품은 만들지 않아요. 안경·모자처럼 착용하는 것만 넣을 수 있어요.</p>
        </div>
      <XCard class="gap-0 py-0 h-fit w-full service-tool-panel">
        <CardContent class="space-y-0 p-5">
          <p class="mb-2 text-(length:--x-text-xs) text-(--x-text-3)" data-center-title>{{ selectedSheet ? `만든 시트 · ${selectedSheet.name}` : '시트 미리보기 · 템플릿' }}</p>
          <XCharacterSheet v-if="selectedSheet" :image="selectedSheet.image" :alt="`만든 시트 ${selectedSheet.name} — 정면 전신·후면 전신·얼굴 클로즈업 3패널`" :caption="false" data-center-result />
          <XCharacterSheet v-else />
          <div v-if="selectedSheet" class="mt-3 flex flex-wrap gap-1.5" data-center-save>
            <XButton size="sm" variant="outline" class="gap-1 px-3 text-(length:--x-text-sm) text-(--x-text)" title="내 기기에 파일로 받아요" data-local-save @click="saveSheetLocally(selectedSheet)"><Download :size="14" />로컬 저장</XButton>
            <XButton size="sm" variant="outline" class="gap-1 px-3 text-(length:--x-text-sm) text-(--x-text)" title="계정 라이브러리에 저장해요" data-library-save @click="saveSheetToLibrary"><Library :size="14" />라이브러리 저장</XButton>
          </div>
          <div class="pt-4">
            <p class="text-(length:--x-text-xs) font-medium">모델</p>
            <SelectMenu v-model="modelId" searchable aria-label="모델" :options="modelOptions"><template #default="{ selected }"><XButton variant="outline" class="service-model-btn mt-1 w-full justify-start whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text) min-w-0 max-w-full truncate" data-sheet-model><span>{{ selected.label }}</span></XButton></template></SelectMenu>
            <p class="mt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">{{ spec.desc }}</p>
            <div class="mt-2 flex flex-wrap gap-2">
              <SelectMenu v-model="resolution" aria-label="화질" :options="resolutionOptions"><template #default="{ selected }"><XButton size="sm" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-sheet-resolution>{{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-if="qualityOptions.length" v-model="quality" aria-label="품질" :options="qualityOptions"><template #default="{ selected }"><XButton size="sm" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">품질: {{ selected.label }} ▾</XButton></template></SelectMenu>
            </div>
            <p v-if="!generatable" class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)" data-model-not-connected>이 모델은 생성 서버 연동 전이에요. 견적만 확인할 수 있어요.</p>
          </div>
          <div class="mt-3 flex items-start gap-3"><p class="shrink-0 text-(length:--x-text-xs)">저장 위치</p><p class="text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">라이브러리 저장은 운영 연동 후 가능해요 · 새로고침하면 사라지니 로컬 저장해 주세요</p></div>
          <p v-if="formError" class="mt-3 rounded-md border border-(--x-border) bg-(--x-white)/3 px-3 py-2 text-(length:--x-text-xs) font-semibold text-(--x-error-soft)" role="alert" data-form-error>{{ formError }}</p>
          <div class="mt-3">
            <XButton size="lg" type="button" class="w-full justify-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold" :disabled="making" data-make-sheet @click="askMake()">{{ making ? '만드는 중' : '캐릭터 시트 만들기' }}<span class="text-(length:--x-text-xs) font-normal text-black/70">{{ quoteLabel }}</span></XButton>
          </div>
        </CardContent>
      </XCard>
      <div class="min-w-0 flex-1 service-tool-results">
      <h2 class="m-0 text-(length:--x-text-sm) font-semibold">만든 시트 · {{ sheets.length }}장</h2>
      <p class="mt-1.5 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">만든 시트는 이 화면에서만 보여요. 새로고침하면 사라지니 로컬 저장해 주세요.</p>
      <p v-if="!sheets.length" class="mt-3 rounded-md border border-dashed border-(--x-border) px-3 py-6 text-center text-(length:--x-text-xs) text-(--x-text-3)">아직 만든 시트가 없어요. 인물 사진이나 프롬프트를 넣고 만들어 보세요.</p>
      <div v-else class="mt-2 grid grid-cols-2 gap-2 pb-4" data-made-sheets>
        <XCard v-for="sh in sheets" :key="sh.id" class="w-full min-w-0 gap-0 overflow-hidden py-0" :class="selectedSheet?.id === sh.id ? 'ring-2 ring-(--x-brand)' : ''" data-sheet-card>
          <XMenuItem type="button" class="block w-full cursor-pointer p-0" :aria-label="`${sh.name} 중앙에 보기`" :aria-pressed="selectedSheet?.id === sh.id" :title="`${sh.name} 중앙에 보기`" data-select-sheet @click="selectedSheetId = sh.id">
            <img :src="sh.image" :alt="sh.name" class="block aspect-[16/9] w-full object-cover" loading="lazy">
          </XMenuItem>
          <CardContent class="px-3 pt-2 pb-3">
            <p class="truncate text-(length:--x-text-sm) font-medium" :title="sh.name">{{ sh.name }}</p>
            <div class="mt-2 flex flex-col gap-1.5">
              <XButton size="sm" as="a" href="#screen-41" variant="outline" class="w-full justify-center whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" title="이 시트를 플렉스보드 참조로 써요" @click="stageSheet(sh, 'flex')">플렉스보드에 쓰기</XButton>
              <XButton size="sm" as="a" href="#screen-13" variant="outline" class="w-full justify-center whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" title="이 시트를 영상 생성 참조로 보내요" data-send-video @click="stageSheet(sh, 'video')">영상 생성으로 보내기</XButton>
              <div class="flex flex-wrap gap-1.5">
                <XButton size="sm" variant="outline" class="gap-1 px-2.5 text-(length:--x-text-xs)" :disabled="making" @click="regenerate(sh)"><RefreshCw :size="13" />다시 만들기</XButton>
                <XButton size="sm" variant="outline" class="gap-1 px-2.5 text-(length:--x-text-xs)" @click="renameTarget = sh; renameText = sh.name"><Pencil :size="13" />이름 수정</XButton>
                <XButton size="sm" variant="outline" class="gap-1 px-2.5 text-(length:--x-text-xs)" title="내 기기에 파일로 받아요" data-local-save @click="saveSheetLocally(sh)"><Download :size="13" />로컬 저장</XButton>
                <XButton size="sm" variant="outline" class="gap-1 px-2.5 text-(length:--x-text-xs)" title="계정 라이브러리에 저장해요" data-library-save @click="saveSheetToLibrary"><Library :size="13" />라이브러리 저장</XButton>
                <XButton size="sm" variant="outline" class="gap-1 px-2.5 text-(length:--x-text-xs)" @click="deleteTarget = sh"><Trash2 :size="13" />삭제</XButton>
              </div>
            </div>
          </CardContent>
        </XCard>
      </div>
      </div>
      </div>

      <!-- 견적 확인·승인 -->
      <XModal v-if="confirmOpen" title="만들기 전에 확인해 주세요" size="sm" sheet @close="confirmOpen = false">
        <div v-if="quoteLoading" class="py-2 text-(length:--x-text-sm) text-(--x-text-3)" role="status">크레딧 확인 중</div>
        <template v-else-if="serverQuote && serverQuote.creditCost === null">
          <p class="text-(length:--x-text-sm) font-semibold leading-relaxed" data-quote-unknown>단가 확인 중이라 만들 수 없어요.</p>
          <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">입력은 그대로 남아 있어요. 차감된 크레딧은 없어요.</p>
          <div class="mt-4 flex justify-end gap-2">
            <XButton class="px-4 font-bold" @click="confirmOpen = false">확인</XButton>
          </div>
        </template>
        <template v-else-if="serverQuote && !serverQuote.generatable">
          <p class="text-(length:--x-text-sm) leading-relaxed"><strong>{{ pendingInputs?.name }}</strong> 시트 견적은 <strong>{{ serverQuote.creditCost.toLocaleString('ko-KR') }}크레딧</strong>이에요.</p>
          <p class="mt-2 text-(length:--x-text-sm) font-semibold leading-relaxed" data-quote-not-connected>이 모델은 생성 서버 연동 전이에요. 견적만 확인할 수 있어요.</p>
          <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">입력은 그대로 남아 있어요. 차감된 크레딧은 없어요.</p>
          <div class="mt-4 flex justify-end gap-2">
            <XButton class="px-4 font-bold" @click="confirmOpen = false">확인</XButton>
          </div>
        </template>
        <template v-else-if="serverQuote && !serverQuote.configured">
          <p class="text-(length:--x-text-sm) leading-relaxed"><strong>{{ pendingInputs?.name }}</strong> 시트 견적은 <strong>{{ serverQuote.creditCost.toLocaleString('ko-KR') }}크레딧</strong>이에요.</p>
          <p class="mt-2 text-(length:--x-text-sm) font-semibold leading-relaxed" data-quote-unconfigured>생성 서버가 아직 연결되지 않았어요.</p>
          <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">입력은 그대로 남아 있어요. 차감된 크레딧은 없어요.</p>
          <div class="mt-4 flex justify-end gap-2">
            <XButton class="px-4 font-bold" @click="confirmOpen = false">확인</XButton>
          </div>
        </template>
        <template v-else-if="serverQuote">
          <p class="text-(length:--x-text-sm) leading-relaxed"><strong>{{ pendingInputs?.name }}</strong> 시트를 만들면 <strong>{{ serverQuote.creditCost.toLocaleString('ko-KR') }}크레딧</strong>이 필요해요.</p>
          <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">실패하면 결과물이 저장되지 않아요. 이 프리뷰에서는 실제 잔액 차감이 일어나지 않아요.</p>
          <div class="mt-4 flex justify-end gap-2">
            <XButton variant="outline" class="px-4" :disabled="making" @click="confirmOpen = false">취소</XButton>
            <XButton class="px-4 font-bold" :disabled="making" data-confirm-make @click="confirmMake">{{ making ? '만드는 중' : '승인하고 만들기' }}</XButton>
          </div>
        </template>
      </XModal>

      <!-- 이름 수정 -->
      <XModal v-if="renameTarget" title="이름 수정" size="sm" sheet @close="renameTarget = null">
        <label for="sheet-rename" class="block text-(length:--x-text-xs)">이름</label>
        <XInput id="sheet-rename" v-model="renameText" maxlength="60" class="mt-2 w-full" @keydown.enter="confirmRename" />
        <div class="mt-4 flex justify-end gap-2">
          <XButton variant="outline" class="px-4" @click="renameTarget = null">취소</XButton>
          <XButton class="px-4 font-bold" :disabled="!renameText.trim()" @click="confirmRename">저장</XButton>
        </div>
      </XModal>

      <!-- 삭제 확인 -->
      <XModal v-if="deleteTarget" title="시트를 삭제할까요?" size="sm" sheet role="alertdialog" @close="deleteTarget = null">
        <p class="text-(length:--x-text-sm) leading-relaxed"><strong>{{ deleteTarget.name }}</strong> 시트가 이 화면에서 삭제돼요.</p>
        <div class="mt-4 flex justify-end gap-2">
          <XButton variant="outline" class="px-4" @click="deleteTarget = null">취소</XButton>
          <XButton variant="danger" class="px-4 font-bold" @click="confirmDelete">삭제</XButton>
        </div>
      </XModal>

      <!-- 프로젝트 에셋 고르기 -->
      <XModal v-if="pickerOpen" title="의상 고르기" size="xl" sheet @close="pickerOpen = false">
        <div class="flex flex-wrap gap-1.5" role="radiogroup" aria-label="프로젝트">
          <XChip v-for="p in projects" :key="p" as="button" type="button" role="radio" :aria-checked="project === p" :active="project === p" class="px-2.5 py-1 text-(length:--x-text-xs)" @click="project = p">{{ p }}</XChip>
        </div>
        <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">여러 장 고를 수 있어요. 최대 {{ outfitImagesMax }}장까지, 지금 {{ outfit.images.length }}장 넣었고 {{ draft.length }}장 골랐어요.</p>
        <div class="mt-3 grid max-h-[50vh] grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4" role="listbox" aria-label="의상 고르기" aria-multiselectable="true">
          <XMenuItem v-for="a in pickerItems" :key="a.id" type="button" role="option" :aria-selected="draft.includes(a.id)" :title="`${a.name} · ${a.project}`" class="relative overflow-hidden rounded-(--x-radius-md) border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="draft.includes(a.id) ? 'border-(--x-brand) ring-1 ring-(--x-brand)' : 'border-(--x-border) hover:border-(--x-border-strong)'" data-pick-item @click="togglePick(a.id)">
            <img :src="a.thumb" :alt="a.name" class="block aspect-square w-full object-cover" loading="lazy">
            <span class="block truncate px-2 py-1 text-(length:--x-text-xs) text-(--x-text)">{{ a.name }}</span>
            <span v-if="draft.includes(a.id)" class="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-(--x-brand) text-(--x-on-brand)"><Check :size="12" /></span>
          </XMenuItem>
        </div>
        <div class="mt-4 flex justify-end gap-2">
          <XButton variant="outline" class="px-4" @click="pickerOpen = false">취소</XButton>
          <XButton class="px-4 font-bold" :disabled="!draft.length" data-pick-confirm @click="confirmPick">가져오기</XButton>
        </div>
      </XModal>
    </main>
</template>
