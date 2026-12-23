<!-- 마이크 음성 입력 버튼: Web Speech API로 말한 내용을 텍스트로 바꿔 emit한다.
     녹음 중에는 빨간 펄스 + "듣는 중" 표시, 미지원 브라우저에서는 안내 토스트. -->
<template>
  <span class="mic-wrap">
    <XTextButton
      type="button"
      class="mic-btn"
      :class="{ listening }"
      :aria-pressed="listening"
      :aria-label="listening ? '음성 입력 중지' : '음성으로 입력하기'"
      :title="listening ? '음성 입력 중지' : '음성으로 입력하기'"
      @click="onClick"
    >
      <Mic v-if="!listening" :size="16" />
      <Square v-else :size="13" />
      <span v-if="listening" class="mic-live">듣는 중</span>
    </XTextButton>
    <span class="mic-sr" role="status" aria-live="polite">{{ statusText }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { Mic, Square } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { useSpeechInput } from '~/composables/useSpeechInput'

const emit = defineEmits<{ transcript: [text: string] }>()

const { supported, listening, interim, error, toggle } = useSpeechInput((text) => emit('transcript', text))

const statusText = computed(() => {
  if (listening.value) return interim.value || '듣는 중이에요. 말씀해 주세요.'
  return ''
})

watch(error, (e) => {
  if (!e) return
  if (e === 'unsupported') toast('이 브라우저에서는 음성 입력을 쓸 수 없어요. Chrome에서 열어 주세요.')
  else if (e === 'not-allowed' || e === 'service-not-allowed') toast('마이크 권한이 필요해요. 브라우저에서 마이크를 허용해 주세요.')
  else if (e === 'no-speech') toast('소리가 들리지 않았어요. 다시 눌러 말씀해 주세요.')
  else if (e !== 'aborted') toast('음성 입력이 중단됐어요. 다시 시도해 주세요.')
})

function onClick() {
  if (!supported.value) {
    toast('이 브라우저에서는 음성 입력을 쓸 수 없어요. Chrome에서 열어 주세요.')
    return
  }
  toggle()
}
</script>

<style scoped>
.mic-wrap { display: inline-flex; align-items: center; }
.mic-btn {
  min-width: 44px; min-height: 44px;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  background: var(--x-elevated); border: 1px solid var(--x-border);
  color: var(--x-text-soft); border-radius: var(--x-radius-pill); padding: 6px 10px;
  font-size: var(--x-text-xs); font-weight: 700; cursor: pointer;
  transition: border-color .15s ease, color .15s ease, background .15s ease;
}
.mic-btn:hover { border-color: var(--x-brand); color: var(--x-brand); }
.mic-btn:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 2px; }
.mic-btn.listening {
  background: color-mix(in srgb, var(--x-error) 14%, transparent); border-color: var(--x-error, var(--x-error));
  color: var(--x-error, var(--x-error));
  animation: mic-pulse 1.2s ease-in-out infinite;
}
.mic-live { font-size: var(--x-text-xs); font-weight: 700; white-space: nowrap; }
.mic-sr {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap;
}
@keyframes mic-pulse {
  0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--x-error) 35%, transparent); }
  50% { box-shadow: 0 0 0 7px transparent; }
}
@media (prefers-reduced-motion: reduce) {
  .mic-btn.listening { animation: none; }
}
</style>
