<!-- Flex Board — 41 PC·태블릿·모바일 공용 구현.
     viewer-1208 래퍼(pc/ta/mo-41)는 device prop만 넘기는 얇은 파일이고,
     기기별 본문 마크업은 원문 그대로 아래 device 분기에 보존했다.
     <section> 껍데기까지 여기 있는 이유: 섹션에 붙은 클릭·키 위임
     (@click="onFlexClick" @keyup="onFlexKey")이 useFlexBoard 상태와 한 몸이라
     래퍼에 껍데기를 남기면 핸들러를 넘길 수 없다. DOM 구조·속성은 전과 동일하다.
     상태·옵션·클릭 위임은 composables/useFlexBoard 공유, 계산 로직 없음(목업). -->
<script setup>
import { toast } from 'vue-sonner'
import { useFlexBoard } from '~/composables/useFlexBoard'
import FlexCutCard from '~/components/FlexCutCard.vue'
import { ArrowLeft, ArrowRight, Check, Clapperboard, GripVertical, Image as ImageIcon, Plus, ScanSearch, Search, Sparkles, Trash2, TriangleAlert, Upload, WandSparkles } from '@lucide/vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { vAutoAnimate } from '@formkit/auto-animate/vue'

const props = defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})
// 보드에서 만든 컷을 영상 생성(13)으로 넘긴다 — 기기별 화면 주소
const videoHref = computed(() => (props.device === 'ta' ? '#screen-ta-13' : props.device === 'mo' ? '#mo-13' : '#screen-13'))
// 생성 실패 카드의 가이드 보기 — 가이드(24) 화면
const guideHref = computed(() => (props.device === 'ta' ? '#screen-ta-24' : props.device === 'mo' ? '#mo-24' : '#screen-24'))

const { previewDone, screen, loading, filteredProjects, pagedProjects, projectPage, totalPages, pageNumbers, searchQuery, sortMode, genreFilter, sortOptions, genreFilterOptions, projectName, saveState, imageModel, imageModelOptions, textModel, textModelOptions, viewMode, viewModeOptions, step, stepOptions, stepModel, scenes, activeSceneId, scene, genreOptions, toneOptions, shotLengthOptions, promptModeOptions, promptModeDesc, refChips, refItems, refLightboxIndex, refReorder, castForm, bgForm, cuts, selectedId, selectedCut, selectedIndex, cutItems, cutLightboxIndex, quickEdits, retouch, regenAsk, continuity, quickEditOpen, linkPanelOpen, selectCut, onVoiceCommand, bbLink, scenePackage, projectLink, genFail, genFailIndex, checkOpen, checks, onFlexClick, onFlexKey } = useFlexBoard()
// 헤더·사이드바는 셸 헤더 하나로 통일 (Cha 2026-12-17). 보드 안에는 도구 영역만 둔다.
const btn = 'h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-(length:--x-text-xs) text-(--x-text)'
const input = 'w-full rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) px-3 py-2 text-(length:--x-text-sm) text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)'
const label = 'mt-4 block text-(length:--x-text-xs) font-semibold text-(--x-text-3)'
const onCutEdit = (cut) => { selectCut(cut); step.value = 3 }
</script>

<template>
  
