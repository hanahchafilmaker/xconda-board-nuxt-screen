<!-- 13 태블릿 · S-16 영상 생성(길이 선택 전) — Figma 1208_대표공지_VIVE_AI 1:5520 · tablet (768×1024) adaptation of pc-13 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { computed, onMounted, ref, watch, nextTick } from 'vue'
import { VIDEO_MODELS, videoModelOptions, videoPrice } from '~/data/models'
import { useReferenceReorder } from '~/composables/useReferenceReorder'
import { Maximize2, Menu, Pencil, Plus, Star, GripVertical, Compass, Globe, Trash2, Bell, TriangleAlert, Volume2, VolumeX, Lock } from '@lucide/vue'

const sidebarCollapsed = ref(false)
const mode = ref('text')
const duration = ref('')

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
const ctaText = computed(() => !prompt.value.trim() ? '프롬프트를 입력해 주세요' : !duration.value
  ? '길이를 골라 주세요'
  : price.value == null ? '생성 · 단가 확인 중' : `생성 · ${price.value.toLocaleString()} 크레딧`)
const promptOver = computed(() => prompt.value.length > spec.value.promptMax)
const counterText = computed(() => `${prompt.value.length.toLocaleString()} / ${spec.value.promptMax.toLocaleString()}`)
function modeEnabled(m) {
  return spec.value.modes.includes(m) && (m !== 'reference' || !!spec.value.ref)
}
function toggleDraft() {
  draftOn.value = !draftOn.value
  if (draftOn.value) quality.value = spec.value.resolutions[0]
}

