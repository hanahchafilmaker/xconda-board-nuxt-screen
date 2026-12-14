<!-- 05 모바일 · S-15 이미지 생성 — 모델 적응: app/data/models.ts 계약(IMAGE_MODELS/imagePrice/imageModelOptions) 기준. -->
<script setup>
import { computed, ref, watch } from 'vue'
import { ArrowLeft, ChevronDown, ChevronUp, Download, Eye, EyeOff, Image as ImageIcon, Video, X, GripVertical, GraduationCap } from '@lucide/vue'
import { IMAGE_MODELS, imageModelOptions, imagePrice } from '~/data/models'
import { referenceTag, referenceTags, useReferenceReorder } from '~/composables/useReferenceReorder'

// spec 필드 형태가 배열/객체 어느 쪽이어도 받도록 정규화한다.
const asList = (v) => (Array.isArray(v) ? v : v == null || v === false ? [] : [v])
const optValue = (o) => String(o && typeof o === 'object' ? o.value ?? o.label ?? o.id ?? '' : o)
const optLabel = (o) => String(o && typeof o === 'object' ? o.label ?? o.value ?? o.id ?? '' : o)
const strOptions = (v) => asList(v).map((o) => ({ value: optValue(o), label: optLabel(o) })).filter((o) => o.value)
const countsOf = (sp) => asList(sp.counts).map(Number).filter((n) => n > 0)

const modelOptions = imageModelOptions()
const specOf = (id) => IMAGE_MODELS.find((m) => m.id === id) ?? IMAGE_MODELS[0]
const initialSpec = IMAGE_MODELS.find((m) => /Seedream 5\.5/.test(m.label)) ?? IMAGE_MODELS[0]
const model = ref(initialSpec.id)
// 새로고침·화면 이동 후에도 마지막 모델 선택 유지
if (import.meta.client) {
  const saved = localStorage.getItem('xconda-model-image')
  if (saved) model.value = saved
}
watch(model, (id) => { if (import.meta.client) localStorage.setItem('xconda-model-image', id) })
const spec = computed(() => specOf(model.value))

const ratio = ref(strOptions(initialSpec.ratios).some((o) => o.value === '16:9') ? '16:9' : strOptions(initialSpec.ratios)[0]?.value ?? '16:9')
const resolution = ref(strOptions(initialSpec.resolutions).some((o) => o.value === '2K') ? '2K' : strOptions(initialSpec.resolutions)[0]?.value ?? '')
const quality = ref(strOptions(initialSpec.qualityOptions)[0]?.value ?? '')
const background = ref(strOptions(initialSpec.backgroundOptions)[0]?.value ?? '')
const count = ref(countsOf(initialSpec).includes(1) ? 1 : countsOf(initialSpec)[0] ?? 1)
const prompt = ref('해 질 녘 해안 도로, 흰색 전기차와 바다, 광고 사진 같은 햇살')
const negative = ref('')
const notice = ref('')

const ratioOptions = computed(() => strOptions(spec.value.ratios))
const resolutionOptions = computed(() => strOptions(spec.value.resolutions))
const qualityOptions = computed(() => strOptions(spec.value.qualityOptions))
const backgroundOptions = computed(() => strOptions(spec.value.backgroundOptions))
const countOptions = computed(() => countsOf(spec.value))
// GPT Image 2.5처럼 qualityOptions가 있는 모델은 화질(해상도) 대신 품질 단계를 고른다.
const usesQuality = computed(() => qualityOptions.value.length > 0)

