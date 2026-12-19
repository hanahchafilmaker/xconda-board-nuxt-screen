<!-- 이미지 생성 PC/태블릿 — 10 (모바일 mo-05는 ImageGenMobileScreen)
     생성 도구 공통 틀(tools/ToolScreenShell.vue)이 device prop으로 이 본문을 고른다.
     레퍼런스 패널·프롬프트 입력·옵션·결과 영역 본문은 기기별 원문 그대로 보존했고,
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { IMAGE_MODELS, imageModelOptions, imagePrice } from '~/data/models'
import { useReferenceReorder } from '~/composables/useReferenceReorder'
import { Check, ChevronDown, ChevronUp, Download, Eye, EyeOff, Maximize2, Pencil, Plus, Star, GripVertical, Compass, Globe, Trash2, Bell, Menu } from '@lucide/vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

const sidebarOpen = ref(true)
const showNav = ref(true)  // 태블릿 메뉴 토글 (ta-10)

const imageModels = imageModelOptions()
const imageModel = ref('seedream-5.5')
const spec = computed(() => IMAGE_MODELS.find((m) => m.id === imageModel.value) ?? IMAGE_MODELS[0])
const prompt = ref('Advertising banner photograph, 16:9, low angle, 35')
const ratio = ref('16:9')
const resolution = ref(spec.value.resolutions.includes('2K') ? '2K' : spec.value.resolutions[0])
const count = ref('1')
const quality = ref('Medium')
const background = ref('Auto')
const lightboxIndex = ref(null)
const refItems = [1, 2, 3, 4].map((n) => ({ label: `@Image${n}`, kind: 'image', meta: '참조 이미지' }))
// 슬롯 순서 = 프롬프트 참조 순서(@Image1…). 끌어서/방향키로 바꾼다.
const refSlots = ref([1, 2, 3, 4].map((n) => ({ id: n })))
const refReorder = useReferenceReorder({
  items: () => refSlots.value,
  setItems: (list) => { refSlots.value = list },
  label: (slot, i) => `@Image${i + 1} 슬롯`,
})
const savedSettings = {}
const ratios = computed(() => spec.value.ratios.map((v) => ({ value: v, label: v })))
const resolutions = computed(() => spec.value.resolutions.map((v) => ({ value: v, label: v })))
const counts = computed(() => spec.value.counts.map((v) => ({ value: String(v), label: `${v}장` })))
const qualityOptions = computed(() => (spec.value.qualityOptions ?? []).map((v) => ({ value: v, label: v })))
const backgrounds = computed(() => (spec.value.backgroundOptions ?? []).map((v) => ({ value: v, label: v })))
const price = computed(() => imagePrice(spec.value, resolution.value, Number(count.value), { refImages: 0, quality: quality.value }))
const priceText = computed(() => price.value == null ? '단가 확인 중' : `${price.value.toLocaleString()} 크레딧`)
const ctaText = computed(() => `생성 · ${count.value}장`)
const promptOver = computed(() => spec.value.promptMax != null && prompt.value.length > spec.value.promptMax)
const counterText = computed(() => spec.value.promptMax == null
  ? prompt.value.length.toLocaleString()
  : `${prompt.value.length.toLocaleString()} / ${spec.value.promptMax.toLocaleString()}`)

// 새로고침·화면 이동 후에도 마지막 모델·옵션 유지 (모바일과 같은 저장 키)
onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem('xconda-settings-image') || 'null')
    if (saved?.model && IMAGE_MODELS.some((m) => m.id === saved.model)) {
      imageModel.value = saved.model
      nextTick(() => {
        if (spec.value.ratios.includes(saved.ratio)) ratio.value = saved.ratio
        if (spec.value.resolutions.includes(saved.resolution)) resolution.value = saved.resolution
        if (spec.value.counts.includes(Number(saved.count))) count.value = String(saved.count)
        if ((spec.value.qualityOptions ?? []).includes(saved.quality)) quality.value = saved.quality
        if ((spec.value.backgroundOptions ?? []).includes(saved.background)) background.value = saved.background
      })
    }
  } catch { /* 저장값이 깨졌으면 기본값 유지 */ }
})
watch([imageModel, ratio, resolution, count, quality, background], () => {
  if (!import.meta.client) return
  localStorage.setItem('xconda-model-image', imageModel.value)
  localStorage.setItem('xconda-settings-image', JSON.stringify({
    model: imageModel.value, ratio: ratio.value, resolution: resolution.value,
    count: count.value, quality: quality.value, background: background.value,
  }))
})

// 모델별 마지막 설정 복원 (프롬프트 본문은 모델을 바꿔도 유지)
watch(imageModel, (id, prevId) => {
  savedSettings[prevId] = { ratio: ratio.value, resolution: resolution.value, count: count.value, quality: quality.value, background: background.value }
  const s = spec.value
  const saved = savedSettings[id]
  ratio.value = saved && s.ratios.includes(saved.ratio) ? saved.ratio : (s.ratios.includes('16:9') ? '16:9' : s.ratios[0])
  resolution.value = saved && s.resolutions.includes(saved.resolution) ? saved.resolution
    : (s.resolutions.includes('2K') ? '2K' : s.resolutions[0])
  count.value = saved && s.counts.includes(Number(saved.count)) ? saved.count : '1'
  quality.value = saved && (s.qualityOptions ?? []).includes(saved.quality) ? saved.quality
    : ((s.qualityOptions ?? []).includes('Medium') ? 'Medium' : (s.qualityOptions?.[0] ?? 'Medium'))
  background.value = saved && (s.backgroundOptions ?? []).includes(saved.background) ? saved.background
    : (s.backgroundOptions?.[0] ?? 'Auto')
})

