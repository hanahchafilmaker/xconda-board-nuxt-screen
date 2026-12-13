<!-- Blocking Board 오른쪽 인스펙터 (운영 구조 재현, 정적 목업).
     Flex 연동 항목(컷 설명·카메라·인물 위치) 편집 + 확정, 선택 항목 속성, AI 단가 6종. -->
<script setup>
import { computed } from 'vue'
import { ArrowLeft, Check, Link2, Sparkles } from '@lucide/vue'
import { useFlexBlockingLink } from '~/composables/useFlexBlockingLink'
import { toast } from 'vue-sonner'

const props = defineProps({
  device: { type: String, default: 'pc' },
  camera: { type: Number, default: 1 },
  selected: { type: String, default: '카메라 1' },
})
const link = useFlexBlockingLink()
const touch = props.device === 'mo'
const ctlH = touch ? 'h-11' : 'h-7'
const flexHref = computed(() => props.device === 'ta' ? '#screen-ta-41' : props.device === 'mo' ? '#mo-41' : '#screen-41')

const cameraOptions = [
  '카메라 1 · 미디엄 투샷 · 아이레벨',
  '카메라 1 · 미디엄 · 아이레벨',
  '카메라 2 · 와이드 · 아이레벨',
  '카메라 2 · 와이드 · 하이앵글',
  '카메라 3 · 클로즈업 · 아이레벨',
  '카메라 4 · 클로즈업 · 아이레벨',
].map((v) => ({ value: v, label: v }))

// 확정 단가 6종 (운영 UI에 없는 위치라 인스펙터에 프로토타입 토큰으로 통일 배치)
const aiPrices = [
  { label: '장면 초안', price: '✦40' },
  { label: '사진+장면', price: '✦50' },
  { label: '이미지→공간', price: '✦15' },
  { label: '보드 프롬프트 변환', price: '✦25' },
  { label: '영상 프롬프트 묘사', price: '✦20' },
  { label: '스킬 영상 프롬프트', price: '✦30' },
]

function markEdited() {
  if (link.value.confirmed) link.value.confirmed = false
  link.value.sync = '수정됨 · 다시 확정 필요'
}
function confirmBlocking() {
  link.value.confirmed = true
  link.value.sync = '동기화됨'
}
</script>

<template>
  <div class="flex flex-col gap-3 p-3 text-[12px]">
    <p class="m-0 text-[12px] font-bold tracking-[0.12em] text-(--x-text-3)">INSPECTOR</p>

    <!-- Flex 연동 -->
    <section class="rounded-(--x-radius-md) border border-(--x-brand)/40 bg-(--x-brand)/5 p-2.5" aria-label="Flex 연동">
      <p class="m-0 flex flex-wrap items-center gap-1.5">
        <span class="flex items-center gap-1 rounded-full border border-(--x-brand) bg-(--x-brand)/10 px-2 py-0.5 text-[12px] font-bold text-(--x-brand)"><Link2 :size="11" />Flex CUT {{ link.cutNumber }} 연동됨</span>
        <span class="text-[12px] text-(--x-text-3)">{{ link.sync }}</span>
        <span v-if="link.confirmed" class="flex items-center gap-0.5 rounded-full bg-(--x-brand) px-2 py-0.5 text-[12px] font-bold text-black"><Check :size="11" />Blocking 확정</span>
      </p>
      <label class="mt-2.5 block text-[12px] text-(--x-text-3)">컷 설명</label>
      <textarea v-model="link.desc" rows="2" class="mt-1 w-full resize-none rounded-md border border-(--x-border) bg-(--x-panel) p-2 text-[12px] leading-snug text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @input="markEdited" />
      <label class="mt-2 block text-[12px] text-(--x-text-3)">카메라</label>
      <SelectMenu v-model="link.camera" aria-label="카메라" :options="cameraOptions" content-class="w-[260px]" @update:model-value="markEdited">
        <template #default><button type="button" class="mt-1 flex w-full items-center justify-between gap-1 rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-left text-[12px] text-(--x-text)" :class="ctlH"><span class="min-w-0 truncate">{{ link.camera }}</span><span class="shrink-0 text-(--x-text-3)">▾</span></button></template>
      </SelectMenu>
      <label class="mt-2 block text-[12px] text-(--x-text-3)">인물 위치</label>
      <input v-model="link.people" type="text" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[12px] text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" @input="markEdited">
      <button type="button" class="mt-2.5 flex w-full items-center justify-center gap-1 rounded-md border border-(--x-brand)/60 bg-(--x-brand)/15 text-[12px] font-bold text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="touch ? 'h-11' : 'h-9'" @click="confirmBlocking"><Check :size="14" />동선·카메라 확정</button>
      <a :href="flexHref" class="mt-1.5 flex w-full items-center justify-center gap-1 rounded-md border border-(--x-border) bg-transparent text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH"><ArrowLeft :size="13" />Flex Board로 돌아가기</a>
      <p class="m-0 mt-2 text-[12px] leading-snug text-(--x-text-3)">확정하면 Flex CUT 카드에 Blocking 확정 뱃지와 카메라·인물 위치가 표시됩니다.</p>
    </section>

    <!-- 선택 항목 속성 -->
    <section aria-label="선택 항목 속성">
      <p class="m-0 text-[13px] font-bold text-(--x-text)">{{ selected }}</p>
      <p class="m-0 mt-0.5 text-[12px] text-(--x-text-3)">미디엄 · 아이레벨</p>
      <div class="mt-2 grid grid-cols-2 gap-1.5">
        <label class="text-[12px] text-(--x-text-3)">위치 X<input type="text" value="3.2m" aria-label="위치 X" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[12px] text-(--x-text)" :class="ctlH"></label>
        <label class="text-[12px] text-(--x-text-3)">위치 Y<input type="text" value="1.8m" aria-label="위치 Y" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[12px] text-(--x-text)" :class="ctlH"></label>
        <label class="text-[12px] text-(--x-text-3)">회전<input type="text" value="-32°" aria-label="회전" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[12px] text-(--x-text)" :class="ctlH"></label>
        <label class="text-[12px] text-(--x-text-3)">크기<input type="text" value="100%" aria-label="크기" class="mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-[12px] text-(--x-text)" :class="ctlH"></label>
      </div>
    </section>

    <!-- AI 단가 -->
    <section class="border-t border-(--x-border) pt-3" aria-label="AI 제작 맡기기">
      <p class="m-0 flex items-center gap-1.5 text-[13px] font-bold text-(--x-text)"><Sparkles :size="13" class="text-(--x-brand)" />AI 제작 맡기기</p>
      <div class="mt-2 flex flex-col gap-1">
        <button v-for="item in aiPrices" :key="item.label" type="button" @click="toast(`${item.label} ${item.price} — AI 제작을 맡겼어요`)" class="flex items-center justify-between rounded-md border border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="touch ? 'h-11' : 'h-8'"><span>{{ item.label }}</span><span class="font-semibold text-(--x-brand)">{{ item.price }}</span></button>
      </div>
      <p class="m-0 mt-2 text-[12px] leading-snug text-(--x-text-3)">2027년 1월 31일부터 차감돼요. 그전까지는 무료예요</p>
      <p class="m-0 mt-1 text-[12px] leading-snug text-(--x-text-3)">실패하면 크레딧은 자동으로 돌아와요</p>
    </section>
  </div>
</template>
