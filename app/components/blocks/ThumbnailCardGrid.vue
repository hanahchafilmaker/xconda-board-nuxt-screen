<!-- 공통 블록: 썸네일 도구 카드 그리드 (이미지 도구 12 · mo-27).
     카드 목록은 items 데이터로 받고, 그리드·카드·제목·설명 클래스는
     기기별 원본을 그대로 넘길 수 있다.
     variant=thumb   : PC — 종류·제목·설명 (아이콘 없음 — Cha 2026-12-17)
     variant=stacked : 태블릿 — 제목·설명 (div>span 래퍼)
     variant=stacked-p: 모바일 — 제목·설명 (<p>)
     href가 있는 카드는 <a class="contents">로 감싸 카드 전체가 링크가 되고,
     없으면 <div class="contents">라 그리드 레이아웃은 그대로다. -->
<script setup lang="ts">
import type { ThumbnailCardItem } from './types'

withDefaults(defineProps<{
  items: ThumbnailCardItem[]
  variant?: 'thumb' | 'stacked' | 'stacked-p'
  gridClass?: string
  cardClass?: string
  innerClass?: string
  bodyClass?: string
  categoryClass?: string
  titleClass?: string
  descriptionClass?: string
  titleWrapClass?: string
  descriptionWrapClass?: string
}>(), {
  variant: 'thumb',
  gridClass: '',
  cardClass: '',
  innerClass: 'flex h-full items-center gap-1',
  bodyClass: 'flex min-w-0 flex-1 break-keep break-words flex-col gap-1',
  categoryClass: 'text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)',
  titleClass: 'text-sm leading-relaxed font-semibold',
  descriptionClass: 'text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)',
  titleWrapClass: 'flex flex-wrap items-center gap-2',
  descriptionWrapClass: 'flex flex-wrap items-center gap-2',
})
</script>

<template>
  <div :class="gridClass">
    <component
      :is="item.href ? 'a' : 'div'"
      v-for="item in items"
      :key="item.tool"
      :href="item.href"
      class="contents"
    >
      <XCard v-if="variant === 'thumb'" :class="item.cardClass || cardClass">
        <div :class="innerClass">
          <div :class="bodyClass">
            <span :class="categoryClass">{{ item.category }}</span>
            <span :class="item.titleClass || titleClass">{{ item.title }}</span>
            <span v-if="item.description" :class="descriptionClass">{{ item.description }}</span>
          </div>
        </div>
      </XCard>
      <XCard v-else-if="variant === 'stacked'" :class="item.cardClass || cardClass">
        <div :class="titleWrapClass"><span :class="item.titleClass || titleClass">{{ item.title }}</span></div>
        <div :class="descriptionWrapClass"><span :class="descriptionClass">{{ item.description }}</span></div>
      </XCard>
      <XCard v-else :class="item.cardClass || cardClass">
        <p :class="item.titleClass || titleClass">{{ item.title }}</p>
        <p :class="descriptionClass">{{ item.description }}</p>
      </XCard>
    </component>
  </div>
</template>
