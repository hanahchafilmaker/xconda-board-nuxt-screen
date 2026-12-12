<!-- 41 모바일 · Flex Board — 운영레포 flexboard-v2 UI 구조·라벨 반영, 정적 목업 -->
<script setup>
import { computed, ref } from 'vue'
import { buildScenePackage, saveFlexBlockingProjectLink, sendCutToBlocking, useFlexBlockingLink, useFlexBlockingProjectLink, validateScenePackage } from '~/composables/useFlexBlockingLink'
import { toast } from 'vue-sonner'
import { parseVoiceCommand } from '~/composables/useVoiceCommands'
import { ArrowLeft, Download, Ellipsis, Expand, Folder, GripVertical, House, Image as ImageIcon, Pencil, Play, Sparkles } from '@lucide/vue'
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
const genreOptions = ['드라마', '멜로', '스릴러'].map((v) => ({ value: v, label: v }))
const genre = ref('드라마')
const toneOptions = ['따뜻한', '긴장된'].map((v) => ({ value: v, label: v }))
const tone = ref('따뜻한')
const panelCount = ref(6)
const shotLengthOptions = ['3초', '5초', '10초'].map((v) => ({ value: v, label: v }))
const shotLength = ref('5초')
const viewMode = ref('sheet')
const continuity = ref(true)
</script>

