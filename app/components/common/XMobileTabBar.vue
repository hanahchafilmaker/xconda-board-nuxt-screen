<!-- 공통 모바일 하단 메뉴 (스튜디오·이미지·영상·프로젝트·더보기). 항목 높이 48px. -->
<script setup lang="ts">
import { Ellipsis, Folder, House, Image as ImageIcon, Play } from '@lucide/vue'

withDefaults(defineProps<{ active?: string }>(), { active: 'studio' })
const ITEMS = [
  { id: 'studio', href: '#mo-03', label: '스튜디오', icon: House },
  { id: 'image', href: '#mo-05', label: '이미지', icon: ImageIcon },
  { id: 'video', href: '#mo-06', label: '영상', icon: Play },
  { id: 'project', href: '#mo-11', label: '프로젝트', icon: Folder },
  { id: 'more', href: '#mo-14', label: '더보기', icon: Ellipsis },
]
</script>

<template>
  <nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-2">
    <XButton
      v-for="item in ITEMS" :key="item.id" as="a" :href="item.href" variant="ghost"
      :aria-current="item.id === active ? 'page' : undefined"
      class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-xs) font-normal hover:bg-transparent"
      :class="item.id === active ? 'text-(--x-brand) hover:text-(--x-brand)' : 'text-(--x-text)'"
    >
      <component :is="item.icon" :size="12" /><span>{{ item.label }}</span>
    </XButton>
  </nav>
</template>
