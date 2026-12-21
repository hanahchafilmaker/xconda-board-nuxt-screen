<!-- 이미지 생성 — 10 (모든 기기 공통, 반응형)
     생성 도구 공통 틀(tools/ToolScreenShell.vue)이 device prop으로 이 본문을 고른다.
     레퍼런스 패널·프롬프트 입력·옵션·결과 영역 본문은 기기별 원문 그대로 보존했고,
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { IMAGE_MODELS, imageModelOptions, imagePrice } from '~/data/models'
import { ChevronDown, ChevronUp, Download, Eye, EyeOff, Bell } from '@lucide/vue'
import thumb1 from '~/assets/img/1208/dc2a47acb66531c78e3400c39895132d33ea5a39.webp'
import thumb2 from '~/assets/img/1208/06ff73056ba8fc50521c60223ba914608b0dacf9.webp'
import thumb3 from '~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp'
import thumb4 from '~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp'
import thumb5 from '~/assets/img/1208/fc44887f3f7f72a7e5000ec52a9d48ee639ef132.webp'
import thumb6 from '~/assets/img/1208/f060d766a83cfa2d69749870a50667608bb4fdb3.webp'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})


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
const refHint = computed(() => `${spec.value.refNote ? spec.value.refNote + ' · ' : ''}넣은 순서대로 @Image1, @Image2…로 프롬프트에서 불러요. 끌어서 순서를 바꿀 수 있어요. 정적 PNG·JPEG·WebP, 장당 20MB 이하.`)
const refItems = [1, 2, 3, 4].map((n) => ({ label: `@Image${n}`, kind: 'image', meta: '참조 이미지' }))
// 오른쪽 결과 열에 보이는 최근 결과 썸네일 (목업)
const RESULT_THUMBS = [thumb1, thumb2, thumb3, thumb4, thumb5, thumb6]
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
// 레이어 버튼은 컨테이너 위임 하나로 처리한다 (핸들러 밀도 축소).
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
  

  <div class="flex">

    <main class="min-w-0 flex-1 x-page-pc py-6">
      <!-- 3열 (Cha 확정 2026-12-19): 결과 / 레퍼런스 / 프롬프트·생성. 열 위치는 service-shell.css 그리드. -->
      <div class="flex gap-4 service-tool-layout">
        <div class="min-w-0 flex-1 service-tool-results"><ProjectResultArea :thumbs="RESULT_THUMBS" /></div>
        <div class="service-tool-refcol">
          <p class="service-tool-refcol-head">레퍼런스</p>
          <div v-if="spec.refImage">
            <div class="flex items-center justify-between"><p class="flex items-center gap-1 text-(length:--x-text-xs) font-medium">참조 이미지<XHint :text="refHint" /></p><span class="x-aux">{{ '0 / ' + spec.refImage + '장' }}</span></div>
            <LibraryReferencePanel target="image" compact :accept="['image','character','background']" :limit="spec.refImage || 0" class="mt-2" />
          </div>
          <p v-else class="x-aux">참조 없이 글만으로 만드는 모델이에요</p>
        </div>
        <XCard class="gap-0 py-0 h-fit w-[520px] shrink-0 service-tool-panel">
          <CardContent class="space-y-4 p-5">
            <XImageSheetTabs />
            <div>
              <p class="flex items-center gap-1 text-(length:--x-text-xs) font-medium">모델<XHint :text="spec.guide" side="bottom" /></p>
              <SelectMenu v-model="imageModel" searchable aria-label="모델" :options="imageModels"><template #default="{ selected }"><XButton variant="outline" class="service-model-btn mt-1 h-9 w-full justify-start whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text) min-w-0 max-w-full truncate"><span>{{ selected.label }}</span><span class="shrink-0"> · </span><span class="min-w-0 truncate">{{ spec.desc }}</span></XButton></template></SelectMenu>
            </div>
            <div v-if="spec.refImage" class="flex items-center gap-2">
              <XButton as="a" href="#screen-10" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" title="컴퓨터에서 올린 그림을 이번 생성에만 써요">이번만 쓰기</XButton>
              <XButton as="a" href="#screen-10" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" title="컴퓨터에서 올린 그림을 프로젝트 에셋에도 저장해요">프로젝트에도 저장</XButton>
              <span class="flex-1" />
              <XButton as="a" href="#screen-19" variant="ghost" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
            </div>
            <div>
              <div class="x-prompt-head"><p class="flex items-center gap-1 text-(length:--x-text-xs) font-medium">프롬프트<XHint text="@를 치면 내 에셋을 불러와요. 작성하는 동안 프롬프트·레퍼런스가 자동 저장돼요." /></p></div>
              <div class="x-prompt-box"><textarea v-model="prompt" :placeholder="spec.placeholder" aria-label="프롬프트" class="h-[96px] w-full resize-none rounded-lg border border-(--x-border) bg-[rgba(255,255,255,0.03)] p-3 pb-12 text-(length:--x-text-sm) leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3)" /><div class="absolute bottom-2 right-2"><MicButton @transcript="(t) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div></div>
              <div class="x-prompt-meta"><span class="flex-1" /><span class="shrink-0 pt-0.5 tabular-nums x-aux" :class="{ 'text-red-400': promptOver }">{{ counterText }}</span></div>
            </div>
            <div class="flex flex-wrap gap-2">
              <SelectMenu v-model="ratio" aria-label="비율" :options="ratios"><template #default="{ selected }"><XButton variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-model="resolution" aria-label="화질" :options="resolutions"><template #default="{ selected }"><XButton variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-if="qualityOptions.length" v-model="quality" aria-label="품질" :options="qualityOptions"><template #default="{ selected }"><XButton variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">품질: {{ selected.label }} ▾</XButton></template></SelectMenu>
