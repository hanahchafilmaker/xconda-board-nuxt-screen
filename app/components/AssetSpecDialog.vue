<!-- 에셋 스펙 경고창 — 올린 파일이 AI 모델의 입력 스펙에 안 맞을 때 파일별 이유를 보여 준다.
     검사 규칙은 data/asset-spec.ts. 스펙에 맞는 파일은 부모가 이미 넣은 뒤에 이 창을 연다.
     keep-label을 주면 "그래도 …" 버튼이 함께 나온다. -->
<script setup lang="ts">
import { TriangleAlert } from '@lucide/vue'

const props = defineProps<{
  rejected: { item: { name: string }, problems: string[] }[]
  /** 검사 기준 모델 이름 */
  model: string
  note: string
  okLabel: string
  keepLabel?: string
}>()
const emit = defineEmits<{ close: [], ok: [], keep: [] }>()
const title = computed(() => `파일 ${props.rejected.length}개가 스펙에 맞지 않아요`)
</script>

<template>
  <XModal sheet role="alertdialog" class="z-[110]" card-class="flex max-h-[86dvh] flex-col" :title="title" :subtitle="`${model} 기준으로 확인했어요`" describedby="asset-spec-note" @close="emit('close')">
    <ul class="m-0 flex min-h-0 list-none flex-col gap-2 overflow-y-auto p-0" aria-label="스펙에 안 맞는 파일">
      <li v-for="(r, i) in rejected" :key="i" class="flex gap-2.5 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-3">
        <TriangleAlert :size="16" class="mt-0.5 shrink-0 text-(--x-warning)" aria-hidden="true" />
        <div class="min-w-0 flex-1">
          <p class="m-0 truncate text-(length:--x-text-sm) font-bold text-(--x-text)" translate="no" :title="r.item.name">{{ r.item.name }}</p>
          <p v-for="p in r.problems" :key="p" class="m-0 mt-1 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">{{ p }}</p>
        </div>
      </li>
    </ul>
    <p id="asset-spec-note" class="m-0 mt-3 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ note }}</p>
    <div class="mt-4 flex gap-2">
      <XButton size="lg" v-if="keepLabel" variant="outline" class="flex flex-1 items-center justify-center text-(length:--x-text-sm)" data-own-action @click="emit('keep')">{{ keepLabel }}</XButton>
      <XButton size="lg" class="flex flex-1 items-center justify-center text-(length:--x-text-sm)" data-own-action @click="emit('ok')">{{ okLabel }}</XButton>
    </div>
  </XModal>
</template>
