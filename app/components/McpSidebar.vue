<!-- MCP 연결 관리(44) PC 전용 왼쪽 사이드바 — 1208 pc 화면 사이드바 항목·아이콘·링크 규칙을 따른다. -->
<script setup lang="ts">
import {
  AudioLines, Box, Clapperboard, Compass, Eraser, FolderKanban, Home,
  Image as ImageIcon, ImagePlus, LayoutGrid, Shirt, Sparkles, Users, Video,
} from '@lucide/vue'
import type { Component } from 'vue'

const href = (n: number) => `#screen-${String(n).padStart(2, '0')}`
interface Item { label: string; screen: number; icon: Component; count?: string }
const groups: { head?: string; items: Item[] }[] = [
  { items: [
    { label: '홈', screen: 1, icon: Home },
    { label: '프로젝트', screen: 18, icon: FolderKanban, count: '29' },
  ] },
  { head: '스튜디오', items: [{ label: '어떻게 시작할까요?', screen: 6, icon: Compass }] },
  { head: '인물·공간 준비', items: [{ label: 'Turn', screen: 9, icon: Box }] },
  { head: '연출 — 둘 중 하나', items: [
    { label: 'Flex Board', screen: 41, icon: LayoutGrid },
    { label: 'Blocking Board', screen: 42, icon: Clapperboard },
  ] },
  { head: '이미지', items: [
    { label: '이미지 생성', screen: 10, icon: ImagePlus },
    { label: '이미지 업스케일', screen: 12, icon: Sparkles },
    { label: '배경 지우기', screen: 12, icon: Eraser },
    { label: '옷 바꾸기', screen: 12, icon: Shirt },
  ] },
  { head: '영상', items: [
    { label: '영상 생성', screen: 13, icon: Video },
    { label: '립싱크', screen: 16, icon: AudioLines },
  ] },
  { head: '오디오 · 커뮤니티', items: [
    { label: '오디오', screen: 17, icon: AudioLines },
    { label: '커뮤니티', screen: 22, icon: Users },
    { label: '전체 도구 보기', screen: 12, icon: ImageIcon },
  ] },
]
</script>

<template>
  <aside class="mcp-sidebar" aria-label="주 메뉴">
    <label class="side-search">
      <span class="sr-only">메뉴 찾기</span>
      <input type="search" placeholder="메뉴 찾기" aria-label="메뉴 찾기">
    </label>
    <template v-for="(g, gi) in groups" :key="gi">
      <p v-if="g.head" class="side-head">{{ g.head }}</p>
      <a v-for="it in g.items" :key="it.label" :href="href(it.screen)" class="side-item">
        <component :is="it.icon" :size="16" aria-hidden="true" class="side-icon" />
        <span class="side-label">{{ it.label }}</span>
        <span v-if="it.count" class="side-count">{{ it.count }}</span>
      </a>
    </template>
  </aside>
</template>

<style scoped>
.mcp-sidebar {
  display: flex; flex-direction: column; flex-shrink: 0;
  width: 218px; padding: 14px 10px 24px; overflow-y: auto;
  background: var(--x-bg); border-right: 1px solid var(--x-border); color: var(--x-text);
}
.side-search { display: block; margin-bottom: 10px; }
.side-search input {
  width: 100%; min-height: 40px; padding: 0 12px; box-sizing: border-box;
  border: 1px solid var(--x-border); border-radius: var(--x-radius-md);
  background: var(--x-card); color: var(--x-text); font-size: var(--x-text-xs);
}
.side-search input::placeholder { color: var(--x-text-dim); }
.side-search input:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 1px; }
.side-head { margin: 14px 0 4px; padding: 0 12px; color: var(--x-text-dim); font-size: var(--x-text-xs); font-weight: 700; }
.side-item {
  display: flex; align-items: center; gap: 10px; min-height: 37px; padding: 0 12px;
  border-radius: var(--x-radius-md); color: var(--x-text); font-size: var(--x-text-xs); text-decoration: none; white-space: nowrap;
}
.side-item:hover { background: var(--x-elevated); color: var(--x-white); }
.side-item:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 1px; }
.side-icon { flex-shrink: 0; color: var(--x-text-2); }
.side-label { flex: 1; }
.side-count { color: var(--x-brand); font-weight: 800; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
</style>
