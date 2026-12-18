<!-- Flex Board — 41 PC·태블릿·모바일 공용 구현.
     마크업은 한 벌이다. 기기별로 다른 것은 위쪽 ROOT·LAYOUT 표의 클래스와
     몇 군데 v-if(모바일 머리·하단 탭, PC 2단 감싸기)뿐이다.
     viewer-1208 래퍼(pc/ta/mo-41)는 device prop만 넘기는 얇은 파일이다.
     <section> 껍데기까지 여기 있는 이유: 섹션에 붙은 클릭·키 위임
     (@click="onFlexClick" @keyup="onFlexKey")이 useFlexBoard 상태와 한 몸이라서다.
     상태·옵션·클릭 위임은 composables/useFlexBoard 공유, 계산 로직 없음(목업). -->
<script setup>
import { computed, h } from 'vue'
import { toast } from 'vue-sonner'
import { useFlexBoard } from '~/composables/useFlexBoard'
import FlexCutCard from '~/components/FlexCutCard.vue'
import { ArrowLeft, Ellipsis, Folder, GripVertical, House, Image as ImageIcon, Play, Plus, Search, Sparkles, Trash2, Upload } from '@lucide/vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { vAutoAnimate } from '@formkit/auto-animate/vue'

const props = defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

const { screen, loading, filteredProjects, pagedProjects, projectPage, totalPages, pageNumbers, searchQuery, sortMode, genreFilter, sortOptions, genreFilterOptions, projectName, saveState, step, stepOptions, stepModel, scenes, activeSceneId, scene, genreOptions, toneOptions, shotLengthOptions, promptModeOptions, refChips, refItems, refLightboxIndex, refReorder, castForm, bgForm, cuts, selectedId, selectedCut, selectedIndex, cutItems, cutLightboxIndex, quickEdits, retouch, regenAsk, continuity, quickEditOpen, linkPanelOpen, selectCut, onVoiceCommand, bbLink, scenePackage, projectLink, viewMode, viewModeOptions, onFlexClick, onFlexKey } = useFlexBoard()

// when이 참이면 div로 감싸고, 거짓이면 자식만 그대로 둔다 (기기별 감싸기 차이용).
const Wrap = (p, { slots, attrs }) => (p.when ? h('div', attrs, slots.default?.()) : slots.default?.())
Wrap.props = { when: Boolean }
Wrap.inheritAttrs = false

// 섹션 껍데기: 기기마다 id·크기·제목이 다르다.
const ROOT = {
  pc: { id: 'screen-41', class: 'screen flex flex-col', 'data-title': '41 PC · Flex Board', style: 'position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)' },
  ta: { id: 'screen-ta-41', class: 'screen flex flex-col', 'data-title': '41 태블릿 · Flex Board', style: 'position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)' },
  mo: { id: 'mo-41', class: 'screen', 'data-title': '41 모바일 · Flex Board', style: 'background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden' },
}

// 기기별 배치 클래스. PC는 설정·결과를 가로 2단, 태블릿·모바일은 세로로 쌓는다.
const LAYOUT = {
  pc: {
    frame: 'flex min-h-0 flex-1',
    main: 'flex min-w-0 flex-1 flex-col',
    list: 'x-page-pc min-h-0 flex-1 overflow-y-auto py-6',
    search: 'relative w-[320px]',
    listGrid: 'grid-cols-4',
    skeletons: 8,
    newProject: 'min-h-[212px]',
    toolbar: 'border-b border-(--x-border) px-5 py-3',
    nameInput: 'w-[200px]',
    stepRow: 'border-b border-(--x-border) px-5 py-2.5',
    stepSeg: 'w-[460px] max-w-full',
    settings: 'mx-auto w-[760px] max-w-full shrink-0 overflow-y-auto px-5 py-4',
    results: 'flex min-h-0 min-w-0 flex-1',
    cutGrid: 'shrink-0 gap-3 pr-1',
    cutCols: ['grid-cols-4', 'grid-cols-3'],
    linkAside: 'w-[340px] shrink-0 overflow-y-auto border-l border-(--x-border) bg-(--x-card-muted) px-4 py-4',
  },
  ta: {
    main: 'min-h-0 flex-1 overflow-y-auto',
    list: 'x-page-ta py-6',
    search: 'relative w-[280px]',
    listGrid: 'grid-cols-3',
    skeletons: 8,
    newProject: 'min-h-[212px]',
    workspace: 'x-page-ta py-5',
    toolbar: 'rounded-(--x-radius-md) border border-(--x-border) p-3',
    nameInput: 'w-[200px]',
    stepRow: 'mt-4',
    stepSeg: 'min-w-0 flex-1',
    settings: 'mt-4 rounded-(--x-radius-md) border border-(--x-border) p-4',
    results: 'mt-4',
    cutGrid: 'gap-3',
    cutCols: ['grid-cols-4', 'grid-cols-3'],
    linkAside: 'mt-4 w-full rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-4',
  },
  mo: {
    frame: 'mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)',
    main: 'min-w-0 flex-1',
    list: 'x-page-mo py-4',
    search: 'relative w-full min-w-0 flex-1 basis-full',
    listGrid: 'grid-cols-1',
    skeletons: 3,
    newProject: 'min-h-[120px]',
    workspace: 'x-page-mo py-4',
    toolbar: 'rounded-(--x-radius-md) border border-(--x-border) p-3',
    nameInput: 'min-w-0 flex-1',
    stepRow: 'mt-4',
    // 모바일 단계 탭: 한 줄을 다 쓰고, 칸이 좁으면 글자를 두 줄로 (h-11 안에서) — 잘림 방지
    stepSeg: 'min-w-0 flex-1 basis-full [&_[role=radio]]:whitespace-normal [&_[role=radio]]:text-center [&_[role=radio]]:leading-tight',
    settings: 'mt-4 rounded-(--x-radius-md) border border-(--x-border) p-4',
    results: 'mt-4',
    cutGrid: 'gap-2',
    cutCols: ['grid-cols-3', 'grid-cols-1'],
    linkAside: 'mt-4 w-full rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-4',
  },
}

