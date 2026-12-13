<!-- 41 PC · Flex Board — 운영레포 flexboard-v2 UI 구조·라벨 반영, 정적 목업 (no logic, no API) -->
<script setup>
import { ref } from 'vue'
import { useFlexBoard } from '~/composables/useFlexBoard'
import FlexCutCard from '~/components/FlexCutCard.vue'
import { Download, Expand, GripVertical, Pencil, Sparkles, Compass, Globe } from '@lucide/vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { vAutoAnimate } from '@formkit/auto-animate/vue'
const { cuts, selectedId, onVoiceCommand, bbLink, scenePackage, projectLink, sendToBlocking: sendToBlockingBase, refLightboxIndex, refChips, refItems, refReorder, cutLightboxIndex, cutItems } = useFlexBoard()
const sendToBlocking = (event) => sendToBlockingBase(event, shotLength.value)
const sidebarOpen = ref(true)
const genre = ref('드라마')
const genres = ['드라마','광고','애니메이션'].map((v) => ({ value: v, label: v }))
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
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3 text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI 제작 맡기기</Button>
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
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">옷 바꾸기</Button>
      <p class="px-2 pt-3 pb-1 x-aux">영상</p>
      <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">영상 생성</Button>
      <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
      <p class="px-2 pt-3 pb-1 x-aux">오디오 · 커뮤니티</p>
      <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
      <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">전체 도구 보기</Button>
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
        <div class="mt-3 space-y-1 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-2.5 py-2 text-[12px] leading-snug text-(--x-text-2)">
          <p class="m-0">인증 전에는 하루 1회 무료로 쓸 수 있어요. 본인인증을 마치면 제한이 풀려요.</p>
          <p class="m-0">AI 처음 실행 ✦ 200 · 수정해 다시 실행할 때마다 ✦ 200 · 쓰지 않으면 0크레딧 · 새 그림은 장당 별도예요.</p>
        </div>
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
        <span class="flex items-center gap-2"><button type="button" aria-label="패널 수 줄이기" class="flex h-7 w-7 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="panelCount <= 1" :title="panelCount <= 1 ? '패널은 최소 1개예요' : undefined" @click="panelCount = Math.max(1, panelCount - 1)">−</button><strong>{{ panelCount }}</strong><button type="button" aria-label="패널 수 늘리기" class="flex h-7 w-7 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) disabled:opacity-40" :disabled="panelCount >= 12" :title="panelCount >= 12 ? '패널은 최대 12개예요' : undefined" @click="panelCount = Math.min(12, panelCount + 1)">+</button></span>
      </div>
      <div class="mt-2.5 flex items-center justify-between text-[13px]">
        <span class="font-semibold text-(--x-text-3)">샷 길이</span>
        <SegmentControl v-model="shotLength" aria-label="샷 길이" variant="chips" :options="shotLengths" />
      </div>
      <div class="mt-3 shrink-0 border-t border-(--x-border) pt-3">
        <p class="m-0 text-[12px] font-semibold text-(--x-text-3)">참조 자산</p>
        <div class="mt-2 flex flex-wrap gap-1.5"><button v-for="(chip, i) in refChips" :key="chip.id" v-bind="refReorder.bind(chip, i)" type="button" style="--ref-radius:999px" :aria-label="`${chip.text}, @Image${i + 1}, 전체 ${refChips.length}개 중 ${i + 1}번째. 방향키로 순서 바꾸기`" class="flex items-center gap-1 whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-chip) px-2.5 py-1 text-[12px] text-(--x-text) cursor-pointer transition hover:border-(--x-border-strong) hover:bg-(--x-border) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="refLightboxIndex = i"><span data-ref-handle aria-hidden="true" class="ref-chip-handle -ml-1 flex items-center text-(--x-text-dim)"><GripVertical :size="12" /></span><span class="rounded-full bg-(--x-brand) px-1 py-px text-[11px] font-bold text-black">@Image{{ i + 1 }}</span>{{ chip.text }}</button></div><p class="m-0 mt-1.5 x-aux">끌어서 순서 바꾸기 · 프롬프트에서는 @Image1부터 이 순서로 불러요</p><span class="sr-only" role="status" aria-live="polite">{{ refReorder.liveMessage.value }}</span>
        <LibraryReferencePanel target="flex" compact :accept="['image','character','background','video','audio']" :limit="12" class="mt-2" />
      </div>
      <div class="mt-3 shrink-0 border-t border-(--x-border) pt-3">
        <p class="m-0 text-[12px] font-semibold text-(--x-text-3)">프롬프트 입력 방식</p>
        <SegmentControl v-model="promptMode" aria-label="프롬프트 입력 방식" variant="chips" class="mt-2" :options="promptModes" />
      </div>
        </div>
      </div>
      <div class="flex min-h-0 min-w-0 flex-1 flex-col px-5 py-5">
      <div class="flex flex-wrap items-center gap-2">
        <SegmentControl v-model="viewMode" aria-label="시트 / 패널" tone="neutral" size="sm" class="w-[140px] shrink-0" :options="viewModes" />
        <span class="text-[12px] text-(--x-text-3)">6개 CUT</span>
        <div class="flex-1" />
        <Button as="a" href="#screen-41" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">텍스트 프리뷰 생성 · ✦ 200</Button>
        <Button as="a" href="#screen-41" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">시트 다운로드</Button>
        <Button as="a" href="#screen-41" variant="outline" class="x-btn-secondary h-[34px] whitespace-nowrap border-(--x-border-strong) bg-(--x-elevated) px-4 text-[12px] text-(--x-text) hover:bg-(--x-hover) hover:text-(--x-text)">이미지 생성</Button>
      </div>
      <p class="m-0 mt-1.5 x-aux">스토리보드 검토에는 크레딧이 들지 않습니다 · 편집할 CUT을 선택해 이미지 설정을 수정하세요</p>
        <VueDraggableNext v-model="cuts" tag="div" class="mt-3 grid min-h-0 flex-1 grid-cols-3 gap-3 overflow-y-auto pr-1" handle=".cut-drag-handle" :animation="150" ghost-class="cut-drag-ghost" chosen-class="cut-drag-chosen" v-auto-animate>
    <FlexCutCard v-for="(cut, i) in cuts" :key="cut.id" :cut="cut" :index="i" :selected="cut.id === selectedId" :confirmed="bbLink.confirmed && bbLink.cutId === cut.id" :bb-desc="bbLink.desc" :bb-meta="`${bbLink.camera} · ${bbLink.people}`" variant="pc" @select="selectedId = cut.id" @expand="cutLightboxIndex = i" />
        </VueDraggableNext>
        <div class="mt-3 shrink-0 border-t border-(--x-border) pt-3">
      <div class="flex flex-wrap items-center gap-2">
        <Button as="a" href="#screen-41" variant="outline" class="h-[36px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Sparkles :size="13" /> 프롬프트 자동 보정</Button>
        <span class="flex items-center gap-1.5 text-[12px] text-(--x-text-soft)"><span class="flex h-5 w-9 items-center rounded-full bg-(--x-brand) px-0.5"><span class="ml-auto h-4 w-4 rounded-full bg-black" /></span>연속성 참조</span>
        <div class="flex-1" />
        <span class="text-[12px] text-(--x-text-3)">장면 패키지 총 {{ scenePackage.totalSec }}초 · 컷 {{ scenePackage.items.length }}개<span v-if="projectLink"> · 프로젝트 연결됨</span></span> <EditCommandBar @command="onVoiceCommand" />
        <Button as="a" href="#screen-42" @click="sendToBlocking" variant="outline" class="h-[36px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">Blocking Board로 보내기</Button>
        <Button as="a" href="#screen-13" class="x-btn-primary h-[36px] shrink-0 whitespace-nowrap px-4 text-[12px]">영상으로 보내기</Button>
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
