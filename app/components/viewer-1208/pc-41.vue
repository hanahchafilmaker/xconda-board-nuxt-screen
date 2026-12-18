<!-- 41 PC · Flex Board — 운영레포 flexboard-v2 UI 구조 재구현(프로젝트 목록 ↔ 워크스페이스), 목업 -->
<script setup>
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import { useFlexBoard } from '~/composables/useFlexBoard'
import FlexCutCard from '~/components/FlexCutCard.vue'
import { ArrowLeft, Compass, Globe, GripVertical, Plus, Search, Sparkles, Trash2, Upload } from '@lucide/vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { vAutoAnimate } from '@formkit/auto-animate/vue'
const flex = useFlexBoard()
const { screen, loading, filteredProjects, pagedProjects, projectPage, totalPages, pageNumbers, searchQuery, sortMode, genreFilter, sortOptions, genreFilterOptions, projectName, saveState, imageModel, imageModelOptions, textModel, textModelOptions, viewMode, viewModeOptions, step, stepOptions, stepModel, scenes, activeSceneId, scene, genreOptions, toneOptions, shotLengthOptions, promptModeOptions, promptModeDesc, refChips, refItems, refLightboxIndex, refReorder, castForm, bgForm, cuts, selectedId, selectedCut, selectedIndex, cutItems, cutLightboxIndex, quickEdits, retouch, regenAsk, continuity, quickEditOpen, linkPanelOpen, selectCut, onVoiceCommand, bbLink, scenePackage, projectLink, onFlexClick, onFlexKey } = flex
const sidebarOpen = ref(true)
const btn = 'h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)'
const input = 'w-full rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) px-3 py-2 text-[13px] text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)'
const label = 'mt-4 block text-[12px] font-semibold text-(--x-text-3)'
const onCutEdit = (cut) => { selectCut(cut); step.value = 3 }
</script>

