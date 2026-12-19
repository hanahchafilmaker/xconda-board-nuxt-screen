<!-- Blocking Board 왼쪽 아코디언 316px — 운영 구조: ✦촬영(카메라|렌즈·컷 무빙) / ➕오브젝트 추가(셀렉트 4개) /
     연출 검사(Scene·Shot·광원·180° 축선·시야 차단) / 목록·검증(오브젝트|검증|원문). 목업 상호작용만, 계산 로직 없음.
     @click은 루트 위임 1개. -->
<script setup>
import { Camera, Check, ChevronDown, ListTree, Plus, ShieldCheck, TriangleAlert } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = defineProps({
  device: { type: String, default: 'pc' },
  s: { type: Object, required: true },
})
const s = props.s
const ctl = props.device === 'mo' ? 'h-11' : 'h-8'
const chip = 'rounded-md border px-2 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)'
const chipOn = 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)'
const chipOff = 'border-(--x-border) bg-(--x-card-muted) text-(--x-text-3) hover:text-(--x-text)'
const sel = 'w-full rounded-md border border-(--x-border) bg-(--x-card-muted) px-2 text-(length:--x-text-xs) text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)'
const inp = 'w-full rounded-md border border-(--x-border) bg-(--x-card-muted) px-2 text-(length:--x-text-xs) text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)'
const lab = 'm-0 text-(length:--x-text-xs) font-semibold text-(--x-text-3)'

const sections = [
  { key: 'shoot', title: '✦ 촬영', icon: Camera },
  { key: 'add', title: '➕ 오브젝트 추가', icon: Plus },
  { key: 'check', title: '연출 검사', icon: ShieldCheck },
  { key: 'list', title: '목록 · 검증', icon: ListTree },
]
const lensOptions = [8, 14, 18, 24, 35, 50, 85, 135, 200, 300].map((n) => `${n}mm`)
const moves = ['고정', '팬', '틸트', '돌리 인', '돌리 아웃', '트래킹', '핸드헬드', '크레인']
const speeds = ['느림', '보통', '빠름', '달리기']
const addGroups = [
  { label: '장소 추가…', items: ['방', '거실', '주방', '화장실', '복도', '집무실', '식당', '교실', '병원실', '편의점', '동네 (넓은 골목길)', '궁궐 마당', '옥상', '주차장', '골목', '도로', '공원', '야외 공간', '강 (물)', '다리 (대교)', '폐창고 (버려진 창고)', '오피스텔', '기타 장소'] },
  { label: '벽·문·창 추가…', items: ['벽 (긴 막대)', '기둥 (사각)', '기둥 (원형)', '계단 (위층으로)', '실내문', '현관문', '유리문', '창문', '전면 유리창'] },
  { label: '소품 추가…', items: ['침대', '테이블', '의자', '소파', '책상', '책장', '옷장', '싱크대', 'TV', '모니터 (책상 위)', '전화기 (탁상형)', '냉장고', '세탁기', '에어컨 (벽걸이)', '스탠드 조명', '자동차', '승합차 (밴)', '가로등', '벤치', '나무', '삼각대', '헤드폰', '가족사진', '보고서·서류', '철제 캐비넷', '기타 소품'] },
  { label: '소품 락 추가…', items: ['카메라 케이스', '장비 케이스', '하네스 (배터리 벨트)', '개조 대형 손전등', '배터리 팩', '스마트 안경'] },
  { label: '사람·동물·크리처 추가…', items: ['남자 (1.75m)', '여자 (1.62m)', '어린이 (1.2m)', '노인 (1.6m)', '고양이', '까마귀', '인간형 크리처 (2.6m)', '사족 크리처 (비스트)', '날개 크리처 (비행)', '원혼 (검은 형체)'] },
]
const tree = [
  { group: '공간', items: [{ type: '방', name: '사무실' }] },
  { group: '인물', items: [{ type: '인물', name: '주인공' }, { type: '인물', name: '상대' }] },
  { group: '카메라', items: [{ type: '카메라', name: '카메라 1' }, { type: '카메라', name: '카메라 2' }] },
  { group: '소품', items: [{ type: '소품', name: '테이블' }, { type: '소품', name: '소파' }, { type: '소품', name: '책장' }] },
]
const results = [
  { label: 'Scene', desc: '장소·벽·문이 닫힌 공간입니다.', ok: true },
  { label: 'Shot', desc: '카메라 1이 두 인물을 모두 담습니다.', ok: true },
  { label: '광원', desc: '창가 광원이 인물 뒤에 있습니다.', ok: false },
  { label: '180° 축선', desc: '모든 카메라가 액션 라인의 같은 쪽에 있습니다.', ok: true },
  { label: '시야 차단', desc: '시야가 막힌 카메라가 없습니다.', ok: true },
]

