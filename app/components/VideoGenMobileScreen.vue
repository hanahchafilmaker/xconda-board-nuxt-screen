<!-- 영상 생성 모바일 화면 (mo-06·07·08·28·35·36·37·39·40) — VideoGenScreen에서 분리
     (5단계 lint 클릭 파일당 상한). 폼 로직·본문 마크업은 원문 그대로,
     상태 문구·CTA는 app/data/video-gen-status 공통. -->
<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { AudioLines, Bell, ChevronDown, Clapperboard, Clock, Copy, Download, Ellipsis, Folder, Frame, GraduationCap, GripVertical, House, Image as ImageIcon, Import, Lock, Maximize2, Menu, MoveHorizontal, Pencil, Play, Plus, RotateCcw, Star, Trash2, TriangleAlert, Upload, Video, Volume2, X } from '@lucide/vue'
import { VIDEO_MODELS, videoModelOptions, videoPrice } from '~/data/models'
import { useReferenceReorder } from '~/composables/useReferenceReorder'
import { videoGenCfg } from '~/data/video-gen-status'
import resultPoster from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'
import refStill from '~/assets/img/1208/d7628ff5843fbaed2367b9511f610979c88ab072.webp'

const props = defineProps({
  state: { type: String, required: true },
})
const cfg = computed(() => videoGenCfg('mo', props.state))
// 삭제 모달은 모바일에서 열린 채 시작한다 (원본 초기값 그대로)
const showDelete = ref(props.state === 'delete-confirm')
const copyText = (t) => { navigator.clipboard?.writeText(t) }
const promptText = "어두운 콘크리트 벽 앞, 남자가 오른손을 내밀고 손바닥 위에 작은 불씨가 피어오르는 첫 프"
function copyPrompt() { navigator.clipboard?.writeText(promptText) }

// ---- 모바일 폼 로직 (mo-06·07 공통, PC 폼과 이름이 겹치는 변수는 mo 접두사) ----
// moSpec 필드 형태가 배열/객체 어느 쪽이어도 받도록 정규화한다.
const asList = (v) => (Array.isArray(v) ? v : v == null || v === false ? [] : [v])
const optValue = (o) => String(o && typeof o === 'object' ? o.value ?? o.label ?? o.id ?? '' : o)
const optLabel = (o) => String(o && typeof o === 'object' ? o.label ?? o.value ?? o.id ?? '' : o)
const strOptions = (v) => asList(v).map((o) => ({ value: optValue(o), label: optLabel(o) })).filter((o) => o.value)

// 운영레포 기준 모드 (2026-12-17 Cha 지시): 라벨 영문 고정.
// 텍스트/이미지(T2V·I2V)는 모드가 아니라 Ref-to-video 안에서 에셋 참조 유무로 자동 판정한다.
// Video edit는 생성 모드이며 타임라인 편집(다듬기)과 다르다.
const methodOptions = [
  { value: 'reference', label: 'Ref-to-video', icon: Frame },
  { value: 'edit', label: 'Video edit', icon: Pencil },
  { value: 'extend', label: 'Video extend', icon: MoveHorizontal },
  { value: 'firstlast', label: 'First/last frame', icon: ImageIcon },
]
const methodTitles = {
  reference: 'Ref-to-video',
  edit: 'Video edit',
  extend: 'Video extend',
  firstlast: 'First/last frame',
}
const methodDescs = {
  reference: '레퍼런스 유무로 자동 판정돼요 — 없으면 텍스트만으로, 넣으면 참조해서 만들어요.',
  edit: '원본 영상 필수 · 원본을 고쳐서 새로 만들어요.',
  extend: '원본 영상 필수 · 원본 뒤를 이어서 만들어요.',
  firstlast: '첫 프레임과 끝 프레임으로 만들어요.',
}
function normMode(m) {
  const s = optValue(m).toLowerCase()
  if (/edit/.test(s)) return 'edit'
  if (/extend|extension/.test(s)) return 'extend'
  if (/first|last/.test(s)) return 'firstlast'
  if (/ref|image|frame|i2v|text|t2v/.test(s)) return 'reference'
  return s
}
const allowedModesOf = (sp) => {
  const ms = [...new Set(asList(sp.modes).map(normMode))]
  return ms.length ? ms : methodOptions.map((o) => o.value)
}
function normFrame(f) {
  const s = optValue(f).toLowerCase()
  if (/mid|middle/.test(s)) return 'mid'
  if (/end|last/.test(s)) return 'end'
  return 'start'
}
const frameSlotsOf = (sp) => {
  let slots
  if (sp.frames === true) slots = ['start', 'end']
  else if (typeof sp.frames === 'number') slots = sp.frames >= 3 ? ['start', 'mid', 'end'] : sp.frames === 2 ? ['start', 'end'] : sp.frames === 1 ? ['start'] : []
  else slots = [...new Set(asList(sp.frames).map(normFrame))]
  return ['start', 'mid', 'end'].filter((s) => slots.includes(s))
}
const frameLabels = { start: 'Start', mid: 'Mid', end: 'End' }
const durationsOf = (sp) => {
  const opts = asList(sp.durationOptions).map(Number).filter((n) => n > 0)
  if (opts.length) return opts
  if (sp.durationMin && sp.durationMax) {
    const out = []
    for (let s = sp.durationMin; s <= sp.durationMax; s++) out.push(s)
    return out
  }
  return []
}

const modelOptions = videoModelOptions()
const specOf = (id) => VIDEO_MODELS.find((m) => m.id === id) ?? VIDEO_MODELS[0]
const initialSpec = VIDEO_MODELS.find((m) => /Seedance 2\.5/.test(m.label)) ?? VIDEO_MODELS[0]
const model = ref(initialSpec.id)
// 새로고침·화면 이동 후에도 마지막 모델 선택 유지
if (import.meta.client && props.device === 'mo' && (props.state === 'no-duration' || props.state === 'ready')) {
  const saved = localStorage.getItem('xconda-model-video')
  if (saved) model.value = saved
}
watch(model, (id) => { if (import.meta.client) localStorage.setItem('xconda-model-video', id) })
const moSpec = computed(() => specOf(model.value))

const method = ref('reference')
const sourceFilledMo = ref(false) // Video edit·extend 원본 영상 슬롯 (필수)
const moRatio = ref(strOptions(initialSpec.ratios).some((o) => o.value === '16:9') ? '16:9' : strOptions(initialSpec.ratios)[0]?.value ?? '16:9')
const resolution = ref(strOptions(initialSpec.resolutions).some((o) => o.value === '480p') ? '480p' : strOptions(initialSpec.resolutions)[0]?.value ?? '')
const moDuration = ref(props.state === 'ready' ? (durationsOf(initialSpec).includes(5) ? '5' : String(durationsOf(initialSpec)[0] ?? '')) : '')
const moSound = ref(initialSpec.audioDefault ?? true)
const draft = ref(false)
const highQuality = ref(false)
const qualityToggle = ref(false)
const shot = ref('Single')
const negative = ref('')
const moPrompt = ref(props.state === 'ready' ? '어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서' : '')
onMounted(() => { if (!(props.state === 'no-duration' || props.state === 'ready')) return; try { const h = JSON.parse(sessionStorage.getItem('xconda-community-handoff') || 'null'); if (h?.prompt) { moPrompt.value = h.prompt; sessionStorage.removeItem('xconda-community-handoff') } } catch {} })
const notice = ref('')

const allowedModes = computed(() => allowedModesOf(moSpec.value))
const ratioOptions = computed(() => strOptions(moSpec.value.ratios))
const resolutionOptions = computed(() => strOptions(moSpec.value.resolutions))
const durationOptions = computed(() => durationsOf(moSpec.value).map((s) => ({ value: String(s), label: `${s}초` })))
const durationSec = computed(() => (moDuration.value ? Number(moDuration.value) : null))
const shotOptions = computed(() =>
  Array.isArray(moSpec.value.shotMode) && moSpec.value.shotMode.length
    ? strOptions(moSpec.value.shotMode)
    : ['Single', 'Smart Multi', 'Custom Multi'].map((v) => ({ value: v, label: v })),
)

// 모델별 마지막 설정 기억. 처음 가는 모델은 지금 설정을 이어받되, 없는 값은
// 길이만 선택 해제하고 비율·품질은 첫 값으로 바꾸면서 안내를 띄운다.
const moSavedSettings = {}
const snapshot = () => ({
  method: method.value, ratio: moRatio.value, resolution: resolution.value, duration: moDuration.value,
  sound: moSound.value, draft: draft.value, highQuality: highQuality.value,
  qualityToggle: qualityToggle.value, shot: shot.value, negative: negative.value,
})
watch(model, (id, oldId) => {
  if (oldId) moSavedSettings[oldId] = snapshot()
  const sp = specOf(id)
  const notices = []
  const saved = moSavedSettings[id]
  if (saved) {
    method.value = saved.method; moRatio.value = saved.ratio; resolution.value = saved.resolution
    moDuration.value = saved.duration; moSound.value = saved.sound; draft.value = saved.draft
    highQuality.value = saved.highQuality; qualityToggle.value = saved.qualityToggle
    shot.value = saved.shot; negative.value = saved.negative
  } else {
    if (!allowedModesOf(sp).includes(method.value)) {
      method.value = allowedModesOf(sp)[0]
      notices.push(`이 모델은 ${methodTitles[method.value]}만 돼서 생성 방식을 바꿨어요.`)
    }
    const ratios = strOptions(sp.ratios)
    if (ratios.length && !ratios.some((o) => o.value === moRatio.value)) {
      notices.push(`비율 ${moRatio.value}은(는) 이 모델에 없어 ${ratios[0].label}(으)로 바꿨어요.`)
      moRatio.value = ratios[0].value
    }
    const resolutions = strOptions(sp.resolutions)
    if (resolutions.length && !resolutions.some((o) => o.value === resolution.value)) {
      notices.push(`품질 ${resolution.value}은(는) 이 모델에 없어 ${resolutions[0].label}(으)로 바꿨어요.`)
      resolution.value = resolutions[0].value
    }
    if (moDuration.value && !durationsOf(sp).includes(Number(moDuration.value))) {
      moDuration.value = ''
      notices.push('길이는 이 모델에 맞는 값으로 다시 골라 주세요.')
    }
    if (sp.audio === 'toggle') moSound.value = sp.audioDefault ?? moSound.value
    draft.value = false; highQuality.value = false; qualityToggle.value = false
    shot.value = (Array.isArray(sp.shotMode) && sp.shotMode.length ? strOptions(sp.shotMode)[0]?.value : 'Single') ?? 'Single'
  }
  notice.value = notices.join(' ')
})

