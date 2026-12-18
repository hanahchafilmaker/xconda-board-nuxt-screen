<!-- 플렉스보드 크레딧 안내 (목록 위·설정 아래 두 곳 공용). 문구 기준: 정책 결정 81. -->
<script setup lang="ts">
withDefaults(defineProps<{ stacked?: boolean }>(), { stacked: false })
const LINES = [
  '인증 전에는 하루 1회 무료로 쓸 수 있어요. 본인인증을 마치면 제한이 풀려요.',
  'AI 처음 실행 ✦ 100 · 수정해 다시 실행할 때마다 ✦ 50 · 쓰지 않으면 0크레딧 · 새 그림은 장당 8~14크레딧 별도 · 손편집 무료예요.',
]
</script>

<template>
  <div v-if="stacked" class="space-y-1 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-(length:--x-text-xs) leading-snug text-(--x-text-2)">
    <p v-for="line in LINES" :key="line" class="m-0">{{ line }}</p>
  </div>
  <div v-else class="flex flex-wrap gap-2 text-(length:--x-text-xs) leading-snug">
    <p v-for="line in LINES" :key="line" class="m-0 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-(--x-text-2)">{{ line }}</p>
  </div>
</template>
