<!-- Blocking Board 무대 — 운영 구조: 상단 툴바(기본 탐색·시점·변형·도면/무대·추가·스냅/동선/시야/보기·기타 도구),
     오른쪽 위 도구(스냅샷·되돌리기·다시하기·태그·카메라 PiP | 설정), 중앙 2D 평면도 목업(방·벽·문·창·인물·카메라·소품·이름표·동선·시야 부채꼴), 카메라 미리보기 PiP,
     확대/축소/맞춤, 노란 다음 → 플로팅, 인스펙터 300px 플로팅. 목업만, @click 위임 1개. -->
<script setup>
import { Camera, Download, Eraser, Eye, Hand, Image, Magnet, MousePointer2, Move, MoveVertical, Paintbrush, Plus, Redo2, RotateCw, Route, Ruler, Scaling, Settings, Tag, Undo2, User, Video, ZoomIn, ZoomOut, Maximize } from '@lucide/vue'
import { toast } from 'vue-sonner'
import BbInspector from './BbInspector.vue'

const props = defineProps({
  device: { type: String, default: 'pc' },
  s: { type: Object, required: true },
})
const s = props.s
const ctl = props.device === 'mo' ? 'h-11' : 'h-8'
const group = 'flex shrink-0 items-center gap-0.5 rounded-md border border-(--x-border) bg-(--x-card-muted) p-0.5'
const btn = 'flex items-center gap-1 rounded px-2 text-[12px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)'
const on = 'bg-(--x-brand)/15 font-bold text-(--x-brand)'
const off = 'text-(--x-text-3) hover:text-(--x-text)'

const transforms = [
  { label: '이동', icon: Move }, { label: '회전', icon: RotateCw }, { label: '크기', icon: Scaling },
]
const extras = [
  { label: '밀당', icon: MoveVertical }, { label: '페인트', icon: Paintbrush },
  { label: '줄자', icon: Ruler }, { label: '지우개', icon: Eraser },
]
const adds = [
  { label: '공간', icon: Plus }, { label: '소품 추가', icon: Plus },
  { label: '카메라 추가', icon: Camera }, { label: '인물 추가', icon: User },
  { label: '배경 사진', icon: Image },
]
const viewOpts = [
  { v: '2d', label: '도면' }, { v: '3d', label: '무대' }, { v: 'split', label: '분할' },
]
const rightTools = [
  { act: 'snapshot', label: '스냅샷', icon: Download },
  { act: 'undo', label: '되돌리기', icon: Undo2 },
  { act: 'redo', label: '다시 하기', icon: Redo2 },
  { act: 'tag', label: '태그', icon: Tag },
  { act: 'pip', label: '카메라 미리보기', icon: Video },
  { act: 'settings', label: '설정', icon: Settings },
]
// 선택 하이라이트 좌표 (평면도 목업 고정 배치)
const spots = {
  '주인공': [180, 300], '상대': [330, 190], '카메라 1': [520, 330], '카메라 2': [120, 110],
  '테이블': [320, 240], '소파': [140, 180], '책장': [530, 140], '사무실': [320, 210],
}

