<!-- 캐릭터 시트 — 반응형 단일 마크업 (2026-12-18 Cha "반응형이 우선")
     기기별 pc/ta/mo 복제 템플릿·자체 헤더·사이드바를 제거했다.
     헤더·메뉴는 공통 셸, 레이아웃은 폭 기준 반응형. -->
<script setup>
import { computed, ref } from 'vue'
import { Check, Plus, X } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { libraryAccount } from '~/composables/useAccount'
import { createLibraryCatalog } from '~/data/library-assets'
import sheetImg from '~/assets/img/character-sheet-template.png'

defineProps({
  device: { type: String, required: true }, // 호환용. 레이아웃은 폭 기준 반응형
})

// 의상·소품: 프로젝트 에셋에서 고르는 모달 (이미지 종류만)
const catalog = computed(() => createLibraryCatalog(libraryAccount.value).assets.filter(a => a.kind === 'image'))
const projects = computed(() => ['전체', ...new Set(catalog.value.map(a => a.project))])
const picks = ref({ outfit: null, prop: null })
const pickerFor = ref(null) // 'outfit' | 'prop' | null
const project = ref('전체')
const draft = ref(null)
const items = computed(() => catalog.value.filter(a => project.value === '전체' || a.project === project.value))
const pickerTitle = computed(() => (pickerFor.value === 'outfit' ? '의상 고르기' : '소품 고르기'))
function openPicker(kind) { pickerFor.value = kind; project.value = '전체'; draft.value = picks.value[kind]?.id ?? null }
// 만든 시트: 만들기를 누르면 이 화면에서 바로 목록 맨 앞에 추가(목업). 영상 생성으로는 카드의 보내기 버튼으로만 간다
const sheets = ref(['아빠', '엄마', '아들', '아기'].map((name, i) => ({ id: i + 1, name, thumb: sheetImg, busy: false })))
const sheetName = ref('')
const making = ref(false)
function makeSheet() {
  making.value = true
  const id = Date.now()
  sheets.value.unshift({ id, name: sheetName.value.trim() || '새 캐릭터', thumb: sheetImg, busy: true })
  setTimeout(() => {
    const sh = sheets.value.find(x => x.id === id)
    if (sh) sh.busy = false
    making.value = false
    toast.success('캐릭터 시트를 만들었어요 · 개인 라이브러리에 저장됨')
  }, 1200)
}
function confirmPick() {
  picks.value[pickerFor.value] = catalog.value.find(a => a.id === draft.value) ?? null
  pickerFor.value = null
}
</script>

