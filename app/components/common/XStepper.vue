<!-- 공통 숫자 조절기: − 값 + . 버튼 32px(기준서 버튼 높이 32·36·40·48 중 32), 간격 8px. -->
<script setup lang="ts">
const model = defineModel<number>({ required: true })
const props = withDefaults(defineProps<{ label: string, min?: number, max?: number, class?: string }>(), { min: 1, max: 99 })
const emit = defineEmits<{ change: [value: number] }>()
function step(delta: number) {
  const next = Math.min(props.max, Math.max(props.min, model.value + delta))
  if (next === model.value) return
  model.value = next
  emit('change', next)
}
</script>

<template>
  <span :class="['flex items-center gap-2', props.class]">
    <button type="button" :aria-label="`${label} 줄이기`" class="x-stepper-btn" :disabled="model <= min" @click="step(-1)">−</button>
    <strong class="min-w-5 text-center text-(length:--x-text-sm)" aria-live="polite">{{ model }}</strong>
    <button type="button" :aria-label="`${label} 늘리기`" class="x-stepper-btn" :disabled="model >= max" @click="step(1)">+</button>
  </span>
</template>

<style>
.x-stepper-btn {
  display: flex; align-items: center; justify-content: center;
  width: 32px; height: 32px; border-radius: var(--x-radius-sm);
  border: 1px solid var(--x-border); background: var(--x-chip); color: var(--x-text);
}
.x-stepper-btn:disabled { opacity: .4; cursor: not-allowed; }
</style>
