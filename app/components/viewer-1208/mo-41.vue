<!-- 41 모바일 · Flex Board — 운영레포 flexboard-v2 UI 구조·라벨 반영, 정적 목업 -->
<script setup>
import { ref } from 'vue'
import { useFlexBoard } from '~/composables/useFlexBoard'
import FlexCutCard from '~/components/FlexCutCard.vue'
import { ArrowLeft, Download, Ellipsis, Expand, Folder, GripVertical, House, Image as ImageIcon, Pencil, Play, Sparkles } from '@lucide/vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { vAutoAnimate } from '@formkit/auto-animate/vue'
const { cuts, selectedId, onVoiceCommand, bbLink, scenePackage, projectLink, sendToBlocking: sendToBlockingBase, refLightboxIndex, refChips, refItems, refReorder, cutLightboxIndex, cutItems } = useFlexBoard()
const sendToBlocking = (event) => sendToBlockingBase(event, shotLength.value)
const genre = ref('드라마')
const toneOptions = ['따뜻한', '긴장된'].map((v) => ({ value: v, label: v }))
const genreOptions = ['드라마','광고','애니메이션'].map((v) => ({ value: v, label: v }))
const tone = ref('따뜻한')
const panelCount = ref(6)
const shotLengthOptions = ['3초', '5초', '10초'].map((v) => ({ value: v, label: v }))
const shotLength = ref('5초')
const viewMode = ref('sheet')
const continuity = ref(true)
</script>