<template>
    <main class="x-responsive-tool x-page-tool">
      <div class="x-page-head mb-0!">
        <div class="flex items-center gap-2">
        <h1 class="x-h1">캐릭터 시트</h1>
        <span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">차기</span>
        </div>
        <p class="x-subtitle max-w-(--x-w-885)">회색 배경에 정면 전신 · 후면 전신 · 얼굴 클로즈업 3패널로 만들어요. 항상 이 템플릿 형태예요.</p>
      </div>
      <!-- 전 도구 3열 (결-45): 레퍼런스 / 입력·견적·만들기 / 결과 -->
      <div class="mt-4 flex gap-4 service-tool-layout">
        <div class="service-tool-refcol">
          <p class="service-tool-refcol-head">레퍼런스</p>
          <p class="text-(length:--x-text-xs)">사진 넣기</p>
          <div class="flex h-49.5 items-center justify-center rounded-md border border-dashed border-(--x-border) bg-(--x-white)/3">
            <XButton size="sm" as="a" href="#screen-07" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">사진 넣기</XButton>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div v-for="slot in [{ id: 'outfit', label: '의상' }, { id: 'prop', label: '소품' }]" :key="slot.id">
              <p class="text-(length:--x-text-xs)">{{ slot.label }}</p>
              <div v-if="picks[slot.id]" class="relative mt-2 overflow-hidden rounded-(--x-radius-md) border border-(--x-border)" :title="`${picks[slot.id].name} · ${picks[slot.id].project}`">
                <XMenuItem type="button" class="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :aria-label="`${slot.label} 바꾸기`" :data-pick="slot.id" @click="openPicker(slot.id)">
                  <img :src="picks[slot.id].thumb" :alt="picks[slot.id].name" class="block aspect-square w-full object-cover">
                  <span class="block truncate px-2 py-1 text-left text-(length:--x-text-xs) text-(--x-text)">{{ picks[slot.id].name }}</span>
                </XMenuItem>
                <XIconButton type="button" :aria-label="`${slot.label} 빼기`" title="빼기" class="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-md bg-(--x-black)/60 text-(--x-white)" @click="picks[slot.id] = null"><X :size="13" /></XIconButton>
              </div>
              <XButton size="sm" v-else variant="outline" class="mt-2 gap-1 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" title="프로젝트 에셋에서 골라요" :data-pick="slot.id" @click="openPicker(slot.id)"><Plus :size="14" />프로젝트에서</XButton>
            </div>
          </div>
        </div>
      <XCard class="gap-0 py-0 h-fit w-full service-tool-panel">
        <CardContent class="space-y-0 p-5">
          <p class="mb-2 text-(length:--x-text-xs) text-(--x-text-3)">시트 미리보기 · 템플릿</p><XCharacterSheet />
          <div class="pt-4"><label for="pc-07-name" class="block text-(length:--x-text-xs)">이름</label><XInput id="pc-07-name" v-model="sheetName" placeholder="예) 유나 — 해변 운전자" class="mt-2 h-10 border-(--x-border) bg-(--x-white)/3 text-(--x-text)" /></div>
          <div class="flex items-center gap-3 pt-3"><p class="text-(length:--x-text-xs)">저장 위치</p><p class="text-(length:--x-text-xs) text-(--x-text-3)"><SaveTarget /></p></div>
          <div class="pt-2">
            <XButton size="lg" type="button" class="w-full justify-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold" :disabled="making" data-make-sheet @click="makeSheet">캐릭터 시트 만들기<span class="text-(length:--x-text-xs) font-normal text-black/70">크레딧 확인 중</span></XButton>
          </div>
        </CardContent>
      </XCard>
      <div class="min-w-0 flex-1 service-tool-results">
      <h2 class="m-0 text-(length:--x-text-sm) font-semibold">만든 시트 · {{ sheets.length }}장</h2>
      <div class="mt-2 grid grid-cols-2 gap-2 pb-4" data-made-sheets>
        <XCard v-for="sh in sheets" :key="sh.id" class="w-full min-w-0 gap-0 overflow-hidden py-0" data-sheet-card>
          <div v-if="sh.busy" class="flex aspect-[16/9] items-center justify-center bg-(--x-card-muted) text-(length:--x-text-xs) text-(--x-text-3)" role="status">만드는 중</div>
          <img v-else :src="sh.thumb" :alt="sh.name" class="block aspect-[16/9] w-full object-cover" loading="lazy">
          <CardContent class="px-3 pt-2 pb-3">
            <p class="truncate text-(length:--x-text-sm) font-medium" :title="`${sh.name} · 개인 라이브러리에 저장됨`">{{ sh.name }}</p>
            <div v-if="!sh.busy" class="mt-2 flex flex-col gap-1.5">
              <XButton size="sm" as="a" href="#screen-41" variant="outline" class="w-full justify-center whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" title="이 시트를 플렉스보드 참조로 써요">플렉스보드에 쓰기</XButton>
              <XButton size="sm" as="a" href="#screen-13" variant="outline" class="w-full justify-center whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" title="이 시트를 영상 생성 참조 @Image1로 보내요" data-send-video>영상 생성으로 보내기</XButton>
            </div>
          </CardContent>
        </XCard>
      </div>
      </div>
      </div>
      <XModal v-if="pickerFor" :title="pickerTitle" size="xl" sheet @close="pickerFor = null">
        <div class="flex flex-wrap gap-1.5" role="radiogroup" aria-label="프로젝트">
          <XChip v-for="p in projects" :key="p" as="button" type="button" role="radio" :aria-checked="project === p" :active="project === p" class="px-2.5 py-1 text-(length:--x-text-xs)" @click="project = p">{{ p }}</XChip>
        </div>
        <div class="mt-3 grid max-h-[50vh] grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4" role="listbox" :aria-label="pickerTitle">
          <XMenuItem v-for="a in items" :key="a.id" type="button" role="option" :aria-selected="draft === a.id" :title="`${a.name} · ${a.project}`" class="relative overflow-hidden rounded-(--x-radius-md) border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="draft === a.id ? 'border-(--x-brand) ring-1 ring-(--x-brand)' : 'border-(--x-border) hover:border-(--x-border-strong)'" data-pick-item @click="draft = a.id">
            <img :src="a.thumb" :alt="a.name" class="block aspect-square w-full object-cover" loading="lazy">
            <span class="block truncate px-2 py-1 text-(length:--x-text-xs) text-(--x-text)">{{ a.name }}</span>
            <span v-if="draft === a.id" class="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-(--x-brand) text-(--x-on-brand)"><Check :size="12" /></span>
          </XMenuItem>
        </div>
        <div class="mt-4 flex justify-end gap-2">
          <XButton variant="outline" class="px-4" @click="pickerFor = null">취소</XButton>
          <XButton class="px-4 font-bold" :disabled="draft === null" data-pick-confirm @click="confirmPick">가져오기</XButton>
        </div>
      </XModal>
    </main>
</template>
