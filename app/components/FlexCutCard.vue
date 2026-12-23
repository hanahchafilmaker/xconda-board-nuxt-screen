<!-- Flex Board CUT 카드 공통 — 시트(논리 시트 셀)·패널(세로 카드)·모바일(가로 행).
     본문은 하나, 배치만 variant. 클릭은 카드 1개로 위임(data-act)해 select/expand/edit/download/upload 분기. -->
<script setup>
import { Download, Expand, GripVertical, Pencil, Upload } from '@lucide/vue'
defineProps({
  cut: { type: Object, required: true },
  index: { type: Number, required: true },
  selected: { type: Boolean, default: false },
  confirmed: { type: Boolean, default: false },
  bbDesc: { type: String, default: '' },
  bbMeta: { type: String, default: '' },
  variant: { type: String, default: 'pc' }, // sheet | pc | ta | mo
})
const emit = defineEmits(['select', 'expand', 'edit', 'download', 'upload'])
function onCardClick(event) {
  const act = event.target.closest('[data-act]')?.dataset.act
  if (act === 'expand' || act === 'edit' || act === 'download' || act === 'upload') emit(act)
  else emit('select')
}
</script>
<template>
  <!-- 시트 보기: 논리 시트 그리드 셀 -->
  <article v-if="variant === 'sheet'" class="min-h-max overflow-hidden rounded-(--x-radius-sm) border bg-(--x-card-muted)" :class="selected ? 'border-(--x-brand)' : 'border-(--x-border)'" @click="onCardClick">
    <div class="relative">
      <img :src="cut.img" :alt="`CUT ${index + 1}`" class="block aspect-video h-23 w-full object-cover" loading="lazy">
      <XChip class="absolute left-1.5 top-1.5 bg-(--x-black)/60 px-1.5 py-px text-(length:--x-text-xs) font-bold text-(--x-white)">{{ index + 1 }}</XChip>
      <XIconButton type="button" data-act="expand" aria-label="크게 보기" title="크게 보기" class="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-md bg-(--x-black)/55 text-(--x-white)/90 backdrop-blur transition hover:bg-(--x-black)/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Expand :size="13" /></XIconButton>
      <span class="cut-drag-handle absolute bottom-1 left-1 flex h-8 w-8 items-center justify-center rounded-md bg-(--x-black)/55 text-(--x-white)/90" role="button" aria-label="CUT 순서 바꾸기"><GripVertical :size="13" /></span>
    </div>
    <p class="m-0 line-clamp-2 px-2 py-1.5 text-(length:--x-text-xs) leading-snug text-(--x-text-soft)">{{ confirmed ? bbDesc : cut.desc }}</p>
  </article>
  <!-- 모바일: 가로 행 -->
  <article v-else-if="variant === 'mo'" class="flex gap-3 rounded-(--x-radius-lg) border bg-(--x-card-muted) p-2.5" :class="selected ? 'border-(--x-brand)' : 'border-(--x-border)'" @click="onCardClick">
    <span class="cut-drag-handle flex min-h-11 min-w-11 shrink-0 items-center justify-center self-center text-(--x-text-3)" role="button" aria-label="CUT 순서 바꾸기"><GripVertical :size="14" /></span>
    <div class="relative shrink-0 self-center"><img :src="cut.img" :alt="`CUT ${index + 1}`" class="block aspect-[3/2] h-16 w-24 rounded-(--x-radius-sm) object-cover" loading="lazy"><XIconButton type="button" data-act="expand" aria-label="크게 보기" title="크게 보기" class="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-md bg-(--x-black)/55 text-(--x-white)/90 backdrop-blur transition hover:bg-(--x-black)/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Expand :size="13" /></XIconButton></div>
    <div class="min-w-0 flex-1">
      <div class="flex items-center justify-between gap-1">
        <XChip class="px-2 py-0.5 text-(length:--x-text-xs) font-semibold">CUT {{ index + 1 }} · {{ cut.durationSec }}초</XChip>
        <XChip active v-if="confirmed" class="px-2 py-0.5 text-(length:--x-text-xs) font-bold">블로킹 확정</XChip>
        <span class="flex shrink-0 text-(--x-text-3)">
          <XIconButton type="button" data-act="edit" aria-label="CUT 편집" title="CUT 편집" class="flex h-11 w-8 items-center justify-center"><Pencil :size="13" /></XIconButton>
          <XIconButton type="button" data-act="upload" aria-label="CUT 이미지 업로드" title="CUT 이미지 업로드" class="flex h-11 w-8 items-center justify-center"><Upload :size="13" /></XIconButton>
          <XIconButton type="button" data-act="download" aria-label="CUT 다운로드" title="CUT 다운로드" class="flex h-11 w-8 items-center justify-center"><Download :size="13" /></XIconButton>
        </span>
      </div>
      <p class="m-0 mt-1 text-(length:--x-text-xs) leading-snug text-(--x-text-soft)">{{ confirmed ? bbDesc : cut.desc }}</p>
      <p v-if="confirmed" class="m-0 mt-1 text-(length:--x-text-xs) leading-snug text-(--x-brand)">{{ bbMeta }}</p>
      <p class="m-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">{{ `대사 ${cut.dialogue} · 효과음 ${cut.sound}` }}</p>
    </div>
  </article>
  <!-- 패널 보기: 세로 카드 (PC·태블릿) -->
  <article v-else class="min-h-max overflow-hidden rounded-(--x-radius-lg) border bg-(--x-card-muted)" :class="selected ? 'border-(--x-brand)' : 'border-(--x-border)'" @click="onCardClick">
    <div class="relative"><img :src="cut.img" :alt="`CUT ${index + 1}`" class="block aspect-video w-full object-cover" :class="variant === 'ta' ? 'h-27.5' : 'h-37.5'" loading="lazy"><XIconButton type="button" data-act="expand" aria-label="크게 보기" title="크게 보기" class="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-md bg-(--x-black)/55 text-(--x-white)/90 backdrop-blur transition hover:bg-(--x-black)/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><Expand :size="13" /></XIconButton></div>
    <div class="p-2.5">
      <div class="flex items-center justify-between gap-1">
        <span class="flex items-center gap-2"><span class="cut-drag-handle flex min-h-11 min-w-11 items-center justify-center text-(--x-text-3)" role="button" aria-label="CUT 순서 바꾸기"><GripVertical :size="13" /></span><XChip class="px-2 py-0.5 text-(length:--x-text-xs) font-semibold">CUT {{ index + 1 }} · {{ cut.durationSec }}초</XChip><XChip active v-if="confirmed" class="px-2 py-0.5 text-(length:--x-text-xs) font-bold">블로킹 확정</XChip></span>
        <span class="flex shrink-0 text-(--x-text-3)">
          <XIconButton type="button" data-act="edit" aria-label="CUT 편집" title="CUT 편집" class="flex h-11 w-8 items-center justify-center"><Pencil :size="13" /></XIconButton>
          <XIconButton type="button" data-act="upload" aria-label="CUT 이미지 업로드" title="CUT 이미지 업로드" class="flex h-11 w-8 items-center justify-center"><Upload :size="13" /></XIconButton>
          <XIconButton type="button" data-act="download" aria-label="CUT 다운로드" title="CUT 다운로드" class="flex h-11 w-8 items-center justify-center"><Download :size="13" /></XIconButton>
        </span>
      </div>
      <p class="m-0 mt-1.5 text-(length:--x-text-xs) leading-snug text-(--x-text-soft)">{{ confirmed ? bbDesc : cut.desc }}</p>
      <p v-if="confirmed" class="m-0 mt-1 text-(length:--x-text-xs) leading-snug text-(--x-brand)">{{ bbMeta }}</p>
      <dl v-if="variant === 'pc'" class="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-(length:--x-text-xs)"><div class="flex gap-1"><dt class="text-(--x-text-3)">대사</dt><dd class="m-0">{{ cut.dialogue }}</dd></div><div class="flex gap-1"><dt class="text-(--x-text-3)">효과음</dt><dd class="m-0">{{ cut.sound }}</dd></div></dl>
    </div>
  </article>
</template>
