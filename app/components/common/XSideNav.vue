<!--
  공용 사이드 메뉴 (component-audit #2). 항목은 data/nav.ts 한 곳에서 온다.
  layout="aside": PC 왼쪽 206px 사이드바 · layout="strip": 태블릿 상단 가로 스트립.
  서비스 셸은 이 마크업에 검색 입력·더보기·모드 이동을 덧붙인다.
-->
<script setup lang="ts">
import { SIDE_NAV, SIDE_NAV_PROJECT_COUNT, sideNavHref } from '~/data/nav'

const props = withDefaults(defineProps<{
  layout?: 'aside' | 'strip'
  device?: 'pc' | 'ta'
  projectCount?: number | string
  /** 태블릿 좁은 사이드바(148px) */
  narrow?: boolean
}>(), { layout: 'aside', device: 'pc', projectCount: SIDE_NAV_PROJECT_COUNT })

const href = (n?: number) => sideNavHref(n, props.device)
const strip = computed(() => props.layout === 'strip')
const headClass = computed(() => strip.value
  ? 'shrink-0 whitespace-nowrap px-1 x-aux'
  : 'px-2 pt-3 pb-1 x-aux')
const itemClass = computed(() => strip.value
  ? 'flex h-10 shrink-0 items-center whitespace-nowrap rounded-lg px-3 text-(length:--x-text-sm) text-(--x-text)'
  : 'flex h-9 items-center whitespace-nowrap rounded-lg px-3 text-(length:--x-text-sm) text-(--x-text)')
</script>

<template>
  <component
    :is="strip ? 'nav' : 'aside'"
    :class="strip
      ? 'x-sidenav x-sidenav-strip flex h-[48px] shrink-0 items-center gap-2 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
      : ['x-sidenav flex shrink-0', narrow ? 'w-[148px]' : 'w-[206px]', 'flex-col gap-0 overflow-y-auto border-r border-(--x-border) px-2.5 py-3']"
    aria-label="주 메뉴"
  >
    <p :class="strip ? 'shrink-0 whitespace-nowrap px-1 x-aux' : 'px-2 pt-2 pb-2 x-aux'">메뉴 찾기</p>
    <template v-for="(section, i) in SIDE_NAV" :key="i">
      <a v-if="'top' in section" :href="href(section.top.screen)" :class="[itemClass, 'justify-between']">
        {{ section.top.label }}<span v-if="section.top.label === '프로젝트'" class="ml-auto pl-2">{{ projectCount }}</span>
      </a>
      <template v-else>
        <p :class="headClass">{{ section.head }}</p>
        <a v-for="item in section.items" :key="item.label" :href="href(item.screen)" :class="itemClass">{{ item.label }}</a>
      </template>
    </template>
    <div v-if="!strip" class="flex-1" />
    <span v-else aria-hidden="true" class="w-4 shrink-0" />
  </component>
</template>
