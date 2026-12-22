<!-- 공통 모달 (4단계, 2026-12-22): 딤 + 카드. 모달은 전부 이 부품 하나로 만든다.
     - 크기: sm 400(확인) · md 440(입력·폼, 기본) · lg 560(상세) · xl 680(목록·고르기)
     - sheet: 좁은 화면(639px 이하)에서는 아래에서 올라오는 시트, 넓은 화면은 가운데 카드
     - flush: 안쪽 여백 없이 본문이 가장자리까지 (제목 줄만 여백)
     - title을 주면 제목 줄(제목·부제·닫기 X)을 이 부품이 그린다. title 없이 closable이면 오른쪽 위에 떠 있는 X
     - 동작: Esc로 닫기, 열리면 안쪽 첫 입력/버튼으로 포커스, Tab은 안에서만 돈다, 닫히면 연 버튼으로 포커스 복귀
     닫기 판단은 부모가 한다: close 이벤트를 받아 v-if 상태를 끈다.
     전체 화면 뷰어(라이트박스)·전체 화면 편집기·떠 있는 작은 팝오버는 모달이 아니라 여기 대상이 아니다. -->
<script setup lang="ts">
import { X } from '@lucide/vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{
  /** 화면 읽기용 이름. title이 있으면 생략 가능 */
  label?: string
  title?: string
  subtitle?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  sheet?: boolean
  /** 확인·경고 창은 alertdialog */
  role?: 'dialog' | 'alertdialog'
  /** title이 없을 때 떠 있는 닫기 X를 둘지 */
  closable?: boolean
  /** 카드 안쪽 여백 없음: 본문이 가장자리까지 차는 모달(사진 상세·목록). 제목 줄만 여백을 둔다 */
  flush?: boolean
  labelledby?: string
  describedby?: string
  /** 스크림(바깥) 클래스: z-index 등 */
  class?: string
  /** 카드 클래스: 패딩·높이 등 */
  cardClass?: string
}>(), { size: 'md', sheet: false, role: 'dialog', closable: false, flush: false })
const emit = defineEmits<{ close: [] }>()

const cardRef = ref<HTMLElement | null>(null)
// 처음 포커스를 줄 글 입력칸 (재생 위치 같은 슬라이더·체크는 제외)
const TEXT_INPUT = 'textarea, input:is(:not([type]), [type="text"], [type="search"], [type="email"], [type="tel"], [type="url"], [type="number"], [type="password"])'
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
// 겹쳐 열린 모달은 맨 위 것만 키를 받는다.
const stack: HTMLElement[] = (globalThis as { __xModalStack?: HTMLElement[] }).__xModalStack ??= []
let opener: HTMLElement | null = null

const visible = (el: HTMLElement) => el.getClientRects().length > 0
function focusables() {
  return [...(cardRef.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter(visible)
}
// 키는 지금 보이는 모달 중 맨 위 것만 받는다 (v-show로 숨은 모달은 건너뛴다).
function isTop(card: HTMLElement) {
  return [...stack].reverse().find(visible) === card
}
function onKey(e: KeyboardEvent) {
  const card = cardRef.value
  if (!card || !isTop(card)) return
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); emit('close'); return }
  if (e.key !== 'Tab') return
  const list = focusables()
  if (!list.length) { e.preventDefault(); card.focus(); return }
  const first = list[0]!, last = list[list.length - 1]!
  const active = document.activeElement as HTMLElement | null
  if (!card.contains(active) || active === card) { e.preventDefault(); (e.shiftKey ? last : first).focus() }
  else if (e.shiftKey && active === first) { e.preventDefault(); last.focus() }
  else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus() }
}
// 열릴 때: 연 버튼을 기억하고 안으로 포커스.
// 처음 포커스: data-autofocus(예: 위험한 확인 창의 취소) → 첫 글 입력칸 → 카드 자체.
// 닫기 X에 주면 노란 포커스 링이 강조 버튼처럼 보여서, 입력칸이 없으면 카드에 둔다 (Tab 한 번에 첫 버튼).
let shown = false
function onShow(card: HTMLElement) {
  shown = true
  opener = document.activeElement as HTMLElement | null
  const list = focusables()
  const target = list.find(el => el.hasAttribute('data-autofocus'))
    ?? list.find(el => el.matches(TEXT_INPUT))
    ?? card
  target.focus({ preventScroll: true })
}
// 닫힐 때: 포커스가 모달 안에 남아 있었으면 연 버튼으로 돌려준다.
function onHide() {
  shown = false
  const active = document.activeElement
  const wasInside = !active || active === document.body || !!cardRef.value?.contains(active)
  if (wasInside && opener?.isConnected) opener.focus({ preventScroll: true })
  opener = null
}
// v-if 모달은 마운트=열림. v-show 모달(화면 시안의 정지 상태 포함)은 보이고 숨는 순간을 크기 변화로 잡는다.
let ro: ResizeObserver | null = null
onMounted(() => {
  const card = cardRef.value
  if (!card) return
  stack.push(card)
  document.addEventListener('keydown', onKey, true)
  if (visible(card)) onShow(card)
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => {
      const now = visible(card)
      if (now && !shown) onShow(card)
      else if (!now && shown) onHide()
    })
    ro.observe(card)
  }
})
onBeforeUnmount(() => {
  ro?.disconnect()
  document.removeEventListener('keydown', onKey, true)
  const i = stack.indexOf(cardRef.value!)
  if (i >= 0) stack.splice(i, 1)
  if (shown) onHide()
})
</script>

<template>
  <div :class="['x-scrim x-modal-scrim', props.class]" @click.self="emit('close')">
    <div
      ref="cardRef"
      :role="role" aria-modal="true" tabindex="-1"
      :aria-label="labelledby ? undefined : (label || title)"
      :aria-labelledby="labelledby" :aria-describedby="describedby"
      :class="['x-modal x-modal-common', `x-modal--${size}`, sheet ? 'x-modal-common--sheet' : '', flush ? 'x-modal--flush' : '', cardClass]"
    >
      <div v-if="sheet" class="x-sheet-handle x-modal-handle" aria-hidden="true" />
      <div v-if="title" class="x-modal-head">
        <div class="min-w-0 flex-1">
          <p class="x-modal-title">{{ title }}</p>
          <p v-if="subtitle || $slots.subtitle" class="x-modal-sub"><slot name="subtitle">{{ subtitle }}</slot></p>
        </div>
        <button type="button" class="x-modal-close" aria-label="닫기" @click="emit('close')"><X :size="18" aria-hidden="true" /></button>
      </div>
      <button v-else-if="closable" type="button" class="x-modal-close x-modal-close--float" aria-label="닫기" @click="emit('close')"><X :size="18" aria-hidden="true" /></button>
      <slot />
    </div>
  </div>
</template>
