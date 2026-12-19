<!-- MCP 화면(43 소개 · 44 연결 관리) 공용 상단 바. 기기별 해시 링크 규칙을 따른다. -->
<script setup lang="ts">
import { computed } from 'vue'
import { Globe } from '@lucide/vue'
import { CREDIT_BALANCE } from '~/data/wallet'

const props = withDefaults(defineProps<{ device: 'pc' | 'ta' | 'mo'; current: 43 | 44; credit?: number }>(), { credit: CREDIT_BALANCE })
// 상단 MCP 목적지: 연결 전이면 소개(43), 연결 후면 연결 관리(44) (Cha 결정 2026-12-15)
const mcpConnected = useMcpConnection()
const mcpHref = computed(() => href(mcpConnected.value ? 44 : 43))
const prefix = computed(() => (props.device === 'pc' ? '#screen-' : props.device === 'ta' ? '#screen-ta-' : '#mo-'))
const href = (n: number) => `${prefix.value}${String(n).padStart(2, '0')}`
</script>

<template>
  <XHeader device="pc" class="mcp-topbar" :class="`mcp-${device}`">
    <a :href="href(3)" class="mcp-logo" aria-label="Xconda 홈">
      <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda">
    </a>
    <nav v-if="device === 'pc'" class="mcp-nav" aria-label="주 메뉴">
      <a :href="href(6)">스튜디오</a>
      <a :href="href(10)">이미지</a>
      <a :href="href(13)">영상</a>
      <a :href="href(17)">오디오</a>
      <a :href="href(22)">커뮤니티</a>
      <a :href="href(45)">Workspace</a>
      <a :href="href(24)">가이드</a>
      <a href="https://hub.xconda.ai" target="_blank" rel="noopener">Hub</a>
      <a :href="href(20)">요금</a>
      <a :href="mcpHref" aria-current="page" class="on">MCP</a>
    </nav>
    <nav v-else-if="device === 'ta'" class="mcp-nav" aria-label="주 메뉴">
      <a :href="href(6)">스튜디오</a>
      <a :href="href(13)">영상</a>
      <a :href="href(45)">Workspace</a>
      <a :href="href(24)">가이드</a>
      <a href="https://hub.xconda.ai" target="_blank" rel="noopener">Hub</a>
      <a :href="mcpHref" aria-current="page" class="on">MCP</a>
    </nav>
    <span v-else class="mcp-mo-title">MCP</span>
    <span class="mcp-spacer" />
    <a :href="href(current)" class="mcp-lang" aria-label="KO 언어 선택"><Globe :size="15" aria-hidden="true" />KO</a>
    <a :href="href(20)" class="mcp-credit" style="background: var(--x-brand); border-color: var(--x-brand); color: var(--x-on-brand)" :aria-label="`잔여 크레딧 ${credit.toLocaleString()}, 요금제 보기`">
      <span aria-hidden="true">✦</span><span class="mcp-credit-num">{{ credit.toLocaleString() }}</span>
    </a>
    <a v-if="device !== 'mo'" :href="href(5)" class="mcp-avatar" style="background: var(--x-white); border-color: var(--x-white); color: var(--x-on-brand)" aria-label="내 프로필 메뉴">J</a>
  </XHeader>
</template>

<style scoped>
.mcp-topbar {
  display: flex; align-items: center; gap: 8px; flex-shrink: 0;
  min-height: 64px; padding: 6px 24px;
  background: var(--x-bg); border-bottom: 1px solid var(--x-border); color: var(--x-text);
}
.mcp-logo { display: inline-flex; align-items: center; min-height: 44px; padding: 0 6px; border-radius: var(--x-radius-md); flex-shrink: 0; }
.mcp-nav { display: flex; align-items: center; gap: 4px; margin-left: 12px; overflow-x: auto; scrollbar-width: none; }
.mcp-nav::-webkit-scrollbar { display: none; }
/* 태블릿(768~1024)은 항목이 늘어 간격을 좁혀 크레딧·아바타가 잘리지 않게 */
.mcp-ta { gap: 4px; padding: 6px 16px; }
.mcp-ta .mcp-nav { margin-left: 4px; gap: 0; }
.mcp-ta .mcp-nav a { padding: 0 8px; }
.mcp-nav a {
  display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px;
  border-radius: var(--x-radius-md); color: var(--x-text-soft); font-size: var(--x-text-sm); font-weight: 600; text-decoration: none; white-space: nowrap;
}
.mcp-nav a:hover { background: var(--x-elevated); color: var(--x-white); }
.mcp-nav a.on { color: var(--x-brand); background: rgba(253, 203, 29, 0.1); }
.mcp-nav a.ai-link { color: var(--x-brand); font-weight: 800; }
.mcp-nav a.ai-link:hover { color: var(--x-brand); background: rgba(253, 203, 29, 0.1); }
.mcp-pc .mcp-nav a { padding: 0 8px; font-size: var(--x-text-xs); }
.mcp-mo-title { font-size: var(--x-text-base); font-weight: 800; margin-left: 4px; white-space: nowrap; }
.mcp-spacer { flex: 1; }
.mcp-lang { flex-shrink: 0;
  display: inline-flex; align-items: center; gap: var(--x-space-6); min-height: 44px; padding: 0 12px;
  border: 1px solid var(--x-border); border-radius: var(--x-radius-md); background: transparent;
  color: var(--x-text); font-size: var(--x-text-xs); font-weight: 700; text-decoration: none; white-space: nowrap;
}
.mcp-lang:hover { border-color: var(--x-border-strong); }
.mcp-credit { flex-shrink: 0;
  display: inline-flex; align-items: center; gap: var(--x-space-4); min-height: 44px; padding: 0 12px;
  border: 1px solid var(--x-brand); border-radius: var(--x-radius-pill); background: var(--x-brand);
  color: var(--x-on-brand); font-size: var(--x-text-sm); font-weight: 800; text-decoration: none; white-space: nowrap;
}
.mcp-credit:hover { background: var(--x-brand-hover); border-color: var(--x-brand-hover); }
.mcp-credit-num { color: var(--x-on-brand); }
.mcp-avatar {
  display: inline-flex; align-items: center; justify-content: center;
  width: 44px; height: 44px; margin-left: 6px; border-radius: 50%;
  border: 1px solid var(--x-white); background: var(--x-white); color: var(--x-on-brand);
  font-size: var(--x-text-sm); font-weight: 700; text-decoration: none;
}
.mcp-topbar a:focus-visible {
  outline: 2px solid var(--x-brand); outline-offset: 2px;
}
</style>

<style scoped>
@media (max-width: 480px) { .mcp-topbar { padding: 6px 10px; gap: 2px; } .mcp-credit { flex-shrink: 0; padding: 0 var(--x-space-8); } }
</style>
