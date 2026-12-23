<!-- 스튜디오 도구 찾기: 모드 이름(한글·영문)으로 찾아 해당 화면의 모드로 바로 간다.
     헤더 스튜디오 ▾ 패널과 햄버거 메뉴가 같이 쓴다. 목록 정본: data/studio.ts -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { STUDIO_ABSORBED, STUDIO_SCREENS, studioModeLabel, studioScreenLabel } from '~/data/studio'
import type { ShellCtx } from './types'

const props = defineProps<{ ctx: ShellCtx }>()
const emit = defineEmits<{ pick: [] }>()

const q = ref('')
const entries = [
  ...STUDIO_SCREENS.flatMap(def => def.modes.map(mode => ({ def, mode }))),
  ...STUDIO_ABSORBED.map(mode => ({ def: STUDIO_SCREENS.find(d => d.id === mode.screenId)!, mode })),
]
const hits = computed(() => {
  const s = q.value.trim().toLowerCase()
  if (!s) return []
  return entries.filter(({ def, mode }) => `${mode.label} ${mode.en} ${def.label} ${def.en}`.toLowerCase().includes(s)).slice(0, 8)
})
function pick(hit: (typeof entries)[number]) {
  emit('pick')
  const { def, mode } = hit
  const target = props.ctx.device === 'mo' ? (mode.moScreen ?? def.moScreen) : (mode.screen ?? def.screen)
  props.ctx.goTo(target, null, mode.id)
}
</script>

<template>
  <div class="service-studio-search">
    <input v-model="q" type="search" :placeholder="ctx.t('도구 찾기')" :aria-label="ctx.t('도구 찾기')" @click.stop>
    <div class="service-studio-search-results" :hidden="!hits.length">
      <XTextButton
        v-for="hit in hits"
        :key="`${hit.def.id}-${hit.mode.id}`"
        type="button"
        class="service-studio-search-hit"
        @click.prevent.stop="pick(hit)"
      >
        <strong>{{ studioModeLabel(hit.mode, ctx.lang.value) }}</strong><span>{{ ctx.t(hit.def.head) }} · {{ studioScreenLabel(hit.def, ctx.lang.value) }}</span>
      </XTextButton>
    </div>
  </div>
</template>
