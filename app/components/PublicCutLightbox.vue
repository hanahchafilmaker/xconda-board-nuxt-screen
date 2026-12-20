<!-- 공개 컷 영상 라이트박스 — 홈 캐러셀 카드/예시 보기 클릭 시 샘플 영상을 재생한다.
     계약:
       <PublicCutLightbox v-model="playingCut" />
       playingCut: { title: string; sub?: string; poster?: string } | null (null=닫힘)
     열리면 ResultVideoPlayer(autoplay)로 바로 재생하고, Esc/배경 클릭/닫기 버튼으로 닫는다.
     포털은 셸(.service) 안에 넣어 service.vue의 i18n DOM 관찰 범위를 유지한다
     (.service가 없는 1208 뷰어에서는 body로 폴백). ReferenceLightbox와 같은 방식. -->
<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { X } from '@lucide/vue'
import ResultVideoPlayer from '~/components/ResultVideoPlayer.vue'

const props = defineProps({
  modelValue: { type: /** @type {import('vue').PropType<Record<string, any> | null>} */ (Object), default: null },
})
const emit = defineEmits(['update:modelValue'])

const teleportTarget = ref('body')
const dialogRef = ref(null)
let triggerEl = null
let savedBodyOverflow = ''
let scrollLocked = false

// 예시 프롬프트·레퍼런스 (Cha 2026-12-17): 영상 옆에 함께 보여준다
const PROMPTS = {
  'Division 0': '어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서 불씨가 튀기 시작해 주황색 불덩이로 점점 커진다. 카메라는 손 높이에서 고정, 배경은 어둡고 불빛만 밝게.',
  '목구령 포도청': '조선 시대 포도청 마당, 등불 아래 포졸들이 긴장한 얼굴로 어둠 속을 바라본다. 안개가 낮게 깔리고 카메라는 천천히 앞으로 이동한다.',
  'COLD SIGHT': '눈 덮인 설원 한가운데 홀로 선 탐험가, 차가운 바람에 옷자락이 흔들린다. 먼 지평선에서 희미한 빛이 깜빡인다.',
  'Toy Farm': '펠트로 만든 작은 농장, 장난감 동물들이 아침 햇살 아래 움직인다. 스톱모션 질감, 따뜻한 색감.',
  '수묵 조선 액션': '수묵화 질감의 조선 거리, 검객이 먹 번짐처럼 빠르게 스쳐 지나간다. 붓 터치가 살아 움직이는 액션.',
  '이상한 나라의 이엘': '한강 야경 위를 떠다니는 소녀, 도시 불빛이 강물에 반짝인다. 꿈결 같은 판타지 분위기.',
}
const promptText = computed(() => props.modelValue?.prompt || props.modelValue?.desc || PROMPTS[props.modelValue?.title] || '')
const refs = computed(() => props.modelValue?.refs || (props.modelValue?.poster
  ? [{ img: props.modelValue.poster, label: '@Image1', role: '장면' }]
  : []))
const copied = ref(false)
// 레퍼런스 썸네일을 누르면 크게 본다 (2026-12-20)
const zoomRef = ref(null)
watch(() => props.modelValue, () => { zoomRef.value = null })
async function copyPrompt() {
  try { await navigator.clipboard.writeText(promptText.value); copied.value = true; setTimeout(() => { copied.value = false }, 1600) } catch {}
}
function close() {
  emit('update:modelValue', null)
}

function onKeydown(e) {
  if (!props.modelValue) return
  if (e.key === 'Escape') {
    e.preventDefault()
    e.stopPropagation()
    if (zoomRef.value) { zoomRef.value = null; return }
    close()
  } else if (e.key === 'Tab') {
    // 포커스 트랩: 다이얼로그 안 컨트롤 사이에서만 순환한다.
    const focusables = [...(dialogRef.value?.querySelectorAll('button:not([disabled]), input:not([disabled])') ?? [])]
    if (!focusables.length) return
    const idx = focusables.indexOf(document.activeElement)
    const next = e.shiftKey
      ? focusables[idx <= 0 ? focusables.length - 1 : idx - 1]
      : focusables[idx === focusables.length - 1 ? 0 : idx + 1]
    e.preventDefault()
    next.focus()
  }
}

function lockScroll() {
  if (scrollLocked) return
  savedBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  scrollLocked = true
}
function unlockScroll() {
  if (!scrollLocked) return
  document.body.style.overflow = savedBodyOverflow
  scrollLocked = false
}