// 새로고침·화면 이동 후에도 마지막 모델·옵션 유지 (모바일과 같은 저장 키)
onMounted(() => {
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
        if (saved.mode && modeEnabled(saved.mode)) mode.value = saved.mode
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
  mode.value = modeEnabled(nextMode) ? nextMode : (['text', 'image', 'reference', 'edit', 'extend'].find((m) => modeEnabled(m)) ?? 'text')
})
</script>
<template>
<section id="screen-ta-13" class="screen x-polish flex flex-col" data-title="13 태블릿 · S-16 영상 생성(길이 선택 전)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">

  <div class="flex h-[56px] shrink-0 items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <details class="relative shrink-0">
      <summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[14px] text-(--x-text)"><Menu :size="14" /></summary>
      <div class="absolute left-0 top-[40px] z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-md border border-(--x-border) bg-(--x-card) p-2 shadow-xl">
        <Input placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="mb-2 h-8 w-full shrink-0 border-(--x-border) bg-white/[0.03] text-[12px] text-(--x-text) placeholder:text-(--x-text-3)" />
        <p class="mt-3 px-2 text-[12px] text-(--x-text-3) first:mt-0">홈</p>
        <Button as="a" href="#screen-ta-03" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">홈</Button>
        <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">프로젝트<span class="ml-auto text-[12px] text-(--x-text-3)">29</span></Button>
        <p class="mt-3 px-2 text-[12px] text-(--x-text-3) first:mt-0">스튜디오</p>
        <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">어떻게 시작할까요?</Button>
        <p class="mt-3 px-2 text-[12px] text-(--x-text-3) first:mt-0">인물·공간 준비</p>
        <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Turn</Button>
        <p class="mt-3 px-2 text-[12px] text-(--x-text-3) first:mt-0">연출 — 둘 중 하나</p>
        <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Flex Board</Button>
        <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Blocking Board</Button>
        <p class="mt-3 px-2 text-[12px] text-(--x-text-3) first:mt-0">이미지</p>
        <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 생성</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 업스케일</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">배경 지우기</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">옷 바꾸기</Button>
        <p class="mt-3 px-2 text-[12px] text-(--x-text-3) first:mt-0">영상</p>
        <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">영상 생성</Button>
        <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">립싱크</Button>
        <p class="mt-3 px-2 text-[12px] text-(--x-text-3) first:mt-0">오디오 · 커뮤니티</p>
        <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">오디오</Button>
        <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">커뮤니티</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">전체 도구 보기</Button>
      </div>
    </details>
    <div class="flex-1" />
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI 제작 맡기기</Button>
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
    <a href="#screen-ta-05" class="contents"><div class="flex size-8 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[13px] text-(--x-text)">J</div></a>
  </div>
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-[32px] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-ta-45" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-ta-20" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-ta-43" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-ta-46" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이용 신청</Button>
    <Button as="a" href="#screen-ta-04" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)"><Compass :size="18" :stroke-width="2" class="size-[18px] shrink-0" />페이지 네비게이션</Button>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)"><Globe :size="18" :stroke-width="2" class="size-[18px] shrink-0" />KO</Button>
    <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 29</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">새 소식</Button>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="flex min-h-0 flex-1">

  <aside v-show="!sidebarCollapsed" class="flex w-[148px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <Input placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-[33px] shrink-0 border-(--x-border) bg-white/[0.03] text-[12px] text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-[12px] text-(--x-text-3)">홈</p>
    <Button as="a" href="#screen-ta-03" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">홈</Button>
    <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">프로젝트<span class="ml-auto text-[12px] text-(--x-text-3)">29</span></Button>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-[12px] text-(--x-text-3)">스튜디오</p>
    <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">어떻게 시작할까요?</Button>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-[12px] text-(--x-text-3)">인물·공간 준비</p>
    <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">Turn</Button>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-[12px] text-(--x-text-3)">연출 — 둘 중 하나</p>
    <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">Flex Board</Button>
    <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">Blocking Board</Button>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-[12px] text-(--x-text-3)">이미지</p>
    <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">이미지 생성</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">이미지 업스케일</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">배경 지우기</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">옷 바꾸기</Button>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-[12px] text-(--x-text-3)">영상</p>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">영상 생성</Button>
    <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">립싱크</Button>
    <p class="min-w-0 [overflow-wrap:anywhere] px-2 text-[12px] text-(--x-text-3)">오디오 · 커뮤니티</p>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)">전체 도구 보기</Button>
    <Button variant="ghost" class="mt-auto h-[37px] w-full shrink-0 justify-start px-2 text-[12px] font-normal text-(--x-text)" @click="sidebarCollapsed = !sidebarCollapsed">« 메뉴 접기</Button>
  </aside>
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-[14px] text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
    <div class="min-w-0 flex-1 overflow-y-auto px-[16px] pt-[16px] pb-4">
      <p class="flex h-[29px] min-w-0 [overflow-wrap:anywhere] items-center text-[13px] leading-[20px]">만들기 / 영상 생성</p>
      <h2 class="flex h-[42px] shrink-0 items-center text-[30px] font-semibold leading-[36px]">영상 생성</h2>
      <div class="flex gap-2">

        <div class="flex w-[328px] shrink-0 flex-col gap-0">
          <div class="flex h-[28px] shrink-0 items-center"><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">모델</p></div>
          <div class="flex h-[40px] shrink-0 items-center"><SelectMenu v-model="videoModel" searchable aria-label="모델" :options="videoModels"><template #default="{ selected }"><Button variant="outline" class="h-[40px] w-full shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text) min-w-0 max-w-full truncate"><span>{{ selected.label }}</span><span> · </span><span>{{ spec.desc }}</span></Button></template></SelectMenu></div>
          <div class="flex shrink-0 flex-col justify-center gap-0 py-1">
            <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-[12px] leading-relaxed">{{ spec.guide }}</p></div>
            <div v-if="spec.ref" class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate leading-relaxed x-aux">{{ spec.refNote }}</p></div>
          </div>
          <div class="flex h-[42px] shrink-0 items-center justify-between"><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">모드</p><Button as="a" href="#screen-ta-24" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▶ 사용법 따라 하기</Button></div>
          <div class="grid shrink-0 grid-cols-3 gap-1.5" role="radiogroup" aria-label="모드">
            <Button variant="outline" class="flex h-[67px] w-full shrink-0 flex-col items-center justify-center whitespace-normal border-(--x-border) bg-transparent px-1 text-center text-[12px] leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'text'" v-if="modeEnabled('text')" @click="mode = 'text'" :class="{ 'toggle-active': mode === 'text' }">텍스트로 영상 만들기</Button>
            <Button variant="outline" class="flex h-[67px] w-full shrink-0 flex-col items-center justify-center whitespace-normal border-(--x-border) bg-transparent px-1 text-center text-[12px] leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'image'" v-if="modeEnabled('image')" @click="mode = 'image'" :class="{ 'toggle-active': mode === 'image' }">이미지로 영상 만들기</Button>
            <Button variant="outline" class="flex h-[67px] w-full shrink-0 flex-col items-center justify-center whitespace-normal border-(--x-border) bg-transparent px-1 text-center text-[12px] leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'reference'" v-if="modeEnabled('reference')" @click="mode = 'reference'" :class="{ 'toggle-active': mode === 'reference' }">레퍼런스로 영상 만들기</Button>
            <Button variant="outline" class="flex h-[67px] w-full shrink-0 flex-col items-center justify-center whitespace-normal border-(--x-border) bg-transparent px-1 text-center text-[12px] leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'edit'" v-if="modeEnabled('edit')" @click="mode = 'edit'" :class="{ 'toggle-active': mode === 'edit' }">영상 편집</Button>
            <Button variant="outline" class="flex h-[67px] w-full shrink-0 flex-col items-center justify-center whitespace-normal border-(--x-border) bg-transparent px-1 text-center text-[12px] leading-[15px] text-(--x-text)" role="radio" :aria-checked="mode === 'extend'" v-if="modeEnabled('extend')" @click="mode = 'extend'" :class="{ 'toggle-active': mode === 'extend' }">영상 늘리기</Button>
          </div>
          <div v-if="spec.ref" class="flex shrink-0 flex-col gap-0 pt-1">
            <div class="flex h-[31px] shrink-0 items-center justify-between"><div class="flex items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">레퍼런스 입력</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">{{ spec.ref ? '0 / ' + spec.ref.image + '장' : '참조 없음' }}</p></div><Button as="a" href="#screen-ta-19" variant="outline" class="h-[31px] w-[101px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-0 text-[12px] text-(--x-text)">에셋 관리 ›</Button></div>
            <LibraryReferencePanel target="video" compact :accept="['image','character','background','video','audio']" :limit="spec.ref?.total || spec.ref?.image || 0" class="my-2" />
            <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><div class="flex flex-wrap items-center gap-1.5"><span class="text-[20px] font-semibold leading-tight">→</span></div></Card>
            <div class="grid shrink-0 grid-cols-2 gap-2 pt-2">
              <div v-for="(slot, i) in refSlots" :key="slot.id" v-bind="refReorder.bind(slot, i)" tabindex="0" :aria-label="`@Image${i + 1} 슬롯, 전체 ${refSlots.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="flex h-[96px] w-full shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-(--x-border) bg-white/[0.03] relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><span data-ref-handle aria-hidden="true" class="ref-chip-handle flex h-6 w-8 items-center justify-center text-sm leading-relaxed text-(--x-text-3)">::</span><Button as="a" href="#screen-ta-19" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">{{ `+ @Image${i + 1}${i ? ' 선택' : ''}` }}</Button><button type="button" data-ref-nodrag class="absolute right-1 top-1 flex size-6 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card)/80 text-(--x-text)" :aria-label="`@Image${i + 1} 크게 보기`" @click="lightboxIndex = i"><Maximize2 :size="12" /></button></div>
              <span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span>
            </div>
            <div class="flex h-[24px] shrink-0 items-center"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed font-semibold">필수</p></div>
            <div class="flex shrink-0 flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">[되돌리기]</p><p class="min-w-0 flex-1 basis-[240px] text-[12px] leading-relaxed [overflow-wrap:anywhere]">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. <span>슬롯을 끌어서 순서를 바꿀 수 있어요.</span></p><p class="ml-auto min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">[참조 모두 빼기]</p></div>
          </div>
          <div class="flex h-[46px] shrink-0 flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">프롬프트</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><Button as="a" href="#screen-ta-13" variant="outline" class="ml-auto h-[26px] w-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-0 text-[12px] text-(--x-text)">A−</Button><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">13px</p><Button as="a" href="#screen-ta-13" variant="outline" class="h-[26px] w-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-0 text-[12px] text-(--x-text)">A+</Button></div>
          <div class="flex h-[110px] shrink-0"><textarea v-model="prompt" :placeholder="spec.placeholder" aria-label="프롬프트" class="h-full w-full resize-none bg-transparent px-[12px] pt-[8px] text-sm leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3)" /></div>
          <div class="mt-1.5 flex justify-end"><MicButton @transcript="(t: string) => prompt = prompt.trim() ? prompt.trim() + ' ' + t : t" /></div>
          <div class="flex w-full shrink-0 flex-wrap items-center gap-1.5"><p class="min-w-0 flex-1 basis-[200px] text-[12px] leading-relaxed text-(--x-text-3) [overflow-wrap:anywhere]">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p><span class="ml-auto shrink-0 text-[12px] leading-relaxed text-(--x-text-3)" :class="{ 'text-red-400': promptOver }">{{ counterText }}</span></div>
          <div class="flex shrink-0 flex-col gap-0 pt-[12px]">
            <div class="flex shrink-0 flex-wrap items-center gap-1.5">
              <Button variant="outline" class="h-[28px] w-[82px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-0 text-[12px] text-(--x-text)" v-if="spec.draft" :class="{ 'toggle-active': draftOn }" @click="toggleDraft">Draft</Button>
              <SelectMenu v-model="quality" aria-label="품질" :options="qualities"><template #default="{ selected }"><Button variant="outline" class="h-[28px] w-[65px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-0 text-[12px] text-(--x-text)">{{ draftOn && spec.draft ? quality : selected.label + ' ▾' }}<Lock v-if="draftOn && spec.draft" :size="18" :stroke-width="2" class="size-[18px] shrink-0" /></Button></template></SelectMenu>
              <SelectMenu v-model="ratio" aria-label="비율" :options="ratios"><template #default="{ selected }"><Button variant="outline" class="h-[28px] w-[53px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-0 text-[12px] text-(--x-text)">{{ selected.label }} ▾</Button></template></SelectMenu>
              <SelectMenu v-model="duration" aria-label="길이" :options="durations"><template #default="{ selected }"><Button variant="outline" class="h-[28px] w-[52px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-0 text-[12px] text-(--x-text)">{{ duration ? selected.label + ' ▾' : '길이 ▾' }}</Button></template></SelectMenu>
              <SegmentControl :model-value="sound" aria-label="소리" size="sm" class="w-[156px] shrink-0" :options="soundOptions" @update:model-value="sound = $event" />
              <p v-if="spec.audio !== 'toggle'" class="basis-full text-[12px] leading-relaxed text-(--x-text-3)">{{ spec.audio === 'always' ? '이 모델은 소리가 항상 함께 생성돼요' : '이 모델은 소리를 만들지 않아요' }}</p>
            </div>
            <Card class="mt-2 h-[260px] w-full shrink-0 gap-[4px] overflow-y-auto border-(--x-border) bg-(--x-card) p-[12px] text-(--x-text)">
              <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
              <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p><Button as="a" href="#screen-ta-19" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">추가하러 가기 →</Button></div>
              <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 @Image1, @Image2, @Ima</p></div>
              <div v-if="spec.draft" class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
              <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">✕ 길이를 골라 주세요. 고르면 예상 차감이 보여요</p><Button as="a" href="#screen-ta-14" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">길이 고르기 →</Button></div>
              <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">✕ @참조 꺼짐 — 참조가 꺼져 있어요 · 참조를 켜고 다시 생성해 주세요</p></div>
              <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">✕ 보관 한도 초과 — 보관함이 가득 찼어요 · 오래된 영상을 정리해 주세요</p></div>
              <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">✕ HEIC 사진이에요 — HEIC는 바로 쓸 수 없어요 · JPG로 바꿔 다시 넣어 주세요</p></div>
              <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">✕ 업로드 중 — 사진이 올라가는 중이에요 · 끝날 때까지 기다려 주세요</p></div>
              <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p><p class="w-full text-[12px] leading-relaxed text-(--x-text-3)">[다시 시도] [입력 수정] [가이드 보기] 복구 상태: 미차감 → 복구 중 → 복구 완료</p></div>
            </Card>
            <div class="flex shrink-0 flex-wrap items-center gap-1.5 py-2"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">저장 위치</p><p class="min-w-0 flex-1 text-[12px] leading-relaxed text-(--x-text-3) font-semibold">안3 가족 SUV 광고 › 집 앞 → 차 안</p><Button as="a" href="#screen-ta-13" variant="outline" class="h-[29px] w-[60px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-0 text-[12px] text-(--x-text)">바꾸기</Button></div>
            <div class="flex shrink-0 flex-col justify-center gap-[4px]"><div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 truncate text-[12px] leading-relaxed text-(--x-text-3)">{{ summaryText }}</p><Button variant="outline" class="h-[27px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" v-if="!duration" @click="duration = String(recommendedDuration)">{{ recommendedDuration }}초 추천</Button></div><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">{{ draftFinalText }}</p></div>
            <Button as="a" href="#screen-ta-14" class="mt-[8px] h-[46.5px] w-full shrink-0 whitespace-nowrap bg-(--x-brand) text-[12px] font-semibold text-black hover:bg-(--x-brand)/90">{{ ctaText }}</Button>
            <Button as="a" href="#screen-ta-13" class="mt-[8px] h-[46.5px] w-full shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI 제작 맡기기</Button>
            <div class="flex h-[32px] shrink-0 items-center justify-between"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)"><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">개인 지갑 잔액 52,587</p></div>
            <p class="w-full text-sm leading-relaxed">AI 제작 맡기기 허브 가이드: Draft(480p)로 만들고 결과 카드에서 1080p 최종으로 올려요. 정책: 480p 41 · 720p 92 · 1080p 226크레딧/초 차단된 이유: 필요한 입력 · @Image1이 비어 있어요. 예상 크레딧: Draft 480p 5초 205크레딧 · 1080p 최종 1,130크레딧 이전 영상: 생성 기록에서 찾아요. [길이 설정 열기] [생성 기록에서 열기]</p>
          </div>
        </div>
        <div class="w-[10px] shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>

        <div class="flex min-w-0 flex-1 flex-col gap-3">

        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">생성 기록 · 5개</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스 크기</p><span class="ml-auto flex shrink-0 items-center gap-1"><Button variant="outline" class="h-[28px] w-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-0 text-[12px] text-(--x-text)" aria-label="기록 글자 작게">A−</Button><Button variant="outline" class="h-[28px] w-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-0 text-[12px] text-(--x-text)" aria-label="기록 글자 크게">A+</Button></span></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">480p 초안</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">1080p 최종</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">1080p 최종</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">G1 파트1 4차 — 잘못 탄 가족</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">확인 · 진행 중 · FINAL · 1080p</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">10,214자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">11월 10일 14:02 시작 · 1분 48초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, wrong seats, 8 seconds, one har</p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">is the house and driveway,</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the rear seat with the baby car seat,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the car interior seen from the passenger seat,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-14" variant="outline" class="min-h-[28px] h-auto py-1 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기</Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image5</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat and the pacifier. Characters.</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the son,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image7</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the baby,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image8</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">1080p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:08</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <p class="w-full text-[12px] leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">↻ 다시 실행</Button>
          <Button as="a" href="#screen-ta-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">⧉ 프롬프트 복사</Button>
          <Button as="a" href="#screen-ta-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">⤴ 프롬프트·참조 가져오기</Button>
          <Button as="a" href="#screen-ta-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">480p 초안</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">1080p 최종</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">G2 파트2 바깥 4차</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">10,401자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">11월 10일 13:51 시작 · 2분 05초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the son,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-14" variant="outline" class="min-h-[34px] h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the baby,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:10</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <p class="w-full text-[12px] leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">↻ 다시 실행</Button>
          <Button as="a" href="#screen-ta-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">⧉ 프롬프트 복사</Button>
          <Button as="a" href="#screen-ta-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">⤴ 프롬프트·참조 가져오기</Button>
          <Button as="a" href="#screen-ta-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기 · 크게 보기" title="즐겨찾기 · 크게 보기"><Star :size="12" fill="currentColor" /> <Maximize2 :size="12" /></Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-[16px] font-semibold leading-snug">G3 파트2 실내 1차</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">10,207자</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">11월 10일 14:11 시작 · 실패</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)"><TriangleAlert :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>생성 실패 · 서버 오류</span></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed italic">실패</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed italic">→</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3) italic">돌려주는 중</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed italic">→</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3) italic">돌려받음 · 205 크레딧</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">사용 내역에 + 로 남아요</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-13" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">↻ 다시 실행</Button>
          <Button as="a" href="#screen-ta-13" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">다른 모델로 시도 (Kling 4.0)</Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the son,</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-14" variant="outline" class="min-h-[34px] h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:05</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">↻ 다시 실행</Button>
          <Button as="a" href="#screen-ta-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">⧉ 프롬프트 복사</Button>
          <Button as="a" href="#screen-ta-35" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">1080p 최종 생성 8초 1,808cr</Button>
          <Button as="a" href="#screen-ta-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">⤴ 프롬프트·참조 가져오기</Button>
          <Button as="a" href="#screen-ta-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="크게 보기 · 레퍼런스로 추가" title="크게 보기 · 레퍼런스로 추가"><Maximize2 :size="12" /> <Plus :size="12" /></Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-[16px] font-semibold leading-snug">G3 파트2 실내</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">10,207자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">11월 10일 14:20 시작 · 1분 12초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the son,</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-14" variant="outline" class="min-h-[34px] h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:05</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-35" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">1080p 최종 만들기 · 1,130 크레딧</Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · 14일 보관 · D-11</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">↻ 다시 실행</Button>
          <Button as="a" href="#screen-ta-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">⧉ 프롬프트 복사</Button>
          <Button as="a" href="#screen-ta-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">⤴ 프롬프트·참조 가져오기</Button>
          <Button as="a" href="#screen-ta-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">480p 초안</p><p class="min-w-0 [overflow-wrap:anywhere] text-[16px] font-semibold leading-snug">G2 파트2 바깥 3차</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">Seedance 2.5</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">10,401자</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">11월 9일 13:51 시작 · 2분 05초</p></div>
        <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image1</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the son,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image2</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the dad,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image3</p><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">is the mom,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image4</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-14" variant="outline" class="min-h-[34px] h-auto py-1.5 shrink-0 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed">is the baby,</p><p class="min-w-0 [overflow-wrap:anywhere] text-sm leading-relaxed">@Image6</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[13px] leading-relaxed">480p</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">0:10</p><p class="min-w-0 [overflow-wrap:anywhere] text-xs leading-relaxed">16:9</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-35" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">1080p 최종 만들기 · 2,260 크레딧</Button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · 14일 보관 · D-10</p></div>
        <div class="flex flex-wrap items-center gap-1.5"><p class="min-w-0 [overflow-wrap:anywhere] text-[12px] leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
        <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
          <Button as="a" href="#screen-ta-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">↻ 다시 실행</Button>
          <Button as="a" href="#screen-ta-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">⧉ 프롬프트 복사</Button>
          <Button as="a" href="#screen-ta-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</Button>
          <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">⤴ 프롬프트·참조 가져오기</Button>
          <Button as="a" href="#screen-ta-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
        </div>
        </div>

      </div>
    </div>
  </div>
  <ReferenceLightbox v-model="lightboxIndex" :items="refItems" />
</section>
</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>