// 참조 칩 (목업). 종류별·전체 한도를 넘는 칩은 지우지 않고 회색 비활성으로 남긴다.
let chipSeq = 0
const refs = ref(props.state === 'ready' ? [{ id: ++chipSeq, kind: 'image', src: refStill }] : [])
const refLimits = computed(() => (moSpec.value.ref ? {
  image: moSpec.value.ref.image ?? 0,
  video: moSpec.value.ref.video ?? 0,
  audio: moSpec.value.ref.audio ?? 0,
  voice: moSpec.value.ref.voice ?? 0,
  doc: moSpec.value.ref.doc ?? 0,
  total: moSpec.value.ref.total ?? Infinity,
} : null))
const kindLabels = { image: '이미지', video: '영상', audio: '오디오', voice: '음성', doc: '문서' }
const chipStates = computed(() => {
  const counts = {}
  let total = 0
  return refs.value.map((chip) => {
    counts[chip.kind] = (counts[chip.kind] ?? 0) + 1
    total++
    const kindLimit = refLimits.value ? refLimits.value[chip.kind] ?? 0 : 0
    const totalLimit = refLimits.value ? refLimits.value.total : 0
    return { ...chip, no: counts[chip.kind], tag: referenceTag(chip.kind, counts[chip.kind]), excess: counts[chip.kind] > kindLimit || total > totalLimit }
  })
})
const excessCount = computed(() => chipStates.value.filter((c) => c.excess).length)
const activeRefs = computed(() => chipStates.value.filter((c) => !c.excess))
const canAdd = (kind) => {
  if (!refLimits.value) return false
  const kindCount = refs.value.filter((c) => c.kind === kind).length
  return kindCount < (refLimits.value[kind] ?? 0) && refs.value.length < refLimits.value.total
}
const addRef = (kind) => { if (canAdd(kind)) refs.value.push({ id: ++chipSeq, kind }) }
const removeRef = (id) => { refs.value = refs.value.filter((c) => c.id !== id) }
// 라이브러리 에셋을 기존 참조 칩으로 변환한다. 인물·배경은 이미지 참조로 센다.
const addLibraryAssets = (list) => {
  for (const asset of list) {
    const kind = asset.kind === 'character' || asset.kind === 'background' ? 'image' : asset.kind
    refs.value.push({ id: ++chipSeq, kind, src: asset.thumb, name: asset.name, origin: asset.origin })
  }
}
const chipLabel = (chip) => chip.name || (chip.kind === 'video' ? '영상 5초' : `${kindLabels[chip.kind]} ${chip.no}`)
// 칩 순서 = 프롬프트 참조 순서(@Image1·@Video1…). 끌어서/방향키로 바꾼다.
const reorder = useReferenceReorder({
  items: () => refs.value,
  setItems: (list) => { refs.value = list },
  label: (chip, i, list) => `${chip.name || kindLabels[chip.kind]} ${referenceTags(list, (c) => c.kind)[i]}`,
})
const refOrderText = computed(() => chipStates.value.map((c) => `${c.tag} ${chipLabel(c)}`).join(' · '))

// 프레임 슬롯 (목업). 빈 슬롯 클릭 = 넣기, 찬 슬롯 클릭 = 크게 보기, × = 빼기.
const frameFilled = ref({ start: false, mid: false, end: false })
const frameSlots = computed(() => frameSlotsOf(moSpec.value))
const requiredFrames = computed(() => {
  const r = moSpec.value.frameRequired
  if (!r) return []
  if (r === true) return frameSlots.value.slice(0, 1)
  return [...new Set(asList(r).map(normFrame))]
})
const missingFrames = computed(() => requiredFrames.value.filter((s) => !frameFilled.value[s]))

// 라이트박스: 칩/프레임 클릭 시 해당 인덱스로 연다.
const moLightboxIndex = ref(null)
const lightboxItems = computed(() => chipStates.value.map((c) => ({
  src: c.src, label: chipLabel(c), kind: c.kind,
  meta: c.excess ? '한도를 넘어요' : c.origin || (c.kind === 'video' ? '5초' : undefined),
})))
const frameLightboxIndex = ref(null)
const frameLightboxItems = computed(() => frameSlots.value.map((s) => ({
  label: `${frameLabels[s]} 프레임`, kind: 'image', meta: frameFilled.value[s] ? '넣음' : '비어 있음',
})))
const onFrameClick = (slot, i) => {
  if (frameFilled.value[slot]) frameLightboxIndex.value = i
  else frameFilled.value[slot] = true
}

const promptTooLong = computed(() => moSpec.value.promptMax != null && moPrompt.value.length > moSpec.value.promptMax)
const promptTooShort = computed(() => moPrompt.value.trim().length < (moSpec.value.promptMin ?? 0))
const effectiveAudio = computed(() =>
  moSpec.value.audio === 'always' ? true : moSpec.value.audio === 'toggle' ? moSound.value : false)
const moPrice = computed(() => (durationSec.value
  ? videoPrice(moSpec.value, resolution.value, durationSec.value, {
      audio: effectiveAudio.value,
      refVideoSec: activeRefs.value.filter((c) => c.kind === 'video').length * 5,
      refImages: activeRefs.value.filter((c) => c.kind === 'image').length,
      hasVideoRef: activeRefs.value.some((c) => c.kind === 'video'),
    })
  : null))
const blockReason = computed(() => {
  if (!moDuration.value) return '길이를 골라 주세요'
  if (promptTooLong.value) return '장면 설명이 너무 길어요'
  if (promptTooShort.value) return '장면 설명을 적어 주세요'
  if (excessCount.value) return `${excessCount.value}개가 한도를 넘어요`
  if ((method.value === 'edit' || method.value === 'extend') && !sourceFilledMo.value) return '원본 영상을 넣어 주세요'
  if (missingFrames.value.length) return `${frameLabels[missingFrames.value[0]]} 프레임을 넣어 주세요`
  return ''
})
const ctaSummary = computed(() => {
  const parts = [moSpec.value.label, resolution.value, moDuration.value ? `${moDuration.value}초` : '길이 선택 전']
  parts.push(moSound.value ? '소리 켬' : '소리 끔')
  if (moDuration.value) parts.push(moPrice.value != null ? `${moPrice.value.toLocaleString()} 크레딧` : '단가 확인 중')
  return parts.filter(Boolean).join(' · ')
})
const moSoundOptions = [{ value: 'on', label: '켬' }, { value: 'off', label: '끔' }]
const soundStr = computed({
  get: () => (moSound.value ? 'on' : 'off'),
  set: (v) => { moSound.value = v === 'on' },
})

const examples = [
  { label: '손 · 불덩이', text: '어두운 벽 앞, 남자가 손을 내밀자 불씨가 커진다. 카메라는 고정.' },
  { label: '해안 도로 전기차', text: '해 질 녘 해안 도로를 흰색 전기차가 달린다. 카메라는 옆에서 따라간다.' },
  { label: '설원 사다리', text: '눈 덮인 설원 한가운데 사다리가 서 있다. 바람에 눈발이 날린다.' },
]
</script>

<template>
  <template v-if="state === 'no-duration' || state === 'ready'">
