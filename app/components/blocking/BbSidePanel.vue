<!-- Blocking Board 왼쪽 사이드 아코디언 패널 (운영 구조 재현, 정적 목업).
     ✦ 촬영 / + 오브젝트 추가 / 연출 검사. 계산 로직 없음. -->
<script setup>
import { ref } from 'vue'
import { Camera, Check, ChevronDown, Plus, ShieldCheck, TriangleAlert } from '@lucide/vue'

const props = defineProps({
  device: { type: String, default: 'pc' },
  camera: { type: Number, default: 1 },
})
const emit = defineEmits(['update:camera'])

const touch = props.device === 'mo'
const ctlH = touch ? 'h-11' : 'h-7' // 운영 컨트롤 28px, 모바일 터치 44px 유지
const open = ref({ shoot: true, add: true, check: true })
const lens = ref('50mm')
const lensOptions = ['24mm', '35mm', '50mm', '85mm'].map((v) => ({ value: v, label: v === '35mm' ? '35mm (from shot size)' : v === '50mm' ? '50mm (default)' : v }))
const move = ref('돌리 인')
const moves = ['고정', '팬', '돌리 인', '트래킹']
const speed = ref('보통')
// 운영 bb-ui 속도 색 토큰
const speeds = [
  { label: '느림', color: 'var(--x-track-actor)' },
  { label: '보통', color: 'var(--x-track-camera)' },
  { label: '빠름', color: '#d4831a' },
  { label: '달리기', color: '#b8442b' },
]
const addItems = ['장소', '소품', '사람', '동물', '크리처', '벽', '문', '창']
const checks = [
  { label: 'Scene', desc: '장소·벽·문이 닫힌 공간입니다.', ok: true },
  { label: 'Shot', desc: '카메라 1이 두 인물을 모두 담습니다.', ok: true },
  { label: '광원', desc: '창가 광원이 인물 뒤에 있습니다.', ok: false },
  { label: '180° 축선', desc: '모든 카메라가 액션 라인의 같은 쪽에 있습니다.', ok: true },
  { label: '시야 차단', desc: '시야가 막힌 카메라가 없습니다.', ok: true },
  { label: '인물 간격', desc: '주인공과 상대 간격이 적당합니다.', ok: true },
]

function onCamKeydown(e) {
  const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1
    : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
  if (!dir) return
  e.preventDefault()
  const next = ((props.camera - 1 + dir + 4) % 4) + 1
  emit('update:camera', next)
  e.currentTarget.querySelectorAll('[role="radio"]')[next - 1]?.focus()
}
</script>

