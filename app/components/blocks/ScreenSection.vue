<!-- 공통 블록: 섹션 헤더 (제목 + 설명 + 우측 액션).
     데이터는 props로, 액션 버튼 같은 화면 고유 마크업은 #action 슬롯으로 받는다.
     기본값은 PC 홈(pc-03)의 x-section-head 패턴이고, 기기별 원본 클래스가
     다르면 headClass/titleClass/descriptionClass로 그대로 지정한다.
     layout="stacked"는 제목 아래에 설명이 붙는 형태(모바일 홈 '더 많은 도구'). -->
<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  description?: string
  eyebrow?: string
  headingLevel?: 2 | 3
  layout?: 'inline' | 'stacked'
  headClass?: string
  titleClass?: string
  descriptionClass?: string
  eyebrowClass?: string
}>(), {
  description: '',
  eyebrow: '',
  headingLevel: 2,
  layout: 'inline',
  headClass: 'x-section-head',
  titleClass: 'x-h2',
  descriptionClass: 'x-aux',
  eyebrowClass: 'x-eyebrow',
})
</script>

<template>
  <div :class="headClass">
    <div v-if="layout === 'stacked'" class="min-w-0">
      <p v-if="eyebrow" :class="eyebrowClass">{{ eyebrow }}</p>
      <component :is="`h${headingLevel}`" :class="titleClass">{{ title }}</component>
      <p v-if="description" :class="descriptionClass">{{ description }}</p>
    </div>
    <template v-else>
      <p v-if="eyebrow" :class="eyebrowClass">{{ eyebrow }}</p>
      <component :is="`h${headingLevel}`" :class="titleClass">{{ title }}</component>
      <p v-if="description" :class="descriptionClass">{{ description }}</p>
    </template>
    <slot name="action" />
  </div>
  <slot />
</template>
