<!-- 영상 생성 공통 화면 — 13·14·15·34·35·36·38·39·40 (모바일 mo-06·07·08·28·35·36·37·39·40), 상태는 state prop, 기기는 device prop -->
<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { AudioLines, Bell, ChevronDown, Clapperboard, Clock, Compass, Copy, Download, Ellipsis, Folder, Frame, Globe, GraduationCap, GripVertical, House, Image as ImageIcon, Import, Lock, Maximize2, Menu, MoveHorizontal, Pencil, Play, Plus, RotateCcw, Star, Trash2, TriangleAlert, Type, Upload, Video, Volume2, VolumeX, X } from '@lucide/vue'
import { VIDEO_MODELS, videoModelOptions, videoPrice } from '~/data/models'
import { referenceTag, referenceTags, useReferenceReorder } from '~/composables/useReferenceReorder'
import { videoGenCfg } from '~/data/video-gen-status'
import VideoGenMobileScreen from '~/components/VideoGenMobileScreen.vue'
import resultPoster from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'
import refStill from '~/assets/img/1208/d7628ff5843fbaed2367b9511f610979c88ab072.webp'

// 영상 생성 공통 화면.
//  폼: 13 길이 선택 전(no-duration) · 14 5초 선택 후(ready) · 15 조직 결제 보류(org-hold)
//      모바일 대응 mo-06(no-duration) · mo-07(ready) · mo-28(org-hold)
//  상태: 34 대기(waiting) · 35 생성 중(generating) · 36 크레딧 부족(credit-short)
//        38 삭제 확인(delete-confirm) · 39 생성 완료(completed) · 40 삭제 완료(deleted)
//        모바일 대응 mo-35 · mo-36 · mo-37 · mo-39 · mo-08(결과 카드) · mo-40
// 기기별 레이아웃과 세대별 폼 본문은 device/state 분기로 보존하고,
// 상태 문구·CTA·크레딧 표시는 app/data/video-gen-status, 모바일 본문은 VideoGenMobileScreen으로 분리했다.
const props = defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
  state: { type: String, required: true },
})

const cfg = computed(() => videoGenCfg(props.device, props.state))

// 상태 화면·조직 결제 보류·결과 카드의 작은 상태 (원본 초기값 그대로:
// 삭제 모달은 PC만 닫힌 채 시작하고 태블릿·모바일은 열린 채 시작한다)
const showNav = ref(true)
const showDelete = ref(props.state === 'delete-confirm' && props.device !== 'pc')
function onDeleteClick() {
  if (props.state === 'delete-confirm') showDelete.value = true
}
const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const copyText = (t) => { navigator.clipboard?.writeText(t) }
const promptText = "어두운 콘크리트 벽 앞, 남자가 오른손을 내밀고 손바닥 위에 작은 불씨가 피어오르는 첫 프"
function copyPrompt() { navigator.clipboard?.writeText(promptText) }

// ---- PC·태블릿 폼 로직 (13·14 공통, 초기 길이는 state로 분기) ----
// 헤더 드롭다운 3종은 openMenu 하나로 관리하고, 클릭은 헤더 컨테이너 위임으로 받는다.
const openMenu = ref('')
function onHeaderMenuClick(e) {
  const btn = e.target.closest('[data-menu]')
  if (btn) { openMenu.value = openMenu.value === btn.dataset.menu ? '' : btn.dataset.menu; return }
  if (e.target.closest('[data-menu-panel]')) openMenu.value = ''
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
const duration = ref(props.state === 'ready' ? '5초' : '')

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
// 되돌리기: 원래 순서로 / 참조 모두 빼기: 슬롯 비우기 (되돌리기로 복원)
const resetRefOrder = () => { refSlots.value = [1, 2, 3, 4].map((n) => ({ id: n })) }
const clearRefs = () => { refSlots.value = [] }
const savedSettings = {}
const soundOptions = [
  { value: 'on', label: '소리 켬', icon: Volume2 },
  { value: 'off', label: '소리 끔', icon: VolumeX },
]
const audioOn = computed(() => spec.value.audio === 'always' || (spec.value.audio === 'toggle' && sound.value === 'on'))
const effectiveSound = computed(() => (spec.value.audio === 'always' ? 'on' : spec.value.audio === 'none' ? 'off' : sound.value))
const priceOpts = computed(() => ({ audio: audioOn.value, refVideoSec: 0, refImages: 0, hasVideoRef: false }))
const qualities = computed(() => spec.value.resolutions.map((v) => {
  const p = videoPrice(spec.value, v, 1, priceOpts.value)
  return { value: v, label: v, desc: p == null ? '단가 확인 중' : `초당 ${p.toLocaleString()}크레딧` }
}))
const ratios = computed(() => spec.value.ratios.map((v) => ({ value: v, label: v })))
const durations = computed(() => spec.value.durationOptions.map((v) => ({ value: String(v), label: `${v}초` })))
const recommendedDuration = computed(() => spec.value.durationOptions.includes(5) ? 5 : spec.value.durationOptions[0])
const price = computed(() => duration.value ? videoPrice(spec.value, quality.value, Number(duration.value), priceOpts.value) : null)
const summaryText = computed(() => {
  const parts = []
  if (draftOn.value && spec.value.draft) parts.push('Draft')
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
  const p = videoPrice(spec.value, '1080p', Number(duration.value), priceOpts.value)
  return `1080p 최종은 결과 카드에서 따로 · ${p == null ? '단가 확인 중' : `${p.toLocaleString()} 크레딧`}`
})
const ctaText = computed(() => !prompt.value.trim() ? '프롬프트를 입력해 주세요' : (mode.value === 'edit' || mode.value === 'extend') && !sourceFilled.value ? '원본 영상을 넣어 주세요' : !duration.value
  ? '길이를 골라 주세요'
  : price.value == null ? '생성 · 단가 확인 중' : `생성 · ${price.value.toLocaleString()} 크레딧`)
const promptOver = computed(() => prompt.value.length > spec.value.promptMax)
const counterText = computed(() => `${prompt.value.length.toLocaleString()} / ${spec.value.promptMax.toLocaleString()}`)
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
  duration.value = saved ? (saved.duration && s.durationOptions.includes(Number(saved.duration)) ? saved.duration : '')
    : (duration.value && s.durationOptions.includes(Number(duration.value)) ? duration.value : '')
  sound.value = saved ? saved.sound : (s.audioDefault === false ? 'off' : 'on')
  draftOn.value = saved ? saved.draftOn && !!s.draft : !!s.draft
  const nextMode = saved ? saved.mode : mode.value
  mode.value = modeEnabled(nextMode) ? nextMode : (['text', 'image', 'reference', 'extend'].find((m) => modeEnabled(m)) ?? 'text')
})

</script>

