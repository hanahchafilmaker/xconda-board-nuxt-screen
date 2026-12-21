<!-- 이미지 도구 — 12 PC/태블릿 · mo-27 모바일
     목록·카드 공통 틀(lists/ListScreenShell.vue)이 device prop으로 이 본문을 고른다.
     기기별 본문은 원문 그대로 보존했고(이름 충돌만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { ref } from 'vue'
import BlocksThumbnailCardGrid from '~/components/blocks/ThumbnailCardGrid.vue'
import BlocksSearchFilterBar from '~/components/blocks/SearchFilterBar.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

const sidebarCollapsed = ref(false)
const toolFilter = ref('all')

// ── pc-12 (pc) 공통 블록 데이터 ──
const pcTools = [
  {
    "tool": "Flex Board",
    "title": "플렉스보드",
    "category": "스튜디오",
    "description": "같은 인물·공간으로 컷마다 스토리보드",
    "href": "#screen-41",
    "titleClass": "text-(length:--x-text-sm) leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[133.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Blocking Board",
    "title": "블로킹보드",
    "category": "스튜디오",
    "description": "프롬프트로 3D 동선·카메라, Seedance로 바로",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[133.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Turn",
    "title": "턴",
    "category": "스튜디오",
    "description": "사진 1장으로 360° 가상 세트",
    "href": "#screen-09",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[133.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "이미지 생성",
    "title": "이미지 생성",
    "category": "이미지",
    "description": "Seedream 5.5 · GPT Image 2 · Nano Banana 등",
    "href": "#screen-10",
    "titleClass": "text-xs leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[133.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Director's Cut",
    "title": "디렉터스 컷",
    "category": "이미지",
    "description": "그림체 + 대본 → 9컷 스토리보드",
    "href": "#screen-16",
    "titleClass": "text-xs leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[133.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Art Director Pro",
    "title": "아트 디렉터 프로",
    "category": "이미지",
    "description": "이미지 1장에서 키프레임 6장",
    "titleClass": "text-xs leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "SceneSnap",
    "title": "씬 스냅",
    "category": "이미지",
    "description": "모든 컷에서 같은 인물",
    "href": "#screen-10",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "YouTube Ref",
    "title": "유튜브 레퍼런스",
    "category": "이미지",
    "description": "유튜브 영상의 느낌으로 스토리보드",
    "href": "#screen-10",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Director's Sequence",
    "title": "디렉터스 시퀀스",
    "category": "이미지",
    "description": "키프레임 + 줄거리 → 8장면",
    "href": "#screen-10",
    "titleClass": "text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Face Swap",
    "title": "얼굴 바꾸기",
    "category": "이미지",
    "description": "원래 얼굴을 다른 얼굴로 정확히",
    "href": "#screen-11",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Expression Transformer",
    "title": "표정 변환",
    "category": "이미지",
    "description": "표정·시점·크기를 바꿔요",
    "href": "#screen-11",
    "titleClass": "text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "ClothSwap",
    "title": "의상 바꾸기",
    "category": "이미지",
    "description": "옷 부분을 칠하면 참고 옷으로",
    "href": "#screen-11",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "이미지 업스케일",
    "title": "이미지 업스케일",
    "category": "이미지",
    "description": "저화질 사진 → 4K (Topaz)",
    "href": "#screen-11",
    "titleClass": "text-xs leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "배경 지우기",
    "title": "배경 지우기",
    "category": "이미지",
    "href": "#screen-11",
    "titleClass": "text-xs leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[97.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "CineGrade · AI 색보정",
    "title": "색보정",
    "category": "이미지",
    "description": "영화 장면의 색을 AI가 그대로",
    "titleClass": "text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Cinematic Image Blender",
    "title": "이미지 블렌드",
    "category": "이미지",
    "description": "인물 + 배경 합치기",
    "titleClass": "text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Auto Angle Generator",
    "title": "자동 앵글",
    "category": "이미지",
    "description": "이미지 1장에서 최대 34각도",
    "href": "#screen-11",
    "titleClass": "text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "SpinAngle",
    "title": "스핀 앵글",
    "category": "이미지",
    "description": "원 위에서 카메라 자리 고르기",
    "href": "#screen-11",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Arrow View",
    "title": "화살표 시점",
    "category": "이미지",
    "description": "화살표를 그리면 그 시점으로",
    "href": "#screen-11",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[97.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "영상 생성",
    "title": "영상 생성",
    "category": "영상",
    "description": "Seedance 2.5 · Kling 4.0 · Veo 3.1 등",
    "href": "#screen-13",
    "titleClass": "text-xs leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[133.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Lip Sync",
    "title": "립싱크",
    "category": "영상",
    "description": "어떤 목소리에도 입 모양 맞추기",
    "href": "#screen-16",
    "titleClass": "text-(length:--x-text-sm) leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[97.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "SeedAudio",
    "title": "SeedAudio",
    "category": "오디오",
    "description": "스튜디오 · 보이스 · 드라마 · 템플릿",
    "href": "#screen-17",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[97.5px] w-[176.66px] shrink-0"
  }
]

// ── pc-12 (pc) 공통 블록 데이터 ──
const toolFilterOptions = [
  {
    "value": "all",
    "label": "전체"
  },
  {
    "value": "studio",
    "label": "스튜디오"
  },
  {
    "value": "image",
    "label": "이미지"
  },
  {
    "value": "video",
    "label": "영상"
  },
  {
    "value": "audio",
    "label": "오디오"
  }
]

const filter = ref('all')

</script>

<template>
  
  <div class="flex" style="height:830px">
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="min-w-0 flex-1 overflow-y-auto px-14 pt-6 pb-4">
    <div class="flex w-[1120px] flex-col gap-0">
      <p class="shrink-0 text-(length:--x-text-sm) leading-[20px]">전체 도구</p>
      <div class="flex h-[67px] shrink-0 items-center justify-between">
        <div class="flex shrink-0 flex-col justify-center">
          <h2 class="text-(length:--x-text-2xl) font-semibold leading-[36px]">전체 도구</h2>
          <p class="mt-1 text-sm leading-[21px]">22개 · 하고 싶은 일로 찾으세요</p>
        </div>
        <BlocksSearchFilterBar search-placeholder="예: 얼굴, 4K, 각도, 립싱크" search-class="h-[45px] w-[320px] shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
      </div>
      <BlocksSearchFilterBar v-model="toolFilter" :options="toolFilterOptions" filter-class="flex h-[46px] shrink-0 items-center gap-2" button-variant="outline" button-class="h-9 shrink-0 whitespace-nowrap px-4 text-(length:--x-text-xs) text-(--x-text)" active-class="toggle-active" />
      <BlocksThumbnailCardGrid :items="pcTools" variant="thumb" grid-class="mt-3 grid w-[1120px] shrink-0 grid-cols-6 gap-3" />
    </div>
  </div>
  </div>

</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
