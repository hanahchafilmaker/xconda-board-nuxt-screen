<!-- 공통 선택칸 (4-3단계, 2026-12-22). 기기 기본 목록(네이티브 select)을 쓰고 겉모양만 XInput과 맞춘다.
     options로 넘기거나 <option>을 기본 슬롯에 넣는다. 왼쪽 아이콘은 `icon` 슬롯. 작업 도구처럼 촘촘한 곳은 size="sm"(PC 32px, 좁은 화면은 그대로 44px).
     설명·배지가 붙는 풍부한 목록이나 검색이 필요하면 SelectMenu를 쓴다. -->
<script setup lang="ts">
import { computed, nextTick, onMounted, onUpdated, ref, useAttrs, watch } from 'vue'
import { ChevronDown } from '@lucide/vue'

defineOptions({ inheritAttrs: false })
export interface XSelectOption { value: string | number, label: string, disabled?: boolean }
const props = defineProps<{ class?: unknown, options?: XSelectOption[], invalid?: boolean, size?: 'sm' }>()
const attrs = useAttrs()
// 오류 표시: invalid 또는 aria-invalid(true/'true')
const ariaInvalid = computed(() => (props.invalid || attrs['aria-invalid'] === true || attrs['aria-invalid'] === 'true') ? 'true' : undefined)
const model = defineModel<string | number | null | undefined>()
// v-model 없이 쓰면(목업 값) 기기 기본 선택(첫 항목·selected)을 그대로 보여 준다.
// v-model 지시어는 값이 없을 때 빈 칸을 보여 주므로, 선택 반영을 직접 한다. 숫자 값(:value="3")도 그대로 돌려준다.
const el = ref<HTMLSelectElement | null>(null)
type Opt = HTMLOptionElement & { _value?: unknown }
const optValue = (o: Opt) => ('_value' in o ? o._value : o.value)
function sync() {
  const s = el.value
  if (!s || model.value === undefined) return
  for (const o of Array.from(s.options) as Opt[]) {
    const v = optValue(o)
    if (v === model.value || String(v) === String(model.value)) { o.selected = true; return }
  }
}
function onChange(e: Event) {
  const o = (e.target as HTMLSelectElement).selectedOptions[0] as Opt | undefined
  model.value = o ? (optValue(o) as string | number) : (e.target as HTMLSelectElement).value
}
onMounted(sync)
onUpdated(sync)
watch(model, () => nextTick(sync))
</script>

<template>
  <span :class="['x-select', props.class]">
    <span v-if="$slots.icon" class="x-field-icon" aria-hidden="true"><slot name="icon" /></span>
    <select ref="el" v-bind="$attrs" @change="onChange" :class="['x-field x-field--select', $slots.icon ? 'x-field--with-icon' : '', size === 'sm' ? 'x-field--sm' : '']" :aria-invalid="ariaInvalid">
      <slot>
        <option v-for="o in options" :key="o.value" :value="o.value" :disabled="o.disabled">{{ o.label }}</option>
      </slot>
    </select>
    <ChevronDown class="x-select-chevron" :size="size === 'sm' ? 14 : 16" aria-hidden="true" />
  </span>
</template>