<template>
  <template v-if="device === 'pc' && state === 'no-duration'">
  <XHeader device="pc" variant="plain" class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6" @click="onHeaderMenuClick">
    <a href="#screen-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-menu="studio">스튜디오 ▾</XButton><div v-show="openMenu === 'studio'" data-menu-panel class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-menu="image">이미지 ▾</XButton><div v-show="openMenu === 'image'" data-menu-panel class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-menu="video">영상 ▾</XButton><div v-show="openMenu === 'video'" data-menu-panel class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-13" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">영상 생성</a><a href="#screen-16" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">립싱크</a></div></div>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    
    <div class="flex-1" />
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap w-9 px-0 justify-center text-(length:--x-text-sm) text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="18" :stroke-width="2" class="size-[18px] shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
    <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="18" :stroke-width="2" class="size-[18px] shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <div class="flex" style="height:830px" @click="onSidebarToggle">
  <aside v-show="!sidebarCollapsed" class="flex w-[206px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-[33px] shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 x-aux">홈</p>
    <XButton as="a" href="#screen-03" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
    <XButton as="a" href="#screen-18" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 x-aux">스튜디오</p>
    <XButton as="a" href="#screen-06" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 x-aux">인물·공간 준비</p>
    <XButton as="a" href="#screen-09" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 x-aux">보드</p>
    <XButton as="a" href="#screen-41" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-42" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 x-aux">이미지</p>
    <XButton as="a" href="#screen-10" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 x-aux">영상</p>
    <XButton as="a" href="#screen-13" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-16" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 x-aux">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-17" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
    <XButton variant="ghost" class="mt-auto h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)" data-sidebar-toggle>« 메뉴 접기</XButton>
  </aside>
  <button v-show="sidebarCollapsed" data-sidebar-toggle aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="min-w-0 flex-1 overflow-y-auto x-page-pc pt-6 pb-4">
    <div class="flex w-full max-w-[1178px] flex-col gap-0">
      <p class="flex h-[29px] min-w-0 [overflow-wrap:anywhere] items-center text-(length:--x-text-sm) leading-[20px]">만들기 / 영상 생성</p>
      <h2 class="flex h-[42px] shrink-0 items-center x-h1">영상 생성</h2>
      <div class="flex gap-1">
        <div class="flex w-[520px] shrink-0 flex-col gap-0 px-5">
          <div class="flex h-[28px] shrink-0 items-center"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">모델</p></div>
          <div class="flex h-[40px] shrink-0 items-center"><SelectMenu v-model="videoModel" searchable aria-label="모델" :options="videoModels"><template #default="{ selected }"><XButton variant="outline" class="h-10 w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text) min-w-0 max-w-full truncate"><span>{{ selected.label }}</span><span class="shrink-0"> · </span><span class="min-w-0 truncate">{{ spec.desc }}</span></XButton></template></SelectMenu></div>
          <div class="flex h-[52px] shrink-0 flex-col justify-center gap-0">
            <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed">{{ spec.guide }}</p></div>
            <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate leading-relaxed x-aux">{{ spec.refNote }}</p></div>
          </div>
          <div class="flex h-[42px] shrink-0 items-center justify-between"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">모드</p></div>
          <div class="flex h-[77px] shrink-0 items-center gap-1" role="radiogroup" aria-label="모드" @click="onModeClick">
            <XButton variant="outline" class="flex h-11 w-[91.2px] shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'reference'" v-if="modeEnabled('reference')" data-mode="reference" :class="{ 'toggle-active': mode === 'reference' }">Ref-to-video</XButton>
            <XButton variant="outline" class="flex h-11 w-[91.2px] shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'edit'" v-if="modeEnabled('edit')" data-mode="extend" :class="{ 'toggle-active': mode === 'edit' }">Video edit</XButton>
            <XButton variant="outline" class="flex h-11 w-[91.2px] shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'extend'" v-if="modeEnabled('extend')" data-mode="extend" :class="{ 'toggle-active': mode === 'extend' }">Video extend</XButton>
            <XButton variant="outline" class="flex h-11 w-[91.2px] shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'firstlast'" v-if="modeEnabled('firstlast')" data-mode="extend" :class="{ 'toggle-active': mode === 'firstlast' }">First/last frame</XButton>
          </div>
          <div @click="onVidSlotClick">
          <p v-if="mode === 'reference'" class="py-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 유무로 자동 판정돼요 — 없으면 텍스트만으로, 넣으면 참조해서 만들어요.</p>
          <div v-if="mode === 'edit' || mode === 'extend'" class="flex shrink-0 flex-col gap-1.5 py-1">
            <p class="text-(length:--x-text-sm) leading-relaxed">원본 영상 <span class="text-(length:--x-text-xs) text-(--x-text-3)">필수{{ mode === 'edit' && spec.id.startsWith('seedance') ? ' · 정확히 1개' : '' }}</span></p>
            <button type="button" class="flex h-11 w-[150px] shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="sourceFilled" data-vid-slot="source">{{ sourceFilled ? '원본 영상 · 넣음 (눌러서 빼기)' : '+ 원본 영상 넣기' }}</button>
            <p class="text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ mode === 'edit' ? '원본 영상을 고쳐서 새로 만들어요.' : '원본 영상 뒤를 이어서 만들어요.' }}</p>
          </div>
          <div v-if="mode === 'firstlast'" class="flex shrink-0 flex-col gap-1.5 py-1">
            <p class="text-(length:--x-text-sm) leading-relaxed">프레임</p>
            <div class="flex gap-2">
              <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.first" data-vid-slot="first"><span class="font-semibold">First frame</span><span>{{ frameFilledPc.first ? '넣음' : '+ 넣기' }}</span></button>
              <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.last" data-vid-slot="last"><span class="font-semibold">Last frame</span><span>{{ frameFilledPc.last ? '넣음' : '+ 넣기' }}</span></button>
            </div>
          </div>
          </div>
          <div v-if="spec.ref" class="flex shrink-0 flex-col gap-0">
            <div class="flex h-[31px] shrink-0 items-center justify-between"><div class="flex items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">레퍼런스 입력</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">{{ spec.ref ? '0 / ' + spec.ref.image + '장' : '참조 없음' }}</p></div><XButton as="a" href="#screen-19" variant="outline" class="h-8 w-[101px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton></div>
            <LibraryReferencePanel target="video" compact :accept="['image','character','background','video','audio']" :limit="spec.ref?.total || spec.ref?.image || 0" class="my-2" />
          </div>
          <div class="flex h-[46px] shrink-0 items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">@를 치면 내 에셋을 불러와요</p><XButton as="a" href="#screen-13" variant="outline" class="ml-auto h-8 w-[32px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">A−</XButton><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">13px</p><XButton as="a" href="#screen-13" variant="outline" class="h-8 w-[32px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">A+</XButton></div>
          <div class="relative flex h-[110px] shrink-0"><textarea v-model="prompt" :placeholder="spec.placeholder" aria-label="프롬프트" class="h-full w-full resize-none bg-transparent px-3 pt-2 text-sm leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3)" /><div class="absolute bottom-2 right-2"><MicButton @transcript="(t) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div></div>
          <div class="flex min-h-[24px] shrink-0 flex-wrap items-center gap-1.5"><span class="ml-auto shrink-0 leading-relaxed x-aux" :class="{ 'text-red-400': promptOver }">{{ counterText }}</span></div>
          <div class="flex shrink-0 flex-col gap-0 pt-3">
            <div class="flex shrink-0 flex-wrap items-center gap-1.5">
              <XButton variant="outline" class="h-8 w-[82px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)" v-if="spec.draft" :class="{ 'toggle-active': draftOn }" @click="toggleDraft">Draft</XButton>
              <SelectMenu v-model="quality" aria-label="품질" :options="qualities"><template #default="{ selected }"><XButton variant="outline" class="h-8 w-[65px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">{{ draftOn && spec.draft ? quality : selected.label + ' ▾' }}<Lock v-if="draftOn && spec.draft" :size="18" :stroke-width="2" class="size-[18px] shrink-0" /></XButton></template></SelectMenu>
              <SelectMenu v-model="ratio" aria-label="비율" :options="ratios"><template #default="{ selected }"><XButton variant="outline" class="h-8 w-[53px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-model="duration" aria-label="길이" :options="durations"><template #default="{ selected }"><XButton variant="outline" class="h-8 w-[52px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">{{ duration ? selected.label + ' ▾' : '길이 ▾' }}</XButton></template></SelectMenu>
              <SegmentControl :model-value="sound" aria-label="소리" size="sm" class="w-[156px] shrink-0" :options="soundOptions" @update:model-value="sound = $event" />
            </div>
            
            <div class="flex h-[57px] shrink-0 items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">저장 위치</p><p class="min-w-0 flex-1 leading-relaxed x-aux font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
            <div class="flex h-[57px] shrink-0 flex-col justify-center gap-1"><div class="flex items-center gap-1.5"><p class="min-w-0 truncate leading-relaxed x-aux">{{ summaryText }}</p><XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" v-if="!duration" @click="duration = String(recommendedDuration)">{{ recommendedDuration }}초 추천</XButton></div><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">{{ draftFinalText }}</p></div>
            <XButton as="a" href="#screen-14" class="mt-2 h-11 w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold">{{ ctaText }}</XButton>
            <CommunityShareButton device="pc" wide class="mt-2" :prompt="prompt" />
            
            <div class="flex h-[32px] shrink-0 items-center justify-between"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux"><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">개인 지갑 잔액 <XCreditBadge variant="amount" /></p></div>
          </div>
        </div>
        <div class="w-[10px] shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>
        <div class="flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto pr-1">
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">생성 기록 · 5개</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">레퍼런스 크기</p><span class="ml-auto flex shrink-0 items-center gap-1"><XButton variant="outline" class="h-8 w-[32px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)" aria-label="기록 글자 작게">A−</XButton><XButton variant="outline" class="h-8 w-[32px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)" aria-label="기록 글자 크게">A+</XButton></span></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="추가"><Plus :size="12" /></XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기"><Maximize2 :size="12" /></XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">1080p 최종</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">G1 파트1 4차 — 잘못 탄 가족</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">확인 · 진행 중 · FINAL · 1080p</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">Ref-to-video</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">10,214자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">11월 10일 14:02 시작 · 1분 48초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, wrong seats, 8 seconds, one har</p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">is the house and driveway,</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the rear seat with the baby car seat,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the car interior seen from the passenger seat,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-14" variant="outline" class="min-h-8 h-auto py-1 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image5</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat and the pacifier. Characters.</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the son,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image7</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image8</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">1080p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:08</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <p class="w-full leading-relaxed x-aux">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
          <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
          <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
          <CommunityShareButton device="pc" />
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="추가"><Plus :size="12" /></XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기"><Maximize2 :size="12" /></XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">G2 파트2 바깥 4차</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">Ref-to-video</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">11월 10일 13:51 시작 · 2분 05초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the son,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-14" variant="outline" class="min-h-9 h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:10</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <p class="w-full leading-relaxed x-aux">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
          <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
          <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
          <CommunityShareButton device="pc" />
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기하고 크게 보기"><Star :size="12" fill="currentColor" /> <Maximize2 :size="12" /></XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내 1차</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">Ref-to-video</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">10,207자</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">11월 10일 14:11 시작 · 실패</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux"><TriangleAlert :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>생성 실패 · 서버 오류</span></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed italic">실패</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed italic">→</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux italic">돌려주는 중</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed italic">→</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux italic">돌려받음 · 205 크레딧</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">사용 내역에 + 로 남아요</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-13" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-13" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">다른 모델로 시도 (Kling 4.0)</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-14" variant="outline" class="min-h-9 h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:05</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
          <XButton as="a" href="#screen-35" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 생성 8초 1,808cr</XButton>
          <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
          <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
          <CommunityShareButton device="pc" />
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보고 추가"><Maximize2 :size="12" /> <Plus :size="12" /></XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">Ref-to-video</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">10,207자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">11월 10일 14:20 시작 · 1분 12초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-14" variant="outline" class="min-h-9 h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:05</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 1,130 크레딧</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux italic">1080p 전환 가능 · 14일 보관 · D-11</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
          <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
          <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
          <CommunityShareButton device="pc" />
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기"><Maximize2 :size="12" /></XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="추가"><Plus :size="12" /></XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-base) font-semibold leading-snug">G2 파트2 바깥 3차</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">Ref-to-video</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">·</p><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">11월 9일 13:51 시작 · 2분 05초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the son,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-14" variant="outline" class="min-h-9 h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:10</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 2,260 크레딧</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux italic">1080p 전환 가능 · 14일 보관 · D-10</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] leading-relaxed x-aux">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
          <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
          <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
          <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
          <CommunityShareButton device="pc" />
        </div>
        </div>
      </div>
    </div>
  </div>
  </div>
  <ReferenceLightbox v-model="lightboxIndex" :items="refItems" />
  </template>
  <template v-else-if="device === 'pc' && state === 'ready'">
  <XHeader device="pc" variant="plain" class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6" @click="onHeaderMenuClick">
    <a href="#screen-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-menu="studio">스튜디오 ▾</XButton><div v-show="openMenu === 'studio'" data-menu-panel class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-menu="image">이미지 ▾</XButton><div v-show="openMenu === 'image'" data-menu-panel class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" data-menu="video">영상 ▾</XButton><div v-show="openMenu === 'video'" data-menu-panel class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-13" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">영상 생성</a><a href="#screen-16" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">립싱크</a></div></div>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    
    <div class="flex-1" />
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="18" :stroke-width="2" class="size-[18px] shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <div class="flex" style="height:830px" @click="onSidebarToggle">
  <aside v-show="!sidebarCollapsed" class="flex w-[206px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-[33px] shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">홈</p>
    <XButton as="a" href="#screen-03" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
    <XButton as="a" href="#screen-18" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
    <XButton as="a" href="#screen-06" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
    <XButton as="a" href="#screen-09" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
    <XButton as="a" href="#screen-41" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-42" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
    <XButton as="a" href="#screen-10" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
    <XButton as="a" href="#screen-13" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-16" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-17" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
    <XButton variant="ghost" class="mt-auto h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)" data-sidebar-toggle>« 메뉴 접기</XButton>
  </aside>
  <button v-show="sidebarCollapsed" data-sidebar-toggle aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="flex min-h-0 flex-1 gap-1 px-6 pt-6 pb-4">
    <div class="flex w-[520px] shrink-0 flex-col gap-0 overflow-y-auto pr-1">
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모델</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <SelectMenu v-model="videoModel" searchable aria-label="모델" :options="videoModels"><template #default="{ selected }"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text) min-w-0 max-w-full truncate"><span>{{ selected.label }}</span><span class="shrink-0"> · </span><span class="min-w-0 truncate">{{ spec.desc }}</span></XButton></template></SelectMenu>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed">{{ spec.guide }}</p></div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate leading-relaxed x-aux">{{ spec.refNote }}</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">만들기 / 영상 생성</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모드</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><h2 class="text-(length:--x-text-2xl) font-bold leading-tight tracking-[-0.02em]">영상 생성</h2></div>
      <div class="flex shrink-0 flex-col gap-0" role="radiogroup" aria-label="모드" @click="onModeClick">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
      </div>
      <button type="button" role="radio" :aria-checked="mode === 'reference'" v-if="modeEnabled('reference')" class="flex shrink-0 cursor-pointer flex-col items-center gap-1 rounded-lg" :class="{ 'toggle-active': mode === 'reference' }" data-mode="reference"><span class="block rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:91px;height:66px"></span><span class="w-[91px] text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</span></button>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" role="radio" :aria-checked="mode === 'edit'" v-if="modeEnabled('edit')" data-mode="extend" :class="{ 'toggle-active': mode === 'edit' }">Video edit</XButton>
        <XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" role="radio" :aria-checked="mode === 'extend'" v-if="modeEnabled('extend')" data-mode="extend" :class="{ 'toggle-active': mode === 'extend' }">Video extend</XButton>
        <XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" role="radio" :aria-checked="mode === 'firstlast'" v-if="modeEnabled('firstlast')" data-mode="extend" :class="{ 'toggle-active': mode === 'firstlast' }">First/last frame</XButton>
        <XButton v-if="spec.ref" as="a" href="#screen-19" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
      </div>
      </div>
      <div @click="onVidSlotClick">
      <p v-if="mode === 'reference'" class="py-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 유무로 자동 판정돼요 — 없으면 텍스트만으로, 넣으면 참조해서 만들어요.</p>
      <div v-if="mode === 'edit' || mode === 'extend'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">원본 영상 <span class="text-(length:--x-text-xs) text-(--x-text-3)">필수{{ mode === 'edit' && spec.id.startsWith('seedance') ? ' · 정확히 1개' : '' }}</span></p>
        <button type="button" class="flex h-11 w-[150px] shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="sourceFilled" data-vid-slot="source">{{ sourceFilled ? '원본 영상 · 넣음 (눌러서 빼기)' : '+ 원본 영상 넣기' }}</button>
        <p class="text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ mode === 'edit' ? '원본 영상을 고쳐서 새로 만들어요.' : '원본 영상 뒤를 이어서 만들어요.' }}</p>
      </div>
      <div v-if="mode === 'firstlast'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">프레임</p>
        <div class="flex gap-2">
          <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.first" data-vid-slot="first"><span class="font-semibold">First frame</span><span>{{ frameFilledPc.first ? '넣음' : '+ 넣기' }}</span></button>
          <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.last" data-vid-slot="last"><span class="font-semibold">Last frame</span><span>{{ frameFilledPc.last ? '넣음' : '+ 넣기' }}</span></button>
        </div>
      </div>
      </div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">레퍼런스 입력</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ spec.ref ? '0 / ' + spec.ref.image + '장' : '참조 없음' }}</p></div>
      <LibraryReferencePanel v-if="spec.ref" target="video" compact :accept="['image','character','background','video','audio']" :limit="spec.ref?.total || spec.ref?.image || 0" class="my-2" />
      <XCard v-if="spec.ref" class="w-full shrink-0 gap-2 p-5"><div class="flex flex-wrap items-center gap-1.5"><span class="text-(length:--x-text-xl) font-semibold leading-tight">→</span></div></XCard>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><div v-for="(slot, i) in refSlots" :key="slot.id" v-bind="refReorder.bind(slot, i)" tabindex="0" :aria-label="`@Image${i + 1} 슬롯, 전체 ${refSlots.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="flex items-center gap-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" ><span data-ref-handle aria-hidden="true" class="ref-chip-handle flex h-8 w-5 shrink-0 items-center justify-center text-(--x-text-dim)"><GripVertical :size="13" /></span><XReferenceSlot :label="`@Image${i + 1}`" hint="이미지 넣기" /><button type="button" data-ref-nodrag class="flex h-9 w-[28px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-transparent text-(--x-text)" :aria-label="`@Image${i + 1} 크게 보기`" @click="lightboxIndex = i"><Maximize2 :size="12" /></button></div><span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span></div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed font-semibold">필수</p></div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. <span>슬롯을 끌어서 순서를 바꿀 수 있어요.</span></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">13px</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="relative"><textarea v-model="prompt" :placeholder="spec.placeholder" aria-label="프롬프트" class="h-[104px] w-full resize-none rounded-lg border border-(--x-border) bg-white/[0.03] px-3 pb-14 pt-2 text-sm leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3)" /><div class="absolute bottom-2 right-2"><MicButton @transcript="(t) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div></div>
      <div class="mt-2 flex flex-wrap items-center gap-3"><p class="min-w-0 flex-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p><span class="ml-auto shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)" :class="{ 'text-red-400': promptOver }">{{ counterText }}</span></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" v-if="spec.draft" :class="{ 'toggle-active': draftOn }" @click="toggleDraft">Draft</XButton>
        <SelectMenu v-model="quality" aria-label="품질" :options="qualities"><template #default="{ selected }"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ draftOn && spec.draft ? quality : selected.label + ' ▾' }}<Lock v-if="draftOn && spec.draft" :size="18" :stroke-width="2" class="size-[18px] shrink-0" /></XButton></template></SelectMenu>
        <SelectMenu v-model="ratio" aria-label="비율" :options="ratios"><template #default="{ selected }"><XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
        <SelectMenu v-model="duration" aria-label="길이" :options="durations"><template #default="{ selected }"><XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ duration ? selected.label + ' ▾' : '길이 ▾' }}</XButton></template></SelectMenu>
        <SegmentControl :model-value="sound" aria-label="소리" size="sm" class="w-[156px] shrink-0" :options="soundOptions" @update:model-value="sound = $event" />
        <p v-if="spec.audio !== 'toggle'" class="basis-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ spec.audio === 'always' ? '이 모델은 소리가 항상 함께 생성돼요' : '이 모델은 소리를 만들지 않아요' }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-19" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">추가하러 가기 →</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed">✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 @Image1, @Image2, @Ima</p>
      <div v-if="spec.draft" class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ summaryText }}</p></div>
      <XCard class="w-full shrink-0 gap-2 p-5"><div class="flex flex-wrap items-center gap-1.5"><span class="text-sm leading-relaxed">{{ ctaText }}</span></div></XCard>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:482px;height:46px"></div><span class="w-[482px] text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ draftFinalText }}</span></div>
      
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:482px;height:46px"></div><span class="w-[482px] text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></span></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">개인 지갑 잔액 <XCreditBadge variant="amount" /></p></div>
    </div>
    <div class="w-[10px] shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>
    <div class="flex w-[638px] shrink-0 flex-col gap-3 overflow-y-auto pr-1">
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">생성 기록 · 5개</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 크기</p></div>
      <LazyResultVideoPlayer :poster="resultPoster" class="aspect-video w-full shrink-0 rounded-(--x-radius-lg) border border-(--x-border)" />
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">1080p 최종</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">G1 파트1 4차 — 잘못 탄 가족</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,214자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:02 시작 · 1분 48초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, wrong seats, 8 seconds, one har</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-xs leading-relaxed">is the house and driveway,</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the rear seat with the baby car seat,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the car interior seen from the passenger seat,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image5</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat and the pacifier. Characters.</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image7</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image8</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">1080p</p><p class="shrink-0 text-xs leading-relaxed">0:08</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">G2 파트2 바깥 4차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 13:51 시작 · 2분 05초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:10</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기 · 크게 보기" title="즐겨찾기 · 크게 보기"><Star :size="12" fill="currentColor" /> <Maximize2 :size="12" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내 1차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,207자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:11 시작 · 실패</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><TriangleAlert :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>생성 실패 · 서버 오류</span></p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed italic">실패</p><p class="shrink-0 text-xs leading-relaxed italic">→</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">돌려주는 중</p><p class="shrink-0 text-xs leading-relaxed italic">→</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">돌려받음 · 205 크레딧</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">사용 내역에 + 로 남아요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
        <XButton as="a" href="#screen-13" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">다른 모델로 시도 (Kling 4.0)</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:05</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
        <XButton as="a" href="#screen-35" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 생성 8초 1,808cr</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기 · 레퍼런스로 추가" title="크게 보기 · 레퍼런스로 추가"><Maximize2 :size="12" /> <Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,207자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:20 시작 · 1분 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:05</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 1,130 크레딧</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · 14일 보관 · D-11</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G2 파트2 바깥 3차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 9일 13:51 시작 · 2분 05초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:10</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 2,260 크레딧</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · 14일 보관 · D-10</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
    </div>
  </div>
  </div>
  <ReferenceLightbox v-model="lightboxIndex" :items="refItems" />
  </template>
  <template v-else-if="device === 'pc' && state === 'org-hold'">
  <XHeader device="pc" variant="plain" class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6">
    <a href="#screen-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="studioOpen = !studioOpen">스튜디오 ▾</XButton><div v-show="studioOpen" @click="studioOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="imageOpen = !imageOpen">이미지 ▾</XButton><div v-show="imageOpen" @click="imageOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="videoOpen = !videoOpen">영상 ▾</XButton><div v-show="videoOpen" @click="videoOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-13" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">영상 생성</a><a href="#screen-16" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">립싱크</a></div></div>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap w-9 px-0 justify-center text-(length:--x-text-sm) text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
    
    <div class="flex-1" />
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <div class="flex" style="height:830px">
  <aside v-show="!sidebarCollapsed" class="flex w-[206px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-[33px] shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">홈</p>
    <XButton as="a" href="#screen-03" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
    <XButton as="a" href="#screen-18" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
    <XButton as="a" href="#screen-06" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
    <XButton as="a" href="#screen-09" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
    <XButton as="a" href="#screen-41" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-42" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
    <XButton as="a" href="#screen-10" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
    <XButton as="a" href="#screen-13" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-16" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-17" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
    <XButton variant="ghost" class="mt-auto h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)" @click="sidebarCollapsed = !sidebarCollapsed">« 메뉴 접기</XButton>
  </aside>
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="flex min-h-0 flex-1 gap-1 px-6 pt-6 pb-4">
    <div class="flex w-[520px] shrink-0 flex-col gap-0 overflow-y-auto pr-1">
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모델</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Seedance 2.5 · 최대 30초 · 1080p</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Video edit</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Video extend</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">First/last frame</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">· 480p~1080p</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">· 4~30초</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">· 초안 지원</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모드</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
      </div>
      <div class="flex shrink-0 cursor-pointer flex-col items-center gap-1" @click="mode = 'reference'"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:91px;height:66px"></div><span class="w-[91px] text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</span></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="mode = 'edit'" :class="{ 'toggle-active': mode === 'edit' }">Video edit</XButton>
        <XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="mode = 'extend'" :class="{ 'toggle-active': mode === 'extend' }">Video extend</XButton>
        <XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="mode = 'firstlast'" :class="{ 'toggle-active': mode === 'firstlast' }">First/last frame</XButton>
        
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">만들기 / 영상 생성</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><h2 class="text-(length:--x-text-2xl) font-bold leading-tight tracking-[-0.02em]">영상 생성</h2></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-19" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
      </div>
      <div @click="onVidSlotClick">
      <p v-if="mode === 'reference'" class="py-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 유무로 자동 판정돼요 — 없으면 텍스트만으로, 넣으면 참조해서 만들어요.</p>
      <div v-if="mode === 'edit' || mode === 'extend'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">원본 영상 <span class="text-(length:--x-text-xs) text-(--x-text-3)">필수{{ mode === 'edit' && spec.id.startsWith('seedance') ? ' · 정확히 1개' : '' }}</span></p>
        <button type="button" class="flex h-11 w-[150px] shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="sourceFilled" data-vid-slot="source">{{ sourceFilled ? '원본 영상 · 넣음 (눌러서 빼기)' : '+ 원본 영상 넣기' }}</button>
        <p class="text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ mode === 'edit' ? '원본 영상을 고쳐서 새로 만들어요.' : '원본 영상 뒤를 이어서 만들어요.' }}</p>
      </div>
      <div v-if="mode === 'firstlast'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">프레임</p>
        <div class="flex gap-2">
          <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.first" data-vid-slot="first"><span class="font-semibold">First frame</span><span>{{ frameFilledPc.first ? '넣음' : '+ 넣기' }}</span></button>
          <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.last" data-vid-slot="last"><span class="font-semibold">Last frame</span><span>{{ frameFilledPc.last ? '넣음' : '+ 넣기' }}</span></button>
        </div>
      </div>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">레퍼런스 입력</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">0 / 30장</p></div>
      <XCard class="w-full shrink-0 gap-2 p-5"><div class="flex flex-wrap items-center gap-1.5"><span class="text-(length:--x-text-xl) font-semibold leading-tight">→</span></div></XCard>
      <div class="flex flex-wrap items-center gap-1.5"><XButton as="a" href="#screen-19" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">+ @Image1</XButton></div>
      <div class="flex flex-wrap items-center gap-1.5"><XReferenceSlot label="@Image2" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image3" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image4" hint="이미지 넣기" class="w-[124px]" /></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed font-semibold">필수</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">13px</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Draft</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p<Lock :size="13" aria-hidden="true" class="shrink-0" /></XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">16:9 ▾</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">5초 ▾</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Volume2 :size="15" aria-hidden="true" class="shrink-0" />소리 켬</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-21" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">결제 수정하기 →</XButton>
        <XButton as="a" href="#screen-19" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">추가하러 가기 →</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed">✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 @Image1, @Image2, @Ima</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안 · 1일 간격 3회 재시도 후 15일 보류</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안 · 소유자만 수정할 수 있어요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Draft · 5초 · 480p · 예상 차감</p><p class="shrink-0 text-xs leading-relaxed">205</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">크레딧</p></div>
      <XCard class="w-full shrink-0 gap-2 p-5"><div class="flex flex-wrap items-center gap-1.5"><span class="text-xs leading-relaxed">조직 결제 보류 중</span></div></XCard>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:482px;height:46px"></div><span class="w-[482px] text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">1080p 최종은 결과 카드에서 따로 · 1,130 크레딧</span></div>
      
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:482px;height:46px"></div><span class="w-[482px] text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><Bell :size="14" aria-hidden="true" class="shrink-0 mr-1" />끝나면 알림</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">개인 지갑 잔액 <XCreditBadge variant="amount" /></p></div>
    </div>
    <div class="w-[10px] shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>
    <div class="flex w-[638px] shrink-0 flex-col gap-3 overflow-y-auto pr-1">
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">생성 기록 · 5개</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 크기</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">1080p 최종</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">G1 파트1 4차 — 잘못 탄 가족</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,214자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:02 시작 · 1분 48초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, wrong seats, 8 seconds, one har</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-xs leading-relaxed">is the house and driveway,</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the rear seat with the baby car seat,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the car interior seen from the passenger seat,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image5</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat and the pacifier. Characters.</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image7</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image8</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">1080p</p><p class="shrink-0 text-xs leading-relaxed">0:08</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">G2 파트2 바깥 4차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 13:51 시작 · 2분 05초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:10</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기 · 크게 보기" title="즐겨찾기 · 크게 보기"><Star :size="12" fill="currentColor" /> <Maximize2 :size="12" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내 1차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,207자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:11 시작 · 실패</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><TriangleAlert :size="15" aria-hidden="true" class="shrink-0 mr-1 text-(--x-brand)" />생성 실패 · 서버 오류</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed italic">실패</p><p class="shrink-0 text-xs leading-relaxed italic">→</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">돌려주는 중</p><p class="shrink-0 text-xs leading-relaxed italic">→</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">돌려받음 · 205 크레딧</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">사용 내역에 + 로 남아요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-13" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">다른 모델로 시도 (Kling 4.0)</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:05</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기 · 레퍼런스로 추가" title="크게 보기 · 레퍼런스로 추가"><Maximize2 :size="12" /> <Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,207자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:20 시작 · 1분 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:05</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 1,130 크레딧</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · D-11</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G2 파트2 바깥 3차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 9일 13:51 시작 · 2분 05초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:10</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 2,260 크레딧</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · D-10</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
    </div>
  </div>
  </div>
  </template>
  <template v-else-if="device === 'pc'">