// 모델별 마지막 설정 기억. 처음 가는 모델은 지금 설정을 이어받되, 없는 값은
// 첫 값으로 바꾸면서 안내를 띄운다.
const savedSettings = {}
const snapshot = () => ({
  ratio: ratio.value, resolution: resolution.value, quality: quality.value,
  background: background.value, count: count.value, negative: negative.value,
})
watch(model, (id, oldId) => {
  if (oldId) savedSettings[oldId] = snapshot()
  const sp = specOf(id)
  const notices = []
  const saved = savedSettings[id]
  if (saved) {
    ratio.value = saved.ratio; resolution.value = saved.resolution; quality.value = saved.quality
    background.value = saved.background; count.value = saved.count; negative.value = saved.negative
  } else {
    const ratios = strOptions(sp.ratios)
    if (ratios.length && !ratios.some((o) => o.value === ratio.value)) {
      notices.push(`비율 ${ratio.value}은(는) 이 모델에 없어 ${ratios[0].label}(으)로 바꿨어요.`)
      ratio.value = ratios[0].value
    }
    const resolutions = strOptions(sp.resolutions)
    if (resolutions.length && !resolutions.some((o) => o.value === resolution.value)) {
      if (!strOptions(sp.qualityOptions).length) {
        notices.push(`화질 ${resolution.value}은(는) 이 모델에 없어 ${resolutions[0].label}(으)로 바꿨어요.`)
      }
      resolution.value = resolutions[0].value
    }
    const qualities = strOptions(sp.qualityOptions)
    if (qualities.length && !qualities.some((o) => o.value === quality.value)) quality.value = qualities[0].value
    const backgrounds = strOptions(sp.backgroundOptions)
    if (backgrounds.length && !backgrounds.some((o) => o.value === background.value)) background.value = backgrounds[0].value
    const counts = countsOf(sp)
    if (counts.length && !counts.includes(count.value)) {
      notices.push(`생성 수 ${count.value}장은 이 모델에 없어 ${counts[0]}장으로 바꿨어요.`)
      count.value = counts[0]
    }
  }
  notice.value = notices.join(' ')
})

// 참조 칩 (목업). 한도를 넘는 칩은 지우지 않고 회색 비활성으로 남긴다.
let chipSeq = 0
const refs = ref([])
const refLimits = computed(() => ({ image: spec.value.refImage ?? 0, video: spec.value.refVideo ?? 0 }))
const kindLabels = { image: '이미지', video: '영상' }
const chipStates = computed(() => {
  const counts = {}
  return refs.value.map((chip) => {
    counts[chip.kind] = (counts[chip.kind] ?? 0) + 1
    return { ...chip, no: counts[chip.kind], tag: referenceTag(chip.kind, counts[chip.kind]), excess: counts[chip.kind] > (refLimits.value[chip.kind] ?? 0) }
  })
})
const excessCount = computed(() => chipStates.value.filter((c) => c.excess).length)
const activeRefImages = computed(() => chipStates.value.filter((c) => !c.excess && c.kind === 'image').length)
const canAdd = (kind) => refs.value.filter((c) => c.kind === kind).length < (refLimits.value[kind] ?? 0)
const addRef = (kind) => { if (canAdd(kind)) refs.value.push({ id: ++chipSeq, kind }) }
const removeRef = (id) => { refs.value = refs.value.filter((c) => c.id !== id) }
// 라이브러리 에셋을 기존 참조 칩으로 변환한다. 인물·배경은 이미지 참조로 센다.
const addLibraryAssets = (list) => {
  for (const asset of list) {
    const kind = asset.kind === 'character' || asset.kind === 'background' ? 'image' : asset.kind
    refs.value.push({ id: ++chipSeq, kind, src: asset.thumb, name: asset.name, origin: asset.origin })
  }
}
const chipLabel = (chip) => chip.name || `${kindLabels[chip.kind]} ${chip.no}`
// 칩 순서 = 프롬프트 참조 순서(@Image1·@Video1…). 끌어서/방향키로 바꾼다.
const reorder = useReferenceReorder({
  items: () => refs.value,
  setItems: (list) => { refs.value = list },
  label: (chip, i, list) => `${chip.name || kindLabels[chip.kind]} ${referenceTags(list, (c) => c.kind)[i]}`,
})
const refOrderText = computed(() => chipStates.value.map((c) => `${c.tag} ${chipLabel(c)}`).join(' · '))

// 라이트박스: 칩 클릭 시 해당 인덱스로 연다.
const lightboxIndex = ref(null)
const lightboxItems = computed(() => chipStates.value.map((c) => ({
  src: c.src, label: chipLabel(c), kind: c.kind,
  meta: c.excess ? '한도를 넘어요' : c.origin,
})))

const promptTooLong = computed(() => spec.value.promptMax != null && prompt.value.length > spec.value.promptMax)
const promptTooShort = computed(() => prompt.value.trim().length < (spec.value.promptMin ?? 0))
const price = computed(() => imagePrice(spec.value, resolution.value, count.value, {
  refImages: activeRefImages.value,
  quality: usesQuality.value ? quality.value : undefined,
}))
const blockReason = computed(() => {
  if (promptTooLong.value) return '설명이 너무 길어요'
  if (promptTooShort.value) return '설명을 적어 주세요'
  if (excessCount.value) return `${excessCount.value}개가 한도를 넘어요`
  return ''
})
const ctaSummary = computed(() => [
  spec.value.label,
  ratio.value,
  usesQuality.value ? quality.value : resolution.value,
  price.value != null ? `${price.value.toLocaleString()} 크레딧` : '단가 확인 중',
].filter(Boolean).join(' · '))

