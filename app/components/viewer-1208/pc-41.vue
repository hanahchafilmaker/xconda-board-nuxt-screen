<!-- 41 PC · Flex Board — 운영레포 flexboard-v2 UI 구조·라벨 반영, 정적 목업 (no logic, no API) -->
<script setup>
import { computed, ref } from 'vue'
import { buildScenePackage, saveFlexBlockingProjectLink, sendCutToBlocking, useFlexBlockingLink, useFlexBlockingProjectLink, validateScenePackage } from '~/composables/useFlexBlockingLink'
import { toast } from 'vue-sonner'
import { parseVoiceCommand } from '~/composables/useVoiceCommands'
import { Download, Expand, GripVertical, Pencil, Sparkles, Compass, Globe } from '@lucide/vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { useReferenceReorder } from '~/composables/useReferenceReorder'
import { vAutoAnimate } from '@formkit/auto-animate/vue'
import cut1 from '~/assets/img/1208/dc6fd0a1d9c236caeea17caab072fe6226f9534f.jpg'
import cut2 from '~/assets/img/1208/edc7b200596758c4c151c75b884ac739692ddaeb.jpg'
import cut3 from '~/assets/img/1208/19ca7127574dc76bb1c12afd682b9a26eaff5cfc.jpg'
import cut4 from '~/assets/img/1208/6b55265a06c091217ba1f4564caaecfe18f529a1.jpg'
import cut5 from '~/assets/img/1208/ccf968fc78265488b2f8e98a173654ea8713604f.jpg'
import cut6 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.jpg'
const cuts = ref([
  { id: 1, img: cut1, durationSec: 5, desc: '창가에 앉은 주인공, 아침 빛이 얼굴에 닿는다', dialogue: '오늘은 꼭 말해야 해.', sound: '새소리, 찻잔 소리' },
  { id: 2, img: cut2, durationSec: 4, desc: '문을 열고 들어오는 상대, 주인공이 고개를 든다', dialogue: '왔어? 앉아.', sound: '문 여는 소리' },
  { id: 3, img: cut3, durationSec: 6, desc: '두 사람이 마주 앉은 미디엄 투샷, 침묵이 흐른다', dialogue: '…할 말이 있어.', sound: '시계 초침' },
  { id: 4, img: cut4, durationSec: 4, desc: '주인공 클로즈업, 결심한 표정으로 입을 연다', dialogue: '나, 떠나기로 했어.', sound: '—' },
  { id: 5, img: cut5, durationSec: 5, desc: '상대의 반응 클로즈업, 놀란 눈빛', dialogue: '뭐라고?', sound: '의자 끄는 소리' },
  { id: 6, img: cut6, durationSec: 6, desc: '창밖으로 시선을 돌리는 두 사람, 와이드 샷', dialogue: '—', sound: '바람 소리' },
])
const selectedId = ref(1)
// 편집 명령창: 음성 받아쓰기가 명령창으로 들어와 "3번 컷 선택", "컷 추가", "컷 삭제"로 처리된다.
function onVoiceCommand(text) {
  const cmd = parseVoiceCommand(text)
  if (!cmd) { toast('컷 명령을 말해 주세요. 예: 3번 컷 선택, 컷 추가, 컷 삭제'); return }
  if (cmd.type === 'select-cut') {
    const cut = cuts.value[cmd.index]
    if (cut) { selectedId.value = cut.id; toast(`${cmd.index + 1}번 컷을 선택했어요.`) }
    else toast('그 번호의 컷이 없어요.')
  } else if (cmd.type === 'add-cut') {
    const id = Math.max(0, ...cuts.value.map((c) => c.id)) + 1
    cuts.value.push({ id, img: cuts.value[cuts.value.length - 1]?.img, durationSec: 5, desc: '새 컷 설명을 적어 주세요', dialogue: '—', sound: '—' })
    selectedId.value = id
    toast('컷을 추가했어요.')
  } else if (cmd.type === 'delete-cut') {
    if (cuts.value.length <= 1) { toast('마지막 컷은 삭제할 수 없어요.'); return }
    const i = cuts.value.findIndex((c) => c.id === selectedId.value)
    if (i >= 0) { cuts.value.splice(i, 1); selectedId.value = cuts.value[Math.max(0, i - 1)].id; toast('선택한 컷을 삭제했어요.') }
  } else {
    toast('컷 명령을 말해 주세요. 예: 3번 컷 선택, 컷 추가, 컷 삭제')
  }
}

