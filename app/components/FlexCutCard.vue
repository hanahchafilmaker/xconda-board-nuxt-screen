<!-- Flex Board 컷 카드 공통 — PC·태블릿은 세로 카드, 모바일은 가로 행. 본문은 하나, 배치만 variant. -->
<script setup>
import { Download, Expand, GripVertical, Pencil } from '@lucide/vue'
defineProps({
  cut: { type: Object, required: true },
  index: { type: Number, required: true },
  selected: { type: Boolean, default: false },
  confirmed: { type: Boolean, default: false },
  bbDesc: { type: String, default: '' },
  bbMeta: { type: String, default: '' },
  variant: { type: String, default: 'pc' }, // pc | ta | mo
})
defineEmits(['select', 'expand'])
</script>
<template>
  <article v-if="variant === 'mo'" class="flex gap-3 rounded-(--x-radius-md) border bg-(--x-card-muted) p-2.5" :class="selected ? 'border-(--x-brand)' : 'border-(--x-border)'" @click="$emit('select')">
    <span class="cut-drag-handle flex min-h-11 min-w-11 shrink-0 items-center justify-center self-center text-(--x-text-3)" role="button" aria-label="CUT 순서 바꾸기"><GripVertical :size="14" /></span>
    <div class="relative shrink-0 self-center"><img :src="cut.img" :alt="`CUT ${index + 1}`" class="block h-[64px] w-[96px] rounded-(--x-radius-sm) object-cover" loading="lazy"><button type="button" aria-label="크게 보기" class="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-md bg-black/55 text-white/90 backdrop-blur transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click.stop="$emit('expand')"><Expand :size="13" /></button></div>
    <div class="min-w-0 flex-1">
      <div class="flex items-center justify-between"><span class="rounded-full bg-(--x-chip) px-2 py-0.5 text-[12px] font-semibold">CUT {{ index + 1 }}</span><span v-if="confirmed" class="rounded-full bg-(--x-brand) px-2 py-0.5 text-[12px] font-bold text-black">Blocking 확정</span><span class="flex gap-1 text-(--x-text-3)"><Pencil :size="13" /><Download :size="13" /></span></div>
      <p class="m-0 mt-1 text-[12px] leading-snug text-(--x-text-soft)">{{ confirmed ? bbDesc : cut.desc }}</p>
      <p v-if="confirmed" class="m-0 mt-1 text-[12px] leading-snug text-(--x-brand)">{{ bbMeta }}</p>
      <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">{{ `대사 ${cut.dialogue} · 효과음 ${cut.sound}` }}</p>
    </div>
  </article>
  <article v-else class="overflow-hidden rounded-(--x-radius-md) border bg-(--x-card-muted)" :class="selected ? 'border-(--x-brand)' : 'border-(--x-border)'" @click="$emit('select')">
    <div class="relative"><img :src="cut.img" :alt="`CUT ${index + 1}`" class="block w-full object-cover" :class="variant === 'ta' ? 'h-[110px]' : 'h-[150px]'" loading="lazy"><button type="button" aria-label="크게 보기" class="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-md bg-black/55 text-white/90 backdrop-blur transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click.stop="$emit('expand')"><Expand :size="13" /></button></div>
    <div class="p-2.5">
      <div class="flex items-center justify-between">
        <span class="flex items-center gap-1.5"><span class="cut-drag-handle flex min-h-11 min-w-11 items-center justify-center text-(--x-text-3)" role="button" aria-label="CUT 순서 바꾸기"><GripVertical :size="13" /></span><span class="rounded-full bg-(--x-chip) px-2 py-0.5 text-[12px] font-semibold">CUT {{ index + 1 }}</span><span v-if="confirmed" class="rounded-full bg-(--x-brand) px-2 py-0.5 text-[12px] font-bold text-black">Blocking 확정</span></span>
        <span class="flex gap-1 text-(--x-text-3)"><Pencil :size="13" /><Download :size="13" /></span>
      </div>
      <p class="m-0 mt-1.5 text-[12px] leading-snug text-(--x-text-soft)">{{ confirmed ? bbDesc : cut.desc }}</p>
      <p v-if="confirmed" class="m-0 mt-1 text-[12px] leading-snug text-(--x-brand)">{{ bbMeta }}</p>
      <dl v-if="variant === 'pc'" class="mt-1.5 flex gap-3 text-[12px]"><div class="flex gap-1"><dt class="text-(--x-text-3)">대사</dt><dd class="m-0">{{ cut.dialogue }}</dd></div><div class="flex gap-1"><dt class="text-(--x-text-3)">효과음</dt><dd class="m-0">{{ cut.sound }}</dd></div></dl>
    </div>
  </article>
</template>
