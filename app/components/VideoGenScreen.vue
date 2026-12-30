<!-- 영상 생성 공통 화면 — 13·14·15·34·35·36·38·39·40 (모바일 mo-06·07·08·28·35·36·37·39·40), 상태는 state prop, 기기는 device prop -->
<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { Bell, Copy, GripVertical, Import, Lock, Maximize2, Pencil, Plus, RotateCcw, Star, Trash2, TriangleAlert, Video, Volume2, VolumeX } from '@lucide/vue'
import { VIDEO_MODELS, videoModelOptions, videoPrice } from '~/data/models'
import { useReferenceReorder } from '~/composables/useReferenceReorder'
import { videoGenCfg } from '~/data/video-gen-status'
import resultPoster from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

// 영상 생성 공통 화면.
//  폼: 13 길이 선택 전(no-duration) · 14 5초 선택 후(ready) · 15 조직 결제 보류(org-hold)
//      모바일 대응 mo-06(no-duration) · mo-07(ready) · mo-28(org-hold)
//  상태: 34 대기(waiting) · 35 생성 중(generating) · 36 크레딧 부족(credit-short)
//        38 삭제 확인(delete-confirm) · 39 생성 완료(completed) · 40 삭제 완료(deleted)
//        모바일 대응 mo-35 · mo-36 · mo-37 · mo-39 · mo-08(결과 카드) · mo-40
// 기기별 레이아웃과 세대별 폼 본문은 device/state 분기로 보존하고,
// 상태 문구·CTA·크레딧 표시는 app/data/video-gen-status. 모든 기기가 이 PC 화면을 반응형으로 쓴다.
const props = defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
  state: { type: String, required: true },
})

const cfg = computed(() => videoGenCfg(props.device, props.state))
// 생성 실패 카드(REQ-V04) 행동 주소: 다시 시도 35 · 입력 수정 14 · 가이드 24 (기기별 접두어)
const pfx = computed(() => (props.device === 'mo' ? '#mo-' : props.device === 'ta' ? '#screen-ta-' : '#screen-'))
const failLinks = computed(() => ({ retryHref: `${pfx.value}35`, editHref: `${pfx.value}14`, guideHref: `${pfx.value}24` }))

// 상태 화면·조직 결제 보류·결과 카드의 작은 상태 (원본 초기값 그대로:
// 삭제 확인 화면(38)은 모든 기기에서 확인 창이 열린 채 시작한다 — PC만 닫혀 있어 창이 보이지 않던 것 수정)
const showDelete = ref(props.state === 'delete-confirm')
function onDeleteClick() {
  if (props.state === 'delete-confirm') showDelete.value = true
}
function onSidebarToggle(e) {
  if (e.target.closest('[data-sidebar-toggle]')) sidebarCollapsed.value = !sidebarCollapsed.value
}
function onModeClick(e) {
  const btn = e.target.closest('[data-mode]')
  if (btn) mode.value = btn.dataset.mode
}
// 원본 영상·프레임 슬롯 토글 위임 (폼 6곳 공통, @click 예산 절약)
function onVidSlotClick(e) {
  const btn = e.target.closest('[data-vid-slot]')
  if (!btn) return
  const k = btn.dataset.vidSlot
  if (k === 'source') sourceFilled.value = !sourceFilled.value
  else frameFilledPc.value[k] = !frameFilledPc.value[k]
}
const sidebarCollapsed = ref(false)
// 운영레포 기준 모드 (2026-12-17 Cha 지시): Ref-to-video / Video edit / Video extend / First/last frame.
// 텍스트/이미지(T2V·I2V)는 모드가 아니라 Ref-to-video 안에서 에셋 참조 유무로 자동 판정한다.
const mode = ref('reference')
const sourceFilled = ref(false) // Video edit·extend 원본 영상 슬롯 (필수)
const frameFilledPc = ref({ first: false, last: false }) // First/last frame 슬롯
// F2: 길이 기본값 5초 — 첫 화면에서 바로 견적·생성이 보이게 (길이는 바꿀 수만 있음)
const duration = ref('5초')

const videoModels = videoModelOptions()
const videoModel = ref('seedance-2.5')
const spec = computed(() => VIDEO_MODELS.find((m) => m.id === videoModel.value) ?? VIDEO_MODELS[0])
const prompt = ref('Family commercial, everyone in the right seat, 10 ')
const quality = ref(spec.value.resolutions[0])
const ratio = ref(spec.value.ratios.includes('16:9') ? '16:9' : spec.value.ratios[0])
duration.value = duration.value.replace('초', '')
const sound = ref('on')
const draftOn = ref(true)
const lightboxIndex = ref(null)
const refItems = [1, 2, 3, 4].map((n) => ({ label: `@Image${n}`, kind: 'image', meta: '레퍼런스' }))
// 슬롯 순서 = 프롬프트 참조 순서(@Image1…). 끌어서/방향키로 바꾼다.
const refSlots = ref([1, 2, 3, 4].map((n) => ({ id: n })))
const refReorder = useReferenceReorder({
  items: () => refSlots.value,
  setItems: (list) => { refSlots.value = list },
  label: (slot, i) => `@Image${i + 1} 슬롯`,
})
const savedSettings = {}
const soundOptions = [
  { value: 'on', label: '소리 켬', icon: Volume2 },
  { value: 'off', label: '소리 끔', icon: VolumeX },
]
const audioOn = computed(() => spec.value.audio === 'always' || (spec.value.audio === 'toggle' && sound.value === 'on'))
const priceOpts = computed(() => ({ audio: audioOn.value, refVideoSec: 0, refImages: 0, hasVideoRef: false }))
const qualities = computed(() => spec.value.resolutions.map((v) => {
  const p = videoPrice(spec.value, v, 1, priceOpts.value)
  return { value: v, label: v, desc: p == null ? '단가 확인 중' : `초당 ${p.toLocaleString()}크레딧` }
}))
const ratios = computed(() => spec.value.ratios.map((v) => ({ value: v, label: v })))
const durations = computed(() => spec.value.durationOptions.map((v) => ({ value: String(v), label: `${v}초` })))
const recommendedDuration = computed(() => spec.value.durationOptions.includes(5) ? 5 : spec.value.durationOptions[0])
const price = computed(() => duration.value ? videoPrice(spec.value, quality.value, Number(duration.value), priceOpts.value) : null)
const finalPrice = computed(() => spec.value.draft && duration.value ? videoPrice(spec.value, '1080p', Number(duration.value), priceOpts.value) : null)
const summaryText = computed(() => {
  const parts = []
  if (draftOn.value && spec.value.draft) parts.push('초안')
  parts.push(quality.value, ratio.value)
  if (duration.value) parts.push(`${duration.value}초`)
  parts.push(sound.value === 'on' ? '소리 켬' : '소리 끔')
  const tail = !duration.value
    ? '길이를 고르면 예상 차감이 보여요'
    : price.value == null ? '단가 확인 중' : `예상 차감 ${price.value.toLocaleString()} 크레딧`
  return [...parts, tail].join(' · ')
})
const draftFinalText = computed(() => {
  if (!spec.value.draft) return spec.value.priceNote ?? ''
  if (!duration.value) return '1080p 최종은 결과 카드에서 따로'
  const p = finalPrice.value
  return `1080p 최종은 결과 카드에서 따로 · ${p == null ? '단가 확인 중' : `${p.toLocaleString()} 크레딧`}`
})
const ctaText = computed(() => !prompt.value.trim() ? '프롬프트를 입력해 주세요' : (mode.value === 'edit' || mode.value === 'extend') && !sourceFilled.value ? '원본 영상을 넣어 주세요' : !duration.value
  ? '길이를 골라 주세요'
  : price.value == null ? '생성 · 단가 확인 중' : `생성 · ${price.value.toLocaleString()} 크레딧`)
