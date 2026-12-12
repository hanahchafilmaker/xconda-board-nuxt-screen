<!-- 07 모바일 · S-16 영상 생성(실행 가능) — 모델 적응: app/data/models.ts 계약(VIDEO_MODELS/videoPrice/videoModelOptions) 기준. -->
<script setup>
import { computed, ref, watch } from 'vue'
import { AudioLines, ChevronDown, Frame, GraduationCap, Image as ImageIcon, MoveHorizontal, Pencil, Type, Video, X, GripVertical, Clock, Folder, Upload } from '@lucide/vue'
import { VIDEO_MODELS, videoModelOptions, videoPrice } from '~/data/models'
import { referenceTag, referenceTags, useReferenceReorder } from '~/composables/useReferenceReorder'
import refStill from '~/assets/img/1208/d7628ff5843fbaed2367b9511f610979c88ab072.jpg'

// spec 필드 형태가 배열/객체 어느 쪽이어도 받도록 정규화한다.
const asList = (v) => (Array.isArray(v) ? v : v == null || v === false ? [] : [v])
const optValue = (o) => String(o && typeof o === 'object' ? o.value ?? o.label ?? o.id ?? '' : o)
const optLabel = (o) => String(o && typeof o === 'object' ? o.label ?? o.value ?? o.id ?? '' : o)
const strOptions = (v) => asList(v).map((o) => ({ value: optValue(o), label: optLabel(o) })).filter((o) => o.value)