<template>
<section id="screen-41" class="screen" data-title="41 PC · Flex Board" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)" @click="onFlexClick" @keyup="onFlexKey">
  <div class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3 text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">이용 신청</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent w-9 px-0 justify-center text-[12px] text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="18" :stroke-width="2" class="size-[18px] shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
    <Button as="a" href="#screen-41" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="18" :stroke-width="2" class="size-[18px] shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 w-[108px] shrink-0 justify-between whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px]">개인 ✦ 52,587</span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>
  <div class="flex" style="height:calc(890px - 64px)">
    <aside v-show="sidebarOpen" class="flex w-[206px] shrink-0 flex-col gap-0 overflow-hidden border-r border-(--x-border) px-2.5 py-3">
      <p class="px-2 pt-[8px] pb-[8px] x-aux">메뉴 찾기</p>
      <Button as="a" href="#screen-03" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">홈</Button>
      <Button as="a" href="#screen-18" variant="ghost" class="h-[37px] px-3 justify-between whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
      <p class="px-2 pt-3 pb-1 x-aux">스튜디오</p>
      <Button as="a" href="#screen-06" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">어떻게 시작할까요?</Button>
      <p class="px-2 pt-3 pb-1 x-aux">인물·공간 준비</p>
      <Button as="a" href="#screen-07" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">캐릭터 시트</Button>
      <Button as="a" href="#screen-08" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 시트</Button>
      <Button as="a" href="#screen-09" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">Turn</Button>
      <p class="px-2 pt-3 pb-1 x-aux">연출 — 둘 중 하나</p>
      <Button as="a" href="#screen-41" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap rounded-md bg-(--x-chip) font-semibold text-(--x-brand) text-[12px]">Flex Board</Button>
      <Button as="a" href="#screen-42" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">Blocking Board</Button>
      <p class="px-2 pt-3 pb-1 x-aux">이미지</p>
      <Button as="a" href="#screen-10" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">Generate images ✦ 20 credits</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 업스케일</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 지우기</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">옷 바꾸기</Button>
      <p class="px-2 pt-3 pb-1 x-aux">영상</p>
      <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">영상 생성</Button>
      <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
      <p class="px-2 pt-3 pb-1 x-aux">오디오 · 커뮤니티</p>
      <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
      <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">전체 도구 보기</Button>
      <div class="flex-1" />
      <Button variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap x-aux" @click="sidebarOpen = false">« 메뉴 접기</Button>
    </aside>

    <main class="flex min-w-0 flex-1 flex-col">
      <!-- ── 상태 1: 프로젝트 목록 ── -->
      <div v-if="screen === 'list'" class="min-h-0 flex-1 overflow-y-auto px-8 py-6">
        <h1 class="x-h2 m-0">Flex Board</h1>
        <p class="m-0 mt-1.5 text-[13px] text-(--x-text-2)">Seedance 2.5에 최적화된 AI 스토리보드 툴이에요. 시나리오를 CUT으로 나누고, 컷마다 그림·대사·효과음을 다듬어요.</p>
        <div class="mt-3 flex flex-wrap gap-2 text-[12px] leading-snug">
          <p class="m-0 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-(--x-text-2)">인증 전에는 하루 1회 무료로 쓸 수 있어요. 본인인증을 마치면 제한이 풀려요.</p>
          <p class="m-0 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-(--x-text-2)">AI 처음 실행 ✦ 200 · 수정해 다시 실행할 때마다 ✦ 200 · 쓰지 않으면 0크레딧 · 새 그림은 장당 별도예요.</p>
        </div>
        <div class="mt-5 flex flex-wrap items-center gap-2">
          <span class="relative w-[320px]"><Search :size="15" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-(--x-text-3)" /><input v-model="searchQuery" type="search" aria-label="프로젝트 검색" placeholder="불러온 프로젝트에서 검색" :class="input" class="pl-9"></span>
          <select v-model="sortMode" aria-label="정렬" class="h-[38px] rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) px-2.5 text-[12px] text-(--x-text)"><option v-for="o in sortOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select>
          <select v-model="genreFilter" aria-label="장르 필터" class="h-[38px] rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) px-2.5 text-[12px] text-(--x-text)"><option v-for="o in genreFilterOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select>
          <span class="text-[12px] text-(--x-text-3)">{{ filteredProjects.length }}개 프로젝트</span>
        </div>
        <div v-if="loading" class="mt-4 grid grid-cols-4 gap-4" aria-busy="true" aria-label="프로젝트 불러오는 중">
          <div v-for="n in 8" :key="n" class="animate-pulse rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-3"><div class="h-[130px] rounded-(--x-radius-sm) bg-(--x-chip)" /><div class="mt-3 h-3 w-2/3 rounded bg-(--x-chip)" /><div class="mt-2 h-3 w-1/3 rounded bg-(--x-chip)" /></div>
        </div>
        <div v-else-if="!filteredProjects.length" class="mt-4 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) px-6 py-14 text-center">
          <p class="m-0 text-[14px] font-semibold">조건에 맞는 프로젝트가 없어요</p>
          <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">검색어나 장르 필터를 바꿔 보세요.</p>
          <button type="button" data-act="clear-search" class="mt-4 h-[36px] rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) px-4 text-[12px] font-semibold text-(--x-text)">검색 초기화</button>
        </div>
        <div v-else class="mt-4 grid grid-cols-4 gap-4" v-auto-animate>
          <button type="button" data-act="new-project" class="flex min-h-[212px] flex-col items-center justify-center gap-2 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) bg-(--x-card-muted) text-[13px] font-semibold text-(--x-text-2) transition hover:border-(--x-brand) hover:text-(--x-brand)"><Plus :size="22" />새 프로젝트</button>
          <article v-for="p in pagedProjects" :key="p.id" data-act="open-project" :data-arg="p.id" role="button" tabindex="0" :aria-label="`${p.name} 열기`" class="cursor-pointer overflow-hidden rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) transition hover:border-(--x-border-strong)">
            <img :src="p.thumb" :alt="`${p.name} 썸네일`" class="block h-[130px] w-full object-cover" loading="lazy">
            <div class="p-3">
              <div class="flex items-start justify-between gap-2">
                <p class="m-0 min-w-0 truncate text-[13px] font-semibold">{{ p.name }}</p>
                <button type="button" data-act="delete-project" :data-arg="p.id" :aria-label="`${p.name} 삭제`" title="프로젝트 삭제" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-(--x-text-3) hover:text-(--x-error)"><Trash2 :size="14" /></button>
              </div>
              <p class="m-0 mt-1 flex items-center gap-1.5 text-[12px] text-(--x-text-3)"><span class="rounded-full bg-(--x-chip) px-2 py-0.5">{{ p.genre }}</span>CUT {{ p.cuts }}개 · 수정 {{ p.updatedLabel }}</p>
            </div>
          </article>
        </div>
  <nav v-if="totalPages > 1" aria-label="프로젝트 페이지" class="mt-5 flex items-center justify-center gap-1.5 pb-2">
    <button type="button" data-act="page-prev" :disabled="projectPage <= 1" aria-label="이전 페이지" class="flex h-9 w-9 items-center justify-center rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) text-[14px] text-(--x-text) disabled:opacity-40">‹</button>
    <button v-for="n in pageNumbers" :key="n" type="button" data-act="page" :data-arg="n" :aria-current="n === projectPage ? 'page' : undefined" class="h-9 min-w-9 rounded-(--x-radius-md) border px-2 text-[12px]" :class="n === projectPage ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text)'">{{ n }}</button>
    <span class="px-1 text-[12px] text-(--x-text-3)">{{ projectPage }} / {{ totalPages }}</span>
    <button type="button" data-act="page-next" :disabled="projectPage >= totalPages" aria-label="다음 페이지" class="flex h-9 w-9 items-center justify-center rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) text-[14px] text-(--x-text) disabled:opacity-40">›</button>
  </nav>
      </div>

      <!-- ── 상태 2: 워크스페이스(편집) ── -->
      <template v-else>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-(--x-border) px-5 py-3">
          <button type="button" data-act="back-list" class="flex h-[34px] shrink-0 items-center gap-1 rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-2.5 text-[12px] text-(--x-text)"><ArrowLeft :size="14" />프로젝트 목록</button>
          <input v-model="projectName" aria-label="프로젝트 이름" class="h-[34px] w-[200px] rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) px-3 text-[13px] font-semibold text-(--x-text) outline-none focus:border-(--x-brand)">
          <span class="text-[12px] text-(--x-text-3)">{{ cuts.length }}개 CUT</span>
          <span class="flex items-center gap-1.5"><span class="text-[11px] font-semibold text-(--x-text-3)">이미지 모델</span><SegmentControl v-model="imageModel" aria-label="이미지 모델" variant="chips" :options="imageModelOptions" /></span>
          <span class="flex items-center gap-1.5"><span class="text-[11px] font-semibold text-(--x-text-3)">텍스트 모델</span><SegmentControl v-model="textModel" aria-label="텍스트 모델" variant="chips" :options="textModelOptions" /></span>
          <div class="flex-1" />
          <span class="text-[12px] text-(--x-text-3)">{{ saveState }}</span>
          <Button variant="outline" data-act="preview-gen" :class="btn">텍스트 프리뷰 · ✦ 200</Button>
          <Button data-act="image-gen" class="h-[44px] shrink-0 whitespace-nowrap bg-(--x-brand) px-4 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">Generate images ✦ 20 credits</Button>
          <Button variant="outline" data-act="clear-sheet" :class="btn">Clear Sheet</Button>
          <Button variant="outline" data-act="sheet-download" :class="btn">Download CUT ZIP</Button>
        </div>
        <div class="flex flex-wrap items-center gap-3 border-b border-(--x-border) px-5 py-2.5">
          <SegmentControl v-model="stepModel" aria-label="설정 단계" tone="neutral" size="sm" class="w-[460px] max-w-full" :options="stepOptions" />
          <span class="text-[12px] text-(--x-text-3)">{{ step === 3 ? '생성 결과 캔버스' : '설정' }}</span>
        </div>
        <div class="flex min-h-0 flex-1">
          <!-- 탭 분리: ①② 설정 열만, ③ 결과 캔버스만 (운영 bandTabActive) -->
          <div v-if="step !== 3" class="flx-v2-settings-column mx-auto w-[760px] max-w-full shrink-0 overflow-y-auto px-5 py-4">
            <template v-if="step === 1">
              <div class="mt-4 flex flex-wrap items-center gap-1.5">
                <button v-for="s in scenes" :key="s.id" type="button" data-act="scene-select" :data-arg="s.id" class="h-[32px] rounded-full border px-3 text-[12px]" :class="s.id === activeSceneId ? 'border-(--x-brand) bg-(--x-brand)/10 font-semibold text-(--x-brand)' : 'border-(--x-border) bg-(--x-chip) text-(--x-text)'">{{ s.name }}</button>
                <button type="button" data-act="scene-add" class="flex h-[32px] items-center gap-1 rounded-full border border-dashed border-(--x-border-strong) px-3 text-[12px] text-(--x-text-2)"><Plus :size="13" />Scene 추가</button>
                <button type="button" data-act="scene-delete" aria-label="Scene 삭제" title="Scene 삭제" class="flex h-[32px] w-[32px] items-center justify-center rounded-full border border-(--x-border) text-(--x-text-3) hover:text-(--x-error)"><Trash2 :size="13" /></button>
              </div>
              <h3 class="m-0 mt-4 text-[16px] font-bold">1. Project Selection</h3>
              <label :class="label">Prompt Intake Mode</label>
              <SegmentControl v-model="scene.promptMode" aria-label="Prompt Intake Mode" variant="chips" class="mt-1.5" :options="promptModeOptions" />
              <label :class="label">Text Model</label>
              <SegmentControl v-model="textModel" aria-label="Text Model" variant="chips" class="mt-1.5" :options="textModelOptions" />
              <label :class="label">Project Name</label>
              <input v-model="projectName" aria-label="Project Name" placeholder="My Storyboard Project" :class="input" class="mt-1.5">
              <label :class="label">Scenario</label>
              <textarea v-model="scene.scenario" rows="4" aria-label="시나리오" placeholder="Enter your cinematic vision." :class="input" class="mt-1.5 resize-none leading-relaxed" />
              <label :class="label">Genre</label>
              <SegmentControl v-model="scene.genre" aria-label="장르" variant="chips" class="mt-1.5" :options="genreOptions" />
              <label :class="label">Tone / Mood</label>
              <SegmentControl v-model="scene.tone" aria-label="톤 / 무드" variant="chips" class="mt-1.5" :options="toneOptions" />
              <div class="mt-4 flex items-center justify-between text-[13px]">
                <span class="text-[12px] font-semibold text-(--x-text-3)">패널 수</span>
                <span class="flex items-center gap-2"><button type="button" data-act="panel-minus" aria-label="패널 수 줄이기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount <= 1">−</button><strong class="min-w-[20px] text-center">{{ scene.panelCount }}</strong><button type="button" data-act="panel-plus" aria-label="패널 수 늘리기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount >= 12">+</button></span>
              </div>
              <div class="mt-4 flex items-center justify-between gap-2">
                <span class="text-[12px] font-semibold text-(--x-text-3)">샷 길이</span>
                <SegmentControl v-model="scene.shotLength" aria-label="샷 길이" variant="chips" :options="shotLengthOptions" />
              </div>
              <p class="m-0 mt-4 rounded-(--x-radius-md) border border-dashed border-(--x-border-strong) px-3 py-2.5 text-[12px] leading-snug text-(--x-text-3)">After saving, you can continue setting cast, background, and shot length from Scene Settings in the project detail view.</p>
              <button type="button" data-act="save-project" class="mt-3 h-[44px] w-full rounded-(--x-radius-md) bg-(--x-brand) text-[14px] font-bold text-(--x-on-brand)">Save project ✦</button>
            </template>
            <template v-else-if="step === 2">
              <div class="mt-4 flex items-center justify-between gap-2"><h3 class="m-0 text-[16px] font-bold">Reference Assets</h3><button type="button" data-act="add-reference" class="h-[36px] shrink-0 whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-3 text-[12px] font-bold text-(--x-on-brand)">+ Add Reference</button></div>
              <div class="mt-3">
                <div class="flex items-center justify-between gap-2"><span class="text-[12px] font-semibold text-(--x-text-3)">Cast + Background</span><span class="text-[12px] text-(--x-text-3)">{{ refChips.length }}개 참조</span></div>
                <div class="mt-2 flex gap-2 overflow-x-auto pb-1" role="list" aria-label="Cast와 Background 참조">
                  <button v-for="(chip, i) in refChips" :key="chip.id" v-bind="refReorder.bind(chip, i)" type="button" data-act="ref-open" :data-arg="i" style="--ref-radius:12px" :aria-label="`${chip.text}, @Image${i + 1}, 전체 ${refChips.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="w-[132px] shrink-0 overflow-hidden rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) text-left transition hover:border-(--x-border-strong) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">
                    <img :src="chip.img" :alt="chip.text" class="block h-[72px] w-full object-cover" loading="lazy">
                    <span class="block p-2">
                      <span class="flex items-center gap-1"><span class="rounded-full bg-(--x-brand) px-1.5 py-px text-[11px] font-bold text-(--x-on-brand)">@Image{{ i + 1 }}</span><span class="rounded-full bg-(--x-chip) px-1.5 py-px text-[11px] font-semibold text-(--x-text-2)">{{ chip.type }}</span><span data-ref-handle aria-hidden="true" class="ref-chip-handle ml-auto flex items-center text-(--x-text-dim)"><GripVertical :size="12" /></span></span>
                      <span class="mt-1 block truncate text-[12px] font-semibold text-(--x-text)">{{ chip.label }}</span>
                    </span>
                  </button>
                </div>
                <p class="m-0 mt-1.5 text-[12px] text-(--x-text-3)">끌어서 순서 바꾸기 · 프롬프트에서는 @Image1부터 이 순서로 불러요</p>
                <span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span>
              </div>
              <LibraryReferencePanel target="flex" compact :accept="['image','character','background','video','audio']" :limit="12" class="mt-3" />
              <label :class="label">등장인물 추가</label>
              <div class="mt-1.5 grid grid-cols-2 gap-2">
                <input v-model="castForm.name" aria-label="캐릭터 이름" placeholder="캐릭터 이름" :class="input">
                <input v-model="castForm.role" aria-label="역할 이름" placeholder="역할 이름" :class="input">
                <input v-model="castForm.look" aria-label="외형 노트" placeholder="외형 노트" :class="input">
                <input v-model="castForm.pose" aria-label="위치 / 포즈" placeholder="위치 / 포즈" :class="input">
              </div>
              <div class="mt-2 flex gap-2">
                <button type="button" data-act="face-upload" class="flex h-[36px] flex-1 items-center justify-center gap-1.5 rounded-(--x-radius-md) border border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Upload :size="13" />얼굴 원본</button>
                <button type="button" data-act="cast-add" class="h-[36px] flex-1 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) text-[12px] font-semibold text-(--x-text)">참조 추가</button>
              </div>
              <label :class="label">배경 추가</label>
              <input v-model="bgForm.desc" aria-label="배경 묘사" placeholder="배경 묘사 (예: 비 오는 골목)" :class="input" class="mt-1.5">
              <div class="mt-2 flex gap-2">
                <button type="button" data-act="bg-upload" class="flex h-[36px] flex-1 items-center justify-center gap-1.5 rounded-(--x-radius-md) border border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Upload :size="13" />배경 이미지</button>
                <button type="button" data-act="bg-add" class="h-[36px] flex-1 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) text-[12px] font-semibold text-(--x-text)">참조 추가</button>
              </div>
            
              <div class="sticky bottom-0 mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated) p-3" aria-label="장면 생성 설정">
                <span class="flex items-center gap-2"><span class="text-[12px] font-semibold text-(--x-text-3)">패널 수</span><button type="button" data-act="panel-minus" aria-label="패널 수 줄이기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount <= 1">−</button><strong class="min-w-[20px] text-center text-[13px]">{{ scene.panelCount }}</strong><button type="button" data-act="panel-plus" aria-label="패널 수 늘리기" class="flex h-8 w-8 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="scene.panelCount >= 12">+</button></span>
                <span class="flex items-center gap-2"><span class="text-[12px] font-semibold text-(--x-text-3)">샷 길이</span><SegmentControl v-model="scene.shotLength" aria-label="샷 길이" variant="chips" :options="shotLengthOptions" /></span>
                <button type="button" data-act="preview-gen" class="h-[44px] min-w-[180px] flex-1 rounded-(--x-radius-md) bg-(--x-brand) px-4 text-[13px] font-bold text-(--x-on-brand)">텍스트 프리뷰 생성 · ✦ 200</button>
              </div>
            </template>
            <div class="mt-6 space-y-1 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-[12px] leading-snug text-(--x-text-2)">
              <p class="m-0">인증 전에는 하루 1회 무료로 쓸 수 있어요. 본인인증을 마치면 제한이 풀려요.</p>
              <p class="m-0">AI 처음 실행 ✦ 200 · 수정해 다시 실행할 때마다 ✦ 200 · 쓰지 않으면 0크레딧 · 새 그림은 장당 별도예요.</p>
            </div>
          </div>
          <!-- 결과 영역: ③ 패널 편집 탭에서만 보이는 캔버스 + 오른쪽 블로킹 연계 340px -->
          <div v-if="step === 3" class="flx-v2-results-column flex min-h-0 min-w-0 flex-1">
          <div class="flex min-h-0 min-w-0 flex-1 flex-col px-5 py-4">
            <div class="flex flex-wrap items-center gap-2">
              <SegmentControl v-model="viewMode" aria-label="보기 모드" tone="neutral" size="sm" class="w-[140px] shrink-0" :options="viewModeOptions" />
              <span class="text-[12px] text-(--x-text-3)">{{ viewMode === 'sheet' ? '시트' : '패널' }} 보기 · {{ cuts.length }}개 CUT</span>
              <div class="flex-1" />
              <Button variant="outline" data-act="upload-cut" :class="btn"><Upload :size="13" />이미지 업로드</Button>
              <button type="button" data-act="link-toggle" :aria-pressed="linkPanelOpen" class="flex h-[34px] shrink-0 items-center gap-1.5 rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">블로킹 연계<span class="rounded-full px-1.5 py-px text-[11px] font-bold" :class="projectLink ? 'bg-(--x-brand) text-(--x-on-brand)' : 'bg-(--x-chip) text-(--x-text-2)'">{{ projectLink ? '연결됨' : '연결 전' }}</span></button>
              <Button as="a" href="#screen-42" data-act="blocking-top" class="h-[34px] shrink-0 whitespace-nowrap bg-(--x-brand) px-3 text-[12px] font-bold text-(--x-on-brand)">Send to Blocking Board</Button>
            </div>
            <p class="m-0 mt-1.5 text-[12px] text-(--x-text-3)">버튼 순서: 텍스트 프리뷰 → 이미지 생성 → Seedance · 스토리보드 검토에는 크레딧이 들지 않습니다 · 편집할 CUT을 선택해 이미지 설정을 수정하세요 · 끌어서 순서 바꾸기</p>
            <VueDraggableNext v-model="cuts" tag="div" class="mt-3 grid min-h-0 flex-1 content-start gap-3 overflow-y-auto pr-1" :class="viewMode === 'sheet' ? 'grid-cols-4' : 'grid-cols-3'" handle=".cut-drag-handle" :animation="150" ghost-class="cut-drag-ghost" chosen-class="cut-drag-chosen" v-auto-animate>
              <FlexCutCard v-for="(cut, i) in cuts" :key="cut.id" :cut="cut" :index="i" :selected="cut.id === selectedId" :confirmed="bbLink.confirmed && bbLink.cutId === cut.id" :bb-desc="bbLink.desc" :bb-meta="`${bbLink.camera} · ${bbLink.people}`" :variant="viewMode === 'sheet' ? 'sheet' : 'pc'" @select="selectCut(cut)" @expand="cutLightboxIndex = i" @edit="onCutEdit(cut)" @download="toast('CUT 이미지를 다운로드해요 (목업)')" @upload="toast('CUT 이미지를 업로드해요 (목업)')" />
            </VueDraggableNext>
            <section v-if="quickEditOpen" aria-label="선택 컷 빠른 수정" class="relative mt-3 max-h-[320px] shrink-0 overflow-y-auto rounded-(--x-radius-md) border border-(--x-brand)/60 bg-(--x-elevated) p-3 shadow-lg">
              <span aria-hidden="true" class="absolute -top-2 left-10 h-4 w-4 rotate-45 border-l border-t border-(--x-brand)/60 bg-(--x-elevated)" />
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="m-0 text-[14px] font-bold">CUT {{ selectedIndex + 1 }} 빠른 수정</h3>
                <span class="rounded-full bg-(--x-chip) px-2 py-0.5 text-[11px] font-semibold text-(--x-text-2)">{{ selectedCut.currentVersionId }} 버전</span>
                <div class="flex-1" />
                <button type="button" data-act="quick-expand" class="h-[34px] rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">상세 편집</button>
                <button type="button" data-act="quick-close" class="h-[34px] rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">닫기</button>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-2" aria-label="컷 버전">
                <span class="text-[12px] font-semibold text-(--x-text-3)">버전</span>
                <button v-for="v in selectedCut.versions" :key="v.id" type="button" data-act="version-select" :data-arg="v.id" :aria-pressed="v.id === selectedCut.currentVersionId" class="relative overflow-hidden rounded-(--x-radius-sm) border text-left" :class="v.id === selectedCut.currentVersionId ? 'border-(--x-brand) ring-2 ring-(--x-brand)/40' : 'border-(--x-border)'">
                  <img :src="v.img" :alt="`CUT ${selectedIndex + 1} ${v.label}`" class="block h-[44px] w-[72px] object-cover" loading="lazy">
                  <span class="absolute bottom-0 left-0 bg-(--x-black)/60 px-1.5 py-px text-[11px] font-bold text-(--x-white)">{{ v.label }}<template v-if="v.id === selectedCut.currentVersionId"> · 현재</template></span>
                </button>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-1.5" aria-label="컷 참조">
                <span class="text-[12px] font-semibold text-(--x-text-3)">참조</span>
                <span v-for="(chip, i) in refChips" :key="chip.id" class="flex items-center gap-1.5 rounded-full bg-(--x-chip) py-0.5 pl-0.5 pr-2 text-[11px] text-(--x-text-2)"><img :src="chip.img" :alt="chip.text" class="h-6 w-8 rounded-full object-cover" loading="lazy">@Image{{ i + 1 }} {{ chip.type }} · {{ chip.label }}</span>
              </div>
              <div class="mt-3 grid gap-2 sm:grid-cols-3">
                <label class="block"><span class="text-[12px] font-semibold text-(--x-text-3)">설명</span><textarea v-model="selectedCut.desc" rows="2" aria-label="CUT 설명" :class="input" class="mt-1 resize-none" /></label>
                <label class="block"><span class="text-[12px] font-semibold text-(--x-text-3)">대사</span><input v-model="selectedCut.dialogue" aria-label="대사" :class="input" class="mt-1"></label>
                <label class="block"><span class="text-[12px] font-semibold text-(--x-text-3)">효과음</span><input v-model="selectedCut.sound" aria-label="효과음" :class="input" class="mt-1"></label>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-1.5">
                <span class="text-[12px] font-semibold text-(--x-text-3)">빠른 편집</span>
                <button v-for="q in quickEdits" :key="q" type="button" data-act="quick-edit" :data-arg="q" class="h-[32px] rounded-full border px-3 text-[12px]" :class="retouch === q ? 'border-(--x-brand) bg-(--x-brand)/10 font-semibold text-(--x-brand)' : 'border-(--x-border) bg-(--x-chip) text-(--x-text)'">{{ q }}</button>
              </div>
              <label class="mt-3 block"><span class="text-[12px] font-semibold text-(--x-text-3)">리터치</span><textarea v-model="retouch" rows="2" aria-label="리터치 지시" placeholder="고치고 싶은 부분을 적어 주세요" :class="input" class="mt-1 resize-none" /></label>
              <button v-if="!regenAsk" type="button" data-act="regen-ask" class="mt-3 h-[38px] w-full rounded-(--x-radius-md) bg-(--x-brand) text-[13px] font-bold text-(--x-on-brand)">이 CUT 다시 생성 · ✦ 200</button>
              <div v-else class="mt-3 rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-card-muted) p-3">
                <p class="m-0 text-[12px] leading-snug text-(--x-text-2)">CUT {{ selectedIndex + 1 }}을(를) 다시 생성할까요? 수정 재실행으로 ✦ 200이 차감돼요.</p>
                <div class="mt-2.5 flex gap-2">
                  <button type="button" data-act="regen-cancel" class="h-[34px] flex-1 rounded-(--x-radius-md) border border-(--x-border) bg-transparent text-[12px] text-(--x-text)">취소</button>
                  <button type="button" data-act="regen-confirm" class="h-[34px] flex-1 rounded-(--x-radius-md) bg-(--x-brand) text-[12px] font-bold text-(--x-on-brand)">다시 생성</button>
                </div>
              </div>
            </section>
            <div class="mt-3 shrink-0 border-t border-(--x-border) pt-3">
              <div class="flex flex-wrap items-center gap-2">
                <Button variant="outline" data-act="prompt-fix" :class="btn"><Sparkles :size="13" />프롬프트 자동 보정</Button>
                <button type="button" data-act="continuity" :aria-pressed="continuity" class="flex items-center gap-1.5 text-[12px] text-(--x-text-soft)"><span class="flex h-5 w-9 items-center rounded-full px-0.5 transition-colors" :class="continuity ? 'bg-(--x-brand)' : 'bg-(--x-border)'"><span class="h-4 w-4 rounded-full transition-transform" :class="continuity ? 'translate-x-4 bg-(--x-on-brand)' : 'translate-x-0 bg-(--x-text)'" /></span>연속성 참조</button>
                <span class="text-[12px] text-(--x-text-3)">장면 패키지 총 {{ scenePackage.totalSec }}초 · 컷 {{ scenePackage.items.length }}개<span v-if="projectLink"> · 프로젝트 연결됨</span></span>
                <div class="flex-1" />
                <EditCommandBar @command="onVoiceCommand" />
                <Button as="a" href="#screen-42" data-act="blocking" variant="outline" :class="btn">Blocking Board로 보내기</Button>
                <Button as="a" href="#screen-13" class="x-btn-primary h-[36px] shrink-0 whitespace-nowrap px-4 text-[12px]">영상으로 보내기</Button>
              </div>
            </div>
          </div>
            <aside v-if="linkPanelOpen" aria-label="Blocking Board 연계" class="w-[340px] shrink-0 overflow-y-auto border-l border-(--x-border) bg-(--x-card-muted) px-4 py-4">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <h3 class="m-0 text-[15px] font-bold">블로킹 연계</h3>
                  <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">{{ cuts.length }}개 CUT을 Blocking Board로 보내요.</p>
                </div>
                <button type="button" data-act="link-close" class="h-[32px] shrink-0 rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-2.5 text-[12px] text-(--x-text)">닫기</button>
              </div>
              <p class="m-0 mt-3 flex items-center gap-2 text-[12px]"><span class="rounded-full px-2 py-0.5 font-bold" :class="projectLink ? 'bg-(--x-brand) text-(--x-on-brand)' : 'bg-(--x-chip) text-(--x-text-2)'">{{ projectLink ? '연결됨' : '연결 전' }}</span><span class="text-(--x-text-2)">{{ projectLink ? '프로젝트 연결됨' : '아직 연결되지 않았어요' }}</span></p>
              <dl class="mt-3 space-y-1.5 text-[12px]">
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-3)">컷 수</dt><dd class="m-0 font-semibold">{{ cuts.length }}</dd></div>
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-3)">총 길이</dt><dd class="m-0 font-semibold">{{ scenePackage.totalSec }}초</dd></div>
                <div class="flex justify-between gap-2"><dt class="text-(--x-text-3)">저장 상태</dt><dd class="m-0 font-semibold">{{ saveState }}</dd></div>
              </dl>
              <div class="mt-3 flex h-9 overflow-hidden rounded-(--x-radius-sm) border border-(--x-border)" aria-label="컷 길이 구성">
                <div v-for="(item, i) in scenePackage.items" :key="item.cutId" class="flex min-w-0 items-center justify-center border-r border-(--x-border) bg-(--x-brand)/15 text-[11px] font-semibold text-(--x-text-2) last:border-r-0" :style="{ flexGrow: item.durationSec ?? 1 }">{{ i + 1 }}</div>
              </div>
              <div class="mt-1 flex justify-between text-[11px] text-(--x-text-3)"><span>0초</span><span>{{ scenePackage.totalSec }}초</span></div>
              <ul class="m-0 mt-3 list-none space-y-1 p-0 text-[12px] text-(--x-text-2)">
                <li>{{ scenePackage.missingLengthIds.length ? '길이가 비어 있는 컷이 있어요' : '✓ 길이 입력 완료' }}</li>
                <li>{{ scenePackage.totalSec >= 4 && scenePackage.totalSec <= 30 ? '✓ 장면 길이 권장 범위 안이에요' : '장면 길이는 4~30초를 권장해요' }}</li>
              </ul>
              <Button as="a" href="#screen-42" data-act="blocking" class="mt-4 h-[44px] w-full whitespace-nowrap bg-(--x-brand) px-4 text-[13px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">Blocking Board로 보내기</Button>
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