<XHeader device="pc" class="h-16 shrink-0 gap-2">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <XButton as="a" href="#screen-06" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-10" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-13" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">영상 ▾</XButton>
    <a href="#screen-17" class="contents"><span class="shrink-0 whitespace-nowrap px-1 text-xs text-(--x-text)">오디오</span></a>
    <a href="#screen-22" class="contents"><span class="shrink-0 whitespace-nowrap px-1 text-xs text-(--x-text)">커뮤니티</span></a>
    
    <div class="ml-auto flex shrink-0 items-center gap-2">
      <div class="flex shrink-0 items-center gap-2">
      <a href="#screen-45" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</span></a>
      <a href="#screen-20" class="contents"><span class="whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">요금</span></a>
      <a href="#screen-43" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</span></a>
    <a href="#screen-46" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</span></a>
      </div>
      <XButton as="a" :href="cfg.selfHref" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
      <XButton as="a" href="#screen-18" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">프로젝트 29</XButton>
      <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">새 소식</XButton>
      <a href="#screen-20" class="contents"><span class="whitespace-nowrap text-sm text-(--x-text)">{{ cfg.creditLabel }}</span></a>
      <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</span></a>
    </div>
  </XHeader>
  <div class="flex h-[830px]">
<aside class="flex w-[206px] shrink-0 flex-col gap-0.5 overflow-hidden border-r border-(--x-border) bg-(--x-panel) px-2.5 py-2.5">
    <span class="px-2 pt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</span>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">홈</span>
    <XButton as="a" href="#screen-03" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">홈</XButton>
    <XButton as="a" href="#screen-18" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">프로젝트<span class="ml-auto text-xs text-(--x-text-3)">29</span></XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</span>
    <XButton as="a" href="#screen-06" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">어떻게 시작할까요?</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</span>
    <XButton as="a" href="#screen-09" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">Turn</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">보드</span>
    <XButton as="a" href="#screen-41" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">Flex Board</XButton>
    <XButton as="a" href="#screen-42" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">Blocking Board</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">이미지</span>
    <XButton as="a" href="#screen-10" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">이미지 생성</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">배경 지우기</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">옷 바꾸기</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">영상</span>
    <XButton as="a" href="#screen-13" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border bg-white/[0.03]">영상 생성</XButton>
    <XButton as="a" href="#screen-16" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">립싱크</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</span>
    <XButton as="a" href="#screen-17" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">커뮤니티</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">전체 도구 보기</XButton>
    <div class="mt-auto pt-2">
    <XButton as="a" :href="cfg.selfHref" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">« 메뉴 접기</XButton>
    </div>
  </aside>
    <main class="flex min-w-0 flex-1 flex-col overflow-hidden px-6 pt-6">
      <p class="text-(length:--x-text-xs) text-(--x-text-3)">영상 / 영상 생성</p>
      <h1 class="mt-2 text-xl font-medium text-(--x-text)">영상 생성</h1>
      <div class="mt-4 flex gap-5">
