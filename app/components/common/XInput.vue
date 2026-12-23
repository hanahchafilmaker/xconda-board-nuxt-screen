<!-- 공통 한 줄 입력칸 (4-3단계, 2026-12-22). 글 입력칸은 XInput · XTextarea · XSelect 세 가지만 쓴다.
     - 높이: PC 36px · 좁은 화면(767px 이하) 44px (--x-input-height / --x-touch-min)
     - 모양: 카드 면 + 강한 테두리 + 모서리 md, 포커스 = 노란 테두리, 오류 = 빨간 테두리(invalid 또는 aria-invalid)
     - type·placeholder·aria-*·readonly·inputmode·id·@blur 등은 그대로 <input>에 붙는다. v-model.number·.trim 지원
     - class는 바깥 배치(여백·폭)에만 쓴다. 면·테두리·높이를 class로 바꾸지 않는다
     - 왼쪽 아이콘(검색 등)은 `icon` 슬롯, 오른쪽 버튼(지우기 등)은 `end` 슬롯. ref로 잡으면 focus()·select()·el 을 쓸 수 있다 -->
<script setup lang="ts">
import { computed, ref, useAttrs } from 'vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: unknown, invalid?: boolean, size?: 'sm' }>()
const attrs = useAttrs()
// 오류 표시: invalid 또는 aria-invalid(true/'true')
const ariaInvalid = computed(() => (props.invalid || attrs['aria-invalid'] === true || attrs['aria-invalid'] === 'true') ? 'true' : undefined)
const [model, modifiers] = defineModel<string | number | null | undefined>({
  set(v) {
    if (typeof v !== 'string') return v
    if (modifiers.trim) v = v.trim()
    if (modifiers.number && v !== '' && !Number.isNaN(Number(v))) return Number(v)
    return v
  },
})
const el = ref<HTMLInputElement | null>(null)
defineExpose({ el, focus: () => el.value?.focus(), select: () => el.value?.select() })
</script>

<template>
  <span v-if="$slots.icon || $slots.end" :class="['x-field-wrap', props.class]">
    <span v-if="$slots.icon" class="x-field-icon" aria-hidden="true"><slot name="icon" /></span>
    <input ref="el" v-model="model" v-bind="$attrs" :class="['x-field', $slots.icon ? 'x-field--with-icon' : '', $slots.end ? 'x-field--with-end' : '', size === 'sm' ? 'x-field--sm' : '']" :aria-invalid="ariaInvalid">
    <span v-if="$slots.end" class="x-field-end"><slot name="end" /></span>
  </span>
  <input v-else ref="el" v-model="model" v-bind="$attrs" :class="['x-field', size === 'sm' ? 'x-field--sm' : '', props.class]" :aria-invalid="ariaInvalid">
</template>
