<!-- 공통 블록: 썸네일 행 목록 (모바일 스튜디오 mo-03 시작 방법).
     썸네일 이미지 + 제목(+칩) + 설명 + › 행이 반복되는 패턴.
     행 목록은 items 데이터로 받고, 클래스는 원본을 그대로 넘길 수 있다. -->
<script setup lang="ts">
import type { ThumbnailRowItem } from './types'

withDefaults(defineProps<{
  items: ThumbnailRowItem[]
  listClass?: string
  rowClass?: string
  imgClass?: string
  titleClass?: string
  descriptionClass?: string
  badgeClass?: string
}>(), {
  listClass: 'flex flex-col gap-3',
  rowClass: 'flex h-auto min-h-[84px] w-full items-center gap-4 whitespace-normal rounded-2xl border bg-(--x-card-muted) p-4 text-left text-(--x-text) hover:bg-(--x-elevated)',
  imgClass: 'h-[54px] w-[72px] shrink-0 object-cover',
  titleClass: 'text-(length:--x-text-sm) font-bold text-(--x-text-strong)',
  descriptionClass: 'text-(length:--x-text-sm) font-normal leading-relaxed text-(--x-text-2)',
  badgeClass: 'px-2 py-0.5 text-(length:--x-text-xs) text-(--x-text)',
})
</script>

<template>
  <div :class="listClass">
    <XButton
      v-for="item in items"
      :key="item.href + item.title"
      as="a"
      :href="item.href"
      :data-tour="item.tour"
      variant="ghost"
      :class="rowClass"
    >
      <img :src="item.img" :alt="item.alt" :class="imgClass" loading="lazy" decoding="async">
      <span class="min-w-0 flex-1"><strong :class="titleClass">{{ item.title }}</strong><template v-if="item.badge"> <XChip :class="badgeClass">{{ item.badge }}</XChip></template><br><span :class="descriptionClass">{{ item.description }}</span></span>
      <span aria-hidden="true" class="faq-chevron shrink-0">›</span>
    </XButton>
  </div>
</template>
