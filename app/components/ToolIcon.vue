<!-- 도구 카드 아이콘: 도구 이름 → Lucide 아이콘(실루엣) + 도구별 지배 색(dominant hue).
     구글 AI 아이덴티티 원칙: 도구마다 대표 색 하나(--x-tool-*, tailwind.css 토큰),
     호버/포커스 시 hue-shift 에너지 색 글로우(main.css .tool-icon 규칙).
     카테고리 뱃지는 대표 색 틴트로 표시해 색만으로 도구를 구분할 수 있게 한다.
     variant=row: 아이콘 박스 + 카테고리 뱃지 한 줄 (홈·전체 도구 카드 상단)
     variant=thumb: pc-12 카드의 빈 썸네일 자리(80×60)를 아이콘 박스로 채움 (뱃지 없음)
     variant=box: 작은 아이콘 박스만 -->
<script setup>
import { computed } from 'vue'
import {
  AudioLines, Blend, Camera, Clapperboard, Drama, Eraser, Film, ImagePlus,
  LayoutGrid, Mic, MousePointer2, Move3d, Orbit, Palette, Rotate3d, Scaling,
  ScanFace, Shirt, SlidersHorizontal, SquarePlay, SquareUserRound, Users, Video,
} from '@lucide/vue'

const props = defineProps({
  tool: { type: String, required: true },
  variant: { type: String, default: 'row' },
})

const CAT_LABEL = { studio: '스튜디오', image: '이미지', video: '영상', audio: '오디오' }

// [아이콘, 카테고리, 대표 색 토큰 접미사]
const TOOLS = {
  'Flex Board': [LayoutGrid, 'studio', 'flex'],
  'Blocking Board': [Move3d, 'studio', 'blocking'],
  'Turn': [Orbit, 'studio', 'turn'],
  '캐릭터 시트': [SquareUserRound, 'studio', 'character'],
  '이미지 생성': [ImagePlus, 'image', 'image-gen'],
  "Director's Cut": [Clapperboard, 'image', 'directors-cut'],
  'Art Director Pro': [Palette, 'image', 'art-director'],
  'SceneSnap': [Users, 'image', 'scenesnap'],
  'YouTube Ref': [SquarePlay, 'image', 'youtube-ref'],
  "Director's Sequence": [Film, 'image', 'directors-sequence'],
  'Face Swap': [ScanFace, 'image', 'face-swap'],
  'Expression Transformer': [Drama, 'image', 'expression'],
  'ClothSwap': [Shirt, 'image', 'clothswap'],
  '이미지 업스케일': [Scaling, 'image', 'upscale'],
  '배경 지우기': [Eraser, 'image', 'bg-remove'],
  'CineGrade · AI 색보정': [SlidersHorizontal, 'image', 'cinegrade'],
  'Cinematic Image Blender': [Blend, 'image', 'blender'],
  'Auto Angle Generator': [Camera, 'image', 'auto-angle'],
  'SpinAngle': [Rotate3d, 'image', 'spinangle'],
  'Arrow View': [MousePointer2, 'image', 'arrow-view'],
  '영상 생성': [Video, 'video', 'video-gen'],
  'Lip Sync': [AudioLines, 'video', 'lip-sync'],
  'SeedAudio': [Mic, 'audio', 'seedaudio'],
}

const entry = computed(() => TOOLS[props.tool] || [ImagePlus, 'image', 'image-gen'])
const icon = computed(() => entry.value[0])
const catLabel = computed(() => CAT_LABEL[entry.value[1]])
// 대표 색·에너지 색을 CSS 변수로 내려 main.css 글로우 규칙이 쓰게 한다
const toolStyle = computed(() => ({
  '--tool': `var(--x-tool-${entry.value[2]})`,
  '--tool-energy': `var(--x-tool-${entry.value[2]}-energy)`,
}))
</script>

<template>
  <span
    v-if="variant === 'thumb'"
    aria-hidden="true"
    class="tool-icon tool-icon-box flex h-[60px] w-[80px] shrink-0 items-center justify-center rounded border"
    :data-tool="tool"
    :style="toolStyle"
  >
    <component :is="icon" :size="26" :stroke-width="1.7" />
  </span>
  <span
    v-else-if="variant === 'box'"
    aria-hidden="true"
    class="tool-icon tool-icon-box flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
    :data-tool="tool"
    :style="toolStyle"
  >
    <component :is="icon" :size="16" :stroke-width="1.8" />
  </span>
  <span v-else class="tool-icon mb-2.5 flex items-center gap-2" :data-tool="tool" :style="toolStyle">
    <span
      aria-hidden="true"
      class="tool-icon-box flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) border"
    >
      <component :is="icon" :size="18" :stroke-width="1.8" />
    </span>
    <span
      class="tool-icon-badge whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-bold leading-[14px]"
    >{{ catLabel }}</span>
  </span>
</template>