// ── 레이어 분리 (Seedream 5.5 전용) ──────────────────────────────────────
// 목업 레이어 4개. 목록은 위(앞)부터, 미리보기 z-index는 목록 순서의 역순.
// 위치는 캔버스 대비 % 로 유지해 화면 폭이 달라도 같은 자리에 남는다.
const layerEnabled = computed(() => !!spec.value.layerSeparation)
const layerDefaults = [
  { id: 'text', name: '텍스트', visible: true, x: 6, y: 6, w: 52, h: 20, radius: '8px', bg: 'rgba(17,17,17,0.72)', fg: 'var(--x-brand)', caption: '여름 세일' },
  { id: 'prop', name: '소품', visible: true, x: 66, y: 52, w: 24, h: 34, radius: '999px', bg: 'linear-gradient(160deg,var(--x-sample-prop-from),var(--x-sample-prop-to))', fg: 'var(--x-sample-prop-fg)', caption: '소품' },
  { id: 'person', name: '인물', visible: true, x: 34, y: 30, w: 30, h: 62, radius: '46% 46% 12px 12px', bg: 'linear-gradient(180deg,var(--x-sample-person-from),var(--x-sample-person-to))', fg: 'var(--x-sample-person-fg)', caption: '인물' },
  { id: 'background', name: '배경', visible: true, x: 0, y: 0, w: 100, h: 100, radius: '0px', bg: 'linear-gradient(180deg,var(--x-sample-scene-sky-from) 0%,var(--x-sample-scene-sky-to) 46%,var(--x-sample-scene-ground-from) 46.2%,var(--x-sample-scene-ground-to) 100%)', fg: 'rgba(255,255,255,0.85)', caption: '배경' },
]
const layers = ref(layerDefaults.map((l) => ({ ...l })))
const selectedLayerId = ref('person')
const layerStatus = ref('')
const layerCanvas = ref(null)
const layerStyle = (layer, index) => ({
  left: layer.x + '%', top: layer.y + '%', width: layer.w + '%', height: layer.h + '%',
  zIndex: layers.value.length - index, background: layer.bg, color: layer.fg,
  borderRadius: layer.radius,
})
const moveLayer = (index, dir) => {
  const next = index + dir
  if (!layerEnabled.value || next < 0 || next >= layers.value.length) return
  const list = [...layers.value]
  ;[list[index], list[next]] = [list[next], list[index]]
  layers.value = list
}
const resetLayers = () => {
  if (!layerEnabled.value) return
  layers.value = layerDefaults.map((l) => ({ ...l }))
  layerStatus.value = '레이어 위치와 순서를 처음으로 되돌렸어요'
}
const downloadLayer = (layer) => {
  if (!layerEnabled.value) return
  layerStatus.value = `${layer.name} 레이어 다운로드를 시작했어요`
}
// 포인터 드래그로 레이어 이동. 캡처를 잡아 캔버스 밖으로 나가도 따라온다.
let layerDrag = null
const onLayerPointerDown = (event, layer) => {
  if (!layerEnabled.value) return
  selectedLayerId.value = layer.id
  const rect = layerCanvas.value?.getBoundingClientRect()
  if (!rect) return
  layerDrag = { id: layer.id, startX: event.clientX, startY: event.clientY, x: layer.x, y: layer.y, rectW: rect.width, rectH: rect.height }
  event.currentTarget.setPointerCapture?.(event.pointerId)
}
const onLayerPointerMove = (event) => {
  if (!layerDrag) return
  const layer = layers.value.find((l) => l.id === layerDrag.id)
  if (!layer) return
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
  layer.x = clamp(layerDrag.x + ((event.clientX - layerDrag.startX) / layerDrag.rectW) * 100, -layer.w + 8, 92)
  layer.y = clamp(layerDrag.y + ((event.clientY - layerDrag.startY) / layerDrag.rectH) * 100, -layer.h + 8, 92)
}
const onLayerPointerUp = () => { layerDrag = null }
// 키보드 이동: 방향키 1%, Shift+방향키 5%.
const onLayerKeydown = (event, layer) => {
  if (!layerEnabled.value) return
  const step = event.shiftKey ? 5 : 1
  const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
  const move = moves[event.key]
  if (!move) return
  event.preventDefault()
  selectedLayerId.value = layer.id
  layer.x = Math.min(92, Math.max(-layer.w + 8, layer.x + move[0]))
  layer.y = Math.min(92, Math.max(-layer.h + 8, layer.y + move[1]))
}
</script>