<template>
  <div class="flex flex-col text-[12px]">
    <!-- ✦ 촬영 -->
    <section class="border-b border-(--x-border)">
      <button type="button" class="flex w-full items-center gap-1.5 px-3 font-bold text-(--x-text)" :class="touch ? 'h-11 text-[13px]' : 'h-9 text-[13px]'" :aria-expanded="open.shoot" @click="open.shoot = !open.shoot">
        <Camera :size="14" class="text-(--x-brand)" /> 촬영
        <ChevronDown :size="14" class="ml-auto text-(--x-text-3) transition-transform" :class="open.shoot ? '' : '-rotate-90'" />
      </button>
      <div v-show="open.shoot" class="px-3 pb-3">
        <p class="m-0 text-[11px] text-(--x-text-3)">카메라 선택</p>
        <div class="mt-1.5 grid grid-cols-4 gap-1" role="radiogroup" aria-label="카메라 선택" @keydown="onCamKeydown">
          <button v-for="n in 4" :key="n" type="button" role="radio" :aria-checked="camera === n" :tabindex="camera === n ? 0 : -1" class="flex items-center justify-center rounded-md border text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, camera === n ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-3) hover:text-(--x-text)']" @click="emit('update:camera', n)">{{ n }}</button>
        </div>
        <button type="button" class="mt-1.5 flex w-full items-center justify-center gap-1 rounded-md border border-(--x-border) bg-transparent text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH"><Plus :size="13" /> 카메라</button>
        <div class="mt-2.5 flex items-center justify-between gap-2">
          <span class="text-[11px] text-(--x-text-3)">렌즈</span>
          <SelectMenu v-model="lens" aria-label="렌즈" :options="lensOptions">
            <template #default><button type="button" class="flex items-center gap-1 rounded-md border border-(--x-border) bg-(--x-card-muted) px-2 text-[12px] text-(--x-text)" :class="ctlH">{{ lens }} ▾</button></template>
          </SelectMenu>
        </div>
        <p class="m-0 mt-2.5 text-[11px] text-(--x-text-3)">컷 무빙</p>
        <div class="mt-1.5 flex flex-wrap gap-1" role="radiogroup" aria-label="컷 무빙">
          <button v-for="m in moves" :key="m" type="button" role="radio" :aria-checked="move === m" class="rounded-md border px-2 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, move === m ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-3) hover:text-(--x-text)']" @click="move = m">{{ m }}</button>
        </div>
        <p class="m-0 mt-2.5 text-[11px] text-(--x-text-3)">무빙 속도</p>
        <div class="mt-1.5 flex flex-wrap gap-1" role="radiogroup" aria-label="무빙 속도">
          <button v-for="s in speeds" :key="s.label" type="button" role="radio" :aria-checked="speed === s.label" class="flex items-center gap-1.5 rounded-md border px-2 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, speed === s.label ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-3) hover:text-(--x-text)']" @click="speed = s.label"><span class="h-2 w-2 rounded-full" :style="{ background: s.color }" />{{ s.label }}</button>
        </div>
      </div>
    </section>

    <!-- + 오브젝트 추가 -->
    <section class="border-b border-(--x-border)">
      <button type="button" class="flex w-full items-center gap-1.5 px-3 font-bold text-(--x-text)" :class="touch ? 'h-11 text-[13px]' : 'h-9 text-[13px]'" :aria-expanded="open.add" @click="open.add = !open.add">
        <Plus :size="14" class="text-(--x-brand)" /> 오브젝트 추가
        <ChevronDown :size="14" class="ml-auto text-(--x-text-3) transition-transform" :class="open.add ? '' : '-rotate-90'" />
      </button>
      <div v-show="open.add" class="grid grid-cols-2 gap-1 px-3 pb-3">
        <button v-for="item in addItems" :key="item" type="button" class="flex items-center gap-1 rounded-md border border-(--x-border) bg-(--x-card-muted) px-2 text-left text-[12px] text-(--x-text-soft) hover:border-(--x-border-strong) hover:bg-(--x-elevated) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH"><Plus :size="12" class="shrink-0 text-(--x-text-3)" />{{ item }}</button>
      </div>
    </section>

    <!-- 연출 검사 -->
    <section>
      <button type="button" class="flex w-full items-center gap-1.5 px-3 font-bold text-(--x-text)" :class="touch ? 'h-11 text-[13px]' : 'h-9 text-[13px]'" :aria-expanded="open.check" @click="open.check = !open.check">
        <ShieldCheck :size="14" class="text-(--x-brand)" /> 연출 검사
        <ChevronDown :size="14" class="ml-auto text-(--x-text-3) transition-transform" :class="open.check ? '' : '-rotate-90'" />
      </button>
      <ul v-show="open.check" class="m-0 flex list-none flex-col gap-2 px-3 pb-3">
        <li v-for="c in checks" :key="c.label" class="flex gap-1.5">
          <Check v-if="c.ok" :size="14" class="mt-0.5 shrink-0 text-(--x-success)" />
          <TriangleAlert v-else :size="14" class="mt-0.5 shrink-0 text-(--x-warning)" />
          <span class="min-w-0"><strong class="font-semibold text-(--x-text)">{{ c.label }}</strong><span class="block text-[11px] leading-snug text-(--x-text-3)">{{ c.desc }}</span></span>
        </li>
      </ul>
    </section>
  </div>
</template>