const promptOver = computed(() => spec.value.promptMax != null && prompt.value.length > spec.value.promptMax)
const counterText = computed(() => spec.value.promptMax == null
  ? prompt.value.length.toLocaleString()
  : `${prompt.value.length.toLocaleString()} / ${spec.value.promptMax.toLocaleString()}`)
const refCountText = computed(() => !spec.value.ref ? '참조 없음' : spec.value.ref.image == null ? '한도 확인 중' : `0 / ${spec.value.ref.image}장`)
function modeEnabled(m) {
  return spec.value.modes.includes(m)
}
function toggleDraft() {
  draftOn.value = !draftOn.value
  if (draftOn.value) quality.value = spec.value.resolutions[0]
}

// 새로고침·화면 이동 후에도 마지막 모델·옵션 유지 (모바일과 같은 저장 키)
onMounted(() => {
  if (!(props.device === 'pc' || props.device === 'ta') || !(props.state === 'no-duration' || props.state === 'ready')) return
  if (props.state === 'no-duration') { try { const h = JSON.parse(sessionStorage.getItem('xconda-community-handoff') || 'null'); if (h?.prompt) { prompt.value = h.prompt; sessionStorage.removeItem('xconda-community-handoff') } } catch {} }
  try {
    const saved = JSON.parse(localStorage.getItem('xconda-settings-video') || 'null')
    if (saved?.model && VIDEO_MODELS.some((m) => m.id === saved.model)) {
      videoModel.value = saved.model
      nextTick(() => {
        if (spec.value.ratios.includes(saved.ratio)) ratio.value = saved.ratio
        if (spec.value.resolutions.includes(saved.quality)) quality.value = saved.quality
        if (saved.duration && spec.value.durationOptions.map(String).includes(String(saved.duration).replace('초', ''))) duration.value = saved.duration
        if (['on', 'off'].includes(saved.sound)) sound.value = saved.sound
        if (typeof saved.draftOn === 'boolean') draftOn.value = saved.draftOn
        const savedMode = ['text', 'image'].includes(saved.mode) ? 'reference' : saved.mode
        if (savedMode && modeEnabled(savedMode)) mode.value = savedMode
      })
    }
  } catch { /* 저장값이 깨졌으면 기본값 유지 */ }
})
watch([videoModel, mode, ratio, quality, duration, sound, draftOn], () => {
  if (!import.meta.client) return
  localStorage.setItem('xconda-model-video', videoModel.value)
  localStorage.setItem('xconda-settings-video', JSON.stringify({
    model: videoModel.value, mode: mode.value, ratio: ratio.value, quality: quality.value,
    duration: duration.value, sound: sound.value, draftOn: draftOn.value,
  }))
})

watch(quality, (q) => {
  if (draftOn.value && spec.value.draft && q !== spec.value.resolutions[0]) draftOn.value = false
})
// 모델별 마지막 설정 복원 (프롬프트 본문은 모델을 바꿔도 유지)
watch(videoModel, (id, prevId) => {
  savedSettings[prevId] = { mode: mode.value, quality: quality.value, ratio: ratio.value, duration: duration.value, sound: sound.value, draftOn: draftOn.value }
  const s = spec.value
  const saved = savedSettings[id]
  quality.value = saved && s.resolutions.includes(saved.quality) ? saved.quality : s.resolutions[0]
  ratio.value = saved && s.ratios.includes(saved.ratio) ? saved.ratio : (s.ratios.includes('16:9') ? '16:9' : s.ratios[0])
  const fallbackDuration = String(s.durationOptions.includes(5) ? 5 : s.durationOptions[0])
  duration.value = saved ? (saved.duration && s.durationOptions.includes(Number(saved.duration)) ? saved.duration : fallbackDuration)
    : (duration.value && s.durationOptions.includes(Number(duration.value)) ? duration.value : fallbackDuration)
  sound.value = saved ? saved.sound : (s.audioDefault === false ? 'off' : 'on')
  draftOn.value = saved ? saved.draftOn && !!s.draft : !!s.draft
  const nextMode = saved ? saved.mode : mode.value
  mode.value = modeEnabled(nextMode) ? nextMode : (['text', 'image', 'reference', 'extend'].find((m) => modeEnabled(m)) ?? 'text')
})

</script>

