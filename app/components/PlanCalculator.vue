<!-- 요금 계산기 — 슬라이더(월 영상 길이) + 해상도 칩 → 필요 크레딧·추천 플랜 실시간 계산.
     단가: Seedance 2.5 480p 41cr/초 · 720p 92cr/초 · 1080p 226cr/초.
     플랜: 정책 확정값. 추천 = 필요 크레딧을 충족하는 가장 저렴한 플랜, Max 초과 시 Enterprise 상담.
     Nuxt UI 시험 도입: UCard·USlider·UButton (테마 토큰은 tailwind.css .dark --ui-* 오버라이드). -->
<script setup>
import { computed, ref, watch } from 'vue'

const recommended = defineModel('recommended', { type: String, default: '' })
// F6: cta=true면 추천 플랜 옆에 [플랜 시작하기] 주 버튼 — 화면의 유일한 강조 버튼
const props = defineProps({ cta: { type: Boolean, default: false } })

const seconds = ref(60)
const resolution = ref(720)

const rates = [
  { value: 480, label: '480p', rate: 41 },
  { value: 720, label: '720p', rate: 92 },
  { value: 1080, label: '1080p', rate: 226 },
]
const plans = [
  { name: 'Lite', price: 9900, credits: 2000 },
  { name: 'Plus', price: 24900, credits: 5100 },
  { name: 'Pro', price: 49900, credits: 10500 },
  { name: 'Studio', price: 99900, credits: 22500 },
  { name: 'Max', price: 199000, credits: 46800 },
]

const rate = computed(() => rates.find((r) => r.value === resolution.value).rate)
const needed = computed(() => seconds.value * rate.value)
const plan = computed(() => plans.find((p) => p.credits >= needed.value) || null)
const leftover = computed(() => (plan.value ? plan.value.credits - needed.value : null))
const fmt = (n) => n.toLocaleString('ko-KR')

watch(plan, (p) => { recommended.value = p ? p.name : 'Enterprise' }, { immediate: true })
</script>

<template>
  <UCard
    :ui="{ root: 'rounded-2xl bg-(--x-card-muted) ring-(--x-border) divide-(--x-border)', body: 'p-4 sm:p-4' }"
    class="text-(--x-text)"
  >
    <div class="flex items-baseline justify-between gap-3">
      <strong class="text-(length:--x-text-sm)">한 달에 만들 영상</strong>
      <span class="whitespace-nowrap text-(length:--x-text-sm)"><strong class="text-(length:--x-text-xl) text-(--x-brand)">{{ fmt(seconds) }}</strong> <span class="text-(--x-text-2)">초</span></span>
    </div>
    <USlider
      v-model="seconds"
      :min="0"
      :max="300"
      :step="1"
      size="lg"
      aria-label="한 달에 만들 영상 길이"
      class="mt-3"
      :ui="{ thumb: 'bg-(--x-brand) ring-black/20 shadow-[0_2px_8px_rgba(253,203,29,0.45)] focus-visible:ring-2 focus-visible:ring-(--x-brand)/60' }"
    />
    <div class="mt-1 flex justify-between text-(length:--x-text-xs) text-(--x-text-3)">
      <span>0초</span><span>300초</span>
    </div>

    <div class="mt-3 flex items-center gap-2">
      <span class="shrink-0 text-(length:--x-text-sm) text-(--x-text-2)">해상도</span>
      <div class="flex flex-1 gap-2" role="radiogroup" aria-label="해상도">
        <UButton
          v-for="r in rates"
          :key="r.value"
          type="button"
          role="radio"
          :aria-checked="resolution === r.value"
          block
          color="neutral"
          variant="outline"
          class="h-11 min-w-0 flex-1 flex-col gap-0 whitespace-nowrap rounded-(--x-radius-md) px-1 text-(length:--x-text-sm) leading-tight"
          :class="resolution === r.value ? 'border border-(--x-brand)/60 bg-(--x-brand)/10 font-bold text-(--x-brand) ring-(--x-brand)/60 hover:bg-(--x-brand)/15 active:bg-(--x-brand)/15' : 'bg-(--x-elevated) text-(--x-text-2) ring-(--x-border) hover:bg-(--x-chip) hover:text-(--x-text)'"
          @click="resolution = r.value"
        >
          {{ r.label }} <span class="text-(length:--x-text-xs) font-medium">초당 {{ r.rate }}cr</span>
        </UButton>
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
      <XButton as="a" :href="plan ? '#screen-21' : '#screen-46'" class="h-11 shrink-0 whitespace-nowrap px-6 font-bold">{{ plan ? `${plan.name} 시작하기` : 'Enterprise 상담 신청' }}</XButton>
    </div>
  </UCard>
</template>
