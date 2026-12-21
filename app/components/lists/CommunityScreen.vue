<!-- 커뮤니티 — 22 PC/태블릿 · mo-30 모바일
     목록·카드 공통 틀(lists/ListScreenShell.vue)이 device prop으로 이 본문을 고른다.
     기기별 본문은 원문 그대로 보존했고(이름 충돌만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import CommunityMeme from '~/components/CommunityMeme.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

</script>

<template>
  
  <div class="flex min-h-0 flex-1">
    <main class="min-w-0 flex-1 overflow-y-auto px-10 pb-10">
      <CommunityMeme device="pc" />
    </main>
  </div>

</template>
