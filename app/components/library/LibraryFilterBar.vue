<!-- 라이브러리 상단 둘째 줄 — 검색 + 종류 필터 드롭다운 + 정렬 + 보기 전환 + (슬롯: 더보기).
     종류 칩 나열 대신 드롭다운 하나로 접음. 선택 강조는 중립(노랑은 선택된 탭만).
     카탈로그: 컴포넌트/라이브러리 상단 -->
<script setup>
import { computed, ref } from 'vue'
import { ArrowUpDown, Check, ChevronDown, LayoutGrid, List, Search, Star, X } from '@lucide/vue'

const props = defineProps({
  mobile: { type: Boolean, default: false },
  query: { type: String, default: '' },
  sort: { type: String, default: 'recent' },
  view: { type: String, default: 'grid' },
  kindFilter: { type: String, default: 'all' },
  favOnly: { type: Boolean, default: false },
  chips: { type: Array, default: () => [] }, // [{ id, label, count }]
})
const emit = defineEmits(['update:query', 'update:sort', 'update:view', 'update:kindFilter', 'update:favOnly'])

const kindOpen = ref(false)
const selectedKind = computed(() => props.chips.find(c => c.id === props.kindFilter) || props.chips[0])
const kindLabel = computed(() => {
  const base = selectedKind.value ? `${selectedKind.value.label} ${selectedKind.value.count}` : '종류'
  return props.favOnly ? `${base} · 즐겨찾기` : base
})
function pickKind(id) {
  emit('update:kindFilter', id)
  kindOpen.value = false
}
</script>

<template>
  <div
    class="sticky top-0 z-10 border-b border-(--x-elevated) bg-(--x-panel)/95 backdrop-blur"
    :class="mobile ? 'px-(--x-space-16) py-(--x-space-12)' : 'px-(--x-space-24) py-(--x-space-12)'"
  >
    <div class="flex flex-wrap items-center gap-(--x-space-8)">
      <label class="relative max-sm:w-full max-sm:flex-none max-sm:basis-full" :class="mobile ? 'w-full' : 'min-w-[180px] max-w-[420px] flex-1'" :style="mobile ? 'flex:0 0 100%' : ''">
        <Search :size="16" class="pointer-events-none absolute left-(--x-space-12) top-1/2 -translate-y-1/2 text-(--x-text-3)" />
        <input
          :value="query"
          type="search"
          placeholder="이름·프로젝트·프롬프트로 찾기"
          aria-label="이름·프로젝트·프롬프트로 찾기"
          style="padding-left:var(--x-space-40)"
          class="h-(--x-touch-min) w-full rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) pr-(--x-space-40) text-sm text-(--x-text) placeholder:text-(--x-text-3) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          @input="$emit('update:query', $event.target.value)"
        >
        <button v-if="query" type="button" aria-label="검색어 지우기" class="absolute right-(--x-space-4) top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-(--x-radius-md) text-(--x-text-2) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="$emit('update:query', '')"><X :size="16" /></button>
      </label>

      <div class="relative shrink-0">
        <button
          type="button"
          aria-label="종류 필터"
          aria-haspopup="menu"
          :aria-expanded="kindOpen"
          class="flex h-(--x-touch-min) items-center gap-(--x-space-6) rounded-(--x-radius-lg) border bg-(--x-elevated) px-(--x-space-10) sm:px-(--x-space-14) text-(length:--x-text-sm) font-semibold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          :class="kindFilter !== 'all' || favOnly ? 'border-(--x-border-strong)' : 'border-(--x-border)'"
          @click="kindOpen = !kindOpen"
        >
          {{ kindLabel }}<ChevronDown :size="15" class="text-(--x-text-3)" />
        </button>
        <div v-if="kindOpen" class="x-popover absolute left-0 top-[48px] z-30 w-[208px] rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) p-(--x-space-6) shadow-(--x-shadow-pop)" role="menu" aria-label="종류 필터">
          <button
            v-for="chip in chips"
            :key="chip.id"
            type="button"
            role="menuitemradio"
            :aria-checked="kindFilter === chip.id"
            class="flex min-h-(--x-touch-min) w-full items-center gap-(--x-space-8) rounded-(--x-radius-md) px-(--x-space-10) text-left text-(length:--x-text-sm) font-semibold transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            :class="kindFilter === chip.id ? 'bg-(--x-hover) text-(--x-text)' : 'text-(--x-text-2)'"
            @click="pickKind(chip.id)"
          >
            <Check :size="15" class="shrink-0" :class="kindFilter === chip.id ? 'opacity-100' : 'opacity-0'" />
            <span class="flex-1">{{ chip.label }}</span>
            <span class="text-[11px] text-(--x-text-3)">{{ chip.count }}</span>
          </button>
          <div class="my-(--x-space-4) border-t border-(--x-border)" />
          <button
            type="button"
            role="menuitemcheckbox"
            :aria-checked="favOnly"
            class="flex min-h-(--x-touch-min) w-full items-center gap-(--x-space-8) rounded-(--x-radius-md) px-(--x-space-10) text-left text-(length:--x-text-sm) font-semibold transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            :class="favOnly ? 'bg-(--x-hover) text-(--x-text)' : 'text-(--x-text-2)'"
            @click="$emit('update:favOnly', !favOnly)"
          >
            <Star :size="15" class="shrink-0" :class="favOnly ? 'fill-current' : 'fill-none'" />
            <span class="flex-1">즐겨찾기만</span>
            <Check v-if="favOnly" :size="15" class="shrink-0" />
          </button>
        </div>
      </div>

      <label class="relative flex shrink-0 items-center">
        <ArrowUpDown :size="14" class="pointer-events-none absolute left-(--x-space-12) text-(--x-text-3)" />
        <select
          :value="sort"
          aria-label="정렬"
          style="padding-left:36px;min-width:132px"
          class="h-(--x-touch-min) appearance-none rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) pr-(--x-space-28) text-(length:--x-text-sm) text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          @change="$emit('update:sort', $event.target.value)"
        >
          <option value="recent">최신순</option>
          <option value="name">이름순</option>
        </select>
        <ChevronDown :size="14" class="pointer-events-none absolute right-(--x-space-10) text-(--x-text-3)" />
      </label>

      <div role="group" aria-label="보기 방식" class="flex shrink-0 gap-(--x-space-4) rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-(--x-space-4)">
        <button type="button" aria-label="그리드 보기" :aria-pressed="view === 'grid'" class="flex h-9 w-9 items-center sm:w-11 justify-center rounded-(--x-radius-md) transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="view === 'grid' ? 'bg-(--x-hover) text-(--x-text)' : 'text-(--x-text-3) hover:bg-(--x-hover)'" @click="$emit('update:view', 'grid')"><LayoutGrid :size="17" /></button>
        <button type="button" aria-label="리스트 보기" :aria-pressed="view === 'list'" class="flex h-9 w-9 items-center sm:w-11 justify-center rounded-(--x-radius-md) transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="view === 'list' ? 'bg-(--x-hover) text-(--x-text)' : 'text-(--x-text-3) hover:bg-(--x-hover)'" @click="$emit('update:view', 'list')"><List :size="17" /></button>
      </div>

      <span class="flex-1" />
      <slot name="actions" />
    </div>
  </div>
</template>
