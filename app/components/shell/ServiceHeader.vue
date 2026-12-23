<!-- 서비스 공통 헤더 (전 화면 하나, Cha 2026-12-16 확정 · 2026-12-19 기기 통일)
     로고 · 주 메뉴(스튜디오 ▾ + data/nav.ts TOP_NAV) · 언어 · (로그인+가입 | 크레딧+계정 썸네일) · ≡
     계정 전환 메뉴는 body로, 햄버거 메뉴는 화면(.screen) 끝으로 내보낸다(헤더 overflow에 잘리지 않게).
     셸(pages/service.vue)이 화면마다 붙이고, 화면 이동·언어·계정 전환은 ctx 함수로 부른다. -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import logoUrl from '~/assets/img/xconda-logo.png'
import { ACCOUNT_MENU, MOBILE_MENU, TOP_NAV, shellHref } from '~/data/nav'
import type { ShellLink } from '~/data/nav'
import { STUDIO_SCREENS, studioMenuRows } from '~/data/studio'
import type { StudioMenuRow } from '~/data/studio'
import { CREDIT_BALANCE_LABEL, ORG_CREDIT_LABEL } from '~/data/wallet'
import ShellStudioSearch from './ShellStudioSearch.vue'
import type { AccountKind, ShellCtx } from './types'

const props = defineProps<{
  ctx: ShellCtx
  /** 햄버거 메뉴를 붙일 화면 루트 */
  screenEl: HTMLElement
  /** 랜딩(1)·로그인(2)·둘러보기는 로그인·가입 버튼, 나머지는 크레딧·계정 썸네일 */
  loggedOut: boolean
}>()
const { ctx } = props
const t = (ko: string) => ctx.t(ko)
const label = (link: ShellLink) => (link.raw ? link.label : t(link.label))
const isExternal = (href: string) => href.startsWith('http')

const mo = ctx.device === 'mo'
// 기기별 화면 주소 접두어: 로고·로그인·계정 메뉴는 기기 접두어, 상단 메뉴는 PC/태블릿 주소,
// 햄버거 메뉴는 #screen- 주소를 쓴다(옛 셸 동작 그대로).
const prefix = mo ? '#mo-' : ctx.device === 'ta' ? '#screen-ta-' : '#screen-'
const navPrefix = ctx.device === 'ta' ? '#screen-ta-' : '#screen-'
const moPrefix = '#screen-'
const pad = (n: number) => String(n).padStart(2, '0')
const STUDIO_HEADS = ['이미지', '영상'] as const
const studioCols = computed(() => STUDIO_HEADS.map(head => ({
  head,
  rows: STUDIO_SCREENS.filter(def => def.head === head).flatMap(def => studioMenuRows(def, ctx.lang.value).map(row => ({ def, row }))),
})))

const account = ctx.account
const creditText = computed(() => ctx.creditLabel(account.value))
const langLabel = computed(() => `🌐 ${ctx.lang.value.toUpperCase()} ▾`)

function onAction(e: Event, link: ShellLink, close?: () => void) {
  if (!link.action) return
  e.preventDefault()
  close?.()
  ctx.openShell(link.action)
}
function goRow(e: Event, row: StudioMenuRow, screenKey: 'screen' | 'moScreen', close?: () => void) {
  e.preventDefault()
  close?.()
  ctx.goTo(row[screenKey], null, row.mode)
}

// ── 드롭다운 3개(스튜디오·계정·햄버거): 한 번에 하나만 연다 ──
const studioOpen = ref(false)
const studioRoot = ref<HTMLElement | null>(null)
const studioBtn = ref<HTMLElement | null>(null)
const studioPanel = ref<HTMLElement | null>(null)
const acctOpen = ref(false)
const acctWrap = ref<HTMLElement | null>(null)
const acctBtn = ref<HTMLElement | null>(null)
const acctMenu = ref<HTMLElement | null>(null)
const acctPos = ref({ top: '', right: '' })
const moOpen = ref(false)
const moBtn = ref<HTMLElement | null>(null)
const moPanel = ref<HTMLElement | null>(null)

const closeStudio = () => setStudio(false)
const closeAcct = () => setAcct(false)
const closeMo = () => setMo(false)

