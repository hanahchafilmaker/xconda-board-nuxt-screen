<!-- 도구 화면 오른쪽 결과 열 (Cha 2026-12-16): 생성 기록 카드 목록 대신
     결과 썸네일(최대 6개)과 결과 액션만. 결과가 없으면 빈 안내. -->
<script setup lang="ts">
defineProps<{ thumbs?: string[] }>()
</script>

<template>
  <div class="service-project-area">
    <template v-if="thumbs?.length">
      <div class="service-project-thumbs"><img v-for="src in thumbs" :key="src" :src="src" alt="결과 썸네일"></div>
      <ResultActions />
    </template>
    <p v-else class="service-project-area-empty">아직 결과가 없습니다</p>
  </div>
</template>
