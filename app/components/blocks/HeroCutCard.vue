<!-- 공통 블록: 랜딩 히어로 공개 컷 카드 (01 PC/태블릿 캐러셀 + 모바일 히어로·컷 스트립).
     슬라이드 데이터·캐러셀·재생 라이트박스·프롬프트 복사는 여기서 한 곳으로 모으고,
     기기별 원본 클래스·문구 차이(PC 자동재생·동적 설명, 태블릿 고정 설명,
     모바일 섹션 헤더+스트립)는 device prop으로 원문 그대로 유지한다.
     모바일 섹션 헤더는 원문 마크업(span) 그대로 둔다 — ScreenSection(p)으로
     바꾸면 기준선 안티앨리어싱이 4px 달라져 픽셀 동일을 우선했다. -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Play } from '@lucide/vue'
import CardContent from '~/components/ui/card/CardContent.vue'
import hero0 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'
import still1 from '~/assets/img/1208/99a350d1c061e6026e116f75e7c93a15164f651a.webp'
import still2 from '~/assets/img/1208/140dad1b386b40821d359c9c9b679dba6affb8eb.webp'
import still3 from '~/assets/img/1208/a9680085997f8026930f94718d00afd099f6d694.webp'
import still4 from '~/assets/img/1208/7dec9d088a5406337ee1a69fba473e1136c14b55.webp'
import still5 from '~/assets/img/1208/43de9df10f32eba9d32cb5e93c18b1f9b234f2b5.webp'
import type { HeroCutSlide } from './types'

const props = defineProps<{
  device: 'pc' | 'ta' | 'mo'
}>()

