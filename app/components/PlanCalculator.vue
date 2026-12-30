<!-- 요금 계산기 — 슬라이더(월 영상 길이) + 해상도 칩 → 필요 크레딧·추천 플랜 실시간 계산.
     단가·플랜: app/data/pricing.ts 정본 (VIDEO_RATES · PRICING_PLANS). 추천 = 필요 크레딧을 충족하는 가장 저렴한 플랜, Max 초과 시 Enterprise 상담.
     슬라이더는 Reka(shadcn-vue 바탕) Slider. 카드·버튼은 토큰 클래스 (Nuxt UI 제거 2026-12-21). -->
<script setup>
import { computed, ref, watch } from 'vue'
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from 'reka-ui'
import { PRICING_PLANS, VIDEO_RATES } from '~/data/pricing'

const recommended = defineModel('recommended', { type: String, default: '' })
// F6: cta=true면 추천 플랜 옆에 [플랜 시작하기] 주 버튼 — 화면의 유일한 강조 버튼
const props = defineProps({ cta: { type: Boolean, default: false } })

const seconds = ref(60)
const sliderValue = computed({ get: () => [seconds.value], set: (v) => { seconds.value = v[0] } })
const resolution = ref(720)

// 단가·플랜은 정본(app/data/pricing.ts)에서 가져온다
const rates = [
  { value: 480, label: '480p', rate: VIDEO_RATES.p480 },
  { value: 720, label: '720p', rate: VIDEO_RATES.p720 },
  { value: 1080, label: '1080p', rate: VIDEO_RATES.p1080 },
]
const plans = PRICING_PLANS

const rate = computed(() => rates.find((r) => r.value === resolution.value).rate)
const needed = computed(() => seconds.value * rate.value)
const plan = computed(() => plans.find((p) => p.credits >= needed.value) || null)
const leftover = computed(() => (plan.value ? plan.value.credits - needed.value : null))
const fmt = (n) => n.toLocaleString('ko-KR')

watch(plan, (p) => { recommended.value = p ? p.name : 'Enterprise' }, { immediate: true })
</script>

<template>
  <div class="overflow-hidden rounded-2xl bg-(--x-card-muted) text-(--x-text) ring ring-(--x-border)">
    <div class="p-4">
    <div class="flex items-baseline justify-between gap-3">
      <strong class="text-(length:--x-text-sm)">한 달에 만들 영상</strong>
      <span class="whitespace-nowrap text-(length:--x-text-sm)"><strong class="text-(length:--x-text-xl) text-(--x-brand)">{{ fmt(seconds) }}</strong> <span class="text-(--x-text-2)">초</span></span>
    </div>
    <SliderRoot
      v-model="sliderValue"
      :min="0"
      :max="300"
      :step="1"
      class="relative mt-3 flex w-full touch-none select-none items-center"
    >
      <SliderTrack class="relative h-(--x-h-9) grow overflow-hidden rounded-full bg-(--x-hover)">
        <SliderRange class="absolute h-full rounded-full bg-(--x-brand)" />
      </SliderTrack>
      <SliderThumb
        aria-label="한 달에 만들 영상 길이"
        class="block size-4.5 rounded-full bg-(--x-brand) shadow-[0_2px_8px_color-mix(in_srgb,var(--x-brand)_45%,transparent)] ring-2 ring-black/20 outline-(--x-brand)/25 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:ring-(--x-brand)/60"
      />
    </SliderRoot>
    <div class="mt-1 flex justify-between text-(length:--x-text-xs) text-(--x-text-3)">
      <span>0초</span><span>300초</span>
    </div>

    <div class="mt-3 flex items-center gap-2">
      <span class="shrink-0 text-(length:--x-text-sm) text-(--x-text-2)">해상도</span>
      <div class="flex flex-1 gap-2" role="radiogroup" aria-label="해상도">
        <XMenuItem
          v-for="r in rates"
          :key="r.value"
          type="button"
          role="radio"
          :aria-checked="resolution === r.value"
          class="inline-flex h-11 w-full min-w-0 flex-1 flex-col items-center justify-center gap-0 whitespace-nowrap rounded-(--x-radius-md) px-1 py-1.5 text-(length:--x-text-sm) leading-tight ring ring-inset transition-colors focus-visible:outline-3 focus-visible:outline-(--x-brand)/25"
          :class="resolution === r.value ? 'border border-(--x-brand)/60 bg-(--x-brand)/10 font-bold text-(--x-brand) ring-(--x-brand)/60 hover:bg-(--x-brand)/15 active:bg-(--x-brand)/15' : 'bg-(--x-elevated) font-medium text-(--x-text-2) ring-(--x-border) hover:bg-(--x-chip) hover:text-(--x-text)'"
          @click="resolution = r.value"
        >
          {{ r.label }} <span class="text-(length:--x-text-xs) font-medium">초당 {{ r.rate }}cr</span>
        </XMenuItem>
      </div>
    </div>

    <div class="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-(--x-border) pt-3.5">
      <div>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">필요 크레딧</p>
        <p class="text-(length:--x-text-base) font-bold">{{ fmt(needed) }}<span class="text-(length:--x-text-xs) font-normal text-(--x-text-2)"> cr</span></p>
      </div>
      <div>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">추천 플랜</p>
        <p class="text-(length:--x-text-base) font-bold text-(--x-brand)">{{ plan ? plan.name : 'Enterprise 상담' }}</p>
      </div>
      <div>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">월 요금</p>
        <p v-if="plan" class="text-(length:--x-text-base) font-bold">₩{{ fmt(plan.price) }}</p>
        <p v-else class="text-(length:--x-text-base) font-bold">상담 후 안내</p>
      </div>
      <div>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">남는 크레딧</p>
        <p v-if="plan" class="text-(length:--x-text-base) font-bold">{{ fmt(leftover) }}<span class="text-(length:--x-text-xs) font-normal text-(--x-text-2)"> cr</span></p>
        <p v-else class="text-(length:--x-text-base) font-bold text-(--x-text-2)">—</p>
      </div>
    </div>
    <div v-if="props.cta" class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-(--x-border) pt-4">
      <p class="x-aux">{{ plan ? `${plan.name}면 한 달 ${fmt(seconds)}초를 만들고 ${fmt(leftover)} 크레딧이 남아요` : '필요한 양이 Max보다 많아요. 상담으로 맞춰 드려요' }}</p>
      <XButton size="lg" as="a" :href="plan ? '#screen-21' : '#screen-46'" class="shrink-0 whitespace-nowrap px-6 font-bold">{{ plan ? `${plan.name} 시작하기` : 'Enterprise 상담 신청' }}</XButton>
    </div>
    </div>
  </div>
</template>
