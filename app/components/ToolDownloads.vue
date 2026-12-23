<!-- 도구 다운로드 카드: Vibe 크롬 확장 + Blocking Blender 애드온.
     public/downloads/*.zip 실제 파일 다운로드, 설치 방법 펼치기. -->
<script setup lang="ts">
import { ref } from 'vue'
import { Box, ChevronDown, Download, Puzzle } from '@lucide/vue'
import type { Component } from 'vue'
import { toast } from 'vue-sonner'

withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })

interface ToolDownload {
  id: string
  name: string
  desc: string
  version: string
  size: string
  file: string
  icon: Component
  steps: string[]
  note: string
}
const tools: ToolDownload[] = [
  {
    id: 'chrome',
    name: 'Vibe 크롬 확장',
    desc: '어느 페이지에서든 우하단 플로팅 버튼으로 Vibe 에이전트 사이드패널을 열어요. 질문과 제작 요청을 한 패널에서 이어갈 수 있어요.',
    version: '0.1.0',
    size: '61KB',
    file: '/downloads/vibe-chrome-extension.zip',
    icon: Puzzle,
    steps: [
      'zip 파일의 압축을 풀어요.',
      '크롬 주소창에 chrome://extensions 를 입력해 확장 프로그램 페이지를 열어요.',
      '오른쪽 위 개발자 모드를 켜요.',
      '압축해제된 확장 프로그램을 로드합니다를 눌러 압축을 푼 폴더를 골라요.',
      '툴바의 노란 X 아이콘을 누르면 사이드패널이 열려요.',
    ],
    note: '베타 프로토타입이에요. 아직 웹스토어에 없어 개발자 모드로 설치해요.',
  },
  {
    id: 'blender',
    name: 'Blocking Blender 애드온',
    desc: 'Blocking Board에서 내보낸 씬 JSON을 Blender에서 열고, 오브젝트·카메라·컷을 고친 뒤 같은 규격으로 다시 가져와요.',
    version: '1.0.0',
    size: '9KB',
    file: '/downloads/blocking-blender-addon.zip',
    icon: Box,
    steps: [
      'Blender 4.x에서 편집 → 환경 설정 → 애드온을 열어요.',
      '설치 버튼을 눌러 내려받은 zip 파일을 골라요.',
      'Xconda Blocking Bridge 애드온을 켜요.',
      '3D 뷰포트 사이드바의 Xconda 탭에서 씬 JSON을 가져오고 내보내요.',
    ],
    note: '베타예요. Blender 4.0 이상에서 동작해요.',
  },
]
const openId = ref('')
function toggle(id: string) { openId.value = openId.value === id ? '' : id }
function onDownload() { toast.success('다운로드를 시작했어요') }
</script>

<template>
  <div class="dl-grid" :class="{ compact }">
    <article v-for="t in tools" :key="t.id" class="dl-card">
      <div class="dl-head">
        <span class="dl-icon"><component :is="t.icon" :size="22" aria-hidden="true" /></span>
        <div class="dl-title">
          <h3><span>{{ t.name }}</span><span class="dl-beta">베타</span></h3>
          <p class="dl-meta"><span>버전</span> {{ t.version }} · {{ t.size }} · ZIP</p>
        </div>
      </div>
      <p class="dl-desc">{{ t.desc }}</p>
      <div class="dl-actions">
        <a
          class="dl-btn" :href="t.file" download
          :aria-label="`${t.name} 다운로드`" @click="onDownload"
        >
          <Download :size="17" aria-hidden="true" /><span>다운로드</span>
        </a>
        <XTextButton
          type="button" class="dl-ghost" :aria-expanded="openId === t.id"
          :aria-controls="`dl-steps-${t.id}`" @click="toggle(t.id)"
        >
          <span>설치 방법</span>
          <ChevronDown :size="16" aria-hidden="true" class="dl-chevron" :class="{ open: openId === t.id }" />
        </XTextButton>
      </div>
      <div v-show="openId === t.id" :id="`dl-steps-${t.id}`" class="dl-steps" role="region" :aria-label="`${t.name} 설치 방법`">
        <ol>
          <li v-for="(s, i) in t.steps" :key="i"><span class="dl-step-num">{{ i + 1 }}</span><span>{{ s }}</span></li>
        </ol>
        <p class="dl-note">{{ t.note }}</p>
      </div>
    </article>
  </div>
</template>

<style scoped>
.dl-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.dl-grid.compact { grid-template-columns: 1fr; gap: 12px; }
@media (max-width: 720px) { .dl-grid { grid-template-columns: 1fr; } }
.dl-card { background: var(--x-card-muted); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); padding: 20px; }
.dl-card:hover { border-color: var(--x-border-strong); }
.dl-head { display: flex; align-items: center; gap: 14px; }
.dl-icon {
  display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  width: 48px; height: 48px; border-radius: var(--x-radius-md);
  background: color-mix(in srgb, var(--x-brand) 12%, transparent); color: var(--x-brand);
}
.dl-title h3 { display: flex; align-items: center; gap: 8px; margin: 0; font-size: var(--x-text-base); font-weight: 900; color: var(--x-text); }
.dl-beta {
  padding: 2px 8px; border-radius: var(--x-radius-pill); background: var(--x-brand); color: var(--x-on-brand);
  font-size: var(--x-text-xs); font-weight: 800;
}
.dl-meta { margin: 4px 0 0; color: var(--x-text-dim); font-size: var(--x-text-xs); }
.dl-desc { margin: 14px 0 0; color: var(--x-text-2); font-size: var(--x-text-sm); line-height: 1.65; }
.dl-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: var(--x-space-16); }
.dl-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 48px; padding: 0 20px; border-radius: var(--x-radius-md);
  background: var(--x-brand); color: var(--x-on-brand); font-size: var(--x-text-sm); font-weight: 800; text-decoration: none;
}
.dl-btn:hover { background: var(--x-brand-hover); }
.dl-ghost {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 48px; padding: 0 16px; border-radius: var(--x-radius-md); cursor: pointer;
  background: var(--x-card); border: 1px solid var(--x-border); color: var(--x-text);
  font-size: var(--x-text-sm); font-weight: 700;
}
.dl-ghost:hover { border-color: var(--x-border-strong); background: var(--x-elevated); }
.dl-btn:focus-visible, .dl-ghost:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 2px; }
.dl-chevron { transition: transform 0.2s ease; }
.dl-chevron.open { transform: rotate(180deg); }
.dl-steps { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--x-border); }
.dl-steps ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.dl-steps li { display: flex; gap: 10px; color: var(--x-text-soft); font-size: var(--x-text-sm); line-height: 1.6; }
.dl-step-num {
  flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center;
  width: 22px; height: 22px; border-radius: 50%; margin-top: 1px;
  background: color-mix(in srgb, var(--x-brand) 14%, transparent); color: var(--x-brand); font-size: var(--x-text-xs); font-weight: 900;
}
.dl-note { margin: 14px 0 0; color: var(--x-text-dim); font-size: var(--x-text-xs); line-height: 1.6; }
@media (prefers-reduced-motion: reduce) { .dl-chevron { transition: none; } }
</style>