<template>
<section id="mo-05" class="screen" data-title="05 모바일 · S-15 이미지 생성" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5">
<Button as="a" href="#mo-03" variant="outline" aria-label="뒤로" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><ArrowLeft :size="15" /></Button>
<strong class="ml-2 whitespace-nowrap text-[14px]">이미지 만들기</strong>
<span class="flex-1" />
<Button as="a" href="#mo-31" variant="outline" aria-label="사용법" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><GraduationCap :size="18" aria-hidden="true" /></Button>
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-2.5 py-1.5 text-[13px] text-(--x-text)">✦ 52,587</span>
</header>
<main class="px-4 pb-6 pt-4">
<label class="mb-2.5 mt-[16px] block text-sm font-bold">모델</label>
<SelectMenu v-model="model" searchable aria-label="모델" :options="modelOptions" content-class="min-w-[300px]"><template #default="{ selected }"><Button variant="ghost" class="flex h-auto min-h-12 w-full items-center gap-2 whitespace-normal rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) px-[16px] py-2 text-left text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)">
<span class="min-w-0 flex-1"><strong class="text-[14px]">{{ selected.label }}</strong> <span v-if="selected.badge" class="rounded-full border border-(--x-border) bg-(--x-chip) px-2 py-0.5 text-[11px] text-(--x-text)">{{ selected.badge }}</span><br><span class="text-[12px] font-normal leading-4 text-(--x-text-3)">{{ spec.desc || selected.desc }}</span></span>
<span aria-hidden="true" class="faq-chevron shrink-0">›</span>
</Button></template></SelectMenu>
<div v-if="notice" class="mt-2.5 flex items-start gap-2 rounded-xl border border-(--x-brand)/40 bg-(--x-brand)/10 px-3 py-2 text-[12px] leading-5 text-(--x-text)">
<span class="min-w-0 flex-1">{{ notice }}</span>
<button type="button" aria-label="안내 닫기" class="shrink-0 text-(--x-text-3)" @click="notice = ''"><X :size="14" /></button>
</div>
<div v-if="refLimits.image || refLimits.video || refs.length" class="mb-2 mt-0 flex items-baseline pt-4">
<label class="text-sm font-bold">참조</label>
<span class="flex-1" />
<span class="whitespace-nowrap text-[12px] text-(--x-text-3)">{{ refs.length }}개 넣음</span>
</div>
<p v-if="(refLimits.image || refLimits.video) && spec.refNote" class="mb-2 text-[12px] leading-5 text-(--x-text-3)">{{ spec.refNote }}</p>
<div v-if="chipStates.length" class="mb-2 flex flex-wrap gap-[8px]">
<div v-for="(chip, i) in chipStates" :key="chip.id" v-bind="reorder.bind(chip, i)" class="relative h-[76px] w-[76px] shrink-0 rounded-xl" :class="chip.excess ? 'opacity-40 grayscale' : ''">
<button type="button" :aria-label="`${chip.tag} ${chipLabel(chip)}, 전체 ${chipStates.length}개 중 ${i + 1}번째. 크게 보기, 방향키로 순서 바꾸기`" data-ref-focus class="relative flex h-[76px] w-[76px] flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border border-(--x-border) bg-(--x-card-muted) text-[12px] text-(--x-text)" @click="lightboxIndex = i">
<img v-if="chip.src" :src="chip.src" :alt="chipLabel(chip)" class="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async"><ImageIcon v-else-if="chip.kind === 'image'" :size="20" />
<Video v-else :size="20" />
<span class="max-w-full truncate px-1">{{ chipLabel(chip) }}</span><span v-if="chip.origin" class="absolute bottom-1 right-1 max-w-[44px] truncate rounded bg-black/85 px-1 py-px text-[11px]">{{ chip.origin }}</span>
<span class="absolute left-1 top-1 rounded bg-(--x-brand) px-0.5 py-px text-[11px] font-bold text-black">{{ chip.tag }}</span><span data-ref-handle aria-hidden="true" class="ref-chip-handle absolute bottom-1 left-1 flex h-6 w-6 items-center justify-center rounded-md bg-black/70 text-white"><GripVertical :size="13" /></span>
</button>
<button type="button" data-ref-nodrag :aria-label="`${chipLabel(chip)} 빼기`" class="absolute right-[3px] top-[3px] flex h-6 w-6 items-center justify-center rounded-full bg-black/85 text-(--x-text)" @click="removeRef(chip.id)"><X :size="13" /></button>
</div>
</div>
<p v-if="chipStates.length > 1" class="mb-2 text-[12px] leading-relaxed text-(--x-text-3)">끌어서 순서 바꾸기 · 프롬프트 순서: <span class="font-semibold text-(--x-text)">{{ refOrderText }}</span></p>
<span class="sr-only" role="status" aria-live="polite">{{ reorder.liveMessage.value }}</span>
<p v-if="excessCount" class="mb-2 text-[12px] font-semibold text-(--x-error-soft)">{{ excessCount }}개가 한도를 넘어요. 빼거나 모델을 바꿔주세요</p>
<div v-if="refLimits.image || refLimits.video" class="mb-2"><LibraryReferencePanel target="image" external :accept="[...(refLimits.image ? ['image','character','background'] : []), ...(refLimits.video ? ['video'] : [])]" :current-count="refs.length" :limit="refLimits.image + refLimits.video" @add="addLibraryAssets" /></div>
<div class="flex flex-wrap gap-2">
<button v-if="refLimits.image > 0" type="button" :disabled="!canAdd('image')" :title="canAdd('image') ? undefined : '레퍼런스 한도에 도달했어요. 빼거나 모델을 바꿔주세요'"
  class="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-(--x-border) px-3 text-[13px]"
  :class="canAdd('image') ? 'bg-(--x-card-muted) text-(--x-text) hover:bg-(--x-elevated)' : 'cursor-not-allowed bg-(--x-panel) text-(--x-disabled)'"
  @click="addRef('image')">
