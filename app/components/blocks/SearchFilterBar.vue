<!-- 공통 블록: 검색 입력 + 필터 버튼 줄 (이미지 도구 12 · mo-27).
     검색창과 필터 줄은 각각 있을 때만 그린다 — PC처럼 검색창이 제목 줄,
     필터가 아래 줄에 따로 있는 화면은 이 블록을 두 번(검색만/필터만) 쓴다.
     필터 옵션에 href가 있으면 링크 버튼으로 그린다(태블릿).
     활성 표시는 activeClass(추가 클래스, PC toggle-active) 또는
     activeClass/inactiveClass 전체 교체(모바일) 둘 다 지원한다:
     buttonClass가 있으면 활성일 때 activeClass를 덧붙이고,
     buttonClass가 없으면 활성/비활성 클래스를 통째로 바꾼다. -->
<script setup lang="ts">
import type { FilterOption } from './types'

withDefaults(defineProps<{
  modelValue?: string
  options?: FilterOption[]
  /** 검색 입력 placeholder·aria-label. 비우면 검색창을 그리지 않는다 */
  searchPlaceholder?: string
  searchType?: string
  searchClass?: string
  filterClass?: string
  buttonClass?: string
  buttonVariant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'default' | 'outline' | 'destructive' | 'link'
  activeClass?: string
  inactiveClass?: string
}>(), {
  modelValue: '',
  options: () => [],
  searchPlaceholder: '',
  searchType: undefined,
  searchClass: '',
  filterClass: '',
  buttonClass: '',
  buttonVariant: 'outline',
  activeClass: '',
  inactiveClass: '',
})

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <XInput
    v-if="searchPlaceholder"
    :type="searchType"
    :placeholder="searchPlaceholder"
    :aria-label="searchPlaceholder"
    :class="searchClass"
  />
  <div v-if="options.length" :class="filterClass">
    <XButton
      v-for="option in options"
      :key="option.value"
      :as="option.href ? 'a' : undefined"
      :href="option.href"
      :variant="option.variant ?? buttonVariant"
      :class="option.class || (buttonClass
        ? [buttonClass, modelValue === option.value ? activeClass : '']
        : (modelValue === option.value ? activeClass : inactiveClass))"
      @click="option.href ? undefined : emit('update:modelValue', option.value)"
    >{{ option.label }}</XButton>
  </div>
</template>

<style scoped>
/* PC 이미지 도구 필터 활성 표시 — 원본 pc-12 scoped 스타일 그대로.
   버튼이 이 블록 안으로 들어와 부모 scoped 스타일이 닿지 않으므로 여기서 둔다. */
.toggle-active { background-color: color-mix(in srgb, var(--x-white) 14%, transparent) !important; border-color: var(--x-brand) !important; }
</style>
