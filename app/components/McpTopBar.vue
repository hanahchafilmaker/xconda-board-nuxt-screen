<!-- MCP 화면(43 소개 · 44 연결 관리) 공용 상단 바. 기기별 해시 링크 규칙을 따른다. -->
<script setup lang="ts">
import { computed } from 'vue'
import { Globe } from '@lucide/vue'

const props = withDefaults(defineProps<{ device: 'pc' | 'ta' | 'mo'; current: 43 | 44; credit?: number }>(), { credit: 387 })
const prefix = computed(() => (props.device === 'pc' ? '#screen-' : props.device === 'ta' ? '#screen-ta-' : '#mo-'))
const href = (n: number) => `${prefix.value}${String(n).padStart(2, '0')}`
</script>

<template>
  <header class="mcp-topbar" :class="`mcp-${device}`">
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
      <a href="https://hub.xconda.ai" target="_blank" rel="noopener">허브</a>
      <a :href="href(20)">요금</a>
      <a :href="href(43)" :aria-current="current === 43 ? 'page' : undefined" :class="{ on: current === 43 }">MCP</a>
      <a :href="href(44)" :aria-current="current === 44 ? 'page' : undefined" :class="{ on: current === 44 }">연결 관리</a>
    </nav>
    <nav v-else-if="device === 'ta'" class="mcp-nav" aria-label="주 메뉴">
      <a :href="href(6)">스튜디오</a>
      <a :href="href(13)">영상</a>
      <a :href="href(45)">Workspace</a>
      <a :href="href(24)">가이드</a>
      <a href="https://hub.xconda.ai" target="_blank" rel="noopener">허브</a>
      <a :href="href(43)" :aria-current="current === 43 ? 'page' : undefined" :class="{ on: current === 43 }">MCP</a>
      <a :href="href(44)" :aria-current="current === 44 ? 'page' : undefined" :class="{ on: current === 44 }">연결 관리</a>
    </nav>
    <span v-else class="mcp-mo-title">MCP</span>
    <span class="mcp-spacer" />
    <a :href="href(current)" class="mcp-lang" aria-label="언어 선택"><Globe :size="15" aria-hidden="true" />KO</a>
    <a :href="href(20)" class="mcp-credit" :aria-label="`잔여 크레딧 ${credit}, 요금제 보기`">
      <span class="mcp-credit-num">{{ credit }}</span><span>cr</span>
    </a>
    <a v-if="device !== 'mo'" :href="href(5)" class="mcp-avatar" aria-label="내 프로필 메뉴">J</a>
  </header>
</template>

<style scoped>
.mcp-topbar {
  display: flex; align-items: center; gap: 8px; flex-shrink: 0;
  min-height: 64px; padding: 6px 24px;
  background: var(--x-bg); border-bottom: 1px solid var(--x-border); color: var(--x-text);
}
.mcp-logo { display: inline-flex; align-items: center; min-height: 44px; padding: 0 6px; border-radius: var(--x-radius-md); }
.mcp-logo img { height: 24px; width: auto; object-fit: contain; }
.mcp-nav { display: flex; align-items: center; gap: 4px; margin-left: 12px; overflow-x: auto; scrollbar-width: none; }
.mcp-nav::-webkit-scrollbar { display: none; }
/* 태블릿(768~1024)은 항목이 늘어 간격을 좁혀 크레딧·아바타가 잘리지 않게 */
.mcp-ta { gap: 4px; padding: 6px 16px; }
.mcp-ta .mcp-nav { margin-left: 4px; gap: 0; }
.mcp-ta .mcp-nav a { padding: 0 7px; }
.mcp-nav a {
  display: inline-flex; align-items: center; min-height: 44px; padding: 0 11px;
  border-radius: var(--x-radius-md); color: var(--x-text-soft); font-size: 13px; font-weight: 600; text-decoration: none; white-space: nowrap;
}
.mcp-nav a:hover { background: var(--x-elevated); color: var(--x-white); }
.mcp-nav a.on { color: var(--x-brand); background: rgba(253, 203, 29, 0.1); }
.mcp-mo-title { font-size: 16px; font-weight: 800; margin-left: 4px; white-space: nowrap; }
.mcp-spacer { flex: 1; }
.mcp-lang {
  display: inline-flex; align-items: center; gap: 5px; min-height: 44px; padding: 0 12px;
  border: 1px solid var(--x-border); border-radius: var(--x-radius-md); background: transparent;
  color: var(--x-text); font-size: 12px; font-weight: 700; text-decoration: none; white-space: nowrap;
}
.mcp-lang:hover { border-color: var(--x-border-strong); }
.mcp-credit {
  display: inline-flex; align-items: center; gap: 3px; min-height: 44px; padding: 0 12px;
  border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); background: var(--x-card);
  color: var(--x-text); font-size: 13px; font-weight: 700; text-decoration: none; white-space: nowrap;
}
.mcp-credit:hover { border-color: var(--x-border-strong); }
.mcp-credit-num { color: var(--x-brand); }
.mcp-avatar {
  display: inline-flex; align-items: center; justify-content: center;
  width: 44px; height: 44px; margin-left: 6px; border-radius: var(--x-radius-md);
  border: 1px solid var(--x-border); background: var(--x-elevated); color: var(--x-text);
  font-size: 14px; font-weight: 700; text-decoration: none;
}
.mcp-topbar a:focus-visible {
  outline: 2px solid var(--x-brand); outline-offset: 2px;
}
</style>

<style scoped>
@media (max-width: 480px) { .mcp-logo img { width: 76px; height: auto; object-fit: contain; } .mcp-topbar { padding: 6px 10px; gap: 2px; } .mcp-credit { padding: 0 9px; } }
</style>