<template>
  <template v-if="state === 'no-duration'">
  <div class="flex" style="height:830px" @click="onSidebarToggle">
  <XButton variant="outline" v-show="sidebarCollapsed" data-sidebar-toggle aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch text-(length:--x-text-sm) px-0" title="메뉴 펼치기">»</XButton>
  <div class="min-w-0 flex-1 overflow-y-auto x-page-tool">
    <div class="flex w-full flex-col gap-0">
      <div class="x-page-head mb-0!"><h1 class="x-h1">영상 생성</h1></div>
      <div class="mt-4 flex gap-1 service-tool-layout">
        <!-- 3열 (Cha 확정 2026-12-19): 레퍼런스 / 프롬프트·생성 / 결과. 열 위치는 service-shell.css 그리드. -->
        <div class="service-tool-refcol">
          <p class="service-tool-refcol-head">레퍼런스</p>
          <div class="flex h-(--x-h-52) shrink-0 flex-col justify-center gap-0">
            <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed">{{ spec.guide }}</p></div>
            <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate leading-relaxed x-aux">{{ spec.refNote }}</p></div>
          </div>
          <div v-if="spec.ref" class="flex shrink-0 flex-col gap-0">
            <div class="flex h-(--x-h-31) shrink-0 items-center justify-between"><div class="flex items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">레퍼런스 입력</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">{{ refCountText }}</p></div><XButton size="sm" as="a" href="#screen-19" variant="outline" class="w-(--x-w-101) shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton></div>
            <LibraryReferencePanel target="video" :model="videoModel" compact :accept="['image','character','background','video','audio']" :limit="spec.ref?.total || spec.ref?.image || 0" class="my-2" />
          </div>
        </div>
        <div class="flex w-(--x-w-520) shrink-0 flex-col gap-0 px-5 service-tool-panel">
          <div class="flex shrink-0 items-center pb-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">모델</p></div>
          <div class="flex h-10 shrink-0 items-center"><SelectMenu v-model="videoModel" searchable aria-label="모델" :options="videoModels"><template #default="{ selected }"><XButton size="lg" variant="outline" class="w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text) min-w-0 max-w-full truncate"><span>{{ selected.label }}</span><span class="shrink-0"> · </span><span class="min-w-0 truncate">{{ spec.desc }}</span></XButton></template></SelectMenu></div>
          <div class="flex shrink-0 items-center pt-4 pb-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">모드</p></div>
          <div class="flex shrink-0 items-center gap-1" role="radiogroup" aria-label="모드" @click="onModeClick">
            <XButton size="lg" variant="outline" class="flex w-(--x-w-91-2) shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'reference'" v-if="modeEnabled('reference')" data-mode="reference" :class="{ 'toggle-active': mode === 'reference' }">레퍼런스 영상</XButton>
            <XButton size="lg" variant="outline" class="flex w-(--x-w-91-2) shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'edit'" v-if="modeEnabled('edit')" data-mode="edit" :class="{ 'toggle-active': mode === 'edit' }">영상 편집</XButton>
            <XButton size="lg" variant="outline" class="flex w-(--x-w-91-2) shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'extend'" v-if="modeEnabled('extend')" data-mode="extend" :class="{ 'toggle-active': mode === 'extend' }">영상 연장</XButton>
            <XButton size="lg" variant="outline" class="flex w-(--x-w-91-2) shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'firstlast'" v-if="modeEnabled('firstlast')" data-mode="firstlast" :class="{ 'toggle-active': mode === 'firstlast' }">첫·끝 프레임</XButton>
          </div>
          <div class="pt-3" @click="onVidSlotClick">
          <p v-if="mode === 'reference'" class="py-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 유무로 자동 판정돼요 — 없으면 텍스트만으로, 넣으면 참조해서 만들어요.</p>
          <div v-if="mode === 'edit' || mode === 'extend'" class="flex shrink-0 flex-col gap-1.5 py-1">
            <p class="text-(length:--x-text-sm) leading-relaxed">원본 영상 <span class="text-(length:--x-text-xs) text-(--x-text-3)">필수{{ mode === 'edit' && spec.id.startsWith('seedance') ? ' · 정확히 1개' : '' }}</span></p>
            <XTextButton type="button" class="flex h-11 w-37.5 shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="sourceFilled" data-vid-slot="source">{{ sourceFilled ? '원본 영상 · 넣음 (눌러서 빼기)' : '+ 원본 영상 넣기' }}</XTextButton>
            <p class="text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ mode === 'edit' ? '원본 영상을 고쳐서 새로 만들어요.' : '원본 영상 뒤를 이어서 만들어요.' }}</p>
          </div>
          <div v-if="mode === 'firstlast'" class="flex shrink-0 flex-col gap-1.5 py-1">
            <p class="text-(length:--x-text-sm) leading-relaxed">프레임</p>
            <div class="flex gap-2">
              <XTextButton type="button" class="flex h-11 w-27.5 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.first" data-vid-slot="first"><span class="font-semibold">첫 프레임</span><span>{{ frameFilledPc.first ? '넣음' : '+ 넣기' }}</span></XTextButton>
              <XTextButton type="button" class="flex h-11 w-27.5 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.last" data-vid-slot="last"><span class="font-semibold">끝 프레임</span><span>{{ frameFilledPc.last ? '넣음' : '+ 넣기' }}</span></XTextButton>
            </div>
          </div>
          </div>
          <ShellStudioModeBar studio="video" current="general" />
          <div class="flex shrink-0 items-center gap-1.5 pt-4 pb-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">@를 치면 내 에셋을 불러와요</p></div>
          <div class="relative flex h-27.5 shrink-0"><textarea v-model="prompt" :placeholder="spec.placeholder" aria-label="프롬프트" class="h-full w-full resize-none bg-transparent px-3 pt-2 text-sm leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3)" /><div class="absolute bottom-2 right-2"><MicButton @transcript="(t) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div></div>
          <div class="flex min-h-6 shrink-0 flex-wrap items-center gap-1.5"><span class="ml-auto shrink-0 leading-relaxed x-aux" :class="{ 'text-red-400': promptOver }">{{ counterText }}</span></div>
          <div class="flex shrink-0 flex-col gap-0 pt-3">
            <div class="flex shrink-0 flex-wrap items-center gap-1.5">
              <XButton size="sm" variant="outline" class="w-20.5 shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)" v-if="spec.draft" :class="{ 'toggle-active': draftOn }" @click="toggleDraft">초안</XButton>
              <SelectMenu v-model="quality" aria-label="품질" :options="qualities"><template #default="{ selected }"><XButton size="sm" variant="outline" class="w-(--x-w-65) shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">{{ draftOn && spec.draft ? quality : selected.label + ' ▾' }}<Lock v-if="draftOn && spec.draft" :size="18" :stroke-width="2" class="size-[18px] shrink-0" /></XButton></template></SelectMenu>
              <SelectMenu v-model="ratio" aria-label="비율" :options="ratios"><template #default="{ selected }"><XButton size="sm" variant="outline" class="w-(--x-w-53) shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-model="duration" aria-label="길이" :options="durations"><template #default="{ selected }"><XButton size="sm" variant="outline" class="w-13 shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">{{ duration ? selected.label + ' ▾' : '길이 ▾' }}</XButton></template></SelectMenu>
              <SegmentControl :model-value="sound" aria-label="소리" size="sm" class="w-39 shrink-0" :options="soundOptions" @update:model-value="sound = $event" />
            </div>
            
            <div class="flex h-(--x-h-57) shrink-0 items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">저장 위치</p><p class="min-w-0 flex-1 leading-relaxed x-aux font-semibold"><SaveTarget /></p></div>
            <div class="x-gen-bar">
              <div class="flex h-(--x-h-57) shrink-0 flex-col justify-center gap-1"><div class="flex items-center gap-1.5"><p class="min-w-0 truncate leading-relaxed x-aux">{{ summaryText }}</p><XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" v-if="!duration" @click="duration = String(recommendedDuration)">{{ recommendedDuration }}초 추천</XButton></div><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">{{ draftFinalText }}<UsdApprox v-if="finalPrice != null" :credits="finalPrice" /></p></div>
              <CostAfterLine :credits="price" />
              <DeductionLine />
              <XButton size="lg" as="a" href="#screen-14" class="mt-2 w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold">{{ ctaText }}</XButton>
            </div>
            
            <div class="flex h-8 shrink-0 items-center justify-between"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux"><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed"><WalletBalance /></p></div>
          </div>
        </div>
        <div class="w-(--x-w-10) shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>
        <div class="flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto pr-1 service-tool-results"><ProjectResultArea /></div>
      </div>
    </div>
  </div>
  </div>
  <ReferenceLightbox v-model="lightboxIndex" :items="refItems" />
  </template>
  <template v-else-if="state === 'ready'">
  <div class="flex" style="height:830px" @click="onSidebarToggle">
  <XButton variant="outline" v-show="sidebarCollapsed" data-sidebar-toggle aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch text-(length:--x-text-sm) px-0" title="메뉴 펼치기">»</XButton>
  <div class="min-h-0 min-w-0 flex-1 x-page-tool">
  <div class="x-page-head mb-0!"><h1 class="x-h1">영상 생성</h1></div>
  <div class="mt-4 flex gap-1 service-tool-layout">
    <!-- 3열 (Cha 확정 2026-12-19): 레퍼런스 / 프롬프트·생성 / 결과. 열 위치는 service-shell.css 그리드. -->
    <div class="service-tool-refcol">
      <p class="service-tool-refcol-head">레퍼런스</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed">{{ spec.guide }}</p></div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate leading-relaxed x-aux">{{ spec.refNote }}</p></div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">레퍼런스 입력</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ refCountText }}</p></div>
      <LibraryReferencePanel v-if="spec.ref" target="video" :model="videoModel" compact :accept="['image','character','background','video','audio']" :limit="spec.ref?.total || spec.ref?.image || 0" class="my-2" />
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><div v-for="(slot, i) in refSlots" :key="slot.id" v-bind="refReorder.bind(slot, i)" tabindex="0" :aria-label="`@Image${i + 1} 슬롯, 전체 ${refSlots.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="flex items-center gap-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" ><span data-ref-handle aria-hidden="true" class="ref-chip-handle flex h-8 w-5 shrink-0 items-center justify-center text-(--x-text-dim)"><GripVertical :size="13" /></span><XReferenceSlot :label="`@Image${i + 1}`" hint="이미지 넣기" /><XButton variant="outline" data-ref-nodrag class="flex w-7 shrink-0 items-center justify-center px-0" :aria-label="`@Image${i + 1} 크게 보기`" @click="lightboxIndex = i"><Maximize2 :size="12" /></XButton></div><span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span></div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. <span>슬롯을 끌어서 순서를 바꿀 수 있어요.</span></p></div>
    </div>
    <div class="flex w-(--x-w-520) shrink-0 flex-col gap-2 overflow-y-auto pr-1 service-tool-panel">
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모델</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <SelectMenu v-model="videoModel" searchable aria-label="모델" :options="videoModels"><template #default="{ selected }"><XButton variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text) min-w-0 max-w-full truncate"><span>{{ selected.label }}</span><span class="shrink-0"> · </span><span class="min-w-0 truncate">{{ spec.desc }}</span></XButton></template></SelectMenu>
      </div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        
      </div>
      <div class="flex shrink-0 flex-col gap-0" role="radiogroup" aria-label="모드" @click="onModeClick">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
      </div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XMenuItem type="button" role="radio" :aria-checked="mode === 'reference'" v-if="modeEnabled('reference')" class="x-mode-chip" :class="{ 'toggle-active': mode === 'reference' }" data-mode="reference">레퍼런스 영상</XMenuItem>
        <XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" role="radio" :aria-checked="mode === 'edit'" v-if="modeEnabled('edit')" data-mode="edit" :class="{ 'toggle-active': mode === 'edit' }">영상 편집</XButton>
        <XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" role="radio" :aria-checked="mode === 'extend'" v-if="modeEnabled('extend')" data-mode="extend" :class="{ 'toggle-active': mode === 'extend' }">영상 연장</XButton>
        <XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" role="radio" :aria-checked="mode === 'firstlast'" v-if="modeEnabled('firstlast')" data-mode="firstlast" :class="{ 'toggle-active': mode === 'firstlast' }">첫·끝 프레임</XButton>
        <XButton size="sm" v-if="spec.ref" as="a" href="#screen-19" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
      </div>
      </div>
      <div @click="onVidSlotClick">
      <p v-if="mode === 'reference'" class="py-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 유무로 자동 판정돼요 — 없으면 텍스트만으로, 넣으면 참조해서 만들어요.</p>
      <div v-if="mode === 'edit' || mode === 'extend'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">원본 영상 <span class="text-(length:--x-text-xs) text-(--x-text-3)">필수{{ mode === 'edit' && spec.id.startsWith('seedance') ? ' · 정확히 1개' : '' }}</span></p>
        <XTextButton type="button" class="flex h-11 w-37.5 shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="sourceFilled" data-vid-slot="source">{{ sourceFilled ? '원본 영상 · 넣음 (눌러서 빼기)' : '+ 원본 영상 넣기' }}</XTextButton>
        <p class="text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ mode === 'edit' ? '원본 영상을 고쳐서 새로 만들어요.' : '원본 영상 뒤를 이어서 만들어요.' }}</p>
      </div>
      <div v-if="mode === 'firstlast'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">프레임</p>
        <div class="flex gap-2">
          <XTextButton type="button" class="flex h-11 w-27.5 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.first" data-vid-slot="first"><span class="font-semibold">첫 프레임</span><span>{{ frameFilledPc.first ? '넣음' : '+ 넣기' }}</span></XTextButton>
          <XTextButton type="button" class="flex h-11 w-27.5 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.last" data-vid-slot="last"><span class="font-semibold">끝 프레임</span><span>{{ frameFilledPc.last ? '넣음' : '+ 넣기' }}</span></XTextButton>
        </div>
      </div>
      </div>
      <ShellStudioModeBar studio="video" current="general" />
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p></div>
      <div class="relative"><textarea v-model="prompt" :placeholder="spec.placeholder" aria-label="프롬프트" class="h-26 w-full resize-none rounded-lg border border-(--x-border) bg-white/[0.03] px-3 pb-14 pt-2 text-sm leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3)" /><div class="absolute bottom-2 right-2"><MicButton @transcript="(t) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div></div>
      <div class="mt-2 flex flex-wrap items-center gap-3"><p class="min-w-0 flex-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p><span class="ml-auto shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)" :class="{ 'text-red-400': promptOver }">{{ counterText }}</span></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" v-if="spec.draft" :class="{ 'toggle-active': draftOn }" @click="toggleDraft">초안</XButton>
        <SelectMenu v-model="quality" aria-label="품질" :options="qualities"><template #default="{ selected }"><XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ draftOn && spec.draft ? quality : selected.label + ' ▾' }}<Lock v-if="draftOn && spec.draft" :size="18" :stroke-width="2" class="size-[18px] shrink-0" /></XButton></template></SelectMenu>
        <SelectMenu v-model="ratio" aria-label="비율" :options="ratios"><template #default="{ selected }"><XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
        <SelectMenu v-model="duration" aria-label="길이" :options="durations"><template #default="{ selected }"><XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ duration ? selected.label + ' ▾' : '길이 ▾' }}</XButton></template></SelectMenu>
        <SegmentControl :model-value="sound" aria-label="소리" size="sm" class="w-39 shrink-0" :options="soundOptions" @update:model-value="sound = $event" />
        <p v-if="spec.audio !== 'toggle'" class="basis-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ spec.audio === 'always' ? '이 모델은 소리가 항상 함께 생성돼요' : '이 모델은 소리를 만들지 않아요' }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 필요한 입력이 모두 준비됐어요 — 바로 생성할 수 있어요</p></div>
      <div v-if="spec.draft" class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold"><SaveTarget /></p></div>
      <div class="x-gen-bar">
      <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ summaryText }}</p></div>
      <CostAfterLine :credits="price" />
      <DeductionLine />
      <XButton size="lg" as="a" href="#screen-34" class="w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold">{{ ctaText }}</XButton>
      </div>
      <div class="flex shrink-0 flex-col items-center gap-1"><span class="w-(--x-w-482) text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ draftFinalText }}<UsdApprox v-if="finalPrice != null" :credits="finalPrice" /></span></div>
      
      <div class="flex shrink-0 flex-col items-center gap-1"><span class="w-(--x-w-482) text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></span></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed"><WalletBalance /></p></div>
    </div>
    <div class="w-(--x-w-10) shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>
    <div class="flex w-(--x-w-638) shrink-0 flex-col gap-3 overflow-y-auto pr-1 service-tool-results"><ProjectResultArea :thumbs="[resultPoster]" /></div>
  </div>
  </div>
  </div>
  <ReferenceLightbox v-model="lightboxIndex" :items="refItems" />
  </template>
  <template v-else-if="state === 'org-hold'">
  <div class="flex" style="height:830px">
  <XButton variant="outline" v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch text-(length:--x-text-sm) px-0" title="메뉴 펼치기">»</XButton>
  <div class="min-h-0 min-w-0 flex-1 x-page-tool">
  <div class="x-page-head mb-0!"><h1 class="x-h1">영상 생성</h1></div>
  <div class="mt-4 flex gap-1 service-tool-layout">
    <!-- 3열 (Cha 확정 2026-12-19): 레퍼런스 / 프롬프트·생성 / 결과. 열 위치는 service-shell.css 그리드. -->
    <div class="service-tool-refcol">
      <p class="service-tool-refcol-head">레퍼런스</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">레퍼런스 입력</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">0 / 30장</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><div v-for="(slot, i) in refSlots" :key="slot.id" v-bind="refReorder.bind(slot, i)" tabindex="0" :aria-label="`@Image${i + 1} 슬롯, 전체 ${refSlots.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="flex items-center gap-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" ><span data-ref-handle aria-hidden="true" class="ref-chip-handle flex h-8 w-5 shrink-0 items-center justify-center text-(--x-text-dim)"><GripVertical :size="13" /></span><XReferenceSlot :label="`@Image${i + 1}`" hint="이미지 넣기" /><XButton variant="outline" data-ref-nodrag class="flex w-7 shrink-0 items-center justify-center px-0" :aria-label="`@Image${i + 1} 크게 보기`" @click="lightboxIndex = i"><Maximize2 :size="12" /></XButton></div><span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed">✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 @Image1, @Image2, @Image3</p>
    </div>
    <div class="flex w-(--x-w-520) shrink-0 flex-col gap-2 overflow-y-auto pr-1 service-tool-panel">
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모델</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Seedance 2.5 · 최대 30초 · 1080p</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">480p~1080p · 4~30초 · 초안 지원</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XTextButton type="button" class="x-mode-chip" :class="{ 'toggle-active': mode === 'reference' }" @click="mode = 'reference'">레퍼런스 영상</XTextButton>
        <XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="mode = 'edit'" :class="{ 'toggle-active': mode === 'edit' }">영상 편집</XButton>
        <XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="mode = 'extend'" :class="{ 'toggle-active': mode === 'extend' }">영상 연장</XButton>
        <XButton size="sm" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="mode = 'firstlast'" :class="{ 'toggle-active': mode === 'firstlast' }">첫·끝 프레임</XButton>
        <XButton size="sm" as="a" href="#screen-19" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
        
      </div>
      <div @click="onVidSlotClick">
      <p v-if="mode === 'reference'" class="py-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 유무로 자동 판정돼요 — 없으면 텍스트만으로, 넣으면 참조해서 만들어요.</p>
      <div v-if="mode === 'edit' || mode === 'extend'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">원본 영상 <span class="text-(length:--x-text-xs) text-(--x-text-3)">필수{{ mode === 'edit' && spec.id.startsWith('seedance') ? ' · 정확히 1개' : '' }}</span></p>
        <XTextButton type="button" class="flex h-11 w-37.5 shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="sourceFilled" data-vid-slot="source">{{ sourceFilled ? '원본 영상 · 넣음 (눌러서 빼기)' : '+ 원본 영상 넣기' }}</XTextButton>
        <p class="text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ mode === 'edit' ? '원본 영상을 고쳐서 새로 만들어요.' : '원본 영상 뒤를 이어서 만들어요.' }}</p>
      </div>
      <div v-if="mode === 'firstlast'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">프레임</p>
        <div class="flex gap-2">
          <XTextButton type="button" class="flex h-11 w-27.5 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.first" data-vid-slot="first"><span class="font-semibold">첫 프레임</span><span>{{ frameFilledPc.first ? '넣음' : '+ 넣기' }}</span></XTextButton>
          <XTextButton type="button" class="flex h-11 w-27.5 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.last" data-vid-slot="last"><span class="font-semibold">끝 프레임</span><span>{{ frameFilledPc.last ? '넣음' : '+ 넣기' }}</span></XTextButton>
        </div>
      </div>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p></div>
      <textarea readonly aria-label="프롬프트" class="h-26 w-full resize-none rounded-lg border border-(--x-border) bg-white/[0.03] px-3 pt-2 text-sm leading-relaxed text-(--x-text) outline-none">Family commercial, everyone in the right seat, 10</textarea>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton size="sm" as="a" href="#screen-15" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">초안</XButton>
        <XButton size="sm" as="a" href="#screen-15" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p<Lock :size="13" aria-hidden="true" class="shrink-0" /></XButton>
        <XButton size="sm" as="a" href="#screen-15" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">16:9 ▾</XButton>
        <XButton size="sm" as="a" href="#screen-15" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">5초 ▾</XButton>
        <XButton size="sm" as="a" href="#screen-15" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Volume2 :size="15" aria-hidden="true" class="shrink-0" />소리 켬</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton size="sm" as="a" href="#screen-21" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">결제 수정하기</XButton>
        <XButton size="sm" as="a" href="#screen-19" variant="outline" class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">추가하러 가기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안 · 1일 간격 3회 재시도 후 15일 보류</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안 · 소유자만 수정할 수 있어요</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold"><SaveTarget /></p></div>
      <div class="x-gen-bar">
      <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안 · 5초 · 480p · 예상 차감 205 크레딧<UsdApprox :credits="205" /></p></div>
      <XButton size="lg" disabled class="w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold" title="조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요">조직 결제 보류 중</XButton>
      </div>
      <div class="flex shrink-0 flex-col items-center gap-1"><span class="w-(--x-w-482) text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">1080p 최종은 결과 카드에서 따로 · 1,130 크레딧<UsdApprox :credits="1130" /></span></div>
      
      <div class="flex shrink-0 flex-col items-center gap-1"><span class="w-(--x-w-482) text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><Bell :size="14" aria-hidden="true" class="shrink-0 mr-1" />끝나면 알림</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed"><WalletBalance /></p></div>
    </div>
    <div class="w-(--x-w-10) shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>
    <div class="flex w-(--x-w-638) shrink-0 flex-col gap-3 overflow-y-auto pr-1 service-tool-results"><ProjectResultArea /></div>
  </div>
  </div>
  </div>
  </template>
  <template v-else>
  <div class="flex h-207.5">
    <main class="x-page-tool flex min-w-0 flex-1 flex-col overflow-hidden">
      <div class="x-page-head mb-0!">
        <h1 class="x-h1">영상 생성</h1>
        <p class="x-subtitle" data-mock-note>미리보기 화면이에요. 실제로 생성하거나 크레딧을 차감하지 않아요.</p>
      </div>
      <!-- 크레딧 부족은 첫 화면 맨 위에서 바로 알린다 (UX F4 2026-12-20) -->
      <div v-if="state === 'credit-short'" role="alert" class="x-short-banner mt-4">
        <p class="min-w-0 flex-1 text-(length:--x-text-sm) text-(--x-text)">1080p 최종에 608 크레딧이 부족해요</p>
        <XButton as="a" :href="device === 'ta' ? '#screen-ta-20' : '#screen-20'" class="shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold">크레딧 구매</XButton>
      </div>
      <div class="mt-4 flex gap-5">