<template>
<section id="mo-41" class="screen" data-title="41 모바일 · Flex Board" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:8px;overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5">
<Button as="a" href="#mo-03" variant="outline" aria-label="뒤로" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><ArrowLeft :size="15" /></Button>
<strong class="ml-2 whitespace-nowrap text-[15px]">Flex Board</strong>
<span class="flex-1" />
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-2.5 py-1.5 text-[13px] text-(--x-text)">✦ 52,587</span>
</header>
<main class="px-4 pb-6 pt-4">
<p class="mb-1 text-[13px] text-(--x-text-3)">스토리보드 프로젝트 · 저장됨</p>
<h1 class="mb-3 text-[20px] font-extrabold tracking-[-0.3px]">시나리오를 컷으로 나누기</h1>
<FreeToolNotice />
<FlexAiPriceNotice />
<label class="block text-[12px] font-semibold text-(--x-text-3)">시나리오</label>
<div class="mt-1.5 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-3 text-[13px] leading-relaxed text-(--x-text-soft)">아침 카페. 창가에 앉은 주인공이 떠나기로 한 결심을 상대에게 말하려 한다. 상대가 문을 열고 들어온다.</div>
<p class="m-0 mt-1 text-[11px] text-(--x-text-3)">연출하고 싶은 장면을 입력하세요.</p>
<div class="mt-3 flex flex-wrap items-center gap-1.5"><span class="text-[12px] font-semibold text-(--x-text-3)">장르</span><SegmentControl v-model="genre" variant="chips" aria-label="장르" :options="genreOptions" /></div>
<div class="mt-2 flex flex-wrap items-center gap-1.5"><span class="text-[12px] font-semibold text-(--x-text-3)">톤 / 무드</span><SegmentControl v-model="tone" variant="chips" aria-label="톤 / 무드" :options="toneOptions" /></div>
<div class="mt-3 flex items-center justify-between text-[13px]"><span class="font-semibold text-(--x-text-3)">패널 수</span><span class="flex items-center gap-2"><button type="button" aria-label="패널 수 줄이기" :disabled="panelCount <= 1" class="flex h-7 w-7 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" @click="panelCount--">−</button><strong class="min-w-[18px] text-center">{{ panelCount }}</strong><button type="button" aria-label="패널 수 늘리기" :disabled="panelCount >= 12" class="flex h-7 w-7 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" @click="panelCount++">+</button></span></div>
<div class="mt-2.5 flex items-center justify-between text-[13px]"><span class="font-semibold text-(--x-text-3)">샷 길이</span><SegmentControl v-model="shotLength" variant="chips" aria-label="샷 길이" :options="shotLengthOptions" /></div>
<div class="mt-3 flex flex-wrap gap-1.5"><button v-for="(chip, i) in refChips" :key="chip.id" v-bind="refReorder.bind(chip, i)" type="button" style="--ref-radius:999px" :aria-label="`${chip.text}, @Image${i + 1}, 전체 ${refChips.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="flex items-center gap-1 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-2.5 py-1 text-[12px] text-(--x-text) cursor-pointer transition hover:border-(--x-border-strong) hover:bg-(--x-border) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="refLightboxIndex = i"><span data-ref-handle aria-hidden="true" class="ref-chip-handle -ml-1 flex items-center text-(--x-text-dim)"><GripVertical :size="12" /></span><span class="rounded-full bg-(--x-brand) px-1 py-px text-[10px] font-bold text-black">@Image{{ i + 1 }}</span>{{ chip.text }}</button></div><p class="m-0 mt-1.5 text-[11px] text-(--x-text-3)">끌어서 순서 바꾸기 · 프롬프트에서는 @Image1부터 이 순서로 불러요</p><span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span><div class="mt-2"><LibraryReferencePanel target="flex" compact :accept="['image','character','background','video','audio']" :limit="12" /></div>
<div class="mt-4 flex gap-2">
<Button as="a" href="#mo-41" variant="outline" class="h-[42px] flex-1 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">텍스트 프리뷰 생성 · ✦ 200</Button>
<Button as="a" href="#mo-41" class="h-[42px] flex-1 whitespace-nowrap border border-(--x-border) bg-transparent text-[13px] font-bold text-(--x-text) hover:border border-(--x-border) bg-transparent/90">이미지 생성</Button>
</div>
<div class="mb-2 mt-5 flex items-center justify-between">
<h2 class="m-0 text-base font-bold">시트 · 6개 CUT</h2>
<SegmentControl v-model="viewMode" tone="neutral" size="sm" aria-label="시트 패널 보기" :options="[{ value: 'sheet', label: '시트' }, { value: 'panel', label: '패널' }]" class="w-[124px] shrink-0" />
</div>
<p class="m-0 mb-2.5 text-[11px] text-(--x-text-3)">스토리보드 검토에는 크레딧이 들지 않습니다</p>
<VueDraggableNext v-model="cuts" tag="div" class="flex flex-col gap-2" handle=".cut-drag-handle" :animation="150" ghost-class="cut-drag-ghost" chosen-class="cut-drag-chosen" v-auto-animate>
<article v-for="(cut, i) in cuts" :key="cut.id" class="flex gap-3 rounded-(--x-radius-md) border bg-(--x-card-muted) p-2.5" :class="cut.id === selectedId ? 'border-(--x-brand)' : 'border-(--x-border)'" @click="selectedId = cut.id">
<span class="cut-drag-handle flex shrink-0 items-center self-center text-(--x-text-dim)" role="button" aria-label="CUT 순서 바꾸기"><GripVertical :size="14" /></span>
<div class="relative shrink-0 self-center"><img :src="cut.img" :alt="`CUT ${i + 1}`" class="block h-[64px] w-[96px] rounded-(--x-radius-sm) object-cover" loading="lazy"><button type="button" aria-label="크게 보기" class="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-md bg-black/55 text-white/90 backdrop-blur transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click.stop="cutLightboxIndex = i"><Expand :size="13" /></button></div>
<div class="min-w-0 flex-1">
<div class="flex items-center justify-between"><span class="rounded-full bg-(--x-chip) px-2 py-0.5 text-[11px] font-semibold">CUT {{ i + 1 }}</span><span v-if="bbLink.confirmed && bbLink.cutId === cut.id" class="rounded-full bg-(--x-brand) px-2 py-0.5 text-[11px] font-bold text-black">Blocking 확정</span><span class="flex gap-1 text-(--x-text-3)"><Pencil :size="13" /><Download :size="13" /></span></div>
<p class="m-0 mt-1 text-[12px] leading-snug text-(--x-text-soft)">{{ bbLink.confirmed && bbLink.cutId === cut.id ? bbLink.desc : cut.desc }}</p>
<p v-if="bbLink.confirmed && bbLink.cutId === cut.id" class="m-0 mt-1 text-[11px] leading-snug text-(--x-brand)">{{ bbLink.camera }} · {{ bbLink.people }}</p>
<p class="m-0 mt-1 text-[11px] text-(--x-text-3)">{{ `대사 ${cut.dialogue} · 효과음 ${cut.sound}` }}</p>
</div>
</article>
</VueDraggableNext>
<div class="mt-4 flex flex-wrap items-center gap-2">
<Button as="a" href="#mo-41" variant="outline" class="h-[38px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Sparkles :size="13" /> 프롬프트 자동 보정</Button>
<button type="button" :aria-pressed="continuity" class="flex items-center gap-1.5 text-[12px] text-(--x-text-soft)" @click="continuity = !continuity"><span class="flex h-5 w-9 items-center rounded-full px-0.5 transition-colors" :class="continuity ? 'bg-(--x-brand)' : 'bg-(--x-border)'"><span class="h-4 w-4 rounded-full transition-transform" :class="continuity ? 'translate-x-4 bg-black' : 'translate-x-0 bg-(--x-text)'" /></span>연속성 참조</button>
</div>
<div class="mt-3 flex gap-2">
<span class="text-[11px] text-(--x-text-3)">장면 패키지 총 {{ scenePackage.totalSec }}초 · 컷 {{ scenePackage.items.length }}개<span v-if="projectLink"> · 프로젝트 연결됨</span></span> <EditCommandBar @command="onVoiceCommand" />
        <Button as="a" href="#mo-42" @click="sendToBlocking" variant="outline" class="h-[44px] flex-1 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">Blocking Board로 보내기</Button>
<Button as="a" href="#mo-06" class="h-[44px] flex-1 whitespace-nowrap bg-(--x-brand) text-[13px] font-bold text-black hover:bg-(--x-brand)/90">영상으로 보내기</Button>
</div>
</main>
<nav class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><House :size="12" /><span>스튜디오</span></Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><ImageIcon :size="12" /><span>이미지</span></Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Play :size="12" /><span>영상</span></Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Folder :size="12" /><span>프로젝트</span></Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-xs font-normal text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><Ellipsis :size="12" /><span>더보기</span></Button>
</nav>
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