<div class="bg-(--x-bg) font-['Noto_Sans_KR',sans-serif]">
<XHeader device="mo" class="h-[72px] gap-2 px-3.5">
<XButton as="a" :href="state === 'ready' ? '#mo-13' : '#mo-06'" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 px-0 text-(length:--x-text-xl) text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)">‹</XButton>
<span class="ml-2 min-w-0 flex-1 whitespace-nowrap text-(length:--x-text-sm) font-extrabold text-(--x-text-strong)">영상 만들기</span>
<XButton as="a" href="#mo-26" variant="outline" aria-label="사용법" class="h-10 w-10 shrink-0 px-0 text-lg text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)"><GraduationCap :size="18" /></XButton>
<XButton as="a" href="#mo-18" variant="ghost" class="flex h-10 shrink-0 items-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)"><Clock :size="18" :stroke-width="2" class="size-[18px] shrink-0" />최근 작업</XButton>
</XHeader>
<div class="px-4 pt-5">
<p class="mb-2.5 text-sm font-bold text-(--x-text-strong)">모델</p>
<SelectMenu v-model="model" searchable aria-label="모델" :options="modelOptions" content-class="min-w-[300px]"><template #default="{ selected }"><XButton variant="ghost" class="block h-auto min-h-12 w-full whitespace-normal border bg-(--x-elevated) px-4 py-2 text-left text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">
<span class="flex items-center gap-2"><span class="whitespace-nowrap text-(length:--x-text-sm) font-bold">{{ selected.label }}</span><XChip v-if="selected.badge" class="px-2 py-0.5 text-(length:--x-text-xs) text-(--x-text-2)">{{ selected.badge }}</XChip><span class="flex-1" /><span class="faq-chevron text-lg text-(--x-text-2)">›</span></span>
<span class="mt-1 block text-xs leading-4 text-(--x-text-2)">{{ moSpec.desc || selected.desc }}</span>
</XButton></template></SelectMenu>
<div v-if="notice" class="mt-2.5 flex items-start gap-2 rounded-xl border border-(--x-brand)/40 bg-(--x-brand)/10 px-3 py-2 text-(length:--x-text-xs) leading-5 text-(--x-text-strong)">
<span class="min-w-0 flex-1">{{ notice }}</span>
<button type="button" aria-label="안내 닫기" class="shrink-0 text-(--x-text-2)" @click="notice = ''"><X :size="14" /></button>
</div>
<p class="mb-4 mt-3.5 text-sm font-bold text-(--x-text-strong)">생성 방식</p>
<div role="radiogroup" aria-label="생성 방식" class="relative flex rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) p-1">
<button v-for="opt in methodOptions.filter((o) => allowedModes.includes(o.value))" :key="opt.value" type="button" role="radio" :aria-checked="method === opt.value"
  class="flex h-11 min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-0 rounded-(--x-radius-md) px-1 py-1 text-center text-(length:--x-text-xs) leading-tight outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)"
  :class="method === opt.value ? 'bg-(--x-brand) font-bold text-(--x-on-brand)' : 'text-(--x-text-2) hover:text-(--x-text)'"
  @click="method = opt.value">
<component :is="opt.icon" :size="20" /><span>{{ opt.label }}</span>
</button>
</div>
<p class="mt-1 text-sm font-bold text-(--x-text-strong)">{{ methodTitles[method] }}</p>
<p class="mt-0 text-(length:--x-text-xs) text-(--x-text-2)">{{ methodDescs[method] }}</p>
<div v-if="method === 'edit' || method === 'extend'" class="pt-4">
<div class="mb-2 flex items-baseline">
<span class="whitespace-nowrap text-sm font-bold text-(--x-text-strong)">원본 영상</span>
<span class="flex-1" />
<span class="whitespace-nowrap text-xs text-(--x-text-2)">필수{{ method === 'edit' && moSpec.id.startsWith('seedance') ? ' · 정확히 1개' : '' }}</span>
</div>
<button type="button" :aria-pressed="sourceFilledMo" class="flex h-11 w-[120px] flex-col items-center justify-center gap-1 rounded-xl border text-(length:--x-text-sm)" :class="sourceFilledMo ? 'border-(--x-brand)/50 bg-gradient-to-br from-(--x-border) to-(--x-panel) text-(--x-text-strong)' : 'border-dashed border-(--x-border) bg-transparent text-(--x-text-2)'" @click="sourceFilledMo = !sourceFilledMo">
<Video :size="20" />
<span>{{ sourceFilledMo ? '원본 영상 · 넣음' : '+ 원본 영상 넣기' }}</span>
</button>
</div>
<div v-if="frameSlots.length" class="pt-4">
<div class="mb-2 flex items-baseline">
<span class="whitespace-nowrap text-sm font-bold text-(--x-text-strong)">프레임</span>
<span class="flex-1" />
<span v-if="missingFrames.length" class="whitespace-nowrap text-xs text-(--x-error-soft)">{{ frameLabels[missingFrames[0]] }} 프레임이 필요해요</span>
</div>
<div class="flex gap-2">
<div v-for="(slot, i) in frameSlots" :key="slot" class="relative h-[76px] w-[76px] shrink-0">
<button type="button" :aria-label="frameFilled[slot] ? `${frameLabels[slot]} 프레임 크게 보기` : `${frameLabels[slot]} 프레임 넣기`"
  class="flex h-11 w-[76px] flex-col items-center justify-center gap-1 rounded-xl border text-(length:--x-text-sm)"
  :class="frameFilled[slot] ? 'border-(--x-brand)/50 bg-gradient-to-br from-(--x-border) to-(--x-panel) text-(--x-text-strong)' : 'border-dashed border-(--x-border) bg-transparent text-(--x-text-2)'"
  @click="onFrameClick(slot, i)">
<span class="font-bold">{{ frameLabels[slot] }}</span>
<span>{{ frameFilled[slot] ? '넣음' : '+' }}</span>
</button>
<button v-if="frameFilled[slot]" type="button" :aria-label="`${frameLabels[slot]} 프레임 빼기`" class="absolute right-[3px] top-[3px] flex h-6 w-6 items-center justify-center rounded-full bg-black/85 text-(--x-text-strong)" @click="frameFilled[slot] = false"><X :size="13" /></button>
</div>
</div>
</div>
<div v-if="refLimits || refs.length" class="mb-2 mt-0 flex items-baseline pt-4">
<span class="whitespace-nowrap text-sm font-bold text-(--x-text-strong)">참조</span>
<span class="flex-1" />
<span class="whitespace-nowrap text-xs text-(--x-text-2)">{{ refs.length }}개 넣음</span>
</div>
<p v-if="refLimits && moSpec.refNote" class="mb-2 text-(length:--x-text-xs) leading-5 text-(--x-text-2)">{{ moSpec.refNote }}</p>
<div v-if="chipStates.length" class="mb-2 flex flex-wrap gap-2">
<div v-for="(chip, i) in chipStates" :key="chip.id" v-bind="reorder.bind(chip, i)" class="relative h-[76px] w-[76px] shrink-0 rounded-xl" :class="chip.excess ? 'opacity-40 grayscale' : ''">
<button type="button" :aria-label="`${chip.tag} ${chipLabel(chip)}, 전체 ${chipStates.length}개 중 ${i + 1}번째. 크게 보기, 방향키로 순서 바꾸기`" data-ref-focus class="relative flex h-11 w-[76px] flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border border-(--x-border) bg-(--x-elevated) text-(length:--x-text-sm) text-(--x-text-strong)" @click="moLightboxIndex = i">
<img v-if="chip.src" :src="chip.src" :alt="chipLabel(chip)" class="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async">
<template v-else>
<ImageIcon v-if="chip.kind === 'image'" :size="20" />
<Video v-else-if="chip.kind === 'video'" :size="20" />
<AudioLines v-else :size="20" />
<span>{{ chipLabel(chip) }}</span>
</template>
<XChip v-if="chip.src" class="absolute bottom-1 left-8 max-w-[44px] truncate bg-black/85 px-1.5 py-px text-(length:--x-text-xs)">{{ chipLabel(chip) }}</XChip><span v-if="chip.origin" class="absolute right-1 top-8 max-w-[68px] truncate rounded-sm bg-black/85 px-1 py-px text-(length:--x-text-xs)">{{ chip.origin }}</span>
<span class="absolute left-1 top-1 rounded-sm bg-(--x-brand) px-0.5 py-px text-(length:--x-text-xs) font-bold text-black">{{ chip.tag }}</span><span data-ref-handle aria-hidden="true" class="ref-chip-handle absolute bottom-1 left-1 flex h-6 w-6 items-center justify-center rounded-md bg-black/70 text-white"><GripVertical :size="13" /></span>
</button>
<button type="button" data-ref-nodrag :aria-label="`${chipLabel(chip)} 빼기`" class="absolute right-[3px] top-[3px] flex h-6 w-6 items-center justify-center rounded-full bg-black/85 text-(--x-text-strong)" @click="removeRef(chip.id)"><X :size="13" /></button>
</div>
</div>
<p v-if="chipStates.length > 1" class="mb-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">끌어서 순서 바꾸기 · 프롬프트 순서: <span class="font-semibold text-(--x-text)">{{ refOrderText }}</span></p>
<span class="sr-only" role="status" aria-live="polite">{{ reorder.liveMessage.value }}</span>
<p v-if="excessCount" class="mb-2 text-(length:--x-text-xs) font-semibold text-(--x-error-soft)">{{ excessCount }}개가 한도를 넘어요. 빼거나 모델을 바꿔주세요</p>
<div v-if="refLimits" class="mb-2"><LibraryReferencePanel target="video" external :accept="[...(refLimits.image ? ['image','character','background'] : []), ...(refLimits.video ? ['video'] : []), ...(refLimits.audio ? ['audio'] : [])]" :current-count="refs.length" :limit="(refLimits?.total ?? 0)" @add="addLibraryAssets" /></div>
<div class="flex flex-wrap gap-2">
<button v-for="kind in ['image', 'video', 'audio'].filter((k) => refLimits && refLimits[k] > 0)" :key="kind" type="button" :disabled="!canAdd(kind)" :title="canAdd(kind) ? undefined : '레퍼런스 한도에 도달했어요. 빼거나 모델을 바꿔주세요'"
  class="flex h-10 items-center gap-2 whitespace-nowrap rounded-xl border border-(--x-border) px-3 text-(length:--x-text-sm)"
  :class="canAdd(kind) ? 'bg-(--x-elevated) text-(--x-text-strong) hover:bg-(--x-hover)' : 'cursor-not-allowed bg-(--x-card-muted) text-(--x-disabled)'"
  @click="addRef(kind)">
