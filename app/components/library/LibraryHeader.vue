<!-- 라이브러리 상단 첫 줄 — 제목 + 탭 + (슬롯: 프로젝트 선택) + 에셋 올리기.
     노란 강조는 선택된 탭 하나만. 카탈로그: 컴포넌트/라이브러리 상단 -->
<script setup>
import { Upload } from '@lucide/vue'
import LibraryTab from './LibraryTab.vue'

defineProps({
  mobile: { type: Boolean, default: false },
  title: { type: String, default: '라이브러리' },
  tab: { type: String, default: 'assets' }, // assets | history
  historyCount: { type: [Number, String], default: 0 },
  assetsCount: { type: [Number, String], default: 0 },
})
defineEmits(['upload', 'update:tab'])
</script>

<template>
  <div :class="mobile ? 'px-(--x-space-16) pt-(--x-space-16)' : 'px-(--x-space-24) pt-(--x-space-20)'">
    <div class="flex flex-wrap items-center gap-(--x-space-10)">
      <h2 class="order-1 shrink-0" :class="mobile ? 'text-[16px] font-bold' : 'text-[20px] font-semibold'">{{ title }}</h2>
      <span v-if="$slots['title-extra']" class="order-1 flex shrink-0 items-center"><slot name="title-extra" /></span>
      <div v-if="$slots.account" class="order-3 min-w-0 sm:order-2" :class="mobile ? 'w-full' : ''"><slot name="account" /></div>
      <div
        role="tablist"
        aria-label="라이브러리 보기"
        class="order-4 flex gap-(--x-space-4) rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card-muted) p-(--x-space-4) sm:order-3"
        :class="mobile ? 'w-full' : ''"
      >
        <LibraryTab :selected="tab === 'history'" :count="historyCount" :mobile="mobile" @click="$emit('update:tab', 'history')">생성 기록</LibraryTab>
        <LibraryTab :selected="tab === 'assets'" :count="assetsCount" :mobile="mobile" @click="$emit('update:tab', 'assets')">에셋</LibraryTab>
      </div>
      <span class="order-2 flex-1 sm:order-4" />
      <div class="order-5 min-w-0" :class="mobile ? 'w-full' : ''">
        <slot name="project" />
      </div>
      <button
        type="button"
        data-asset-upload
        class="order-2 flex h-(--x-touch-min) shrink-0 items-center gap-(--x-space-8) rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) px-(--x-space-16) text-(length:--x-text-sm) font-semibold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) sm:order-6"
        @click="$emit('upload')"
      >
        <Upload :size="16" />에셋 올리기
      </button>
      <span v-if="$slots.trailing" class="order-2 flex shrink-0 items-center sm:order-7"><slot name="trailing" /></span>
      <slot name="upload-input" />
    </div>
  </div>
</template>