function onClick(e) {
  const el = e.target.closest('[data-act]')
  if (!el) return
  e.stopPropagation()
  const a = el.dataset.act
  const v = el.dataset.val
  if (a === 'sec') s.openSec[v] = !s.openSec[v]
  else if (a === 'shoot-tab') s.shootTab = v
  else if (a === 'list-tab') s.listTab = v
  else if (a === 'camera') { s.camera = Number(v); s.selected = { type: '카메라', name: `카메라 ${v}` }; s.inspectorOpen = true }
  else if (a === 'camera-add') {
    const n = Math.max(...s.cameras) + 1
    s.cameras.push(n); s.camera = n
    s.selected = { type: '카메라', name: `카메라 ${n}` }; s.inspectorOpen = true
    toast.success(`카메라 ${n}을 추가했어요`)
  }
  else if (a === 'move') s.move = v
  else if (a === 'speed') s.speed = v
  else if (a === 'next-export') { s.exportOpen = true; s.step = 5 }
  else if (a === 'run-check') { s.checked = true; toast.success('연출 검사를 마쳤어요 — 경고 1건') }
  else if (a === 'select') {
    const [type, name] = v.split(':')
    s.selected = { type, name }; s.inspectorOpen = true
    if (type === '카메라') s.camera = Number(name.replace('카메라 ', '')) || s.camera
  }
}
function onChange(e) {
  const el = e.target.closest('[data-chg]')
  if (!el) return
  e.stopPropagation()
  if (el.dataset.chg === 'add' && el.value) {
    toast.success(`'${el.value}'을(를) 무대에 추가했어요`)
    el.value = ''
  }
}
</script>