<ImageIcon v-if="kind === 'image'" :size="15" /><Video v-else-if="kind === 'video'" :size="15" /><AudioLines v-else :size="15" />
+ {{ kindLabels[kind] }}
</button>
</div>
<div v-if="refLimits" class="mt-2.5 flex gap-2">
<XButton as="a" href="#mo-18" variant="outline" class="h-10 min-w-0 flex-1 justify-center whitespace-nowrap px-3 bg-(--x-elevated) px-0 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)"><Folder :size="18" :stroke-width="2" class="size-[18px] shrink-0" />에셋 관리 · 묶음</XButton>
<XButton as="a" :href="state === 'ready' ? '#mo-14' : '#mo-13'" variant="outline" class="h-10 w-[122px] shrink-0 justify-center whitespace-nowrap bg-(--x-elevated) px-0 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)"><Upload :size="18" :stroke-width="2" class="size-[18px] shrink-0" />파일 올리기</XButton>
</div>
<div class="mb-2 mt-0 flex items-baseline pt-4">
<span class="whitespace-nowrap text-sm font-bold text-(--x-text-strong)">장면 설명</span>
<span class="flex-1" />
<span class="whitespace-nowrap text-xs" :class="promptTooLong ? 'font-bold text-(--x-error-soft)' : 'text-(--x-text-2)'">{{ moPrompt.length.toLocaleString() }} / {{ moSpec.promptMax?.toLocaleString() }}자</span>
</div>
<div class="mb-2.5 flex flex-wrap items-center gap-2">
<template v-if="state === 'no-duration'"><span class="whitespace-nowrap text-xs text-(--x-text-2)">예시로 채우기</span>
<button v-for="ex in examples" :key="ex.label" type="button" class="h-8 shrink-0 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-xs) text-(--x-text-strong) hover:bg-(--x-hover)" @click="moPrompt = ex.text">{{ ex.label }}</button></template><template v-else><button v-for="chip in chipStates.filter((c) => c.kind === 'image')" :key="chip.id" type="button" class="h-[32px] shrink-0 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-xs) text-(--x-text-strong) hover:bg-(--x-hover)" :class="chip.excess ? 'opacity-40' : ''" @click="moPrompt += ` @Image${chip.no}`">+ @Image{{ chip.no }}</button></template>
</div>
<textarea v-model="moPrompt" aria-label="장면 설명" :rows="state === 'ready' ? 5 : 4" :placeholder="moSpec.placeholder || '예) 어두운 벽 앞, 남자가 손을 내밀자 불씨가 커진다. 카메라는 고정.'"
  class="w-full resize-y rounded-xl border bg-(--x-elevated) p-3 text-(length:--x-text-sm) leading-6 text-(--x-text-strong) placeholder:text-(--x-text-2)"
  :class="promptTooLong ? 'border-(--x-error-soft)' : 'border-(--x-border)'" />
<div class="mt-1.5 flex justify-end"><MicButton @transcript="(t) => moPrompt = moPrompt.trim() ? moPrompt.trim() + ' ' + t : t" /></div>
<p v-if="promptTooLong" class="mt-1.5 text-(length:--x-text-xs) font-semibold text-(--x-error-soft)">상한을 {{ (moPrompt.length - moSpec.promptMax).toLocaleString() }}자 넘었어요. 줄여 주세요</p>
<p v-else-if="moSpec.guide" class="mt-1.5 text-(length:--x-text-xs) leading-5 text-(--x-text-2)">{{ moSpec.guide }}</p>
<template v-if="moSpec.negativePrompt">
<div class="mb-2 mt-0 flex items-baseline pt-4">
<span class="whitespace-nowrap text-sm font-bold text-(--x-text-strong)">빼고 싶은 것</span>
<span class="flex-1" />
<span class="whitespace-nowrap text-xs text-(--x-text-2)">선택 · Negative moPrompt</span>
</div>
<textarea v-model="negative" aria-label="빼고 싶은 것" rows="2" placeholder="예) 흔들리는 카메라, 자막" class="w-full resize-y rounded-xl border border-(--x-border) bg-(--x-elevated) p-3 text-(length:--x-text-sm) leading-6 text-(--x-text-strong) placeholder:text-(--x-text-2)" />
</template>
<hr class="mb-0 mt-3.5 border-0 border-t border-(--x-border)">
<div class="mb-0 mt-0 flex items-baseline pt-4">
<span class="whitespace-nowrap text-sm font-bold text-(--x-text-strong)">설정</span>
<span class="flex-1" />
<span class="whitespace-nowrap text-xs text-(--x-text-2)">눌러서 바꾸기</span>
</div>
<div class="grid grid-cols-2 gap-2 pt-2">
<SelectMenu v-model="moRatio" aria-label="비율" :options="ratioOptions"><template #default="{ selected }"><XButton variant="outline" class="flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap bg-(--x-elevated) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">비율 <strong>{{ selected.label }}</strong> <span class="text-(--x-text-2)"><ChevronDown :size="14" /></span></XButton></template></SelectMenu>
<SelectMenu v-model="resolution" aria-label="품질" :options="resolutionOptions"><template #default="{ selected }"><XButton variant="outline" class="flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap bg-(--x-elevated) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">품질 <strong>{{ selected.label }}</strong> <span class="text-(--x-text-2)"><ChevronDown :size="14" /></span></XButton></template></SelectMenu>
<SelectMenu v-model="moDuration" aria-label="길이" :options="durationOptions"><template #default><XButton variant="outline" class="flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap bg-(--x-elevated) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">길이 <strong>{{ moDuration ? `${moDuration}초` : '선택' }}</strong> <span class="text-(--x-text-2)"><ChevronDown :size="14" /></span></XButton></template></SelectMenu>
<div class="flex h-10 items-center gap-2"><span class="w-10 shrink-0 text-center whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-strong)">소리</span><SegmentControl v-model="soundStr" aria-label="소리" size="sm" :options="moSoundOptions" class="min-w-0 flex-1" /></div>
<p v-if="moSpec.audio !== 'toggle'" class="col-span-2 -mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ moSpec.audio === 'always' ? '이 모델은 소리가 항상 함께 생성돼요' : '이 모델은 소리를 만들지 않아요' }}</p>
</div>
<div v-if="moSpec.draft || moSpec.highQuality || moSpec.qualityToggle || moSpec.shotMode" class="mt-2.5 flex flex-col gap-2">
<button v-if="moSpec.draft" type="button" :aria-pressed="draft" class="flex h-10 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text-strong)" @click="draft = !draft">
<span class="min-w-0 flex-1 text-left">Draft 초안 <span class="text-(--x-text-2)">480p로 먼저 확인</span></span>
<XChip class="px-2 py-0.5 text-(length:--x-text-xs) font-bold" :active="draft">{{ draft ? '켬' : '끔' }}</XChip>
</button>
<button v-if="moSpec.highQuality" type="button" :aria-pressed="highQuality" class="flex h-10 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text-strong)" @click="highQuality = !highQuality">
<span class="min-w-0 flex-1 text-left">High Quality</span>
<XChip class="px-2 py-0.5 text-(length:--x-text-xs) font-bold" :active="highQuality">{{ highQuality ? '켬' : '끔' }}</XChip>
</button>
<button v-if="moSpec.qualityToggle" type="button" :aria-pressed="qualityToggle" class="flex h-10 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text-strong)" @click="qualityToggle = !qualityToggle">
<span class="min-w-0 flex-1 text-left">Quality</span>
<XChip class="px-2 py-0.5 text-(length:--x-text-xs) font-bold" :active="qualityToggle">{{ qualityToggle ? '켬' : '끔' }}</XChip>
</button>
<div v-if="moSpec.shotMode" class="flex items-center gap-2">
<span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-strong)">샷 모드</span>
<SegmentControl v-model="shot" aria-label="샷 모드" variant="chips" :options="shotOptions" class="min-w-0 flex-1" />
</div>
</div>
</div>
<div class="mt-5 border-t border-(--x-border) bg-(--x-bg) px-4 pb-3 pt-3">
<CommunityShareButton device="mo" wide class="mb-2" />
<XButton as="a" v-if="!blockReason" href="#mo-35" class="flex min-h-11 h-auto w-full flex-col py-1.5 gap-0.5 font-bold"><span class="block text-(length:--x-text-sm) font-bold">생성하기</span><span class="block whitespace-normal break-keep text-center text-(length:--x-text-xs) font-normal leading-snug opacity-75">{{ ctaSummary }}</span></XButton>
<XButton v-else disabled :title="blockReason" class="flex min-h-11 h-auto w-full flex-col py-1.5 gap-0.5 border bg-(--x-elevated) text-(--x-text-dim) hover:bg-(--x-elevated)"><span class="block text-(length:--x-text-sm) font-bold">{{ blockReason }}</span><span class="block whitespace-normal break-keep text-center text-(length:--x-text-xs) leading-snug opacity-80">{{ ctaSummary }}</span></XButton>
<div class="mt-1.5 flex items-baseline gap-2">
<span class="whitespace-nowrap text-xs text-(--x-text-2)">잔액 <XCreditBadge variant="balance" /></span>
<span class="flex-1" />
<span v-if="moSpec.priceNote" class="text-right text-xs text-(--x-text-2)">{{ moSpec.priceNote }}</span>
</div>
</div>
<ReferenceLightbox v-model="moLightboxIndex" :items="lightboxItems" />
<ReferenceLightbox v-model="frameLightboxIndex" :items="frameLightboxItems" />
</div>
  </template>
  <template v-else-if="state === 'org-hold'">