<div class="flex w-[520px] shrink-0 flex-col overflow-hidden px-5 pt-5">
      <p class="text-sm text-(--x-text)">모델 · Seedance 2.5</p>
      <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Ref-to-video · 최대 30초 · 1080p</p>
      <div class="mt-4 border-t border-(--x-border)"></div>
      <div class="mt-4 flex items-center justify-between">
        <span class="text-xs text-(--x-text)">레퍼런스 입력</span>
        <span class="text-(length:--x-text-xs) text-(--x-text-3)">3 / 30장</span>
      </div>
      <div class="mt-2 flex items-start gap-2.5">
        <div class="flex h-[96px] w-[113px] shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-(length:--x-text-sm) text-(--x-text)">@Image1</div>
        <div class="flex h-[96px] w-[113px] shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-(length:--x-text-sm) text-(--x-text)">@Image2</div>
        <div class="flex h-[96px] w-[113px] shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-(length:--x-text-sm) text-(--x-text)">@Image3</div>
        <div class="flex h-[74px] w-[113px] shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-(--x-card) text-sm text-(--x-text)">+ @Image4</div>
      </div>
      <p class="mt-4 text-(length:--x-text-sm) text-(--x-text)">프롬프트</p>
      <div class="mt-2 rounded-lg border border-(--x-border) bg-(--x-card) p-3">
        <p class="text-(length:--x-text-sm) leading-relaxed text-(--x-text)">화창한 아침, 가족이 집을 나와 SUV로 걸어간다. @Image1의 집과 @Image2의 차 실내를 이어서 보여 준다. 자연광을 유지하고 카메라는 고정한다.</p>
      </div>
      <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">작성한 프롬프트와 참조는 자동으로 저장돼요.</p>
      <div class="mt-4 flex flex-wrap gap-1.5">
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-xs) text-(--x-text)">Draft</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-sm) text-(--x-text)">480p</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-sm) text-(--x-text)">16:9</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-xs text-(--x-text)">5초</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-xs) text-(--x-text)">소리 켬</span>
      </div>
      <p class="mt-4 pl-3 text-(length:--x-text-xs) text-(--x-text)">생성 전 점검</p>
      <p class="mt-1 pl-3 text-sm text-(--x-text)">필수 참조 이미지와 영상 길이가 설정됐어요.</p>
      <div class="mt-4 border-t border-(--x-border)"></div>
      <p class="mt-4 text-(length:--x-text-xs) text-(--x-text-3)">저장 위치 · 개인 라이브러리 자동 저장 · 프로젝트 미연결</p>
      <div class="mt-4"><XButton as="a" :href="cfg.ctaHref" :variant="cfg.ctaVariant" :class="cfg.ctaClass">{{ cfg.ctaLabel }}</XButton></div>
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
      <div class="mt-2 flex h-[268px] flex-col items-center text-center">
        <!-- Figma 상태 아이콘 44×44 자리 (에셋 없음) -->
        <div class="h-[109px] w-[44px] shrink-0"></div>
        <p class="mt-4 text-(length:--x-text-xl) text-(--x-text)">{{ cfg.heading }}</p>
        <p :class="cfg.pcDescClass">{{ cfg.desc }}</p>
      </div>
      <div class="mt-2">
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">480p 초안 · 5초 · 16:9</p>
        <p class="mt-1 text-sm text-(--x-text-3)">화면을 나가도 프로젝트의 생성 기록에서 상태를 확인할 수 있어요.</p>
      </div>
    </XCard>
        </div>
</template>
<template v-else-if="state === 'credit-short'">        <div class="mt-3">
<XCard class="gap-0 p-3">
      <div class="flex items-center justify-between gap-3">
        <p class="text-xs text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p>
        <XChip class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) bg-white/[0.03] text-(--x-text-3)">480p 초안</XChip>
      </div>
      <div class="mt-3 flex items-start gap-4">
        <!-- Figma 초안 미리보기 썸네일 150×104 자리 (이미지 에셋 없음) -->
        <div class="h-[104px] w-[150px] shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div class="min-w-0 flex-1 pt-2">
          <p class="text-(length:--x-text-xs) text-(--x-text)">초안은 계속 볼 수 있어요</p>
          <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · 8초 · 16:9</p>
          <div class="mt-2">
            <XButton as="a" href="#screen-39" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)">초안 보기</XButton>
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
            <XButton as="a" href="#screen-20" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap">크레딧 구매</XButton>
            <XButton as="a" href="#screen-35" class="h-10 whitespace-nowrap">1080p 최종 만들기</XButton>
          </div>
        </XCard>