<template>
  <div class="flex flex-col text-(length:--x-text-xs)" @click="onClick" @change="onChange">
    <section v-for="sec in sections" :key="sec.key" class="border-b border-(--x-border)">
      <button type="button" class="flex w-full items-center gap-2 px-3 text-(length:--x-text-sm) font-bold text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="device === 'mo' ? 'h-11' : 'h-9'" :aria-expanded="s.openSec[sec.key]" data-act="sec" :data-val="sec.key">
        <component :is="sec.icon" :size="14" class="text-(--x-brand)" />{{ sec.title }}
        <ChevronDown :size="14" class="ml-auto text-(--x-text-3) transition-transform" :class="s.openSec[sec.key] ? '' : '-rotate-90'" />
      </button>

      <!-- ✦ 촬영 -->
      <div v-if="sec.key === 'shoot' && s.openSec.shoot" class="px-3 pb-3">
        <div class="flex rounded-lg border border-(--x-border) bg-(--x-card-muted) p-0.5" role="tablist" aria-label="촬영 탭">
          <button v-for="t in [{ v: 'camera', label: '카메라' }, { v: 'lens', label: '렌즈 · 컷 무빙' }]" :key="t.v" type="button" role="tab" :aria-selected="s.shootTab === t.v" class="flex-1 rounded-sm px-2 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctl, s.shootTab === t.v ? 'bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:text-(--x-text)']" data-act="shoot-tab" :data-val="t.v">{{ t.label }}</button>
        </div>
        <template v-if="s.shootTab === 'camera'">
          <p :class="lab" class="mt-2.5">카메라 슬롯</p>
          <div class="mt-1.5 grid grid-cols-4 gap-1" role="radiogroup" aria-label="카메라 선택">
            <button v-for="n in s.cameras" :key="n" type="button" role="radio" :aria-checked="s.camera === n" class="flex items-center justify-center" :class="[chip, ctl, s.camera === n ? chipOn : chipOff]" data-act="camera" :data-val="n">{{ n }}</button>
            <button type="button" aria-label="카메라 추가" title="카메라 추가" class="flex items-center justify-center border-dashed" :class="[chip, ctl, chipOff]" data-act="camera-add"><Plus :size="13" /></button>
          </div>
          <p class="m-0 mt-2 leading-snug text-(--x-text-3)">카메라 {{ s.camera }} 선택됨 · 무대에서 끌어 위치를 옮겨요</p>
        </template>
        <template v-else>
          <div class="mt-2.5 flex items-center justify-between gap-2">
            <label for="bb-lens" :class="lab">렌즈</label>
            <select id="bb-lens" v-model="s.lens" class="w-28" :class="[sel, ctl]">
              <option v-for="l in lensOptions" :key="l">{{ l }}</option>
            </select>
          </div>
          <p :class="lab" class="mt-2.5">컷 무빙</p>
          <div class="mt-1.5 flex flex-wrap gap-1" role="radiogroup" aria-label="컷 무빙">
            <button v-for="m in moves" :key="m" type="button" role="radio" :aria-checked="s.move === m" :class="[chip, ctl, s.move === m ? chipOn : chipOff]" data-act="move" :data-val="m">{{ m }}</button>
          </div>
          <p :class="lab" class="mt-2.5">무빙 속도</p>
          <div class="mt-1.5 flex flex-wrap gap-1" role="radiogroup" aria-label="무빙 속도">
            <button v-for="sp in speeds" :key="sp" type="button" role="radio" :aria-checked="s.speed === sp" :class="[chip, ctl, s.speed === sp ? chipOn : chipOff]" data-act="speed" :data-val="sp">{{ sp }}</button>
          </div>
        </template>
      </div>

      <!-- ➕ 오브젝트 추가 -->
      <div v-else-if="sec.key === 'add' && s.openSec.add" class="flex flex-col gap-2 px-3 pb-3">
        <select v-for="g in addGroups" :key="g.label" :aria-label="g.label" :class="[sel, ctl]" data-chg="add">
          <option value="">＋ {{ g.label }}</option>
          <option v-for="item in g.items" :key="item" :value="item">{{ item }}</option>
        </select>
      </div>

      <!-- 연출 검사 -->
      <div v-else-if="sec.key === 'check' && s.openSec.check" class="px-3 pb-3">
        <label :class="lab" for="bb-scene-input">Scene</label>
        <input id="bb-scene-input" v-model="s.sceneInput" :class="[inp, ctl]" class="mt-1" placeholder="예: 사무실, 낮">
        <label :class="lab" for="bb-shot-input" class="mt-2 block">Shot</label>
        <input id="bb-shot-input" v-model="s.shotInput" :class="[inp, ctl]" class="mt-1" placeholder="예: 미디엄 투샷">
        <div class="mt-2 flex items-center gap-2">
          <span class="shrink-0 font-semibold text-(--x-text)">☀ 광원</span>
          <select v-model="s.sunDir" aria-label="광원 방향" class="min-w-0 flex-1" :class="[sel, ctl]">
            <option v-for="d in ['지정 안 함', '북', '북동', '동', '남동', '남', '남서', '서', '북서']" :key="d">{{ d }}</option>
          </select>
          <select v-model="s.sunTime" aria-label="시간대" class="w-20 shrink-0" :class="[sel, ctl]">
            <option v-for="t in ['주간', '석양', '밤', '흐림']" :key="t">{{ t }}</option>
          </select>
        </div>
        <div class="mt-2 flex flex-col gap-2">
          <label class="flex items-center gap-2"><input v-model="s.checkAxis" type="checkbox" class="h-4 w-4 accent-(--x-brand)">180° 축선 검사</label>
          <label class="flex items-center gap-2"><input v-model="s.checkSight" type="checkbox" class="h-4 w-4 accent-(--x-brand)">시야 차단 검사</label>
        </div>
        <button type="button" class="mt-2.5 w-full rounded-md border border-(--x-brand)/60 bg-(--x-brand)/10 font-bold text-(--x-brand) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="device === 'mo' ? 'h-11' : 'h-8'" data-act="run-check">검사 실행</button>
        <ul v-if="s.checked" class="m-0 mt-2.5 flex list-none flex-col gap-2 p-0" aria-label="검사 결과">
          <li v-for="r in results" :key="r.label" class="flex gap-2">
            <Check v-if="r.ok" :size="14" class="mt-0.5 shrink-0 text-(--x-success)" />
            <TriangleAlert v-else :size="14" class="mt-0.5 shrink-0 text-(--x-warning)" />
            <span class="min-w-0"><strong class="font-semibold text-(--x-text)">{{ r.label }}</strong><span class="block leading-snug text-(--x-text-3)">{{ r.desc }}</span></span>
          </li>
        </ul>
        <p v-else class="m-0 mt-2 text-(--x-text-3)">검사 실행을 누르면 결과가 여기에 나와요</p>
      </div>

      <!-- 목록 · 검증 -->
      <div v-else-if="sec.key === 'list' && s.openSec.list" class="px-3 pb-3">
        <div class="flex rounded-lg border border-(--x-border) bg-(--x-card-muted) p-0.5" role="tablist" aria-label="목록 탭">
          <button v-for="t in [{ v: 'objects', label: '오브젝트' }, { v: 'verify', label: '검증' }, { v: 'raw', label: '원문' }]" :key="t.v" type="button" role="tab" :aria-selected="s.listTab === t.v" class="flex-1 rounded-sm px-2 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctl, s.listTab === t.v ? 'bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:text-(--x-text)']" data-act="list-tab" :data-val="t.v">{{ t.label }}</button>
        </div>
        <div v-if="s.listTab === 'objects'" class="mt-2">
          <template v-for="g in tree" :key="g.group">
            <p class="m-0 mt-2 font-bold text-(--x-text-3) first:mt-0">{{ g.group }}</p>
            <button v-for="item in g.items" :key="item.name" type="button" class="flex w-full items-center gap-2 rounded-md px-2 text-left text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[ctl, s.selected.name === item.name ? 'bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'text-(--x-text) hover:bg-(--x-chip)']" data-act="select" :data-val="`${item.type}:${item.name}`">
              <span aria-hidden="true" class="text-(--x-text-3)">└</span>{{ item.name }}
            </button>
          </template>
        </div>
        <ul v-else-if="s.listTab === 'verify'" class="m-0 mt-2 flex list-none flex-col gap-2 p-0" aria-label="검증 결과">
          <li v-for="r in results" :key="r.label" class="flex gap-2">
            <Check v-if="r.ok" :size="14" class="mt-0.5 shrink-0 text-(--x-success)" />
            <TriangleAlert v-else :size="14" class="mt-0.5 shrink-0 text-(--x-warning)" />
            <span class="min-w-0"><strong class="font-semibold text-(--x-text)">{{ r.label }}</strong><span class="block leading-snug text-(--x-text-3)">{{ r.desc }}</span></span>
          </li>
        </ul>
        <pre v-else class="m-0 mt-2 overflow-x-auto rounded-md border border-(--x-border) bg-(--x-card-muted) p-2.5 font-mono text-(length:--x-text-xs) leading-relaxed text-(--x-text-soft)" aria-label="원문">{{ `{\n  "scene": "${s.sceneInput || '사무실, 낮'}",\n  "shot": "${s.shotInput || '미디엄 투샷'}",\n  "camera": ${s.camera},\n  "lens": "${s.lens}",\n  "move": "${s.move}"\n}` }}</pre>
      </div>
    </section>
    <!-- ④에서 ⑤ 내보내기 서랍으로 -->
    <div class="p-3">
      <button type="button" class="w-full rounded-full bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) shadow-[var(--x-shadow-pop)] hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="device === 'mo' ? 'h-11' : 'h-9'" data-act="next-export">다음 →</button>
    </div>
  </div>
</template>