const heroSlides: HeroCutSlide[] = [
  { img: hero0, alt: 'Division 0 장면', title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', desc: '어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서 불씨가 튀기 시작해 주황색 불덩이로 점점 커진다. 카메라는 손 높이에서 고정, 배경은 어둡고 불빛만 밝게.' },
  { img: still1, alt: '목구령 포도청 스틸', title: '목구령 포도청', sub: '조선 괴담 · 공식 공개 영상 중 한 컷' },
  { img: still2, alt: 'COLD SIGHT 스틸', title: 'COLD SIGHT', sub: '설원 SF · 공식 공개 영상 중 한 컷' },
  { img: still3, alt: 'Toy Farm 스틸', title: 'Toy Farm', sub: '펠트 스톱모션 · 공식 공개 영상 중 한 컷' },
  { img: still4, alt: '수묵 조선 액션 스틸', title: '수묵 조선 액션', sub: '수묵 액션 · 공식 공개 영상 중 한 컷' },
  { img: still5, alt: '이상한 나라의 이엘 스틸', title: '이상한 나라의 이엘', sub: '한강 야경 판타지 · 공식 공개 영상 중 한 컷' },
]
// 모바일 컷 스트립 (히어로 카드 아래 가로 스크롤, sub는 짧은 표기)
const cutSlides = [
  { img: still1, alt: '목구령 포도청 스틸', title: '목구령 포도청', sub: '조선 괴담' },
  { img: still2, alt: 'COLD SIGHT 스틸', title: 'COLD SIGHT', sub: '설원 SF' },
  { img: still3, alt: 'Toy Farm 스틸', title: 'Toy Farm', sub: '펠트 스톱모션' },
  { img: still4, alt: '수묵 조선 액션 스틸', title: '수묵 조선 액션', sub: '수묵 액션' },
  { img: still5, alt: '이상한 나라의 이엘 스틸', title: '이상한 나라의 이엘', sub: '한강 야경 판타지' },
]
const { emblaRef, selectedIndex, scrollSnaps, scrollTo, onDragPointerDown, onDragClickCapture } = useCutCarousel()
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
// selectedIndex는 캐러셀 스냅 범위 안이지만 타입상 undefined 가능 — 첫 컷으로 대체
const currentSlide = computed(() => heroSlides[selectedIndex.value] ?? heroSlides[0]!)
const playingCut = ref<{ title: string, sub: string, poster: string } | null>(null)
const heroCut = { title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', poster: hero0 }
const playCut = (slide: { title: string, sub: string, img: string }) => { playingCut.value = { title: slide.title, sub: slide.sub, poster: slide.img } }

// 태블릿 원문은 슬라이드와 무관하게 이 고정 설명·복사 문구를 쓴다.
const promptText = '어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서'
async function copyText(t: string) { try { await navigator.clipboard.writeText(t) } catch (e) {} }

// 히어로 자동 재생(PC만): 4초마다 다음 컷으로 슬라이드 (호버·포커스·reduced-motion에서는 멈춤)
const heroPaused = ref(false)
let heroTimer: ReturnType<typeof setInterval> | null = null
onMounted(() => {
  if (props.device !== 'pc') return
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  heroTimer = setInterval(() => {
    if (heroPaused.value || playingCut.value || !scrollSnaps.value.length) return
    scrollTo((selectedIndex.value + 1) % scrollSnaps.value.length)
  }, 4000)
})
onBeforeUnmount(() => { if (heroTimer) clearInterval(heroTimer) })
</script>

<template>
  <!-- 모바일: 섹션 헤더 + 히어로 카드 + 컷 스트립 + 인디케이터 -->
  <template v-if="device === 'mo'">
    <div class="mb-0 mt-8 flex items-baseline justify-between">
      <h2 class="text-base font-bold">Xconda로 만든 웹드라마</h2>
      <span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-3)">공개 컷</span>
    </div>
    <XCard class="mt-2.5 gap-0 overflow-hidden bg-(--x-card-muted) p-0 shadow-none">
      <div class="relative h-51.5 overflow-hidden rounded-none border-0"><XHitArea type="button" aria-label="Division 0 영상 재생" class="block h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><img :src="hero0" alt="Division 0 장면" class="h-full w-full object-cover" draggable="false" loading="eager" decoding="async"></XHitArea><XChip class="pointer-events-none absolute left-2.5 top-2.5 px-2 py-0.5 text-xs text-(--x-text)">방송급 웹드라마</XChip><XIconButton type="button" aria-label="Division 0 영상 재생" class="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><Play :size="20" /></XIconButton></div>
      <CardContent class="px-4 pb-3 pt-3">
        <strong class="text-(length:--x-text-sm)">Division 0</strong>
        <p class="mb-2.5 mt-0 text-(length:--x-text-sm) text-(--x-text-3)">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
        <XButton size="lg" variant="outline" class="w-full justify-center whitespace-nowrap text-(--x-text)" @click="playingCut = heroCut">▶&nbsp; 예시 보기</XButton>
      </CardContent>
    </XCard>
    <div ref="emblaRef" class="mt-3 overflow-hidden" @pointerdown="onDragPointerDown" @click.capture="onDragClickCapture">
      <div class="flex gap-2.5 pb-1">
        <XMenuItem v-for="slide in cutSlides" :key="slide.title" type="button" :aria-label="`${slide.title} 영상 재생`" class="w-37.5 shrink-0 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playCut(slide)">
          <img :src="slide.img" :alt="slide.alt" class="block h-(--x-h-83) w-full object-cover" draggable="false" loading="lazy" decoding="async">
          <p class="mb-0 mt-1.5 text-(length:--x-text-sm) font-bold">{{ slide.title }}</p>
          <p class="mb-0 mt-0.5 text-xs text-(--x-text-3)">{{ slide.sub }}</p>
        </XMenuItem>
        <a href="#mo-22" class="flex w-27.5 shrink-0 items-center justify-center whitespace-nowrap text-(length:--x-text-sm) text-(--x-text) no-underline">더 보기 →</a>
      </div>
    </div>
    <div class="mt-2 flex justify-center gap-2">
      <XIconButton v-for="(_, i) in scrollSnaps" :key="i" type="button" aria-label="슬라이드로 이동" class="flex h-6 items-center justify-center border-0 bg-transparent p-0" :class="i === selectedIndex ? 'w-8' : 'w-6'" @click="scrollTo(i)"><span class="block h-1.5 rounded-full transition-[width,background-color]" :class="i === selectedIndex ? 'w-4 bg-(--x-brand)' : 'w-1.5 bg-(--x-border-strong)'" /></XIconButton>
    </div>
  </template>

  <!-- PC/태블릿: 캐러셀 히어로 카드 -->
  <XCard v-else :class="device === 'pc' ? 'x-glow-card gap-0 py-0 overflow-hidden' : 'gap-2 overflow-hidden py-0'">
    <div class="relative" @mouseenter="device === 'pc' && (heroPaused = true)" @mouseleave="device === 'pc' && (heroPaused = false)" @focusin="device === 'pc' && (heroPaused = true)" @focusout="device === 'pc' && (heroPaused = false)">
      <div ref="emblaRef" class="overflow-hidden" @pointerdown="onDragPointerDown" @click.capture="onDragClickCapture">
        <div class="flex">
          <div v-for="(slide, i) in heroSlides" :key="slide.alt" class="min-w-0 flex-[0_0_100%]">
            <XIconButton type="button" :aria-label="`${slide.title} 영상 재생`" class="block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="playCut(slide)">
              <img :src="slide.img" :alt="slide.alt" :loading="i === 0 ? 'eager' : 'lazy'" :fetchpriority="i === 0 ? 'high' : 'auto'" decoding="async" :class="device === 'pc' ? 'x-kenburns h-62 w-full object-cover' : 'h-65 w-full object-cover'" draggable="false">
            </XIconButton>
          </div>
        </div>
      </div>
      <span class="pointer-events-none absolute top-3 left-3 rounded-sm bg-black/60 px-2 py-1 text-(length:--x-text-xs)">방송급 웹드라마</span>
      <XIconButton type="button" :aria-label="`${currentSlide.title} 영상 재생`" :class="device === 'pc' ? 'absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center x-play-pulse rounded-full bg-black/60 text-(length:--x-text-xl) leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)' : 'absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-(length:--x-text-xl) leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)'" @click="playCut(currentSlide)"><Play :size="22" /></XIconButton>
      <div v-if="device === 'pc'" class="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        <XIconButton v-for="(_, i) in scrollSnaps" :key="i" type="button" aria-label="슬라이드로 이동" class="flex h-6 items-center justify-center border-0 bg-transparent p-0" :class="i === selectedIndex ? 'w-8' : 'w-6'" @click="scrollTo(i)"><span class="block h-1.5 rounded-full transition-[width,background-color]" :class="i === selectedIndex ? 'w-4 bg-(--x-brand)' : 'w-1.5 bg-white/40'" /></XIconButton>
      </div>
      <div v-else class="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        <XIconButton v-for="(_, i) in scrollSnaps" :key="i" type="button" aria-label="슬라이드로 이동" class="h-1.5 rounded-full border-0 p-0 transition-[width,background-color]" :class="i === selectedIndex ? 'w-4 bg-(--x-brand)' : 'w-1.5 bg-white/40'" @click="scrollTo(i)" />
      </div>
    </div>
    <CardContent :class="device === 'pc' ? 'px-5 py-4' : 'p-4'">
      <div class="flex items-center gap-3">
        <p class="text-(length:--x-text-sm) font-medium">{{ currentSlide.title }}</p>
        <div class="flex-1" />
        <XButton size="sm" v-if="device === 'pc'" variant="outline" class="w-auto justify-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="playCut(currentSlide)"><Play :size="14" />예시 보기</XButton>
        <XButton size="sm" v-else variant="outline" class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="playCut(currentSlide)">예시 보기</XButton>
      </div>
      <p :class="device === 'pc' ? 'mt-0 text-(length:--x-text-xs) text-(--x-text-3)' : 'mt-1 text-(length:--x-text-xs) text-(--x-text-3)'">{{ currentSlide.sub }}</p>
      <p class="mt-2 text-(length:--x-text-xs) font-medium">이 컷의 설명</p>
      <p v-if="device === 'pc'" class="mt-1.5 line-clamp-2 min-h-(--x-h-42) text-(length:--x-text-xs) leading-relaxed">{{ currentSlide.desc || currentSlide.sub }}</p>
      <p v-else class="mt-2 text-(length:--x-text-xs) leading-relaxed">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서</p>
      <XButton size="sm" v-if="device === 'pc'" variant="outline" class="mt-2.5 w-auto whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="copyText(currentSlide.desc || currentSlide.sub)">프롬프트 복사</XButton>
      <XButton size="sm" v-else variant="outline" class="mt-2.5 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="copyText(promptText)">프롬프트 복사</XButton>
    </CardContent>
  </XCard>
  <PublicCutLightbox v-model="playingCut" />
</template>
