<!-- 프로필 메뉴 (공통 상단 컴포넌트 일부): 계정 전환 + 내 계정 + 로그아웃.
     행 높이·글자 크기·아이콘 자리를 한 종류로 맞춘다. 스타일 정본은
     assets/css/service-shell.css의 "상단 통일 표준" 블록. -->
<script setup lang="ts">
import { Building2, Check, FolderOpen, LayoutDashboard, Library, LogOut, Shield, User } from '@lucide/vue'
import { shellHref } from '~/data/nav'
import type { ShellLink } from '~/data/nav'
import type { AccountKind } from './types'

defineProps<{
  account: AccountKind
  /** [종류, 표시 이름, 크레딧] */
  rows: [AccountKind, string, string][]
  groups: { head: string, links: ShellLink[] }[]
  prefix: string
  t: (ko: string) => string
}>()
const emit = defineEmits<{ switch: [kind: AccountKind] }>()

const ICONS: Record<string, unknown> = {
  '라이브러리': Library,
  '어드민': Shield,
  '백오피스': LayoutDashboard,
  '워크스페이스': Building2,
  '프로젝트': FolderOpen,
  '로그아웃': LogOut,
}
const iconFor = (label: string) => ICONS[label] ?? User
const initial = (label: string) => label.split('·')[0]?.trim() || label.slice(0, 1)
const name = (label: string) => label.split('·').slice(1).join('·').trim() || label
</script>

<template>
  <nav class="service-account-menu" :aria-label="t('계정 전환 메뉴')">
    <p class="service-account-menu-group">{{ t('계정 전환') }}</p>
    <a
      v-for="[kind, rowLabel, credit] in rows"
      :key="kind"
      href="#"
      class="service-account-row"
      :class="{ 'is-current': account === kind }"
      :aria-current="account === kind ? 'true' : 'false'"
      @click.prevent="emit('switch', kind)"
    >
      <span class="service-account-avatar" :class="{ 'is-org': kind === 'org' }">{{ initial(rowLabel) }}</span>
      <span class="service-account-row-name">{{ t(name(rowLabel)) }}</span>
      <span class="service-account-row-credit">{{ credit }}</span>
      <Check v-if="account === kind" :size="15" class="service-account-row-check" aria-hidden="true" />
      <span v-else class="service-account-row-check" aria-hidden="true" />
    </a>
    <template v-for="group in groups" :key="group.head">
      <p v-if="group.head" class="service-account-menu-group">{{ t(group.head) }}</p>
      <a
        v-for="link in group.links"
        :key="link.label"
        :href="shellHref(link, prefix)"
        class="service-account-row"
        :class="{ 'is-logout': link.label === '로그아웃' }"
      >
        <component :is="iconFor(link.label)" :size="16" class="service-account-row-icon" aria-hidden="true" />
        <span class="service-account-row-name">{{ t(link.label) }}</span>
      </a>
    </template>
  </nav>
</template>
