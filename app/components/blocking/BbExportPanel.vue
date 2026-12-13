<!-- 블로킹보드 레포 내보내기 화면 UI 그대로 — 핵심 1 영문 프롬프트 · 핵심 2 무빙 영상(MP4) · 핵심 3 ZIP · 이미지 PNG.
     정적 목업, 계산 로직 없음 (프롬프트 변환·녹화·ZIP 생성은 실연동 몫). -->
<script setup>
import { ref } from 'vue'
import { toast } from 'vue-sonner'

const props = defineProps({ device: { type: String, default: 'pc' } })
const emit = defineEmits(['close'])
const isMo = props.device === 'mo'
const btn = isMo ? 'h-11' : 'h-8'

const sourceConfig = ref('ALL')
const sourceConfigs = [
  { value: 'T0', label: 'T0 · 텍스트만' },
  { value: 'F1', label: 'F1 · 첫·끝 프레임' },
  { value: 'V1', label: 'V1 · 프리비즈 영상' },
  { value: 'R1', label: 'R1 · 인물·공간 레퍼런스' },
  { value: 'ALL', label: 'ALL · 전체 소스' },
]
const promptMode = ref('board')
const promptModes = [
  { value: 'board', label: '보드 → 씨댄스 · 구조 보존 (권장)' },
  { value: 'natural', label: '현재 문장 → 자연어 개선 (AI)' },
  { value: 'package', label: '씬 → 파트·컷 패키지 내보내기' },
]
const promptResult = ref('')
function runConvert() {
  promptResult.value = 'A wide shot inside the room. Character A walks toward the table while character B turns to face the window, camera holding a steady medium framing.'
  toast.success('변환했어요 — 좌표 제거됨')
}
async function copyText(text, label) {
  try { await navigator.clipboard.writeText(text); toast.success(`${label} 복사했어요`) }
  catch { toast.info('복사할 수 없어요 — 직접 선택해 복사해 주세요') }
}
const blockPreviz = ref(false)
const capsulePreviz = ref(false)
const zipItems = ref([
  { label: '프롬프트 · 고른 소스 구성만', on: true },
  { label: '한국어 검수본 함께 담기', on: true },
  { label: '업로드 안내 (첨부 순서)', on: true },
  { label: '파트별 MP4 동선 가이드', on: true },
  { label: '캐릭터·공간 레퍼런스 이미지 원본', on: false },
  { label: '컷 요청 JSON', on: true },
  { label: '컷별 첫·끝 프레임 PNG (3D 렌더 · 느림)', on: false },
])
const pngOptions = ['첫 + 끝 프레임 (씨댄스)', '현재 프레임 (3D)', '첫 프레임만 (카메라 뷰)', '끝 프레임만 (카메라 뷰)', '무대 레이아웃 (1280×720)', '무빙 시퀀스 (프레임 스트립)', '콘택트 시트 (카메라별)']
function onAction(e) {
  const a = e.target.closest('[data-act]')?.dataset.act
  if (!a) return
  if (a === 'convert') runConvert()
  else if (a === 'copy-result') copyText(promptResult.value || '변환 결과가 아직 없어요', '결과를')
  else if (a === 'copy-ir') copyText('{"source":"xconda-blocking-board","cuts":6}', 'IR JSON을')
  else if (a === 'copy-source') copyText(promptResult.value || '변환 결과가 아직 없어요', '선택한 소스로 프롬프트를')
  else if (a === 'zip') toast.success('ZIP 한 번에 내려받기 — 목업이라 파일은 만들지 않아요')
  else if (a === 'mp4') toast.info('MP4는 클레이 프리뷰를 실시간으로 녹화해요 — 목업에서는 녹화하지 않아요')
  else if (a === 'video-tool') toast.info('체험판에서는 영상 툴로 보낼 수 없습니다 — 운영에서 열립니다')
  else if (a.startsWith('png:')) toast.success(`${a.slice(4)} PNG 저장 — 목업이라 파일은 만들지 않아요`)
  else if (a === 'editor') toast.info('Seedance 2.5 Prompt Editor를 여는 자리예요')
  else if (a === 'decide') toast.info('정할 것이 있어요 — 답을 적용하고 다시 만들 수 있어요')
}
</script>