</template>
<template v-else-if="state === 'completed' || state === 'delete-confirm'">        <div class="mt-3 flex flex-col gap-3">
<XCard class="gap-0 p-3">
      <div class="flex items-center gap-4">
        <!-- Figma 완료 썸네일 128×72 자리 (이미지 에셋 없음) -->
        <div class="h-[72px] w-[128px] shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div class="min-w-0 flex-1">
          <p class="text-xs text-(--x-text)">G1 파트1 — SUV 앞 장면</p>
          <p class="mt-1 text-(length:--x-text-sm) text-(--x-text)">480p 초안 · 5초 · 16:9</p>
        </div>
        <XChip active class="inline-flex h-[30px] shrink-0 items-center border-(--x-brand) px-2 text-(length:--x-text-xs)">생성 완료</XChip>
      </div>
    </XCard>
<XCard class="gap-0 p-3">
      <div class="flex items-center justify-between gap-3">
        <p class="text-xs text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p>
        <XChip class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) bg-white/[0.03] text-(--x-text-3)">1080p 최종</XChip>
      </div>
      <div class="mt-3 flex items-start gap-4">
        <!-- Figma 최종 미리보기 썸네일 150×104 자리 (이미지 에셋 없음) -->
        <div class="h-[104px] w-[150px] shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div class="min-w-0 flex-1 pt-2">
          <p class="text-xs text-(--x-text)">최종 영상</p>
          <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · 8초 · 16:9</p>
          <div class="mt-2 flex items-center gap-2">
            <XButton as="a" href="#screen-39" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)">영상 보기</XButton>
            <XButton :as="cfg.deleteAs" :href="cfg.deleteHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap px-3 text-(length:--x-text-sm)" @click="onDeleteClick">삭제</XButton>
          </div>
        </div>
      </div>
    </XCard>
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
        <div class="h-[72px] w-[128px] shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div class="min-w-0 flex-1">
          <p class="text-xs text-(--x-text)">G1 파트1 — SUV 앞 장면</p>
          <p class="mt-1 text-(length:--x-text-sm) text-(--x-text)">480p 초안 · 5초 · 16:9</p>
        </div>
        <XChip active class="inline-flex h-[30px] shrink-0 items-center border-(--x-brand) px-2 text-(length:--x-text-xs)">생성 완료</XChip>
      </div>
    </XCard>
        </div>
</template>      </div>
      </div>
    </main>
  </div>
