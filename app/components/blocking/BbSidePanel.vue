<!-- Blocking Board 왼쪽 사이드 아코디언 패널 — 레포 hanahchafilmaker/xconda-board index.html sidePanel(촬영·오브젝트 추가 5종 select·연출 검사·광원) 그대로, 정적 목업.
     ✦ 촬영 / + 오브젝트 추가 / 연출 검사. 계산 로직 없음. -->
<script setup>
import { ref } from 'vue'
import { Camera, Check, ChevronDown, Plus, ShieldCheck, TriangleAlert } from '@lucide/vue'
import { toast } from 'vue-sonner'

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
  { label: '빠름', color: 'var(--x-warning)' },
  { label: '달리기', color: 'var(--x-error)' },
]
// 레포 sidePanel 실제 추가 메뉴 5종 (index.html select 옵션 그대로, 계산 로직 없음 — 선택 시 목업 토스트)
const addGroups = [
  { label: '＋ 장소 추가…', items: ['방', '거실', '주방', '화장실', '복도', '사무실', '집무실', '카페', '식당', '교실', '병원실', '편의점', '동네 (넓은 골목길)', '궁궐 마당', '옥상', '주차장', '골목', '도로', '공원', '숲', '야외 공간', '강 (물)', '다리 (대교)', '폐창고 (버려진 창고)', '무기보관실 (유물무기실)', '신설동역 (폐승강장)', '오피스텔', '회원제 살롱', '강동 철거촌', '기타 장소'] },
  { label: '＋ 벽·문·창 추가…', items: ['벽 (긴 막대)', '기둥 (사각)', '기둥 (원형)', '계단 (위층으로)', '실내문', '현관문', '유리문', '창문', '전면 유리창'] },
  { label: '＋ 소품 추가…', items: ['침대', '테이블', '의자', '소파', '책상', '책장', '옷장', '싱크대', 'TV', '모니터 (책상 위)', '전화기 (탁상형)', '냉장고', '세탁기', '에어컨 (벽걸이)', '스탠드 조명', '자동차', '승합차 (밴)', '가로등', '벤치', '나무', '폐가 (버려진 집)', '권총', '산탄총', '소총 (M4)', '기관단총 (MP5)', '방탄조끼', '캠코더', '삼각대', '금동대향로', '부적', '굿방울', '헤드폰', '가족사진', '보고서·서류', '철제 캐비넷', '녹슨 철문 (폐쇄구간)', '출입금지 테이프', '폐철로', '기타 소품'] },
  { label: '＋ 소품 락 추가…', items: ['카메라 케이스', '장비 케이스', '향로 케이스', '하네스 (배터리 벨트)', '개조 대형 손전등', '배터리 팩', '스마트 안경'] },
  { label: '＋ 사람·동물·크리처 추가…', items: ['남자 (1.75m)', '여자 (1.62m)', '어린이 (1.2m)', '노인 (1.6m)', '개', '고양이', '새', '까마귀', '말', '인간형 크리처 (2.6m)', '사족 크리처 (비스트)', '날개 크리처 (비행)', '이무기 (깡철이)', '삼두매 (머리 셋 매)', '원혼 (검은 형체)'] },
]
const sunDir = ref('지정 안 함')
const sunTime = ref('주간')
function onAddPick(e) {
  const v = e.target.value
  if (v) toast.success(`'${v}'을(를) 무대에 추가했어요`)
  e.target.value = ''
}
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
        <p class="m-0 text-[12px] text-(--x-text-3)">카메라 선택</p>
        <div class="mt-1.5 grid grid-cols-4 gap-1" role="radiogroup" aria-label="카메라 선택" @keydown="onCamKeydown">
          <button v-for="n in 4" :key="n" type="button" role="radio" :aria-checked="camera === n" :tabindex="camera === n ? 0 : -1" class="flex items-center justify-center rounded-md border text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, camera === n ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-3) hover:text-(--x-text)']" @click="emit('update:camera', n)">{{ n }}</button>
        </div>
        <button type="button" @click="toast.success('카메라를 추가했어요')" class="mt-1.5 flex w-full items-center justify-center gap-1 rounded-md border border-(--x-border) bg-transparent text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH"><Plus :size="13" /> 카메라</button>
        <div class="mt-2.5 flex items-center justify-between gap-2">
          <span class="text-[12px] text-(--x-text-3)">렌즈</span>
          <SelectMenu v-model="lens" aria-label="렌즈" :options="lensOptions">
            <template #default><button type="button" class="flex items-center gap-1 rounded-md border border-(--x-border) bg-(--x-card-muted) px-2 text-[12px] text-(--x-text)" :class="ctlH">{{ lens }} ▾</button></template>
          </SelectMenu>
        </div>
        <p class="m-0 mt-2.5 text-[12px] text-(--x-text-3)">컷 무빙</p>
        <div class="mt-1.5 flex flex-wrap gap-1" role="radiogroup" aria-label="컷 무빙">
          <button v-for="m in moves" :key="m" type="button" role="radio" :aria-checked="move === m" class="rounded-md border px-2 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctlH, move === m ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-3) hover:text-(--x-text)']" @click="move = m">{{ m }}</button>
        </div>
        <p class="m-0 mt-2.5 text-[12px] text-(--x-text-3)">무빙 속도</p>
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
      <div v-show="open.add" class="flex flex-col gap-1 px-3 pb-3">
        <select v-for="g in addGroups" :key="g.label" :aria-label="g.label" class="w-full rounded-md border border-(--x-border) bg-(--x-card-muted) px-2 text-[12px] text-(--x-text-soft) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctlH" @change="onAddPick">
          <option value="">{{ g.label }}</option>
          <option v-for="item in g.items" :key="item" :value="item">{{ item }}</option>
        </select>
      </div>
    </section>

    <!-- 연출 검사 -->
    <section>
      <button type="button" class="flex w-full items-center gap-1.5 px-3 font-bold text-(--x-text)" :class="touch ? 'h-11 text-[13px]' : 'h-9 text-[13px]'" :aria-expanded="open.check" @click="open.check = !open.check">
        <ShieldCheck :size="14" class="text-(--x-brand)" /> 연출 검사
        <ChevronDown :size="14" class="ml-auto text-(--x-text-3) transition-transform" :class="open.check ? '' : '-rotate-90'" />
      </button>
      <ul v-show="open.check" class="m-0 flex list-none flex-col gap-2 px-3 pb-3">
        <li class="flex items-center gap-1.5">
          <span class="shrink-0 font-semibold text-(--x-text)">☀ 광원</span>
          <select v-model="sunDir" aria-label="광원 방향" class="min-w-0 flex-1 rounded-md border border-(--x-border) bg-(--x-card-muted) px-1.5 text-[12px] text-(--x-text)" :class="ctlH">
            <option v-for="d in ['지정 안 함', '북', '북동', '동', '남동', '남', '남서', '서', '북서']" :key="d">{{ d }}</option>
          </select>
          <select v-model="sunTime" aria-label="광원 시간" class="shrink-0 rounded-md border border-(--x-border) bg-(--x-card-muted) px-1.5 text-[12px] text-(--x-text)" :class="ctlH">
            <option v-for="t in ['주간', '석양', '밤', '흐림']" :key="t">{{ t }}</option>
          </select>
        </li>
        <li v-for="c in checks" :key="c.label" class="flex gap-1.5">
          <Check v-if="c.ok" :size="14" class="mt-0.5 shrink-0 text-(--x-success)" />
          <TriangleAlert v-else :size="14" class="mt-0.5 shrink-0 text-(--x-warning)" />
          <span class="min-w-0"><strong class="font-semibold text-(--x-text)">{{ c.label }}</strong><span class="block text-[12px] leading-snug text-(--x-text-3)">{{ c.desc }}</span></span>
        </li>
      </ul>
    </section>
  </div>
</template>
