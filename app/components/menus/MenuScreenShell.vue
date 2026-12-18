<!-- 메뉴·모달 공통 틀 — 가입 창·공통 메뉴(스튜디오 ▾)·프로필 메뉴.
     viewer-1208 래퍼(section 껍데기 유지)가 device·screen prop으로 여기를 부르고,
     모달 틀은 common/XModal.vue, 드롭다운 틀은 common/XDropdown.vue,
     화면 본문은 menus/*Screen.vue에 기기별 원문 그대로 분리돼 있다.
     대응: 가입 02↔mo-22 · 공통 메뉴 04↔mo-02(모바일 메뉴) · 프로필 05↔mo-14(더보기)
     결제 확인 21↔mo-29는 1단계 PricingScreen+XModal에 이미 포함돼 여기 넣지 않는다. -->
<script setup>
import SignupScreen from '~/components/menus/SignupScreen.vue'
import CommonMenuScreen from '~/components/menus/CommonMenuScreen.vue'
import ProfileMenuScreen from '~/components/menus/ProfileMenuScreen.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
  screen: { type: String, required: true }, // 'signup' | 'common-menu' | 'profile'
})
</script>

<template>
  <SignupScreen v-if="screen === 'signup'" :device="device" />
  <CommonMenuScreen v-else-if="screen === 'common-menu'" :device="device" />
  <ProfileMenuScreen v-else-if="screen === 'profile'" :device="device" />
</template>