<div class="flex w-(--x-w-520) shrink-0 flex-col overflow-hidden px-5 pt-5">
      <p class="text-sm text-(--x-text)">모델 · Seedance 2.5</p>
      <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">레퍼런스 영상 · 최대 30초 · 1080p</p>
      <div class="mt-4 border-t border-(--x-border)"></div>
      <div class="mt-4 flex items-center justify-between">
        <span class="text-xs text-(--x-text)">레퍼런스 입력</span>
        <span class="text-(length:--x-text-xs) text-(--x-text-3)">3 / 30장</span>
      </div>
      <div class="mt-2 flex items-start gap-2.5">
        <div class="flex h-24 w-(--x-w-113) shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-(length:--x-text-sm) text-(--x-text)">@Image1</div>
        <div class="flex h-24 w-(--x-w-113) shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-(length:--x-text-sm) text-(--x-text)">@Image2</div>
        <div class="flex h-24 w-(--x-w-113) shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-(length:--x-text-sm) text-(--x-text)">@Image3</div>
        <div class="flex h-18.5 w-(--x-w-113) shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-(--x-card) text-sm text-(--x-text)">+ @Image4</div>
      </div>
      <p class="mt-4 text-(length:--x-text-sm) text-(--x-text)">프롬프트</p>
      <div class="mt-2 rounded-lg border border-(--x-border) bg-(--x-card) p-3">
        <p class="text-(length:--x-text-sm) leading-relaxed text-(--x-text)">화창한 아침, 가족이 집을 나와 SUV로 걸어간다. @Image1의 집과 @Image2의 차 실내를 이어서 보여 준다. 자연광을 유지하고 카메라는 고정한다.</p>
      </div>
      <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">작성한 프롬프트와 참조는 자동으로 저장돼요.</p>
      <div class="mt-4 flex flex-wrap gap-1.5">
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-xs) text-(--x-text)">초안</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-sm) text-(--x-text)">480p</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-sm) text-(--x-text)">16:9</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-xs text-(--x-text)">5초</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-xs) text-(--x-text)">소리 켬</span>
      </div>
      <p class="mt-4 pl-3 text-(length:--x-text-xs) text-(--x-text)">생성 전 점검</p>
      <p class="mt-1 pl-3 text-sm text-(--x-text)">필수 참조 이미지와 영상 길이가 설정됐어요.</p>
      <div class="mt-4 border-t border-(--x-border)"></div>
      <p class="mt-4 text-(length:--x-text-xs) text-(--x-text-3)">저장 위치 · <SaveTarget /></p>
      <div class="mt-4"><DeductionLine v-if="cfg.ctaLabel.startsWith('생성')" /><XButton as="a" :href="cfg.ctaHref" :variant="cfg.ctaVariant" :class="cfg.ctaClass">{{ cfg.ctaLabel }}</XButton></div>
    </div>
      <div class="flex min-w-0 flex-1 flex-col overflow-hidden pt-4">
        <div class="flex items-center justify-between">
          <span class="text-sm text-(--x-text)">생성 기록</span>
          <span class="text-(length:--x-text-xs) text-(--x-text-3)">최신 작업</span>
        </div>
