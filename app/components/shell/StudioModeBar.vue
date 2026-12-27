<!-- 스튜디오 모드 탭 (Cha 2026-12-17): 이미지 다듬기·영상 다듬기(오디오 탭 포함)는 탭,
     영상 만들기는 프롬프트 패널 연출 선택지, 시트·보드는 모드 탭으로 화면을 바꾼다.
     화면 파일이 제자리에 둔다 (헤더 바로 아래 또는 프롬프트 위). 모드 목록 정본은 data/studio.ts.
     누르면 셸이 화면 이동·작업 도구 패널 열기를 한다 (studio-ctx.ts). -->
<script setup lang="ts">
import { computed, inject } from 'vue'
import { STUDIO_ABSORBED, STUDIO_SCREENS, studioModeLabel } from '~/data/studio'
import { STUDIO_CTX } from './studio-ctx'

const props = defineProps<{
  studio: string
  /** 주소에 모드가 없을 때 켜 둘 모드 (화면 파일 기준) */
  current?: string
}>()
const ctx = inject(STUDIO_CTX, null)
const def = computed(() => STUDIO_SCREENS.find(d => d.id === props.studio)!)
const activeId = computed(() => {
  const m = ctx?.mode.value
  if (m && (def.value.modes.some(x => x.id === m) || STUDIO_ABSORBED.some(x => x.id === m && x.screenId === def.value.id))) return m
  return props.current ?? def.value.modes[0]!.id
})
</script>

<template>
  <nav
    v-if="ctx && def.modes.length > 1"
    class="service-studio-modes"
    :data-studio-screen="def.id"
    :data-active-mode="activeId"
    :aria-label="def.id === 'video' ? '연출 선택' : `${def.label || def.stage} 모드`"
  >
    <span v-if="def.id === 'video'" class="service-studio-modes-label">{{ ctx.t('연출') }}</span>
    <XTextButton
      v-for="mode in def.modes"
      :key="mode.id"
      type="button"
      class="service-studio-mode"
      :class="{ 'is-on': mode.id === activeId }"
      :data-mode="mode.id"
      :aria-pressed="mode.id === activeId"
      @click.prevent.stop="ctx.select(def, mode)"
    >{{ studioModeLabel(mode, ctx.lang.value) }}</XTextButton>
  </nav>
</template>