<div class="rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="gap-2 px-3.5 py-3">
<XButton as="a" href="#mo-04" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><Menu :size="15" /></XButton>
<strong class="ml-1 whitespace-nowrap text-(length:--x-text-sm)">영상 생성</strong>
<span class="flex-1" />
<a href="#mo-20" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
<a href="#mo-05" class="contents"><span class="flex h-9 w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
</XHeader>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="16" aria-hidden="true" class="shrink-0 mr-1" />메뉴 찾기</summary>
<div class="pb-2 pt-1">
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">홈 · 프로젝트 29</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">스튜디오 — 어떻게 시작할까요?</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">인물·공간 준비 — 캐릭터 시트 · 배경 시트 · Turn</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">연출 — 둘 중 하나 — Flex Board · Blocking Board</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">이미지 — 이미지 생성 · 이미지 업스케일 · 배경 지우기 · 옷 바꾸기</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">영상 — 영상 생성 · 립싱크</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">오디오 · 커뮤니티 — 오디오 · 커뮤니티</p>
<p class="m-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">전체 도구 보기 · « 메뉴 접기</p>
</div>
</details>
<p class="mb-0 text-(length:--x-text-xs) text-(--x-text-3)">만들기 / 영상 생성</p>
<XButton as="a" href="#mo-26" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
<h1 class="mb-0 mt-3 text-(length:--x-text-xl) font-extrabold tracking-[-0.3px]">영상 생성</h1>
<p class="mb-0 mt-4 text-(length:--x-text-sm)">모델</p>
<XButton as="a" href="#mo-15" variant="outline" class="mt-2 h-10 w-full justify-start whitespace-normal bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)">Seedance 2.5 · 최대 30초 · 1080p</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video · Video edit · Video extend · First/last frame · 480p~1080p · 4~30초 · 초안 지원</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p>
<p class="mb-0 mt-4 text-(length:--x-text-sm)">모드</p>
<div class="mt-2 flex flex-wrap gap-2">
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap border-(--x-brand)/60 bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">Ref-to-video</XButton>
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">Video edit</XButton>
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">Video extend</XButton>
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">First/last frame</XButton>
</div>
<XButton as="a" href="#mo-18" variant="outline" class="mt-4 h-8 whitespace-nowrap bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
<div class="mt-4 flex items-center gap-2"><p class="m-0 text-(length:--x-text-sm)">레퍼런스 입력</p><span class="text-(length:--x-text-xs) text-(--x-text-3)">0 / 30장</span></div>
<XCard class="mt-2 gap-0 p-3 shadow-none"><span class="text-(length:--x-text-xl) font-semibold leading-tight">→</span></XCard>
<div class="mt-2 flex flex-wrap gap-2">
<XButton as="a" href="#mo-18" variant="outline" class="h-8 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">+ @Image1</XButton>
<XReferenceSlot label="@Image2" hint="이미지 넣기" class="w-[124px]" />
<XReferenceSlot label="@Image3" hint="이미지 넣기" class="w-[124px]" />
<XReferenceSlot label="@Image4" hint="이미지 넣기" class="w-[124px]" />
</div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) font-bold">필수</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p>
<div class="mt-4 flex items-center gap-2"><p class="m-0 text-(length:--x-text-sm)">프롬프트</p><span class="text-(length:--x-text-xs) text-(--x-text-3)">@를 치면 내 에셋을 불러와요</span><span class="text-(length:--x-text-sm)">13px</span></div>
<div class="mt-2 flex items-center gap-2">
<XButton as="a" href="#mo-15" variant="outline" class="h-8 w-11 shrink-0 bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
<XButton as="a" href="#mo-15" variant="outline" class="h-8 w-11 shrink-0 bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
</div>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Family commercial, everyone in the right seat, 10</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-15" variant="outline" class="h-8 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">Draft</XButton>
<XButton as="a" href="#mo-15" variant="outline" class="h-8 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">480p<Lock :size="13" aria-hidden="true" class="shrink-0" /></XButton>
<XButton as="a" href="#mo-15" variant="outline" class="h-8 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">16:9 ▾</XButton>
<XButton as="a" href="#mo-15" variant="outline" class="h-8 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">5초 ▾</XButton>
<XButton as="a" href="#mo-15" variant="outline" class="h-8 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)"><Volume2 :size="15" aria-hidden="true" class="shrink-0" />소리 켬</XButton>
</div>
<XCard class="mt-4 gap-0 rounded-2xl border-(--x-error)/50 p-5 shadow-none">
<p class="m-0 text-(length:--x-text-xs) font-bold">생성 전 점검</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed">✕ 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p>
<div class="mt-2 flex flex-wrap gap-2">
<XButton as="a" href="#mo-21" variant="outline" class="h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">결제 수정하기 →</XButton>
<XButton as="a" href="#mo-20" variant="outline" class="h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">추가하러 가기 →</XButton>
</div>
<p class="mb-0 mt-3 text-(length:--x-text-xs) leading-relaxed">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed">✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 @Image1, @Image2, @Image3</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p>
</XCard>
<p class="mb-0 mt-3 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">초안 · 1일 간격 3회 재시도 후 15일 보류</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">초안 · 소유자만 수정할 수 있어요</p>
<div class="mt-3 flex flex-wrap items-center gap-2"><p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">저장 위치</p><p class="m-0 text-(length:--x-text-xs) font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
<p class="mb-0 mt-3 text-(length:--x-text-xs)">Draft · 5초 · 480p · 예상 차감 205 크레딧</p>
<XCard class="mt-3 gap-0 rounded-2xl border-(--x-error)/50 p-5 shadow-none"><p class="m-0 text-(length:--x-text-sm) font-bold">조직 결제 보류 중</p></XCard>
<div class="mt-2 flex w-full flex-col gap-2"><CommunityShareButton device="mo" wide /><span class="w-full text-left text-(length:--x-text-xs) text-(--x-text-3)">1080p 최종은 결과 카드에서 따로 · 1,130 크레딧</span></div>
<span class="w-full text-left text-(length:--x-text-xs) text-(--x-text-3)"><Bell :size="14" aria-hidden="true" class="shrink-0 mr-1" />끝나면 알림</span>
<p class="mb-0 mt-2 text-(length:--x-text-xs)">개인 지갑 잔액 <XCreditBadge variant="amount" /></p>
<h2 class="mb-3 mt-8 text-base font-bold">생성 기록 · 5개</h2>
<p class="mb-3 mt-0 text-(length:--x-text-xs) text-(--x-text-3)">레퍼런스 크기</p>
<div class="flex flex-col gap-3">
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<div class="img-ph relative h-[150px] rounded-none border-0">G1 파트1 4차 영상<span class="absolute inset-0 flex items-center justify-center text-xl text-white"><Play :size="20" /></span><span class="absolute bottom-1.5 right-1.5 rounded-sm bg-black/70 px-1.5 py-px text-(length:--x-text-xs) text-white">0:08</span></div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex flex-wrap items-center gap-2"><XChip class="px-2 py-0.5 text-(length:--x-text-xs)">1080p 최종</XChip><XChip class="px-2 py-0.5 text-(length:--x-text-xs)">480p 초안</XChip><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Plus :size="13" /></span><span class="text-(length:--x-text-sm)"><Maximize2 :size="13" /></span><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">G1 파트1 4차 — 잘못 탄 가족</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span></div>
<p class="mb-0 mt-1 break-all text-(length:--x-text-xs) text-(--x-text-3)">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · Ref-to-video · 10,214자 · 11월 10일 14:02 시작 · 1분 48초 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Family commercial, wrong seats, 8 seconds, one har</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">@Image1 is the house and driveway, @Image2 is the car interior seen from the passenger seat, @Image3 is the rear seat with the baby car seat, @Image4 is the dad, @Image5 is the mom, @Image6 is the son, @Image7 is the baby, @Image8 is the baby car seat and the pacifier. Characters.</p>
<XButton as="a" href="#mo-15" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs)">1080p · 0:08 · 16:9</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton as="a" href="#mo-15" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton @click="copyText(`Family commercial, wrong seats, 8 seconds, one har @Image1 is the house and driveway, @Image2 is the car interior seen from the passenger seat, @Image3 is the rear seat with the baby car seat, @Image4 is the dad, @Image5 is the mom, @Image6 is the son, @Image7 is the baby, @Image8 is the baby car seat and the pacifier. Characters.`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<div class="img-ph relative h-[150px] rounded-none border-0">G2 파트2 바깥 4차 영상<span class="absolute inset-0 flex items-center justify-center text-xl text-white"><Play :size="20" /></span><span class="absolute bottom-1.5 right-1.5 rounded-sm bg-black/70 px-1.5 py-px text-(length:--x-text-xs) text-white">0:10</span></div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex flex-wrap items-center gap-2"><XChip class="px-2 py-0.5 text-(length:--x-text-xs)">480p 초안</XChip><XChip class="px-2 py-0.5 text-(length:--x-text-xs)">1080p 최종</XChip><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Plus :size="13" /></span><span class="text-(length:--x-text-sm)"><Maximize2 :size="13" /></span><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">G2 파트2 바깥 4차</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span></div>
<p class="mb-0 mt-1 break-all text-(length:--x-text-xs) text-(--x-text-3)">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · Ref-to-video · 10,401자 · 11월 10일 13:51 시작 · 2분 05초 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Family commercial, everyone in the right seat, 10</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">@Image1 is the house, driveway and car seen from across th @Image2 is the son, @Image3 is the dad, @Image4 is the mom, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man</p>
<XButton as="a" href="#mo-15" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs)">480p · 0:10 · 16:9</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton as="a" href="#mo-15" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton @click="copyText(`Family commercial, everyone in the right seat, 10 @Image1 is the house, driveway and car seen from across th @Image2 is the son, @Image3 is the dad, @Image4 is the mom, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
<XCard class="gap-0 overflow-hidden rounded-2xl border-(--x-error)/50 bg-(--x-card-muted) p-0 shadow-none">
<div class="img-ph relative h-[150px] rounded-none border-0">G3 파트2 실내 1차 영상<span class="absolute inset-0 flex items-center justify-center text-xl text-white"><Play :size="20" /></span><span class="absolute bottom-1.5 right-1.5 rounded-sm bg-black/70 px-1.5 py-px text-(length:--x-text-xs) text-white">0:05</span></div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex flex-wrap items-center gap-2"><XChip class="px-2 py-0.5 text-(length:--x-text-xs)">480p 초안</XChip><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span><span class="text-(length:--x-text-sm)"><Maximize2 :size="13" /></span></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">G3 파트2 실내 1차</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span></div>
<p class="mb-0 mt-1 break-all text-(length:--x-text-xs) text-(--x-text-3)">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · Ref-to-video · 10,207자 · 11월 10일 14:11 시작 · 실패 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs)"><TriangleAlert :size="15" aria-hidden="true" class="shrink-0 mr-1 text-(--x-brand)" />생성 실패 · 서버 오류</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed">실패 → 돌려주는 중 → 돌려받음 · 205 크레딧</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">사용 내역에 + 로 남아요</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Family commercial, happy ending inside the car, 5</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">@Image1 is the full car interior seen from the dashboard l @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man</p>
<XButton as="a" href="#mo-15" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs)">480p · 0:05 · 16:9</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton as="a" href="#mo-13" variant="outline" class="h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">다른 모델로 시도 (Kling 4.0)</XButton>
<XButton as="a" href="#mo-15" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton @click="copyText(`Family commercial, happy ending inside the car, 5 @Image1 is the full car interior seen from the dashboard l @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<div class="img-ph relative h-[150px] rounded-none border-0">G3 파트2 실내 영상<span class="absolute inset-0 flex items-center justify-center text-xl text-white"><Play :size="20" /></span><span class="absolute bottom-1.5 right-1.5 rounded-sm bg-black/70 px-1.5 py-px text-(length:--x-text-xs) text-white">0:05</span></div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex flex-wrap items-center gap-2"><XChip class="px-2 py-0.5 text-(length:--x-text-xs)">480p 초안</XChip><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Plus :size="13" /></span><span class="text-(length:--x-text-sm)"><Maximize2 :size="13" /></span><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">G3 파트2 실내</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span></div>
<p class="mb-0 mt-1 break-all text-(length:--x-text-xs) text-(--x-text-3)">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · Ref-to-video · 10,207자 · 11월 10일 14:20 시작 · 1분 12초 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Family commercial, happy ending inside the car, 5</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">@Image1 is the full car interior seen from the dashboard l @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man</p>
<XButton as="a" href="#mo-15" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs)">480p · 0:05 · 16:9</p>
<XButton as="a" href="#mo-35" variant="outline" class="mt-3 h-8 w-full justify-center whitespace-nowrap bg-(--x-elevated) text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">1080p 최종 만들기 · 1,130 크레딧</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">1080p 전환 가능 · D-11</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton as="a" href="#mo-15" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton @click="copyText(`Family commercial, happy ending inside the car, 5 @Image1 is the full car interior seen from the dashboard l @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<div class="img-ph relative h-[150px] rounded-none border-0">G2 파트2 바깥 3차 영상<span class="absolute inset-0 flex items-center justify-center text-xl text-white"><Play :size="20" /></span><span class="absolute bottom-1.5 right-1.5 rounded-sm bg-black/70 px-1.5 py-px text-(length:--x-text-xs) text-white">0:10</span></div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex flex-wrap items-center gap-2"><XChip class="px-2 py-0.5 text-(length:--x-text-xs)">480p 초안</XChip><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Maximize2 :size="13" /></span><span class="text-(length:--x-text-sm)"><Plus :size="13" /></span><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">G2 파트2 바깥 3차</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span></div>
<p class="mb-0 mt-1 break-all text-(length:--x-text-xs) text-(--x-text-3)">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · Ref-to-video · 10,401자 · 11월 9일 13:51 시작 · 2분 05초 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Family commercial, everyone in the right seat, 10</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">@Image1 is the house, driveway and car seen from across th @Image2 is the son, @Image3 is the dad, @Image4 is the mom, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man</p>
<XButton as="a" href="#mo-15" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs)">480p · 0:10 · 16:9</p>
<XButton as="a" href="#mo-35" variant="outline" class="mt-3 h-8 w-full justify-center whitespace-nowrap bg-(--x-elevated) text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">1080p 최종 만들기 · 2,260 크레딧</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">1080p 전환 가능 · D-10</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton as="a" href="#mo-15" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton @click="copyText(`Family commercial, everyone in the right seat, 10 @Image1 is the house, driveway and car seen from across th @Image2 is the son, @Image3 is the dad, @Image4 is the mom, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-13" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
</div>
</main>
<nav class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><House :size="12" /><span>스튜디오</span></XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><ImageIcon :size="12" /><span>이미지</span></XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><Play :size="12" /><span>영상</span></XButton>
<XButton as="a" href="#mo-18" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><Folder :size="12" /><span>프로젝트</span></XButton>
<XButton as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><Ellipsis :size="12" /><span>더보기</span></XButton>
</nav>
</div>
  </template>
  <template v-else-if="state === 'completed'">
