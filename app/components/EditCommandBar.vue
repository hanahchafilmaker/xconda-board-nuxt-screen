<!-- 편집 명령창: 음성 받아쓰기가 이 입력창으로 들어와 편집 명령으로 처리된다.
     - 마이크로 말하면 받아쓴 문장이 입력창에 채워지고, 명령으로 읽히면 바로 실행된다.
     - 명령이 아닌 문장은 입력창에 남아 고쳐 쓸 수 있다 (Enter/실행 버튼으로 실행).
     - 직접 타이핑한 명령도 같은 경로로 실행된다. -->
<template>
  <div class="edit-command-bar">
    <input
      ref="inputRef"
      v-model="text"
      type="text"
      class="edit-command-input"
      :placeholder="placeholder"
      :aria-label="placeholder"
      @keyup.enter="run"
    >
    <MicButton @transcript="onTranscript" />
    <XTextButton type="button" class="edit-command-run" :disabled="!text.trim()" @click="run">실행</XTextButton>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { parseVoiceCommand } from '~/composables/useVoiceCommands'

withDefaults(defineProps<{ placeholder?: string }>(), {
  placeholder: '편집 명령을 말하거나 적어주세요. 예: 3번 컷 선택',
})
const emit = defineEmits<{ command: [text: string] }>()

const text = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

// 음성 받아쓰기 → 명령창으로: 명령이면 채우고 바로 실행, 아니면 입력창에 남겨 편집 가능하게
function onTranscript(transcript: string) {
  text.value = transcript
  if (parseVoiceCommand(transcript)) run()
  else inputRef.value?.focus()
}
function run() {
  const cmd = text.value.trim()
  if (!cmd) return
  emit('command', cmd)
  text.value = ''
}
</script>

<style scoped>
.edit-command-bar {
  display: flex; align-items: center; gap: 6px;
  min-width: 0; flex: 1 1 280px; max-width: 420px;
}
.edit-command-input {
  flex: 1; min-width: 0; height: 40px; padding: 0 12px;
  background: var(--x-card); border: 1px solid var(--x-border); border-radius: var(--x-radius-md);
  color: var(--x-text); font-size: var(--x-text-sm); outline: none;
}
.edit-command-input::placeholder { color: var(--x-text-3); }
.edit-command-input:focus-visible { border-color: var(--x-brand); box-shadow: 0 0 0 2px color-mix(in srgb, var(--x-brand) 25%, transparent); }
.edit-command-run {
  flex: none; height: 40px; padding: 0 14px; border-radius: var(--x-radius-md); cursor: pointer;
  background: var(--x-elevated); border: 1px solid var(--x-border);
  color: var(--x-text); font-size: var(--x-text-xs); font-weight: 700;
}
.edit-command-run:hover:not(:disabled) { border-color: var(--x-brand); color: var(--x-brand); }
.edit-command-run:disabled { opacity: .45; cursor: not-allowed; }
.edit-command-run:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 2px; }
</style>
