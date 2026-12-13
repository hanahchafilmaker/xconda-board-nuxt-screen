<!-- 공통 블록: 에셋 카드 그리드 (종류 + 이름(연필) + 소속 + 액션 버튼).
     홈 화면 '프로젝트 · 최근 에셋' 패턴. 카드 목록은 items 데이터로 받고,
     클래스들은 기기별 원본을 그대로 넘길 수 있다. contentClass를 비우면
     CardContent 래퍼 없이 카드 안에 바로 넣는다(모바일 홈 패턴). -->
<script setup lang="ts">
import { Pencil } from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Card from '~/components/ui/card/Card.vue'
import CardContent from '~/components/ui/card/CardContent.vue'
import type { AssetCardItem } from './types'

withDefaults(defineProps<{
  items: AssetCardItem[]
  gridClass?: string
  cardClass?: string
  contentClass?: string
  kindClass?: string
  nameClass?: string
  metaClass?: string
  actionsClass?: string
  actionClass?: string
  pencilClass?: string
}>(), {
  gridClass: 'mt-5 flex flex-wrap gap-5',
  cardClass: 'gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)',
  contentClass: 'p-3',
  kindClass: 'x-aux',
  nameClass: 'mt-1 text-[14px] font-medium',
  metaClass: 'mt-1 x-aux',
  actionsClass: 'mt-3 flex flex-row flex-wrap items-center gap-1.5',
  actionClass: 'h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)',
  pencilClass: 'ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)',
})
</script>

<template>
  <div :class="gridClass">
    <Card v-for="item in items" :key="item.name" :class="cardClass">
      <CardContent v-if="contentClass" :class="contentClass">
        <p :class="kindClass">{{ item.kind }}</p>
        <p :class="item.nameClass || nameClass">{{ item.name }} <Pencil :size="13" aria-hidden="true" :class="pencilClass" /></p>
        <p :class="metaClass">{{ item.meta }}</p>
        <div :class="actionsClass">
          <Button
            v-for="action in item.actions"
            :key="action.label"
            as="a"
            :href="action.href"
            variant="outline"
            :class="action.class || actionClass"
          >{{ action.label }}</Button>
        </div>
      </CardContent>
      <template v-else>
        <p :class="kindClass">{{ item.kind }}</p>
        <p :class="item.nameClass || nameClass">{{ item.name }} <Pencil :size="13" aria-hidden="true" :class="pencilClass" /></p>
        <p :class="metaClass">{{ item.meta }}</p>
        <div :class="actionsClass">
          <Button
            v-for="action in item.actions"
            :key="action.label"
            as="a"
            :href="action.href"
            variant="outline"
            :class="action.class || actionClass"
          >{{ action.label }}</Button>
        </div>
      </template>
    </Card>
  </div>
</template>