// Blocking Board(42) 연동 상태 — 확정 뱃지·카메라·인물 위치 표시용
const bbLink = useFlexBlockingLink()
// 장면 패키지(FB-F04): 컷 길이 누적·총 길이. 보내기 검사(FB-F05·W2-UI04):
// 길이 없음은 차단(빨강), 4~30초 밖은 경고(노랑) 후 진행.
const scenePackage = computed(() => buildScenePackage(cuts.value))
const projectLink = useFlexBlockingProjectLink()
function sendToBlocking(event) {
  const check = validateScenePackage(scenePackage.value, parseInt(shotLength.value, 10))
  if (check.errors.length) {
    event?.preventDefault()
    check.errors.forEach((m) => toast.error(m))
    return
  }
  check.warnings.forEach((m) => toast.warning(m))
  const i = cuts.value.findIndex((c) => c.id === selectedId.value)
  if (i >= 0) sendCutToBlocking(bbLink.value, cuts.value[i], i + 1)
  // 프로젝트 1:1 연결 저장 (FB-B07)
  projectLink.value = { flexProjectId: 'flex-cafe-scene', blockingProjectId: 'blocking-cafe-scene', linkedAt: new Date().toISOString() }
  saveFlexBlockingProjectLink(projectLink.value)
}
// 라이트박스: 참조 칩(플레이스홀더 패널)과 CUT 썸네일(실이미지)을 크게 본다.
const refLightboxIndex = ref(null)
const refChips = ref([
  { id: 1, text: '캐스트 · 주인공', label: '주인공', kind: '인물' },
  { id: 2, text: '캐스트 · 상대', label: '상대', kind: '인물' },
  { id: 3, text: '배경 · 카페', label: '카페', kind: '배경' },
])
const refItems = computed(() => refChips.value.map((c) => ({ label: c.label, kind: c.kind })))
// 칩 순서 = 프롬프트 참조 순서(@Image1…). 끌어서/방향키로 바꾼다.
const refReorder = useReferenceReorder({
  items: () => refChips.value,
  setItems: (list) => { refChips.value = list },
  label: (chip, i) => `${chip.text} @Image${i + 1}`,
})
const cutLightboxIndex = ref(null)
const cutItems = computed(() => cuts.value.map((cut, i) => ({
  src: cut.img, label: `CUT ${i + 1}`, kind: '이미지', meta: cut.desc,
})))
const sidebarOpen = ref(true)

const genre = ref('드라마')
const genres = ['드라마', '멜로', '스릴러'].map((v) => ({ value: v, label: v }))
const tone = ref('따뜻한')
const tones = ['따뜻한', '긴장된', '서정적인'].map((v) => ({ value: v, label: v }))
const panelCount = ref(6)
const shotLength = ref('5초')
const shotLengths = ['3초', '5초', '10초'].map((v) => ({ value: v, label: v }))
const promptMode = ref('auto')
const promptModes = [
  { value: 'auto', label: '프롬프트 자동 보정' },
  { value: 'instant', label: '프롬프트 즉시 적용' },
]
const viewMode = ref('sheet')
const viewModes = [
  { value: 'sheet', label: '시트' },
  { value: 'panel', label: '패널' },
]
</script>