<template v-if="state === 'delete-confirm'"><XModal v-show="showDelete" class="z-10" @close="showDelete = false">
    <XCard role="dialog" aria-modal="true" aria-label="이 영상을 삭제할까요?" class="x-modal w-[420px] gap-4 p-5">
      <CardHeader class="gap-1 px-0">
        <CardTitle class="text-(length:--x-text-xl) text-(--x-text)">이 영상을 삭제할까요?</CardTitle>
        <CardDescription class="text-(length:--x-text-sm) text-(--x-text-3)">선택한 영상이 생성 기록에서 삭제돼요.</CardDescription>
      </CardHeader>
      <CardContent class="flex h-[72px] items-center gap-3 px-0">
        <!-- Figma 삭제 대상 미리보기 88×50 자리 (썸네일 에셋 없음) -->
        <div class="h-[50px] w-[88px] shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div>
          <p class="text-(length:--x-text-sm) text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p>
          <p class="mt-1 text-(length:--x-text-sm) text-(--x-text-3)">1080p 최종 · 8초 · 16:9</p>
        </div>
      </CardContent>
      <CardFooter class="justify-end gap-2 px-0">
        <XButton variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap" @click="showDelete = false">취소</XButton>
        <XButton as="a" href="#screen-40" variant="destructive" class="h-10 whitespace-nowrap" @click="showDelete = false">영상 삭제</XButton>
      </CardFooter>
    </XCard>
  </XModal></template>
  </template>
  <template v-else-if="device === 'ta' && state === 'no-duration'">

  <XHeader device="ta" variant="plain" class="flex h-[56px] shrink-0 items-center gap-1.5 border-b border-(--x-border) px-8">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <details class="relative shrink-0">
      <summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)"><Menu :size="14" /></summary>
      <div class="absolute left-0 top-[40px] z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-lg border border-(--x-border) bg-(--x-card) p-2 shadow-xl">
        <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="mb-2 h-8 w-full shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">홈</p>
        <XButton as="a" href="#screen-ta-03" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
        <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">스튜디오</p>
        <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">인물·공간 준비</p>
        <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">보드</p>
        <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
        <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">이미지</p>
        <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">영상</p>
        <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
        <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">오디오 · 커뮤니티</p>
        <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
        <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
      </div>
    </details>
    <div class="flex-1" />
    
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-ta-05" class="contents"><div class="flex size-8 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-45" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-ta-20" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-ta-43" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-ta-46" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <XButton as="a" href="#screen-ta-04" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Compass :size="18" :stroke-width="2" class="size-[18px] shrink-0" />페이지 네비게이션</XButton>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="18" :stroke-width="2" class="size-[18px] shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="flex min-h-0 flex-1">

  <aside v-show="!sidebarCollapsed" class="flex w-[148px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-[33px] shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-(length:--x-text-xs) text-(--x-text-3)">홈</p>
    <XButton as="a" href="#screen-ta-03" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
    <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
    <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
    <XButton variant="ghost" class="mt-auto h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)" @click="sidebarCollapsed = !sidebarCollapsed">« 메뉴 접기</XButton>
  </aside>
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
    <div class="min-w-0 flex-1 overflow-y-auto px-4 pt-4 pb-4">
      <p class="flex h-[29px] min-w-0 [overflow-wrap:anywhere] items-center text-(length:--x-text-sm) leading-[20px]">만들기 / 영상 생성</p>
      <h2 class="flex h-[42px] shrink-0 items-center text-(length:--x-text-2xl) font-semibold leading-[36px]">영상 생성</h2>
      <div class="flex gap-2">

        <div class="flex w-[328px] shrink-0 flex-col gap-0">
          <div class="flex h-[28px] shrink-0 items-center"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">모델</p></div>
          <div class="flex h-[40px] shrink-0 items-center"><SelectMenu v-model="videoModel" searchable aria-label="모델" :options="videoModels"><template #default="{ selected }"><XButton variant="outline" class="h-10 w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text) min-w-0 max-w-full truncate"><span>{{ selected.label }}</span><span class="shrink-0"> · </span><span class="min-w-0 truncate">{{ spec.desc }}</span></XButton></template></SelectMenu></div>
          <div class="flex shrink-0 flex-col justify-center gap-0 py-1">
            <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed">{{ spec.guide }}</p></div>
            <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate leading-relaxed x-aux">{{ spec.refNote }}</p></div>
          </div>
          <div class="flex h-[42px] shrink-0 items-center justify-between"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">모드</p><XButton as="a" href="#screen-ta-24" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton></div>
          <div class="grid shrink-0 grid-cols-3 gap-1.5" role="radiogroup" aria-label="모드">
            <XButton variant="outline" class="flex h-11 w-full shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'reference'" v-if="modeEnabled('reference')" @click="mode = 'reference'" :class="{ 'toggle-active': mode === 'reference' }">Ref-to-video</XButton>
            <XButton variant="outline" class="flex h-11 w-full shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'edit'" v-if="modeEnabled('edit')" @click="mode = 'edit'" :class="{ 'toggle-active': mode === 'edit' }">Video edit</XButton>
            <XButton variant="outline" class="flex h-11 w-full shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'extend'" v-if="modeEnabled('extend')" @click="mode = 'extend'" :class="{ 'toggle-active': mode === 'extend' }">Video extend</XButton>
            <XButton variant="outline" class="flex h-11 w-full shrink-0 flex-col items-center justify-center whitespace-normal px-1 text-center text-(length:--x-text-sm) leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'firstlast'" v-if="modeEnabled('firstlast')" @click="mode = 'firstlast'" :class="{ 'toggle-active': mode === 'firstlast' }">First/last frame</XButton>
          </div>
          <div @click="onVidSlotClick">
          <p v-if="mode === 'reference'" class="py-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 유무로 자동 판정돼요 — 없으면 텍스트만으로, 넣으면 참조해서 만들어요.</p>
          <div v-if="mode === 'edit' || mode === 'extend'" class="flex shrink-0 flex-col gap-1.5 py-1">
            <p class="text-(length:--x-text-sm) leading-relaxed">원본 영상 <span class="text-(length:--x-text-xs) text-(--x-text-3)">필수{{ mode === 'edit' && spec.id.startsWith('seedance') ? ' · 정확히 1개' : '' }}</span></p>
            <button type="button" class="flex h-11 w-[150px] shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="sourceFilled" data-vid-slot="source">{{ sourceFilled ? '원본 영상 · 넣음 (눌러서 빼기)' : '+ 원본 영상 넣기' }}</button>
            <p class="text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ mode === 'edit' ? '원본 영상을 고쳐서 새로 만들어요.' : '원본 영상 뒤를 이어서 만들어요.' }}</p>
          </div>
          <div v-if="mode === 'firstlast'" class="flex shrink-0 flex-col gap-1.5 py-1">
            <p class="text-(length:--x-text-sm) leading-relaxed">프레임</p>
            <div class="flex gap-2">
              <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.first" data-vid-slot="first"><span class="font-semibold">First frame</span><span>{{ frameFilledPc.first ? '넣음' : '+ 넣기' }}</span></button>
              <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.last" data-vid-slot="last"><span class="font-semibold">Last frame</span><span>{{ frameFilledPc.last ? '넣음' : '+ 넣기' }}</span></button>
            </div>
          </div>
          </div>
          <div v-if="spec.ref" class="flex shrink-0 flex-col gap-0 pt-1">
            <div class="flex h-[31px] shrink-0 items-center justify-between"><div class="flex items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">레퍼런스 입력</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ spec.ref ? '0 / ' + spec.ref.image + '장' : '참조 없음' }}</p></div><XButton as="a" href="#screen-ta-19" variant="outline" class="h-8 w-[101px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton></div>
            <LibraryReferencePanel target="video" compact :accept="['image','character','background','video','audio']" :limit="spec.ref?.total || spec.ref?.image || 0" class="my-2" />
          </div>
          <div class="flex h-[46px] shrink-0 flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><XButton as="a" href="#screen-ta-13" variant="outline" class="ml-auto h-8 w-[32px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">A−</XButton><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">13px</p><XButton as="a" href="#screen-ta-13" variant="outline" class="h-8 w-[32px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">A+</XButton></div>
          <div class="relative flex h-[110px] shrink-0"><textarea v-model="prompt" :placeholder="spec.placeholder" aria-label="프롬프트" class="h-full w-full resize-none bg-transparent px-3 pt-2 text-sm leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3)" /><div class="absolute bottom-2 right-2"><MicButton @transcript="(t) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div></div>
          <div class="flex w-full shrink-0 flex-wrap items-center gap-1.5"><span class="ml-auto shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)" :class="{ 'text-red-400': promptOver }">{{ counterText }}</span></div>
          <div class="flex shrink-0 flex-col gap-0 pt-3">
            <div class="flex shrink-0 flex-wrap items-center gap-1.5">
              <XButton variant="outline" class="h-8 w-[82px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)" v-if="spec.draft" :class="{ 'toggle-active': draftOn }" @click="toggleDraft">Draft</XButton>
              <SelectMenu v-model="quality" aria-label="품질" :options="qualities"><template #default="{ selected }"><XButton variant="outline" class="h-8 w-[65px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">{{ draftOn && spec.draft ? quality : selected.label + ' ▾' }}<Lock v-if="draftOn && spec.draft" :size="18" :stroke-width="2" class="size-[18px] shrink-0" /></XButton></template></SelectMenu>
              <SelectMenu v-model="ratio" aria-label="비율" :options="ratios"><template #default="{ selected }"><XButton variant="outline" class="h-8 w-[53px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
              <SelectMenu v-model="duration" aria-label="길이" :options="durations"><template #default="{ selected }"><XButton variant="outline" class="h-8 w-[52px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)">{{ duration ? selected.label + ' ▾' : '길이 ▾' }}</XButton></template></SelectMenu>
              <SegmentControl :model-value="sound" aria-label="소리" size="sm" class="w-[156px] shrink-0" :options="soundOptions" @update:model-value="sound = $event" />
            </div>
            
            <div class="flex shrink-0 flex-wrap items-center gap-1.5 py-2"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">저장 위치</p><p class="min-w-0 flex-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
            <div class="flex shrink-0 flex-col justify-center gap-1"><div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ summaryText }}</p><XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" v-if="!duration" @click="duration = String(recommendedDuration)">{{ recommendedDuration }}초 추천</XButton></div><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ draftFinalText }}</p></div>
            <XButton as="a" href="#screen-ta-14" class="mt-2 h-11 w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold">{{ ctaText }}</XButton>
            <CommunityShareButton device="ta" wide class="mt-2" :prompt="prompt" />
            
            <div class="flex h-[32px] shrink-0 items-center justify-between"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">개인 지갑 잔액 <XCreditBadge variant="amount" /></p></div>
          </div>
        </div>
        <div class="w-[10px] shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>

        <div class="flex min-w-0 flex-1 flex-col gap-3">

        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">생성 기록 · 5개</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 크기</p><span class="ml-auto flex shrink-0 items-center gap-1"><XButton variant="outline" class="h-8 w-[32px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)" aria-label="기록 글자 작게">A−</XButton><XButton variant="outline" class="h-8 w-[32px] shrink-0 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text)" aria-label="기록 글자 크게">A+</XButton></span></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">1080p 최종</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">G1 파트1 4차 — 잘못 탄 가족</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">확인 · 진행 중 · FINAL · 1080p</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">10,214자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:02 시작 · 1분 48초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, wrong seats, 8 seconds, one har</p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">is the house and driveway,</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the rear seat with the baby car seat,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the car interior seen from the passenger seat,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-14" variant="outline" class="min-h-8 h-auto py-1 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image5</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat and the pacifier. Characters.</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the son,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image7</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image8</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">1080p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:08</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-ta-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
          <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
          <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
          <CommunityShareButton device="ta" />
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">G2 파트2 바깥 4차</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 13:51 시작 · 2분 05초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the son,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-14" variant="outline" class="min-h-9 h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:10</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-ta-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
          <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
          <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
          <CommunityShareButton device="ta" />
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기 · 크게 보기" title="즐겨찾기 · 크게 보기"><Star :size="12" fill="currentColor" /> <Maximize2 :size="12" /></XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내 1차</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">10,207자</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:11 시작 · 실패</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><TriangleAlert :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>생성 실패 · 서버 오류</span></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed italic">실패</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed italic">→</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">돌려주는 중</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed italic">→</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">돌려받음 · 205 크레딧</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">사용 내역에 + 로 남아요</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-13" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-ta-13" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">다른 모델로 시도 (Kling 4.0)</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-14" variant="outline" class="min-h-9 h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:05</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-ta-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
          <XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 생성 8초 1,808cr</XButton>
          <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
          <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
          <CommunityShareButton device="ta" />
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기 · 레퍼런스로 추가" title="크게 보기 · 레퍼런스로 추가"><Maximize2 :size="12" /> <Plus :size="12" /></XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">10,207자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:20 시작 · 1분 12초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-14" variant="outline" class="min-h-9 h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:05</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 1,130 크레딧</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · 14일 보관 · D-11</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-ta-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
          <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
          <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
          <CommunityShareButton device="ta" />
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-base) font-semibold leading-snug">G2 파트2 바깥 3차</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 9일 13:51 시작 · 2분 05초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the son,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-14" variant="outline" class="min-h-9 h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-sm) leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:10</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 2,260 크레딧</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · 14일 보관 · D-10</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
          <XButton as="a" href="#screen-ta-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
          <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
          <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
          <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
          <CommunityShareButton device="ta" />
        </div>
        </div>

      </div>
    </div>
  </div>
  <ReferenceLightbox v-model="lightboxIndex" :items="refItems" />
  </template>
  <template v-else-if="device === 'ta' && state === 'ready'">
  <XHeader device="ta" variant="plain" class="flex h-[56px] shrink-0 items-center gap-1.5 border-b border-(--x-border) px-8">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <details class="relative shrink-0">
      <summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)"><Menu :size="14" /></summary>
      <div class="absolute left-0 top-[40px] z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-lg border border-(--x-border) bg-(--x-card) p-2 shadow-xl">
        <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="mb-2 h-8 w-full shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">홈</p>
        <XButton as="a" href="#screen-ta-03" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
        <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">스튜디오</p>
        <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">인물·공간 준비</p>
        <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">보드</p>
        <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
        <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">이미지</p>
        <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">영상</p>
        <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
        <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">오디오 · 커뮤니티</p>
        <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
        <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
      </div>
    </details>
    <div class="flex-1" />
    
    
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-ta-05" class="contents"><div class="flex size-8 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-45" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-ta-20" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-ta-43" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-ta-46" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <XButton as="a" href="#screen-ta-14" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="18" :stroke-width="2" class="size-[18px] shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="min-h-0 flex-1 overflow-y-auto px-8 py-4">
<div class="flex w-full flex-col gap-3">
    <div class="flex w-full flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모델</p></div>
      <SelectMenu v-model="videoModel" searchable aria-label="모델" :options="videoModels"><template #default="{ selected }"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text) min-w-0 max-w-full truncate"><span>{{ selected.label }}</span><span class="shrink-0"> · </span><span class="min-w-0 truncate">{{ spec.desc }}</span></XButton></template></SelectMenu>
      <div class="flex flex-wrap items-center gap-2"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed">{{ spec.guide }}</p></div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate leading-relaxed x-aux">{{ spec.refNote }}</p></div>
      <XButton as="a" href="#screen-ta-24" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">만들기 / 영상 생성</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모드</p></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-(length:--x-text-2xl) font-bold leading-tight tracking-[-0.02em]">영상 생성</h2></div>
      <div class="flex shrink-0 flex-col gap-3" role="radiogroup" aria-label="모드">
      <button type="button" role="radio" :aria-checked="mode === 'reference'" v-if="modeEnabled('reference')" class="flex shrink-0 cursor-pointer flex-col items-center gap-1 self-start rounded-lg" :class="{ 'toggle-active': mode === 'reference' }" @click="mode = 'reference'"><span class="block rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:91px;height:66px"></span><span class="w-[91px] text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</span></button>
      <XButton variant="outline" role="radio" :aria-checked="mode === 'edit'" v-if="modeEnabled('edit')" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" :class="{ 'toggle-active': mode === 'edit' }" @click="mode = 'edit'">Video edit</XButton>
      <XButton variant="outline" role="radio" :aria-checked="mode === 'extend'" v-if="modeEnabled('extend')" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" :class="{ 'toggle-active': mode === 'extend' }" @click="mode = 'extend'">Video extend</XButton>
      <XButton variant="outline" role="radio" :aria-checked="mode === 'firstlast'" v-if="modeEnabled('firstlast')" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" :class="{ 'toggle-active': mode === 'firstlast' }" @click="mode = 'firstlast'">First/last frame</XButton>
      <XButton v-if="spec.ref" as="a" href="#screen-ta-19" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
      </div>
      <div @click="onVidSlotClick">
      <p v-if="mode === 'reference'" class="py-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 유무로 자동 판정돼요 — 없으면 텍스트만으로, 넣으면 참조해서 만들어요.</p>
      <div v-if="mode === 'edit' || mode === 'extend'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">원본 영상 <span class="text-(length:--x-text-xs) text-(--x-text-3)">필수{{ mode === 'edit' && spec.id.startsWith('seedance') ? ' · 정확히 1개' : '' }}</span></p>
        <button type="button" class="flex h-11 w-[150px] shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="sourceFilled" data-vid-slot="source">{{ sourceFilled ? '원본 영상 · 넣음 (눌러서 빼기)' : '+ 원본 영상 넣기' }}</button>
        <p class="text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ mode === 'edit' ? '원본 영상을 고쳐서 새로 만들어요.' : '원본 영상 뒤를 이어서 만들어요.' }}</p>
      </div>
      <div v-if="mode === 'firstlast'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">프레임</p>
        <div class="flex gap-2">
          <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.first" data-vid-slot="first"><span class="font-semibold">First frame</span><span>{{ frameFilledPc.first ? '넣음' : '+ 넣기' }}</span></button>
          <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.last" data-vid-slot="last"><span class="font-semibold">Last frame</span><span>{{ frameFilledPc.last ? '넣음' : '+ 넣기' }}</span></button>
        </div>
      </div>
      </div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">레퍼런스 입력</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ spec.ref ? '0 / ' + spec.ref.image + '장' : '참조 없음' }}</p></div>
      <LibraryReferencePanel v-if="spec.ref" target="video" compact :accept="['image','character','background','video','audio']" :limit="spec.ref?.total || spec.ref?.image || 0" class="my-2" />
      <XCard v-if="spec.ref" class="w-full shrink-0 gap-2 p-5"><div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-xl) font-semibold leading-tight">→</span></div></XCard>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-2"><div v-for="(slot, i) in refSlots" :key="slot.id" v-bind="refReorder.bind(slot, i)" tabindex="0" :aria-label="`@Image${i + 1} 슬롯, 전체 ${refSlots.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" ><span data-ref-handle aria-hidden="true" class="ref-chip-handle flex h-8 w-5 shrink-0 items-center justify-center text-(--x-text-dim)"><GripVertical :size="13" /></span><XReferenceSlot :label="`@Image${i + 1}`" hint="이미지 넣기" /><button type="button" data-ref-nodrag class="flex h-9 w-[28px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-transparent text-(--x-text)" :aria-label="`@Image${i + 1} 크게 보기`" @click="lightboxIndex = i"><Maximize2 :size="12" /></button></div><span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span></div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed font-semibold">필수</p></div>
      <div v-if="spec.ref" class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. <span>슬롯을 끌어서 순서를 바꿀 수 있어요.</span></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">13px</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="relative"><textarea v-model="prompt" :placeholder="spec.placeholder" aria-label="프롬프트" class="h-[104px] w-full resize-none rounded-lg border border-(--x-border) bg-white/[0.03] px-3 pb-14 pt-2 text-sm leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3)" /><div class="absolute bottom-2 right-2"><MicButton @transcript="(t) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div></div>
      <div class="mt-2 flex flex-wrap items-center gap-3"><p class="min-w-0 flex-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p><span class="ml-auto shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)" :class="{ 'text-red-400': promptOver }">{{ counterText }}</span></div>
      <XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" v-if="spec.draft" :class="{ 'toggle-active': draftOn }" @click="toggleDraft">Draft</XButton>
      <SelectMenu v-model="quality" aria-label="품질" :options="qualities"><template #default="{ selected }"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ draftOn && spec.draft ? quality : selected.label + ' ▾' }}<Lock v-if="draftOn && spec.draft" :size="18" :stroke-width="2" class="size-[18px] shrink-0" /></XButton></template></SelectMenu>
      <SelectMenu v-model="ratio" aria-label="비율" :options="ratios"><template #default="{ selected }"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ selected.label }} ▾</XButton></template></SelectMenu>
      <SelectMenu v-model="duration" aria-label="길이" :options="durations"><template #default="{ selected }"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ duration ? selected.label + ' ▾' : '길이 ▾' }}</XButton></template></SelectMenu>
      <SegmentControl :model-value="sound" aria-label="소리" size="sm" class="w-[180px] shrink-0" :options="soundOptions" @update:model-value="sound = $event" />
      <p v-if="spec.audio !== 'toggle'" class="basis-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ spec.audio === 'always' ? '이 모델은 소리가 항상 함께 생성돼요' : '이 모델은 소리를 만들지 않아요' }}</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
      <XButton as="a" href="#screen-ta-19" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">추가하러 가기 →</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed">✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 @Image1, @Image2, @Ima</p>
      <div v-if="spec.draft" class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="min-w-0 truncate text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ summaryText }}</p></div>
      <XCard class="w-full shrink-0 gap-2 p-5"><div class="flex flex-wrap items-center gap-2"><span class="text-sm leading-relaxed">{{ ctaText }}</span></div></XCard>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:100%;max-width:482px;height:46px"></div><span class="w-full text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ draftFinalText }}</span></div>
      
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:100%;max-width:482px;height:46px"></div><span class="w-full text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></span></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">개인 지갑 잔액 <XCreditBadge variant="amount" /></p></div>
    </div>
    <div class="flex w-full flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">생성 기록 · 5개</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 크기</p></div>
      <LazyResultVideoPlayer :poster="resultPoster" class="aspect-video w-full shrink-0 rounded-(--x-radius-lg) border border-(--x-border)" />
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">1080p 최종</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">G1 파트1 4차 — 잘못 탄 가족</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,214자</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:02 시작 · 1분 48초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, wrong seats, 8 seconds, one har</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-xs leading-relaxed">is the house and driveway,</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the rear seat with the baby car seat,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the car interior seen from the passenger seat,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image5</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat and the pacifier. Characters.</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image7</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image8</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">1080p</p><p class="shrink-0 text-xs leading-relaxed">0:08</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
      <XButton as="a" href="#screen-ta-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">G2 파트2 바깥 4차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 13:51 시작 · 2분 05초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:10</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
      <XButton as="a" href="#screen-ta-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기 · 크게 보기" title="즐겨찾기 · 크게 보기"><Star :size="12" fill="currentColor" /> <Maximize2 :size="12" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내 1차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,207자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:11 시작 · 실패</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><TriangleAlert :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>생성 실패 · 서버 오류</span></p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed italic">실패</p><p class="shrink-0 text-xs leading-relaxed italic">→</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">돌려주는 중</p><p class="shrink-0 text-xs leading-relaxed italic">→</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">돌려받음 · 205 크레딧</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">사용 내역에 + 로 남아요</p></div>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">다른 모델로 시도 (Kling 4.0)</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:05</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
      <XButton as="a" href="#screen-ta-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 생성 8초 1,808cr</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기 · 레퍼런스로 추가" title="크게 보기 · 레퍼런스로 추가"><Maximize2 :size="12" /> <Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,207자</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:20 시작 · 1분 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:05</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 1,130 크레딧</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · 14일 보관 · D-11</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
      <XButton as="a" href="#screen-ta-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G2 파트2 바깥 3차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 9일 13:51 시작 · 2분 05초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p></div>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:10</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 2,260 크레딧</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · 14일 보관 · D-10</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">↻ 다시 실행</XButton>
      <XButton as="a" href="#screen-ta-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⧉ 프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">⤴ 프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
    </div>
  </div>
  </div>
  <ReferenceLightbox v-model="lightboxIndex" :items="refItems" />
  </template>
  <template v-else-if="device === 'ta' && state === 'org-hold'">
  <XHeader device="ta" variant="plain" class="flex h-[56px] shrink-0 items-center gap-1.5 border-b border-(--x-border) px-8">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <details class="relative shrink-0">
      <summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)"><Menu :size="14" /></summary>
      <div class="absolute left-0 top-[40px] z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-lg border border-(--x-border) bg-(--x-card) p-2 shadow-xl">
        <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="mb-2 h-8 w-full shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">홈</p>
        <XButton as="a" href="#screen-ta-03" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
        <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">스튜디오</p>
        <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">인물·공간 준비</p>
        <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">보드</p>
        <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
        <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">이미지</p>
        <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">영상</p>
        <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
        <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">오디오 · 커뮤니티</p>
        <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
        <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
      </div>
    </details>
    <div class="flex-1" />
    
    
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-ta-05" class="contents"><div class="flex size-8 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-04" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</XButton>
    <XButton as="a" href="#screen-ta-45" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-ta-20" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-ta-43" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-ta-46" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <XButton as="a" href="#screen-ta-15" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="min-h-0 flex-1 overflow-y-auto px-8 py-4">
