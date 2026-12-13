<!-- 41 태블릿 · Flex Board — 운영레포 flexboard-v2 UI 구조·라벨 반영, 정적 목업 -->
<script setup>
import { ref } from 'vue'
import { useFlexBoard } from '~/composables/useFlexBoard'
import FlexCutCard from '~/components/FlexCutCard.vue'
import { Download, Expand, GripVertical, Pencil, Sparkles } from '@lucide/vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { vAutoAnimate } from '@formkit/auto-animate/vue'
const { cuts, selectedId, onVoiceCommand, bbLink, scenePackage, projectLink, sendToBlocking: sendToBlockingBase, refLightboxIndex, refChips, refItems, refReorder, cutLightboxIndex, cutItems } = useFlexBoard()
const sendToBlocking = (event) => sendToBlockingBase(event, shotLength.value)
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
<section id="screen-ta-41" class="screen flex flex-col" data-title="41 태블릿 · Flex Board" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-[56px] items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI 제작 맡기기</Button>
    <div class="flex-1" />
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[14px]">개인 ✦ 52,587</span></a>
    <a href="#screen-ta-05" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-[32px] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">스튜디오</p>
    <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">어떻게 시작할까요?</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">인물·공간 준비</p>
    <Button as="a" href="#screen-ta-07" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">캐릭터 시트</Button>
    <Button as="a" href="#screen-ta-08" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 시트</Button>
    <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">Turn</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">연출 — 둘 중 하나</p>
    <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[39px] justify-start whitespace-nowrap rounded-md bg-(--x-chip) px-3 font-semibold text-(--x-brand) text-[12px]">Flex Board</Button>
    <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">Blocking Board</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">이미지</p>
    <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 생성</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">전체 도구 보기</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">영상</p>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">영상 생성</Button>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
  </nav>
  <main class="min-h-0 flex-1 overflow-y-auto px-[32px] py-5">
    <div class="flex items-center gap-2">
      <h1 class="m-0 text-[20px] font-bold">Flex Board</h1>
      <span class="rounded-full border border-(--x-border) bg-(--x-chip) px-2 py-0.5 text-[11px] text-(--x-text-3)">스토리보드 프로젝트</span>
      <span class="text-[12px] text-(--x-text-3)">저장됨</span>
    </div>
    <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p>
        <div class="mt-3 space-y-1 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-[12px] leading-snug text-(--x-text-2)">
        <p class="m-0">인증 전에는 하루 1회 무료로 쓸 수 있어요. 본인인증을 마치면 제한이 풀려요.</p>
        <p class="m-0">AI 처음 실행 ✦ 200 · 수정해 다시 실행할 때마다 ✦ 200 · 쓰지 않으면 0크레딧 · 새 그림은 장당 별도예요.</p>
        </div>
    <div class="mt-4 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-4">
      <div class="flex items-center justify-between">
        <h2 class="m-0 text-[14px] font-bold">Scene 설정</h2>
        <span class="text-[12px] text-(--x-text-3)">저장됨</span>
      </div>
      <label class="mt-3 block text-[12px] font-semibold text-(--x-text-3)">시나리오</label>
      <div class="mt-1.5 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-3 text-[13px] leading-relaxed text-(--x-text-soft)">아침 카페. 창가에 앉은 주인공이 떠나기로 한 결심을 상대에게 말하려 한다. 상대가 문을 열고 들어온다.</div>
      <p class="m-0 mt-1 text-[12px] text-(--x-text-3)">연출하고 싶은 장면을 입력하세요.</p>
      <div class="mt-3 flex flex-wrap items-center gap-1.5">
        <span class="text-[12px] font-semibold text-(--x-text-3)">장르</span><SegmentControl v-model="genre" aria-label="장르" variant="chips" :options="genres" />
      </div>
      <div class="mt-2 flex flex-wrap items-center gap-1.5">
        <span class="text-[12px] font-semibold text-(--x-text-3)">톤 / 무드</span><SegmentControl v-model="tone" aria-label="톤 / 무드" variant="chips" :options="tones" />
      </div>
      <div class="mt-3 flex items-center justify-between text-[13px]">
        <span class="font-semibold text-(--x-text-3)">패널 수</span>
        <span class="flex items-center gap-2"><button type="button" aria-label="패널 수 줄이기" class="flex h-7 w-7 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="panelCount <= 1" :title="panelCount <= 1 ? '패널은 최소 1개예요' : undefined" @click="panelCount = Math.max(1, panelCount - 1)">−</button><strong>{{ panelCount }}</strong><button type="button" aria-label="패널 수 늘리기" class="flex h-7 w-7 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="panelCount >= 12" :title="panelCount >= 12 ? '패널은 최대 12개예요' : undefined" @click="panelCount = Math.min(12, panelCount + 1)">+</button></span>
      </div>
      <div class="mt-2.5 flex items-center justify-between text-[13px]">
        <span class="font-semibold text-(--x-text-3)">샷 길이</span>
        <SegmentControl v-model="shotLength" aria-label="샷 길이" variant="chips" :options="shotLengths" />
      </div>
      <div class="mt-3 border-t border-(--x-border) pt-3">
        <p class="m-0 text-[12px] font-semibold text-(--x-text-3)">참조 자산</p>
        <div class="mt-2 flex flex-wrap gap-1.5"><button v-for="(chip, i) in refChips" :key="chip.id" v-bind="refReorder.bind(chip, i)" type="button" style="--ref-radius:999px" :aria-label="`${chip.text}, @Image${i + 1}, 전체 ${refChips.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="flex items-center gap-1 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-2.5 py-1 text-[12px] text-(--x-text) cursor-pointer transition hover:border-(--x-border-strong) hover:bg-(--x-border) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="refLightboxIndex = i"><span data-ref-handle aria-hidden="true" class="ref-chip-handle -ml-1 flex items-center text-(--x-text-dim)"><GripVertical :size="12" /></span><span class="rounded-full bg-(--x-brand) px-1 py-px text-[11px] font-bold text-black">@Image{{ i + 1 }}</span>{{ chip.text }}</button></div><p class="m-0 mt-1.5 text-[12px] text-(--x-text-3)">끌어서 순서 바꾸기 · 프롬프트에서는 @Image1부터 이 순서로 불러요</p><span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span>
        <LibraryReferencePanel target="flex" compact :accept="['image','character','background','video','audio']" :limit="12" class="mt-2" />
      </div>
      <div class="mt-3 border-t border-(--x-border) pt-3">
        <p class="m-0 text-[12px] font-semibold text-(--x-text-3)">프롬프트 입력 방식</p>
        <SegmentControl v-model="promptMode" aria-label="프롬프트 입력 방식" variant="chips" class="mt-2" :options="promptModes" />
      </div>
    </div>
    <div class="mt-4">
      <div class="flex flex-wrap items-center gap-2">
        <SegmentControl v-model="viewMode" aria-label="시트 / 패널" tone="neutral" size="sm" class="w-[140px] shrink-0" :options="viewModes" />
        <span class="text-[12px] text-(--x-text-3)">6개 CUT</span>
        <div class="flex-1" />
        <Button as="a" href="#screen-ta-41" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">텍스트 프리뷰 생성 · ✦ 200</Button>
        <Button as="a" href="#screen-ta-41" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">시트 다운로드</Button>
        <Button as="a" href="#screen-ta-41" class="h-[34px] whitespace-nowrap border border-(--x-border) bg-transparent px-4 text-[12px] font-bold text-(--x-text) hover:border border-(--x-border) bg-transparent/90">이미지 생성</Button>
      </div>
      <p class="m-0 mt-1.5 text-[12px] text-(--x-text-3)">스토리보드 검토에는 크레딧이 들지 않습니다 · 편집할 CUT을 선택해 이미지 설정을 수정하세요</p>
    </div>
    <VueDraggableNext v-model="cuts" tag="div" class="mt-3 grid grid-cols-3 gap-3" handle=".cut-drag-handle" :animation="150" ghost-class="cut-drag-ghost" chosen-class="cut-drag-chosen" v-auto-animate>
    <FlexCutCard v-for="(cut, i) in cuts" :key="cut.id" :cut="cut" :index="i" :selected="cut.id === selectedId" :confirmed="bbLink.confirmed && bbLink.cutId === cut.id" :bb-desc="bbLink.desc" :bb-meta="`${bbLink.camera} · ${bbLink.people}`" variant="ta" @select="selectedId = cut.id" @expand="cutLightboxIndex = i" />
    </VueDraggableNext>
    <div class="mt-4 border-t border-(--x-border) pt-3">
      <div class="flex flex-wrap items-center gap-2">
        <Button as="a" href="#screen-ta-41" variant="outline" class="h-[36px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Sparkles :size="13" /> 프롬프트 자동 보정</Button>
        <span class="flex items-center gap-1.5 text-[12px] text-(--x-text-soft)"><span class="flex h-5 w-9 items-center rounded-full bg-(--x-brand) px-0.5"><span class="ml-auto h-4 w-4 rounded-full bg-black" /></span>연속성 참조</span>
        <div class="flex-1" />
        <span class="text-[12px] text-(--x-text-3)">장면 패키지 총 {{ scenePackage.totalSec }}초 · 컷 {{ scenePackage.items.length }}개<span v-if="projectLink"> · 프로젝트 연결됨</span></span> <EditCommandBar @command="onVoiceCommand" />
        <Button as="a" href="#screen-ta-42" @click="sendToBlocking" variant="outline" class="h-[36px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">Blocking Board로 보내기</Button>
        <Button as="a" href="#screen-ta-13" class="h-[36px] shrink-0 whitespace-nowrap bg-(--x-brand) px-4 text-[12px] font-bold text-black hover:bg-(--x-brand)/90">영상으로 보내기</Button>
      </div>
    </div>
  </main>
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