<template v-if="state === 'waiting' || state === 'generating'">        <div class="mt-3">
<XCard class="gap-0 p-3">
      <div class="flex items-center justify-between gap-3">
        <p class="text-xs text-(--x-text)">G1 파트1 — SUV 앞 장면</p>
        <XChip :class="cfg.chipClass">{{ cfg.chipLabel }}</XChip>
      </div>
      <div class="mt-2 flex h-67 flex-col items-center text-center">
        <!-- Figma 상태 아이콘 44×44 자리 (에셋 없음) -->
        <div class="h-(--x-h-109) w-11 shrink-0"></div>
        <p class="mt-4 text-(length:--x-text-xl) text-(--x-text)">{{ cfg.heading }}</p>
        <p :class="cfg.pcDescClass">{{ cfg.desc }}</p>
      </div>
      <div class="mt-2">
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">480p 초안 · 5초 · 16:9</p>
        <p class="mt-1 text-sm text-(--x-text-3)">화면을 나가도 프로젝트의 생성 기록에서 상태를 확인할 수 있어요.</p>
      </div>
    </XCard>
        </div>
        <GenFailCard v-if="state === 'waiting'" class="mt-3" title="G1 파트1 2차 — 골목 추격" meta="480p 초안 · 5초 · 16:9" reason="input" credit="none" v-bind="failLinks" />
        <GenFailCard v-else class="mt-3" title="G1 파트1 3차 — 비 오는 정류장" meta="480p 초안 · 5초 · 16:9" reason="external" credit="restoring" v-bind="failLinks" />
