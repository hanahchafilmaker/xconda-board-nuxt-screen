<!-- Blocking Board 무대 — Cha 실제 화면(2026-12-16 스크린샷 4장) 기준 재구현.
     도면 뷰(크림 격자·카페 도면·CAM1·배우·아크 동선) / 무대·카메라 뷰(3D 목업 렌더링 — 실제 3D 아님),
     하단 타임라인 바 + 확장 패널(마스터 타임라인) + 시점/인물 모양 팝업 + 실행취소·캡처·이름 태그 팝업.
     계산 로직 복사 없음, 전부 목업. @click 위임 1개. -->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Camera, Eye, FolderOpen, Layers, LayoutGrid, Pause, Pencil, Play, Redo2, Settings, Undo2 } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = defineProps({ device: { type: String, default: 'pc' }, s: { type: Object, required: true } })
const s = props.s
const isMo = props.device === 'mo'
const expanded = ref(false)
const viewMenu = ref(false)
const toolMenu = ref(false)
const viewpoint = ref('카메라')
const camPreview = ref(false)
const motionFor = ref('')
const camPopup = ref(false)
const fov = ref('63°')
const camZ = ref(1.55)
const keyMarks = ref([0, 35, 100])
const keyModal = ref('')
const camGizmo = ref(false)
const bigCapsule = ref(true)
const masterTab = ref('cut') // '' | motion | camera
const agentOpen = ref(false) // Baku 내부 에이전트 편집 (내부 전용, 목업)
const agentInstruction = ref('장독대를 1.2m 옮기고 렌즈를 24mm에서 35mm로 바꿔줘')
const agentDiff = ref('') // '' | preview | applied
const agentSnapshot = ref('')
// 에이전트 편집은 별도 내부 버튼이 아니라 AI 제작 맡기기 버튼으로 연다 (Cha 2026-12-16).
function toggleAgent() { agentOpen.value = !agentOpen.value }
onMounted(() => window.addEventListener('bb-agent-toggle', toggleAgent))
onBeforeUnmount(() => window.removeEventListener('bb-agent-toggle', toggleAgent))

function onClick(e) {
  const el = e.target.closest('[data-act]')
  if (!el) return
  e.stopPropagation()
  const a = el.dataset.act
  const v = el.dataset.val
  if (a === 'view') { s.stageView = v; viewMenu.value = false; toolMenu.value = false }
  else if (a === 'draw-path') { s.drawPath = !s.drawPath; toast(s.drawPath ? '동선 그리기 — 무대에서 배우 동선을 그어 주세요' : '동선 그리기를 마쳤어요') }
  else if (a === 'cam-view') camPreview.value = !camPreview.value
  else if (a === 'cam-close') camPreview.value = false
  else if (a === 'add-menu') s.addModal = s.addModal === 'add' ? null : 'add'
  else if (a === 'add-item') { s.addModal = null; toast.success(`${v} 추가 — 목업이에요`) }
  else if (a === 'play') { if (s.playhead >= 100) s.playhead = 0; s.playing = !s.playing }
  else if (a === 'seek-start') s.playhead = 0
  else if (a === 'seek-end') s.playhead = 100
  else if (a === 'key-add') { if (!keyMarks.value.includes(Math.round(s.playhead))) keyMarks.value.push(Math.round(s.playhead)); toast.success('지금 시각에 키를 넣었어요 — 목업이에요') }
  else if (a === 'expand') expanded.value = !expanded.value
  else if (a === 'view-menu') { viewMenu.value = !viewMenu.value; toolMenu.value = false }
  else if (a === 'tool-menu') { toolMenu.value = !toolMenu.value; viewMenu.value = false }
  else if (a === 'viewpoint') { viewpoint.value = v; if (v === '탑뷰') s.stageView = '2d'; else s.stageView = '3d'; toast(`시점: ${v} (목업)`) }
  else if (a === 'actor-style') { s.actorStyle = v; toast(v === 'mannequin' ? '인물 모양: 마네킹' : '인물 모양: 블록 프리비즈') }
  else if (a === 'undo') toast('실행 취소했어요 — 목업이에요')
  else if (a === 'redo') toast('다시 실행했어요 — 목업이에요')
  else if (a === 'capture') { toolMenu.value = false; toast.success('캡쳐했어요 — 목업이에요') }
  else if (a === 'labels') s.toggles.labels = !s.toggles.labels
  else if (a === 'gizmo') camGizmo.value = !camGizmo.value
  else if (a === 'capsule') bigCapsule.value = !bigCapsule.value
  else if (a === 'select') { const [type, name] = v.split(':'); s.selected = { type, name }; motionFor.value = type === '인물' ? name : ''; camPopup.value = type === '카메라' }
  else if (a === 'motion-close') motionFor.value = ''
  else if (a === 'motion-pick') { toast.success(`동작: ${v} — 목업이에요`); motionFor.value = ''; keyModal.value = '' }
  else if (a === 'cam-close-popup') camPopup.value = false
  else if (a === 'fov') fov.value = v
  else if (a === 'cam-z') camZ.value = Number(v)
  else if (a === 'cam-delete') { camPopup.value = false; toast('카메라를 삭제했어요 — 목업이에요') }
  else if (a === 'key-select') { s.playhead = Number(v); keyModal.value = s.selected.type === '카메라' ? 'camera' : 'motion' }
  else if (a === 'key-modal-close') keyModal.value = ''
  else if (a === 'agent-open') agentOpen.value = !agentOpen.value
  else if (a === 'agent-close') agentOpen.value = false
  else if (a === 'agent-preview') { agentDiff.value = 'preview'; toast('diff 미리보기 — 실제 Baku 실행은 목업이에요') }
  else if (a === 'agent-apply') { agentSnapshot.value = '스냅샷 저장됨 · ' + new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }); agentDiff.value = 'applied'; toast.success('승인한 diff를 반영했어요 — 목업이에요') }
  else if (a === 'agent-rollback') { agentDiff.value = ''; toast.success('스냅샷으로 롤백했어요 — 목업이에요') }
  else if (a === 'toast') toast(v)
}
</script>