// 스튜디오 패널은 fixed라 네비·헤더 overflow에 잘리지 않고, 버튼 위치 기준으로 붙는다.
function placeStudio() {
  const btn = studioBtn.value
  const panel = studioPanel.value
  if (!btn || !panel) return
  const r = btn.getBoundingClientRect()
  panel.style.left = `${Math.max(8, Math.min(r.left, window.innerWidth - panel.offsetWidth - 8))}px`
  panel.style.top = `${r.bottom + 6}px`
}
function setStudio(open: boolean) {
  if (open) ctx.closeOtherMenus(closeStudio)
  studioOpen.value = open
  if (open) placeStudio()
}
function setAcct(open: boolean) {
  if (open) ctx.closeOtherMenus(closeAcct)
  acctOpen.value = open
  if (open && acctBtn.value) {
    const r = acctBtn.value.getBoundingClientRect()
    acctPos.value = { top: `${r.bottom + 8}px`, right: `${Math.max(8, window.innerWidth - r.right)}px` }
  }
}
function setMo(open: boolean) {
  if (open) ctx.closeOtherMenus(closeMo)
  moOpen.value = open
}

// 모바일 첫 탭이 투어 오버레이 등에 먹혀 계정 메뉴가 안 열리던 문제: pointerdown에서 토글
let lastAcctToggle = 0
function onAcctPointerdown() {
  lastAcctToggle = Date.now()
  setAcct(!acctOpen.value)
}
function onAcctClick() {
  if (Date.now() - lastAcctToggle < 500) return
  setAcct(!acctOpen.value)
}

// 계정 메뉴 행: 워크스페이스 소속이 없으면 조직 행을 보이지 않는다. 열 때마다 다시 본다.
const accountRows = computed(() => {
  void acctOpen.value
  const rows: [AccountKind, string, string][] = [
    ['personal', 'J · 개인 계정', CREDIT_BALANCE_LABEL],
    ['org', '큐 · 조직 · 큐브베리', ORG_CREDIT_LABEL],
  ]
  return rows.filter(([kind]) => kind !== 'org' || ctx.hasWorkspace())
})
const accountGroups = computed(() => ACCOUNT_MENU[account.value])

function onLang(e: Event) {
  ctx.openLangMenu(e.currentTarget as HTMLElement)
}
function onCredit() {
  ctx.openWallet()
}

const onDocClick = (e: MouseEvent) => {
  const target = e.target as Node
  if (!studioRoot.value?.contains(target)) closeStudio()
  if (!acctWrap.value?.contains(target) && !acctMenu.value?.contains(target)) closeAcct()
  if (!moPanel.value?.contains(target) && !moBtn.value?.contains(target)) closeMo()
}
const onDocKey = (e: KeyboardEvent) => {
  if (e.key !== 'Escape') return
  closeStudio(); closeAcct(); closeMo()
}
const unregister: (() => void)[] = []
onMounted(() => {
  unregister.push(ctx.registerMenu(closeStudio), ctx.registerMenu(closeAcct), ctx.registerMenu(closeMo))
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onDocKey)
})
onBeforeUnmount(() => {
  unregister.forEach(fn => fn())
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onDocKey)
})
</script>