function select(type, name) {
  s.selected = { type, name }
  s.inspectorOpen = true
  if (type === '카메라') s.camera = Number(name.replace('카메라 ', '')) || s.camera
}
function onClick(e) {
  const el = e.target.closest('[data-act]')
  if (!el) return
  e.stopPropagation()
  const a = el.dataset.act
  const v = el.dataset.val
  if (a === 'tool') s.tool = v
  else if (a === 'fit') s.fit = v
  else if (a === 'transform') s.transform = v
  else if (a === 'view') s.stageView = v
  else if (a === 'extra') s.extra = s.extra === v ? '' : v
  else if (a === 'toggle') s.toggles[v] = !s.toggles[v]
  else if (a === 'select') { const [type, name] = v.split(':'); select(type, name) }
  else if (a === 'add') {
    if (v === '카메라 추가') {
      const n = Math.max(...s.cameras) + 1
      s.cameras.push(n); select('카메라', `카메라 ${n}`); toast.success(`카메라 ${n}을 추가했어요`)
    }
    else if (v === '인물 추가') { select('인물', '주인공'); toast.success('인물을 무대에 추가했어요') }
    else if (v === '소품 추가') { select('소품', '테이블'); toast.success('소품을 무대에 추가했어요') }
    else if (v === '공간') { select('방', '사무실'); toast('공간 설정을 인스펙터에서 바꿔요') }
    else toast('배경 사진 — 목업이라 파일은 열지 않아요')
  }
  else if (a === 'snapshot') toast.success('스냅샷 저장 — 목업이라 파일은 만들지 않아요')
  else if (a === 'undo') toast('되돌렸어요')
  else if (a === 'redo') toast('다시 했어요')
  else if (a === 'tag') { s.toggles.labels = !s.toggles.labels; toast(s.toggles.labels ? '이름표를 켰어요' : '이름표를 껐어요') }
  else if (a === 'pip') s.pip = !s.pip
  else if (a === 'settings') { select('방', '사무실'); toast('공간 설정을 열었어요') }
  else if (a === 'zoom') s.zoom = Math.min(200, Math.max(50, s.zoom + Number(v)))
  else if (a === 'zoom-fit') s.zoom = 100
  else if (a === 'next') { s.exportOpen = true; s.step = 5 }
}
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col" @click="onClick">
    <!-- 상단 툴바 -->
    <div class="flex shrink-0 flex-wrap items-center gap-1.5 px-2.5 py-2" aria-label="무대 툴바">
      <div :class="group" role="radiogroup" aria-label="기본 도구">
        <button type="button" role="radio" :aria-checked="s.tool === '기본 탐색'" :class="[btn, ctl, s.tool === '기본 탐색' ? on : off]" data-act="tool" data-val="기본 탐색"><MousePointer2 :size="13" />기본</button>
        <button type="button" role="radio" :aria-checked="s.tool === '탐색'" :class="[btn, ctl, s.tool === '탐색' ? on : off]" data-act="tool" data-val="탐색"><Hand :size="13" />탐색</button>
      </div>
      <div :class="group" role="radiogroup" aria-label="시점">
        <span class="px-1 text-[12px] text-(--x-text-3)">태그 · 시점</span>
        <button v-for="f in ['전체', '선택']" :key="f" type="button" role="radio" :aria-checked="s.fit === f" :class="[btn, ctl, s.fit === f ? on : off]" data-act="fit" :data-val="f">{{ f }}</button>
      </div>
      <div :class="group" role="radiogroup" aria-label="변형">
        <button v-for="t in transforms" :key="t.label" type="button" role="radio" :aria-checked="s.transform === t.label" :class="[btn, ctl, s.transform === t.label ? on : off]" data-act="transform" :data-val="t.label"><component :is="t.icon" :size="13" />{{ t.label }}</button>
      </div>
      <div :class="group" role="radiogroup" aria-label="도면 무대 전환">
        <button v-for="o in viewOpts" :key="o.v" type="button" role="radio" :aria-checked="s.stageView === o.v" :class="[btn, ctl, s.stageView === o.v ? on : off]" data-act="view" :data-val="o.v">{{ o.label }}</button>
      </div>
      <div :class="group" aria-label="추가">
        <button v-for="a in adds" :key="a.label" type="button" :class="[btn, ctl, off]" data-act="add" :data-val="a.label"><component :is="a.icon" :size="13" />{{ a.label }}</button>
      </div>
      <div :class="group" aria-label="보기 토글">
        <button type="button" :aria-pressed="s.toggles.snap" :class="[btn, ctl, s.toggles.snap ? on : off]" data-act="toggle" data-val="snap"><Magnet :size="13" />스냅</button>
        <button type="button" :aria-pressed="s.toggles.path" :class="[btn, ctl, s.toggles.path ? on : off]" data-act="toggle" data-val="path"><Route :size="13" />동선</button>
        <button type="button" :aria-pressed="s.toggles.sight" :class="[btn, ctl, s.toggles.sight ? on : off]" data-act="toggle" data-val="sight"><Eye :size="13" />시야</button>
        <button type="button" :aria-pressed="s.toggles.labels" title="이름표 보기" :class="[btn, ctl, s.toggles.labels ? on : off]" data-act="toggle" data-val="labels"><Tag :size="13" />보기</button>
      </div>
      <div :class="group" role="radiogroup" aria-label="기타 도구">
        <span class="px-1 text-[12px] text-(--x-text-3)">변형 · 기타</span>
        <button v-for="t in extras" :key="t.label" type="button" role="radio" :aria-checked="s.extra === t.label" :class="[btn, ctl, s.extra === t.label ? on : off]" data-act="extra" :data-val="t.label"><component :is="t.icon" :size="13" />{{ t.label }}</button>
      </div>
    </div>

    <!-- 무대 본체 -->
    <div class="relative mx-2.5 mb-2.5 min-h-[360px] flex-1 overflow-hidden rounded-md border border-(--x-border) bg-(--x-bg)" :class="device === 'mo' ? 'h-[420px] flex-none' : ''">
      <div class="grid h-full gap-0" :class="s.stageView === 'split' && device !== 'mo' ? 'grid-cols-2' : 'grid-cols-1'" :style="{ transform: `scale(${s.zoom / 100})` }">
        <!-- 2D 평면도 -->
        <figure v-if="s.stageView !== '3d'" class="relative m-0 min-h-0 min-w-0">
          <figcaption class="absolute left-2.5 top-2 z-10 rounded bg-(--x-panel)/85 px-2 py-0.5 text-[12px] font-bold text-(--x-text)">도면 · 탑뷰</figcaption>
          <svg viewBox="0 0 640 420" class="h-full w-full" role="img" aria-label="2D 평면도 — 방, 인물, 카메라, 소품" preserveAspectRatio="xMidYMid meet">
            <defs>
              <pattern id="bb-plan-grid" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M25 0H0V25" fill="none" stroke="var(--x-chip)" stroke-width="1" />
              </pattern>
            </defs>
            <rect width="640" height="420" fill="var(--x-bg)" />
            <rect v-if="s.toggles.grid" width="640" height="420" fill="url(#bb-plan-grid)" />
            <!-- 방·벽 -->
            <rect x="70" y="50" width="500" height="320" fill="var(--x-panel)" stroke="var(--x-border-strong)" stroke-width="6" />
            <!-- 창 (위쪽 벽) -->
            <g stroke="var(--x-link)" stroke-width="2">
              <line x1="180" y1="46" x2="300" y2="46" /><line x1="180" y1="54" x2="300" y2="54" />
              <line x1="380" y1="46" x2="470" y2="46" /><line x1="380" y1="54" x2="470" y2="54" />
            </g>
            <!-- 문 (아래쪽 벽 + 열림 궤적) -->
            <rect x="430" y="364" width="70" height="12" fill="var(--x-bg)" />
            <line x1="430" y1="370" x2="430" y2="300" stroke="var(--x-text-2)" stroke-width="3" />
            <path d="M430 300 A70 70 0 0 1 500 370" fill="none" stroke="var(--x-text-3)" stroke-dasharray="4 4" />
            <!-- 소품 -->
            <g class="cursor-pointer" data-act="select" data-val="소품:테이블">
              <rect x="265" y="218" width="110" height="44" rx="4" fill="var(--x-chip)" stroke="var(--x-border-strong)" />
            </g>
            <g class="cursor-pointer" data-act="select" data-val="소품:소파">
              <rect x="95" y="150" width="90" height="60" rx="6" fill="var(--x-chip)" stroke="var(--x-border-strong)" />
            </g>
            <g class="cursor-pointer" data-act="select" data-val="소품:책장">
              <rect x="505" y="90" width="50" height="100" rx="4" fill="var(--x-chip)" stroke="var(--x-border-strong)" />
            </g>
            <!-- 180° 축선 -->
            <line v-if="s.toggles.axis" x1="110" y1="352" x2="400" y2="140" stroke="var(--x-error)" stroke-width="1.5" stroke-dasharray="7 5" opacity="0.75" />
            <!-- 동선 -->
            <path v-if="s.toggles.path" d="M180 300 Q240 275 300 245" fill="none" stroke="var(--x-brand)" stroke-width="2.5" stroke-dasharray="6 4" />
            <polygon v-if="s.toggles.path" points="300,245 286,243 292,255" fill="var(--x-brand)" />
            <!-- 시야 부채꼴 -->
            <polygon v-if="s.toggles.sight" points="520,330 250,150 390,120" fill="var(--x-brand)" opacity="0.13" />
            <polygon v-if="s.toggles.sight" points="120,110 250,230 360,200" fill="var(--x-link)" opacity="0.10" />
            <!-- 인물 -->
            <g class="cursor-pointer" data-act="select" data-val="인물:주인공">
              <circle cx="180" cy="300" r="16" fill="var(--x-brand)" />
              <polygon points="180,300 214,282 210,306" fill="var(--x-brand)" opacity="0.55" />
              <text x="180" y="305" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--x-on-brand)">A</text>
            </g>
            <g class="cursor-pointer" data-act="select" data-val="인물:상대">
              <circle cx="330" cy="190" r="16" fill="var(--x-text)" />
              <polygon points="330,190 300,208 316,224" fill="var(--x-text)" opacity="0.45" />
              <text x="330" y="195" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--x-on-brand)">B</text>
            </g>
            <!-- 카메라 -->
            <g class="cursor-pointer" data-act="select" data-val="카메라:카메라 1">
              <rect x="503" y="318" width="34" height="24" rx="4" fill="var(--x-card-muted)" stroke="var(--x-brand)" stroke-width="2" />
              <text x="520" y="335" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--x-brand)">1</text>
            </g>
            <g class="cursor-pointer" data-act="select" data-val="카메라:카메라 2">
              <rect x="103" y="98" width="34" height="24" rx="4" fill="var(--x-card-muted)" stroke="var(--x-link)" stroke-width="2" />
              <text x="120" y="115" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--x-link)">2</text>
            </g>
            <!-- 선택 하이라이트 -->
            <circle v-if="spots[s.selected.name]" :cx="spots[s.selected.name][0]" :cy="spots[s.selected.name][1]" r="26" fill="none" stroke="var(--x-brand)" stroke-width="2" stroke-dasharray="5 4" />
            <!-- 이름표 -->
            <g v-if="s.toggles.labels" font-size="12" fill="var(--x-text-2)">
              <text x="180" y="338" text-anchor="middle">주인공</text>
              <text x="330" y="168" text-anchor="middle">상대</text>
              <text x="520" y="362" text-anchor="middle">카메라 1</text>
              <text x="120" y="140" text-anchor="middle">카메라 2</text>
              <text x="320" y="245" text-anchor="middle">테이블</text>
              <text x="140" y="232" text-anchor="middle">소파</text>
              <text x="530" y="208" text-anchor="middle">책장</text>
              <text x="240" y="40" text-anchor="middle">창</text>
              <text x="465" y="398" text-anchor="middle">문</text>
            </g>
          </svg>
        </figure>

        <!-- 무대 (3D 목업) -->
        <figure v-if="s.stageView !== '2d'" class="relative m-0 min-h-0 min-w-0">
          <figcaption class="absolute left-2.5 top-2 z-10 rounded bg-(--x-panel)/85 px-2 py-0.5 text-[12px] font-bold text-(--x-text)">무대</figcaption>
          <svg viewBox="0 0 640 420" class="h-full w-full" role="img" aria-label="무대 미리보기" preserveAspectRatio="xMidYMid meet">
            <rect width="640" height="420" fill="var(--x-bg)" />
            <polygon points="0,420 190,230 450,230 640,420" fill="var(--x-panel)" />
            <g v-if="s.toggles.grid" stroke="var(--x-chip)" stroke-width="1">
              <line x1="110" y1="420" x2="240" y2="230" /><line x1="250" y1="420" x2="300" y2="230" />
              <line x1="400" y1="420" x2="360" y2="230" /><line x1="530" y1="420" x2="415" y2="230" />
              <line x1="60" y1="350" x2="580" y2="350" /><line x1="130" y1="290" x2="510" y2="290" />
            </g>
            <rect x="190" y="70" width="260" height="160" fill="var(--x-card-muted)" stroke="var(--x-border)" />
            <rect x="220" y="95" width="80" height="100" fill="var(--x-elevated)" stroke="var(--x-link)" />
            <rect x="370" y="95" width="55" height="135" fill="var(--x-elevated)" stroke="var(--x-border-strong)" />
            <g class="cursor-pointer" data-act="select" data-val="인물:주인공">
              <circle cx="275" cy="215" r="16" fill="var(--x-text-3)" />
              <rect x="257" y="231" width="36" height="92" rx="15" fill="var(--x-text-3)" />
            </g>
            <g class="cursor-pointer" data-act="select" data-val="인물:상대">
              <circle cx="385" cy="205" r="17" fill="var(--x-text-2)" />
              <rect x="366" y="222" width="38" height="100" rx="16" fill="var(--x-text-2)" />
            </g>
            <rect x="295" y="285" width="110" height="14" rx="4" fill="var(--x-chip)" stroke="var(--x-border-strong)" />
            <polygon v-if="s.toggles.sight" points="545,375 400,225 465,210" fill="var(--x-brand)" opacity="0.10" />
            <g class="cursor-pointer" data-act="select" data-val="카메라:카메라 1">
              <rect x="528" y="362" width="36" height="26" rx="4" fill="var(--x-card-muted)" stroke="var(--x-brand)" stroke-width="2" />
              <text x="546" y="380" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--x-brand)">{{ s.camera }}</text>
            </g>
            <g v-if="s.toggles.labels" font-size="12" fill="var(--x-text-2)">
              <text x="275" y="345" text-anchor="middle">주인공</text>
              <text x="385" y="345" text-anchor="middle">상대</text>
              <text x="546" y="405" text-anchor="middle">카메라 {{ s.camera }}</text>
            </g>
          </svg>
        </figure>
      </div>

      <!-- 오른쪽 도구 -->
      <div class="absolute right-2 top-2 z-20 flex w-16 flex-col gap-0.5 rounded-md border border-(--x-border) bg-(--x-panel)/92 p-1" aria-label="오른쪽 도구">
        <button v-for="t in rightTools" :key="t.act" type="button" :aria-pressed="t.act === 'pip' ? s.pip : undefined" class="flex flex-col items-center gap-0.5 rounded px-1 py-1.5 text-[12px] leading-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[device === 'mo' ? 'min-h-11' : '', t.act === 'pip' && s.pip ? 'bg-(--x-brand)/15 font-bold text-(--x-brand)' : 'text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text)']" :data-act="t.act">
          <component :is="t.icon" :size="15" /><span>{{ t.label }}</span>
        </button>
      </div>

      <!-- 인스펙터 플로팅 (pc/ta) -->
      <aside v-if="s.inspectorOpen && device !== 'mo'" class="absolute top-2 z-20 max-h-[calc(100%-16px)] overflow-y-auto rounded-(--x-radius-md) border border-(--x-border-strong) bg-(--x-elevated)/97 shadow-[var(--x-shadow-pop)]" :class="device === 'ta' ? 'right-[76px] w-[264px]' : 'right-[76px] w-[300px]'" aria-label="인스펙터">
        <BbInspector :device="device" :s="s" />
      </aside>

      <!-- 확대/축소/맞춤 -->
      <div class="absolute bottom-2 left-2 z-20 flex items-center gap-0.5 rounded-md border border-(--x-border) bg-(--x-panel)/92 p-0.5" aria-label="확대 축소">
        <button type="button" aria-label="축소" class="flex items-center justify-center rounded text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="device === 'mo' ? 'h-11 w-11' : 'h-7 w-7'" data-act="zoom" data-val="-10"><ZoomOut :size="14" /></button>
        <span class="min-w-[44px] text-center text-[12px] tabular-nums text-(--x-text-2)">{{ s.zoom }}%</span>
        <button type="button" aria-label="확대" class="flex items-center justify-center rounded text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="device === 'mo' ? 'h-11 w-11' : 'h-7 w-7'" data-act="zoom" data-val="10"><ZoomIn :size="14" /></button>
        <button type="button" class="flex items-center gap-1 rounded px-2 text-[12px] text-(--x-text-3) hover:bg-(--x-chip) hover:text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="ctl" data-act="zoom-fit"><Maximize :size="13" />맞춤</button>
      </div>

      <!-- 카메라 미리보기 PiP + 다음 -->
      <div class="absolute bottom-2 right-2 z-20 flex flex-col items-end gap-2">
        <button type="button" class="rounded-full bg-(--x-brand) px-4 text-[13px] font-bold text-(--x-on-brand) shadow-[var(--x-shadow-pop)] hover:bg-(--x-brand-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="device === 'mo' ? 'h-11' : 'h-9'" data-act="next">다음 →</button>
        <figure v-if="s.pip" class="m-0 w-44 overflow-hidden rounded-md border border-(--x-border-strong) bg-(--x-panel) shadow-[var(--x-shadow-pop)]">
          <svg viewBox="0 0 320 180" class="block w-full" role="img" aria-label="카메라 미리보기" preserveAspectRatio="xMidYMid slice">
            <rect width="320" height="180" fill="var(--x-card-muted)" />
            <rect x="30" y="25" width="90" height="80" fill="var(--x-elevated)" stroke="var(--x-link)" />
            <circle cx="140" cy="80" r="14" fill="var(--x-text-3)" />
            <rect x="124" y="94" width="32" height="62" rx="13" fill="var(--x-text-3)" />
            <circle cx="215" cy="72" r="15" fill="var(--x-text-2)" />
            <rect x="198" y="87" width="34" height="68" rx="14" fill="var(--x-text-2)" />
            <rect x="150" y="128" width="70" height="10" rx="3" fill="var(--x-chip)" />
          </svg>
          <figcaption class="flex items-center justify-between px-2 py-1 text-[12px] text-(--x-text-2)">
            <span>카메라 {{ s.camera }} 미리보기</span><span>{{ s.lens }}</span>
          </figcaption>
        </figure>
      </div>
    </div>

    <!-- 인스펙터 (모바일: 무대 아래 쌓기) -->
    <aside v-if="s.inspectorOpen && device === 'mo'" class="mx-2.5 mb-2.5 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-elevated)" aria-label="인스펙터">
      <BbInspector :device="device" :s="s" />
    </aside>
  </div>
</template>