<div class="flex w-full flex-col gap-3">
    <div class="flex w-full flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모델</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Seedance 2.5 · 최대 30초 · 1080p</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Video edit</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Video extend</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">First/last frame</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">· 480p~1080p</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">· 4~30초</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">· 초안 지원</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모드</p></div>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:91px;height:66px"></div><span class="w-[91px] text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</span></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Video edit</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Video extend</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">First/last frame</XButton>
      <XButton as="a" href="#screen-ta-24" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">만들기 / 영상 생성</p></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-(length:--x-text-2xl) font-bold leading-tight tracking-[-0.02em]">영상 생성</h2></div>
      <XButton as="a" href="#screen-ta-19" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
      <div @click="onVidSlotClick">
      <p v-if="mode === 'reference'" class="py-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 유무로 자동 판정돼요 — 없으면 텍스트만으로, 넣으면 참조해서 만들어요.</p>
      <div v-if="mode === 'edit' || mode === 'extend'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">원본 영상 <span class="text-(length:--x-text-xs) text-(--x-text-3)">필수{{ mode === 'edit' && spec.id.startsWith('seedance') ? ' · 정확히 1개' : '' }}</span></p>
        <button type="button" class="flex h-11 w-[150px] shrink-0 items-center justify-center rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="sourceFilled" data-vid-slot="source">{{ sourceFilled ? '원본 영상 · 넣음 (눌러서 빼기)' : '+ 원본 영상 넣기' }}</button>
        <p class="text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ mode === 'edit' ? '원본 영상을 고쳐서 새로 만들어요.' : '원본 영상 뒤를 이어서 만들어요.' }}</p>
      </div>
      <div v-if="mode === 'firstlast'" class="flex shrink-0 flex-col gap-1.5 py-1">
        <p class="text-(length:--x-text-sm) leading-relaxed">프레임</p>
        <div class="flex gap-2">
          <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.first" data-vid-slot="first"><span class="font-semibold">First frame</span><span>{{ frameFilledPc.first ? '넣음' : '+ 넣기' }}</span></button>
          <button type="button" class="flex h-11 w-[110px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="frameFilledPc.last" data-vid-slot="last"><span class="font-semibold">Last frame</span><span>{{ frameFilledPc.last ? '넣음' : '+ 넣기' }}</span></button>
        </div>
      </div>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">레퍼런스 입력</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">0 / 30장</p></div>
      <XCard class="w-full shrink-0 gap-2 p-5"><div class="flex flex-wrap items-center gap-2"><span class="text-(length:--x-text-xl) font-semibold leading-tight">→</span></div></XCard>
      <div class="flex flex-wrap items-center gap-2"><XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">+ @Image1</XButton></div>
      <div class="flex flex-wrap items-center gap-2"><XReferenceSlot label="@Image2" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image3" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image4" hint="이미지 넣기" class="w-[124px]" /></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed font-semibold">필수</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">13px</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Draft</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p<Lock :size="13" aria-hidden="true" class="shrink-0" /></XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">16:9 ▾</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">5초 ▾</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Volume2 :size="15" aria-hidden="true" class="shrink-0" />소리 켬</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p></div>
      <XButton as="a" href="#screen-ta-21" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">결제 수정하기 →</XButton>
      <XButton as="a" href="#screen-ta-19" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">추가하러 가기 →</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed">✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 @Image1, @Image2, @Ima</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안 · 1일 간격 3회 재시도 후 15일 보류</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안 · 소유자만 수정할 수 있어요</p></div>
      
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Draft · 5초 · 480p · 예상 차감</p><p class="shrink-0 text-xs leading-relaxed">205</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">크레딧</p></div>
      <XCard class="w-full shrink-0 gap-2 p-5"><div class="flex flex-wrap items-center gap-2"><span class="text-xs leading-relaxed">조직 결제 보류 중</span></div></XCard>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:100%;max-width:482px;height:46px"></div><span class="w-full text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">1080p 최종은 결과 카드에서 따로 · 1,130 크레딧</span></div>
      
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:100%;max-width:482px;height:46px"></div><span class="w-full text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><Bell :size="14" aria-hidden="true" class="shrink-0 mr-1" />끝나면 알림</span></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">개인 지갑 잔액 <XCreditBadge variant="amount" /></p></div>
    </div>
    <div class="flex w-full flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">생성 기록 · 5개</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 크기</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">1080p 최종</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">G1 파트1 4차 — 잘못 탄 가족</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,214자</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:02 시작 · 1분 48초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, wrong seats, 8 seconds, one har</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-xs leading-relaxed">is the house and driveway,</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the rear seat with the baby car seat,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the car interior seen from the passenger seat,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image5</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat and the pacifier. Characters.</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image7</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image8</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">1080p</p><p class="shrink-0 text-xs leading-relaxed">0:08</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
      <XButton as="a" href="#screen-ta-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p 초안</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">G2 파트2 바깥 4차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 13:51 시작 · 2분 05초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:10</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <p class="w-full text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
      <XButton as="a" href="#screen-ta-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기 · 크게 보기" title="즐겨찾기 · 크게 보기"><Star :size="12" fill="currentColor" /> <Maximize2 :size="12" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내 1차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,207자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:11 시작 · 실패</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><TriangleAlert :size="15" aria-hidden="true" class="shrink-0 mr-1 text-(--x-brand)" />생성 실패 · 서버 오류</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed italic">실패</p><p class="shrink-0 text-xs leading-relaxed italic">→</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">돌려주는 중</p><p class="shrink-0 text-xs leading-relaxed italic">→</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">돌려받음 · 205 크레딧</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">사용 내역에 + 로 남아요</p></div>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">다른 모델로 시도 (Kling 4.0)</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:05</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
      <XButton as="a" href="#screen-ta-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기 · 레퍼런스로 추가" title="크게 보기 · 레퍼런스로 추가"><Maximize2 :size="12" /> <Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G3 파트2 실내</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,207자</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 14:20 시작 · 1분 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the son,</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:05</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 1,130 크레딧</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · D-11</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
      <XButton as="a" href="#screen-ta-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">480p 초안</p><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">G2 파트2 바깥 3차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">Ref-to-video</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">10,401자</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 9일 13:51 시작 · 2분 05초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p></div>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:10</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <XButton as="a" href="#screen-ta-35" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1080p 최종 만들기 · 2,260 크레딧</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · D-10</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
      <XButton as="a" href="#screen-ta-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
      <XButton as="a" href="#screen-ta-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
    </div>
  </div>
  </div>
  </template>
  <template v-else-if="device === 'ta'">