<template>
  <div class="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-(--x-panel)" @click="onClick">
    <!-- 상단 중앙 플로팅 -->
    <div class="absolute left-1/2 top-2.5 z-30 flex -translate-x-1/2 flex-col items-center gap-2">
      <div class="flex items-center gap-0.5 rounded-full bg-(--x-chip)/95 p-1 shadow-lg" role="radiogroup" aria-label="도면 무대 전환">
        <button type="button" role="radio" :aria-checked="s.stageView === '2d'" class="flex items-center gap-1 rounded-full px-3 text-(length:--x-text-xs) font-semibold" :class="[isMo ? 'h-11' : 'h-7', s.stageView === '2d' ? 'bb-fill-brand border border-(--x-brand) bg-(--x-brand)/15 text-(--x-brand-hover)' : 'border border-transparent text-white/85 hover:text-white']" data-act="view" data-val="2d"><LayoutGrid :size="13" />도면</button>
        <button type="button" role="radio" :aria-checked="s.stageView === '3d'" class="flex items-center gap-1 rounded-full px-3 text-(length:--x-text-xs) font-semibold" :class="[isMo ? 'h-11' : 'h-7', s.stageView === '3d' ? 'bb-fill-brand border border-(--x-brand) bg-(--x-brand)/15 text-(--x-brand-hover)' : 'border border-transparent text-white/85 hover:text-white']" data-act="view" data-val="3d"><Layers :size="13" />무대</button>
        <button type="button" :aria-pressed="s.drawPath" class="flex items-center gap-1 rounded-full px-3 text-(length:--x-text-xs) font-semibold" :class="[isMo ? 'h-11' : 'h-7', s.drawPath ? 'bb-fill-error bg-(--x-error-soft) text-black' : 'text-white/85 hover:text-white']" data-act="draw-path"><Pencil :size="12" class="text-(--x-error-soft)" />{{ s.drawPath ? '그리는 중 · 끝내기' : '동선 그리기' }}</button>
        <button v-if="s.stageView === '2d'" type="button" class="flex items-center gap-1 rounded-full border px-3 text-(length:--x-text-xs) font-semibold" :class="[isMo ? 'h-11' : 'h-7', camPreview ? 'border-(--x-brand) text-(--x-brand-hover)' : 'border-white/25 text-white/90']" data-act="cam-view"><Camera :size="13" />카메라 보기</button>
      </div>
      <button v-if="s.stageView === '3d'" type="button" class="rounded-full px-3 py-1 text-(length:--x-text-xs) font-bold text-white shadow" style="background:var(--x-chip)" data-act="toast" data-val="CAM1 · 와이드 — 카메라 선택은 목업이에요">[1] CAM1 · 와이드⌄</button>
    </div>
    <span v-if="s.drawPath" class="absolute left-2.5 top-2.5 z-30 rounded-full bg-(--x-chip) px-3 py-1.5 text-(length:--x-text-xs) font-bold text-(--x-brand-hover)">✎ 동선 그리기 — {{ s.selected.name }} · 클릭 경유점 · Enter/Esc 완료</span>
    <span v-else-if="s.stageView === '2d'" class="absolute left-2.5 top-2.5 z-30 rounded-full border border-white/15 bg-(--x-chip)/80 px-2.5 py-1 text-(length:--x-text-xs) text-white/70">탑뷰 · 선택 · 이동</span>

    <!-- ===== 도면 뷰 ===== -->
    <div v-if="s.stageView === '2d'" class="relative min-h-0 flex-1" style="background:var(--x-bb-paper-100);background-image:linear-gradient(var(--x-bb-paper-300) 1px,transparent 1px),linear-gradient(90deg,var(--x-bb-paper-300) 1px,transparent 1px);background-size:44px 44px">
      <svg viewBox="0 -50 1000 660" class="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label="카페 도면 — CAM1과 배우 예은·진서·서영">
        <!-- 아크 동선 점선 -->
        <path class="stroke-(--x-brand)" d="M330 470 Q380 380 430 330" fill="none" stroke-width="2" stroke-dasharray="6 5" />
        <polygon class="fill-(--x-brand)" points="430,330 416,334 424,346" />
        <text class="fill-(--x-bb-ink-soft)" x="352" y="408" font-size="13">아크(오빗) 45°</text>
        <line class="stroke-(--x-bb-paper-400)" x1="180" y1="300" x2="860" y2="610" stroke-width="1.5" stroke-dasharray="8 7" />
        <!-- 카페 방 -->
        <rect class="fill-(--x-bb-paper-100) stroke-(--x-disabled)" x="370" y="150" width="470" height="340" stroke-width="4" />
        <rect class="fill-(--x-bb-blue-100)" x="560" y="146" width="150" height="7" />
        <text class="fill-(--x-border-strong)" x="388" y="182" font-size="19" font-weight="bold">내 공간</text>
        <g class="fill-(--x-disabled)" font-size="14" text-anchor="middle">
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="378" y="205" width="52" height="34" rx="5" /><text x="404" y="227">냉장고</text>
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="445" y="200" width="86" height="40" rx="6" /><text x="488" y="225">싱크대</text>
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="545" y="195" width="70" height="36" rx="16" /><text x="580" y="218">커피머신</text>
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="615" y="192" width="150" height="38" rx="6" /><text x="690" y="216">카운터</text>
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="665" y="252" width="34" height="30" rx="5" /><text x="682" y="272">의자</text>
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="640" y="292" width="86" height="46" rx="6" /><text x="683" y="320">테이블</text>
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="665" y="350" width="34" height="30" rx="5" /><text x="682" y="370">의자</text>
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="540" y="372" width="34" height="30" rx="5" /><text x="557" y="392">의자</text>
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="520" y="410" width="86" height="46" rx="6" /><text x="563" y="438">테이블</text>
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="700" y="410" width="86" height="46" rx="6" /><text x="743" y="438">테이블</text>
          <rect class="fill-(--x-bb-paper-200) stroke-(--x-text-2)" x="745" y="462" width="34" height="30" rx="5" /><text x="762" y="482">의자</text>
        </g>
        <!-- 카메라 화각 -->
        <polygon class="fill-(--x-text-3)" points="375,475 700,420 640,560" opacity="0.35" />
        <line class="stroke-(--x-error)" x1="375" y1="475" x2="640" y2="475" stroke-width="2.5" stroke-dasharray="8 6" />
        <g class="cursor-pointer" data-act="select" data-val="카메라:CAM1">
          <circle class="stroke-(--x-error)" cx="375" cy="475" r="26" fill="none" stroke-width="2.5" />
          <rect class="fill-(--x-border)" x="358" y="462" width="30" height="24" rx="4" />
          <polygon class="fill-(--x-border)" points="388,468 404,475 388,482" />
          <circle class="fill-(--x-error)" cx="352" cy="452" r="11" /><text class="fill-(--x-white)" x="352" y="457" text-anchor="middle" font-size="12" font-weight="bold">1</text>
        </g>
        <text class="fill-(--x-border-strong)" x="330" y="528" font-size="16" font-weight="bold">CAM1 · 와이드</text>
        <text class="fill-(--x-disabled)" x="330" y="548" font-size="13">와이드 · 아이레벨 · 아크(오빗) left</text>
        <text class="fill-(--x-error)" x="330" y="568" font-size="13" font-weight="bold">◎ 찍는 대상: 진서 얼굴</text>
        <text class="fill-(--x-error)" x="352" y="586" font-size="13">0.0~10.0s</text>
        <!-- 배우 -->
        <g v-if="s.toggles.labels">
          <rect class="fill-(--x-white) stroke-(--x-error)" x="505" y="432" width="250" height="26" rx="7" stroke-width="2" />
          <text class="fill-(--x-border-strong)" x="518" y="450" font-size="14" font-weight="bold">◎ 찍는 대상: 진서 · 얼굴 · 눈높이 1.65m</text>
        </g>
        <g class="cursor-pointer" data-act="select" data-val="인물:예은">
          <circle class="fill-(--x-bb-red-100) stroke-(--x-error)" cx="545" cy="475" r="17" stroke-width="3" />
          <text class="fill-(--x-bb-red-800)" x="545" y="480" text-anchor="middle" font-size="12" font-weight="bold">예은</text>
        </g>
        <g class="cursor-pointer" data-act="select" data-val="인물:진서">
          <circle class="stroke-(--x-error)" cx="640" cy="475" r="26" fill="none" stroke-width="2.5" />
          <circle class="fill-(--x-bb-blue-100) stroke-(--x-bb-blue-500)" cx="640" cy="475" r="17" stroke-width="3" />
          <text class="fill-(--x-bb-blue-700)" x="640" y="480" text-anchor="middle" font-size="12" font-weight="bold">진서</text>
          <text class="fill-(--x-bb-blue-500)" v-if="s.toggles.labels" x="640" y="522" text-anchor="middle" font-size="14" font-weight="bold">진서</text>
        </g>
        <g class="cursor-pointer" data-act="select" data-val="인물:서영">
          <circle class="fill-(--x-bb-green-100) stroke-(--x-success)" cx="715" cy="475" r="17" stroke-width="3" />
          <text class="fill-(--x-bb-green-700)" x="715" y="480" text-anchor="middle" font-size="12" font-weight="bold">서영</text>
          <circle class="fill-(--x-error)" cx="733" cy="458" r="9" /><text class="fill-(--x-white)" x="733" y="463" text-anchor="middle" font-size="11" font-weight="bold">!</text>
          <text class="fill-(--x-success)" v-if="s.toggles.labels" x="715" y="522" text-anchor="middle" font-size="14" font-weight="bold">서영</text>
        </g>
        <g v-if="s.drawPath">
          <path class="stroke-(--x-error-soft)" d="M545 475 L640 300 L905 430" fill="none" stroke-width="2.5" stroke-dasharray="7 6" />
          <g v-for="[n,cx,cy] in [[1,640,300],[3,905,430]]" :key="n">
            <circle class="fill-(--x-white) stroke-(--x-error-soft)" :cx="cx" :cy="cy" r="16" stroke-width="3" />
            <text class="fill-(--x-error)" :x="cx" :y="cy+5" text-anchor="middle" font-size="15" font-weight="bold">{{ n }}</text>
            <circle class="fill-(--x-error)" :cx="cx+17" :cy="cy-15" r="9" /><text class="fill-(--x-white)" :x="cx+17" :y="cy-10" text-anchor="middle" font-size="11" font-weight="bold">×</text>
            <circle class="fill-(--x-chip)" :cx="cx+17" :cy="cy+15" r="9" /><text class="fill-(--x-white)" :x="cx+17" :y="cy+20" text-anchor="middle" font-size="9">Ⅱ</text>
          </g>
        </g>
      </svg>
    </div>

    <!-- ===== 무대/카메라 뷰 (3D 목업 렌더링) ===== -->
    <div v-else class="relative min-h-0 flex-1 overflow-hidden" style="background:var(--x-bb-paper-200)">
      <svg viewBox="0 0 1000 620" class="h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="카메라 뷰 3D 목업 — 카페, 빨간 마네킹 앉음, 파란 마네킹 섬">
        <rect class="fill-(--x-bb-paper-100)" width="1000" height="620" />
        <polygon class="fill-(--x-bb-paper-400)" points="620,0 1000,0 1000,620 640,620" />
        <polygon class="fill-(--x-bb-paper-50)" points="0,300 620,300 640,620 0,620" />
        <rect class="fill-(--x-bb-paper-400)" x="190" y="300" width="430" height="120" />
        <rect class="fill-(--x-bb-steel-100) stroke-(--x-bb-ink-soft)" x="40" y="285" width="90" height="120" stroke-width="6" />
        <!-- 테이블·빨간 의자 -->
        <g>
          <polygon class="fill-(--x-warning)" points="120,430 300,430 330,470 90,470" />
          <rect class="fill-(--x-warning)" x="110" y="470" width="16" height="90" /><rect class="fill-(--x-warning)" x="290" y="470" width="16" height="90" />
          <rect class="fill-(--x-error)" x="70" y="385" width="52" height="95" rx="8" /><rect class="fill-(--x-error)" x="300" y="380" width="46" height="85" rx="8" />
          <polygon class="fill-(--x-warning-soft)" points="210,480 470,480 520,540 170,540" />
          <rect class="fill-(--x-warning)" x="200" y="540" width="20" height="80" /><rect class="fill-(--x-warning)" x="460" y="540" width="20" height="80" />
          <rect class="fill-(--x-error)" x="150" y="425" width="66" height="120" rx="10" />
          <path class="stroke-(--x-bb-steel-600)" d="M150 510 q-25 25 5 40 M216 510 q25 25 -5 40" stroke-width="9" fill="none" />
          <rect class="fill-(--x-error)" x="455" y="420" width="58" height="110" rx="10" />
        </g>
        <!-- 인물: 마네킹 / 블록 프리비즈 -->
        <template v-if="s.actorStyle === 'mannequin'">
          <g class="cursor-pointer" data-act="select" data-val="인물:진서">
            <circle class="fill-(--x-error)" cx="470" cy="405" r="26" />
            <path class="fill-(--x-error)" d="M445 435 q30 -12 48 8 l6 55 -52 4 z" />
            <path class="stroke-(--x-error)" d="M450 470 q-45 12 -72 28" stroke-width="15" fill="none" stroke-linecap="round" />
            <path class="stroke-(--x-bb-red-800)" d="M455 505 l-8 62 M492 502 l14 58" stroke-width="19" stroke-linecap="round" />
          </g>
          <g class="cursor-pointer" data-act="select" data-val="인물:서영">
            <circle class="fill-(--x-bb-blue-500)" cx="585" cy="345" r="20" />
            <path class="fill-(--x-bb-blue-500)" d="M568 368 q18 -8 34 0 l4 78 -42 0 z" />
            <path class="stroke-(--x-bb-blue-700)" d="M575 448 l-4 92 M598 448 l6 92" stroke-width="16" stroke-linecap="round" />
          </g>
        </template>
        <template v-else>
          <g class="cursor-pointer" data-act="select" data-val="인물:진서">
            <rect class="fill-(--x-bb-red-100)" x="445" y="385" width="52" height="38" rx="5" />
            <rect class="fill-(--x-bb-red-100)" x="430" y="425" width="82" height="165" rx="6" />
          </g>
          <g class="cursor-pointer" data-act="select" data-val="인물:서영">
            <rect class="fill-(--x-bb-steel-300)" x="568" y="330" width="38" height="30" rx="4" />
            <rect class="fill-(--x-bb-steel-300)" x="560" y="362" width="54" height="185" rx="5" />
          </g>
          <!-- 테이블 선택 핸들 -->
          <g>
            <rect class="stroke-(--x-bb-blue-500)" x="185" y="455" width="310" height="165" fill="none" stroke-width="2" />
            <g class="fill-(--x-bb-ink)">
              <rect x="180" y="450" width="10" height="10" /><rect x="335" y="450" width="10" height="10" /><rect x="490" y="450" width="10" height="10" />
              <rect x="180" y="532" width="10" height="10" /><rect x="490" y="532" width="10" height="10" />
              <rect x="180" y="615" width="10" height="10" /><rect x="335" y="615" width="10" height="10" /><rect x="490" y="615" width="10" height="10" />
            </g>
            <ellipse class="stroke-(--x-brand)" cx="340" cy="575" rx="140" ry="42" fill="none" stroke-width="5" />
            <path class="stroke-(--x-success)" d="M340 575 L340 490 M340 575 L440 575 M340 575 L390 535" stroke-width="4" />
            <path class="stroke-(--x-bb-blue-400)" d="M340 575 L440 575" stroke-width="4" />
            <path class="stroke-(--x-error)" d="M340 575 L390 535" stroke-width="4" />
            <rect class="fill-(--x-chip)" x="200" y="425" width="300" height="24" rx="6" />
            <text class="fill-(--x-white)" x="212" y="441" font-size="13">테이블  모서리=크기 · 좌우=회전 · 위=띄우기 · 아래=이동</text>
          </g>
        </template>
      </svg>
      <span class="absolute bottom-24 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-(--x-chip)/85 px-3.5 py-1.5 text-(length:--x-text-xs) text-white/90">카메라 뷰 — 인물 클릭: 핸들 (모서리: 크기 · 좌우: 회전 · 위: 높이 · 아래: 이동)</span>
    </div>

    <!-- CAM1 미리보기 창 (카메라 보기 토글) -->
    <figure v-if="camPreview && s.stageView === '2d'" class="absolute right-3 top-14 z-30 m-0 w-[min(560px,92%)] overflow-hidden rounded-md shadow-2xl" aria-label="CAM1 와이드 미리보기">
      <figcaption class="flex items-center gap-2 bg-(--x-elevated) px-3 py-1.5 text-(length:--x-text-xs) font-semibold text-white/85"><span class="h-2 w-2 rounded-full bg-(--x-error)" />CAM1 · 와이드<span class="flex-1" /><button type="button" aria-label="미리보기 닫기" class="flex h-7 w-7 items-center justify-center rounded-sm text-white/70 hover:text-white" data-act="cam-close">✕</button></figcaption>
      <svg viewBox="0 0 640 360" class="block w-full" role="img" aria-label="CAM1 미리보기 3D 목업">
        <rect class="fill-(--x-bb-paper-100)" width="640" height="360" />
        <polygon class="fill-(--x-bb-paper-300)" points="0,0 190,60 190,360 0,360" />
        <polygon class="fill-(--x-bb-paper-50)" points="190,360 640,360 640,300 300,250" />
        <rect class="fill-(--x-bb-paper-400)" x="300" y="170" width="340" height="85" />
        <rect class="fill-(--x-bb-steel-100) stroke-(--x-bb-ink-soft)" x="500" y="180" width="70" height="55" stroke-width="4" />
        <rect class="fill-(--x-bb-ink-soft)" x="360" y="225" width="80" height="42" />
        <rect class="fill-(--x-error)" x="545" y="240" width="34" height="70" rx="6" />
        <rect class="fill-(--x-error)" x="580" y="255" width="38" height="85" rx="6" />
        <polygon class="fill-(--x-warning)" points="520,320 640,320 640,360 500,360" />
      </svg>
      <span aria-hidden="true" class="absolute bottom-1 right-1 text-(length:--x-text-xs) text-black/50">◢</span>
    </figure>

    <!-- 추가 메뉴 (빈 곳 길게 누르기 / 타임라인 +) -->
    <div v-if="s.addModal === 'add'" class="absolute bottom-20 left-1/2 z-40 max-h-[calc(100%-96px)] w-[min(300px,92%)] -translate-x-1/2 overflow-y-auto overscroll-contain rounded-xl bg-(--x-chip) p-2.5 shadow-2xl" role="menu" aria-label="추가">
      <p class="m-0 px-1 pb-1.5 text-(length:--x-text-xs) text-white/50">추가</p>
      <input type="search" aria-label="소품·동물 검색·만들기" placeholder="소품·동물 검색·만들기 (예: 빨간 오토바이)" class="h-10 w-full rounded-lg border border-white/15 bg-black/40 px-3 text-(length:--x-text-xs) text-white outline-none placeholder:text-white/40">
      <button type="button" class="mt-1.5 flex w-full items-center gap-2 rounded-md px-3 text-left text-(length:--x-text-sm) font-bold text-white hover:bg-white/10" :class="isMo ? 'h-11' : 'h-9'" data-act="add-item" data-val="카메라">🎥 카메라</button>
      <button v-for="person in ['남자 (1.75m)', '여자 (1.62m)', '어린이 (1.2m)']" :key="person" type="button" class="flex w-full items-center gap-2 rounded-md px-3 text-left text-(length:--x-text-sm) font-bold text-white hover:bg-white/10" :class="isMo ? 'h-11' : 'h-9'" data-act="add-item" :data-val="person">♟ {{ person }}</button>
      <div class="my-1.5 border-t border-white/10" />
      <button v-for="cat in ['🏠 장소', '🚪 벽·문·창', '🧺 소품 락']" :key="cat" type="button" class="flex w-full items-center justify-between rounded-md px-3 text-left text-(length:--x-text-sm) font-bold text-white hover:bg-white/10" :class="isMo ? 'h-11' : 'h-9'" data-act="add-item" :data-val="cat">{{ cat }}<span class="text-white/45">›</span></button>
    </div>


    <!-- 인물 클릭 모션 팝업 -->
    <div v-if="motionFor" class="absolute bottom-20 left-1/2 z-40 w-[min(320px,92%)] rounded-xl bg-(--x-elevated) p-3 shadow-2xl sm:left-auto sm:right-[18%] sm:translate-x-0" role="dialog" aria-label="인물 모션">
      <div class="flex items-start justify-between gap-2">
        <div><p class="m-0 text-(length:--x-text-sm) font-bold text-white">{{ motionFor }}</p>
        <p class="m-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-white/55">· 의도: {{ motionFor }}은 2번 테이블 왼쪽 의자에 처음부터 앉아서 기다리고</p></div>
        <button type="button" aria-label="닫기" class="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-white/60 hover:text-white" data-act="motion-close">✕</button>
      </div>
      <input type="search" aria-label="동작 검색" placeholder="동작 검색 · 문장을 적고 Enter = AI가 바꾸기" class="mt-2.5 h-10 w-full rounded-lg border border-white/15 bg-black/40 px-3 text-(length:--x-text-xs) text-white outline-none placeholder:text-white/40">
      <p class="m-0 mt-2.5 text-(length:--x-text-xs) font-semibold text-(--x-brand-hover)">★ 추천</p>
      <div class="mt-1 flex flex-col">
        <button v-for="[title, meta] in [['의자에 앉기','앉기·일어서기 · 8.0s · 의도 전용 클립'],['바닥에 앉아 쉬기','앉기·일어서기 · 8.0s · 의도 전용 클립'],['앉았다 일어서기','앉기·일어서기 · 7.7s · 의도 전용 클립'],['의자에 앉기','앉기·일어서기 · 4.5s · 태그 일치 3'],['앉아서 기지개','앉기·일어서기 · 8.0s · 태그 일치 2']]" :key="meta" type="button" class="rounded-md px-3 py-1.5 text-left hover:bg-white/10" data-act="motion-pick" :data-val="title">
          <span class="block text-(length:--x-text-xs) font-semibold leading-snug text-white">{{ title }}</span>
          <span class="block text-(length:--x-text-xs) text-white/45">{{ meta }}</span>
        </button>
      </div>
    </div>

    <!-- 카메라 클릭 팝업 -->
    <div v-if="camPopup" class="absolute left-1/2 top-16 z-40 max-h-[calc(100%-120px)] w-[min(330px,94%)] -translate-x-1/2 overflow-y-auto rounded-xl bg-(--x-elevated) p-3.5 shadow-2xl" role="dialog" aria-label="CAM1 와이드 설정">
      <div class="flex items-center gap-2">
        <p class="m-0 text-(length:--x-text-sm) font-bold text-white">🎥 CAM1 · 와이드 (CAM1)</p><span class="flex-1" />
        <span class="rounded-sm border border-(--x-success)/60 px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-(--x-success)">샷: 와이드</span>
        <button type="button" aria-label="닫기" class="flex h-7 w-7 items-center justify-center rounded-sm text-white/60 hover:text-white" data-act="cam-close-popup">✕</button>
      </div>
      <p class="m-0 mt-3 text-(length:--x-text-xs) font-semibold text-white/60">▶ 표준 화각 (FOV Anchor Scale)</p>
      <div class="mt-1.5 flex flex-wrap gap-1">
        <button v-for="[deg, name] in [['180°','EWS'],['107°','WS'],['84°','MW'],['63°','W'],['47°','MID'],['29°','CU'],['18°','MCU'],['12°','TIGHT'],['8°','ECU']]" :key="deg" type="button" class="rounded-md px-1.5 py-1 text-center leading-tight" :class="fov === deg ? 'bb-fill-brand border border-(--x-brand) bg-(--x-brand)/15 text-(--x-brand-hover) font-bold' : 'border border-transparent bg-white/10 text-white/80 hover:bg-white/15'" data-act="fov" :data-val="deg"><span class="block text-(length:--x-text-xs)">{{ deg }}</span><span class="block text-(length:--x-text-xs)">{{ name }}</span></button>
      </div>
      <div class="mt-3 flex flex-col gap-2 text-(length:--x-text-xs)">
        <label class="flex items-center gap-2 text-white/70"><span class="w-28 shrink-0">↗ 렌즈 (Lens)</span><select aria-label="렌즈" class="h-9 min-w-0 flex-1 rounded-md bg-black/40 px-2 text-white outline-none"><option>8mm (원형 어안) - 180°</option><option>24mm - 84°</option><option>35mm - 63°</option></select></label>
        <label class="flex items-center gap-2 text-white/70"><span class="w-28 shrink-0">◎ 추적 피사체 (Target)</span><select aria-label="추적 피사체" class="h-9 min-w-0 flex-1 rounded-md bg-black/40 px-2 text-white outline-none"><option>👤 진서</option><option>예은</option><option>서영</option></select></label>
        <label class="flex items-center gap-2 text-white/70"><span class="w-28 shrink-0">🎬 카메라 무브 (Move)</span><select aria-label="카메라 무브" class="h-9 min-w-0 flex-1 rounded-md bg-black/40 px-2 text-white outline-none"><option>Static (고정)</option><option>아크(오빗)</option><option>돌리 인</option></select></label>
        <label class="flex items-center gap-2 text-white/70"><span class="w-28 shrink-0">▶ 앵글 (Angle)</span><select aria-label="앵글" class="h-9 min-w-0 flex-1 rounded-md bg-black/40 px-2 text-white outline-none"><option>Eye-Level (아이레벨)</option><option>하이앵글</option><option>로우앵글</option></select></label>
      </div>
      <div class="mt-3 flex items-center gap-2 text-(length:--x-text-xs) text-white/70"><span>↕ 높이 Z (m)</span><span class="flex-1" /><span class="rounded-sm bg-black/40 px-2.5 py-1 tabular-nums text-white">{{ camZ.toFixed(2) }}</span></div>
      <input type="range" min="0" max="8" step="0.05" :value="camZ" aria-label="카메라 높이" class="mt-1.5 w-full accent-(--x-brand)" @input="camZ = Number($event.target.value)">
      <div class="mt-1.5 flex flex-wrap gap-1">
        <button v-for="[label, z] in [['웜즈 0.15',0.15],['로우 0.5',0.5],['눈높이 1.55',1.55],['하이 2.8',2.8],['부감 7.5',7.5]]" :key="label" type="button" class="rounded-full px-2.5 py-1 text-(length:--x-text-xs) font-semibold" :class="camZ === z ? 'bb-fill-brand border border-(--x-brand) bg-(--x-brand)/15 text-(--x-brand-hover)' : 'border border-transparent bg-white/10 text-white/75 hover:bg-white/15'" data-act="cam-z" :data-val="z">{{ label }}</button>
      </div>
      <p class="m-0 mt-2 text-(length:--x-text-xs) text-white/45">피사체 눈높이 -0.10m</p>
      <button type="button" class="mt-3 h-10 w-full rounded-lg border border-(--x-error)/50 bg-(--x-error)/15 text-(length:--x-text-sm) font-bold text-(--x-error-soft) hover:bg-(--x-error)/25" data-act="cam-delete">🗑 이 카메라 삭제</button>
    </div>

    <!-- 시점/인물 모양 팝업 -->
    <div v-if="viewMenu" class="absolute bottom-[76px] right-3 z-40 max-h-[calc(100%-96px)] w-[min(192px,calc(100%-24px))] overflow-y-auto rounded-xl bg-(--x-chip) p-2 shadow-2xl" role="menu" aria-label="시점과 인물 모양">
      <p class="m-0 px-2 pb-1 pt-1 text-(length:--x-text-xs) text-white/50">시점</p>
      <button v-for="[label, key] in [['카메라','0'],['정면','1'],['측면','3'],['탑뷰','7']]" :key="label" type="button" class="flex w-full items-center justify-between rounded-md px-3 text-left text-(length:--x-text-sm) font-bold text-white hover:bg-white/10" :class="isMo ? 'h-11' : 'h-8'" data-act="viewpoint" :data-val="label">{{ label }}<span class="text-white/45">{{ key }}</span></button>
      <div class="my-1.5 border-t border-white/10" />
      <p class="m-0 px-2 pb-1 text-(length:--x-text-xs) text-white/50">인물 모양</p>
      <button type="button" class="flex w-full items-center gap-2 rounded-md px-3 text-left text-(length:--x-text-sm) font-bold" :class="[isMo ? 'h-11' : 'h-8', s.actorStyle === 'mannequin' ? 'bg-(--x-warning-bg) text-(--x-brand-hover)' : 'text-white hover:bg-white/10']" data-act="actor-style" data-val="mannequin">♟ 마네킹</button>
      <button type="button" class="flex w-full items-center gap-2 rounded-md px-3 text-left text-(length:--x-text-sm) font-bold" :class="[isMo ? 'h-11' : 'h-8', s.actorStyle === 'block' ? 'bg-(--x-warning-bg) text-(--x-brand-hover)' : 'text-white hover:bg-white/10']" data-act="actor-style" data-val="block">⬡ 블록 프리비즈</button>
    </div>

    <!-- 실행취소·캡처·이름 태그 팝업 -->
    <div v-if="toolMenu" class="absolute bottom-[76px] right-3 z-40 max-h-[calc(100%-96px)] w-[min(240px,calc(100%-24px))] overflow-y-auto rounded-xl bg-(--x-chip) p-2 shadow-2xl" role="menu" aria-label="실행 취소와 표시">
      <div class="flex gap-2">
        <button type="button" class="flex min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/15 text-(length:--x-text-sm) font-bold text-white hover:bg-white/10" :class="isMo ? 'h-11' : 'h-9'" data-act="undo"><Undo2 :size="14" />실행 취소</button>
        <button type="button" class="flex min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/15 text-(length:--x-text-sm) font-bold text-white hover:bg-white/10" :class="isMo ? 'h-11' : 'h-9'" data-act="redo"><Redo2 :size="14" />다시 실행</button>
      </div>
      <button type="button" class="mt-1.5 flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 text-(length:--x-text-sm) font-bold text-white hover:bg-white/10" :class="isMo ? 'h-11' : 'h-9'" data-act="capture"><Camera :size="14" />캡쳐</button>
      <p class="m-0 px-1 pb-1 pt-2.5 text-(length:--x-text-xs) text-white/50">표시</p>
      <button type="button" :aria-pressed="s.toggles.labels" class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left hover:bg-white/10" data-act="labels">
        <span class="flex h-6 w-6 items-center justify-center rounded-sm bg-(--x-warning-bg) text-(--x-brand-hover)">🏷</span>
        <span class="min-w-0 flex-1"><span class="block text-(length:--x-text-sm) font-bold text-white">이름 태그</span><span class="block text-(length:--x-text-xs) text-white/50">인물·카메라 이름표</span></span>
        <span class="relative h-6 w-11 shrink-0 rounded-full" :class="s.toggles.labels ? 'bg-(--x-brand)' : 'bg-white/25'"><span class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow" :class="s.toggles.labels ? 'right-0.5' : 'left-0.5'" /></span>
      </button>
      <button type="button" :aria-pressed="camGizmo" class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left hover:bg-white/10" data-act="gizmo">
        <span class="flex h-6 w-6 items-center justify-center rounded-sm bg-white/10 text-white/80">◎</span>
        <span class="min-w-0 flex-1"><span class="block text-(length:--x-text-sm) font-bold text-white">카메라 기즈모</span><span class="block text-(length:--x-text-xs) text-white/50">도면·무대 표시 · 촬영본은 유지</span></span>
        <span class="relative h-6 w-11 shrink-0 rounded-full" :class="camGizmo ? 'bg-(--x-brand)' : 'bg-white/25'"><span class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow" :class="camGizmo ? 'right-0.5' : 'left-0.5'" /></span>
      </button>
      <button type="button" :aria-pressed="bigCapsule" class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left hover:bg-white/10" data-act="capsule">
        <span class="flex h-6 w-6 items-center justify-center rounded-sm bg-(--x-warning-bg) text-(--x-brand-hover)">✎</span>
        <span class="min-w-0 flex-1"><span class="block text-(length:--x-text-sm) font-bold text-white">큰 툴 캡슐</span><span class="block text-(length:--x-text-xs) text-white/50">꺼도 도면·무대 전환은 남습니다</span></span>
        <span class="relative h-6 w-11 shrink-0 rounded-full" :class="bigCapsule ? 'bg-(--x-brand)' : 'bg-white/25'"><span class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow" :class="bigCapsule ? 'right-0.5' : 'left-0.5'" /></span>
      </button>
    </div>

    <!-- 타임라인 확장 패널 (실제 화면: 컷·액션/마스터, MASTER TIME 트랙) -->
    <!-- 캡슐과 한 덩어리 (Cha 2026-12-16): 같은 너비·같은 중심, 캡슐 바로 위에 붙음 -->
    <div v-if="expanded" class="absolute left-1/2 z-30 w-[min(880px,96%)] -translate-x-1/2 rounded-t-2xl bg-(--x-elevated) p-2.5 shadow-2xl" :class="isMo ? 'bottom-[68px]' : 'bottom-[60px]'" aria-label="마스터 타임라인 패널">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-1 py-1 text-(length:--x-text-xs) text-white/80">
        <span class="tabular-nums">{{ Math.round(s.playhead / 100 * 240) }} / 240 f · {{ (s.playhead / 10).toFixed(2) }}s</span>
        <label class="flex items-center gap-2">컷 길이 <input value="10" aria-label="컷 길이 초" class="h-7 w-14 rounded-sm bg-black/40 px-2 text-white outline-none"> s</label>
        <label class="flex items-center gap-2">fps <select aria-label="fps" class="h-7 rounded-sm bg-black/40 px-1.5 text-white outline-none"><option>24</option><option>30</option></select></label>
        <label class="flex items-center gap-2">무빙 곡선 <select aria-label="무빙 곡선" class="h-7 rounded-sm bg-black/40 px-1.5 text-white outline-none"><option>가감속</option><option>일정</option></select></label>
      </div>
      <XTabs v-model="masterTab" class="mt-1.5" size="sm" label="타임라인 종류" :tabs="[{ value: 'cut', label: '▦ 컷·액션' }, { value: 'master', label: '◉ 마스터 타임라인' }]" />
      <div class="relative mt-2 overflow-hidden rounded-lg bg-black/60">
        <div class="grid text-(length:--x-text-xs)" style="grid-template-columns:110px 1fr">
          <div class="border-b border-white/10 px-2.5 py-1.5 font-bold tracking-wide text-white/85">MASTER TIME</div>
          <div class="relative flex justify-between border-b border-white/10 px-1 py-1.5 tabular-nums text-white/45"><span v-for="n in [0,2,4,6,8,10]" :key="n">|{{ n }}s</span></div>
          <template v-for="row in [['예은','sit · OFF','left:62%;width:36%;background:repeating-linear-gradient(45deg,var(--x-border-strong) 0 6px,var(--x-chip) 6px 12px);color:var(--x-white)'],['진서','walk','left:1%;width:97%;background:var(--x-bb-blue-500);color:var(--x-white)'],['서영','act · OFF','left:1%;width:97%;background:repeating-linear-gradient(45deg,var(--x-border-strong) 0 6px,var(--x-chip) 6px 12px);color:var(--x-white)'],['CAM1 · 와이드','CAM1 · 와이드 · wide · 진서가 정문으로 들어와 서쪽 복도를 따라 북쪽 복도로 가서 카운터 앞에서…','left:1%;width:97%;background:var(--x-bb-green-700);color:var(--x-white)']]" :key="row[0]">
            <div class="border-b border-white/5 px-2.5 py-2 font-semibold text-white/90">{{ row[0] }}</div>
            <div class="relative border-b border-white/5"><span class="absolute top-1/2 -translate-y-1/2 truncate rounded-sm px-2 py-1 font-semibold" :style="row[2]">{{ row[1] }}</span></div>
          </template>
        </div>
        <span aria-hidden="true" class="absolute bottom-0 top-0 w-px bg-(--x-brand)" :style="{ left: `calc(110px + (100% - 110px) * ${s.playhead / 100})` }" />
      </div>
    </div>

    <!-- 키 선택 모달: 모션 / 카메라 수정 -->
    <XModal v-if="keyModal" class="z-50" size="sm" :title="keyModal === 'motion' ? '키 모션 수정' : '키 카메라 수정'" :subtitle="`${Math.round(s.playhead / 10)}초 키`" @close="keyModal = ''">
      <XTabs v-model="keyModal" size="sm" fill label="키 종류" :tabs="[{ value: 'motion', label: '인물 모션' }, { value: 'camera', label: '카메라' }]" />
      <template v-if="keyModal === 'motion'">
        <p class="m-0 mt-3 text-(length:--x-text-sm) font-bold text-white">{{ s.selected.type === '인물' ? s.selected.name : '진서' }}</p>
        <p class="m-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-white/55">· 의도: 정문으로 들어와 서쪽 복도를 따라 북쪽 복도로 가서 카운터 앞에서</p>
        <input type="search" aria-label="동작 검색" placeholder="동작 검색 · 문장을 적고 Enter = AI가 바꾸기" class="mt-2.5 h-10 w-full rounded-lg border border-white/15 bg-black/40 px-3 text-(length:--x-text-xs) text-white outline-none placeholder:text-white/40">
        <p class="m-0 mt-2.5 text-(length:--x-text-xs) font-semibold text-(--x-brand-hover)">★ 추천</p>
        <button v-for="[title, meta] in [['물건 앞으로 가서 몸 숙여 집어 다른 곳에 놓기','물건 다루기 · 8.2s · 0.0m/s · CMU 전체 목록'],['물건 앞으로 가서 쪼그려 집어 다른 곳에 놓기','앉기·일어서기 · 8.8s · 0.0m/s · CMU 전체 목록'],['물건 앞으로 가서 집어 다른 곳에 놓기','물건 다루기 · 9.4s · 0.0m/s · CMU 전체 목록']]" :key="meta" type="button" class="block w-full rounded-md px-3 py-1.5 text-left hover:bg-white/10" data-act="motion-pick" :data-val="title">
          <span class="block text-(length:--x-text-xs) font-semibold text-white">{{ title }}</span>
          <span class="block text-(length:--x-text-xs) text-white/45">{{ meta }}</span>
        </button>
      </template>
      <template v-else>
        <p class="m-0 mt-3 text-(length:--x-text-xs) font-semibold text-white/60">▶ 표준 화각 (FOV Anchor Scale)</p>
        <div class="mt-1.5 flex flex-wrap gap-1">
          <button v-for="[deg, name] in [['180°','EWS'],['107°','WS'],['84°','MW'],['63°','W'],['47°','MID'],['29°','CU'],['18°','MCU'],['12°','TIGHT'],['8°','ECU']]" :key="deg" type="button" class="rounded-md px-1.5 py-1 text-center leading-tight" :class="fov === deg ? 'bb-fill-brand border border-(--x-brand) bg-(--x-brand)/15 text-(--x-brand-hover) font-bold' : 'border border-transparent bg-white/10 text-white/80 hover:bg-white/15'" data-act="fov" :data-val="deg"><span class="block text-(length:--x-text-xs)">{{ deg }}</span><span class="block text-(length:--x-text-xs)">{{ name }}</span></button>
        </div>
        <div class="mt-3 flex flex-col gap-2 text-(length:--x-text-xs)">
          <label class="flex items-center gap-2 text-white/70"><span class="w-28 shrink-0">↗ 렌즈 (Lens)</span><select aria-label="렌즈" class="h-9 min-w-0 flex-1 rounded-md bg-black/40 px-2 text-white outline-none"><option>8mm (원형 어안) - 180°</option><option>24mm - 84°</option><option>35mm - 63°</option></select></label>
          <label class="flex items-center gap-2 text-white/70"><span class="w-28 shrink-0">🎬 카메라 무브 (Move)</span><select aria-label="카메라 무브" class="h-9 min-w-0 flex-1 rounded-md bg-black/40 px-2 text-white outline-none"><option>Static (고정)</option><option>아크(오빗)</option><option>돌리 인</option></select></label>
          <label class="flex items-center gap-2 text-white/70"><span class="w-28 shrink-0">▶ 앵글 (Angle)</span><select aria-label="앵글" class="h-9 min-w-0 flex-1 rounded-md bg-black/40 px-2 text-white outline-none"><option>Eye-Level (아이레벨)</option><option>하이앵글</option><option>로우앵글</option></select></label>
        </div>
        <div class="mt-3 flex items-center gap-2 text-(length:--x-text-xs) text-white/70"><span>↕ 높이 Z (m)</span><span class="flex-1" /><span class="rounded-sm bg-black/40 px-2.5 py-1 tabular-nums text-white">{{ camZ.toFixed(2) }}</span></div>
        <input type="range" min="0" max="8" step="0.05" :value="camZ" aria-label="카메라 높이" class="mt-1.5 w-full accent-(--x-brand)" @input="camZ = Number($event.target.value)">
        <div class="mt-1.5 flex flex-wrap gap-1">
          <button v-for="[label, z] in [['웜즈 0.15',0.15],['로우 0.5',0.5],['눈높이 1.55',1.55],['하이 2.8',2.8],['부감 7.5',7.5]]" :key="label" type="button" class="rounded-full px-2.5 py-1 text-(length:--x-text-xs) font-semibold" :class="camZ === z ? 'bb-fill-brand border border-(--x-brand) bg-(--x-brand)/15 text-(--x-brand-hover)' : 'border border-transparent bg-white/10 text-white/75 hover:bg-white/15'" data-act="cam-z" :data-val="z">{{ label }}</button>
        </div>
      </template>
      <button type="button" class="mt-4 h-11 w-full rounded-lg text-(length:--x-text-sm) font-bold text-black" style="background:var(--x-brand)" data-act="key-modal-close">수정 적용</button>
    </XModal>

    <!-- 하단 타임라인 바 -->

    <!-- Baku 내부 에이전트 편집 패널 (내부 전용, 실제 실행 목업) -->
    <section v-if="agentOpen" class="absolute right-3 top-14 z-40 max-h-[calc(100%-130px)] w-[min(360px,94%)] overflow-y-auto rounded-xl bg-(--x-elevated) p-4 shadow-2xl" role="dialog" aria-label="블렌더 연동해서 편집하기">
      <div class="flex items-start justify-between gap-2">
        <h3 class="m-0 text-(length:--x-text-base) font-bold text-white">블렌더 연동해서 편집하기 <span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">내부 전용</span></h3>
        <button type="button" aria-label="닫기" class="flex h-7 w-7 items-center justify-center rounded-md text-white/60 hover:bg-white/10 hover:text-white" data-act="agent-close">✕</button>
      </div>
      <p class="m-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-white/55">블렌더와 연동해 장면을 편집해요. 제품 내장·사용자 배포가 아니며, 실제 Baku 실행은 목업이에요.</p>
      <label class="mt-3 block text-(length:--x-text-xs) font-semibold text-white/70">자연어 지시
        <textarea v-model="agentInstruction" rows="3" aria-label="자연어 지시 입력" class="mt-1.5 w-full resize-y rounded-lg border border-white/15 bg-black/50 p-2.5 text-(length:--x-text-sm) leading-relaxed text-white outline-none placeholder:text-white/40 focus:border-(--x-brand)" placeholder="예: 장독대를 1.2m 옮기고 렌즈를 35mm로 바꿔줘" />
      </label>
      <button type="button" style="background:var(--x-brand);color:var(--x-black)" class="mt-2 w-full rounded-lg text-(length:--x-text-sm) font-bold" :class="isMo ? 'h-11' : 'h-9'" data-act="agent-preview">diff 미리보기</button>
      <div v-if="agentDiff" class="mt-3 rounded-lg border border-white/12 bg-black/40 p-3" aria-label="diff 미리보기">
        <p class="m-0 text-(length:--x-text-xs) font-bold text-white">변경 diff {{ agentDiff === 'applied' ? '· 반영됨' : '· 승인 전' }}</p>
        <ul class="m-0 mt-2 list-none space-y-1 p-0 font-mono text-(length:--x-text-xs) leading-relaxed">
          <li class="text-(--x-error-soft)">- 장독대 x: 2.4</li>
          <li class="text-(--x-success)">+ 장독대 x: 3.6</li>
          <li class="text-(--x-error-soft)">- 카메라 렌즈: 24mm</li>
          <li class="text-(--x-success)">+ 카메라 렌즈: 35mm</li>
        </ul>
        <p class="m-0 mt-2 text-(length:--x-text-xs) text-white/50">의도 외 변경 0건 · 승인해야 반영돼요</p>
        <div class="mt-2.5 flex gap-2">
          <button v-if="agentDiff === 'preview'" type="button" style="background:var(--x-brand);color:var(--x-black)" class="flex-1 rounded-lg text-(length:--x-text-sm) font-bold" :class="isMo ? 'h-11' : 'h-8'" data-act="agent-apply">승인 후 반영</button>
          <button type="button" class="flex-1 rounded-lg border border-white/20 text-(length:--x-text-sm) font-bold text-white hover:border-(--x-brand)" :class="isMo ? 'h-11' : 'h-8'" data-act="agent-rollback">롤백</button>
        </div>
        <p v-if="agentSnapshot" class="m-0 mt-2 text-(length:--x-text-xs) text-(--x-success)">{{ agentSnapshot }}</p>
      </div>
      <div class="mt-3 border-t border-white/10 pt-2.5">
        <p class="m-0 text-(length:--x-text-xs) font-bold text-white/60">조건부 채택 조건</p>
        <ul class="m-0 mt-1.5 list-none space-y-1 p-0 text-(length:--x-text-xs) leading-relaxed text-white/55">
          <li>· 서버 별도 프로세스 실행</li>
          <li>· ba 0.6.1 버전 고정 (업그레이드 시 재검증)</li>
          <li>· 검증된 연산 범위만 사용</li>
          <li>· diff 사람 승인 후 반영</li>
          <li>· 스냅샷/.blend 저장 의무</li>
        </ul>
      </div>
    </section>

    <div class="absolute bottom-3 left-1/2 z-30 flex w-[min(880px,96%)] -translate-x-1/2 items-center gap-1 bg-(--x-chip)/97 px-2.5 py-1.5 shadow-2xl" :class="expanded ? 'rounded-b-2xl rounded-t-none' : 'rounded-full'" aria-label="타임라인">
      <button type="button" :aria-expanded="expanded" aria-label="타임라인 확장" class="flex shrink-0 items-center justify-center rounded-full text-white/70 hover:text-white" :class="isMo ? 'h-11 w-8' : 'h-8 w-6'" data-act="expand">⠿⌃</button>
      <button type="button" :aria-label="s.playing ? '일시정지' : '재생'" class="bb-fill-brand flex shrink-0 items-center justify-center rounded-full border border-(--x-brand) font-bold text-(--x-brand-hover) hover:bg-(--x-brand)/15" :class="isMo ? 'h-11 w-11' : 'h-9 w-9'" data-act="play"><Pause v-if="s.playing" :size="15" /><Play v-else :size="15" /></button>
      <button type="button" aria-label="처음으로" class="shrink-0 px-1 text-(length:--x-text-sm) text-white/70 hover:text-white" data-act="seek-start">«</button>
      <span class="shrink-0 text-(length:--x-text-sm) font-bold tabular-nums text-(--x-brand)">00:{{ String(Math.floor(s.playhead / 10)).padStart(2, '0') }}</span>
      <button type="button" aria-label="끝으로" class="shrink-0 px-1 text-(length:--x-text-sm) text-white/70 hover:text-white" data-act="seek-end">»⏭</button>
      <span class="relative min-w-10 flex-1">
        <button v-for="m in keyMarks" :key="m" type="button" :aria-label="`키프레임 ${m}% 선택`" class="bb-fill-brand-hover absolute -top-1.5 z-10 h-3 min-h-0! w-3 min-w-0! rotate-45 p-0 border border-black/40 bg-(--x-brand-hover) hover:bg-white" :style="{ left: `calc(${m}% - 6px)` }" data-act="key-select" :data-val="m" />
        <input type="range" min="0" max="100" :value="s.playhead" aria-label="재생 위치" class="w-full accent-(--x-brand)" @input="s.playhead = Number($event.target.value)">
      </span>
      <button type="button" aria-label="추가" class="shrink-0 px-1 text-(length:--x-text-base) text-white/80 hover:text-white" data-act="add-menu">＋</button>
      <button type="button" :aria-expanded="viewMenu" aria-label="시점과 인물 모양" class="flex shrink-0 items-center justify-center rounded-full text-white/80 hover:text-white" :class="isMo ? 'h-11 w-11' : 'h-8 w-8'" data-act="view-menu"><Eye :size="15" /></button>
      <span class="group relative shrink-0">
        <button type="button" class="bb-fill-brand flex items-center gap-1 rounded-full border border-(--x-brand) px-3 text-(length:--x-text-xs) font-bold text-(--x-brand-hover) hover:bg-(--x-brand)/15" :class="isMo ? 'h-11' : 'h-8'" data-act="key-add">◆ 키 넣기</button>
        <span role="tooltip" class="pointer-events-none absolute bottom-full right-0 z-50 mb-2 hidden w-72 rounded-lg bg-(--x-elevated) p-3 text-left text-(length:--x-text-xs) leading-relaxed text-white/90 shadow-2xl group-hover:block"><strong class="text-white">지금 시각에 키 넣기·K</strong> — 고른 인물·소품(없으면 카메라), 카메라 시점에서는 보이는 구도 — 현재 화면이나 선택 항목에 이 기능을 실행합니다. 실행 전 주변 설명과 현재 선택을 확인하세요.</span>
      </span>
      <button type="button" aria-label="폴더" class="hidden shrink-0 items-center justify-center rounded-full text-white/80 hover:text-white sm:flex" :class="isMo ? 'h-11 w-11' : 'h-8 w-8'" data-act="toast" data-val="폴더를 열면 자동 저장이 켜집니다 — 목업이에요"><FolderOpen :size="14" /></button>
      <button type="button" :aria-expanded="toolMenu" aria-label="실행 취소·캡쳐·표시 메뉴" class="flex shrink-0 items-center justify-center rounded-full text-white/80 hover:text-white" :class="isMo ? 'h-11 w-11' : 'h-8 w-8'" data-act="tool-menu"><Settings :size="15" /></button>
    </div>
  </div>
</template>
