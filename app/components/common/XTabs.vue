<!-- 공통 탭 (4-2단계, 2026-12-22): 같은 화면 안에서 보기를 바꾸는 탭은 전부 이 부품 하나로.
     - 선택된 탭은 테두리 강조(노란 테두리·노란 글자). 노란 채움은 화면의 주요 행동 하나에만 쓴다 (Cha 2026-12-22)
     - size: md 40px(기본) · sm 36px(도구 패널·블로킹보드처럼 빽빽한 곳). 좁은 화면(639px 이하)은 둘 다 44px
     - fill: 탭을 줄 너비에 맞춰 똑같이 나눔
     - 키보드: ←/→ 로 옮기면 바로 바뀜, Home/End, 선택된 탭만 Tab으로 들어감
     - idPrefix를 주면 탭 id `${idPrefix}-tab-${value}`, 패널 id `${idPrefix}-panel-${value}`로 연결한다
       (패널 쪽: role="tabpanel" :id="…-panel-값" :aria-labelledby="…-tab-값")
     값을 고르는 2~3지선다(결제 주기·소리 켬/끔 등)는 SegmentControl. 탭은 "보이는 내용"이 바뀌는 것. -->
<script setup lang="ts" generic="T extends string">
import type { Component } from 'vue'
import { ref } from 'vue'

export interface XTabItem<V extends string = string> {
  value: V
  label: string
  /** 탭 이름 옆 개수 (예: 생성 기록 12) */
  count?: number | string
  icon?: Component
}

const props = withDefaults(defineProps<{
  modelValue: T
  tabs: XTabItem<T>[]
  /** 화면 읽기용 탭 묶음 이름 (aria-label로 붙는다) */
  label: string
  size?: 'md' | 'sm'
  fill?: boolean
  idPrefix?: string
}>(), { size: 'md', fill: false })
const emit = defineEmits<{ 'update:modelValue': [value: T] }>()

const rootRef = ref<HTMLElement | null>(null)

function select(value: T) {
  if (value !== props.modelValue) emit('update:modelValue', value)
}
function onKeydown(e: KeyboardEvent) {
  const i = props.tabs.findIndex(t => t.value === props.modelValue)
  const n = props.tabs.length
  const next = e.key === 'ArrowRight' ? (i + 1) % n
    : e.key === 'ArrowLeft' ? (i - 1 + n) % n
      : e.key === 'Home' ? 0
        : e.key === 'End' ? n - 1 : -1
  if (next < 0) return
  e.preventDefault()
  const t = props.tabs[next]
  if (!t) return
  select(t.value)
  rootRef.value?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus()
}
</script>

<template>
  <div
    ref="rootRef" role="tablist" :aria-label="label"
    :class="['x-tabs', `x-tabs--${size}`, fill ? 'x-tabs--fill' : '']"
    @keydown="onKeydown"
  >
    <button
      v-for="t in tabs" :key="t.value"
      type="button" role="tab"
      :id="idPrefix ? `${idPrefix}-tab-${t.value}` : undefined"
      :aria-controls="idPrefix ? `${idPrefix}-panel-${t.value}` : undefined"
      :aria-selected="t.value === modelValue"
      :tabindex="t.value === modelValue ? 0 : -1"
      :class="['x-tab', t.value === modelValue ? 'is-on' : '']"
      @click="select(t.value)"
    >
      <component :is="t.icon" v-if="t.icon" :size="16" aria-hidden="true" />
      <span class="x-tab-label">{{ t.label }}</span>
      <span v-if="t.count !== undefined" class="x-tab-count">{{ t.count }}</span>
    </button>
  </div>
</template>