<XHeader device="ta" class="h-[56px] shrink-0 gap-2 px-8"><details class="relative shrink-0"><summary class="flex h-9 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)"><Menu :size="15" /></summary><div class="absolute left-0 top-[46px] z-20 w-[430px] rounded-lg border border-(--x-border) bg-(--x-card) p-3 shadow-xl"><p class="px-1 pb-2 text-(length:--x-text-xs) text-(--x-text-3)">상단 메뉴</p><div class="flex flex-wrap gap-1.5"><XButton as="a" href="#screen-ta-06" variant="outline" class="h-8 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">스튜디오 ▾</XButton><XButton as="a" href="#screen-ta-10" variant="outline" class="h-8 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">이미지 ▾</XButton><XButton as="a" href="#screen-ta-13" variant="outline" class="h-8 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">영상 ▾</XButton><a href="#screen-ta-17" class="contents"><span class="shrink-0 whitespace-nowrap px-2 py-1.5 text-xs text-(--x-text)">오디오</span></a><a href="#screen-ta-22" class="contents"><span class="shrink-0 whitespace-nowrap px-2 py-1.5 text-xs text-(--x-text)">커뮤니티</span></a></div><div class="mt-3 grid grid-cols-3 gap-1.5 border-t border-(--x-border) pt-3"><a href="#screen-ta-45" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">Workspace</span></a><a href="https://hub.xconda.ai" target="_blank" rel="noopener" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">Hub</span></a><a href="#screen-ta-20" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">요금</span></a><a href="#screen-ta-43" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">MCP</span></a>
    <a href="#screen-ta-46" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">이용 신청</span></a><a :href="cfg.selfHref" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0 mr-1" />KO</span></a><a href="#screen-ta-18" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">프로젝트 29</span></a><a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">새 소식</span></a><a href="#screen-ta-20" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">{{ cfg.creditLabel }}</span></a></div></div></details><a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a><span class="flex-1"></span><a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-sm text-(--x-text)">{{ cfg.creditLabel }}</span></a><a href="#screen-ta-05" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</span></a></XHeader>
<nav v-show="showNav" class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-8 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</p><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">홈</p><XButton as="a" href="#screen-ta-03" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">홈</XButton><XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-between whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p><XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">어떻게 시작할까요?</XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p><XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">보드</p><XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board</XButton><XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p><XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 생성</XButton><XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 업스케일</XButton><XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton><XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">옷 바꾸기</XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">영상</p><a href="#screen-ta-13" class="contents"><div class="flex items-center rounded-lg border border-(--x-border) bg-(--x-card) px-2 py-1.5"><span class="px-2 text-(length:--x-text-xs)">영상 생성</span></div></a><XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">립싱크</XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p><XButton as="a" href="#screen-ta-17" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton><XButton as="a" href="#screen-ta-22" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton><XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기</XButton><XButton @click="showNav = !showNav" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-3)">« 메뉴 접기</XButton><span aria-hidden="true" class="w-4 shrink-0" /></nav>
<main class="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto px-8 pb-8 pt-4">
<XCard class="gap-0 p-5"><p class="text-(length:--x-text-xs) text-(--x-text-3)">영상 / 영상 생성</p><h1 class="mt-1 text-xl font-medium text-(--x-text)">영상 생성</h1><p class="mt-2 text-sm text-(--x-text)">모델 · Seedance 2.5</p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Ref-to-video · 최대 30초 · 1080p</p><div class="mt-2 flex items-center justify-between"><span class="text-xs text-(--x-text)">레퍼런스 입력</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">3 / 30장</span></div><div class="mt-2 flex items-center gap-2"><div class="flex h-[84px] w-[150px] shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-(length:--x-text-sm) text-(--x-text)">@Image1</div><div class="flex h-[84px] w-[150px] shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-(length:--x-text-sm) text-(--x-text)">@Image2</div><div class="flex h-[84px] w-[150px] shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-(length:--x-text-sm) text-(--x-text)">@Image3</div><span class="whitespace-nowrap text-sm text-(--x-text)">+ @Image4</span></div><p class="mt-3 text-(length:--x-text-sm) text-(--x-text)">프롬프트</p><div class="mt-2 rounded-lg border border-(--x-border) bg-(--x-bg) p-3"><p class="text-(length:--x-text-sm) leading-relaxed text-(--x-text)">화창한 아침, 가족이 집을 나와 SUV로 걸어간다. @Image1의 집과 @Image2의 차 실내를 이어서 보여 준다. 자연광을 유지하고 카메라는 고정한다.</p></div><p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">작성한 프롬프트와 참조는 자동으로 저장돼요.</p><div class="mt-2 flex flex-wrap gap-2"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-xs) text-(--x-text)">Draft</span><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-sm) text-(--x-text)">480p</span><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-sm) text-(--x-text)">16:9</span><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-xs text-(--x-text)">5초</span><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-(length:--x-text-xs) text-(--x-text)">소리 켬</span></div><p class="mt-3 text-(length:--x-text-xs) text-(--x-text)">생성 전 점검</p><p class="mt-1 text-sm text-(--x-text)">필수 참조 이미지와 영상 길이가 설정됐어요.</p><p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">저장 위치 · 개인 라이브러리 자동 저장 · 프로젝트 미연결</p><div class="mt-3"><XButton as="a" :href="cfg.ctaHref" :variant="cfg.ctaVariant" :class="cfg.ctaClass">{{ cfg.ctaLabel }}</XButton></div></XCard><div class="mt-2 flex items-center justify-between"><span class="text-sm text-(--x-text)">생성 기록</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">최신 작업</span></div><template v-if="state === 'waiting' || state === 'generating'"><XCard class="mt-3 gap-1 p-5"><div class="flex items-center justify-between gap-3"><p class="text-xs text-(--x-text)">G1 파트1 — SUV 앞 장면</p><XChip :class="cfg.chipClass">{{ cfg.chipLabel }}</XChip></div></XCard><div class="flex flex-1 flex-col items-center justify-center gap-2 px-4 py-14 text-center"><p class="text-(length:--x-text-xl) text-(--x-text)">{{ cfg.heading }}</p><p class="text-(length:--x-text-xl) text-(--x-text)">{{ cfg.desc }}</p><p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">480p 초안 · 5초 · 16:9</p><p class="text-sm text-(--x-text-3)">화면을 나가도 프로젝트의 생성 기록에서 상태를 확인할 수 있어요.</p></div></template>
<template v-else-if="state === 'credit-short'"><XCard class="mt-3 gap-1 p-5"><div class="flex items-center justify-between gap-3"><p class="text-xs text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p><XChip class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) bg-white/[0.03] text-(--x-text-3)">480p 초안</XChip></div></XCard><XCard class="mt-3 gap-1 p-5"><p class="text-(length:--x-text-xs) text-(--x-text)">초안은 계속 볼 수 있어요</p><p class="text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · 8초 · 16:9</p><div class="mt-3"><XButton as="a" href="#screen-ta-39" variant="outline" class="h-11 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">초안 보기</XButton></div></XCard><div class="mt-3 px-2"><p class="text-(length:--x-text-base) text-(--x-text)">최종 생성에 크레딧이 부족해요</p><p class="mt-1 text-sm text-(--x-text-3)">1080p 최종을 만들려면 608 크레딧이 더 필요해요.</p><div class="mt-3 grid grid-cols-3 gap-3"><div><p class="text-(length:--x-text-xs) text-(--x-text-3)">필요 크레딧</p><p class="mt-1 text-(length:--x-text-base) text-(--x-text)">1,808</p></div><div><p class="text-(length:--x-text-xs) text-(--x-text-3)">현재 잔액</p><p class="mt-1 text-(length:--x-text-base) text-(--x-text)">1,200</p></div><div><p class="text-(length:--x-text-xs) text-(--x-text-3)">부족한 크레딧</p><p class="mt-1 text-(length:--x-text-base) text-(--x-brand)">608</p></div></div><div class="mt-2 flex gap-2"><XButton as="a" href="#screen-ta-20" variant="outline" class="h-11 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap">크레딧 구매</XButton><XButton as="a" href="#screen-ta-35" class="h-11 whitespace-nowrap">1080p 최종 만들기</XButton></div></div></template>
<template v-else-if="state === 'completed' || state === 'delete-confirm'"><XCard class="mt-3 gap-1 p-5"><div class="flex items-center justify-between gap-3"><p class="text-xs text-(--x-text)">G1 파트1 — SUV 앞 장면</p><XChip active class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) border-(--x-brand)">생성 완료</XChip></div><p class="text-(length:--x-text-sm) text-(--x-text)">480p 초안 · 5초 · 16:9</p></XCard><XCard class="mt-3 gap-1 p-5"><div class="flex items-center justify-between gap-3"><p class="text-xs text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p><XChip class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) bg-white/[0.03] text-(--x-text-3)">1080p 최종</XChip></div><div class="mt-3 border-t border-(--x-border) pt-3"><p class="text-xs text-(--x-text)">최종 영상</p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedance 2.5 · 8초 · 16:9</p></div><div class="mt-2 flex items-center gap-2"><XButton as="a" href="#screen-ta-39" variant="outline" class="h-11 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">영상 보기</XButton><XButton :as="cfg.deleteAs" :href="cfg.deleteHref" variant="outline" class="h-11 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)" @click="onDeleteClick">삭제</XButton></div></XCard></template>
<template v-else-if="state === 'deleted'"><XCard class="mt-3 gap-1 border-(--x-brand)/40 bg-(--x-brand)/10 p-5"><p class="text-(length:--x-text-sm) text-(--x-text)">영상을 삭제했어요</p><p class="text-(length:--x-text-sm) text-(--x-text-3)">G1 파트1 4차 — 잘못 탄 가족</p></XCard><XCard class="mt-3 gap-1 p-5"><div class="flex items-center justify-between gap-3"><p class="text-xs text-(--x-text)">G1 파트1 — SUV 앞 장면</p><XChip active class="shrink-0 px-2.5 py-1 text-(length:--x-text-xs) border-(--x-brand)">생성 완료</XChip></div><p class="text-(length:--x-text-sm) text-(--x-text)">480p 초안 · 5초 · 16:9</p></XCard></template>
</main>
<template v-if="state === 'delete-confirm'"><XModal class="z-10" v-show="showDelete" @close="showDelete = false"><XCard role="dialog" aria-modal="true" aria-label="이 영상을 삭제할까요?" class="x-modal gap-2 w-[440px] max-w-[calc(100%-48px)]"><CardHeader><CardTitle class="text-(length:--x-text-xl) text-(--x-text)">이 영상을 삭제할까요?</CardTitle><CardDescription class="text-(length:--x-text-sm) text-(--x-text-3)">선택한 영상이 생성 기록에서 삭제돼요.</CardDescription></CardHeader><CardContent><p class="text-(length:--x-text-sm) text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p><p class="mt-1 text-(length:--x-text-sm) text-(--x-text-3)">1080p 최종 · 8초 · 16:9</p></CardContent><CardFooter class="justify-end gap-2 px-4"><XButton @click="showDelete = false" variant="outline" class="h-11 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap">취소</XButton><XButton as="a" href="#screen-ta-40" variant="destructive" class="h-11 whitespace-nowrap">영상 삭제</XButton></CardFooter></XCard></XModal></template>
  </template>
  <VideoGenMobileScreen v-if="device === 'mo'" :state="state" />
</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
