<!-- 생성 도구 공통 틀 — 캐릭터/배경 시트·Turn·이미지 생성·이미지 결과 편집·영상 다듬기·오디오.
     viewer-1208 래퍼(section 껍데기 유지)가 device·tool prop으로 여기를 부르고,
     레퍼런스 패널·프롬프트 입력·옵션·결과 영역 본문은 도구별 컴포넌트(tools/*Screen.vue)에
     기기별 원문 그대로 분리돼 있다. 기기별 레이아웃 차이는 각 도구 컴포넌트의 device 분기가 보존한다.
     영상 생성 13은 1단계 VideoGenScreen이 이미 공통이라 이 틀에 넣지 않았다.
     대응: 캐릭터 07↔mo-24 · 배경 08↔mo-25 · Turn 09↔mo-04 · 이미지 10↔mo-05 ·
           이미지 결과 11↔mo-26 · 영상 다듬기 16↔mo-09 · 오디오 17↔mo-10 -->
<script setup>
import CharacterSheetScreen from '~/components/tools/CharacterSheetScreen.vue'
import BackgroundSheetScreen from '~/components/tools/BackgroundSheetScreen.vue'
import TurnScreen from '~/components/tools/TurnScreen.vue'
import ImageGenScreen from '~/components/tools/ImageGenScreen.vue'
import ImageGenMobileScreen from '~/components/tools/ImageGenMobileScreen.vue'
import ImageEditScreen from '~/components/tools/ImageEditScreen.vue'
import VideoEditScreen from '~/components/tools/VideoEditScreen.vue'
import AudioScreen from '~/components/tools/AudioScreen.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
  tool: { type: String, required: true },
})
</script>

<template>
  <!-- 작업 화면 하나로 통일 (Cha 2026-12-17): 왼쪽 레퍼런스 · 가운데 프롬프트·견적 · 오른쪽 결과.
       도구마다 다른 것은 레퍼런스 슬롯 개수·이름과 프롬프트 아래 선택지뿐이다. -->
  <div class="tool-work-shell contents" :data-tool="tool">
  <CharacterSheetScreen v-if="tool === 'character'" :device="device" />
  <BackgroundSheetScreen v-else-if="tool === 'background'" :device="device" />
  <TurnScreen v-else-if="tool === 'turn'" :device="device" />
  <ImageGenMobileScreen v-else-if="tool === 'image' && device === 'mo'" :device="device" />
  <ImageGenScreen v-else-if="tool === 'image'" :device="device" />
  <ImageEditScreen v-else-if="tool === 'image-edit'" :device="device" />
  <VideoEditScreen v-else-if="tool === 'video-polish'" :device="device" />
  <AudioScreen v-else-if="tool === 'audio'" :device="device" />
  </div>
</template>