<div class="bg-(--x-bg) font-['Noto_Sans_KR',sans-serif]">
<XHeader device="mo" class="h-[72px] gap-2 px-3.5">
<XButton as="a" href="#mo-13" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 px-0 text-(length:--x-text-xl) text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)">‹</XButton>
<span class="ml-2 min-w-0 flex-1 whitespace-nowrap text-(length:--x-text-sm) font-extrabold text-(--x-text-strong)">최근 작업</span>
<XButton as="a" href="#mo-26" variant="ghost" aria-label="사용법" class="h-11 w-11 shrink-0 px-0 text-lg text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)"><GraduationCap :size="18" /></XButton>
<XButton as="a" href="#mo-20" variant="outline" class="flex h-9 shrink-0 items-center gap-2 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)"><XCreditBadge variant="balance" /></XButton>
</XHeader>
<div class="px-4 pb-4 pt-2.5">
<div role="group" aria-label="필터" class="flex gap-2 overflow-x-auto pb-0.5">
<XButton as="a" href="#mo-39" variant="outline" aria-pressed="true" class="h-9 shrink-0 whitespace-nowrap rounded-full bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-brand) hover:bg-(--x-hover) hover:text-(--x-brand)">전체</XButton>
<XButton as="a" href="#mo-39" variant="outline" aria-pressed="false" class="h-9 shrink-0 whitespace-nowrap rounded-full bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">영상</XButton>
<XButton as="a" href="#mo-39" variant="outline" aria-pressed="false" class="h-9 shrink-0 whitespace-nowrap rounded-full bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">이미지</XButton>
<XButton as="a" href="#mo-41" variant="outline" aria-pressed="false" class="h-9 shrink-0 whitespace-nowrap rounded-full bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">Flex</XButton>
<XButton as="a" href="#mo-42" variant="outline" aria-pressed="false" class="h-9 shrink-0 whitespace-nowrap rounded-full bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">Blocking</XButton>
<XButton as="a" href="#mo-39" variant="outline" aria-pressed="false" class="h-9 shrink-0 whitespace-nowrap rounded-full bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)"><Star :size="15" aria-hidden="true" class="shrink-0" />즐겨찾기</XButton>
</div>
<XCard class="mt-3 gap-0 overflow-hidden bg-(--x-elevated) p-0 shadow-none">
<LazyVideoRangeEditor :poster="resultPoster" compact class="w-full" />
<CardContent class="px-4 pb-3.5 pt-3">
<div class="flex items-center gap-2">
<CardTitle class="min-w-0 flex-1 whitespace-nowrap text-(length:--x-text-sm) font-bold text-(--x-text-strong)">영상_손_불덩이</CardTitle>
<XButton as="a" href="#mo-39" variant="ghost" aria-label="이름 바꾸기" class="h-10 w-10 shrink-0 px-0 text-(length:--x-text-base) text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)"><Pencil :size="17" /></XButton>
<XButton as="a" href="#mo-39" variant="ghost" aria-label="즐겨찾기" class="h-10 w-10 shrink-0 px-0 text-(length:--x-text-base) text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)"><Star :size="17" /></XButton>
<XButton as="a" href="#mo-39" variant="ghost" aria-label="더보기" class="h-10 w-10 shrink-0 px-0 text-(length:--x-text-base) text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)"><Ellipsis :size="18" aria-hidden="true" class="mx-auto shrink-0" /></XButton>
</div>
<p class="mb-0 mt-0 text-xs text-(--x-text-2)">Seedance 2.5 · 레퍼런스 · 16:9 · 5초 · 소리</p>
<p class="mb-0 mt-0.5 text-xs text-(--x-text-2)">Draft 480p · 1080p 전환 D-12</p>
<p class="mb-0 mt-0 text-xs text-(--x-text-2)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
<div class="mt-2.5 flex gap-2">
<XButton as="a" href="#mo-18" variant="outline" class="h-12 flex-1 justify-center whitespace-nowrap bg-(--x-card-muted) text-sm text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)"><Download :size="16" aria-hidden="true" class="shrink-0" />다운로드</XButton>
<XButton as="a" href="#mo-35" variant="outline" class="flex h-12 flex-1 flex-col gap-px whitespace-nowrap bg-(--x-card-muted) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)"><span class="block text-(length:--x-text-sm) font-bold">1080p 만들기</span><span class="block text-(length:--x-text-xs) text-(--x-text-2)">1,130 크레딧</span></XButton>
</div>
<XButton as="a" href="#mo-13" variant="outline" class="mt-2 h-12 w-full justify-center whitespace-nowrap bg-(--x-card-muted) text-sm text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">이 설정으로 다시 만들기 <span class="text-(--x-text-2)"><ChevronDown :size="14" /></span></XButton>
<XButton as="a" href="#mo-18" variant="outline" class="mt-2 h-12 w-full justify-center whitespace-nowrap bg-(--x-card-muted) text-sm text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)"><Clock :size="16" aria-hidden="true" class="shrink-0" />생성 기록 보기</XButton>
<details class="mt-4">
<summary class="h-8 cursor-pointer text-(length:--x-text-sm) leading-8 text-(--x-text-strong)">생성 정보 보기</summary>
<p class="mb-0 mt-0 text-(length:--x-text-xs) leading-6 text-(--x-text-2)">Seedance 2.5 · 레퍼런스 · 16:9 · 480p · 5초 · 소리 켜짐</p>
<p class="mb-0 mt-2.5 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-2.5 text-(length:--x-text-xs) leading-6 text-(--x-text-soft)">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서</p>
<img src="~/assets/img/1208/d7628ff5843fbaed2367b9511f610979c88ab072.webp" alt="참조 이미지" class="mt-2.5 h-[52px] w-[52px] object-cover" loading="lazy" decoding="async">
</details>
</CardContent>
</XCard>
<XCard class="mt-3 gap-0 overflow-hidden bg-(--x-elevated) p-0 shadow-none">
<img src="~/assets/img/1208/d7628ff5843fbaed2367b9511f610979c88ab072.webp" alt="이미지 썸네일 · 2K · 1장" class="block h-[200px] w-full rounded-none object-cover" loading="lazy" decoding="async">
<CardContent class="px-4 pb-3.5 pt-3">
<div class="flex items-baseline">
<CardTitle class="min-w-0 flex-1 whitespace-nowrap text-(length:--x-text-sm) font-bold text-(--x-text-strong)">이미지_손_첫프레임</CardTitle>
<span class="whitespace-nowrap text-xs text-(--x-text-2)">2K · 1장</span>
</div>
<div class="mt-4 flex gap-1 px-1">
<XButton as="a" href="#mo-39" variant="outline" class="h-10 flex-1 justify-center whitespace-nowrap bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">정보</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-10 flex-1 justify-center whitespace-nowrap bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">편집</XButton>
</div>
<div class="mt-5 flex flex-wrap gap-2">
<span class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-1 text-xs text-(--x-text-strong)">Seedream 5.5</span>
<span class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-1 text-xs text-(--x-text-strong)">16:9</span>
<span class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-1 text-xs text-(--x-text-strong)">2K</span>
<span class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-1 text-xs text-(--x-text-strong)">1장</span>
</div>
<p class="mb-0 mt-1 text-(length:--x-text-xs) leading-6 text-(--x-text-soft)">어두운 콘크리트 벽 앞, 남자가 오른손을 내밀고 손바닥 위에 작은 불씨가 피어오르는 첫 프</p>
<div class="mt-2.5 grid grid-cols-2 gap-2">
<XButton as="a" href="#mo-13" variant="outline" class="h-10 justify-center whitespace-nowrap bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">▶ 이 이미지로 영상</XButton>
<XButton as="a" href="#mo-39" variant="outline" class="h-10 justify-center whitespace-nowrap bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">이어서 ▾</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-10 justify-center whitespace-nowrap bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">다운로드</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-10 justify-center whitespace-nowrap bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">에셋으로 저장</XButton>
<XButton as="a" href="#mo-13" variant="outline" class="h-10 justify-center whitespace-nowrap bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton variant="outline" class="h-10 justify-center whitespace-nowrap bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)" @click="copyPrompt">프롬프트 복사</XButton>
</div>
<XButton as="a" href="#mo-18" variant="outline" class="mt-2 h-10 w-full justify-center whitespace-nowrap bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">생성 기록 보기 →</XButton>
</CardContent>
</XCard>
<XCard class="mt-3 gap-0 bg-(--x-elevated) p-0 shadow-none">
<CardContent class="flex items-center gap-3 px-4 py-3.5">
<div class="min-w-0 flex-1">
<p class="m-0 whitespace-nowrap text-sm font-bold text-(--x-text-strong)">Flex Board · Xconda 광고 S#01</p>
<p class="mb-0 mt-0 text-(length:--x-text-xs) text-(--x-text-2)">작업물 열기 → 기존 화면</p>
</div>
<XButton as="a" href="#mo-06" variant="outline" class="h-10 w-[51px] shrink-0 whitespace-nowrap bg-(--x-card-muted) px-0 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">열기</XButton>
</CardContent>
</XCard>
<XCard class="mt-3 gap-0 bg-(--x-elevated) p-0 shadow-none">
<CardContent class="flex items-center gap-3 px-4 py-3.5">
<div class="min-w-0 flex-1">
<p class="m-0 whitespace-nowrap text-sm font-bold text-(--x-text-strong)">Blocking Board · S07 동선</p>
<p class="mb-0 mt-0 text-(length:--x-text-xs) text-(--x-text-2)">작업물 열기 → 기존 화면</p>
</div>
<XButton as="a" href="#mo-06" variant="outline" class="h-10 w-[51px] shrink-0 whitespace-nowrap bg-(--x-card-muted) px-0 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">열기</XButton>
</CardContent>
</XCard>
</div>
<nav aria-label="하단 메뉴" class="flex border-t border-(--x-border) px-0.5 py-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><House :size="18" /></span>스튜디오</XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><ImageIcon :size="18" /></span>이미지</XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><Play :size="18" /></span>영상</XButton>
<XButton as="a" href="#mo-18" variant="ghost" aria-current="page" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-(length:--x-text-sm) font-bold text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="block text-lg leading-[1.3]"><Folder :size="18" /></span>프로젝트</XButton>
<XButton as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><Ellipsis :size="18" aria-hidden="true" class="mx-auto shrink-0" /></span>더보기</XButton>
</nav>
</div>
  </template>
  <template v-else>
