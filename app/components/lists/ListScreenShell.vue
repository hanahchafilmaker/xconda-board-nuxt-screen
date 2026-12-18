<!-- 목록·카드 공통 틀 — 로그인 후 홈·스튜디오·이미지 도구·프로젝트·커뮤니티.
     viewer-1208 래퍼(section 껍데기 유지)가 device·screen prop으로 여기를 부르고,
     썸네일 카드·도구 카드·검색/필터 줄은 blocks/ 공통 컴포넌트,
     화면 본문은 lists/*Screen.vue에 기기별 원문 그대로 분리돼 있다.
     대응: 홈 03↔mo-23 · 스튜디오 06↔mo-03 · 이미지 도구 12↔mo-27 ·
           프로젝트 18/19↔mo-11(한 화면 탭 전환) · 커뮤니티 22↔mo-30 -->
<script setup>
import HomeScreen from '~/components/lists/HomeScreen.vue'
import StudioScreen from '~/components/lists/StudioScreen.vue'
import ImageToolsScreen from '~/components/lists/ImageToolsScreen.vue'
import ProjectListScreen from '~/components/lists/ProjectListScreen.vue'
import CommunityScreen from '~/components/lists/CommunityScreen.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
  screen: { type: String, required: true }, // 'home' | 'studio' | 'image-tools' | 'project' | 'community'
  tab: { type: String, default: 'history' }, // project 전용: 'history' | 'assets'
})
</script>

<template>
  <HomeScreen v-if="screen === 'home'" :device="device" />
  <StudioScreen v-else-if="screen === 'studio'" :device="device" />
  <ImageToolsScreen v-else-if="screen === 'image-tools'" :device="device" />
  <ProjectListScreen v-else-if="screen === 'project'" :device="device" :tab="tab" />
  <CommunityScreen v-else-if="screen === 'community'" :device="device" />
</template>