const promptTexts = ["축제 잔디밭, 한 손에 초록 카드, 다른 손에 폰을 든 1인칭 사진", "축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진", "Photorealistic exterior photograph, 16:9, eye leve", "Photorealistic car interior, 16:9, 24 mm lens, see@Image1. Beige leather seats, black dashboard, steering w@Image1, in the same morning light. No people, no text.", "Photorealistic close-up, 4:3, 50 mm lens. The grey@Image1, shot from the open rear door. A light-blue pacif", "Advertising banner photograph, 16:9, low angle, 35", "Same scene as@Image1, recomposed as a vertical 9:16 mobile banner. Kee@Image1. The model is centred and fills the lower half; t"]
const copyText = (text) => { if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText(text) }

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
// 복사·레이어 버튼은 컨테이너 위임 하나로 처리한다 (핸들러 밀도 축소).
const onPromptListClick = (event) => {
  const btn = event.target.closest?.('[data-copy-index]')
  if (btn) copyText(promptTexts[Number(btn.dataset.copyIndex)])
}
const onLayerListClick = (event) => {
  const btn = event.target.closest?.('[data-layer-action]')
  if (!btn || btn.disabled) return
  const index = Number(btn.dataset.layerIndex)
  const layer = layers.value[index]
  if (!layer) return
  const action = btn.dataset.layerAction
  if (action === 'select') selectedLayerId.value = layer.id
  else if (action === 'toggle') layer.visible = !layer.visible
  else if (action === 'up') moveLayer(index, -1)
  else if (action === 'down') moveLayer(index, 1)
  else if (action === 'download') downloadLayer(layer)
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
  <template v-if="device === 'pc'">
  <XHeader device="pc" variant="plain" class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <XButton as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap w-9 px-0 justify-center text-(length:--x-text-sm) text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="18" :stroke-width="2" class="size-[18px] shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
    <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="18" :stroke-width="2" class="size-[18px] shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 w-[108px] shrink-0 justify-between whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
  </XHeader>

  <div class="flex">
    <aside class="flex w-[206px] shrink-0 flex-col gap-0 overflow-hidden border-r border-(--x-border) px-2.5 py-3" v-show="sidebarOpen">
      <p class="px-2 pt-2 pb-2 x-aux">메뉴 찾기</p>
      <XButton as="a" href="#screen-03" variant="ghost" class="h-8 justify-start whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">홈</XButton>
      <div class="flex h-9 items-center rounded-lg border border-(--x-border) bg-(--x-card) px-2">
        <span class="px-2 text-(length:--x-text-sm)">홈</span>
      </div>
      <XButton as="a" href="#screen-18" variant="ghost" class="h-9 px-3 justify-between whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
      <p class="px-2 pt-3 pb-1 x-aux">스튜디오</p>
      <XButton as="a" href="#screen-06" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">어떻게 시작할까요?</XButton>
      <p class="px-2 pt-3 pb-1 x-aux">인물·공간 준비</p>
      <XButton as="a" href="#screen-07" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">캐릭터 시트</XButton>
      <XButton as="a" href="#screen-08" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 시트</XButton>
      <XButton as="a" href="#screen-09" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton>
      <p class="px-2 pt-3 pb-1 x-aux">보드</p>
      <XButton as="a" href="#screen-41" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board</XButton>
      <XButton as="a" href="#screen-42" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton>
      <p class="px-2 pt-3 pb-1 x-aux">이미지</p>
      <XButton as="a" href="#screen-10" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 생성</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 업스케일</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">옷 바꾸기</XButton>
      <p class="px-2 pt-3 pb-1 x-aux">영상</p>
      <XButton as="a" href="#screen-13" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 생성</XButton>
      <XButton as="a" href="#screen-16" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">립싱크</XButton>
      <p class="px-2 pt-3 pb-1 x-aux">오디오 · 커뮤니티</p>
      <XButton as="a" href="#screen-17" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
      <XButton as="a" href="#screen-22" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기</XButton>
      <div class="flex-1" />
      <XButton variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap x-aux" @click="sidebarOpen = false">« 메뉴 접기</XButton>
    </aside>

    <main class="min-w-0 flex-1 x-page-pc py-6">
      <div class="flex gap-4">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-3">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">만들기 / 이미지 생성</p>
            <XButton as="a" href="#screen-24" variant="outline" class="h-8 w-[130px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
          </div>
          <div class="mt-0 flex items-center gap-3">
            <h1 class="x-h1">이미지 생성</h1>
            <span class="text-(length:--x-text-xs) text-(--x-text-3)">생성 기록 · 7개</span>
          </div>
          <div class="mt-0 space-y-3 pt-4 pb-4" @click="onPromptListClick">
        <XCard class="gap-0 p-0">
          <div class="flex gap-4 p-5">
            <img src="~/assets/img/1208/dc2a47acb66531c78e3400c39895132d33ea5a39.webp" alt="카드와 폰 1인칭" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 x-aux"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">카드와 폰 1인칭</p><span><Pencil :size="15" /></span><span><Plus :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 x-aux">Seedream 5.5 · 37자 · 오늘 09:52 시작 · 14초</p>
              <div class="mt-1 flex items-center gap-1 x-aux"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">축제 잔디밭, 한 손에 초록 카드, 다른 손에 폰을 든 1인칭 사진</p>
              <p class="mt-1 x-aux">▼ 전체 프롬프트 보기</p>
              <p class="mt-0.5 x-aux">참조 없이 글만으로 만들었어요</p>
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">9:16</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-35" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트 다시 쓰기</XButton>
                <XButton as="a" href="#screen-18" variant="ghost" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-copy-index="0">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-38" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-0 p-0">
          <div class="flex gap-4 p-5">
            <img src="~/assets/img/1208/06ff73056ba8fc50521c60223ba914608b0dacf9.webp" alt="회색 카드와 폰" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 x-aux"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">회색 카드와 폰</p><span><Pencil :size="15" /></span><span><Plus :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 x-aux">Seedream 5.5 · 31자 · 오늘 10:05 시작 · 12초</p>
              <div class="mt-1 flex items-center gap-1 x-aux"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진</p>
              <p class="mt-1 x-aux">▼ 전체 프롬프트 보기</p>
              <p class="mt-0.5 x-aux">참조 없이 글만으로 만들었어요</p>
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">9:16</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-35" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트 다시 쓰기</XButton>
                <XButton as="a" href="#screen-18" variant="ghost" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-copy-index="1">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-38" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-0 p-0">
          <div class="flex gap-4 p-5">
            <img src="~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp" alt="집 앞 정면 2K" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 x-aux"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">집 앞 정면 2K</p><span><Pencil :size="15" /></span><span><Check :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 x-aux">GPT Image 2.5 Flare · 397자 · 11월 11일 10:41 시작 · 10초</p>
              <div class="mt-1 flex items-center gap-1 x-aux"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">Photorealistic exterior photograph, 16:9, eye leve</p>
              <p class="mt-1 x-aux">▼ 전체 프롬프트 보기</p>
              <p class="mt-0.5 x-aux">참조 없이 글만으로 만들었어요</p>
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">16:9</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-35" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트 다시 쓰기</XButton>
                <XButton as="a" href="#screen-18" variant="ghost" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-copy-index="2">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-38" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-0 p-0">
          <div class="flex gap-4 p-5">
            <img src="~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp" alt="차 실내 전체" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 x-aux"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">차 실내 전체</p><span><Pencil :size="15" /></span><span><Check :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 x-aux">Nano Banana Pro · 445자 · 11월 11일 10:42 시작 · 11초</p>
              <div class="mt-1 flex items-center gap-1 x-aux"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">Photorealistic car interior, 16:9, 24 mm lens, see<span>@Image1</span>. Beige leather seats, black dashboard, steering w<span>@Image1</span>, in the same morning light. No people, no text.</p>
              <p class="mt-1 x-aux">▼ 전체 프롬프트 보기</p>
              
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">16:9</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-35" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
                <XButton as="a" href="#screen-18" variant="ghost" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-copy-index="3">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-38" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-0 p-0">
          <div class="flex gap-4 p-5">
            <img src="~/assets/img/1208/fc44887f3f7f72a7e5000ec52a9d48ee639ef132.webp" alt="아기 카시트·쪽쪽이" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 x-aux"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">아기 카시트·쪽쪽이</p><span><Pencil :size="15" /></span><span><Check :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 x-aux">Seedream 5.5 · 331자 · 11월 10일 10:43 시작 · 12초</p>
              <div class="mt-1 flex items-center gap-1 x-aux"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">Photorealistic close-up, 4:3, 50 mm lens. The grey<span>@Image1</span>, shot from the open rear door. A light-blue pacif</p>
              <p class="mt-1 x-aux">▼ 전체 프롬프트 보기</p>
              
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">4:3</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-35" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
                <XButton as="a" href="#screen-18" variant="ghost" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-copy-index="4">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-38" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-0 p-0">
          <div class="flex gap-4 p-5">
            <img src="~/assets/img/1208/f060d766a83cfa2d69749870a50667608bb4fdb3.webp" alt="배너 배경(가로)" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 x-aux"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 2장</span><a href="#screen-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">배너 배경(가로)</p><span><Pencil :size="15" /></span><span><Plus :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 x-aux">Seedream 5.5 · 695자 · 11월 11일 10:41 시작 · 8초</p>
              <div class="mt-1 flex items-center gap-1 x-aux"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p>
              <p class="mt-1 x-aux">▼ 전체 프롬프트 보기</p>
              <p class="mt-0.5 x-aux">참조 없이 글만으로 만들었어요</p>
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">16:9</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2장</span>
                <XButton as="a" href="#screen-35" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트 다시 쓰기</XButton>
                <XButton as="a" href="#screen-18" variant="ghost" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-copy-index="5">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-38" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-0 p-0">
          <div class="flex gap-4 p-5">
            <img src="~/assets/img/1208/eee1cab2182107935c4b3071fdbb618aa7a7c7f1.webp" alt="배너 배경(세로)" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 x-aux"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">배너 배경(세로)</p><span><Pencil :size="15" /></span><span><Plus :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 x-aux">Seedream 5.5 · 363자 · 11월 11일 10:42 시작 · 9초</p>
              <div class="mt-1 flex items-center gap-1 x-aux"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">Same scene as<span>@Image1</span>, recomposed as a vertical 9:16 mobile banner. Kee<span>@Image1</span>. The model is centred and fills the lower half; t</p>
              <p class="mt-1 x-aux">▼ 전체 프롬프트 보기</p>
              
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">9:16</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-35" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
                <XButton as="a" href="#screen-18" variant="ghost" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-copy-index="6">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-38" variant="outline" class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard>
          </div>
        </div>
        <XCard class="gap-0 py-0 h-fit w-[520px] shrink-0">
          <CardContent class="space-y-4 p-5">
            <XImageSheetTabs />
            <div>
              <p class="text-(length:--x-text-xs) font-medium">모델</p>
              <SelectMenu v-model="imageModel" searchable aria-label="모델" :options="imageModels"><template #default="{ selected }"><XButton variant="outline" class="mt-1 h-9 w-full justify-start whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text) min-w-0 max-w-full truncate"><span>{{ selected.label }}</span><span class="shrink-0"> · </span><span class="min-w-0 truncate">{{ spec.desc }}</span></XButton></template></SelectMenu>
            </div>
            <div>
              <p v-if="spec.refImage" class="text-(length:--x-text-xs) font-medium">{{ spec.refNote }}</p>
              <p class="mt-1 leading-relaxed x-aux">{{ spec.guide }}</p>
            </div>
            <div v-if="spec.refImage">
              <div class="flex items-center justify-between"><p class="text-(length:--x-text-xs) font-medium">참조 이미지</p><span class="x-aux">{{ spec.refImage ? '0 / ' + spec.refImage + '장' : '참조 없음' }}</span></div>
              <LibraryReferencePanel target="image" compact :accept="['image','character','background']" :limit="spec.refImage || 0" class="mt-2" />
              <div class="mt-2 grid grid-cols-2 gap-2">
                <div v-for="(slot, i) in refSlots" :key="slot.id" v-bind="refReorder.bind(slot, i)" tabindex="0" :aria-label="`@Image${i + 1} 슬롯, 전체 ${refSlots.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="relative flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><XReferenceSlot :label="`@Image${i + 1}`" hint="이미지 넣기" /><button type="button" data-ref-nodrag class="absolute right-1 top-1 flex size-6 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card)/80 text-(--x-text)" :aria-label="`@Image${i + 1} 크게 보기`" @click="lightboxIndex = i"><Maximize2 :size="12" /></button></div>
                <span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span>
              </div>
              <p class="mt-2 leading-relaxed x-aux">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. 정적 PNG·JPEG·WebP, 장당 20MB 이하. <span>슬롯을 끌어서 순서를 바꿀 수 있어요.</span></p>
            </div>
            <div v-if="spec.refImage" class="flex items-center justify-between">
              <span class="text-(length:--x-text-xs)">→</span>
              <XButton as="a" href="#screen-19" variant="ghost" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
            </div>
            <div v-if="spec.refImage">
              <p class="text-(length:--x-text-xs)">컴퓨터에서 올린 그림은</p>
              <div class="mt-2 flex gap-2">
                <XButton as="a" href="#screen-10" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이번만 쓰기</XButton>
                <XButton as="a" href="#screen-10" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트에도 저장</XButton>
              </div>
            </div>
            <div>
              <div class="x-prompt-head"><p class="flex items-baseline gap-2 text-(length:--x-text-xs) font-medium">프롬프트<span class="font-normal x-aux">@를 치면 내 에셋을 불러와요</span></p><div class="flex shrink-0 items-center gap-2 x-aux"><span>A−</span><span>13px</span><span>A+</span></div></div>
              <div class="x-prompt-box"><textarea v-model="prompt" :placeholder="spec.placeholder" aria-label="프롬프트" class="h-[96px] w-full resize-none rounded-lg border border-(--x-border) bg-[rgba(255,255,255,0.03)] p-3 pb-12 text-(length:--x-text-sm) leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3)" /><div class="absolute bottom-2 right-2"><MicButton @transcript="(t) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div></div>
              <div class="x-prompt-meta"><p class="min-w-0 flex-1 leading-relaxed x-aux">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p><span class="shrink-0 pt-0.5 tabular-nums x-aux" :class="{ 'text-red-400': promptOver }">{{ counterText }}</span></div>
            </div>
            <div class="flex flex-wrap gap-2">
              <SelectMenu v-model="ratio" aria-label="비율" :options="ratios"><template #default="{ selected }"><XButton variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-model="resolution" aria-label="화질" :options="resolutions"><template #default="{ selected }"><XButton variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-if="qualityOptions.length" v-model="quality" aria-label="품질" :options="qualityOptions"><template #default="{ selected }"><XButton variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">품질: {{ selected.label }} ▾</XButton></template></SelectMenu>
<SelectMenu v-if="backgrounds.length" v-model="background" aria-label="배경" :options="backgrounds"><template #default="{ selected }"><XButton variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">배경: {{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-model="count" aria-label="장수" :options="counts"><template #default="{ selected }"><XButton variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
            </div>
            <div class="x-storage-row"><p class="text-(length:--x-text-xs) text-(--x-text-3)">저장 위치</p></div>
            <div>
              <XButton as="a" href="#screen-11" class="h-11 w-full justify-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold">{{ ctaText }}<span class="text-(length:--x-text-xs) font-normal text-black/70">{{ priceText }}</span></XButton>
            </div>
            <div class="flex items-center justify-between text-(length:--x-text-xs)"><span><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></span><span class="text-(--x-text-3)">개인 지갑 잔액 <XCreditBadge variant="amount" /></span></div>
            <!-- 레이어 분해·분리는 Seedream 5.5 전용 — 다른 모델에서는 노출하지 않는다 (Cha 지시) -->
            <div v-if="layerEnabled" class="border-t border-(--x-border) pt-4">
              <p class="text-(length:--x-text-sm) font-semibold">레이어 분해</p>
              <p class="mt-1 leading-relaxed x-aux">모델 · Seedream 5.5 · [이미지 생성] · [레이어 분해 NEW] 한 장의 이미지를 배경, 오브젝트, 텍스트 레이어로 분리하세요.</p>
              <p class="mt-2 leading-relaxed x-aux">분해할 이미지 1장 · 정적 PNG/JPEG · 최대 20MiB thank-you-poster.png · 1776×998 · [이미지 교체]</p>
              <p class="mt-2 leading-relaxed x-aux">프롬프트 (선택 사항) · 최대 2000자 분리할 대상을 설명하세요. 비워두면 이미지의 요소를 자동으로 분해합니다.</p>
              <XButton as="a" href="#screen-11" variant="outline" class="mt-3 h-10 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">레이어 분해</XButton>
              <p class="mt-2 leading-relaxed x-aux">선택한 이미지 1장을 분해합니다. 실제 결과는 최대 출력 수보다 적을 수 있습니다. 실측 설정 불러오기 · 1K / 최대 15장 / OCR 켜기</p>
              <p class="mt-2 leading-relaxed x-aux">Options · 레이어 모드 Resolution · 1K / 1.5K / 2K · 기본값 1K 최대 출력 수 · 30 · 2–100 · 베이스 포함 텍스트 인식 · 꺼짐 · 텍스트와 글꼴·색상 정보를 함께 받기 파일 형식 · PNG · 레이어 투명 배경</p>
              <div class="mt-4 border-t border-(--x-border) pt-4">
                <div class="flex items-center gap-2">
                  <p class="text-(length:--x-text-sm) font-bold">레이어 분리</p>
                  <XChip v-if="layerEnabled" class="border-(--x-brand)/50 bg-(--x-brand)/10 px-2 py-0.5 text-(length:--x-text-xs) font-semibold text-(--x-brand)">Seedream 5.5</XChip>
                  <span class="flex-1" />
                  <button type="button" class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-elevated)" @click="resetLayers">위치 초기화</button>
                </div>
                <p v-if="layerEnabled" class="mt-1.5 leading-5 x-aux">생성 결과를 레이어로 나눠 보여줘요. 미리보기에서 레이어를 끌어 옮길 수 있어요.</p>
                <div>
                  <div ref="layerCanvas" role="group" aria-label="레이어 미리보기" class="relative mt-3 aspect-[16/10] w-full select-none overflow-hidden rounded-xl border border-(--x-border) " style="background-image:repeating-conic-gradient(var(--x-border) 0% 25%,var(--x-elevated) 0% 50%);background-size:18px 18px">
                    <div v-for="(layer, index) in layers" v-show="layer.visible" :key="layer.id" tabindex="0" role="button"
                      :aria-label="`${layer.name} 레이어, 끌어 옮기기`"
                      class="absolute flex touch-none items-center justify-center overflow-hidden text-center font-bold outline-none"
                      :class="[layerEnabled ? 'cursor-grab active:cursor-grabbing' : '', selectedLayerId === layer.id ? 'ring-2 ring-inset ring-(--x-brand)' : '']"
                      :style="layerStyle(layer, index)"
                      @pointerdown="onLayerPointerDown($event, layer)" @pointermove="onLayerPointerMove" @pointerup="onLayerPointerUp" @pointercancel="onLayerPointerUp" @keydown="onLayerKeydown($event, layer)">
                      <span class="pointer-events-none px-1 text-(length:--x-text-sm) leading-tight drop-shadow">{{ layer.caption }}</span>
                    </div>
                  </div>
                  <ul class="mt-2.5 space-y-1.5" @click="onLayerListClick">
                    <li v-for="(layer, index) in layers" :key="layer.id" class="flex items-center gap-2 rounded-xl border px-2 py-1.5" :class="selectedLayerId === layer.id ? 'border-(--x-brand)/60 bg-(--x-elevated)' : 'border-(--x-border) bg-(--x-card-muted)'">
                      <button type="button" :aria-label="`${layer.name} 레이어 고르기`" class="flex min-w-0 flex-1 items-center gap-2.5 text-left" :data-layer-action="'select'" :data-layer-index="index">
                        <span aria-hidden="true" class="h-8 w-11 shrink-0 rounded-md border border-(--x-border)" :style="{ background: layer.bg }"></span>
                        <span class="min-w-0 flex-1 truncate text-(length:--x-text-sm) font-semibold" :class="layer.visible ? 'text-(--x-text)' : 'text-(--x-text-3) line-through'">{{ layer.name }}</span>
                      </button>
                      <button type="button" :aria-pressed="layer.visible" :aria-label="layer.visible ? `${layer.name} 레이어 숨기기` : `${layer.name} 레이어 보이기`" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" :data-layer-action="'toggle'" :data-layer-index="index"><Eye v-if="layer.visible" :size="18" :stroke-width="2" class="text-(--x-brand)" /><EyeOff v-else :size="18" :stroke-width="2" class="text-(--x-text-dim)" /></button>
                      <button type="button" :disabled="index === 0" :title="index === 0 ? '이미 맨 앞 레이어예요' : undefined" :aria-label="`${layer.name} 레이어 앞으로`" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" :data-layer-action="'up'" :data-layer-index="index"><ChevronUp :size="16" /></button>
                      <button type="button" :disabled="index === layers.length - 1" :title="index === layers.length - 1 ? '이미 맨 뒤 레이어예요' : undefined" :aria-label="`${layer.name} 레이어 뒤로`" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" :data-layer-action="'down'" :data-layer-index="index"><ChevronDown :size="16" /></button>
                      <button type="button" :aria-label="`${layer.name} 레이어 다운로드`" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" :data-layer-action="'download'" :data-layer-index="index"><Download :size="16" /></button>
                    </li>
                  </ul>
                  <p v-if="layerStatus" role="status" class="mt-2 x-aux">{{ layerStatus }}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </XCard>
      </div>
    </main>
  </div>
  <ReferenceLightbox v-model="lightboxIndex" :items="refItems" />
  </template>
  <template v-else-if="device === 'ta'">
  <XHeader device="ta" variant="plain" class="flex h-[56px] items-center gap-2 border-b border-(--x-border) px-8">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <details class="relative shrink-0"><summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) text-(length:--x-text-sm) text-(--x-text)"><Menu :size="14" /></summary><div class="absolute right-0 top-[40px] z-20 w-[280px] rounded-lg border border-(--x-border) bg-(--x-card) p-2 shadow-xl"><XButton as="a" href="#screen-ta-06" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton><XButton as="a" href="#screen-ta-10" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton><XButton as="a" href="#screen-ta-13" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton><XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton><XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton><XButton as="a" href="#screen-ta-45" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton><XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</XButton><XButton as="a" href="#screen-ta-20" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">요금</XButton><XButton as="a" href="#screen-ta-43" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-ta-46" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton><XButton as="a" href="#screen-ta-04" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Compass :size="18" :stroke-width="2" class="size-[18px] shrink-0" />페이지 네비게이션</XButton><XButton as="a" href="#screen-ta-10" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="18" :stroke-width="2" class="size-[18px] shrink-0" />KO</XButton><div class="flex items-center justify-between px-2 py-1.5"><span class="text-(length:--x-text-sm)">프로젝트</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">29</span></div><XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton></div></details>
    <div class="flex-1" />
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm)"><XCreditBadge /></span></a>
    <a href="#screen-ta-05" class="contents"><span class="flex h-9 w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
  </XHeader>

  <nav v-show="showNav" class="flex h-[48px] shrink-0 items-center gap-2 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</p>
    <a href="#screen-ta-03" class="contents"><div class="flex items-center rounded-lg border border-(--x-border) bg-(--x-card) px-2 py-1.5">
      <span class="px-2 text-(length:--x-text-sm)">홈</span>
    </div></a>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-between whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
    <XButton as="a" href="#screen-ta-07" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">캐릭터 시트</XButton>
    <XButton as="a" href="#screen-ta-08" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 시트</XButton>
    <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
    <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">옷 바꾸기</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">립싱크</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기</XButton>
    <XButton @click="showNav = !showNav" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-3)">« 메뉴 접기</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>

  <div class="flex min-h-0 flex-1 flex-col overflow-y-auto px-8 py-4">

    <main class="min-w-0 flex-1">
      <div class="flex flex-col gap-4">
        <div class="min-w-0 flex-1">
          <p class="text-(length:--x-text-xs) text-(--x-text-3)">만들기 / 이미지 생성</p>
          <div class="mt-2 flex items-center gap-3">
            <h1 class="text-(length:--x-text-xl) font-semibold">이미지 생성</h1>
            <XButton as="a" href="#screen-ta-24" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
            <span class="text-(length:--x-text-xs) text-(--x-text-3)">생성 기록 · 7개</span>
          </div>
          <div class="mt-2 space-y-3 pb-4" @click="onPromptListClick">
        <XCard class="gap-2 py-0">
          <div class="flex gap-3 p-4">
            <img src="~/assets/img/1208/dc2a47acb66531c78e3400c39895132d33ea5a39.webp" alt="카드와 폰 1인칭" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-ta-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-ta-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">카드와 폰 1인칭</p><span><Pencil :size="15" /></span><span><Plus :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 5.5 · 37자 · 오늘 09:52 시작 · 14초</p>
              <div class="mt-1 flex items-center gap-1 text-(length:--x-text-xs) text-(--x-text-3)"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">축제 잔디밭, 한 손에 초록 카드, 다른 손에 폰을 든 1인칭 사진</p>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">▼ 전체 프롬프트 보기</p>
              <p class="mt-0.5 text-(length:--x-text-xs) text-(--x-text-3)">참조 없이 글만으로 만들었어요</p>
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">9:16</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트 다시 쓰기</XButton>
                <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton data-copy-index="0" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-2 py-0">
          <div class="flex gap-3 p-4">
            <img src="~/assets/img/1208/06ff73056ba8fc50521c60223ba914608b0dacf9.webp" alt="회색 카드와 폰" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-ta-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-ta-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">회색 카드와 폰</p><span><Pencil :size="15" /></span><span><Plus :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 5.5 · 31자 · 오늘 10:05 시작 · 12초</p>
              <div class="mt-1 flex items-center gap-1 text-(length:--x-text-xs) text-(--x-text-3)"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진</p>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">▼ 전체 프롬프트 보기</p>
              <p class="mt-0.5 text-(length:--x-text-xs) text-(--x-text-3)">참조 없이 글만으로 만들었어요</p>
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">9:16</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트 다시 쓰기</XButton>
                <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton data-copy-index="1" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-2 py-0">
          <div class="flex gap-3 p-4">
            <img src="~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp" alt="집 앞 정면 2K" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-ta-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-ta-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">집 앞 정면 2K</p><span><Pencil :size="15" /></span><span><Check :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">GPT Image 2.5 Flare · 397자 · 11월 11일 10:41 시작 · 10초</p>
              <div class="mt-1 flex items-center gap-1 text-(length:--x-text-xs) text-(--x-text-3)"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">Photorealistic exterior photograph, 16:9, eye leve</p>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">▼ 전체 프롬프트 보기</p>
              <p class="mt-0.5 text-(length:--x-text-xs) text-(--x-text-3)">참조 없이 글만으로 만들었어요</p>
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">16:9</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트 다시 쓰기</XButton>
                <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton data-copy-index="2" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-2 py-0">
          <div class="flex gap-3 p-4">
            <img src="~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp" alt="차 실내 전체" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-ta-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-ta-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">차 실내 전체</p><span><Pencil :size="15" /></span><span><Check :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Nano Banana Pro · 445자 · 11월 11일 10:42 시작 · 11초</p>
              <div class="mt-1 flex items-center gap-1 text-(length:--x-text-xs) text-(--x-text-3)"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">Photorealistic car interior, 16:9, 24 mm lens, see<span>@Image1</span>. Beige leather seats, black dashboard, steering w<span>@Image1</span>, in the same morning light. No people, no text.</p>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">▼ 전체 프롬프트 보기</p>
              
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">16:9</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
                <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton data-copy-index="3" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-2 py-0">
          <div class="flex gap-3 p-4">
            <img src="~/assets/img/1208/fc44887f3f7f72a7e5000ec52a9d48ee639ef132.webp" alt="아기 카시트·쪽쪽이" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-ta-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-ta-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">아기 카시트·쪽쪽이</p><span><Pencil :size="15" /></span><span><Check :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 5.5 · 331자 · 11월 10일 10:43 시작 · 12초</p>
              <div class="mt-1 flex items-center gap-1 text-(length:--x-text-xs) text-(--x-text-3)"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">Photorealistic close-up, 4:3, 50 mm lens. The grey<span>@Image1</span>, shot from the open rear door. A light-blue pacif</p>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">▼ 전체 프롬프트 보기</p>
              
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">4:3</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
                <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton data-copy-index="4" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-2 py-0">
          <div class="flex gap-3 p-4">
            <img src="~/assets/img/1208/f060d766a83cfa2d69749870a50667608bb4fdb3.webp" alt="배너 배경(가로)" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 2장</span><a href="#screen-ta-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-ta-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">배너 배경(가로)</p><span><Pencil :size="15" /></span><span><Plus :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 5.5 · 695자 · 11월 11일 10:41 시작 · 8초</p>
              <div class="mt-1 flex items-center gap-1 text-(length:--x-text-xs) text-(--x-text-3)"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">▼ 전체 프롬프트 보기</p>
              <p class="mt-0.5 text-(length:--x-text-xs) text-(--x-text-3)">참조 없이 글만으로 만들었어요</p>
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">16:9</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2장</span>
                <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트 다시 쓰기</XButton>
                <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton data-copy-index="5" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard><XCard class="gap-2 py-0">
          <div class="flex gap-3 p-4">
            <img src="~/assets/img/1208/eee1cab2182107935c4b3071fdbb618aa7a7c7f1.webp" alt="배너 배경(세로)" class="h-[150px] w-[120px] shrink-0 rounded-md object-cover" loading="lazy" decoding="async">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><span>레퍼런스 크기</span><span class="text-(--x-text)">2K · 1장</span><a href="#screen-ta-10" class="contents"><span class="ml-2 rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">정보</span></a><a href="#screen-ta-11" class="contents"><span class="rounded-sm border border-(--x-border) px-1.5 py-0.5 text-(length:--x-text-xs)">편집</span></a></div>
              <div class="mt-2 flex items-center gap-2"><p class="text-(length:--x-text-sm) font-medium">배너 배경(세로)</p><span><Pencil :size="15" /></span><span><Plus :size="15" /></span><span class="text-(--x-brand)"><Star :size="15" fill="currentColor" /></span></div>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 5.5 · 363자 · 11월 11일 10:42 시작 · 9초</p>
              <div class="mt-1 flex items-center gap-1 text-(length:--x-text-xs) text-(--x-text-3)"><span>A−</span><span>12.5px</span><span>A+</span></div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">Same scene as<span>@Image1</span>, recomposed as a vertical 9:16 mobile banner. Kee<span>@Image1</span>. The model is centred and fills the lower half; t</p>
              <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">▼ 전체 프롬프트 보기</p>
              
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">9:16</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">2K</span>
                <span class="rounded-sm border border-(--x-border) px-2 py-0.5 text-(length:--x-text-xs)">1장</span>
                <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
                <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
                <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
                <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
                <XButton data-copy-index="6" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
                <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
              </div>
            </div>
          </div>
        </XCard>
          </div>
        </div>
        <XCard class="gap-2 h-fit w-full shrink-0 py-0">
          <CardContent class="space-y-4 p-5">
            <XImageSheetTabs />
            <div>
              <p class="text-(length:--x-text-xs) font-medium">모델</p>
              <SelectMenu v-model="imageModel" searchable aria-label="모델" :options="imageModels"><template #default="{ selected }"><XButton variant="outline" class="mt-1 h-9 w-full justify-start whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text) min-w-0 max-w-full truncate"><span>{{ selected.label }}</span><span class="shrink-0"> · </span><span class="min-w-0 truncate">{{ spec.desc }}</span></XButton></template></SelectMenu>
            </div>
            <div>
              <p v-if="spec.refImage" class="text-(length:--x-text-xs) font-medium">{{ spec.refNote }}</p>
              <p class="mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ spec.guide }}</p>
            </div>
            <div v-if="spec.refImage">
              <div class="flex items-center justify-between"><p class="text-(length:--x-text-xs) font-medium">참조 이미지</p><span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ spec.refImage ? '0 / ' + spec.refImage + '장' : '참조 없음' }}</span></div>
              <LibraryReferencePanel target="image" compact :accept="['image','character','background']" :limit="spec.refImage || 0" class="mt-2" />
              <div class="mt-2 grid grid-cols-2 gap-2">
                <div v-for="(slot, i) in refSlots" :key="slot.id" v-bind="refReorder.bind(slot, i)" tabindex="0" :aria-label="`@Image${i + 1} 슬롯, 전체 ${refSlots.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="relative flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><XReferenceSlot :label="`@Image${i + 1}`" hint="이미지 넣기" /><button type="button" data-ref-nodrag class="absolute right-1 top-1 flex size-6 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card)/80 text-(--x-text)" :aria-label="`@Image${i + 1} 크게 보기`" @click="lightboxIndex = i"><Maximize2 :size="12" /></button></div>
                <span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span>
              </div>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. 정적 PNG·JPE <span>슬롯을 끌어서 순서를 바꿀 수 있어요.</span></p>
            </div>
            <div v-if="spec.refImage" class="flex items-center justify-between">
              <span class="text-(length:--x-text-xs)">→</span>
              <XButton as="a" href="#screen-ta-19" variant="ghost" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
            </div>
            <div v-if="spec.refImage">
              <p class="text-(length:--x-text-xs)">컴퓨터에서 올린 그림은</p>
              <div class="mt-2 flex gap-2">
                <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이번만 쓰기</XButton>
                <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트에도 저장</XButton>
              </div>
            </div>
            <div>
              <div class="x-prompt-head"><p class="flex items-baseline gap-2 text-(length:--x-text-xs) font-medium">프롬프트<span class="font-normal x-aux">@를 치면 내 에셋을 불러와요</span></p><div class="flex shrink-0 items-center gap-2 x-aux"><span>A−</span><span>13px</span><span>A+</span></div></div>
              <div class="x-prompt-box"><textarea v-model="prompt" :placeholder="spec.placeholder" aria-label="프롬프트" class="h-[96px] w-full resize-none rounded-lg border border-(--x-border) bg-[rgba(255,255,255,0.03)] p-3 pb-12 text-(length:--x-text-sm) leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3)" /><div class="absolute bottom-2 right-2"><MicButton @transcript="(t) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div></div>
              <div class="x-prompt-meta"><p class="min-w-0 flex-1 leading-relaxed x-aux">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p><span class="shrink-0 pt-0.5 tabular-nums x-aux" :class="{ 'text-red-400': promptOver }">{{ counterText }}</span></div>
            </div>
            <div class="flex flex-wrap gap-2">
              <SelectMenu v-model="ratio" aria-label="비율" :options="ratios"><template #default="{ selected }"><XButton variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-model="resolution" aria-label="화질" :options="resolutions"><template #default="{ selected }"><XButton variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-if="qualityOptions.length" v-model="quality" aria-label="품질" :options="qualityOptions"><template #default="{ selected }"><XButton variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">품질: {{ selected.label }} ▾</XButton></template></SelectMenu>
