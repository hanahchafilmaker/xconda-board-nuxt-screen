<!-- 드롭다운 선택 메뉴 (Reka DropdownMenu). 트리거는 슬롯으로 화면 디자인을 그대로 쓰고,
     메뉴는 다크+노랑 스타일. 포털은 셸(.service) 안으로 넣어 언어 전환(i18n) 관찰 범위에 둔다. -->
<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuTrigger,
} from 'reka-ui'
import { Check, ChevronDown } from '@lucide/vue'

export interface SelectOption {
  value: string
  label: string
  desc?: string
  badge?: string
}

const props = withDefaults(defineProps<{
  modelValue: string
  options: SelectOption[]
  ariaLabel?: string
  align?: 'start' | 'center' | 'end'
  contentClass?: string
  searchable?: boolean
}>(), { align: 'start', searchable: false })

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const selected = computed(() => props.options.find((o) => o.value === props.modelValue) ?? props.options[0])
// 접근성 이름은 보이는 텍스트를 포함해야 한다(label-content-name-mismatch 방지).
// 슬롯 트리거의 실제 텍스트를 읽어 "보이는 텍스트 (용도)"로 만든다.
const rootRef = ref<HTMLElement | null>(null)
const visibleText = ref('')
function syncVisibleText() {
  const btn = rootRef.value?.querySelector('button')
  visibleText.value = (btn?.textContent ?? '').replace(/\s+/g, ' ').trim()
}
onMounted(syncVisibleText)
watch(selected, () => nextTick(syncVisibleText))
const triggerAriaLabel = computed(() => {
  if (!props.ariaLabel) return undefined
  const base = visibleText.value || selected.value?.label || ''
  return base ? `${base} (${props.ariaLabel})` : props.ariaLabel
})
const portalTo = ref<HTMLElement | string>('body')
onMounted(() => {
  portalTo.value = document.querySelector<HTMLElement>('.service') ?? 'body'
})

// 검색(searchable): 메뉴 상단 입력으로 label/desc 필터, Enter로 첫 항목 선택.
const open = ref(false)
const query = ref('')
const searchInput = ref<HTMLInputElement | null>(null)
const filteredOptions = computed(() => {
  if (!props.searchable) return props.options
  const q = query.value.trim().toLowerCase()
  if (!q) return props.options
  return props.options.filter(
    (o) => o.label.toLowerCase().includes(q) || (o.desc ?? '').toLowerCase().includes(q),
  )
})
watch(open, async (isOpen) => {
  if (!isOpen) {
    query.value = ''
    return
  }
  if (props.searchable) {
    await nextTick()
    searchInput.value?.focus()
  }
})
function onSearchKeydown(e: KeyboardEvent) {
  // 메뉴의 키보드 탐색·타입어헤드가 검색 입력을 가로채지 않게 막는다.
  e.stopPropagation()
  if (e.key === 'Enter') {
    e.preventDefault()
    const first = filteredOptions.value[0]
    if (first) {
      emit('update:modelValue', first.value)
      open.value = false
    }
  } else if (e.key === 'Escape') {
    e.preventDefault()
    open.value = false
  }
}
</script>

