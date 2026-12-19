<!-- Blocking Board 인스펙터 — 무대 오른쪽 위 300px 플로팅(모바일은 무대 아래 쌓기).
     선택 대상별(인물/카메라/소품/방) 필드 + 닫기 + AI 단가 6종 유지. 목업만, @click 위임 1개. -->
<script setup>
import { Sparkles, X } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = defineProps({
  device: { type: String, default: 'pc' },
  s: { type: Object, required: true },
})
const s = props.s
const ctl = props.device === 'mo' ? 'h-11' : 'h-8'
const inp = 'mt-1 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-2 text-(length:--x-text-xs) text-(--x-text) outline-none focus:border-(--x-brand)'
const lab = 'text-(length:--x-text-xs) text-(--x-text-3)'

// AI 제작 일괄 차감(처음 100·재생성 50)에 포함
const aiPrices = [
  { label: '장면 초안', price: '포함' },
  { label: '사진+장면', price: '포함' },
  { label: '이미지→공간', price: '포함' },
  { label: '보드 프롬프트 변환', price: '포함' },
  { label: '영상 프롬프트 묘사', price: '포함' },
  { label: '스킬 영상 프롬프트', price: '포함' },
]
const lensOptions = [8, 14, 18, 24, 35, 50, 85, 135, 200, 300].map((n) => `${n}mm`)

function onClick(e) {
  const el = e.target.closest('[data-act]')
  if (!el) return
  e.stopPropagation()
  const a = el.dataset.act
  if (a === 'close') s.inspectorOpen = false
  else if (a === 'price') toast(`${el.dataset.val} — AI 제작을 맡겼어요`)
  else if (a === 'dup') toast.success(`'${s.selected.name}'을(를) 복제했어요`)
  else if (a === 'del') { toast.success(`'${s.selected.name}'을(를) 삭제했어요`); s.inspectorOpen = false }
}
</script>

