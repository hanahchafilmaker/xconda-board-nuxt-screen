<!-- MCP 모바일 화면 하단 내비 (기존 모바일 화면과 같은 구성) -->
<script setup lang="ts">
import { Ellipsis, Folder, House, Image as ImageIcon, Play } from '@lucide/vue'
</script>

<template>
  <nav class="mcp-bottomnav" aria-label="하단 메뉴">
    <a href="#mo-06"><House :size="20" aria-hidden="true" /><span>스튜디오</span></a>
    <a href="#mo-17"><ImageIcon :size="20" aria-hidden="true" /><span>이미지</span></a>
    <a href="#mo-19"><Play :size="20" aria-hidden="true" /><span>영상</span></a>
    <a href="#mo-30"><Folder :size="20" aria-hidden="true" /><span>프로젝트</span></a>
    <a href="#mo-43" aria-current="page" class="on"><Ellipsis :size="20" aria-hidden="true" /><span>더보기</span></a>
  </nav>
</template>

<style scoped>
.mcp-bottomnav {
  display: flex; flex-shrink: 0;
  background: var(--x-bg); border-top: 1px solid var(--x-border); padding: 4px 2px 6px;
}
.mcp-bottomnav a {
  flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  min-height: 52px; border-radius: var(--x-radius-md); color: var(--x-text-2); font-size: var(--x-text-xs); font-weight: 600; text-decoration: none;
}
.mcp-bottomnav a.on { color: var(--x-brand); }
.mcp-bottomnav a:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 2px; }
</style>