<template>
<section id="mo-41" class="screen" data-title="41 모바일 · Flex Board" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-border) bg-(--x-bg) px-3.5">
<Button as="a" href="#mo-03" variant="outline" aria-label="뒤로" class="h-11 w-11 shrink-0 border-(--x-border) bg-(--x-chip) px-3 text-(--x-text) hover:bg-(--x-border) hover:text-(--x-text)"><ArrowLeft :size="15" /></Button>
<strong class="ml-2 whitespace-nowrap text-[14px]">Flex Board</strong>
<span class="flex-1" />
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-2.5 py-1.5 text-[13px] text-(--x-text)">✦ 52,587</span>
</header>
<main class="px-4 pb-6 pt-4">
<p class="mb-1 text-[13px] text-(--x-text-3)">스토리보드 프로젝트 · 저장됨</p>
<h1 class="mb-3 text-[20px] font-extrabold tracking-[-0.3px]">시나리오를 컷으로 나누기</h1>
<div class="mb-3 space-y-1 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-[12px] leading-snug text-(--x-text-2)">
<p class="m-0">인증 전에는 하루 1회 무료로 쓸 수 있어요. 본인인증을 마치면 제한이 풀려요.</p>
<p class="m-0">AI 처음 실행 ✦ 200 · 수정해 다시 실행할 때마다 ✦ 200 · 쓰지 않으면 0크레딧 · 새 그림은 장당 별도예요.</p>
</div>
<label class="block text-[12px] font-semibold text-(--x-text-3)">시나리오</label>
<div class="mt-1.5 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-3 text-[13px] leading-relaxed text-(--x-text-soft)">아침 카페. 창가에 앉은 주인공이 떠나기로 한 결심을 상대에게 말하려 한다. 상대가 문을 열고 들어온다.</div>
<p class="m-0 mt-1 text-[12px] text-(--x-text-3)">연출하고 싶은 장면을 입력하세요.</p>
<div class="mt-3 flex flex-wrap items-center gap-1.5"><span class="text-[12px] font-semibold text-(--x-text-3)">장르</span><SegmentControl v-model="genre" variant="chips" aria-label="장르" :options="genreOptions" /></div>
<div class="mt-2 flex flex-wrap items-center gap-1.5"><span class="text-[12px] font-semibold text-(--x-text-3)">톤 / 무드</span><SegmentControl v-model="tone" variant="chips" aria-label="톤 / 무드" :options="toneOptions" /></div>
<div class="mt-3 flex items-center justify-between text-[13px]"><span class="font-semibold text-(--x-text-3)">패널 수</span><span class="flex items-center gap-2"><button type="button" aria-label="패널 수 줄이기" :disabled="panelCount <= 1" :title="panelCount <= 1 ? '패널은 최소 1개예요' : undefined" class="flex h-7 w-7 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" @click="panelCount--">−</button><strong class="min-w-[18px] text-center">{{ panelCount }}</strong><button type="button" aria-label="패널 수 늘리기" :disabled="panelCount >= 12" :title="panelCount >= 12 ? '패널은 최대 12개예요' : undefined" class="flex h-7 w-7 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" @click="panelCount++">+</button></span></div>
<div class="mt-2.5 flex items-center justify-between text-[13px]"><span class="font-semibold text-(--x-text-3)">샷 길이</span><SegmentControl v-model="shotLength" variant="chips" aria-label="샷 길이" :options="shotLengthOptions" /></div>
<div class="mt-3 flex flex-wrap gap-1.5"><button v-for="(chip, i) in refChips" :key="chip.id" v-bind="refReorder.bind(chip, i)" type="button" style="--ref-radius:999px" :aria-label="`${chip.text}, @Image${i + 1}, 전체 ${refChips.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="flex items-center gap-1 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-2.5 py-1 text-[12px] text-(--x-text) cursor-pointer transition hover:border-(--x-border-strong) hover:bg-(--x-border) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="refLightboxIndex = i"><span data-ref-handle aria-hidden="true" class="ref-chip-handle -ml-1 flex items-center text-(--x-text-dim)"><GripVertical :size="12" /></span><span class="rounded-full bg-(--x-brand) px-1 py-px text-[11px] font-bold text-black">@Image{{ i + 1 }}</span>{{ chip.text }}</button></div><p class="m-0 mt-1.5 text-[12px] text-(--x-text-3)">끌어서 순서 바꾸기 · 프롬프트에서는 @Image1부터 이 순서로 불러요</p><span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span><div class="mt-2"><LibraryReferencePanel target="flex" compact :accept="['image','character','background','video','audio']" :limit="12" /></div>
<div class="mt-4 flex gap-2">
<Button as="a" href="#mo-41" variant="outline" class="min-h-[42px] flex-1 whitespace-normal px-2 text-center text-[13px] leading-tight text-(--x-text) border-(--x-border) bg-transparent">텍스트 프리뷰 생성 · ✦ 200</Button>
<Button as="a" href="#mo-41" class="h-[42px] flex-1 whitespace-nowrap border border-(--x-border) bg-transparent text-[13px] font-bold text-(--x-text) hover:border border-(--x-border) bg-transparent/90">이미지 생성</Button>
</div>
<div class="mb-2 mt-5 flex items-center justify-between">
<h2 class="m-0 text-base font-bold">시트 · 6개 CUT</h2>
<SegmentControl v-model="viewMode" tone="neutral" size="sm" aria-label="시트 패널 보기" :options="[{ value: 'sheet', label: '시트' }, { value: 'panel', label: '패널' }]" class="w-[124px] shrink-0" />
</div>
<p class="m-0 mb-2.5 text-[12px] text-(--x-text-3)">스토리보드 검토에는 크레딧이 들지 않습니다</p>
<VueDraggableNext v-model="cuts" tag="div" class="flex flex-col gap-2" handle=".cut-drag-handle" :animation="150" ghost-class="cut-drag-ghost" chosen-class="cut-drag-chosen" v-auto-animate>
<FlexCutCard v-for="(cut, i) in cuts" :key="cut.id" :cut="cut" :index="i" :selected="cut.id === selectedId" :confirmed="bbLink.confirmed && bbLink.cutId === cut.id" :bb-desc="bbLink.desc" :bb-meta="`${bbLink.camera} · ${bbLink.people}`" variant="mo" @select="selectedId = cut.id" @expand="cutLightboxIndex = i" />
</VueDraggableNext>
<div class="mt-4 flex flex-wrap items-center gap-2">
<Button as="a" href="#mo-41" variant="outline" class="h-[38px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Sparkles :size="13" /> 프롬프트 자동 보정</Button>
<button type="button" :aria-pressed="continuity" class="flex items-center gap-1.5 text-[12px] text-(--x-text-soft)" @click="continuity = !continuity"><span class="flex h-5 w-9 items-center rounded-full px-0.5 transition-colors" :class="continuity ? 'bg-(--x-brand)' : 'bg-(--x-border)'"><span class="h-4 w-4 rounded-full transition-transform" :class="continuity ? 'translate-x-4 bg-black' : 'translate-x-0 bg-(--x-text)'" /></span>연속성 참조</button>
</div>
<div class="mt-3 flex flex-wrap items-center gap-2">
<span class="min-w-0 flex-1 basis-full text-[12px] text-(--x-text-3)">장면 패키지 총 {{ scenePackage.totalSec }}초 · 컷 {{ scenePackage.items.length }}개<span v-if="projectLink"> · 프로젝트 연결됨</span></span>
<div class="min-w-0 basis-full"><EditCommandBar @command="onVoiceCommand" /></div>
        <Button as="a" href="#mo-42" @click="sendToBlocking" variant="outline" class="h-[44px] min-w-0 flex-1 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">Blocking Board로 보내기</Button>
<Button as="a" href="#mo-06" class="h-[44px] min-w-0 flex-1 whitespace-nowrap bg-(--x-brand) px-2 text-[12px] font-bold text-black hover:bg-(--x-brand)/90">영상으로 보내기</Button>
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