<template>
<section id="screen-41" class="screen" data-title="41 PC · Flex Board" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-23" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">AI에게 물어보기</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3 text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">이용 신청</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent w-9 px-0 justify-center text-[12px] text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="18" :stroke-width="2" class="size-[18px] shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
    <Button as="a" href="#screen-41" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="18" :stroke-width="2" class="size-[18px] shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 w-[108px] shrink-0 justify-between whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px]">개인 ✦ 52,587</span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>
  <div class="flex" style="height:calc(890px - 60px)">
    <aside class="flex w-[206px] shrink-0 flex-col gap-0 overflow-hidden border-r border-(--x-border) px-2.5 py-3" v-show="sidebarOpen">
      <p class="px-2 pt-[8px] pb-[8px] x-aux">메뉴 찾기</p>
      <Button as="a" href="#screen-03" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">홈</Button>
      <Button as="a" href="#screen-18" variant="ghost" class="h-[37px] px-3 justify-between whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
      <p class="px-2 pt-3 pb-1 x-aux">스튜디오</p>
      <Button as="a" href="#screen-06" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">어떻게 시작할까요?</Button>
      <p class="px-2 pt-3 pb-1 x-aux">인물·공간 준비</p>
      <Button as="a" href="#screen-07" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">캐릭터 시트</Button>
      <Button as="a" href="#screen-08" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 시트</Button>
      <Button as="a" href="#screen-09" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">Turn</Button>
      <p class="px-2 pt-3 pb-1 x-aux">연출 — 둘 중 하나</p>
      <Button as="a" href="#screen-41" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap rounded-md bg-(--x-chip) font-semibold text-(--x-brand) text-[12px]">Flex Board</Button>
      <Button as="a" href="#screen-42" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">Blocking Board</Button>
      <p class="px-2 pt-3 pb-1 x-aux">이미지</p>
      <Button as="a" href="#screen-10" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 생성</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 업스케일</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 지우기</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[11px] text-(--x-text)">옷 바꾸기</Button>
      <p class="px-2 pt-3 pb-1 x-aux">영상</p>
      <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[11px] text-(--x-text)">영상 생성</Button>
      <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
      <p class="px-2 pt-3 pb-1 x-aux">오디오 · 커뮤니티</p>
      <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
      <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[11px] text-(--x-text)">전체 도구 보기</Button>
      <div class="flex-1" />
      <Button variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap x-aux" @click="sidebarOpen = false">« 메뉴 접기</Button>
    </aside>
    <main class="flex min-w-0 flex-1">
      <div class="w-[330px] shrink-0 overflow-y-auto border-r border-(--x-border) px-5 py-5">
        <div class="flex items-center gap-2">
          <h1 class="x-h2 m-0">Flex Board</h1>
          <span class="rounded-full border border-(--x-border) bg-(--x-chip) px-2 py-0.5 text-[11px] text-(--x-text-3)">스토리보드 프로젝트</span>
        </div>
        <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p>
        <FreeToolNotice />
        <FlexAiPriceNotice />
        <div class="mt-4">
      <div class="flex items-center justify-between">
        <h2 class="x-h3 m-0">Scene 설정</h2>
        <span class="x-aux">저장됨</span>
      </div>
      <label class="mt-3 block text-[12px] font-semibold text-(--x-text-3)">시나리오</label>
      <div class="mt-1.5 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-3 text-[13px] leading-relaxed text-(--x-text-soft)">아침 카페. 창가에 앉은 주인공이 떠나기로 한 결심을 상대에게 말하려 한다. 상대가 문을 열고 들어온다.</div>
      <p class="m-0 mt-1 x-aux">연출하고 싶은 장면을 입력하세요.</p>
      <div class="mt-3 flex flex-wrap items-center gap-1.5">
        <span class="text-[12px] font-semibold text-(--x-text-3)">장르</span><SegmentControl v-model="genre" aria-label="장르" variant="chips" :options="genres" />
      </div>
      <div class="mt-2 flex flex-wrap items-center gap-1.5">
        <span class="text-[12px] font-semibold text-(--x-text-3)">톤 / 무드</span><SegmentControl v-model="tone" aria-label="톤 / 무드" variant="chips" :options="tones" />
      </div>
      <div class="mt-3 flex items-center justify-between text-[13px]">
        <span class="font-semibold text-(--x-text-3)">패널 수</span>
        <span class="flex items-center gap-2"><button type="button" aria-label="패널 수 줄이기" class="flex h-7 w-7 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="panelCount <= 1" @click="panelCount = Math.max(1, panelCount - 1)">−</button><strong>{{ panelCount }}</strong><button type="button" aria-label="패널 수 늘리기" class="flex h-7 w-7 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="panelCount >= 12" @click="panelCount = Math.min(12, panelCount + 1)">+</button></span>
      </div>
      <div class="mt-2.5 flex items-center justify-between text-[13px]">
        <span class="font-semibold text-(--x-text-3)">샷 길이</span>
        <SegmentControl v-model="shotLength" aria-label="샷 길이" variant="chips" :options="shotLengths" />
      </div>
      <div class="mt-3 border-t border-(--x-border) pt-3">
        <p class="m-0 text-[12px] font-semibold text-(--x-text-3)">참조 자산</p>
        <div class="mt-2 flex flex-wrap gap-1.5"><button v-for="(chip, i) in refChips" :key="chip.id" v-bind="refReorder.bind(chip, i)" type="button" style="--ref-radius:999px" :aria-label="`${chip.text}, @Image${i + 1}, 전체 ${refChips.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="flex items-center gap-1 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-2.5 py-1 text-[12px] text-(--x-text) cursor-pointer transition hover:border-(--x-border-strong) hover:bg-(--x-border) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="refLightboxIndex = i"><span data-ref-handle aria-hidden="true" class="ref-chip-handle -ml-1 flex items-center text-(--x-text-dim)"><GripVertical :size="12" /></span><span class="rounded-full bg-(--x-brand) px-1 py-px text-[10px] font-bold text-black">@Image{{ i + 1 }}</span>{{ chip.text }}</button></div><p class="m-0 mt-1.5 x-aux">끌어서 순서 바꾸기 · 프롬프트에서는 @Image1부터 이 순서로 불러요</p><span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span>
        <LibraryReferencePanel target="flex" compact :accept="['image','character','background','video','audio']" :limit="12" class="mt-2" />
      </div>
      <div class="mt-3 border-t border-(--x-border) pt-3">
        <p class="m-0 text-[12px] font-semibold text-(--x-text-3)">프롬프트 입력 방식</p>
        <SegmentControl v-model="promptMode" aria-label="프롬프트 입력 방식" variant="chips" class="mt-2" :options="promptModes" />
      </div>
        </div>
      </div>
      <div class="flex min-w-0 flex-1 flex-col px-5 py-5">
      <div class="flex items-center gap-2">
        <SegmentControl v-model="viewMode" aria-label="시트 / 패널" tone="neutral" size="sm" class="w-[140px] shrink-0" :options="viewModes" />
        <span class="text-[12px] text-(--x-text-3)">6개 CUT</span>
        <div class="flex-1" />
        <Button as="a" href="#screen-41" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">텍스트 프리뷰 생성 · ✦ 200</Button>
        <Button as="a" href="#screen-41" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">시트 다운로드</Button>
        <Button as="a" href="#screen-41" variant="outline" class="x-btn-secondary h-[34px] whitespace-nowrap border-(--x-border-strong) bg-(--x-elevated) px-4 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이미지 생성</Button>
      </div>
      <p class="m-0 mt-1.5 x-aux">스토리보드 검토에는 크레딧이 들지 않습니다 · 편집할 CUT을 선택해 이미지 설정을 수정하세요</p>
        <VueDraggableNext v-model="cuts" tag="div" class="mt-3 grid flex-1 grid-cols-3 gap-3" handle=".cut-drag-handle" :animation="150" ghost-class="cut-drag-ghost" chosen-class="cut-drag-chosen" v-auto-animate>
    <article v-for="(cut, i) in cuts" :key="cut.id" class="overflow-hidden rounded-(--x-radius-md) border bg-(--x-card-muted)" :class="cut.id === selectedId ? 'border-(--x-brand)' : 'border-(--x-border)'" @click="selectedId = cut.id">
      <div class="relative"><img :src="cut.img" :alt="`CUT ${i + 1}`" class="block h-[150px] w-full object-cover" loading="lazy"><button type="button" aria-label="크게 보기" class="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-md bg-black/55 text-white/90 backdrop-blur transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click.stop="cutLightboxIndex = i"><Expand :size="13" /></button></div>
      <div class="p-2.5">
        <div class="flex items-center justify-between">
          <span class="flex items-center gap-1.5"><span class="cut-drag-handle flex items-center text-(--x-text-dim)" role="button" aria-label="CUT 순서 바꾸기"><GripVertical :size="13" /></span><span class="rounded-full bg-(--x-chip) px-2 py-0.5 text-[11px] font-semibold">CUT {{ i + 1 }}</span><span v-if="bbLink.confirmed && bbLink.cutId === cut.id" class="rounded-full bg-(--x-brand) px-2 py-0.5 text-[11px] font-bold text-black">Blocking 확정</span></span>
          <span class="flex gap-1 text-(--x-text-3)"><Pencil :size="13" /><Download :size="13" /></span>
        </div>
        <p class="m-0 mt-1.5 text-[12px] leading-snug text-(--x-text-soft)">{{ bbLink.confirmed && bbLink.cutId === cut.id ? bbLink.desc : cut.desc }}</p>
        <p v-if="bbLink.confirmed && bbLink.cutId === cut.id" class="m-0 mt-1 text-[11px] leading-snug text-(--x-brand)">{{ bbLink.camera }} · {{ bbLink.people }}</p>
      <dl class="mt-1.5 flex gap-3 text-[11px]"><div class="flex gap-1"><dt class="text-(--x-text-3)">대사</dt><dd class="m-0">{{ cut.dialogue }}</dd></div><div class="flex gap-1"><dt class="text-(--x-text-3)">효과음</dt><dd class="m-0">{{ cut.sound }}</dd></div></dl>
      </div>
    </article>
        </VueDraggableNext>
        <div class="mt-3 border-t border-(--x-border) pt-3">
      <div class="flex flex-wrap items-center gap-2">
        <Button as="a" href="#screen-41" variant="outline" class="h-[36px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Sparkles :size="13" /> 프롬프트 자동 보정</Button>
        <span class="flex items-center gap-1.5 text-[12px] text-(--x-text-soft)"><span class="flex h-5 w-9 items-center rounded-full bg-(--x-brand) px-0.5"><span class="ml-auto h-4 w-4 rounded-full bg-black" /></span>연속성 참조</span>
        <div class="flex-1" />
        <span class="text-[11px] text-(--x-text-3)">장면 패키지 총 {{ scenePackage.totalSec }}초 · 컷 {{ scenePackage.items.length }}개<span v-if="projectLink"> · 프로젝트 연결됨</span></span> <EditCommandBar @command="onVoiceCommand" />
        <Button as="a" href="#screen-42" @click="sendToBlocking" variant="outline" class="h-[36px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">Blocking Board로 보내기</Button>
        <Button as="a" href="#screen-13" class="x-btn-primary h-[36px] whitespace-nowrap px-4 text-[12px]">영상으로 보내기</Button>
      </div>
        </div>
      </div>
    </main>
  </div>
  <ReferenceLightbox v-model="refLightboxIndex" :items="refItems" />
  <ReferenceLightbox v-model="cutLightboxIndex" :items="cutItems" />
</section>
</template>

<style>
/* CUT 드래그 상태 (VueDraggable/Sortable 클래스) */
.cut-drag-handle { cursor: grab; touch-action: none; }
.cut-drag-handle:active { cursor: grabbing; }
.cut-drag-ghost { opacity: 0.35; }
.cut-drag-chosen { border-color: var(--x-brand) !important; }
</style>
