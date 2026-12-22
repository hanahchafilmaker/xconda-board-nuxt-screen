<!-- 공통 선택칸 (4-3단계, 2026-12-22). 기기 기본 목록(네이티브 select)을 쓰고 겉모양만 XInput과 맞춘다.
     options로 넘기거나 <option>을 기본 슬롯에 넣는다. 왼쪽 아이콘은 `icon` 슬롯.
     설명·배지가 붙는 풍부한 목록이나 검색이 필요하면 SelectMenu를 쓴다. -->
<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { ChevronDown } from '@lucide/vue'

defineOptions({ inheritAttrs: false })
export interface XSelectOption { value: string | number, label: string, disabled?: boolean }
const props = defineProps<{ class?: unknown, options?: XSelectOption[], invalid?: boolean }>()
const attrs = useAttrs()
// 오류 표시: invalid 또는 aria-invalid(true/'true')
const ariaInvalid = computed(() => (props.invalid || attrs['aria-invalid'] === true || attrs['aria-invalid'] === 'true') ? 'true' : undefined)
const model = defineModel<string | number | null | undefined>()
</script>

<template>
  <span :class="['x-select', props.class]">
    <span v-if="$slots.icon" class="x-field-icon" aria-hidden="true"><slot name="icon" /></span>
    <select v-model="model" v-bind="$attrs" :class="['x-field x-field--select', $slots.icon ? 'x-field--with-icon' : '']" :aria-invalid="ariaInvalid">
      <slot>
        <option v-for="o in options" :key="o.value" :value="o.value" :disabled="o.disabled">{{ o.label }}</option>
      </slot>
    </select>
    <ChevronDown class="x-select-chevron" :size="16" aria-hidden="true" />
  </span>
</template>