const methodOptions = [
  { value: 'text', label: 'Text', icon: Type },
  { value: 'image', label: 'Image', icon: ImageIcon },
  { value: 'reference', label: 'Reference', icon: Frame },
  { value: 'edit', label: 'Edit', icon: Pencil },
  { value: 'extend', label: 'Extend', icon: MoveHorizontal },
]
const methodTitles = {
  text: '텍스트로 영상 만들기',
  image: '이미지로 영상 만들기',
  reference: '레퍼런스로 영상 만들기',
  edit: '영상 편집',
  extend: '영상 늘리기',
}
const methodDescs = {
  text: '텍스트 → 영상 · 설명만으로 장면을 만들어요',
  image: '이미지 → 영상 · 프레임 이미지에서 시작해요',
  reference: '레퍼런스 → 영상 · 인물 · 배경 사진 여러 장을 참조',
  edit: '영상 편집 · 넣은 영상을 고쳐요',
  extend: '영상 늘리기 · 넣은 영상 뒤를 이어요',
}
function normMode(m) {
  const s = optValue(m).toLowerCase()
  if (/edit/.test(s)) return 'edit'
  if (/extend|extension/.test(s)) return 'extend'
  if (/ref/.test(s)) return 'reference'
  if (/image|frame|first|last|i2v/.test(s)) return 'image'
  if (/text|t2v/.test(s)) return 'text'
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
if (import.meta.client) {
  const saved = localStorage.getItem('xconda-model-video')
  if (saved) model.value = saved
}
watch(model, (id) => { if (import.meta.client) localStorage.setItem('xconda-model-video', id) })
const spec = computed(() => specOf(model.value))

const method = ref(allowedModesOf(initialSpec).includes('reference') ? 'reference' : allowedModesOf(initialSpec)[0])
const ratio = ref(strOptions(initialSpec.ratios).some((o) => o.value === '16:9') ? '16:9' : strOptions(initialSpec.ratios)[0]?.value ?? '16:9')
const resolution = ref(strOptions(initialSpec.resolutions).some((o) => o.value === '480p') ? '480p' : strOptions(initialSpec.resolutions)[0]?.value ?? '')
const duration = ref(durationsOf(initialSpec).includes(5) ? '5' : String(durationsOf(initialSpec)[0] ?? ''))
const sound = ref(initialSpec.audioDefault ?? true)
const draft = ref(false)
const highQuality = ref(false)
const qualityToggle = ref(false)
const shot = ref('Single')
const negative = ref('')
const prompt = ref('어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서')
const notice = ref('')

const allowedModes = computed(() => allowedModesOf(spec.value))
const ratioOptions = computed(() => strOptions(spec.value.ratios))
const resolutionOptions = computed(() => strOptions(spec.value.resolutions))
const durationOptions = computed(() => durationsOf(spec.value).map((s) => ({ value: String(s), label: `${s}초` })))
const durationSec = computed(() => (duration.value ? Number(duration.value) : null))
const shotOptions = computed(() =>
  Array.isArray(spec.value.shotMode) && spec.value.shotMode.length
    ? strOptions(spec.value.shotMode)
    : ['Single', 'Smart Multi', 'Custom Multi'].map((v) => ({ value: v, label: v })),
)

// 모델별 마지막 설정 기억. 처음 가는 모델은 지금 설정을 이어받되, 없는 값은
// 길이만 선택 해제하고 비율·품질은 첫 값으로 바꾸면서 안내를 띄운다.
const savedSettings = {}
const snapshot = () => ({
  method: method.value, ratio: ratio.value, resolution: resolution.value, duration: duration.value,
  sound: sound.value, draft: draft.value, highQuality: highQuality.value,
  qualityToggle: qualityToggle.value, shot: shot.value, negative: negative.value,
})
watch(model, (id, oldId) => {
  if (oldId) savedSettings[oldId] = snapshot()
  const sp = specOf(id)
  const notices = []
  const saved = savedSettings[id]
  if (saved) {
    method.value = saved.method; ratio.value = saved.ratio; resolution.value = saved.resolution
    duration.value = saved.duration; sound.value = saved.sound; draft.value = saved.draft
    highQuality.value = saved.highQuality; qualityToggle.value = saved.qualityToggle
    shot.value = saved.shot; negative.value = saved.negative
  } else {
    if (!allowedModesOf(sp).includes(method.value)) {
      method.value = allowedModesOf(sp)[0]
      notices.push(`이 모델은 ${methodTitles[method.value]}만 돼서 생성 방식을 바꿨어요.`)
    }
    const ratios = strOptions(sp.ratios)
    if (ratios.length && !ratios.some((o) => o.value === ratio.value)) {
      notices.push(`비율 ${ratio.value}은(는) 이 모델에 없어 ${ratios[0].label}(으)로 바꿨어요.`)
      ratio.value = ratios[0].value
    }
    const resolutions = strOptions(sp.resolutions)
    if (resolutions.length && !resolutions.some((o) => o.value === resolution.value)) {
      notices.push(`품질 ${resolution.value}은(는) 이 모델에 없어 ${resolutions[0].label}(으)로 바꿨어요.`)
      resolution.value = resolutions[0].value
    }
    if (duration.value && !durationsOf(sp).includes(Number(duration.value))) {
      duration.value = ''
      notices.push('길이는 이 모델에 맞는 값으로 다시 골라 주세요.')
    }
    if (sp.audio === 'toggle') sound.value = sp.audioDefault ?? sound.value
    draft.value = false; highQuality.value = false; qualityToggle.value = false
    shot.value = (Array.isArray(sp.shotMode) && sp.shotMode.length ? strOptions(sp.shotMode)[0]?.value : 'Single') ?? 'Single'
  }
  notice.value = notices.join(' ')
})

// 참조 칩 (목업). 종류별·전체 한도를 넘는 칩은 지우지 않고 회색 비활성으로 남긴다.
let chipSeq = 0
const refs = ref([{ id: ++chipSeq, kind: 'image', src: refStill }])
const refLimits = computed(() => (spec.value.ref ? {
  image: spec.value.ref.image ?? 0,
  video: spec.value.ref.video ?? 0,
  audio: spec.value.ref.audio ?? 0,
  voice: spec.value.ref.voice ?? 0,
  doc: spec.value.ref.doc ?? 0,
  total: spec.value.ref.total ?? Infinity,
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
const frameSlots = computed(() => frameSlotsOf(spec.value))
const requiredFrames = computed(() => {
  const r = spec.value.frameRequired
  if (!r) return []
  if (r === true) return frameSlots.value.slice(0, 1)
  return [...new Set(asList(r).map(normFrame))]
})
const missingFrames = computed(() => requiredFrames.value.filter((s) => !frameFilled.value[s]))

// 라이트박스: 칩/프레임 클릭 시 해당 인덱스로 연다.
const lightboxIndex = ref(null)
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

const promptTooLong = computed(() => spec.value.promptMax != null && prompt.value.length > spec.value.promptMax)
const promptTooShort = computed(() => prompt.value.trim().length < (spec.value.promptMin ?? 0))
const effectiveAudio = computed(() =>
  spec.value.audio === 'always' ? true : spec.value.audio === 'toggle' ? sound.value : false)
const price = computed(() => (durationSec.value
  ? videoPrice(spec.value, resolution.value, durationSec.value, {
      audio: effectiveAudio.value,
      refVideoSec: activeRefs.value.filter((c) => c.kind === 'video').length * 5,
      refImages: activeRefs.value.filter((c) => c.kind === 'image').length,
      hasVideoRef: activeRefs.value.some((c) => c.kind === 'video'),
    })
  : null))
const blockReason = computed(() => {
  if (!duration.value) return '길이를 골라 주세요'
  if (promptTooLong.value) return '장면 설명이 너무 길어요'
  if (promptTooShort.value) return '장면 설명을 적어 주세요'
  if (excessCount.value) return `${excessCount.value}개가 한도를 넘어요`
  if (missingFrames.value.length) return `${frameLabels[missingFrames.value[0]]} 프레임을 넣어 주세요`
  return ''
})
const ctaSummary = computed(() => {
  const parts = [spec.value.label, resolution.value, duration.value ? `${duration.value}초` : '길이 선택 전']
  if (spec.value.audio === 'always') parts.push('소리 포함')
  else if (spec.value.audio === 'toggle') parts.push(sound.value ? '소리 켬' : '소리 끔')
  else parts.push('소리 없음')
  parts.push(!duration.value ? '예상 크레딧은 길이를 고르면 나와요' : price.value != null ? `${price.value.toLocaleString()} 크레딧` : '단가 확인 중')
  return parts.filter(Boolean).join(' · ')
})
const soundOptions = [{ value: 'on', label: '켬' }, { value: 'off', label: '끔' }]
const soundStr = computed({
  get: () => (spec.value.audio === 'always' ? 'on' : spec.value.audio === 'none' ? 'off' : sound.value ? 'on' : 'off'),
  set: (v) => { if (spec.value.audio === 'toggle') sound.value = v === 'on' },
})
</script>

<template>
<section id="mo-07" class="screen" data-title="07 모바일 · S-16 영상 생성(실행 가능)" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:8px;overflow:hidden">
<div class="bg-(--x-bg) font-['Noto_Sans_KR',sans-serif]">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-border) px-3.5">
<Button as="a" href="#mo-06" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 rounded-xl px-0 text-[22px] text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)">‹</Button>
<span class="ml-2 min-w-0 flex-1 whitespace-nowrap text-[15px] font-extrabold text-(--x-text-strong)">영상 만들기</span>
<Button as="a" href="#mo-15" variant="outline" aria-label="사용법" class="h-10 w-10 shrink-0 rounded-xl border-(--x-border) bg-transparent px-0 text-lg text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)"><GraduationCap :size="18" /></Button>
<Button as="a" href="#mo-11" variant="ghost" class="flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap px-3 text-[13.5px] text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)"><Clock :size="18" :stroke-width="2" class="size-[18px] shrink-0" />최근 작업</Button>
</header>
<div class="px-4 pt-5">
<p class="mb-2.5 text-sm font-bold text-(--x-text-strong)">모델</p>
<SelectMenu v-model="model" searchable aria-label="모델" :options="modelOptions" content-class="min-w-[300px]"><template #default="{ selected }"><Button variant="ghost" class="block h-auto min-h-12 w-full whitespace-normal rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) px-[16px] py-2 text-left text-(--x-text-strong) hover:bg-(--x-elevated) hover:text-(--x-text-strong)">
<span class="flex items-center gap-2"><span class="whitespace-nowrap text-[15px] font-bold">{{ selected.label }}</span><span v-if="selected.badge" class="whitespace-nowrap rounded-full border border-(--x-border) px-2 py-0.5 text-[11px] text-(--x-text-2)">{{ selected.badge }}</span><span class="flex-1" /><span class="faq-chevron text-lg text-(--x-text-2)">›</span></span>
<span class="mt-1 block text-xs leading-4 text-(--x-text-2)">{{ spec.desc || selected.desc }}</span>
</Button></template></SelectMenu>
<div v-if="notice" class="mt-2.5 flex items-start gap-2 rounded-xl border border-(--x-brand)/40 bg-(--x-brand)/10 px-3 py-2 text-[12.5px] leading-5 text-(--x-text-strong)">
<span class="min-w-0 flex-1">{{ notice }}</span>
<button type="button" aria-label="안내 닫기" class="shrink-0 text-(--x-text-2)" @click="notice = ''"><X :size="14" /></button>
</div>
<p class="mb-[16px] mt-3.5 text-sm font-bold text-(--x-text-strong)">생성 방식</p>
<div role="radiogroup" aria-label="생성 방식" class="relative flex rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) p-[4px]">
<button v-for="opt in methodOptions.filter((o) => allowedModes.includes(o.value))" :key="opt.value" type="button" role="radio" :aria-checked="method === opt.value"
  class="flex h-11 min-w-0 flex-1 flex-col items-center justify-center gap-0 whitespace-nowrap rounded-(--x-radius-md) px-1 text-[11px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)"
  :class="method === opt.value ? 'bg-(--x-brand) font-bold text-(--x-on-brand)' : 'text-(--x-text-2) hover:text-(--x-text)'"
  @click="method = opt.value">
<component :is="opt.icon" :size="20" /><span>{{ opt.label }}</span>
</button>
</div>
<p class="mt-[4px] text-sm font-bold text-(--x-text-strong)">{{ methodTitles[method] }}</p>
<p class="mt-0 text-[12.5px] text-(--x-text-2)">{{ methodDescs[method] }}</p>
<div v-if="frameSlots.length" class="pt-4">
<div class="mb-2 flex items-baseline">
<span class="whitespace-nowrap text-sm font-bold text-(--x-text-strong)">프레임</span>
<span class="flex-1" />
<span v-if="missingFrames.length" class="whitespace-nowrap text-xs text-(--x-error-soft)">{{ frameLabels[missingFrames[0]] }} 프레임이 필요해요</span>
</div>
<div class="flex gap-[8px]">
<div v-for="(slot, i) in frameSlots" :key="slot" class="relative h-[76px] w-[76px] shrink-0">
<button type="button" :aria-label="frameFilled[slot] ? `${frameLabels[slot]} 프레임 크게 보기` : `${frameLabels[slot]} 프레임 넣기`"
  class="flex h-[76px] w-[76px] flex-col items-center justify-center gap-1 rounded-xl border text-[12px]"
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
<p v-if="refLimits && spec.refNote" class="mb-2 text-[12.5px] leading-5 text-(--x-text-2)">{{ spec.refNote }}</p>
<div v-if="chipStates.length" class="mb-2 flex flex-wrap gap-[8px]">
<div v-for="(chip, i) in chipStates" :key="chip.id" v-bind="reorder.bind(chip, i)" class="relative h-[76px] w-[76px] shrink-0 rounded-xl" :class="chip.excess ? 'opacity-40 grayscale' : ''">
<button type="button" :aria-label="`${chip.tag} ${chipLabel(chip)}, 전체 ${chipStates.length}개 중 ${i + 1}번째. 크게 보기, 방향키로 순서 바꾸기`" data-ref-focus class="relative flex h-[76px] w-[76px] flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border border-(--x-border) bg-(--x-elevated) text-[12px] text-(--x-text-strong)" @click="lightboxIndex = i">
<img v-if="chip.src" :src="chip.src" :alt="chipLabel(chip)" class="absolute inset-0 h-full w-full object-cover" loading="lazy">
<template v-else>
<ImageIcon v-if="chip.kind === 'image'" :size="20" />
<Video v-else-if="chip.kind === 'video'" :size="20" />
<AudioLines v-else :size="20" />
<span>{{ chipLabel(chip) }}</span>
</template>
<span v-if="chip.src" class="absolute bottom-1 left-8 max-w-[44px] truncate rounded-full bg-black/85 px-1.5 py-px text-[11px]">{{ chipLabel(chip) }}</span><span v-if="chip.origin" class="absolute right-1 top-8 max-w-[68px] truncate rounded bg-black/85 px-1 py-px text-[9px]">{{ chip.origin }}</span>
<span class="absolute left-1 top-1 rounded bg-(--x-brand) px-0.5 py-px text-[9px] font-bold text-black">{{ chip.tag }}</span><span data-ref-handle aria-hidden="true" class="ref-chip-handle absolute bottom-1 left-1 flex h-6 w-6 items-center justify-center rounded-md bg-black/70 text-white"><GripVertical :size="13" /></span>
</button>
<button type="button" data-ref-nodrag :aria-label="`${chipLabel(chip)} 빼기`" class="absolute right-[3px] top-[3px] flex h-6 w-6 items-center justify-center rounded-full bg-black/85 text-(--x-text-strong)" @click="removeRef(chip.id)"><X :size="13" /></button>
</div>
</div>
<p v-if="chipStates.length > 1" class="mb-2 text-[11px] leading-relaxed text-(--x-text-3)">끌어서 순서 바꾸기 · 프롬프트 순서: <span class="font-semibold text-(--x-text)">{{ refOrderText }}</span></p>
<span class="sr-only" role="status" aria-live="polite">{{ reorder.liveMessage.value }}</span>
<p v-if="excessCount" class="mb-2 text-[12.5px] font-semibold text-(--x-error-soft)">{{ excessCount }}개가 한도를 넘어요. 빼거나 모델을 바꿔주세요</p>
<div v-if="refLimits" class="mb-2"><LibraryReferencePanel target="video" external :accept="[...(refLimits.image ? ['image','character','background'] : []), ...(refLimits.video ? ['video'] : []), ...(refLimits.audio ? ['audio'] : [])]" :current-count="refs.length" :limit="(refLimits?.total ?? 0)" @add="addLibraryAssets" /></div>
<div class="flex flex-wrap gap-2">
<button v-for="kind in ['image', 'video', 'audio'].filter((k) => refLimits && refLimits[k] > 0)" :key="kind" type="button" :disabled="!canAdd(kind)"
  class="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-(--x-border) px-3 text-[13px]"
  :class="canAdd(kind) ? 'bg-(--x-elevated) text-(--x-text-strong) hover:bg-(--x-hover)' : 'cursor-not-allowed bg-(--x-card-muted) text-(--x-disabled)'"
  @click="addRef(kind)">
<ImageIcon v-if="kind === 'image'" :size="15" /><Video v-else-if="kind === 'video'" :size="15" /><AudioLines v-else :size="15" />
+ {{ kindLabels[kind] }}
</button>
</div>
<div v-if="refLimits" class="mt-2.5 flex gap-2">
<Button as="a" href="#mo-11" variant="outline" class="h-10 min-w-0 flex-1 justify-center whitespace-nowrap px-2 rounded-xl border-(--x-border) bg-(--x-elevated) px-0 text-[13.5px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)"><Folder :size="18" :stroke-width="2" class="size-[18px] shrink-0" />에셋 관리 · 묶음</Button>
<Button as="a" href="#mo-07" variant="outline" class="h-10 w-[122px] shrink-0 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-elevated) px-0 text-[13.5px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)"><Upload :size="18" :stroke-width="2" class="size-[18px] shrink-0" />파일 올리기</Button>
</div>
<div class="mb-2 mt-0 flex items-baseline pt-4">
<span class="whitespace-nowrap text-sm font-bold text-(--x-text-strong)">장면 설명</span>
<span class="flex-1" />
<span class="whitespace-nowrap text-xs" :class="promptTooLong ? 'font-bold text-(--x-error-soft)' : 'text-(--x-text-2)'">{{ prompt.length.toLocaleString() }} / {{ spec.promptMax?.toLocaleString() }}자</span>
</div>
<div class="mb-2.5 flex flex-wrap items-center gap-1.5">
<button v-for="chip in chipStates.filter((c) => c.kind === 'image')" :key="chip.id" type="button" class="h-[30px] shrink-0 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-[12px] text-[12.5px] text-(--x-text-strong) hover:bg-(--x-hover)" :class="chip.excess ? 'opacity-40' : ''" @click="prompt += ` @Image${chip.no}`">+ @Image{{ chip.no }}</button>
</div>
<textarea v-model="prompt" aria-label="장면 설명" rows="5" :placeholder="spec.placeholder || '예) 어두운 벽 앞, 남자가 손을 내밀자 불씨가 커진다. 카메라는 고정.'"
  class="w-full resize-y rounded-xl border bg-(--x-elevated) p-3 text-[13.5px] leading-6 text-(--x-text-strong) placeholder:text-(--x-text-2)"
  :class="promptTooLong ? 'border-(--x-error-soft)' : 'border-(--x-border)'" />
<div class="mt-1.5 flex justify-end"><MicButton @transcript="(t: string) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div>
<p v-if="promptTooLong" class="mt-1.5 text-[12.5px] font-semibold text-(--x-error-soft)">상한을 {{ (prompt.length - spec.promptMax).toLocaleString() }}자 넘었어요. 줄여 주세요</p>
<p v-else-if="spec.guide" class="mt-1.5 text-[12.5px] leading-5 text-(--x-text-2)">{{ spec.guide }}</p>
<template v-if="spec.negativePrompt">
<div class="mb-2 mt-0 flex items-baseline pt-4">
<span class="whitespace-nowrap text-sm font-bold text-(--x-text-strong)">빼고 싶은 것</span>
<span class="flex-1" />
<span class="whitespace-nowrap text-xs text-(--x-text-2)">선택 · Negative prompt</span>
</div>
<textarea v-model="negative" aria-label="빼고 싶은 것" rows="2" placeholder="예) 흔들리는 카메라, 자막" class="w-full resize-y rounded-xl border border-(--x-border) bg-(--x-elevated) p-3 text-[13.5px] leading-6 text-(--x-text-strong) placeholder:text-(--x-text-2)" />
</template>
<hr class="mb-0 mt-3.5 border-0 border-t border-(--x-border)">
<div class="mb-0 mt-0 flex items-baseline pt-4">
<span class="whitespace-nowrap text-sm font-bold text-(--x-text-strong)">설정</span>
<span class="flex-1" />
<span class="whitespace-nowrap text-xs text-(--x-text-2)">눌러서 바꾸기</span>
</div>
<div class="grid grid-cols-2 gap-[8px] pt-2">
<SelectMenu v-model="ratio" aria-label="비율" :options="ratioOptions"><template #default="{ selected }"><Button variant="outline" class="flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-elevated) text-[13.5px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">비율 <strong>{{ selected.label }}</strong> <span class="text-(--x-text-2)"><ChevronDown :size="14" /></span></Button></template></SelectMenu>
<SelectMenu v-model="resolution" aria-label="품질" :options="resolutionOptions"><template #default="{ selected }"><Button variant="outline" class="flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-elevated) text-[13.5px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">품질 <strong>{{ selected.label }}</strong> <span class="text-(--x-text-2)"><ChevronDown :size="14" /></span></Button></template></SelectMenu>
<SelectMenu v-model="duration" aria-label="길이" :options="durationOptions"><template #default><Button variant="outline" class="flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border-(--x-border) bg-(--x-elevated) text-[13.5px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">길이 <strong>{{ duration ? `${duration}초` : '선택' }}</strong> <span class="text-(--x-text-2)"><ChevronDown :size="14" /></span></Button></template></SelectMenu>
<div class="flex h-10 items-center gap-2"><span class="whitespace-nowrap text-[13.5px] text-(--x-text-strong)">소리</span><SegmentControl v-model="soundStr" aria-label="소리" size="sm" :options="soundOptions" :disabled="spec.audio !== 'toggle'" :disabled-reason="spec.audio === 'always' ? '이 모델은 소리가 항상 함께 생성돼요' : '이 모델은 소리를 만들지 않아요'" class="min-w-0 flex-1" /></div>
<p v-if="spec.audio !== 'toggle'" class="col-span-2 -mt-1 text-[11px] leading-relaxed text-(--x-text-3)">{{ spec.audio === 'always' ? '이 모델은 소리가 항상 함께 생성돼요' : '이 모델은 소리를 만들지 않아요' }}</p>
</div>
<div v-if="spec.draft || spec.highQuality || spec.qualityToggle || spec.shotMode" class="mt-2.5 flex flex-col gap-2">
<button v-if="spec.draft" type="button" :aria-pressed="draft" class="flex h-10 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-[13px] text-(--x-text-strong)" @click="draft = !draft">
<span class="min-w-0 flex-1 text-left">Draft 초안 <span class="text-(--x-text-2)">480p로 먼저 확인</span></span>
<span class="rounded-full px-2 py-0.5 text-[11.5px] font-bold" :class="draft ? 'bg-(--x-brand) text-(--x-on-brand)' : 'bg-(--x-border) text-(--x-text-2)'">{{ draft ? '켬' : '끔' }}</span>
</button>
<button v-if="spec.highQuality" type="button" :aria-pressed="highQuality" class="flex h-10 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-[13px] text-(--x-text-strong)" @click="highQuality = !highQuality">
<span class="min-w-0 flex-1 text-left">High Quality</span>
<span class="rounded-full px-2 py-0.5 text-[11.5px] font-bold" :class="highQuality ? 'bg-(--x-brand) text-(--x-on-brand)' : 'bg-(--x-border) text-(--x-text-2)'">{{ highQuality ? '켬' : '끔' }}</span>
</button>
<button v-if="spec.qualityToggle" type="button" :aria-pressed="qualityToggle" class="flex h-10 items-center gap-2 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-[13px] text-(--x-text-strong)" @click="qualityToggle = !qualityToggle">
<span class="min-w-0 flex-1 text-left">Quality</span>
<span class="rounded-full px-2 py-0.5 text-[11.5px] font-bold" :class="qualityToggle ? 'bg-(--x-brand) text-(--x-on-brand)' : 'bg-(--x-border) text-(--x-text-2)'">{{ qualityToggle ? '켬' : '끔' }}</span>
</button>
<div v-if="spec.shotMode" class="flex items-center gap-2">
<span class="whitespace-nowrap text-[13px] text-(--x-text-strong)">샷 모드</span>
<SegmentControl v-model="shot" aria-label="샷 모드" variant="chips" :options="shotOptions" class="min-w-0 flex-1" />
</div>
</div>
</div>
<div class="mt-5 border-t border-(--x-border) bg-(--x-bg) px-4 pb-3 pt-[12px]">
<Button as="a" v-if="!blockReason" href="#mo-36" class="flex h-14 w-full flex-col gap-0.5 rounded-(--x-radius-lg) bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90"><span class="block text-[15px] font-bold">생성하기</span><span class="block text-center text-[12.5px] font-normal opacity-75">{{ ctaSummary }}</span></Button>
<Button v-else disabled class="flex h-14 w-full flex-col gap-0.5 rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) text-(--x-text-dim) hover:bg-(--x-elevated)"><span class="block text-[15px] font-bold">{{ blockReason }}</span><span class="block text-center text-[12.5px] opacity-80">{{ ctaSummary }}</span></Button>
<div class="mt-1.5 flex items-baseline gap-2">
<span class="whitespace-nowrap text-xs text-(--x-text-2)">잔액 ✦ 52,587</span>
<span class="flex-1" />
<span v-if="spec.priceNote" class="text-right text-xs text-(--x-text-2)">{{ spec.priceNote }}</span>
</div>
</div>
<ReferenceLightbox v-model="lightboxIndex" :items="lightboxItems" />
<ReferenceLightbox v-model="frameLightboxIndex" :items="frameLightboxItems" />
</div>
</section>
</template>