<div :class="state === 'delete-confirm' ? 'relative mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)' : 'mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)'">
<XHeader device="mo" class="gap-2 px-3.5 py-3">
<XButton as="a" href="#mo-13" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 px-0 text-(length:--x-text-xl) text-(--x-text) hover:bg-transparent">‹</XButton>
<strong class="whitespace-nowrap text-(length:--x-text-sm)">영상 생성</strong>
<span class="flex-1" />
<XButton as="a" href="#mo-04" variant="outline" aria-label="메뉴" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><Menu :size="15" /></XButton>
<a href="#mo-20" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-(length:--x-text-sm)"><strong>{{ cfg.creditLabel }}</strong> <span class="text-(--x-text-2)">크레딧</span></span></a>
</XHeader>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="16" aria-hidden="true" class="shrink-0 mr-1" />메뉴 찾기</summary>
<div class="pb-2 pt-1">
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">홈 · 프로젝트 29</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">스튜디오 — 어떻게 시작할까요?</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">인물·공간 준비 — 캐릭터 시트 · 배경 시트 · Turn</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">연출 — 둘 중 하나 — Flex Board · Blocking Board</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">이미지 — 이미지 생성 · 이미지 업스케일 · 배경 지우기 · 옷 바꾸기</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">영상 — 영상 생성 · 립싱크</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">오디오 · 커뮤니티 — 오디오 · 커뮤니티</p>
<p class="m-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">전체 도구 보기 · « 메뉴 접기</p>
</div>
</details>
<p class="text-(length:--x-text-sm) text-(--x-text-3)">영상 / 영상 생성</p>
<p class="mt-2 text-(length:--x-text-sm) text-(--x-text-3)">모델 · Seedance 2.5</p>
<h1 class="mb-4 mt-1.5 text-(length:--x-text-xl) font-extrabold leading-snug tracking-[-0.3px]">Ref-to-video · 최대 30초 · 1080p</h1>
<div class="mb-2 flex items-center justify-between">
<strong class="text-sm">레퍼런스 입력</strong>
<span class="text-(length:--x-text-sm) text-(--x-text-3)">3 / 30장</span>
</div>
<div class="mb-3 flex gap-2">
<img src="~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp" alt="@Image1 · 집 앞 정면" class="h-[64px] w-[64px] shrink-0 !min-h-[64px] rounded-lg object-cover" loading="lazy" decoding="async">
<img src="~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp" alt="@Image2 · 차 실내 전체" class="h-[64px] w-[64px] shrink-0 !min-h-[64px] rounded-lg object-cover" loading="lazy" decoding="async">
<span class="img-ph h-[64px] w-[64px] shrink-0 !min-h-[64px] p-1 text-xs">@Image3</span>
<span class="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text-3)">+ @Image4</span>
</div>
<strong class="text-sm">프롬프트</strong>
<XCard class="mt-2 gap-0 bg-(--x-card-muted) p-3 shadow-none">
<p class="m-0 text-(length:--x-text-sm) leading-relaxed">화창한 아침, 가족이 집을 나와 SUV로 걸어간다. @Image1의 집과 @Image2의 차 실내를 이어서 보여 준다. 자연광을 유지하고 카메라는 고정한다.</p>
</XCard>
<p class="mb-4 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">작성한 프롬프트와 참조는 자동으로 저장돼요.</p>
<div class="mb-4 flex flex-wrap gap-2">
<span class="whitespace-nowrap rounded-md border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-(length:--x-text-sm)">Draft</span>
<span class="whitespace-nowrap rounded-md border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-(length:--x-text-sm)">480p</span>
<span class="whitespace-nowrap rounded-md border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-(length:--x-text-sm)">16:9</span>
<span class="whitespace-nowrap rounded-md border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-(length:--x-text-sm)">5초</span>
<span class="whitespace-nowrap rounded-md border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-(length:--x-text-sm)">소리 켬</span>
</div>
<p class="text-(length:--x-text-xs) text-(--x-text-3)">생성 전 점검</p>
<p class="mt-1 text-sm">필수 참조 이미지와 영상 길이가 설정됐어요.</p>
<p class="mt-3 text-(length:--x-text-xs) text-(--x-text-3)">저장 위치 · 개인 라이브러리 자동 저장 · 프로젝트 미연결</p>
<XButton as="a" :href="cfg.ctaHref" :variant="cfg.ctaVariant" :class="cfg.ctaClass">{{ cfg.ctaLabel }}</XButton>
<div class="mb-3 flex items-center justify-between">
<strong class="text-(length:--x-text-sm)">생성 기록</strong>
<span class="text-(length:--x-text-xs) text-(--x-text-3)">최신 작업</span>
</div>
<template v-if="state === 'waiting' || state === 'generating'"><XCard class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<div class="flex items-center justify-between gap-3">
<strong class="text-sm">G1 파트1 — SUV 앞 장면</strong>
<XChip :active="cfg.chipActive" :class="cfg.chipClass">{{ cfg.chipLabel }}</XChip>
</div>
<p class="mb-1 mt-3 text-(length:--x-text-sm) font-medium">{{ cfg.heading }}</p>
<p class="m-0 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">{{ cfg.desc }}</p>
<p class="mb-0 mt-3 text-(length:--x-text-sm) text-(--x-text-3)">480p 초안 · 5초 · 16:9</p>
</XCard>
<p class="mb-0 mt-3 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">화면을 나가도 프로젝트의 생성 기록에서 상태를 확인할 수 있어요.</p></template>
<template v-else-if="state === 'credit-short'"><XCard class="mb-3 gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<div class="flex items-center justify-between gap-3">
<strong class="text-sm">G1 파트1 4차 — 잘못 탄 가족</strong>
<XChip class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) text-(--x-text)">480p 초안</XChip>
</div>
<p class="mb-1 mt-3 text-(length:--x-text-sm) font-medium">초안은 계속 볼 수 있어요</p>
<p class="m-0 text-(length:--x-text-sm) text-(--x-text-3)">Seedance 2.5 · 8초 · 16:9</p>
<XButton as="a" href="#mo-18" variant="outline" class="mt-3 h-8 w-full justify-center whitespace-nowrap bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)">초안 보기</XButton>
</XCard>
<XCard class="gap-0 rounded-2xl border-(--x-brand)/40 bg-(--x-brand)/10 p-5 shadow-none">
<p class="text-(length:--x-text-sm) font-bold text-(--x-brand)">최종 생성에 크레딧이 부족해요</p>
<p class="mb-4 mt-1.5 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">1080p 최종을 만들려면 608 크레딧이 더 필요해요.</p>
<div class="flex items-center justify-between border-b border-(--x-border) py-2 text-sm"><span class="text-(--x-text-3)">필요 크레딧</span><strong>1,808</strong></div>
<div class="flex items-center justify-between border-b border-(--x-border) py-2 text-sm"><span class="text-(--x-text-3)">현재 잔액</span><strong>1,200</strong></div>
<div class="flex items-center justify-between py-2 text-sm"><span class="text-(--x-text-3)">부족한 크레딧</span><strong class="text-(--x-brand)">608</strong></div>
<XButton as="a" href="#mo-20" class="mt-3 h-12 w-full justify-center whitespace-nowrap font-bold">크레딧 구매</XButton>
<XButton as="a" href="#mo-35" variant="outline" class="mt-2 h-8 w-full justify-center whitespace-nowrap bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)">1080p 최종 만들기</XButton>
</XCard></template>
<template v-else-if="state === 'delete-confirm'"><XCard class="mb-3 gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<div class="flex items-center justify-between gap-3">
<strong class="text-sm">G1 파트1 — SUV 앞 장면</strong>
<XChip active class="shrink-0 border-(--x-brand) px-2.5 py-1 text-(length:--x-text-xs) font-medium">생성 완료</XChip>
</div>
<p class="mb-0 mt-3 text-(length:--x-text-sm) text-(--x-text-3)">480p 초안 · 5초 · 16:9</p>
</XCard>
<XCard class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<div class="flex items-center justify-between gap-3">
<strong class="text-sm">G1 파트1 4차 — 잘못 탄 가족</strong>
<XChip class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) text-(--x-text)">1080p 최종</XChip>
</div>
<p class="mb-1 mt-3 text-(length:--x-text-sm) font-medium">최종 영상</p>
<p class="m-0 text-(length:--x-text-sm) text-(--x-text-3)">Seedance 2.5 · 8초 · 16:9</p>
<div class="mt-3 flex gap-2">
<XButton as="a" href="#mo-18" variant="outline" class="h-10 flex-1 justify-center whitespace-nowrap bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)">영상 보기</XButton>
<XButton @click="showDelete = true" variant="outline" class="h-10 flex-1 justify-center whitespace-nowrap border-(--x-error)/60 text-(--x-error) hover:bg-(--x-error)/10 hover:text-(--x-error)">삭제</XButton>
</div>
</XCard></template>
<template v-else-if="state === 'deleted'"><XCard class="mb-3 gap-1 border-(--x-brand)/40 bg-(--x-brand)/10 p-5 shadow-none">
<p class="text-(length:--x-text-sm) text-(--x-text)">영상을 삭제했어요</p>
<p class="text-(length:--x-text-sm) text-(--x-text-3)">G1 파트1 4차 — 잘못 탄 가족</p>
</XCard>
<XCard class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<div class="flex items-center justify-between gap-3">
<strong class="text-sm">G1 파트1 — SUV 앞 장면</strong>
<XChip active class="shrink-0 border-(--x-brand) px-2.5 py-1 text-(length:--x-text-xs) font-medium">생성 완료</XChip>
</div>
<p class="mb-0 mt-3 text-(length:--x-text-sm) text-(--x-text-3)">480p 초안 · 5초 · 16:9</p>
</XCard></template>
</main>
<nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><House :size="18" /></span>스튜디오</XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><ImageIcon :size="18" /></span>이미지</XButton>
<XButton as="a" href="#mo-13" variant="ghost" aria-current="page" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-lg leading-none"><Clapperboard :size="18" /></span>영상</XButton>
<XButton as="a" href="#mo-18" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Folder :size="18" /></span>프로젝트</XButton>
<XButton as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Ellipsis :size="18" /></span>더보기</XButton>
</nav>
<template v-if="state === 'delete-confirm'"><XModal sheet v-show="showDelete" @close="showDelete = false" class="z-10">
<XCard role="dialog" aria-modal="true" aria-label="이 영상을 삭제할까요?" class="x-sheet w-full gap-0 rounded-b-none rounded-t-(--x-radius-lg) p-5 pt-3 shadow-none">
<div class="x-sheet-handle" aria-hidden="true" />
<CardHeader class="p-0">
<CardTitle class="text-(length:--x-text-xl) leading-snug text-(--x-text)">이 영상을 삭제할까요?</CardTitle>
<CardDescription class="mt-2 text-(length:--x-text-sm) text-(--x-text-3)">선택한 영상이 생성 기록에서 삭제돼요.</CardDescription>
</CardHeader>
<CardContent class="mt-4 p-0">
<p class="text-(length:--x-text-sm) text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) text-(--x-text-3)">1080p 최종 · 8초 · 16:9</p>
</CardContent>
<CardFooter class="mt-4 gap-2 p-0">
<XButton @click="showDelete = false" variant="outline" class="h-10 flex-1 justify-center whitespace-nowrap bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)">취소</XButton>
<XButton as="a" href="#mo-40" variant="outline" class="h-10 flex-1 justify-center whitespace-nowrap border-(--x-error)/60 font-bold text-(--x-error) hover:bg-(--x-error)/10 hover:text-(--x-error)">영상 삭제</XButton>
</CardFooter>
</XCard>
</XModal></template>
</div>
  </template>
</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