const pc = computed(() => props.device === 'pc')
const mo = computed(() => props.device === 'mo')
const L = computed(() => LAYOUT[props.device])
// 같은 기기의 다른 화면 주소: PC #screen-N, 태블릿 #screen-ta-N, 모바일 #mo-N
const link = (n) => ({ pc: `#screen-${n}`, ta: `#screen-ta-${n}`, mo: `#mo-${n}` })[props.device]

// 헤더·사이드바는 셸 헤더 하나로 통일 (Cha 2026-12-17). 보드 안에는 도구 영역만 둔다.
// 보조 버튼: 색·테두리·글자 크기는 XButton(variant)이 정한다. 높이 36 = 같은 줄 입력칸(--x-input-height)과 맞춤.
const btn = 'h-9 shrink-0 whitespace-nowrap px-3'
const input = 'w-full rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) px-3 py-2 text-(length:--x-text-sm) text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)'
const label = 'x-label mt-4'
const onCutEdit = (cut) => { selectCut(cut); step.value = 3 }
</script>

<template>
<section v-bind="ROOT[device]" @click="onFlexClick" @keyup="onFlexKey">
<Wrap :when="device !== 'ta'" :class="L.frame">
  <XHeader v-if="mo" device="mo" class="h-[72px] gap-2 px-3.5">
    <XButton as="a" href="#mo-03" variant="outline" aria-label="뒤로" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><ArrowLeft :size="15" /></XButton>
    <strong class="ml-2 whitespace-nowrap text-[14px]">Flex Board</strong>
    <span class="flex-1" />
    <XChip class="px-2.5 py-1.5 text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge variant="balance" /></XChip>
  </XHeader>
  <main :class="L.main">
    <!-- ── 상태 1: 프로젝트 목록 ── -->
    <div v-if="screen === 'list'" :class="L.list">
      <h1 class="x-h2 m-0">Flex Board</h1>
      <p class="m-0 mt-1.5 text-(length:--x-text-sm) text-(--x-text-2)">Seedance 2.5에 최적화된 AI 스토리보드 툴이에요. 시나리오를 CUT으로 나누고, 컷마다 그림·대사·효과음을 다듬어요.</p>
      <div class="mt-3 flex flex-wrap gap-2 text-(length:--x-text-xs) leading-snug">
        <p class="m-0 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-(--x-text-2)">인증 전에는 하루 1회 무료로 쓸 수 있어요. 본인인증을 마치면 제한이 풀려요.</p>
        <p class="m-0 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-(--x-text-2)">AI 처음 실행 ✦ 100 · 수정해 다시 실행할 때마다 ✦ 50 · 쓰지 않으면 0크레딧 · 새 그림은 장당 8~14cr 별도 · 손편집 무료예요.</p>
      </div>
      <div class="mt-5 flex flex-wrap items-center gap-2">
        <span :class="L.search"><Search :size="15" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-(--x-text-3)" /><input v-model="searchQuery" type="search" aria-label="프로젝트 검색" placeholder="불러온 프로젝트에서 검색" :class="input" class="pl-8"></span>
        <select v-model="sortMode" aria-label="정렬" class="h-9 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) px-2.5 text-(length:--x-text-xs) text-(--x-text)"><option v-for="o in sortOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select>
        <select v-model="genreFilter" aria-label="장르 필터" class="h-9 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) px-2.5 text-(length:--x-text-xs) text-(--x-text)"><option v-for="o in genreFilterOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select>
        <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ filteredProjects.length }}개 프로젝트</span>
      </div>
      <div v-if="loading" class="mt-4 grid gap-4" :class="L.listGrid" aria-busy="true" aria-label="프로젝트 불러오는 중">
        <div v-for="n in L.skeletons" :key="n" class="animate-pulse rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-3"><div class="h-[130px] rounded-(--x-radius-sm) bg-(--x-chip)" /><div class="mt-3 h-3 w-2/3 rounded bg-(--x-chip)" /><div class="mt-2 h-3 w-1/3 rounded bg-(--x-chip)" /></div>
      </div>
      <div v-else-if="!filteredProjects.length" class="mt-4 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) px-6 py-14 text-center">
        <p class="m-0 text-[14px] font-semibold">조건에 맞는 프로젝트가 없어요</p>
        <p class="m-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">검색어나 장르 필터를 바꿔 보세요.</p>
        <XButton variant="secondary" data-act="clear-search" class="mt-4 h-9 px-4">검색 초기화</XButton>
      </div>
      <div v-else v-auto-animate class="mt-4 grid gap-4" :class="L.listGrid">
        <button type="button" data-act="new-project" class="flex flex-col items-center justify-center gap-2 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) bg-(--x-card-muted) text-(length:--x-text-sm) font-semibold text-(--x-text-2) transition hover:border-(--x-brand) hover:text-(--x-brand)" :class="L.newProject"><Plus :size="22" />새 프로젝트</button>
        <article v-for="p in pagedProjects" :key="p.id" data-act="open-project" :data-arg="p.id" class="cursor-pointer overflow-hidden rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) transition hover:border-(--x-border-strong)">
          <img :src="p.thumb" :alt="`${p.name} 썸네일`" class="block h-[130px] w-full object-cover" loading="lazy">
          <div class="p-3">
            <div class="flex items-start justify-between gap-2">
              <button type="button" data-act="open-project" :data-arg="p.id" :aria-label="`${p.name} 열기`" class="m-0 min-w-0 truncate bg-transparent p-0 text-left text-(length:--x-text-sm) font-semibold text-(--x-text)">{{ p.name }}</button>
              <XButton variant="ghost" size="icon" data-act="delete-project" :data-arg="p.id" :aria-label="`${p.name} 삭제`" title="프로젝트 삭제" class="shrink-0 text-(--x-text-3) hover:text-(--x-error)"><Trash2 :size="14" /></XButton>
            </div>
            <p class="m-0 mt-1 flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><XChip class="px-2 py-0.5">{{ p.genre }}</XChip>CUT {{ p.cuts }}개 · 수정 {{ p.updatedLabel }}</p>
          </div>
        </article>
      </div>
      <nav v-if="totalPages > 1" aria-label="프로젝트 페이지" class="mt-5 flex items-center justify-center gap-2 pb-2">
        <button type="button" data-act="page-prev" :disabled="projectPage <= 1" aria-label="이전 페이지" class="flex h-9 w-9 items-center justify-center rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) text-[14px] text-(--x-text) disabled:opacity-40">‹</button>
        <button v-for="n in pageNumbers" :key="n" type="button" data-act="page" :data-arg="n" :aria-current="n === projectPage ? 'page' : undefined" class="h-9 min-w-9 rounded-(--x-radius-md) border px-2 text-(length:--x-text-xs)" :class="n === projectPage ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text)'">{{ n }}</button>
        <span class="px-1 text-(length:--x-text-xs) text-(--x-text-3)">{{ projectPage }} / {{ totalPages }}</span>
        <button type="button" data-act="page-next" :disabled="projectPage >= totalPages" aria-label="다음 페이지" class="flex h-9 w-9 items-center justify-center rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) text-[14px] text-(--x-text) disabled:opacity-40">›</button>
      </nav>
    </div>

    <!-- ── 상태 2: 워크스페이스(편집) ── -->
    <Wrap v-else :when="!pc" :class="L.workspace">
      <template v-if="mo">
        <p class="m-0 mb-1 text-(length:--x-text-sm) text-(--x-text-3)"><button type="button" data-act="back-list" class="text-(--x-text-3)">← Projects</button> <span aria-hidden="true">/</span> <strong class="text-(--x-text)">{{ projectName }}</strong></p>
        <h2 class="x-h2 m-0">{{ projectName }}</h2>
        <p class="m-0 mt-1 mb-3 text-(length:--x-text-sm) text-(--x-text-3)">{{ cuts.length }} CUTs · 모델 자동</p>
        <p class="m-0 mb-3 text-(length:--x-text-xs) text-(--x-text-3)">버튼 순서: 텍스트 프리뷰 → <strong class="text-(--x-brand)">이미지 생성</strong> → Seedance</p>
      </template>
      <div class="flex flex-wrap items-center gap-x-3 gap-y-2" :class="L.toolbar">
        <XButton variant="outline" data-act="back-list" class="h-9 shrink-0 gap-1 px-2.5"><ArrowLeft :size="14" />프로젝트 목록</XButton>
        <input v-model="projectName" aria-label="프로젝트 이름" class="h-9 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) px-3 text-(length:--x-text-sm) font-semibold text-(--x-text) outline-none focus:border-(--x-brand)" :class="L.nameInput">
        <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ cuts.length }}개 CUT</span>
        <div class="flex-1" />
        <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ saveState }}</span>
        <XButton variant="outline" data-act="preview-gen" :class="btn">텍스트 프리뷰 · ✦ 100</XButton>
        <XButton data-act="image-gen" class="h-11 shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm) font-bold">그림 생성 · 장당 ✦8~14</XButton>
        <XButton variant="outline" data-act="clear-sheet" :class="btn">Clear Sheet</XButton>
        <XButton variant="outline" data-act="sheet-download" :class="btn">Download CUT ZIP</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-3" :class="L.stepRow">
        <SegmentControl v-model="stepModel" aria-label="설정 단계" tone="neutral" size="sm" :class="L.stepSeg" :options="stepOptions" />
        <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ step === 3 ? '생성 결과 캔버스' : '설정' }}</span>
      </div>
      <Wrap :when="pc" class="flex min-h-0 flex-1">
        <!-- 탭 분리: ①② 설정 열만, ③ 결과 캔버스만 (운영 bandTabActive) -->
        <div v-if="step !== 3" class="flx-v2-settings-column" :class="L.settings">
          <template v-if="step === 1">
            <div class="mt-4 flex flex-wrap items-center gap-2">
              <button v-for="s in scenes" :key="s.id" type="button" data-act="scene-select" :data-arg="s.id" class="h-8 rounded-full border px-3 text-(length:--x-text-xs)" :class="s.id === activeSceneId ? 'border-(--x-brand) bg-(--x-brand)/10 font-semibold text-(--x-brand)' : 'border-(--x-border) bg-(--x-chip) text-(--x-text)'">{{ s.name }}</button>
              <button type="button" data-act="scene-add" class="flex h-8 items-center gap-1 rounded-full border border-dashed border-(--x-border-strong) px-3 text-(length:--x-text-xs) text-(--x-text-2)"><Plus :size="13" />Scene 추가</button>
              <button type="button" data-act="scene-delete" aria-label="Scene 삭제" title="Scene 삭제" class="flex h-8 w-8 items-center justify-center rounded-full border border-(--x-border) text-(--x-text-3) hover:text-(--x-error)"><Trash2 :size="13" /></button>
            </div>
            <h3 class="x-h3 m-0 mt-4">1. Project Selection</h3>
            <label :class="label">Prompt Intake Mode</label>
            <SegmentControl v-model="scene.promptMode" aria-label="Prompt Intake Mode" variant="chips" class="mt-1.5" :options="promptModeOptions" />
            <label :class="label">Project Name</label>
            <input v-model="projectName" aria-label="Project Name" placeholder="My Storyboard Project" :class="input" class="mt-1.5">
            <label :class="label">Scenario</label>
            <textarea v-model="scene.scenario" rows="4" aria-label="시나리오" placeholder="Enter your cinematic vision." :class="input" class="mt-1.5 resize-none leading-relaxed" />
            <label :class="label">Genre</label>
            <SegmentControl v-model="scene.genre" aria-label="장르" variant="chips" class="mt-1.5" :options="genreOptions" />
            <label :class="label">Tone / Mood</label>
            <SegmentControl v-model="scene.tone" aria-label="톤 / 무드" variant="chips" class="mt-1.5" :options="toneOptions" />
            <div class="mt-4 flex items-center justify-between text-(length:--x-text-sm)">
              <span class="x-label">패널 수</span>
              <span class="flex items-center gap-2"><button type="button" data-act="panel-minus" aria-label="패널 수 줄이기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount <= 1">−</button><strong class="min-w-[20px] text-center">{{ scene.panelCount }}</strong><button type="button" data-act="panel-plus" aria-label="패널 수 늘리기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount >= 36">+</button></span>
            </div>
            <div class="mt-4 flex items-center justify-between gap-2">
              <span class="x-label">샷 길이</span>
              <SegmentControl v-model="scene.shotLength" aria-label="샷 길이" variant="chips" :options="shotLengthOptions" />
            </div>
            <p class="m-0 mt-4 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) px-3 py-2.5 text-(length:--x-text-xs) leading-snug text-(--x-text-3)">After saving, you can continue setting cast, background, and shot length from Scene Settings in the project detail view.</p>
            <XButton data-act="save-project" class="mt-3 h-11 w-full font-bold">Save project ✦</XButton>
          </template>
          <template v-else-if="step === 2">
            <div class="mt-4 flex items-center justify-between gap-2"><h3 class="x-h3 m-0">Reference Assets</h3><XButton variant="secondary" data-act="add-reference" class="h-9 shrink-0 px-3">+ Add Reference</XButton></div>
            <div class="mt-3">
              <div class="flex items-center justify-between gap-2"><span class="x-label">Cast + Background</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ refChips.length }}개 참조</span></div>
              <div class="mt-2 flex gap-2 overflow-x-auto pb-1" role="list" aria-label="Cast와 Background 참조">
                <button v-for="(chip, i) in refChips" :key="chip.id" v-bind="refReorder.bind(chip, i)" type="button" data-act="ref-open" :data-arg="i" style="--ref-radius:12px" :aria-label="`${chip.text}, @Image${i + 1}, 전체 ${refChips.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="w-[132px] shrink-0 overflow-hidden rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) text-left transition hover:border-(--x-border-strong) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">
                  <img :src="chip.img" :alt="chip.text" class="block h-[72px] w-full object-cover" loading="lazy">
                  <span class="block p-2">
                    <span class="flex items-center gap-1"><XChip active class="px-1.5 py-px text-[11px] font-bold">@Image{{ i + 1 }}</XChip><XChip class="px-1.5 py-px text-[11px] font-semibold text-(--x-text-2)">{{ chip.type }}</XChip><span data-ref-handle aria-hidden="true" class="ref-chip-handle ml-auto flex items-center text-(--x-text-dim)"><GripVertical :size="12" /></span></span>
                    <span class="mt-1 block truncate text-(length:--x-text-xs) font-semibold text-(--x-text)">{{ chip.label }}</span>
                  </span>
                </button>
              </div>
              <p class="m-0 mt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">끌어서 순서 바꾸기 · 프롬프트에서는 @Image1부터 이 순서로 불러요</p>
              <span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span>
            </div>
            <LibraryReferencePanel target="flex" compact empty-slots :accept="['image','character','background','video','audio']" :limit="12" class="mt-3" />
            <label :class="label">등장인물 추가</label>
            <div class="mt-1.5 grid grid-cols-2 gap-2">
              <input v-model="castForm.name" aria-label="캐릭터 이름" placeholder="캐릭터 이름" :class="input">
              <input v-model="castForm.role" aria-label="역할 이름" placeholder="역할 이름" :class="input">
              <input v-model="castForm.look" aria-label="외형 노트" placeholder="외형 노트" :class="input">
              <input v-model="castForm.pose" aria-label="위치 / 포즈" placeholder="위치 / 포즈" :class="input">
            </div>
            <div class="mt-2 flex gap-2">
              <XButton variant="outline" data-act="face-upload" class="h-9 flex-1"><Upload :size="13" />얼굴 원본</XButton>
              <XButton variant="secondary" data-act="cast-add" class="h-9 flex-1">참조 추가</XButton>
            </div>
            <label :class="label">배경 추가</label>
            <input v-model="bgForm.desc" aria-label="배경 묘사" placeholder="배경 묘사 (예: 비 오는 골목)" :class="input" class="mt-1.5">
            <div class="mt-2 flex gap-2">
              <XButton variant="outline" data-act="bg-upload" class="h-9 flex-1"><Upload :size="13" />배경 이미지</XButton>
              <XButton variant="secondary" data-act="bg-add" class="h-9 flex-1">참조 추가</XButton>
            </div>
            <div class="sticky bottom-0 mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) p-3" aria-label="장면 생성 설정">
              <span class="flex items-center gap-2"><span class="x-label">패널 수</span><button type="button" data-act="panel-minus" aria-label="패널 수 줄이기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount <= 1">−</button><strong class="min-w-[20px] text-center text-(length:--x-text-sm)">{{ scene.panelCount }}</strong><button type="button" data-act="panel-plus" aria-label="패널 수 늘리기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount >= 36">+</button></span>
              <span class="flex items-center gap-2"><span class="x-label">샷 길이</span><SegmentControl v-model="scene.shotLength" aria-label="샷 길이" variant="chips" :options="shotLengthOptions" /></span>
              <XButton data-act="preview-gen" class="h-11 min-w-[180px] shrink-0 grow px-4 font-bold">텍스트 프리뷰 생성 · ✦ 100</XButton>
            </div>
          </template>
          <div class="mt-6 space-y-1 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-(length:--x-text-xs) leading-snug text-(--x-text-2)">
            <p class="m-0">인증 전에는 하루 1회 무료로 쓸 수 있어요. 본인인증을 마치면 제한이 풀려요.</p>
            <p class="m-0">AI 처음 실행 ✦ 100 · 수정해 다시 실행할 때마다 ✦ 50 · 쓰지 않으면 0크레딧 · 새 그림은 장당 8~14cr 별도 · 손편집 무료예요.</p>
          </div>
        </div>

        <!-- 결과 영역: ③ 패널 편집 탭에서만 보이는 캔버스 + 블로킹 연계 (PC는 오른쪽 340px, 그 외는 아래) -->
        <div v-if="step === 3" class="flx-v2-results-column" :class="L.results">
          <Wrap :when="pc" class="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto px-5 py-4">
            <div class="flex flex-wrap items-center gap-2">
              <SegmentControl v-model="viewMode" aria-label="보기 모드" tone="neutral" size="sm" class="w-[140px] shrink-0" :options="viewModeOptions" />
              <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ viewMode === 'sheet' ? '시트' : '패널' }} 보기 · {{ cuts.length }}개 CUT</span>
              <div class="flex-1" />
              <XButton variant="outline" data-act="upload-cut" :class="btn"><Upload :size="13" />이미지 업로드</XButton>
              <XButton variant="outline" data-act="link-toggle" :aria-pressed="linkPanelOpen" :class="btn">블로킹 연계<XChip class="px-1.5 py-px text-[11px] font-bold" :active="projectLink">{{ projectLink ? '연결됨' : '연결 전' }}</XChip></XButton>
            </div>
            <p class="m-0 mt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">{{ mo ? '' : '버튼 순서: 텍스트 프리뷰 → 이미지 생성 → Seedance · ' }}스토리보드 검토에는 크레딧이 들지 않습니다 · 편집할 CUT을 선택해 이미지 설정을 수정하세요 · 끌어서 순서 바꾸기</p>
            <VueDraggableNext v-model="cuts" v-auto-animate tag="div" class="mt-3 grid auto-rows-max content-start" :class="[L.cutGrid, viewMode === 'sheet' ? L.cutCols[0] : L.cutCols[1]]" handle=".cut-drag-handle" :animation="150" ghost-class="cut-drag-ghost" chosen-class="cut-drag-chosen">
              <FlexCutCard v-for="(cut, i) in cuts" :key="cut.id" :cut="cut" :index="i" :selected="cut.id === selectedId" :confirmed="bbLink.confirmed && bbLink.cutId === cut.id" :bb-desc="bbLink.desc" :bb-meta="`${bbLink.camera} · ${bbLink.people}`" :variant="viewMode === 'sheet' ? 'sheet' : device" @select="selectCut(cut)" @expand="cutLightboxIndex = i" @edit="onCutEdit(cut)" @download="toast('CUT 이미지를 다운로드해요 (목업)')" @upload="toast('CUT 이미지를 업로드해요 (목업)')" />
            </VueDraggableNext>
            <section v-if="quickEditOpen" aria-label="선택 컷 빠른 수정" class="relative mt-3 max-h-[320px] shrink-0 overflow-y-auto rounded-(--x-radius-md) border border-(--x-brand)/60 bg-(--x-elevated) p-3 shadow-lg">
              <span aria-hidden="true" class="absolute -top-2 left-10 h-4 w-4 rotate-45 border-l border-t border-(--x-brand)/60 bg-(--x-elevated)" />
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="m-0 text-[14px] font-bold">CUT {{ selectedIndex + 1 }} 빠른 수정</h3>
                <XChip class="px-2 py-0.5 text-[11px] font-semibold text-(--x-text-2)">{{ selectedCut.currentVersionId }} 버전</XChip>
                <div class="flex-1" />
                <XButton variant="outline" data-act="quick-expand" :class="btn">상세 편집</XButton>
                <XButton variant="outline" data-act="quick-close" :class="btn">닫기</XButton>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-2" aria-label="컷 버전">
                <span class="x-label">버전</span>
                <button v-for="v in selectedCut.versions" :key="v.id" type="button" data-act="version-select" :data-arg="v.id" :aria-pressed="v.id === selectedCut.currentVersionId" class="relative overflow-hidden rounded-(--x-radius-sm) border text-left" :class="v.id === selectedCut.currentVersionId ? 'border-(--x-brand) ring-2 ring-(--x-brand)/40' : 'border-(--x-border)'">
                  <img :src="v.img" :alt="`CUT ${selectedIndex + 1} ${v.label}`" class="block aspect-[18/11] h-11 w-[72px] object-cover" loading="lazy">
                  <span class="absolute bottom-0 left-0 bg-(--x-black)/60 px-1.5 py-px text-[11px] font-bold text-(--x-white)">{{ v.label }}<template v-if="v.id === selectedCut.currentVersionId"> · 현재</template></span>
                </button>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-2" aria-label="컷 참조">
                <span class="x-label">참조</span>
                <span v-for="(chip, i) in refChips" :key="chip.id" class="flex items-center gap-2 rounded-full bg-(--x-chip) py-0.5 pl-0.5 pr-2 text-[11px] text-(--x-text-2)"><img :src="chip.img" :alt="chip.text" class="h-6 w-8 rounded-full object-cover" loading="lazy">@Image{{ i + 1 }} {{ chip.type }} · {{ chip.label }}</span>
              </div>
              <div class="mt-3 grid gap-2 sm:grid-cols-3">
                <label class="block"><span class="x-label">설명</span><textarea v-model="selectedCut.desc" rows="2" aria-label="CUT 설명" :class="input" class="mt-1 resize-none" /></label>
                <label class="block"><span class="x-label">대사</span><input v-model="selectedCut.dialogue" aria-label="대사" :class="input" class="mt-1"></label>
                <label class="block"><span class="x-label">효과음</span><input v-model="selectedCut.sound" aria-label="효과음" :class="input" class="mt-1"></label>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-2">
                <span class="x-label">빠른 편집</span>
                <button v-for="q in quickEdits" :key="q" type="button" data-act="quick-edit" :data-arg="q" class="h-8 rounded-full border px-3 text-(length:--x-text-xs)" :class="retouch === q ? 'border-(--x-brand) bg-(--x-brand)/10 font-semibold text-(--x-brand)' : 'border-(--x-border) bg-(--x-chip) text-(--x-text)'">{{ q }}</button>
              </div>
              <label class="mt-3 block"><span class="x-label">리터치</span><textarea v-model="retouch" rows="2" aria-label="리터치 지시" placeholder="고치고 싶은 부분을 적어 주세요" :class="input" class="mt-1 resize-none" /></label>
              <XButton v-if="!regenAsk" data-act="regen-ask" class="mt-3 h-11 w-full font-bold">이 CUT 다시 생성 · ✦ 50</XButton>
              <div v-else class="mt-3 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-card-muted) p-3">
                <p class="m-0 text-(length:--x-text-xs) leading-snug text-(--x-text-2)">CUT {{ selectedIndex + 1 }}을(를) 다시 생성할까요? 수정 재실행으로 ✦ 50이 차감돼요.</p>
                <div class="mt-2.5 flex gap-2">
                  <XButton variant="outline" data-act="regen-cancel" class="h-9 flex-1">취소</XButton>
                  <XButton data-act="regen-confirm" class="h-9 flex-1 font-bold">다시 생성</XButton>
                </div>
              </div>
            </section>
            <!-- 하단 막대: PC·태블릿은 한 줄, 모바일은 세로로 나눈다 -->
            <div v-if="!mo" class="mt-3 shrink-0 border-t border-(--x-border) pt-3">
              <div class="flex flex-wrap items-center gap-2">
                <XButton variant="outline" data-act="prompt-fix" :class="btn"><Sparkles :size="13" />프롬프트 자동 보정</XButton>
                <button type="button" data-act="continuity" :aria-pressed="continuity" class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-soft)"><span class="flex h-5 w-9 items-center rounded-full px-0.5 transition-colors" :class="continuity ? 'bg-(--x-brand)' : 'bg-(--x-border)'"><span class="h-4 w-4 rounded-full transition-transform" :class="continuity ? 'translate-x-4 bg-(--x-on-brand)' : 'translate-x-0 bg-(--x-text)'" /></span>연속성 참조</button>
                <span class="text-(length:--x-text-xs) text-(--x-text-3)">장면 패키지 총 {{ scenePackage.totalSec }}초 · 컷 {{ scenePackage.items.length }}개<span v-if="projectLink"> · 프로젝트 연결됨</span></span>
                <div class="flex-1" />
                <EditCommandBar @command="onVoiceCommand" />
                <XButton as="a" :href="link(42)" data-act="blocking" variant="outline" :class="btn">Blocking Board로 보내기 (컷 그림→3D 위치)</XButton>
              </div>
            </div>
            <div v-else class="mt-4 border-t border-(--x-border) pt-3">
              <div class="flex flex-wrap items-center gap-2">
                <XButton variant="outline" data-act="prompt-fix" :class="btn"><Sparkles :size="13" />프롬프트 자동 보정</XButton>
                <button type="button" data-act="continuity" :aria-pressed="continuity" class="flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-soft)"><span class="flex h-5 w-9 items-center rounded-full px-0.5 transition-colors" :class="continuity ? 'bg-(--x-brand)' : 'bg-(--x-border)'"><span class="h-4 w-4 rounded-full transition-transform" :class="continuity ? 'translate-x-4 bg-(--x-on-brand)' : 'translate-x-0 bg-(--x-text)'" /></span>연속성 참조</button>
              </div>
              <p class="m-0 mt-3 text-(length:--x-text-xs) text-(--x-text-3)">장면 패키지 총 {{ scenePackage.totalSec }}초 · 컷 {{ scenePackage.items.length }}개<span v-if="projectLink"> · 프로젝트 연결됨</span></p>
              <div class="mt-2 min-w-0 basis-full"><EditCommandBar @command="onVoiceCommand" /></div>
              <div class="mt-2 flex gap-2">
                <XButton as="a" :href="link(42)" data-act="blocking" variant="outline" class="h-11 min-w-0 flex-1 whitespace-nowrap px-2">Blocking Board로 보내기 (컷 그림→3D 위치)</XButton>
              </div>
            </div>
          </Wrap>
          <aside v-if="linkPanelOpen" aria-label="Blocking Board 연계" :class="L.linkAside">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h3 class="x-h3 m-0">블로킹 연계</h3>
                <p class="m-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">{{ cuts.length }}개 CUT을 Blocking Board로 보내요.</p>
              </div>
              <XButton variant="outline" data-act="link-close" class="h-8 shrink-0 px-2.5">닫기</XButton>
            </div>
            <p class="m-0 mt-3 flex items-center gap-2 text-(length:--x-text-xs)"><XChip class="px-2 py-0.5 font-bold" :active="projectLink">{{ projectLink ? '연결됨' : '연결 전' }}</XChip><span class="text-(--x-text-2)">{{ projectLink ? '프로젝트 연결됨' : '아직 연결되지 않았어요' }}</span></p>
            <dl class="mt-3 space-y-1.5 text-(length:--x-text-xs)">
              <div class="flex justify-between gap-2"><dt class="text-(--x-text-3)">컷 수</dt><dd class="m-0 font-semibold">{{ cuts.length }}</dd></div>
              <div class="flex justify-between gap-2"><dt class="text-(--x-text-3)">총 길이</dt><dd class="m-0 font-semibold">{{ scenePackage.totalSec }}초</dd></div>
              <div class="flex justify-between gap-2"><dt class="text-(--x-text-3)">저장 상태</dt><dd class="m-0 font-semibold">{{ saveState }}</dd></div>
            </dl>
            <div class="mt-3 flex h-9 overflow-hidden rounded-(--x-radius-sm) border border-(--x-border)" aria-label="컷 길이 구성">
              <div v-for="(item, i) in scenePackage.items" :key="item.cutId" class="flex min-w-0 items-center justify-center border-r border-(--x-border) bg-(--x-brand)/15 text-[11px] font-semibold text-(--x-text-2) last:border-r-0" :style="{ flexGrow: item.durationSec ?? 1 }">{{ i + 1 }}</div>
            </div>
            <div class="mt-1 flex justify-between text-[11px] text-(--x-text-3)"><span>0초</span><span>{{ scenePackage.totalSec }}초</span></div>
            <ul class="m-0 mt-3 list-none space-y-1 p-0 text-(length:--x-text-xs) text-(--x-text-2)">
              <li>{{ scenePackage.missingLengthIds.length ? '길이가 비어 있는 컷이 있어요' : '✓ 길이 입력 완료' }}</li>
              <li>{{ scenePackage.totalSec >= 4 && scenePackage.totalSec <= 30 ? '✓ 장면 길이 권장 범위 안이에요' : '장면 길이는 4~30초를 권장해요' }}</li>
            </ul>
            <XButton as="a" :href="link(42)" data-act="blocking" class="mt-4 h-11 w-full whitespace-nowrap px-4 text-(length:--x-text-sm) font-bold">Blocking Board로 보내기 (컷 그림→3D 위치)</XButton>
          </aside>
        </div>
      </Wrap>
    </Wrap>
  </main>
  <nav v-if="mo" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-[8px]">
    <XButton as="a" href="#mo-03" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><House :size="12" /><span>스튜디오</span></XButton>
    <XButton as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent"><ImageIcon :size="12" /><span>이미지</span></XButton>
    <XButton as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent"><Play :size="12" /><span>영상</span></XButton>
    <XButton as="a" href="#mo-11" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent"><Folder :size="12" /><span>프로젝트</span></XButton>
    <XButton as="a" href="#mo-14" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent"><Ellipsis :size="12" /><span>더보기</span></XButton>
  </nav>
</Wrap>
<ReferenceLightbox v-model="refLightboxIndex" :items="refItems" />
<ReferenceLightbox v-model="cutLightboxIndex" :items="cutItems" />
</section>
</template>

<style>
/* CUT 드래그 상태 (VueDraggable/Sortable 클래스) */
.cut-drag-handle { cursor: grab; touch-action: none; }
.cut-drag-handle:active { cursor: grabbing; }
.cut-drag-ghost { opacity: 0.35; }
.cut-drag-chosen { outline: 2px solid var(--x-brand); outline-offset: -2px; }
</style>