<template>
  <div class="x-scrim absolute inset-0 z-40 flex items-start justify-center overflow-y-auto bg-black/60 p-4" @click.self="emit('close')">
    <div role="dialog" aria-modal="true" aria-label="내보내기 화면" class="x-modal my-auto w-full max-w-[860px] rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-5 shadow-[0_12px_40px_rgba(0,0,0,0.55)]" @click="onAction">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h2 class="m-0 text-[20px] font-bold">📤 내보내기</h2>
          <p class="m-0 mt-1 text-[13px] leading-relaxed text-(--x-text-3)">핵심은 ① 영문 프롬프트와 ② MP4 동선 가이드 — 레퍼런스 이미지까지 ZIP 한 번에 묶을 수 있습니다.</p>
        </div>
        <button type="button" aria-label="닫기" class="flex shrink-0 items-center justify-center rounded-md text-(--x-text-3) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="isMo ? 'h-11 w-11' : 'h-8 w-8'" @click="emit('close')">✕</button>
      </div>

      <!-- 핵심 1 영문 프롬프트 -->
      <section class="mt-5 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-4" aria-label="영문 프롬프트">
        <h3 class="m-0 flex items-center gap-2 text-[15px] font-bold">🎬 영문 프롬프트 <span class="rounded-full bg-(--x-brand)/15 px-2 py-0.5 text-[12px] font-bold text-(--x-brand)">핵심 1</span></h3>
        <div class="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" data-act="editor" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">🎬 Seedance 2.5 영문 에디터 열기</button>
          <span class="text-[12px] text-(--x-success)">✓ 좌표 제거됨</span>
          <span class="text-[12px] text-(--x-warning)">⚠ 보드 수정됨</span>
        </div>
        <p class="m-0 mt-4 text-[12px] font-semibold">복사할 소스 구성</p>
        <div class="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label="복사할 소스 구성">
          <button v-for="c in sourceConfigs" :key="c.value" type="button" role="radio" :aria-checked="sourceConfig === c.value" class="rounded-full border px-3 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[btn, sourceConfig === c.value ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) text-(--x-text-3) hover:text-(--x-text)']" @click="sourceConfig = c.value">{{ c.label }}</button>
        </div>
        <p class="m-0 mt-1.5 text-[12px] text-(--x-text-3)">선택한 구성에 맞춰 프롬프트와 첨부 순서를 함께 바꿉니다. 첨부 파일은 씨댄스 화면에서 직접 올려 주세요.</p>
        <p class="m-0 mt-4 text-[12px] font-semibold">Seedance Prompt Studio <span class="ml-1 rounded bg-(--x-chip) px-1.5 py-0.5 text-[12px] text-(--x-text-3)">BOARD-FIRST</span></p>
        <div class="mt-1.5 flex flex-col gap-1.5" role="radiogroup" aria-label="프롬프트 변환 방식">
          <button v-for="m in promptModes" :key="m.value" type="button" role="radio" :aria-checked="promptMode === m.value" class="rounded-md border px-3 text-left text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="[btn, promptMode === m.value ? 'border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : 'border-(--x-border) text-(--x-text) hover:bg-(--x-chip)']" @click="promptMode = m.value">{{ m.label }}</button>
        </div>
        <p class="m-0 mt-1.5 text-[12px] leading-relaxed text-(--x-text-3)">기존 연출 문장은 그대로 두고, 블로킹이 증명한 사실(위치·시간·거리)만 문장 뒤에 자연어로 덧붙입니다.</p>
        <label class="mt-3 block text-[12px] font-semibold" for="bb-export-prompt">English · Seedance 입력용</label>
        <textarea id="bb-export-prompt" v-model="promptResult" rows="3" class="mt-1.5 w-full resize-y rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card-muted) p-3 text-[13px] leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)" placeholder="변환 실행을 누르면 영문 프롬프트가 여기에 나와요" />
        <p class="m-0 mt-1.5 text-[12px] text-(--x-text-3)">Video IR에서 생성된 결과입니다. 편집 후에도 좌표 및 내부 키 노출 여부를 검사합니다.</p>
        <div class="mt-3 flex flex-wrap gap-2">
          <button type="button" data-act="convert" class="rounded-md bg-(--x-brand) px-4 text-[13px] font-bold text-black hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">변환 실행</button>
          <button type="button" data-act="copy-result" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">결과 복사</button>
          <button type="button" data-act="copy-ir" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">IR JSON 복사</button>
          <button type="button" data-act="copy-source" class="rounded-md border border-(--x-brand) bg-(--x-brand)/10 px-3 text-[12px] font-bold text-(--x-brand) hover:bg-(--x-brand)/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">선택한 소스로 프롬프트 복사</button>
        </div>
      </section>

      <!-- 핵심 2 무빙 영상 -->
      <section class="mt-4 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-4" aria-label="무빙 영상">
        <h3 class="m-0 flex items-center gap-2 text-[15px] font-bold">🎥 무빙 영상 <span class="rounded-full bg-(--x-brand)/15 px-2 py-0.5 text-[12px] font-bold text-(--x-brand)">핵심 2</span></h3>
        <p class="m-0 mt-2 text-[13px] font-semibold">🎥 무빙 영상 (MP4) <span class="font-normal text-(--x-text-3)">씨댄스용 (MP4 · 4–30초 규격)</span></p>
        <div class="mt-2 flex flex-col gap-2 text-[13px]">
          <label class="flex items-center gap-2"><input v-model="blockPreviz" type="checkbox" class="h-4 w-4 accent-(--x-brand)">블록 프리비즈 (사람 → 블록 스탠드인) · 끄면 기본: 마네킹</label>
          <label class="flex items-center gap-2"><input v-model="capsulePreviz" type="checkbox" class="h-4 w-4 accent-(--x-brand)">캡슐 대역 (사람 → 줄무늬 캡슐) · 끄면 기본: 마네킹 + 인물 사진</label>
        </div>
        <p class="m-0 mt-2 text-[12px] text-(--x-text-3)">MP4는 클레이 프리뷰를 실시간으로 녹화합니다. 영상 출력 대기</p>
        <div class="mt-3 flex flex-wrap gap-2">
          <button type="button" data-act="mp4" class="rounded-md bg-(--x-brand) px-4 text-[13px] font-bold text-black hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">🎥 무빙 영상 (MP4) 내보내기</button>
          <button type="button" data-act="video-tool" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">🎬 영상 툴로 보내기</button>
        </div>
      </section>

      <!-- 핵심 3 ZIP + 이미지 -->
      <section class="mt-4 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-4" aria-label="한 번에 내보내기">
        <h3 class="m-0 flex items-center gap-2 text-[15px] font-bold">⚡ 한 번에 내보내기 (ZIP) <span class="rounded-full bg-(--x-brand)/15 px-2 py-0.5 text-[12px] font-bold text-(--x-brand)">핵심 3</span></h3>
        <div class="mt-2 flex flex-col gap-2 text-[13px]">
          <label v-for="item in zipItems" :key="item.label" class="flex items-center gap-2"><input v-model="item.on" type="checkbox" class="h-4 w-4 accent-(--x-brand)">{{ item.label }}</label>
        </div>
        <div class="mt-3 flex flex-wrap gap-2">
          <button type="button" data-act="zip" class="rounded-md bg-(--x-brand) px-4 text-[13px] font-bold text-black hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">⚡ ZIP 한 번에 내려받기</button>
          <button type="button" data-act="zip" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">📦 컷 패키지 내보내기</button>
        </div>
        <h4 class="m-0 mt-5 text-[13px] font-bold">📦 이미지 · 🖼 PNG 저장</h4>
        <div class="mt-2 flex flex-wrap gap-1.5">
          <button v-for="p in pngOptions" :key="p" type="button" :data-act="`png:${p}`" class="rounded-full border border-(--x-border) px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">{{ p }}</button>
        </div>
        <div class="mt-4 flex flex-wrap items-center gap-2 rounded-md border border-(--x-warning)/50 bg-(--x-warning)/10 p-3 text-[13px]">
          <span class="font-semibold">정할 것이 있어요</span>
          <button type="button" data-act="decide" class="rounded-md border border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text) hover:bg-(--x-chip) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="btn">답 적용하고 다시 만들기</button>
        </div>
      </section>
    </div>
  </div>
</template>