<SelectMenu v-if="backgrounds.length" v-model="background" aria-label="배경" :options="backgrounds"><template #default="{ selected }"><XButton variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경: {{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-model="count" aria-label="장수" :options="counts"><template #default="{ selected }"><XButton variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
            </div>
            <div class="x-storage-row"><p class="text-(length:--x-text-xs) text-(--x-text-3)">저장 위치</p></div>
            <div class="flex items-center gap-3">
              <XButton as="a" href="#screen-ta-11" class="h-9 whitespace-nowrap text-(length:--x-text-sm) font-bold">{{ ctaText }}</XButton>
              <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ priceText }}</span>
            </div>
            <div class="flex items-center justify-between text-(length:--x-text-xs)"><span><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></span><span class="text-(--x-text-3)">개인 지갑 잔액 <XCreditBadge variant="amount" /></span></div>
            <!-- 레이어 분해·분리는 Seedream 5.5 전용 — 다른 모델에서는 노출하지 않는다 (Cha 지시) -->
            <div v-if="layerEnabled" class="border-t border-(--x-border) pt-4">
              <p class="text-(length:--x-text-sm) font-semibold">레이어 분해</p>
              <p class="mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">모델 · Seedream 5.5 · [이미지 생성] · [레이어 분해 NEW] 한 장의 이미지를 배경, 오브젝트, 텍스트 레이어로 분리하세요.</p>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">분해할 이미지 1장 · 정적 PNG/JPEG · 최대 20MiB thank-you-poster.png · 1776×998 · [이미지 교체]</p>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">프롬프트 (선택 사항) · 최대 2000자 분리할 대상을 설명하세요. 비워두면 이미지의 요소를 자동으로 분해합니다.</p>
              <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 mt-3 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">레이어 분해</XButton>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">선택한 이미지 1장을 분해합니다. 실제 결과는 최대 출력 수보다 적을 수 있습니다. 실측 설정 불러오기 · 1K / 최대 15장 / OCR 켜기</p>
              <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Options · 레이어 모드 Resolution · 1K / 1.5K / 2K · 기본값 1K 최대 출력 수 · 30 · 2–100 · 베이스 포함 텍스트 인식 · 꺼짐 · 텍스트와 글꼴·색상 정보를 함께 받기 파일 형식 · PNG · 레이어 투명 배경</p>
              <div class="mt-4 border-t border-(--x-border) pt-4">
                <div class="flex items-center gap-2">
                  <p class="text-(length:--x-text-sm) font-bold">레이어 분리</p>
                  <XChip v-if="layerEnabled" class="border-(--x-brand)/50 bg-(--x-brand)/10 px-2 py-0.5 text-(length:--x-text-xs) font-semibold text-(--x-brand)">Seedream 5.5</XChip>
                  <span class="flex-1" />
                  <button type="button" class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-elevated)" @click="resetLayers">위치 초기화</button>
                </div>
                <p v-if="layerEnabled" class="mt-1.5 text-(length:--x-text-xs) leading-5 text-(--x-text-3)">생성 결과를 레이어로 나눠 보여줘요. 미리보기에서 레이어를 끌어 옮길 수 있어요.</p>
                <div>
                  <div ref="layerCanvas" role="group" aria-label="레이어 미리보기" class="relative mt-3 aspect-[16/10] w-full select-none overflow-hidden rounded-xl border border-(--x-border) max-w-[560px]" style="background-image:repeating-conic-gradient(var(--x-border) 0% 25%,var(--x-elevated) 0% 50%);background-size:18px 18px">
                    <div v-for="(layer, index) in layers" v-show="layer.visible" :key="layer.id" tabindex="0" role="button"
                      :aria-label="`${layer.name} 레이어, 끌어 옮기기`"
                      class="absolute flex touch-none items-center justify-center overflow-hidden text-center font-bold outline-none"
                      :class="[layerEnabled ? 'cursor-grab active:cursor-grabbing' : '', selectedLayerId === layer.id ? 'ring-2 ring-inset ring-(--x-brand)' : '']"
                      :style="layerStyle(layer, index)"
                      @pointerdown="onLayerPointerDown($event, layer)" @pointermove="onLayerPointerMove" @pointerup="onLayerPointerUp" @pointercancel="onLayerPointerUp" @keydown="onLayerKeydown($event, layer)">
                      <span class="pointer-events-none px-1 text-(length:--x-text-sm) leading-tight drop-shadow">{{ layer.caption }}</span>
                    </div>
                  </div>
                  <ul class="mt-2.5 space-y-1.5" @click="onLayerListClick">
                    <li v-for="(layer, index) in layers" :key="layer.id" class="flex items-center gap-2 rounded-xl border px-2 py-1.5" :class="selectedLayerId === layer.id ? 'border-(--x-brand)/60 bg-(--x-elevated)' : 'border-(--x-border) bg-(--x-card-muted)'">
                      <button type="button" :aria-label="`${layer.name} 레이어 고르기`" class="flex min-w-0 flex-1 items-center gap-2.5 text-left" :data-layer-action="'select'" :data-layer-index="index">
                        <span aria-hidden="true" class="h-8 w-11 shrink-0 rounded-md border border-(--x-border)" :style="{ background: layer.bg }"></span>
                        <span class="min-w-0 flex-1 truncate text-(length:--x-text-sm) font-semibold" :class="layer.visible ? 'text-(--x-text)' : 'text-(--x-text-3) line-through'">{{ layer.name }}</span>
                      </button>
                      <button type="button" :aria-pressed="layer.visible" :aria-label="layer.visible ? `${layer.name} 레이어 숨기기` : `${layer.name} 레이어 보이기`" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" :data-layer-action="'toggle'" :data-layer-index="index"><Eye v-if="layer.visible" :size="18" :stroke-width="2" class="text-(--x-brand)" /><EyeOff v-else :size="18" :stroke-width="2" class="text-(--x-text-dim)" /></button>
                      <button type="button" :disabled="index === 0" :title="index === 0 ? '이미 맨 앞 레이어예요' : undefined" :aria-label="`${layer.name} 레이어 앞으로`" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" :data-layer-action="'up'" :data-layer-index="index"><ChevronUp :size="16" /></button>
                      <button type="button" :disabled="index === layers.length - 1" :title="index === layers.length - 1 ? '이미 맨 뒤 레이어예요' : undefined" :aria-label="`${layer.name} 레이어 뒤로`" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" :data-layer-action="'down'" :data-layer-index="index"><ChevronDown :size="16" /></button>
                      <button type="button" :aria-label="`${layer.name} 레이어 다운로드`" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--x-border) text-(--x-text) hover:bg-(--x-chip) disabled:cursor-not-allowed disabled:text-(--x-disabled)" :data-layer-action="'download'" :data-layer-index="index"><Download :size="16" /></button>
                    </li>
                  </ul>
                  <p v-if="layerStatus" role="status" class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">{{ layerStatus }}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </XCard>
      </div>
    </main>
  </div>
  <ReferenceLightbox v-model="lightboxIndex" :items="refItems" />
  </template>
</template>