<SelectMenu v-if="backgrounds.length" v-model="background" aria-label="배경" :options="backgrounds"><template #default="{ selected }"><XButton variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">배경: {{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-model="count" aria-label="장수" :options="counts"><template #default="{ selected }"><XButton variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
            </div>
            <div>
              <DeductionLine />
              <XButton as="a" href="#screen-11" class="h-11 w-full justify-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold">{{ ctaText }}<span class="text-(length:--x-text-xs) font-normal text-black/70">{{ priceText }}</span></XButton>
            </div>
            <div class="flex items-center justify-between text-(length:--x-text-xs)"><span><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></span><span class="text-(--x-text-3)">개인 지갑 잔액 <XCreditBadge variant="amount" /></span></div>
            <!-- 레이어 분해·분리는 Seedream 5.5 전용 — 다른 모델에서는 노출하지 않는다 (Cha 지시) -->
            <div v-if="layerEnabled" class="border-t border-(--x-border) pt-4">
              <div class="flex items-center gap-1">
                <p class="text-(length:--x-text-sm) font-semibold">레이어 분해</p>
                <XHint text="한 장의 이미지를 배경·오브젝트·텍스트 레이어로 나눠요. 정적 PNG/JPEG 1장, 최대 20MiB · 프롬프트는 선택(최대 2000자) · 기본 1K, 투명 배경 PNG로 받아요." />
                <span class="flex-1" />
                <XButton as="a" href="#screen-11" variant="outline" class="h-10 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">레이어 분해</XButton>
              </div>
              <div class="mt-4 border-t border-(--x-border) pt-4">
                <div class="flex items-center gap-2">
                  <p class="text-(length:--x-text-sm) font-bold">레이어 분리</p>
                  <XHint text="생성 결과를 레이어로 나눠 보여줘요. 미리보기에서 레이어를 끌어 옮길 수 있어요." />
                  <XChip v-if="layerEnabled" class="border-(--x-brand)/50 bg-(--x-brand)/10 px-2 py-0.5 text-(length:--x-text-xs) font-semibold text-(--x-brand)">Seedream 5.5</XChip>
                  <span class="flex-1" />
                  <button type="button" class="whitespace-nowrap rounded-lg border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-elevated)" @click="resetLayers">위치 초기화</button>
                </div>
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
