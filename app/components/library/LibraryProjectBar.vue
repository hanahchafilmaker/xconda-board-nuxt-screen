<!-- 라이브러리 프로젝트 선택 — 상단 첫 줄 오른쪽에 놓이는 선택 하나만.
     프로젝트 액션(열기·복사·이름 변경·워크스페이스)은 LibraryProjectMenu 더보기 안으로.
     카탈로그: 컴포넌트/라이브러리 상단 -->
<script setup>
import { ChevronDown, FolderOpen } from '@lucide/vue'
import SelectMenu from '../SelectMenu.vue'
import XChip from '../common/XChip.vue'

defineProps({
  mobile: { type: Boolean, default: false },
  projectValue: { type: String, default: '' },
  projectOptions: { type: Array, default: () => [] },
})
defineEmits(['update:projectValue'])
</script>

<template>
  <SelectMenu
    :model-value="projectValue"
    :options="projectOptions"
    aria-label="프로젝트 선택"
    searchable
    :class="mobile ? 'block w-full [&>*]:w-full' : ''"
    @update:model-value="$emit('update:projectValue', $event)"
  >
    <template #default="{ selected }">
      <button
        type="button"
        aria-label="프로젝트 선택"
        class="flex h-(--x-touch-min) items-center gap-(--x-space-8) rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) px-(--x-space-14) text-(length:--x-text-sm) font-semibold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
        :class="mobile ? 'w-full min-w-0' : 'w-[240px] min-w-0'"
      >
        <FolderOpen :size="16" class="shrink-0 text-(--x-text-3)" />
        <span class="min-w-0 flex-1 truncate text-left">{{ selected?.label }}</span>
        <XChip class="shrink-0 px-(--x-space-6) py-px text-[11px] font-semibold text-(--x-text-2)">{{ selected?.badge }}</XChip>
        <ChevronDown :size="15" class="shrink-0 text-(--x-text-3)" />
      </button>
    </template>
  </SelectMenu>
</template>