</template>
<template v-else-if="state === 'credit-short'">        <div class="mt-3">
<XCard class="gap-0 p-3">
      <div class="flex items-center justify-between gap-3">
        <p class="text-xs text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p>
        <XChip class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) bg-white/[0.03] text-(--x-text-3)">480p 초안</XChip>
      </div>
      <div class="mt-3 flex items-start gap-4">
        <!-- Figma 초안 미리보기 썸네일 150×104 자리 (이미지 에셋 없음) -->
        <div class="h-26 w-37.5 shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div class="min-w-0 flex-1 pt-2">
          <p class="text-(length:--x-text-xs) text-(--x-text)">초안은 계속 볼 수 있어요</p>
          <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · 8초 · 16:9</p>
          <div class="mt-2">
            <XButton size="lg" as="a" href="#screen-39" variant="outline" class="bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)">초안 보기</XButton>
          </div>
        </div>
      </div>
    </XCard>
        </div>
        <XCard class="mt-3 gap-0 p-5">
          <div class="flex items-start gap-3">
            <!-- Figma 알림 아이콘 44×44 자리 (에셋 없음) -->
            <div class="h-11 w-11 shrink-0"></div>
            <div>
              <p class="text-(length:--x-text-base) text-(--x-text)">최종 생성에 크레딧이 부족해요</p>
              <p class="mt-1 text-sm text-(--x-text-3)">1080p 최종을 만들려면 608 크레딧이 더 필요해요.</p>
            </div>
          </div>
          <div class="mt-3 grid grid-cols-3 gap-2">
            <div class="py-2">
              <p class="text-(length:--x-text-xs) text-(--x-text-3)">필요 크레딧</p>
              <p class="mt-1 text-(length:--x-text-base) text-(--x-text)">1,808</p>
            </div>
            <div class="py-2">
              <p class="text-(length:--x-text-xs) text-(--x-text-3)">현재 잔액</p>
              <p class="mt-1 text-(length:--x-text-base) text-(--x-text)">1,200</p>
            </div>
            <div class="py-2">
              <p class="text-(length:--x-text-xs) text-(--x-text-3)">부족한 크레딧</p>
              <p class="mt-1 text-(length:--x-text-base) text-(--x-brand)">608</p>
            </div>
          </div>
          <div class="mt-3 flex gap-2">
            <XButton size="lg" as="a" href="#screen-20" variant="outline" class="bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap">크레딧 구매</XButton>
            <XButton size="lg" disabled variant="outline" class="whitespace-nowrap" title="608 크레딧이 부족해요. 크레딧을 채우면 만들 수 있어요">1080p 최종 만들기</XButton>
          </div>
        </XCard>
