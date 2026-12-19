<!-- 공통 블록: 시작·도구 진입 카드 그리드 (랜딩 01 + 로그인 후 홈 03/mo-23 공용).
     variant별 원본 패턴:
       icon   — PC 랜딩 진입 4카드 (아이콘 감싸개 + 제목 + 설명, 카드 전체 링크)
       text   — 태블릿 랜딩 진입 4카드 (제목 + 설명만)
       button — 모바일 랜딩 진입 버튼 3개 (그리드 래퍼 없이 버튼 나열)
       tool   — 홈 상단 3카드/연출 3카드 (eyebrow/제목행 + 설명, 아이콘 없음)
     카드 목록은 items 데이터로 받고, 그리드·카드·제목·설명 클래스는
     기기별 원본 문자열을 그대로 넘긴다(docs/common-blocks.md 규칙).
     tool variant에서 contentClass를 비우면 CardContent 래퍼 없이 카드 안에
     바로 넣는다(모바일 홈 패턴). linkMode: card=카드 전체 링크,
     none=링크 없음(태블릿 홈), open='열기 →'만 링크(태블릿 홈 연출 카드). -->
<script setup lang="ts">
import { Image as ImageIcon, Pencil, Play, Sparkles } from '@lucide/vue'
import CardContent from '~/components/ui/card/CardContent.vue'
import CardTitle from '~/components/ui/card/CardTitle.vue'
import type { StartCardItem } from './types'

withDefaults(defineProps<{
  items: StartCardItem[]
  variant: 'icon' | 'text' | 'button' | 'tool'
  gridClass?: string
  cardClass?: string
  contentClass?: string
  eyebrowClass?: string
  titleClass?: string
  descriptionClass?: string
  linkClass?: string
  /** tool: 제목을 한 줄 행(제목+칩+열기 →)으로 그린다 (홈 연출 카드) */
  titleRow?: boolean
  linkMode?: 'card' | 'none' | 'open'
  /** tool titleRow 스페이서 태그 (PC/태블릿 div, 모바일 span) */
  spacerTag?: 'div' | 'span'
}>(), {
  gridClass: 'grid grid-cols-2 gap-3',
  cardClass: '',
  contentClass: '',
  eyebrowClass: '',
  titleClass: '',
  descriptionClass: '',
  linkClass: '',
  titleRow: false,
  linkMode: 'card',
  spacerTag: 'div',
})

const ICONS = { sparkles: Sparkles, play: Play, pencil: Pencil, image: ImageIcon }
</script>

<template>
  <!-- 모바일 랜딩: 래퍼 없이 진입 버튼 나열 -->
  <template v-if="variant === 'button'">
    <XButton
      v-for="item in items"
      :key="item.title"
      as="a"
      :href="item.href"
      :variant="item.buttonVariant"
      :class="item.buttonClass"
    >
      <span aria-hidden="true" :class="item.iconWrapClass"><component :is="ICONS[item.icon!]" :size="18" /></span>
      <span v-if="item.description"><strong class="text-(length:--x-text-sm)">{{ item.title }}</strong><br><span :class="item.descriptionClass">{{ item.description }}</span></span>
      <span v-else>{{ item.title }}</span>
    </XButton>
  </template>

  <div v-else :class="gridClass">
    <!-- PC 랜딩: 아이콘 진입 카드 -->
    <template v-if="variant === 'icon'">
      <a v-for="item in items" :key="item.title" :href="item.href" class="block h-full cursor-pointer">
        <XCard :class="item.cardClass || cardClass" :style="`--i:${item.riseIndex};align-items:center`">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-(--x-hover) text-(--x-text-2)"><component :is="ICONS[item.icon!]" :size="18" /></span>
          <div>
            <p :class="item.titleClass || titleClass">{{ item.title }}</p>
            <p :class="descriptionClass">{{ item.description }}</p>
          </div>
        </XCard>
      </a>
    </template>

    <!-- 태블릿 랜딩: 텍스트 진입 카드 -->
    <template v-else-if="variant === 'text'">
      <a v-for="item in items" :key="item.title" :href="item.href" :class="item.linkClass || linkClass">
        <XCard :class="item.cardClass || cardClass" :style="`--i:${item.riseIndex}`">
          <p :class="item.titleClass || titleClass">{{ item.title }}</p>
          <p :class="descriptionClass">{{ item.description }}</p>
        </XCard>
      </a>
    </template>

    <!-- 홈 도구 진입 카드 (상단 3카드 · 연출 3카드) -->
    <template v-else>
      <component
        :is="linkMode === 'card' ? 'a' : 'div'"
        v-for="item in items"
        :key="item.title"
        :href="linkMode === 'card' ? item.href : undefined"
        class="contents"
      >
        <XCard :class="item.cardClass || cardClass">
          <CardContent v-if="contentClass" :class="contentClass">
            <p v-if="item.eyebrow" :class="eyebrowClass">{{ item.eyebrow }}</p>
            <div v-if="titleRow" class="flex items-center gap-2">
              <CardTitle :class="item.titleClass || titleClass">{{ item.title }}</CardTitle>
              <span v-if="item.badge" class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">{{ item.badge }}</span>
              <component :is="spacerTag" class="flex-1" />
              <a v-if="linkMode === 'open'" :href="item.openHref" class="contents"><span class="text-(length:--x-text-xs)">열기 →</span></a>
              <span v-else class="text-(length:--x-text-xs)">열기 →</span>
            </div>
            <CardTitle v-else :class="item.titleClass || titleClass">{{ item.title }}</CardTitle>
            <p :class="descriptionClass">{{ item.description }}</p>
          </CardContent>
          <template v-else>
            <p v-if="item.eyebrow" :class="eyebrowClass">{{ item.eyebrow }}</p>
            <div v-if="titleRow" class="flex items-center gap-2">
              <CardTitle :class="item.titleClass || titleClass">{{ item.title }}</CardTitle>
              <span v-if="item.badge" class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">{{ item.badge }}</span>
              <component :is="spacerTag" class="flex-1" />
              <a v-if="linkMode === 'open'" :href="item.openHref" class="contents"><span class="text-(length:--x-text-xs)">열기 →</span></a>
              <span v-else class="text-(length:--x-text-xs)">열기 →</span>
            </div>
            <CardTitle v-else :class="item.titleClass || titleClass">{{ item.title }}</CardTitle>
            <p :class="descriptionClass">{{ item.description }}</p>
          </template>
        </XCard>
      </component>
    </template>
  </div>
</template>