<ImageIcon :size="15" /> + 이미지
</button>
<button v-if="refLimits.video > 0" type="button" :disabled="!canAdd('video')" :title="canAdd('video') ? undefined : '레퍼런스 한도에 도달했어요. 빼거나 모델을 바꿔주세요'"
  class="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-(--x-border) px-3 text-[13px]"
  :class="canAdd('video') ? 'bg-(--x-card-muted) text-(--x-text) hover:bg-(--x-elevated)' : 'cursor-not-allowed bg-(--x-panel) text-(--x-disabled)'"
  @click="addRef('video')">
<Video :size="15" /> + 영상
</button>
</div>
<div class="mb-2 mt-0 flex items-baseline pt-4">
<label for="mo05-prompt" class="text-sm font-bold">설명</label>
<span class="flex-1" />
<span class="whitespace-nowrap text-[12px]" :class="promptTooLong ? 'font-bold text-(--x-error-soft)' : 'text-(--x-text-3)'">{{ prompt.length.toLocaleString() }}<template v-if="spec.promptMax != null"> / {{ spec.promptMax.toLocaleString() }}자</template><template v-else>자</template></span>
</div>
<textarea id="mo05-prompt" v-model="prompt" rows="3" :placeholder="spec.placeholder || '만들고 싶은 이미지를 설명해 주세요'"
  class="w-full resize-y rounded-(--x-radius-lg) border bg-(--x-card-muted) p-3 text-sm leading-6 text-(--x-text) placeholder:text-(--x-text-3)"
  :class="promptTooLong ? 'border-(--x-error-soft)' : 'border-(--x-border)'" />