</template>
<template v-else-if="state === 'completed' || state === 'delete-confirm'">        <div class="mt-3 flex flex-col gap-3">
<XCard class="x-done-card gap-0 p-3">
      <!-- 완료 직후 다음 행동이 바로 보이게 (UX F3 2026-12-20): 썸네일 + 영상 보기 + 1080p 최종 -->
      <div class="flex items-start gap-4">
        <img :src="resultPoster" alt="G1 파트1 — SUV 앞 장면 초안 미리보기" class="h-22.5 w-40 shrink-0 rounded-lg border border-(--x-border) object-cover" loading="lazy" decoding="async">
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-3">
            <p class="text-xs text-(--x-text)">G1 파트1 — SUV 앞 장면</p>
            <XChip active class="inline-flex h-7.5 shrink-0 items-center border-(--x-brand) px-2 text-(length:--x-text-xs)">생성 완료</XChip>
          </div>
          <p class="mt-1 text-(length:--x-text-sm) text-(--x-text)">480p 초안 · 5초 · 16:9</p>
          <div class="mt-3 flex flex-wrap items-center gap-2">
            <XButton size="lg" as="a" :href="cfg.selfHref" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm)">영상 보기</XButton>
            <XButton size="lg" as="a" :href="device === 'ta' ? '#screen-ta-35' : '#screen-35'" class="whitespace-nowrap px-4 text-(length:--x-text-sm) font-bold">1080p 최종 만들기 · 1,130 크레딧</XButton>
          </div>
          <CostAfterLine class="mt-2" :credits="1130" />
        </div>
      </div>
    </XCard>
