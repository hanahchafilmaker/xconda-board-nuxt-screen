<!-- 샷 길이 슬라이더 (Flex Board 41): 정해진 단계(3초~1분)를 끌어서 고른다. 값은 옵션 value 그대로. -->
<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ options: { value: string, label: string }[], label?: string }>()
const model = defineModel<string>({ required: true })
const index = computed({
  get: () => Math.max(0, props.options.findIndex((o) => o.value === model.value)),
  set: (i: number) => { const o = props.options[i]; if (o) model.value = o.value },
})
const current = computed(() => props.options[index.value]?.label ?? '')
</script>

<template>
  <span class="flex min-w-[220px] flex-1 items-center gap-3">
    <span class="flex min-w-0 flex-1 flex-col">
      <input
        v-model.number="index"
        type="range"
        min="0"
        :max="options.length - 1"
        step="1"
        :aria-label="label ?? '샷 길이'"
        :aria-valuetext="current"
        class="h-6 w-full cursor-pointer accent-(--x-brand)"
      >
      <span class="flex justify-between text-(length:--x-text-xs) tabular-nums text-(--x-text-3)" aria-hidden="true">
        <span v-for="(o, i) in options" :key="o.value" :class="i === index ? 'font-bold text-(--x-brand)' : ''">{{ o.label }}</span>
      </span>
    </span>
    <strong class="w-10 shrink-0 text-right text-(length:--x-text-sm) tabular-nums text-(--x-text)">{{ current }}</strong>
  </span>
</template>