<template>
  <span ref="rootRef" class="contents">
  <DropdownMenuRoot v-model:open="open">
    <DropdownMenuTrigger as-child :aria-label="triggerAriaLabel">
      <slot :selected="selected">
        <button
          type="button"
          class="flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text-strong) hover:bg-(--x-hover)"
        >
          <span>{{ selected?.label }}</span>
          <ChevronDown :size="14" class="text-(--x-text-2)" />
        </button>
      </slot>
    </DropdownMenuTrigger>
    <DropdownMenuPortal :to="portalTo">
      <DropdownMenuContent
        :align="align"
        :side-offset="6"
        :collision-padding="12"
        class="select-menu-content z-[85] max-h-[min(340px,70dvh)] min-w-[180px] max-w-[min(340px,calc(100vw-24px))] overflow-y-auto overflow-x-hidden rounded-(--x-radius-lg) border border-(--x-border-strong) bg-(--x-elevated) p-1.5 text-(--x-text) shadow-[0_20px_56px_rgba(0,0,0,0.62)] outline-none"
        :class="contentClass"
        @open-auto-focus="searchable && $event.preventDefault()"
      >
        <div v-if="searchable" class="sticky top-0 z-10 -m-1.5 mb-1 bg-(--x-elevated) p-1.5 pb-1">
          <input
            ref="searchInput"
            v-model="query"
            type="text"
            placeholder="검색"
            aria-label="검색"
            class="h-9 w-full rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) px-2.5 text-(length:--x-text-sm) text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-[rgba(253,203,29,0.55)]"
            @keydown="onSearchKeydown"
          >
        </div>
        <div
          v-if="searchable && filteredOptions.length === 0"
          class="px-2.5 py-3 text-center text-(length:--x-text-sm) text-(--x-text-3)"
        >
          검색 결과가 없어요
        </div>
        <DropdownMenuItem
          v-for="opt in filteredOptions"
          :key="opt.value"
          class="flex min-h-[36px] cursor-pointer items-center gap-2 break-keep rounded-(--x-radius-md) px-3 py-2 text-left text-(length:--x-text-sm) outline-none transition-colors data-[highlighted]:bg-(--x-hover) active:bg-(--x-border)"
          :class="opt.value === modelValue ? 'font-bold text-(--x-brand)' : 'text-(--x-text)'"
          @select="emit('update:modelValue', opt.value)"
        >
          <span class="flex h-4 w-4 shrink-0 items-center justify-center">
            <Check v-if="opt.value === modelValue" :size="14" class="text-(--x-brand)" />
          </span>
          <span class="min-w-0 flex-1">
            <span class="flex items-center gap-2">
              <span class="min-w-0 truncate whitespace-nowrap">{{ opt.label }}</span>
              <XChip
                v-if="opt.badge"
                class="px-1.5 py-px text-(length:--x-text-xs) font-normal text-(--x-text-2)"
              >{{ opt.badge }}</XChip>
            </span>
            <span v-if="opt.desc" class="mt-0.5 block break-keep text-(length:--x-text-xs) font-normal text-(--x-text-3)">{{ opt.desc }}</span>
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
  </span>
</template>

<style>
/* 화면 안 absolute 메뉴 폭 보호 (2026-12-12 Cha 스크린샷: 프로젝트 ⋯ 메뉴 세로 늘어짐).
   main.css @media(max-width:768px) `.screen *{max-width:100%!important}`는 absolute 메뉴를
   relative 래퍼(=트리거 버튼 44px) 폭으로 캡해 한국어 글자가 한 자씩 떨어진다.
   absolute 메뉴만 뷰포트 기준으로 풀어주고, 항목은 한 줄 고정. 인플로 메뉴(Vibe 명령 등)는 제외. */
.screen [role='menu'].absolute {
  max-width: min(340px, calc(100vw - 16px)) !important;
}
.screen [role='menu'].absolute [role^='menuitem'] {
  white-space: nowrap;
  word-break: keep-all;
}
/* 메뉴 열림 애니메이션 (Reka data-state) */
.select-menu-content[data-state='open'] {
  animation: select-menu-in 0.16s cubic-bezier(0.32, 0.72, 0, 1);
  transform-origin: var(--reka-dropdown-menu-content-transform-origin);
}
@keyframes select-menu-in {
  from { opacity: 0; transform: scale(0.96) translateY(-4px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .select-menu-content[data-state='open'] { animation: none; }
}
/* 트리거 포커스 링 (키보드 조작 시 위치 표시) */
button[aria-haspopup='menu']:focus-visible {
  outline: none !important;
  box-shadow: 0 0 0 2px var(--x-bg), 0 0 0 4px var(--x-brand) !important;
}
button[aria-haspopup='menu'][data-state='open'] {
  border-color: rgba(253, 203, 29, 0.55) !important;
}
</style>
