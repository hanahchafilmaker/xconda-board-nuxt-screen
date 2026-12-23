<!-- MCP 서버 URL 복사 필드: 클립보드 API → 구형 방식 → 수동 복사 안내 순으로 fallback.
     성공/실패를 인라인 상태(aria-live)와 토스트로 알린다. 셸의 복사 토스트와 겹치지 않게
     클릭 전파를 막고 이 컴포넌트가 직접 피드백한다. -->
<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref } from 'vue'
import { Check, Copy } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = withDefaults(defineProps<{ value: string; ariaLabel?: string; primary?: boolean }>(), {
  ariaLabel: '서버 URL 복사',
  primary: true,
})
const state = ref<'idle' | 'copied' | 'manual'>('idle')
const inputRef = ref<HTMLInputElement | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined
onBeforeUnmount(() => clearTimeout(timer))

async function copy() {
  clearTimeout(timer)
  let ok = false
  try {
    await navigator.clipboard.writeText(props.value)
    ok = true
  } catch {
    // 클립보드 권한이 없으면 임시 입력으로 구형 복사 방식을 시도한다.
    try {
      const ta = document.createElement('textarea')
      ta.value = props.value
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      ok = document.execCommand('copy')
      ta.remove()
    } catch { ok = false }
  }
  if (ok) {
    state.value = 'copied'
    toast.success('서버 URL을 복사했어요')
    timer = setTimeout(() => { state.value = 'idle' }, 2600)
  } else {
    state.value = 'manual'
    toast.error('자동 복사가 안 돼요. 주소를 선택했으니 직접 복사해 주세요')
    await nextTick()
    inputRef.value?.focus()
    inputRef.value?.select()
  }
}
</script>

<template>
  <div class="mcp-copy">
    <div class="mcp-copy-row">
      <input
        ref="inputRef"
        class="mcp-copy-input"
        type="text"
        readonly
        :value="value"
        aria-label="MCP 서버 URL"
        @focus="($event.target as HTMLInputElement).select()"
      >
      <XTextButton type="button" class="mcp-copy-btn" :class="{ primary }" :aria-label="ariaLabel" @click.stop="copy">
        <Check v-if="state === 'copied'" :size="16" aria-hidden="true" />
        <Copy v-else :size="16" aria-hidden="true" />
        <span>{{ state === 'copied' ? '복사됨' : '복사' }}</span>
      </XTextButton>
    </div>
    <p class="mcp-copy-status" role="status" aria-live="polite">
      <span v-if="state === 'copied'">복사했어요. Claude의 서버 URL 칸에 붙여넣으세요.</span>
      <span v-else-if="state === 'manual'">자동 복사가 안 돼요. 선택된 주소를 직접 복사해 주세요.</span>
    </p>
  </div>
</template>

<style scoped>
.mcp-copy-row {
  display: flex; align-items: stretch; gap: 8px;
  background: var(--x-bg); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 6px;
}
.mcp-copy-input {
  flex: 1; min-width: 0; min-height: var(--x-touch-min); padding: 0 12px;
  background: transparent; border: 0; color: var(--x-text);
  font-family: 'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif; font-size: var(--x-text-sm); font-weight: 500; letter-spacing: -0.01em;
}
.mcp-copy-input:focus-visible { outline: 2px solid var(--x-brand); outline-offset: -2px; border-radius: var(--x-radius-md); }
.mcp-copy-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: var(--x-touch-min); min-width: 88px; padding: 0 16px; border: 0; border-radius: var(--x-radius-md);
  background: var(--x-elevated); color: var(--x-text); border: 1px solid var(--x-border-strong); font-size: var(--x-text-sm); font-weight: 800; cursor: pointer; white-space: nowrap;
}
.mcp-copy-btn:hover { background: var(--x-hover); }
.mcp-copy-btn.primary { background: var(--x-brand); border-color: var(--x-brand); color: var(--x-on-brand); }
.mcp-copy-btn.primary:hover { background: var(--x-brand-hover); }
.mcp-copy-btn:active { transform: translateY(1px); }
.mcp-copy-btn:focus-visible { outline: 2px solid var(--x-white); outline-offset: 2px; }
.mcp-copy-status { min-height: 0; margin: 6px 2px 0; font-size: var(--x-text-xs); color: var(--x-text-2); }
</style>