watch(() => props.modelValue, async (value, prev) => {
  if (value && !prev) {
    triggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null
    teleportTarget.value = document.querySelector('.service') ? '.service' : 'body'
    lockScroll()
    window.addEventListener('keydown', onKeydown, true)
    await nextTick()
    dialogRef.value?.focus()
  } else if (!value && prev) {
    unlockScroll()
    window.removeEventListener('keydown', onKeydown, true)
    const target = triggerEl
    triggerEl = null
    await nextTick()
    if (target && document.contains(target)) target.focus()
  }
})

onBeforeUnmount(() => {
  unlockScroll()
  window.removeEventListener('keydown', onKeydown, true)
})
</script>

<template>
  <Teleport :to="teleportTarget">
    <div
      v-if="modelValue"
      ref="dialogRef"
      role="dialog"
      aria-modal="true"
      :aria-label="`${modelValue.title} 영상 재생`"
      tabindex="-1"
      data-public-cut-lightbox
      class="x-fade-in fixed inset-0 z-[120] flex items-center justify-center bg-black/92 p-4 text-(--x-text) outline-none"
      @click.self="close"
    >
      <div class="max-h-[92dvh] w-full max-w-[1240px] overflow-y-auto">
        <div class="mb-3 flex items-start gap-3">
          <div class="min-w-0 flex-1">
            <p class="m-0 truncate text-(length:--x-text-base) font-bold">{{ modelValue.title }}</p>
            <p v-if="modelValue.sub" class="m-0 mt-0.5 truncate text-(length:--x-text-sm) text-(--x-text-3)">{{ modelValue.sub }}</p>
          </div>
          <button
            type="button"
            aria-label="닫기"
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-(--x-elevated)/90 text-(--x-text) transition hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            @click="close"
          >
            <X :size="18" />
          </button>
        </div>
        <div class="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <ResultVideoPlayer
            :key="modelValue.title"
            :poster="modelValue.poster || ''"
            :src="modelValue.video || ''"
            autoplay
            class="aspect-video w-full overflow-hidden rounded-(--x-radius-lg) border border-(--x-border)"
          />
          <aside class="rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-panel) p-5" aria-label="프롬프트와 레퍼런스">
            <p class="m-0 text-(length:--x-text-xs) font-bold tracking-wide text-(--x-text-3)">프롬프트</p>
            <p class="m-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text)">{{ promptText }}</p>
            <button type="button" class="mt-3 h-9 rounded-lg border border-(--x-border) px-3 text-(length:--x-text-sm) font-bold text-(--x-text)" @click="copyPrompt">{{ copied ? '복사됨' : '프롬프트 복사' }}</button>
            <p class="m-0 mt-5 text-(length:--x-text-xs) font-bold tracking-wide text-(--x-text-3)">레퍼런스</p>
            <div class="mt-2 flex flex-wrap gap-2">
              <figure v-for="r in refs" :key="r.label" class="m-0 w-[120px]">
                <button type="button" class="block w-full cursor-zoom-in rounded-lg p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :aria-label="`${r.label} 레퍼런스 크게 보기`" @click="zoomRef = r">
                  <img :src="r.img" :alt="`${r.label} ${r.role} 레퍼런스`" class="aspect-video w-full rounded-lg border border-(--x-border) object-cover transition hover:border-(--x-brand)">
                </button>
                <figcaption class="mt-1 text-(length:--x-text-xs) text-(--x-text-2)"><strong class="text-(--x-text)">{{ r.label }}</strong> · 역할 {{ r.role }}</figcaption>
              </figure>
            </div>
          </aside>
        </div>
      </div>
      <div
        v-if="zoomRef"
        class="x-fade-in absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/95 p-6"
        role="group"
        :aria-label="`${zoomRef.label} 레퍼런스 크게 보기`"
        @click.self="zoomRef = null"
      >
        <button
          type="button"
          aria-label="크게 보기 닫기"
          class="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-lg border border-(--x-border) bg-(--x-elevated)/90 text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
          @click="zoomRef = null"
        >
          <X :size="18" />
        </button>
        <img :src="zoomRef.img" :alt="`${zoomRef.label} ${zoomRef.role} 레퍼런스`" class="max-h-[80dvh] max-w-full rounded-(--x-radius-lg) border border-(--x-border) object-contain" @click="zoomRef = null">
        <p class="m-0 text-(length:--x-text-sm) text-(--x-text-2)"><strong class="text-(--x-text)">{{ zoomRef.label }}</strong> · 역할 {{ zoomRef.role }}</p>
      </div>
    </div>
  </Teleport>
</template>