<XCard class="gap-0 p-3">
      <div class="flex items-center justify-between gap-3">
        <p class="text-xs text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p>
        <XChip class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) bg-white/[0.03] text-(--x-text-3)">1080p 최종</XChip>
      </div>
      <div class="mt-3 flex items-start gap-4">
        <!-- Figma 최종 미리보기 썸네일 150×104 자리 (이미지 에셋 없음) -->
        <div class="h-26 w-37.5 shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div class="min-w-0 flex-1 pt-2">
          <p class="text-xs text-(--x-text)">최종 영상</p>
          <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · 8초 · 16:9</p>
          <div class="mt-2 flex items-center gap-2">
            <XButton size="lg" as="a" href="#screen-39" variant="outline" class="bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)">영상 보기</XButton>
            <XButton size="lg" :as="cfg.deleteAs" :href="cfg.deleteHref" variant="outline" class="bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)" @click="onDeleteClick">삭제</XButton>
          </div>
        </div>
      </div>
    </XCard>
<GenFailCard title="G1 파트1 5차 — 다툼 장면" meta="480p 초안 · 8초 · 16:9" reason="policy" credit="restored" v-bind="failLinks" />
        </div>
</template>
<template v-else-if="state === 'deleted'">        <XCard class="mt-3 gap-1 border-(--x-brand)/40 bg-(--x-brand)/10 p-3">
          <p class="text-(length:--x-text-sm) text-(--x-text)">영상을 삭제했어요</p>
          <p class="text-(length:--x-text-sm) text-(--x-text-3)">G1 파트1 4차 — 잘못 탄 가족</p>
        </XCard>
        <div class="mt-3">
<XCard class="gap-0 p-3">
      <div class="flex items-center gap-4">
        <!-- Figma 완료 썸네일 128×72 자리 (이미지 에셋 없음) -->
        <div class="h-18 w-32 shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div class="min-w-0 flex-1">
          <p class="text-xs text-(--x-text)">G1 파트1 — SUV 앞 장면</p>
          <p class="mt-1 text-(length:--x-text-sm) text-(--x-text)">480p 초안 · 5초 · 16:9</p>
        </div>
        <XChip active class="inline-flex h-7.5 shrink-0 items-center border-(--x-brand) px-2 text-(length:--x-text-xs)">생성 완료</XChip>
      </div>
    </XCard>
        </div>
</template>      </div>
      </div>
      <ResultShareBar v-if="state === 'completed'" />
    </main>
  </div>
<template v-if="state === 'delete-confirm'"><XModal v-show="showDelete" class="z-10" size="sm" role="alertdialog" title="이 영상을 삭제할까요?" @close="showDelete = false">
    <p class="text-(length:--x-text-sm) text-(--x-text-3)">선택한 영상이 생성 기록에서 삭제돼요.</p>
    <div class="mt-4 flex h-18 items-center gap-3">
      <!-- Figma 삭제 대상 미리보기 88×50 자리 (썸네일 에셋 없음) -->
      <div class="h-12.5 w-22 shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
      <div>
        <p class="text-(length:--x-text-sm) text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p>
        <p class="mt-1 text-(length:--x-text-sm) text-(--x-text-3)">1080p 최종 · 8초 · 16:9</p>
      </div>
    </div>
      <div class="mt-4 flex justify-end gap-2">
        <XButton size="lg" variant="outline" class="bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap" @click="showDelete = false">취소</XButton>
        <XButton size="lg" as="a" href="#screen-40" variant="destructive" class="whitespace-nowrap" @click="showDelete = false">영상 삭제</XButton>
      </div>
  </XModal></template>
  </template>

</template>

<style scoped>
.toggle-active { background-color: color-mix(in srgb, var(--x-white) 14%, transparent) !important; border-color: var(--x-brand) !important; }
</style>