<template>
  <header :class="['service-common-header service-header-nav', { 'service-common-header--mo': mo }]" data-grouped="1" :data-device="ctx.device">
    <a :href="`${prefix}01`" class="service-common-logo" aria-label="Xconda 홈"><img :src="logoUrl" alt="Xconda"></a>
    <nav class="service-topnav" aria-label="주 메뉴">
      <span ref="studioRoot" :class="['service-topnav-studio', { 'is-open': studioOpen }]" @mouseenter="studioOpen && placeStudio()">
        <button ref="studioBtn" type="button" class="service-topnav-item" aria-haspopup="true" :aria-expanded="studioOpen" @click.stop="setStudio(!studioOpen)">{{ t('스튜디오') }} ▾</button>
        <div ref="studioPanel" class="service-topnav-panel" @click="closeStudio">
          <ShellStudioSearch :ctx="ctx" @pick="closeStudio" />
          <div class="service-topnav-cols">
            <div v-for="col in studioCols" :key="col.head" class="service-topnav-col">
              <p>{{ t(col.head) }}</p>
              <a
                v-for="{ def, row } in col.rows"
                :key="row.mode"
                :href="`${navPrefix}${pad(row.screen)}`"
                class="service-topnav-item service-topnav-tool service-studio-menu-item"
                :data-studio-screen="def.id"
                :data-studio-mode="row.mode"
                @click="goRow($event, row, 'screen')"
              >{{ row.label }}</a>
            </div>
          </div>
        </div>
      </span>
      <a
        v-for="link in TOP_NAV"
        :key="link.label"
        :href="shellHref(link, navPrefix)"
        :class="['service-topnav-item service-topnav-sub', link.cls]"
        :target="isExternal(shellHref(link, navPrefix)) ? '_blank' : undefined"
        :rel="isExternal(shellHref(link, navPrefix)) ? 'noopener' : undefined"
        @click="onAction($event, link)"
      >{{ label(link) }}</a>
    </nav>
    <div class="flex-1" />
    <a v-if="mo" href="#" class="service-topnav-item service-mo-qna-header" @click.prevent="ctx.openShell('qna')">Q&amp;A</a>
    <XTextButton type="button" class="service-common-ko" :aria-label="`${langLabel} 언어 선택`" aria-haspopup="menu" @click.prevent.stop="onLang">{{ langLabel }}</XTextButton>
    <template v-if="loggedOut">
      <a :href="`${prefix}02`" class="service-topnav-item service-common-login">{{ t('로그인') }}</a>
      <a :href="`${prefix}02`" class="service-topnav-item service-common-join">{{ t(mo ? '가입' : '가입하고 시작하기') }}</a>
    </template>
    <template v-else>
      <a href="#" class="service-account-credit" :aria-label="`${creditText} 크레딧`" @click.prevent="onCredit">{{ creditText }}</a>
      <span ref="acctWrap" class="service-account-wrap">
        <button
          ref="acctBtn"
          type="button"
          :class="['service-account-thumb', { 'service-org-thumb': account === 'org' }]"
          :title="account === 'org' ? '조직 · 큐브베리' : '개인 계정'"
          aria-label="계정 전환 메뉴 열기"
          aria-haspopup="true"
          :aria-expanded="acctOpen"
          @pointerdown.prevent.stop="onAcctPointerdown"
          @click.prevent.stop="onAcctClick"
        >{{ account === 'org' ? '큐' : 'J' }}</button>
      </span>
      <Teleport to="body">
        <nav ref="acctMenu" class="service-account-menu" :aria-label="t('계정 전환 메뉴')" :hidden="!acctOpen" :style="acctPos">
          <p class="service-account-menu-group">{{ t('계정 전환') }}</p>
          <a
            v-for="[kind, rowLabel, credit] in accountRows"
            :key="kind"
            href="#"
            :aria-current="account === kind ? 'true' : 'false'"
            @click.prevent="ctx.switchAccount(kind)"
          >{{ account === kind ? '✓ ' : '' }}{{ t(rowLabel) }} · {{ credit }}</a>
          <template v-for="group in accountGroups" :key="group.head">
            <p v-if="group.head" class="service-account-menu-group">{{ t(group.head) }}</p>
            <a v-for="link in group.links" :key="link.label" :href="shellHref(link, prefix)">{{ t(link.label) }}</a>
          </template>
        </nav>
      </Teleport>
    </template>
    <button
      ref="moBtn"
      type="button"
      class="service-mo-menu-btn"
      :aria-label="moOpen ? '메뉴 닫기' : '메뉴 열기'"
      :aria-expanded="moOpen"
      @click.stop="setMo(!moOpen)"
    >☰</button>
    <!-- 햄버거 메뉴 (좁은 폭에서만 버튼이 보인다, CSS): 제작(도구 찾기 + 스튜디오 6화면) → data/nav.ts MOBILE_MENU -->
    <Teleport :to="screenEl">
      <nav ref="moPanel" class="service-mo-menu" aria-label="주 메뉴" :hidden="!moOpen">
        <p class="service-mo-menu-head">{{ t('제작') }}</p>
        <ShellStudioSearch :ctx="ctx" @pick="closeMo" />
        <template v-for="col in studioCols" :key="col.head">
          <p class="service-mo-menu-head">{{ t(col.head) }}</p>
          <a
            v-for="{ def, row } in col.rows"
            :key="row.mode"
            :href="`${moPrefix}${pad(row.moScreen)}`"
            class="service-topnav-item service-mo-menu-tool service-studio-menu-item"
            :data-studio-screen="def.id"
            :data-studio-mode="row.mode"
            @click="goRow($event, row, 'moScreen', closeMo)"
          >{{ row.label }}</a>
        </template>
        <template v-for="group in MOBILE_MENU" :key="group.head">
          <p class="service-mo-menu-head">{{ t(group.head) }}</p>
          <a
            v-for="link in group.links"
            :key="link.label"
            :href="shellHref(link, moPrefix)"
            :class="['service-topnav-item service-mo-menu-top', link.cls]"
            :target="isExternal(shellHref(link, moPrefix)) ? '_blank' : undefined"
            :rel="isExternal(shellHref(link, moPrefix)) ? 'noopener' : undefined"
            @click="onAction($event, link, closeMo)"
          >{{ label(link) }}</a>
        </template>
      </nav>
    </Teleport>
  </header>
</template>
