<!-- 라이브러리 프로젝트 더보기 메뉴 — 열기·워크스페이스·복사·이름 변경을 한곳에 접음.
     상단에 다 펼치지 않기 위한 컴포넌트. 카탈로그: 컴포넌트/라이브러리 상단 -->
<script setup>
import { Building2, CopyPlus, Download, FolderOpen, FolderPlus, Info, Lock, MoreHorizontal, Pencil, Scissors } from '@lucide/vue'

defineProps({
  menuOpen: { type: Boolean, default: false },
  canManage: { type: Boolean, default: true },
  projectKind: { type: String, default: '영상' },
  scope: { type: String, default: 'project' }, // project | all
  currentProject: { type: String, default: '' },
  workspaceHref: { type: String, default: '#' },
  blockingHref: { type: String, default: '#' },
  isAdmin: { type: Boolean, default: true }, // 프로젝트 만들기·복사·이름 변경은 조직 관리자(소유자)만
  canDownload: { type: Boolean, default: false },
})
defineEmits(['toggle-menu', 'copy', 'rename', 'open-project', 'create', 'cut-edit', 'download'])

const itemClass = 'flex min-h-(--x-touch-min) w-full items-center gap-(--x-space-10) whitespace-nowrap break-keep rounded-(--x-radius-md) px-(--x-space-10) text-left text-(length:--x-text-sm) font-semibold text-(--x-text) no-underline transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) disabled:opacity-40'
</script>

<template>
  <div class="relative shrink-0">
    <button
      type="button"
      aria-label="프로젝트 더보기"
      aria-haspopup="menu"
      :aria-expanded="menuOpen"
      class="flex h-(--x-touch-min) items-center gap-(--x-space-6) rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) px-(--x-space-12) text-(length:--x-text-sm) font-semibold text-(--x-text) transition hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
      @click="$emit('toggle-menu')"
    ><MoreHorizontal :size="18" /><span class="hidden sm:inline">더보기</span></button>
    <div v-if="menuOpen" class="x-popover absolute right-0 top-[48px] z-30 w-[248px] rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) p-(--x-space-6) shadow-(--x-shadow-pop)" role="menu" aria-label="프로젝트 메뉴">
      <p class="px-(--x-space-10) pb-(--x-space-4) pt-(--x-space-6) text-[12px] font-bold text-(--x-text-3)">{{ projectKind }} 프로젝트</p>
      <a v-if="projectKind === '블로킹보드'" :href="blockingHref" role="menuitem" :class="itemClass"><FolderOpen :size="16" class="shrink-0 text-(--x-text-3)" />블로킹보드에서 열기</a>
      <button v-else type="button" role="menuitem" :disabled="!canManage" :class="itemClass" @click="$emit('open-project')"><FolderOpen :size="16" class="shrink-0 text-(--x-text-3)" />프로젝트 불러오기</button>
      <a :href="workspaceHref" role="menuitem" :class="itemClass"><Building2 :size="16" class="shrink-0 text-(--x-text-3)" />워크스페이스</a>
      <button v-if="isAdmin" type="button" role="menuitem" :class="itemClass" @click="$emit('create')"><FolderPlus :size="16" class="shrink-0 text-(--x-text-3)" />새 프로젝트</button>
      <button type="button" role="menuitem" :disabled="!canManage" title="영상을 컷 카드로 이어 붙이고 AI에게 맡겨요" :class="itemClass" @click="$emit('cut-edit')"><Scissors :size="16" class="shrink-0 text-(--x-text-3)" />컷 편집</button>
      <button type="button" role="menuitem" :disabled="!canManage || !canDownload" :class="itemClass" @click="$emit('download')"><Download :size="16" class="shrink-0 text-(--x-text-3)" />영상 전체 다운로드</button>
      <button v-if="isAdmin" type="button" role="menuitem" :disabled="!canManage" :class="itemClass" @click="$emit('copy')"><CopyPlus :size="16" class="shrink-0 text-(--x-text-3)" />프로젝트 복사</button>
      <button v-if="isAdmin" type="button" role="menuitem" :disabled="!canManage" :class="itemClass" @click="$emit('rename')"><Pencil :size="16" class="shrink-0 text-(--x-text-3)" />프로젝트 이름 변경</button>
      <p v-if="!isAdmin" class="flex items-start gap-(--x-space-6) px-(--x-space-10) py-(--x-space-6) text-[12px] leading-relaxed text-(--x-text-3)"><Info :size="13" class="mt-px shrink-0" />프로젝트 만들기와 이름 변경은 조직 관리자(소유자)만 할 수 있어요</p>
      <p v-if="scope === 'all'" class="px-(--x-space-10) py-(--x-space-6) text-[12px] leading-relaxed text-(--x-text-2)">
        현재 프로젝트 <span class="rounded-(--x-radius-sm) bg-(--x-chip) px-(--x-space-6) py-(--x-space-2) font-semibold text-(--x-text)">{{ currentProject }}</span> 가져오기 대상
      </p>
      <p class="flex items-start gap-(--x-space-6) px-(--x-space-10) py-(--x-space-6) text-[12px] leading-relaxed text-(--x-text-3)"><Lock :size="13" class="mt-px shrink-0" />서버 라이브러리가 원본 · 프로젝트 멤버만 볼 수 있어요</p>
    </div>
  </div>
</template>