<template>
  <div class="flex flex-col gap-3 p-3 text-(length:--x-text-xs)" @click="onClick">
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0">
        <span class="rounded-full border border-(--x-brand)/50 bg-(--x-brand)/10 px-2 py-0.5 font-bold text-(--x-brand)">{{ s.selected.type }}</span>
        <p class="m-0 mt-1.5 truncate text-(length:--x-text-sm) font-bold text-(--x-text)">{{ s.selected.name }}</p>
      </div>
      <button type="button" aria-label="인스펙터 닫기" class="flex shrink-0 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="device === 'mo' ? 'h-11 w-11' : 'h-7 w-7'" data-act="close"><X :size="14" /></button>
    </div>

    <!-- 인물 -->
    <div v-if="s.selected.type === '인물'" class="grid grid-cols-2 gap-2">
      <label :class="lab" class="col-span-2">이름<input :value="s.selected.name" aria-label="인물 이름" :class="[inp, ctl]"></label>
      <label :class="lab">역할
        <select aria-label="역할" :class="[inp, ctl]"><option>주연</option><option>조연</option><option>단역</option></select>
      </label>
      <label :class="lab">키<input value="1.75m" aria-label="키" :class="[inp, ctl]"></label>
      <label :class="lab">위치 X<input value="2.4m" aria-label="위치 X" :class="[inp, ctl]"></label>
      <label :class="lab">위치 Y<input value="3.1m" aria-label="위치 Y" :class="[inp, ctl]"></label>
      <label :class="lab">바라보는 방향<input value="45°" aria-label="바라보는 방향" :class="[inp, ctl]"></label>
      <label :class="lab">동선 속도
        <select aria-label="동선 속도" :class="[inp, ctl]"><option>느림</option><option selected>보통</option><option>빠름</option></select>
      </label>
      <label :class="lab" class="col-span-2">동선 메모<input value="테이블 쪽으로 걸어감" aria-label="동선 메모" :class="[inp, ctl]"></label>
    </div>

    <!-- 카메라 -->
    <div v-else-if="s.selected.type === '카메라'" class="grid grid-cols-2 gap-2">
      <label :class="lab" class="col-span-2">이름<input :value="s.selected.name" aria-label="카메라 이름" :class="[inp, ctl]"></label>
      <label :class="lab">렌즈
        <select v-model="s.lens" aria-label="렌즈" :class="[inp, ctl]"><option v-for="l in lensOptions" :key="l">{{ l }}</option></select>
      </label>
      <label :class="lab">샷 사이즈
        <select aria-label="샷 사이즈" :class="[inp, ctl]"><option>와이드</option><option selected>미디엄 투샷</option><option>미디엄</option><option>클로즈업</option></select>
      </label>
      <label :class="lab">높이<input value="1.6m" aria-label="카메라 높이" :class="[inp, ctl]"></label>
      <label :class="lab">각도<input value="아이레벨" aria-label="카메라 각도" :class="[inp, ctl]"></label>
      <label :class="lab">위치 X<input value="6.8m" aria-label="위치 X" :class="[inp, ctl]"></label>
      <label :class="lab">위치 Y<input value="5.2m" aria-label="위치 Y" :class="[inp, ctl]"></label>
      <label :class="lab" class="col-span-2">컷 무빙
        <select v-model="s.move" aria-label="컷 무빙" :class="[inp, ctl]"><option v-for="m in ['고정', '팬', '틸트', '돌리 인', '돌리 아웃', '트래킹', '핸드헬드']" :key="m">{{ m }}</option></select>
      </label>
    </div>

    <!-- 소품 -->
    <div v-else-if="s.selected.type === '소품'" class="grid grid-cols-2 gap-2">
      <label :class="lab" class="col-span-2">이름<input :value="s.selected.name" aria-label="소품 이름" :class="[inp, ctl]"></label>
      <label :class="lab">위치 X<input value="4.0m" aria-label="위치 X" :class="[inp, ctl]"></label>
      <label :class="lab">위치 Y<input value="3.0m" aria-label="위치 Y" :class="[inp, ctl]"></label>
      <label :class="lab">회전<input value="0°" aria-label="회전" :class="[inp, ctl]"></label>
      <label :class="lab">크기<input value="100%" aria-label="크기" :class="[inp, ctl]"></label>
      <label class="col-span-2 flex items-center gap-2 text-(--x-text)"><input type="checkbox" class="h-4 w-4 accent-(--x-brand)">위치 고정 (동선 검사에서 장애물로 취급)</label>
    </div>

    <!-- 방 -->
    <div v-else class="grid grid-cols-2 gap-2">
      <label :class="lab" class="col-span-2">공간 이름<input v-model="s.projectName" aria-label="공간 이름" :class="[inp, ctl]"></label>
      <label :class="lab">가로 (m)<input v-model.number="s.roomW" type="number" min="1" aria-label="가로" :class="[inp, ctl]"></label>
      <label :class="lab">세로 (m)<input v-model.number="s.roomD" type="number" min="1" aria-label="세로" :class="[inp, ctl]"></label>
      <label :class="lab">천장 높이 (m)<input v-model.number="s.roomH" type="number" min="1" step="0.1" aria-label="천장 높이" :class="[inp, ctl]"></label>
      <label :class="lab">문 · 창<input value="문 1 · 창 2" aria-label="문과 창" :class="[inp, ctl]"></label>
    </div>

    <div class="flex gap-2">
      <button type="button" class="flex-1 rounded-md border border-(--x-border) bg-transparent text-(length:--x-text-xs) text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="dup">복제</button>
      <button type="button" class="flex-1 rounded-md border border-(--x-border) bg-transparent text-(length:--x-text-xs) text-(--x-error-soft) hover:bg-(--x-error-bg) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="del">삭제</button>
    </div>

    <!-- AI 단가 유지 -->
    <section class="border-t border-(--x-border) pt-3" aria-label="AI 제작 맡기기 단가">
      <p class="m-0 flex items-center gap-2 text-(length:--x-text-sm) font-bold text-(--x-text)"><Sparkles :size="13" class="text-(--x-brand)" />AI 제작 맡기기</p>
      <div class="mt-2 grid grid-cols-2 gap-1">
        <button v-for="item in aiPrices" :key="item.label" type="button" class="flex items-center justify-between gap-1 rounded-md border border-(--x-border) bg-transparent px-2 text-left text-(length:--x-text-xs) text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="device === 'mo' ? 'h-11' : 'h-8'" data-act="price" :data-val="`${item.label} ${item.price}`"><span class="min-w-0 truncate">{{ item.label }}</span><span class="shrink-0 font-semibold text-(--x-brand)">{{ item.price }}</span></button>
      </div>
    </section>
  </div>
</template>