<div class="mt-1.5 flex justify-end"><MicButton @transcript="(t) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div>
<p v-if="promptTooLong" class="mt-1.5 text-[12px] font-semibold text-(--x-error-soft)">상한을 {{ (prompt.length - spec.promptMax).toLocaleString() }}자 넘었어요. 줄여 주세요</p>
<p v-else-if="spec.guide" class="mt-1.5 text-[12px] leading-5 text-(--x-text-3)">{{ spec.guide }}</p>
<template v-if="spec.negativePrompt">
<div class="mb-2 mt-0 flex items-baseline pt-4">
<label class="text-sm font-bold">빼고 싶은 것</label>
<span class="flex-1" />
<span class="whitespace-nowrap text-[12px] text-(--x-text-3)">선택 · Negative prompt</span>
</div>
<textarea v-model="negative" aria-label="빼고 싶은 것" rows="2" placeholder="예) 흐릿한 배경, 글자" class="w-full resize-y rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-3 text-sm leading-6 text-(--x-text) placeholder:text-(--x-text-3)" />
</template>
<div class="mb-2 mt-0 flex items-baseline justify-between pt-4">
<label class="text-sm font-bold">설정</label>
<span class="whitespace-nowrap text-[12px] text-(--x-text-3)">눌러서 바꾸기</span>
</div>
<div class="mt-0 flex flex-wrap gap-1.5 pt-2">
<SelectMenu v-model="ratio" aria-label="비율" :options="ratioOptions"><template #default="{ selected }"><Button variant="outline" class="h-10 min-w-[114px] shrink-0 justify-center whitespace-nowrap border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">비율 <strong>{{ selected.label }}</strong> ›</Button></template></SelectMenu>
<SelectMenu v-if="usesQuality" v-model="quality" aria-label="품질" :options="qualityOptions"><template #default="{ selected }"><Button variant="outline" class="h-10 min-w-[103px] shrink-0 justify-center whitespace-nowrap border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">품질 <strong>{{ selected.label }}</strong> ›</Button></template></SelectMenu>
<SelectMenu v-else v-model="resolution" aria-label="화질" :options="resolutionOptions"><template #default="{ selected }"><Button variant="outline" class="h-10 min-w-[103px] shrink-0 justify-center whitespace-nowrap border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">화질 <strong>{{ selected.label }}</strong> ›</Button></template></SelectMenu>
<SelectMenu v-if="backgroundOptions.length" v-model="background" aria-label="배경" :options="backgroundOptions"><template #default="{ selected }"><Button variant="outline" class="h-10 min-w-[103px] shrink-0 justify-center whitespace-nowrap border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)">배경 <strong>{{ selected.label }}</strong> ›</Button></template></SelectMenu>
</div>
<div class="mb-2 mt-0 flex items-baseline justify-between pt-4">
<label class="text-sm font-bold">생성 수</label>
<span class="whitespace-nowrap text-[12px] text-(--x-text-3)">{{ Math.max(...countOptions, 1) }}장까지</span>
</div>
<fieldset class="m-0 rounded-(--x-radius-lg) border border-(--x-border) p-[4px]">
<legend class="absolute h-px w-px overflow-hidden whitespace-nowrap" style="clip:rect(0 0 0 0)">생성할 장수</legend>
<div class="flex flex-wrap gap-1">
<label v-for="n in countOptions" :key="n" class="flex h-10 min-w-[35px] flex-1 cursor-pointer items-center justify-center rounded-(--x-radius-md) focus-within:ring-2 focus-within:ring-(--x-brand)/60" :class="count === n ? 'bg-(--x-brand) font-bold text-(--x-on-brand)' : 'bg-(--x-card-muted) text-(--x-text)'"><input v-model="count" type="radio" name="mo05-count" :value="n" class="absolute opacity-0">{{ n }}</label>
</div>
</fieldset>
</main>
<div class="mt-auto border-t border-(--x-border) px-4 pb-3 pt-[12px]">
<Button as="a" v-if="!blockReason" href="#mo-26" class="flex h-14 w-full flex-col gap-0.5 rounded-(--x-radius-lg) bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90"><strong class="text-[14px]">생성 · {{ count }}장</strong><span class="text-center text-[12px] font-normal opacity-80">{{ ctaSummary }}</span></Button>
<Button v-else disabled :title="blockReason" class="flex h-14 w-full flex-col gap-0.5 rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) text-(--x-text-dim) hover:bg-(--x-card-muted)"><strong class="text-[14px]">{{ blockReason }}</strong><span class="text-center text-[12px] font-normal opacity-80">{{ ctaSummary }}</span></Button>
<p v-if="spec.priceNote" class="mb-0 mt-1.5 text-right text-xs text-(--x-text-3)">{{ spec.priceNote }}</p>
</div>
<!-- 레이어 분리는 Seedream 5.5 전용 — 다른 모델에서는 패널 자체를 노출하지 않는다 (Cha 지시) -->
<div v-if="layerEnabled" class="px-4 pb-6">
<div class="mt-4 border-t border-(--x-border) pt-4">
  <div class="flex items-center gap-2">
    <p class="text-sm font-bold">레이어 분리</p>
    <span v-if="layerEnabled" class="rounded-full border border-(--x-brand)/50 bg-(--x-brand)/10 px-2 py-0.5 text-[11px] font-semibold text-(--x-brand)">Seedream 5.5</span>
    <span class="flex-1" />
    <button type="button" class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-2.5 py-1.5 text-[12px] text-(--x-text) hover:bg-(--x-elevated)" @click="resetLayers">위치 초기화</button>
  </div>
  <p v-if="layerEnabled" class="mt-1.5 text-[12px] leading-5 text-(--x-text-3)">생성 결과를 레이어로 나눠 보여줘요. 미리보기에서 레이어를 끌어 옮길 수 있어요.</p>
  <div>
    <div ref="layerCanvas" role="group" aria-label="레이어 미리보기" class="relative mt-3 aspect-[16/10] w-full select-none overflow-hidden rounded-xl border border-(--x-border) " style="background-image:repeating-conic-gradient(var(--x-border) 0% 25%,var(--x-elevated) 0% 50%);background-size:18px 18px">
      <div v-for="(layer, index) in layers" v-show="layer.visible" :key="layer.id" tabindex="0" role="button"
        :aria-label="`${layer.name} 레이어, 끌어 옮기기`"
        class="absolute flex touch-none items-center justify-center overflow-hidden text-center font-bold outline-none"
        :class="[layerEnabled ? 'cursor-grab active:cursor-grabbing' : '', selectedLayerId === layer.id ? 'ring-2 ring-inset ring-(--x-brand)' : '']"
        :style="layerStyle(layer, index)"
        @pointerdown="onLayerPointerDown($event, layer)" @pointermove="onLayerPointerMove" @pointerup="onLayerPointerUp" @pointercancel="onLayerPointerUp" @keydown="onLayerKeydown($event, layer)">
        <span class="pointer-events-none px-1 text-[13px] leading-tight drop-shadow">{{ layer.caption }}</span>
      </div>
    </div>
    <ul class="mt-2.5 space-y-1.5">
      <li v-for="(layer, index) in layers" :key="layer.id" class="flex items-center gap-2 rounded-xl border px-2 py-1.5" :class="selectedLayerId === layer.id ? 'border-(--x-brand)/60 bg-(--x-elevated)' : 'border-(--x-border) bg-(--x-card-muted)'">
        <button type="button" :aria-label="`${layer.name} 레이어 고르기`" class="flex min-w-0 flex-1 items-center gap-2.5 text-left" @click="selectedLayerId = layer.id">
          <span aria-hidden="true" class="h-8 w-11 shrink-0 rounded-md border border-(--x-border)" :style="{ background: layer.bg }"></span>
          <span class="min-w-0 flex-1 truncate text-[13px] font-semibold" :class="layer.visible ? 'text-(--x-text)' : 'text-(--x-text-3) line-through'">{{ layer.name }}</span>
        </button>
        <button type="button" :aria-pressed="layer.visible" :aria-label="layer.visible ? `${layer.name} 레이어 숨기기` : `${layer.name} 레이어 보이기`" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" @click="layer.visible = !layer.visible"><Eye v-if="layer.visible" :size="18" :stroke-width="2" class="text-(--x-brand)" /><EyeOff v-else :size="18" :stroke-width="2" class="text-(--x-text-dim)" /></button>
        <button type="button" :disabled="index === 0" :title="index === 0 ? '이미 맨 앞 레이어예요' : undefined" :aria-label="`${layer.name} 레이어 앞으로`" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" @click="moveLayer(index, -1)"><ChevronUp :size="16" /></button>
        <button type="button" :disabled="index === layers.length - 1" :title="index === layers.length - 1 ? '이미 맨 뒤 레이어예요' : undefined" :aria-label="`${layer.name} 레이어 뒤로`" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" @click="moveLayer(index, 1)"><ChevronDown :size="16" /></button>
        <button type="button" :aria-label="`${layer.name} 레이어 다운로드`" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" @click="downloadLayer(layer)"><Download :size="16" /></button>
      </li>
    </ul>
    <p v-if="layerStatus" role="status" class="mt-2 text-[12px] text-(--x-text-3)">{{ layerStatus }}</p>
  </div>
</div>
</div>
<ReferenceLightbox v-model="lightboxIndex" :items="lightboxItems" />
</div>
</section>
</template>
