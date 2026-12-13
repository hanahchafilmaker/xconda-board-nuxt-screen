<!-- 공통 블록: 도구 카드 그리드 (ToolIcon + 제목 + 설명).
     카드 목록은 items 데이터로 받고, 그리드·카드·제목·설명 클래스는
     기기별 원본을 그대로 넘길 수 있다. contentClass를 비우면 CardContent
     래퍼 없이 카드 안에 바로 넣는다(모바일 홈 패턴).
     href가 있는 카드는 <a class="contents">로 감싸 카드 전체가 링크가 되고,
     없으면 <div class="contents">라 그리드 레이아웃은 그대로다. -->
<script setup lang="ts">
import Card from '~/components/ui/card/Card.vue'
import CardContent from '~/components/ui/card/CardContent.vue'
import ToolIcon from '~/components/ToolIcon.vue'
import type { ToolCardItem } from './types'

withDefaults(defineProps<{
  items: ToolCardItem[]
  gridClass?: string
  cardClass?: string
  contentClass?: string
  titleClass?: string
  descriptionClass?: string
}>(), {
  gridClass: 'grid grid-cols-3 gap-5',
  cardClass: 'gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)',
  contentClass: 'p-3',
  titleClass: 'mt-3 text-[14px] font-bold text-(--x-text-strong)',
  descriptionClass: 'mt-1 italic x-aux',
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
      <Card :class="cardClass">
        <CardContent v-if="contentClass" :class="contentClass">
          <ToolIcon :tool="item.tool" />
          <p :class="item.titleClass || titleClass">{{ item.title }}</p>
          <p :class="descriptionClass">{{ item.description }}</p>
        </CardContent>
        <template v-else>
          <ToolIcon :tool="item.tool" />
          <p :class="item.titleClass || titleClass">{{ item.title }}</p>
          <p :class="descriptionClass">{{ item.description }}</p>
        </template>
      </Card>
    </component>
  </div>
</template>
