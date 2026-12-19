<!-- 이미지 도구 — 12 PC/태블릿 · mo-27 모바일
     목록·카드 공통 틀(lists/ListScreenShell.vue)이 device prop으로 이 본문을 고른다.
     기기별 본문은 원문 그대로 보존했고(이름 충돌만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { ref } from 'vue'
import { Compass, Globe, Menu, Ellipsis, Folder, House, Image as ImageIcon, Play } from '@lucide/vue'
import BlocksThumbnailCardGrid from '~/components/blocks/ThumbnailCardGrid.vue'
import BlocksSearchFilterBar from '~/components/blocks/SearchFilterBar.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// ── pc-12 (pc) ──
const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const sidebarCollapsed = ref(false)
const toolFilter = ref('all')

// ── pc-12 (pc) 공통 블록 데이터 ──
const pcTools = [
  {
    "tool": "Flex Board",
    "title": "Flex Board",
    "category": "스튜디오",
    "description": "같은 인물·공간으로 컷마다 스토리보드",
    "href": "#screen-41",
    "titleClass": "text-(length:--x-text-sm) leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[133.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Blocking Board",
    "title": "Blocking Board",
    "category": "스튜디오",
    "description": "프롬프트로 3D 동선·카메라, Seedance로 바로",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[133.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Turn",
    "title": "Turn",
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
    "title": "Director's Cut",
    "category": "이미지",
    "description": "그림체 + 대본 → 9컷 스토리보드",
    "href": "#screen-16",
    "titleClass": "text-xs leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[133.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Art Director Pro",
    "title": "Art Director Pro",
    "category": "이미지",
    "description": "이미지 1장에서 키프레임 6장",
    "titleClass": "text-xs leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "SceneSnap",
    "title": "SceneSnap",
    "category": "이미지",
    "description": "모든 컷에서 같은 인물",
    "href": "#screen-10",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "YouTube Ref",
    "title": "YouTube Ref",
    "category": "이미지",
    "description": "유튜브 영상의 느낌으로 스토리보드",
    "href": "#screen-10",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Director's Sequence",
    "title": "Director's Sequence",
    "category": "이미지",
    "description": "키프레임 + 줄거리 → 8장면",
    "href": "#screen-10",
    "titleClass": "text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Face Swap",
    "title": "Face Swap",
    "category": "이미지",
    "description": "원래 얼굴을 다른 얼굴로 정확히",
    "href": "#screen-11",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Expression Transformer",
    "title": "Expression Transformer",
    "category": "이미지",
    "description": "표정·시점·크기를 바꿔요",
    "href": "#screen-11",
    "titleClass": "text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "ClothSwap",
    "title": "ClothSwap",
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
    "title": "CineGrade · AI 색보정",
    "category": "이미지",
    "description": "영화 장면의 색을 AI가 그대로",
    "titleClass": "text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Cinematic Image Blender",
    "title": "Cinematic Image Blender",
    "category": "이미지",
    "description": "인물 + 배경 합치기",
    "titleClass": "text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Auto Angle Generator",
    "title": "Auto Angle Generator",
    "category": "이미지",
    "description": "이미지 1장에서 최대 34각도",
    "href": "#screen-11",
    "titleClass": "text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "SpinAngle",
    "title": "SpinAngle",
    "category": "이미지",
    "description": "원 위에서 카메라 자리 고르기",
    "href": "#screen-11",
    "titleClass": "text-sm leading-relaxed font-semibold",
    "cardClass": "gap-1 p-1 h-[118.5px] w-[176.66px] shrink-0"
  },
  {
    "tool": "Arrow View",
    "title": "Arrow View",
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
    "title": "Lip Sync",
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

// ── ta-12 (ta) 공통 블록 데이터 ──
const taTools = [
  {
    "tool": "Flex Board",
    "title": "Flex Board",
    "description": "같은 인물·공간으로 컷마다 스토리보드",
    "href": "#screen-ta-41"
  },
  {
    "tool": "Blocking Board",
    "title": "Blocking Board",
    "description": "프롬프트로 3D 동선·카메라, Seedance로 바로",
    "href": "#screen-ta-42"
  },
  {
    "tool": "Turn",
    "title": "Turn",
    "description": "사진 1장으로 360° 가상 세트",
    "href": "#screen-ta-09"
  },
  {
    "tool": "이미지 생성",
    "title": "이미지 생성",
    "description": "Seedream 5.5 · GPT Image 2 · Nano Banana 등",
    "href": "#screen-ta-10"
  },
  {
    "tool": "Director's Cut",
    "title": "Director's Cut",
    "description": "그림체 + 대본 → 9컷 스토리보드",
    "href": "#screen-ta-12"
  },
  {
    "tool": "Art Director Pro",
    "title": "Art Director Pro",
    "description": "이미지 1장에서 키프레임 6장",
    "href": "#screen-ta-12"
  },
  {
    "tool": "SceneSnap",
    "title": "SceneSnap",
    "description": "모든 컷에서 같은 인물",
    "href": "#screen-ta-12"
  },
  {
    "tool": "YouTube Ref",
    "title": "YouTube Ref",
    "description": "유튜브 영상의 느낌으로 스토리보드",
    "href": "#screen-ta-12"
  },
  {
    "tool": "Director's Sequence",
    "title": "Director's Sequence",
    "description": "키프레임 + 줄거리 → 8장면",
    "href": "#screen-ta-12"
  },
  {
    "tool": "Face Swap",
    "title": "Face Swap",
    "description": "원래 얼굴을 다른 얼굴로 정확히",
    "href": "#screen-ta-12"
  },
  {
    "tool": "Expression Transformer",
    "title": "Expression Transformer",
    "description": "표정·시점·크기를 바꿔요",
    "href": "#screen-ta-12"
  },
  {
    "tool": "ClothSwap",
    "title": "ClothSwap",
    "description": "옷 부분을 칠하면 참고 옷으로",
    "href": "#screen-ta-12"
  },
  {
    "tool": "이미지 업스케일",
    "title": "이미지 업스케일",
    "description": "저화질 사진 → 4K (Topaz)",
    "href": "#screen-ta-11"
  },
  {
    "tool": "배경 지우기",
    "title": "배경 지우기",
    "description": "인물만 남기고 배경은 투명하게",
    "href": "#screen-ta-11"
  },
  {
    "tool": "CineGrade · AI 색보정",
    "title": "CineGrade · AI 색보정",
    "description": "영화 장면의 색을 AI가 그대로",
    "href": "#screen-ta-12"
  },
  {
    "tool": "Cinematic Image Blender",
    "title": "Cinematic Image Blender",
    "description": "인물 + 배경 합치기",
    "href": "#screen-ta-12"
  },
  {
    "tool": "Auto Angle Generator",
    "title": "Auto Angle Generator",
    "description": "이미지 1장에서 최대 34각도",
    "href": "#screen-ta-12"
  },
  {
    "tool": "SpinAngle",
    "title": "SpinAngle",
    "description": "원 위에서 카메라 자리 고르기",
    "href": "#screen-ta-12"
  },
  {
    "tool": "Arrow View",
    "title": "Arrow View",
    "description": "화살표를 그리면 그 시점으로",
    "href": "#screen-ta-12"
  },
  {
    "tool": "영상 생성",
    "title": "영상 생성",
    "description": "Seedance 2.5 · Kling 4.0 · Veo 3.1 등",
    "href": "#screen-ta-13"
  },
  {
    "tool": "Lip Sync",
    "title": "Lip Sync",
    "description": "어떤 목소리에도 입 모양 맞추기",
    "href": "#screen-ta-16"
  },
  {
    "tool": "SeedAudio",
    "title": "SeedAudio",
    "description": "스튜디오 · 보이스 · 드라마 · 템플릿",
    "href": "#screen-ta-17"
  }
]

// ── ta-12 (ta) 공통 블록 데이터 ──
const taFilterOptions = [
  {
    "value": "all",
    "label": "전체",
    "href": "#screen-ta-12",
    "class": "h-9 shrink-0 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)"
  },
  {
    "value": "studio",
    "label": "스튜디오",
    "href": "#screen-ta-12",
    "class": "h-9 shrink-0 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)"
  },
  {
    "value": "image",
    "label": "이미지",
    "href": "#screen-ta-12",
    "class": "h-9 shrink-0 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)"
  },
  {
    "value": "video",
    "label": "영상",
    "href": "#screen-ta-12",
    "class": "h-9 shrink-0 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)"
  },
  {
    "value": "audio",
    "label": "오디오",
    "href": "#screen-ta-12",
    "class": "h-[32px] shrink-0 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)"
  }
]

// ── mo-27 (mo) ──
const filter = ref('all')

// ── mo-27 (mo) 공통 블록 데이터 ──
const moStudioTools = [
  {
    "tool": "Flex Board",
    "title": "Flex Board",
    "description": "같은 인물·공간으로 컷마다 스토리보드",
    "href": "#mo-41"
  },
  {
    "tool": "Blocking Board",
    "title": "Blocking Board",
    "description": "프롬프트로 3D 동선·카메라, Seedance로 바로",
    "href": "#mo-42"
  },
  {
    "tool": "Turn",
    "title": "Turn",
    "description": "사진 1장으로 360° 가상 세트",
    "href": "#mo-09"
  }
]

// ── mo-27 (mo) 공통 블록 데이터 ──
const moImageTools = [
  {
    "tool": "이미지 생성",
    "title": "이미지 생성",
    "description": "Seedream 5.5 · GPT Image 2 · Nano Banana 등",
    "href": "#mo-10"
  },
  {
    "tool": "Director's Cut",
    "title": "Director's Cut",
    "description": "그림체 + 대본 → 9컷 스토리보드",
    "href": "#mo-10"
  },
  {
    "tool": "Art Director Pro",
    "title": "Art Director Pro",
    "description": "이미지 1장에서 키프레임 6장",
    "href": "#mo-10"
  },
  {
    "tool": "SceneSnap",
    "title": "SceneSnap",
    "description": "모든 컷에서 같은 인물",
    "href": "#mo-10"
  },
  {
    "tool": "YouTube Ref",
    "title": "YouTube Ref",
    "description": "유튜브 영상의 느낌으로 스토리보드",
    "href": "#mo-10"
  },
  {
    "tool": "Director's Sequence",
    "title": "Director's Sequence",
    "description": "키프레임 + 줄거리 → 8장면",
    "href": "#mo-10"
  },
  {
    "tool": "Face Swap",
    "title": "Face Swap",
    "description": "원래 얼굴을 다른 얼굴로 정확히",
    "href": "#mo-11"
  },
  {
    "tool": "Expression Transformer",
    "title": "Expression Transformer",
    "description": "표정·시점·크기를 바꿔요",
    "href": "#mo-11"
  },
  {
    "tool": "ClothSwap",
    "title": "ClothSwap",
    "description": "옷 부분을 칠하면 참고 옷으로",
    "href": "#mo-11"
  },
  {
    "tool": "이미지 업스케일",
    "title": "이미지 업스케일",
    "description": "저화질 사진 → 4K (Topaz)",
    "href": "#mo-11"
  },
  {
    "tool": "배경 지우기",
    "title": "배경 지우기",
    "description": "인물만 남기고 배경은 투명하게",
    "href": "#mo-11"
  },
  {
    "tool": "CineGrade · AI 색보정",
    "title": "CineGrade · AI 색보정",
    "description": "영화 장면의 색을 AI가 그대로",
    "href": "#mo-11"
  },
  {
    "tool": "Cinematic Image Blender",
    "title": "Cinematic Image Blender",
    "description": "인물 + 배경 합치기",
    "href": "#mo-10"
  },
  {
    "tool": "Auto Angle Generator",
    "title": "Auto Angle Generator",
    "description": "이미지 1장에서 최대 34각도",
    "href": "#mo-11"
  },
  {
    "tool": "SpinAngle",
    "title": "SpinAngle",
    "description": "원 위에서 카메라 자리 고르기",
    "href": "#mo-11"
  },
  {
    "tool": "Arrow View",
    "title": "Arrow View",
    "description": "화살표를 그리면 그 시점으로",
    "href": "#mo-11"
  }
]

// ── mo-27 (mo) 공통 블록 데이터 ──
const moVideoTools = [
  {
    "tool": "영상 생성",
    "title": "영상 생성",
    "description": "Seedance 2.5 · Kling 4.0 · Veo 3.1 등",
    "href": "#mo-13"
  },
  {
    "tool": "Lip Sync",
    "title": "Lip Sync",
    "description": "어떤 목소리에도 입 모양 맞추기",
    "href": "#mo-16"
  }
]

// ── mo-27 (mo) 공통 블록 데이터 ──
const moAudioTools = [
  {
    "tool": "SeedAudio",
    "title": "SeedAudio",
    "description": "스튜디오 · 보이스 · 드라마 · 템플릿",
    "href": "#mo-17"
  }
]

// ── mo-27 (mo) 공통 블록 데이터 ──
const moFilterOptions = [
  {
    "value": "all",
    "label": "전체",
    "variant": "primary"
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
</script>

<template>
  <template v-if="device === 'pc'">
  <XHeader device="pc" variant="plain" class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6">
    <a href="#screen-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="studioOpen = !studioOpen">스튜디오 ▾</XButton><div v-show="studioOpen" @click="studioOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="imageOpen = !imageOpen">이미지 ▾</XButton><div v-show="imageOpen" @click="imageOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-11" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-11" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-11" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="videoOpen = !videoOpen">영상 ▾</XButton><div v-show="videoOpen" @click="videoOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-13" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">영상 생성</a><a href="#screen-16" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">립싱크</a></div></div>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap w-9 px-0 justify-center text-(length:--x-text-sm) text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
    <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <div class="flex" style="height:830px">
  <aside v-show="!sidebarCollapsed" class="flex w-[206px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-8 shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">홈</p>
    <XButton as="a" href="#screen-03" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
    <XButton as="a" href="#screen-18" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
    <XButton as="a" href="#screen-06" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
    <XButton as="a" href="#screen-09" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
    <XButton as="a" href="#screen-41" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-42" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
    <XButton as="a" href="#screen-10" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-11" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-11" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-11" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
    <XButton as="a" href="#screen-13" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-16" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
    <p class="shrink-0 px-2 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-17" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
    <XButton variant="ghost" class="mt-auto h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)" @click="sidebarCollapsed = !sidebarCollapsed">« 메뉴 접기</XButton>
  </aside>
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
  <template v-else-if="device === 'ta'">
  <XHeader device="ta" variant="plain" class="flex h-[56px] shrink-0 items-center gap-2 border-b border-(--x-border) px-8">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <details class="relative shrink-0">
      <summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)"><Menu :size="14" /></summary>
      <div class="absolute left-0 top-[40px] z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-lg border border-(--x-border) bg-(--x-card) p-2 shadow-xl">
        <XInput placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="mb-2 h-8 w-full shrink-0 border-(--x-border) bg-white/[0.03] text-(length:--x-text-xs) text-(--x-text) placeholder:text-(--x-text-3)" />
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">홈</p>
        <XButton as="a" href="#screen-ta-03" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">홈</XButton>
        <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">프로젝트<span class="ml-auto text-(length:--x-text-xs) text-(--x-text-3)">29</span></XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">스튜디오</p>
        <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">어떻게 시작할까요?</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">인물·공간 준비</p>
        <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Turn</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">보드</p>
        <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Flex Board</XButton>
        <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">Blocking Board</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">이미지</p>
        <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 생성</XButton>
        <XButton as="a" href="#screen-ta-11" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
        <XButton as="a" href="#screen-ta-11" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
        <XButton as="a" href="#screen-ta-11" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">영상</p>
        <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">영상 생성</XButton>
        <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">립싱크</XButton>
        <p class="mt-3 px-2 text-(length:--x-text-xs) text-(--x-text-3) first:mt-0">오디오 · 커뮤니티</p>
        <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">오디오</XButton>
        <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">커뮤니티</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">전체 도구 보기</XButton>
      </div>
    </details>
    <div class="flex-1" />
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-ta-05" class="contents"><div class="flex size-8 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <nav class="flex h-[48px] shrink-0 items-center gap-2 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-45" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-ta-20" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-ta-43" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-ta-46" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <XButton as="a" href="#screen-ta-04" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="min-h-0 flex-1 overflow-y-auto px-8 py-4">
<div class="flex w-full flex-col gap-3">
    <div class="flex w-full flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">전체 도구</p></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-(length:--x-text-xl) font-semibold leading-tight">전체 도구</h2></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">22개 · 하고 싶은 일로 찾으세요</p></div>
<BlocksSearchFilterBar :options="taFilterOptions" filter-class="contents" button-variant="outline" />
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">예: 얼굴, 4K, 각도, 립싱크</p></div>
      <BlocksThumbnailCardGrid :items="taTools" variant="stacked" grid-class="grid w-full grid-cols-3 gap-3" card-class="w-full shrink-0 gap-2 p-5" />
    </div>
  </div>
  </div>
  </template>
  <template v-else-if="device === 'mo'">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="gap-2 px-3.5 py-3">
<XButton as="a" href="#mo-04" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><Menu :size="15" /></XButton>
<strong class="ml-1 whitespace-nowrap text-(length:--x-text-sm)">전체 도구</strong>
<span class="flex-1" />
<a href="#mo-20" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
<a href="#mo-05" class="contents"><span class="flex h-9 w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
</XHeader>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="16" aria-hidden="true" class="mr-1 inline shrink-0 align-[-3px]" />메뉴 찾기</summary>
<div class="pb-2 pt-1">
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">홈 · 프로젝트 29</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">스튜디오 — 어떻게 시작할까요?</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">인물·공간 준비 — 캐릭터 시트 · 배경 시트 · Turn</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">연출 — 둘 중 하나 — Flex Board · Blocking Board</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">이미지 — 이미지 생성 · 이미지 업스케일 · 배경 지우기 · 옷 바꾸기</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">영상 — 영상 생성 · 립싱크</p>
<p class="mb-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">오디오 · 커뮤니티 — 오디오 · 커뮤니티</p>
<p class="m-0 text-(length:--x-text-xs) leading-6 text-(--x-text-3)">전체 도구 보기 · « 메뉴 접기</p>
</div>
</details>
<p class="mb-0 text-(length:--x-text-xs) text-(--x-text-3)">전체 도구</p>
<h1 class="mb-0 mt-1 text-(length:--x-text-xl) font-extrabold tracking-[-0.3px]">전체 도구</h1>
<p class="mb-0 mt-2 text-(length:--x-text-sm) text-(--x-text-3)">22개 · 하고 싶은 일로 찾으세요</p>
<BlocksSearchFilterBar v-model="filter" :options="moFilterOptions" search-type="search" search-placeholder="예: 얼굴, 4K, 각도, 립싱크" search-class="mb-3 mt-4 h-11 rounded-xl border-(--x-border) bg-(--x-elevated) text-sm text-(--x-text) placeholder:text-(--x-text-3)" filter-class="mb-4 flex gap-2 overflow-x-auto pb-1" button-variant="outline" active-class="h-10 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold hover:bg-(--x-brand)/90" inactive-class="h-10 shrink-0 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text) hover:text-(--x-text)" />
<h2 class="mb-2 mt-8 text-base font-bold">스튜디오</h2>
<BlocksThumbnailCardGrid :items="moStudioTools" variant="stacked-p" grid-class="flex flex-col gap-2" card-class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none" title-class="mb-0 mt-1 text-(length:--x-text-sm) font-bold" description-class="mb-0 mt-1 text-(length:--x-text-sm) text-(--x-text-3)" />
<h2 class="mb-2 mt-8 text-base font-bold">이미지</h2>
<BlocksThumbnailCardGrid :items="moImageTools" variant="stacked-p" grid-class="flex flex-col gap-2" card-class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none" title-class="mb-0 mt-1 text-(length:--x-text-sm) font-bold" description-class="mb-0 mt-1 text-(length:--x-text-sm) text-(--x-text-3)" />
<h2 class="mb-2 mt-8 text-base font-bold">영상</h2>
<BlocksThumbnailCardGrid :items="moVideoTools" variant="stacked-p" grid-class="flex flex-col gap-2" card-class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none" title-class="mb-0 mt-1 text-(length:--x-text-sm) font-bold" description-class="mb-0 mt-1 text-(length:--x-text-sm) text-(--x-text-3)" />
<h2 class="mb-2 mt-8 text-base font-bold">오디오</h2>
<BlocksThumbnailCardGrid :items="moAudioTools" variant="stacked-p" grid-class="flex flex-col gap-2" card-class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none" title-class="mb-0 mt-1 text-(length:--x-text-sm) font-bold" description-class="mb-0 mt-1 text-(length:--x-text-sm) text-(--x-text-3)" />
</main>
<nav class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><House :size="12" /><span>스튜디오</span></XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><ImageIcon :size="12" /><span>이미지</span></XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><Play :size="12" /><span>영상</span></XButton>
<XButton as="a" href="#mo-18" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><Folder :size="12" /><span>프로젝트</span></XButton>
<XButton as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><Ellipsis :size="12" /><span>더보기</span></XButton>
</nav>
</div>
  </template>
</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
