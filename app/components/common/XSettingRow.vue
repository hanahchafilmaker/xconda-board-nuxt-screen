<!-- 설정 행 (공통 아코디언): 아이콘 · 제목 · 한 줄 설명 · 현재 상태 · 펼침 화살표.
     세부 설정처럼 항목이 나열되는 곳은 전부 이 행을 쓴다. 토큰만 사용. -->
<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'

defineProps<{
  title: string
  desc?: string
  status?: string
  open?: boolean
}>()
</script>

<template>
  <details class="x-setting-row" :open="open">
    <summary>
      <span class="x-setting-icon"><slot name="icon" /></span>
      <span class="x-setting-text">
        <span class="x-setting-title">{{ title }}</span>
        <span v-if="desc" class="x-setting-desc">{{ desc }}</span>
      </span>
      <span v-if="status" class="x-setting-status">{{ status }}</span>
      <ChevronDown :size="16" class="x-setting-chevron" aria-hidden="true" />
    </summary>
    <div class="x-setting-body">
      <slot />
    </div>
  </details>
</template>

<style scoped>
.x-setting-row {
  border: 1px solid var(--x-border);
  border-radius: var(--x-radius-lg);
  background: var(--x-card);
  overflow: hidden;
}
.x-setting-row > summary {
  display: flex; align-items: center; gap: var(--x-space-12);
  min-height: 56px; box-sizing: border-box;
  padding: var(--x-space-8) var(--x-space-16);
  cursor: pointer; list-style: none;
}
.x-setting-row > summary::-webkit-details-marker { display: none; }
.x-setting-row > summary:hover { background: var(--x-elevated); }
.x-setting-row > summary:focus-visible { outline: 2px solid var(--x-brand); outline-offset: -2px; }
.x-setting-icon {
  flex: 0 0 32px; width: 32px; height: 32px; border-radius: var(--x-radius-md);
  display: grid; place-items: center;
  background: var(--x-chip); color: var(--x-text-2);
}
.x-setting-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.x-setting-title { font-size: var(--x-text-sm); font-weight: 700; color: var(--x-text); line-height: 1.35; }
.x-setting-desc {
  font-size: var(--x-text-xs); color: var(--x-text-3); line-height: 1.45;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.x-setting-status {
  flex-shrink: 0; padding: 3px var(--x-space-10); border-radius: var(--x-radius-pill);
  border: 1px solid var(--x-border); background: var(--x-chip);
  font-size: var(--x-text-xs); font-weight: 600; color: var(--x-text-2); white-space: nowrap;
}
.x-setting-chevron { flex: 0 0 16px; color: var(--x-text-3); transition: transform .15s ease; }
.x-setting-row[open] .x-setting-chevron { transform: rotate(180deg); }
.x-setting-body { border-top: 1px solid var(--x-border); padding: var(--x-space-16); }
.x-setting-body :deep(.ws-card) { border: 0; padding: 0; margin: 0; background: transparent; }
@media (max-width: 767px) {
  .x-setting-row > summary { padding: var(--x-space-8) var(--x-space-12); gap: var(--x-space-10); }
  .x-setting-desc { white-space: normal; }
}
</style>