<section id="screen-41" class="screen flex flex-col" data-title="41 PC · Flex Board" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)" @click="onFlexClick" @keyup="onFlexKey">
  <ShellStudioModeBar studio="board" current="flex" />
  <div class="flex min-h-0 flex-1">

    <main class="flex min-w-0 flex-1 flex-col">
      <!-- ── 상태 1: 프로젝트 목록 ── -->
      <div v-if="screen === 'list'" class="min-h-0 flex-1 overflow-y-auto">
       <div class="x-page">
        <!-- F12: 대표 행동(새 프로젝트)은 머리말 오른쪽 주 버튼 하나 -->
        <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div class="x-page-head mb-0!">
            <p class="x-eyebrow">스튜디오 / Flex Board</p>
            <h1 class="x-h1">Flex Board</h1>
            <p class="x-subtitle">Seedance 2.5에 최적화된 AI 스토리보드 툴이에요. 시나리오를 CUT으로 나누고, 컷마다 그림·대사·효과음을 다듬어요.</p>
          </div>
          <XButton data-act="new-project" class="h-11 shrink-0 gap-1.5 px-5 font-bold"><Plus :size="18" aria-hidden="true" />새 프로젝트</XButton>
        </div>
        <div class="flex flex-wrap gap-2 text-(length:--x-text-xs) leading-snug">
          <p class="m-0 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-(--x-text-2)">AI 처음 실행 ✦ 100 · 수정해 다시 실행할 때마다 ✦ 50 · 쓰지 않으면 0크레딧 · 새 그림은 장당 8~14크레딧 별도 · 손편집 무료예요.</p>
        </div>
        <div class="mt-5 flex flex-wrap items-center gap-2">
          <span class="w-[320px]"><XInput v-model="searchQuery" type="search" aria-label="프로젝트 검색" placeholder="불러온 프로젝트에서 검색"><template #icon><Search :size="15" /></template></XInput></span>
          <XSelect v-model="sortMode" aria-label="정렬"><option v-for="o in sortOptions" :key="o.value" :value="o.value">{{ o.label }}</option></XSelect>
          <XSelect v-model="genreFilter" aria-label="장르 필터"><option v-for="o in genreFilterOptions" :key="o.value" :value="o.value">{{ o.label }}</option></XSelect>
          <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ filteredProjects.length }}개 프로젝트</span>
        </div>
        <div v-if="loading" class="mt-4 grid grid-cols-4 gap-4" aria-busy="true" aria-label="프로젝트 불러오는 중">
          <div v-for="n in 8" :key="n" class="animate-pulse rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-3"><div class="h-[130px] rounded-(--x-radius-sm) bg-(--x-chip)" /><div class="mt-3 h-3 w-2/3 rounded-sm bg-(--x-chip)" /><div class="mt-2 h-3 w-1/3 rounded-sm bg-(--x-chip)" /></div>
        </div>
        <div v-else-if="!filteredProjects.length" class="mt-4 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) px-6 py-14 text-center">
          <p class="m-0 text-(length:--x-text-sm) font-semibold">조건에 맞는 프로젝트가 없어요</p>
          <p class="m-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">검색어나 장르 필터를 바꿔 보세요.</p>
          <button type="button" data-act="clear-search" class="mt-4 h-9 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-bold text-(--x-text)">검색 초기화</button>
        </div>
        <div v-else class="mt-4 grid grid-cols-4 gap-4" v-auto-animate>
          <article v-for="p in pagedProjects" :key="p.id" data-act="open-project" :data-arg="p.id" class="cursor-pointer overflow-hidden rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) transition hover:border-(--x-border-strong)">
            <img :src="p.thumb" :alt="`${p.name} 썸네일`" class="block h-[130px] w-full object-cover" loading="lazy">
            <div class="p-3">
              <div class="flex items-start justify-between gap-2">
                <button type="button" data-act="open-project" :data-arg="p.id" :aria-label="`${p.name} 열기`" class="m-0 min-w-0 truncate bg-transparent p-0 text-left text-(length:--x-text-sm) font-bold text-(--x-text)">{{ p.name }}</button>
                <button type="button" data-act="delete-project" :data-arg="p.id" :aria-label="`${p.name} 삭제`" title="프로젝트 삭제" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-(--x-text-3) hover:text-(--x-error)"><Trash2 :size="14" /></button>
              </div>
              <p class="m-0 mt-1 flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><XChip class="px-2 py-0.5">{{ p.genre }}</XChip>CUT {{ p.cuts }}개 · 수정 {{ p.updatedLabel }}</p>
            </div>
          </article>
        </div>
  <nav v-if="totalPages > 1" aria-label="프로젝트 페이지" class="mt-5 flex items-center justify-center gap-2 pb-2">
    <button type="button" data-act="page-prev" :disabled="projectPage <= 1" aria-label="이전 페이지" class="flex h-9 w-9 items-center justify-center rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text) disabled:opacity-40">‹</button>
    <button v-for="n in pageNumbers" :key="n" type="button" data-act="page" :data-arg="n" :aria-current="n === projectPage ? 'page' : undefined" class="h-9 min-w-9 rounded-(--x-radius-md) border px-3 text-(length:--x-text-sm)" :class="n === projectPage ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text)'">{{ n }}</button>
    <span class="px-1 text-(length:--x-text-xs) text-(--x-text-3)">{{ projectPage }} / {{ totalPages }}</span>
    <button type="button" data-act="page-next" :disabled="projectPage >= totalPages" aria-label="다음 페이지" class="flex h-9 w-9 items-center justify-center rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) text-(length:--x-text-sm) text-(--x-text) disabled:opacity-40">›</button>
  </nav>
       </div>
      </div>

      <!-- ── 상태 2: 워크스페이스(편집) ── -->
      <template v-else>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-(--x-border) px-5 py-3">
          <button type="button" data-act="back-list" class="flex h-9 shrink-0 items-center gap-1 rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-3 text-(length:--x-text-sm) text-(--x-text)"><ArrowLeft :size="14" />프로젝트 목록</button>
          <XInput v-model="projectName" aria-label="프로젝트 이름" class="w-[200px] font-semibold" />
          <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ cuts.length }}개 CUT</span>
          <div class="flex-1" />
          <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ saveState }}</span>
          <XButton variant="outline" data-act="preview-gen" :class="btn">텍스트 프리뷰 · ✦ 100</XButton>
          <XButton variant="outline" data-act="image-gen" :class="btn">그림 생성 · 장당 ✦8~14</XButton>
          <XButton variant="outline" data-act="clear-sheet" :class="btn">시트 비우기</XButton>
          <XButton variant="outline" data-act="sheet-download" :class="btn">CUT ZIP 내려받기</XButton>
        </div>
        <div class="flex flex-wrap items-center gap-3 border-b border-(--x-border) px-5 py-2.5">
          <SegmentControl v-model="stepModel" aria-label="설정 단계" tone="neutral" size="sm" class="w-[460px] max-w-full" :options="stepOptions" />
          <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ step === 3 ? '생성 결과 캔버스' : '설정' }}</span>
        </div>
        <div class="flex min-h-0 flex-1">
          <!-- 탭 분리: ①② 설정 열만, ③ 결과 캔버스만 (운영 bandTabActive) -->
          <div v-if="step !== 3" class="flx-v2-settings-column mx-auto w-[760px] max-w-full shrink-0 overflow-y-auto px-5 py-4">
            <template v-if="step === 1">
              <div class="mt-4 flex flex-wrap items-center gap-2">
                <button v-for="s in scenes" :key="s.id" type="button" data-act="scene-select" :data-arg="s.id" class="h-8 rounded-full border px-3 text-(length:--x-text-xs)" :class="s.id === activeSceneId ? 'border-(--x-brand) bg-(--x-brand)/10 font-semibold text-(--x-brand)' : 'border-(--x-border) bg-(--x-chip) text-(--x-text)'">{{ s.name }}</button>
                <button type="button" data-act="scene-add" class="flex h-8 items-center gap-1 rounded-full border border-dashed border-(--x-border-strong) px-3 text-(length:--x-text-xs) text-(--x-text-2)"><Plus :size="13" />장면 추가</button>
                <button type="button" data-act="scene-delete" aria-label="장면 삭제" title="장면 삭제" class="flex h-8 w-[32px] items-center justify-center rounded-full border border-(--x-border) text-(--x-text-3) hover:text-(--x-error)"><Trash2 :size="13" /></button>
              </div>
              <h3 class="m-0 mt-4 text-(length:--x-text-base) font-bold">1. 프로젝트 설정</h3>
              <label :class="label">프롬프트 반영 방식</label>
              <SegmentControl v-model="scene.promptMode" aria-label="프롬프트 반영 방식" variant="chips" class="mt-1.5" :options="promptModeOptions" />
              <label :class="label">프로젝트 이름</label>
              <XInput v-model="projectName" aria-label="프로젝트 이름" placeholder="내 스토리보드 프로젝트" class="mt-1.5" />
              <label :class="label">시나리오</label>
              <XTextarea v-model="scene.scenario" rows="4" aria-label="시나리오" placeholder="그리고 싶은 장면을 적어 주세요" class="mt-1.5 resize-none" />
              <label :class="label">장르</label>
              <SegmentControl v-model="scene.genre" aria-label="장르" variant="chips" class="mt-1.5" :options="genreOptions" />
              <label :class="label">톤 / 무드</label>
              <SegmentControl v-model="scene.tone" aria-label="톤 / 무드" variant="chips" class="mt-1.5" :options="toneOptions" />
              <div class="mt-4 flex items-center justify-between text-(length:--x-text-sm)">
                <span class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">패널 수</span>
                <span class="flex items-center gap-2"><button type="button" data-act="panel-minus" aria-label="패널 수 줄이기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount <= 1">−</button><strong class="min-w-[20px] text-center">{{ scene.panelCount }}</strong><button type="button" data-act="panel-plus" aria-label="패널 수 늘리기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount >= 36">+</button></span>
              </div>
              <div class="mt-4 flex items-center gap-6">
                <span class="shrink-0 text-(length:--x-text-xs) font-semibold text-(--x-text-3)">샷 길이</span>
                <ShotLengthSlider v-model="scene.shotLength" :options="shotLengthOptions" />
              </div>
              <button type="button" data-act="save-project" title="저장하면 장면 설정에서 캐스트, 배경, 샷 길이를 이어서 정할 수 있어요" class="mt-3 h-11 w-full rounded-(--x-radius-md) bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) x-btn-primary">프로젝트 저장</button>
            </template>
            <template v-else-if="step === 2">
              <div class="mt-4 flex items-center justify-between gap-2"><h3 class="m-0 text-(length:--x-text-base) font-bold">참조 에셋</h3><button type="button" data-act="add-reference" class="h-9 shrink-0 whitespace-nowrap rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) text-(--x-text) hover:border-(--x-brand) px-3 text-(length:--x-text-sm) font-bold">+ 참조 추가</button></div>
              <div class="mt-3">
                <div class="flex items-center justify-between gap-2"><span class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">캐스트 + 배경</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ refChips.length }}개 참조</span></div>
                <div class="mt-2 flex gap-2 overflow-x-auto pb-1" role="list" aria-label="캐스트와 배경 참조" title="끌어서 순서 바꾸기 · 프롬프트에서는 @Image1부터 이 순서로 불러요">
                  <button v-for="(chip, i) in refChips" :key="chip.id" v-bind="refReorder.bind(chip, i)" type="button" data-act="ref-open" :data-arg="i" style="--ref-radius:12px" :aria-label="`${chip.text}, @Image${i + 1}, 전체 ${refChips.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="w-[148px] shrink-0 overflow-hidden rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) text-left transition hover:border-(--x-border-strong) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">
                    <span class="relative block">
                      <img :src="chip.img" :alt="chip.text" class="block aspect-[16/10] w-full object-cover" loading="lazy">
                      <span class="absolute left-1.5 top-1.5 rounded-full bg-(--x-brand) px-2 py-0.5 text-(length:--x-text-xs) font-bold leading-none text-(--x-on-brand)">@Image{{ i + 1 }}</span>
                      <span data-ref-handle aria-hidden="true" class="ref-chip-handle absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-md bg-(--x-black)/55 text-(--x-white)"><GripVertical :size="13" /></span>
                    </span>
                    <span class="flex items-baseline gap-1.5 px-2.5 py-2">
                      <span class="min-w-0 truncate text-(length:--x-text-sm) font-semibold text-(--x-text)">{{ chip.label }}</span>
                      <span class="shrink-0 text-(length:--x-text-xs) text-(--x-text-3)">{{ chip.type }}</span>
                    </span>
                  </button>
                </div>
                <span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span>
              </div>
              <LibraryReferencePanel target="flex" compact empty-slots :accept="['image','character','background','video','audio']" :limit="12" class="mt-3" />
              <label :class="label">등장인물 추가</label>
              <div class="mt-1.5 grid grid-cols-2 gap-2">
                <XInput v-model="castForm.name" aria-label="캐릭터 이름" placeholder="캐릭터 이름" />
                <XInput v-model="castForm.role" aria-label="역할 이름" placeholder="역할 이름" />
                <XInput v-model="castForm.look" aria-label="외형 노트" placeholder="외형 노트" />
                <XInput v-model="castForm.pose" aria-label="위치 / 포즈" placeholder="위치 / 포즈" />
              </div>
              <div class="mt-2 flex gap-2">
                <button type="button" data-act="face-upload" class="flex h-9 flex-1 items-center justify-center gap-2 rounded-(--x-radius-md) border border-(--x-border) bg-transparent text-(length:--x-text-sm) text-(--x-text)"><Upload :size="13" />얼굴 원본</button>
                <button type="button" data-act="cast-add" class="h-9 flex-1 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) text-(length:--x-text-sm) font-bold text-(--x-text)">참조 추가</button>
              </div>
              <label :class="label">배경 추가</label>
              <XInput v-model="bgForm.desc" aria-label="배경 묘사" placeholder="배경 묘사 (예: 비 오는 골목)" class="mt-1.5" />
              <div class="mt-2 flex gap-2">
                <button type="button" data-act="bg-upload" class="flex h-9 flex-1 items-center justify-center gap-2 rounded-(--x-radius-md) border border-(--x-border) bg-transparent text-(length:--x-text-sm) text-(--x-text)"><Upload :size="13" />배경 이미지</button>
                <button type="button" data-act="bg-add" class="h-9 flex-1 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) text-(length:--x-text-sm) font-bold text-(--x-text)">참조 추가</button>
              </div>
            
              <div class="sticky bottom-0 mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) p-3" aria-label="장면 생성 설정">
                <span class="flex items-center gap-2"><span class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">패널 수</span><button type="button" data-act="panel-minus" aria-label="패널 수 줄이기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount <= 1">−</button><strong class="min-w-[20px] text-center text-(length:--x-text-sm)">{{ scene.panelCount }}</strong><button type="button" data-act="panel-plus" aria-label="패널 수 늘리기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount >= 36">+</button></span>
                <span class="flex w-full items-center gap-3"><span class="shrink-0 text-(length:--x-text-xs) font-semibold text-(--x-text-3)">샷 길이</span><ShotLengthSlider v-model="scene.shotLength" :options="shotLengthOptions" /></span>
                <span class="flex flex-wrap items-center gap-2" aria-label="AI 연출">
                  <XButton variant="outline" data-act="direction-draft" title="시나리오를 읽고 컷별 연출안 초안을 만들어요" class="h-11 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)"><WandSparkles :size="14" aria-hidden="true" />연출안 만들기</XButton>
                  <XButton variant="outline" data-act="mood-image" title="톤과 무드에 맞는 분위기 그림을 먼저 만들어요" class="h-11 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)"><ImageIcon :size="14" aria-hidden="true" />분위기 그림</XButton>
                </span>
                <XButton v-if="previewDone" variant="outline" data-act="preview-gen" title="텍스트 프리뷰를 다시 만들어요" class="h-11 shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">다시 생성 · ✦ 50</XButton>
                <button v-else type="button" data-act="preview-gen" class="h-11 min-w-[180px] flex-1 rounded-(--x-radius-md) bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) x-btn-primary">텍스트 프리뷰 생성 · ✦ 100</button>
                <button v-if="previewDone" type="button" data-act="go-panels" class="flex h-11 min-w-[180px] flex-1 items-center justify-center gap-1.5 rounded-(--x-radius-md) bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) x-btn-primary">다음: 패널 편집<ArrowRight :size="15" aria-hidden="true" /></button>
              </div>
            </template>
            <div class="mt-6 space-y-1 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-(length:--x-text-xs) leading-snug text-(--x-text-2)">
              <p class="m-0">AI 처음 실행 ✦ 100 · 수정해 다시 실행할 때마다 ✦ 50 · 쓰지 않으면 0크레딧 · 새 그림은 장당 8~14크레딧 별도 · 손편집 무료예요.</p>
            </div>
          </div>
          <!-- 결과 영역: ③ 패널 편집 탭에서만 보이는 캔버스 + 오른쪽 블로킹 연계 340px -->
          <div v-if="step === 3" class="flx-v2-results-column flex min-h-0 min-w-0 flex-1">
          <div class="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto px-5 py-4">
            <div class="flex flex-wrap items-center gap-2">
              <SegmentControl v-model="viewMode" aria-label="보기 모드" tone="neutral" size="sm" class="w-[140px] shrink-0" :options="viewModeOptions" />
              <span class="text-(length:--x-text-xs) text-(--x-text-3)">{{ viewMode === 'sheet' ? '시트' : '패널' }} 보기 · {{ cuts.length }}개 CUT</span>
              <div class="flex-1" />
              <XButton variant="outline" data-act="upload-cut" :class="btn"><Upload :size="13" />이미지 업로드</XButton>
              <button type="button" data-act="link-toggle" :aria-pressed="linkPanelOpen" class="flex h-9 shrink-0 items-center gap-2 rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-3 text-(length:--x-text-sm) text-(--x-text)">블로킹 연계<XChip class="px-1.5 py-px text-(length:--x-text-xs) font-bold" :active="projectLink">{{ projectLink ? '연결됨' : '연결 전' }}</XChip></button>
              <XButton as="a" href="#screen-42" data-act="blocking" variant="outline" :class="btn">Blocking Board로 보내기</XButton>
              <XButton as="a" :href="videoHref" data-act="to-video" title="선택한 CUT을 참조로 영상 생성에 넘겨요" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold"><Clapperboard :size="14" aria-hidden="true" />영상으로 만들기</XButton>
            </div>
            <GenFailCard v-if="genFail && genFailIndex >= 0" class="mt-3 shrink-0" :title="`CUT ${genFailIndex + 1} 그림 생성`" meta="장당 ✦8~14" :reason="genFail.reason" :credit="genFail.credit" :guide-href="guideHref" :actions="genFail.reason === 'policy' ? [{ label: '순화해서 다시 보내기', act: 'soften-resend', primary: true, title: '걸린 표현을 순화한 프롬프트로 다시 생성해요' }, { label: '입력 수정', act: 'fail-edit' }] : []" />
            <VueDraggableNext v-model="cuts" tag="div" title="편집할 CUT을 골라 이미지 설정을 고치고, 끌어서 순서를 바꿔요" class="mt-3 grid shrink-0 auto-rows-max content-start gap-3 pr-1" :class="viewMode === 'sheet' ? 'grid-cols-4' : 'grid-cols-3'" handle=".cut-drag-handle" :animation="150" ghost-class="cut-drag-ghost" chosen-class="cut-drag-chosen" v-auto-animate>
              <FlexCutCard v-for="(cut, i) in cuts" :key="cut.id" :cut="cut" :index="i" :selected="cut.id === selectedId" :confirmed="bbLink.confirmed && bbLink.cutId === cut.id" :bb-desc="bbLink.desc" :bb-meta="`${bbLink.camera} · ${bbLink.people}`" :variant="viewMode === 'sheet' ? 'sheet' : 'pc'" @select="selectCut(cut)" @expand="cutLightboxIndex = i" @edit="onCutEdit(cut)" @download="toast('CUT 이미지를 다운로드해요 (목업)')" @upload="toast('CUT 이미지를 업로드해요 (목업)')" />
            </VueDraggableNext>
            <section v-if="quickEditOpen" aria-label="선택 컷 빠른 수정" class="relative mt-3 max-h-[320px] shrink-0 overflow-y-auto rounded-(--x-radius-md) border border-(--x-brand)/60 bg-(--x-elevated) p-3 shadow-lg">
              <span aria-hidden="true" class="absolute -top-2 left-10 h-4 w-4 rotate-45 border-l border-t border-(--x-brand)/60 bg-(--x-elevated)" />
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="m-0 text-(length:--x-text-sm) font-bold">CUT {{ selectedIndex + 1 }} 빠른 수정</h3>
                <XChip class="px-2 py-0.5 text-(length:--x-text-xs) font-semibold text-(--x-text-2)">{{ selectedCut.currentVersionId }} 버전</XChip>
                <div class="flex-1" />
                <button type="button" data-act="quick-expand" class="h-9 rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-3 text-(length:--x-text-sm) text-(--x-text)">상세 편집</button>
                <button type="button" data-act="quick-close" class="h-9 rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-3 text-(length:--x-text-sm) text-(--x-text)">닫기</button>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-2" aria-label="컷 버전">
                <span class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">버전</span>
                <button v-for="v in selectedCut.versions" :key="v.id" type="button" data-act="version-select" :data-arg="v.id" :aria-pressed="v.id === selectedCut.currentVersionId" class="relative overflow-hidden rounded-(--x-radius-sm) border text-left" :class="v.id === selectedCut.currentVersionId ? 'border-(--x-brand) ring-2 ring-(--x-brand)/40' : 'border-(--x-border)'">
                  <img :src="v.img" :alt="`CUT ${selectedIndex + 1} ${v.label}`" class="block aspect-[18/11] h-[44px] w-[72px] object-cover" loading="lazy">
                  <span class="absolute bottom-0 left-0 bg-(--x-black)/60 px-1.5 py-px text-(length:--x-text-xs) font-bold text-(--x-white)">{{ v.label }}<template v-if="v.id === selectedCut.currentVersionId"> · 현재</template></span>
                </button>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-2" aria-label="컷 참조">
                <span class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">참조</span>
                <span v-for="(chip, i) in refChips" :key="chip.id" class="flex items-center gap-2 rounded-full bg-(--x-chip) py-0.5 pl-0.5 pr-2 text-(length:--x-text-xs) text-(--x-text-2)"><img :src="chip.img" :alt="chip.text" class="h-6 w-6 shrink-0 rounded-full object-cover" loading="lazy">@Image{{ i + 1 }} {{ chip.type }} · {{ chip.label }}</span>
              </div>
              <div class="mt-3 grid gap-2 sm:grid-cols-3">
                <label class="block"><span class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">설명</span><XTextarea v-model="selectedCut.desc" rows="2" aria-label="CUT 설명" class="mt-1 resize-none" /></label>
                <label class="block"><span class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">대사</span><XInput v-model="selectedCut.dialogue" aria-label="대사" class="mt-1" /></label>
                <label class="block"><span class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">효과음</span><XInput v-model="selectedCut.sound" aria-label="효과음" class="mt-1" /></label>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-2">
                <span class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">빠른 편집</span>
                <button v-for="q in quickEdits" :key="q" type="button" data-act="quick-edit" :data-arg="q" class="h-8 rounded-full border px-3 text-(length:--x-text-xs)" :class="retouch === q ? 'border-(--x-brand) bg-(--x-brand)/10 font-semibold text-(--x-brand)' : 'border-(--x-border) bg-(--x-chip) text-(--x-text)'">{{ q }}</button>
              </div>
              <label class="mt-3 block"><span class="text-(length:--x-text-xs) font-semibold text-(--x-text-3)">리터치</span><XTextarea v-model="retouch" rows="2" aria-label="리터치 지시" placeholder="고치고 싶은 부분을 적어 주세요" class="mt-1 resize-none" /></label>
              <button v-if="!regenAsk" type="button" data-act="regen-ask" class="mt-3 h-10 w-full rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) text-(--x-text) hover:border-(--x-brand) text-(length:--x-text-sm) font-bold">이 CUT 다시 생성 · ✦ 50</button>
              <div v-else class="mt-3 rounded-(--x-radius-lg) border border-(--x-border-strong) bg-(--x-card-muted) p-3">
                <p class="m-0 text-(length:--x-text-xs) leading-snug text-(--x-text-2)">CUT {{ selectedIndex + 1 }}을(를) 다시 생성할까요? 수정 재실행으로 ✦ 50이 차감돼요.</p>
                <div class="mt-2.5 flex gap-2">
                  <button type="button" data-act="regen-cancel" class="h-9 flex-1 rounded-(--x-radius-md) border border-(--x-border) bg-transparent text-(length:--x-text-sm) text-(--x-text)">취소</button>
                  <button type="button" data-act="regen-confirm" class="h-9 flex-1 rounded-(--x-radius-md) bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) x-btn-primary">다시 생성</button>
                </div>
              </div>
            </section>
            <div class="mt-3 shrink-0 border-t border-(--x-border) pt-3">
              <div class="flex flex-wrap items-center gap-2">
                <XButton variant="outline" data-act="prompt-fix" :class="btn"><Sparkles :size="13" />프롬프트 자동 보정</XButton>
                <XButton variant="outline" data-act="flex-check" :aria-pressed="checkOpen" title="프롬프트·시간·공간을 검사해요" :class="btn"><ScanSearch :size="13" aria-hidden="true" />검사</XButton>
                <button type="button" data-act="continuity" :aria-pressed="continuity" class="flex items-center gap-2 text-(length:--x-text-sm) text-(--x-text-soft)"><span class="flex h-5 w-9 items-center rounded-full px-0.5 transition-colors" :class="continuity ? 'bg-(--x-brand)' : 'bg-(--x-border)'"><span class="h-4 w-4 rounded-full transition-transform" :class="continuity ? 'translate-x-4 bg-(--x-on-brand)' : 'translate-x-0 bg-(--x-text)'" /></span>연속성 참조</button>
                <span class="text-(length:--x-text-xs) text-(--x-text-3)">장면 패키지 총 {{ scenePackage.totalSec }}초 · 컷 {{ scenePackage.items.length }}개<span v-if="projectLink"> · 프로젝트 연결됨</span></span>
                <div class="flex-1" />
                <EditCommandBar @command="onVoiceCommand" />
                <XButton as="a" :href="videoHref" data-act="to-video" title="선택한 CUT을 참조로 영상 생성에 넘겨요" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold"><Clapperboard :size="14" aria-hidden="true" />영상으로 만들기</XButton>
              </div>
              <ul v-if="checkOpen" class="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3" aria-label="검사 결과">
                <li v-for="c in checks" :key="c.key" class="flex items-center gap-2 rounded-(--x-radius-md) border px-3 py-2 text-(length:--x-text-sm)" :class="c.ok ? 'border-(--x-border) bg-(--x-card-muted)' : 'border-(--x-error)/40 bg-(--x-error-bg)/60'" :title="c.detail" :data-check="c.key">
                  <Check v-if="c.ok" :size="14" class="shrink-0 text-(--x-brand)" aria-hidden="true" /><TriangleAlert v-else :size="14" class="shrink-0 text-(--x-error-soft)" aria-hidden="true" />
                  <span class="font-semibold text-(--x-text)">{{ c.label }}</span>
                  <span class="text-(length:--x-text-xs)" :class="c.ok ? 'text-(--x-text-3)' : 'text-(--x-error-soft)'">{{ c.ok ? '통과' : '확인 필요' }}</span>
                  <button v-if="!c.ok && c.key === 'prompt'" type="button" data-act="soften-resend" class="ml-auto h-8 shrink-0 whitespace-nowrap rounded-(--x-radius-md) border border-(--x-border) px-2.5 text-(length:--x-text-xs) font-semibold text-(--x-text) hover:border-(--x-brand)">순화해서 다시 보내기</button>
                </li>
              </ul>
            </div>
          </div>
            <aside v-if="linkPanelOpen" aria-label="Blocking Board 연계" class="w-[340px] shrink-0 overflow-y-auto border-l border-(--x-border) bg-(--x-card-muted) px-4 py-4">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <h3 class="m-0 text-(length:--x-text-base) font-bold">블로킹 연계</h3>
                  <p class="m-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">{{ cuts.length }}개 CUT을 Blocking Board로 보내요.</p>
                </div>
                <button type="button" data-act="link-close" class="h-8 shrink-0 rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-3 text-(length:--x-text-sm) text-(--x-text)">닫기</button>
              </div>
              <p class="m-0 mt-3 flex items-center gap-2 text-(length:--x-text-xs)"><XChip class="px-2 py-0.5 font-bold" :active="projectLink">{{ projectLink ? '연결됨' : '연결 전' }}</XChip><span class="text-(--x-text-2)">{{ projectLink ? '프로젝트 연결됨' : '아직 연결되지 않았어요' }}</span></p>
              <dl class="mt-3 space-y-1.5 text-(length:--x-text-xs)">
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-3)">컷 수</dt><dd class="m-0 font-semibold">{{ cuts.length }}</dd></div>
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-3)">총 길이</dt><dd class="m-0 font-semibold">{{ scenePackage.totalSec }}초</dd></div>
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-3)">저장 상태</dt><dd class="m-0 font-semibold">{{ saveState }}</dd></div>
              </dl>
              <div class="mt-3 flex h-9 overflow-hidden rounded-(--x-radius-sm) border border-(--x-border)" aria-label="컷 길이 구성">
                <div v-for="(item, i) in scenePackage.items" :key="item.cutId" class="flex min-w-0 items-center justify-center border-r border-(--x-border) bg-(--x-brand)/15 text-(length:--x-text-xs) font-semibold text-(--x-text-2) last:border-r-0" :style="{ flexGrow: item.durationSec ?? 1 }">{{ i + 1 }}</div>
              </div>
              <div class="mt-1 flex justify-between text-(length:--x-text-xs) text-(--x-text-3)"><span>0초</span><span>{{ scenePackage.totalSec }}초</span></div>
              <ul class="m-0 mt-3 list-none space-y-1 p-0 text-(length:--x-text-xs) text-(--x-text-2)">
                <li>{{ scenePackage.missingLengthIds.length ? '길이가 비어 있는 컷이 있어요' : '✓ 길이 입력 완료' }}</li>
                <li>{{ scenePackage.totalSec >= 4 && scenePackage.totalSec <= 30 ? '✓ 장면 길이 권장 범위 안이에요' : '장면 길이는 4~30초를 권장해요' }}</li>
              </ul>
              <XButton as="a" href="#screen-42" data-act="blocking" variant="outline" class="mt-4 h-11 w-full whitespace-nowrap px-4 text-(length:--x-text-sm) font-bold">Blocking Board로 보내기 (컷 그림→3D 위치)</XButton>
            </aside>
          </div>
        </div>
      </template>
    </main>
  </div>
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
