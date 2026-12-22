<!-- 공통 여러 줄 입력칸 (4-3단계, 2026-12-22). XInput과 같은 면·테두리·포커스·오류 표시.
     높이는 rows(기본 4줄)로 정하고 세로로만 늘릴 수 있다. 고정 높이가 필요하면 class에 h-* 를 준다.
     프롬프트 작성칸처럼 안에 버튼이 들어가는 "작성기"는 이 부품이 아니다 (scripts/check.mjs FIELD_EXCEPTIONS). -->
<script setup lang="ts">
import { computed, ref, useAttrs } from 'vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ class?: unknown, invalid?: boolean, rows?: number | string }>(), { rows: 4 })
const attrs = useAttrs()
// 오류 표시: invalid 또는 aria-invalid(true/'true')
const ariaInvalid = computed(() => (props.invalid || attrs['aria-invalid'] === true || attrs['aria-invalid'] === 'true') ? 'true' : undefined)
const model = defineModel<string | null | undefined>()
const el = ref<HTMLTextAreaElement | null>(null)
defineExpose({ el, focus: () => el.value?.focus() })
</script>

<template>
  <textarea ref="el" v-model="model" v-bind="$attrs" :rows="rows" :class="['x-field x-field--area', props.class]" :aria-invalid="ariaInvalid" />
</template>
