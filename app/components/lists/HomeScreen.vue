<!-- 로그인 후 홈 — 03 PC/태블릿 · mo-23 모바일
     목록·카드 공통 틀(lists/ListScreenShell.vue)이 device prop으로 이 본문을 고른다.
     기기별 본문은 원문 그대로 보존했고(이름 충돌만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { ref } from 'vue'
import { Compass, Globe } from '@lucide/vue'
import BlocksAssetCardGrid from '~/components/blocks/AssetCardGrid.vue'
import BlocksScreenSection from '~/components/blocks/ScreenSection.vue'
import BlocksStartCardGrid from '~/components/blocks/StartCardGrid.vue'
import BlocksToolCardGrid from '~/components/blocks/ToolCardGrid.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// ── pc-03 (pc) ──
const sidebarOpen = ref(true)

// 공통 블록 데이터 (docs/common-blocks.md) — 마크업 대신 데이터만 둔다.
const pcRecentAssets = [
  { kind: "인물", name: "아빠", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "인물", name: "엄마", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "인물", name: "아들", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "인물", name: "아기", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "배경", name: "집 앞 정면", nameClass: "mt-1 text-(length:--x-text-xs) font-medium", meta: "안3 가족 SUV 광고 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "배경", name: "차 실내 전체", nameClass: "mt-1 text-(length:--x-text-xs) font-medium", meta: "안3 가족 SUV 광고 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "배경", name: "차 실내 운전석", nameClass: "mt-1 text-(length:--x-text-xs) font-medium", meta: "프로젝트 없음", actions: [{ label: "프로젝트로 옮기기", href: "#screen-18" }] },
  { kind: "소품", name: "아기 카시트·쪽쪽이", nameClass: "mt-1 text-(length:--x-text-xs) font-medium", meta: "안3 가족 SUV 광고 › 소품", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "배경", name: "소금 사막 · 흩날리는 사진⁠(가로)", nameClass: "mt-1 text-(length:--x-text-xs) leading-snug font-medium", meta: "Seedream 배너 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "배경", name: "소금 사막 · 흩날리는 사진⁠(세로)", nameClass: "mt-1 text-(length:--x-text-xs) leading-snug font-medium", meta: "Seedream 배너 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
]
const pcMoreTools = [
  { tool: "이미지 생성", title: "이미지 생성", description: "Seedream 5.5 · GPT Image 2 · Nano Banana 등", href: "#screen-10" },
  { tool: "Director's Cut", title: "디렉터스 컷", description: "그림체 + 대본 → 9컷 스토리보드", href: "#screen-12" },
  { tool: "Art Director Pro", title: "아트 디렉터 프로", description: "이미지 1장에서 키프레임 6장", href: "#screen-12" },
  { tool: "SceneSnap", title: "씬 스냅", description: "모든 컷에서 같은 인물", href: "#screen-12" },
  { tool: "YouTube Ref", title: "유튜브 레퍼런스", description: "유튜브 영상의 느낌으로 스토리보드", href: "#screen-12", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "Director's Sequence", title: "디렉터스 시퀀스", description: "키프레임 + 줄거리 → 8장면", href: "#screen-12", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "Face Swap", title: "얼굴 바꾸기", description: "원래 얼굴을 다른 얼굴로 정확히", href: "#screen-12", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "Expression Transformer", title: "표정 변환", description: "표정·시점·크기를 바꿔요", href: "#screen-12", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "ClothSwap", title: "의상 바꾸기", description: "옷 부분을 칠하면 참고 옷으로", href: "#screen-12", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "이미지 업스케일", title: "이미지 업스케일", description: "저화질 사진 → 4K (Topaz)", href: "#screen-12" },
  { tool: "배경 지우기", title: "배경 지우기", description: "인물만 남기고 배경은 투명하게", href: "#screen-12" },
  { tool: "CineGrade · AI 색보정", title: "색보정", description: "영화 장면의 색을 AI가 그대로", href: "#screen-12", titleClass: "text-(length:--x-text-xs) font-bold" },
  { tool: "Cinematic Image Blender", title: "이미지 블렌드", description: "인물 + 배경 합치기", href: "#screen-12", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "Auto Angle Generator", title: "자동 앵글", description: "이미지 1장에서 최대 34각도", href: "#screen-12", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "SpinAngle", title: "스핀 앵글", description: "원 위에서 카메라 자리 고르기", href: "#screen-12", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "Arrow View", title: "화살표 시점", description: "화살표를 그리면 그 시점으로", href: "#screen-12", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "영상 생성", title: "영상 생성", description: "Seedance 2.5 · Kling 4.0 · Veo 3.1 등", href: "#screen-13" },
  { tool: "Lip Sync", title: "립싱크", description: "어떤 목소리에도 입 모양 맞추기", href: "#screen-16", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "SeedAudio", title: "SeedAudio", description: "스튜디오 · 보이스 · 드라마 · 템플릿", href: "#screen-17", titleClass: "text-(length:--x-text-sm) font-bold" },
]

// 시작·연출 진입 카드 데이터 — 랜딩과 공유하는 blocks/StartCardGrid (stage6)
const pcHeroCards = [
  { tool: "Flex Board", eyebrow: "01 · 스토리보드", title: "플렉스보드", description: "시나리오를 컷으로 나누고 컷마다 고칩니다.", href: "#screen-41" },
  { tool: "Blocking Board", eyebrow: "02 · 3D 리허설", title: "블로킹보드", description: "GPU·블렌더 없이 동선과 카메라를 미리 봅니다.", href: "#screen-42" },
  { tool: "Turn", eyebrow: "03 · 가상 세트", title: "턴", description: "사진 한 장으로 360° 세트를 만듭니다.", href: "#screen-09" },
]
const pcDirectCards = [
  { tool: "Flex Board", title: "플렉스보드", titleClass: "text-(length:--x-text-sm) text-(--x-text)", description: "시나리오 → 6~36컷 스토리보드", href: "#screen-41" },
  { tool: "Blocking Board", title: "블로킹보드", badge: "BETA", description: "동선을 그리고 3D로 미리 보기", href: "#screen-42" },
  { tool: "Turn", title: "턴", badge: "신규", description: "사진 한 장 → 360° 세트", href: "#screen-09" },
]
const taHeroCards = [
  { tool: "Flex Board", eyebrow: "01 · 스토리보드", title: "플렉스보드", description: "시나리오를 컷으로 나누고 컷마다 고칩니다." },
  { tool: "Blocking Board", eyebrow: "02 · 3D 리허설", title: "블로킹보드", description: "GPU·블렌더 없이 동선과 카메라를 미리 봅니다." },
  { tool: "Turn", eyebrow: "03 · 가상 세트", title: "턴", titleClass: "mt-1 text-(length:--x-text-xl) text-(--x-text)", description: "사진 한 장으로 360° 세트를 만듭니다." },
]
const taDirectCards = [
  { tool: "Flex Board", title: "플렉스보드", titleClass: "text-(length:--x-text-sm) text-(--x-text)", description: "시나리오 → 6~36컷 스토리보드", openHref: "#screen-ta-06" },
  { tool: "Blocking Board", title: "블로킹보드", badge: "BETA", description: "동선을 그리고 3D로 미리 보기", openHref: "#screen-ta-06" },
  { tool: "Turn", title: "턴", badge: "신규", description: "사진 한 장 → 360° 세트", openHref: "#screen-ta-09" },
]
const moHeroCards = [
  { tool: "Flex Board", eyebrow: "01 · 스토리보드", title: "플렉스보드", description: "시나리오를 컷으로 나누고 컷마다 고칩니다.", href: "#mo-41" },
  { tool: "Blocking Board", eyebrow: "02 · 3D 리허설", title: "블로킹보드", description: "GPU·블렌더 없이 동선과 카메라를 미리 봅니다.", href: "#mo-42" },
  { tool: "Turn", eyebrow: "03 · 가상 세트", title: "턴", description: "사진 한 장으로 360° 세트를 만듭니다.", href: "#mo-09" },
]
const moDirectCards = [
  { tool: "Flex Board", title: "플렉스보드", description: "시나리오 → 6~36컷 스토리보드", href: "#mo-41" },
  { tool: "Blocking Board", title: "블로킹보드", badge: "BETA", description: "동선을 그리고 3D로 미리 보기", href: "#mo-42" },
  { tool: "Turn", title: "턴", badge: "신규", description: "사진 한 장 → 360° 세트", href: "#mo-09" },
]

// ── ta-03 (ta) ──

// 공통 블록 데이터 (docs/common-blocks.md) — 마크업 대신 데이터만 둔다.
const taRecentAssets = [
  { kind: "인물", name: "아빠", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-ta-41" }, { label: "영상 만들기", href: "#screen-ta-35" }] },
  { kind: "인물", name: "엄마", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-ta-41" }, { label: "영상 만들기", href: "#screen-ta-35" }] },
  { kind: "인물", name: "아들", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-ta-41" }, { label: "영상 만들기", href: "#screen-ta-35" }] },
  { kind: "인물", name: "아기", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-ta-41" }, { label: "영상 만들기", href: "#screen-ta-35" }] },
  { kind: "배경", name: "집 앞 정면", nameClass: "mt-1 text-(length:--x-text-xs) font-medium", meta: "안3 가족 SUV 광고 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-ta-41" }, { label: "영상 만들기", href: "#screen-ta-35" }] },
  { kind: "배경", name: "차 실내 전체", nameClass: "mt-1 text-(length:--x-text-xs) font-medium", meta: "안3 가족 SUV 광고 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-ta-41" }, { label: "영상 만들기", href: "#screen-ta-35" }] },
  { kind: "배경", name: "차 실내 운전석", nameClass: "mt-1 text-(length:--x-text-xs) font-medium", meta: "프로젝트 없음", actions: [{ label: "프로젝트로 옮기기", href: "#screen-ta-18", class: "h-9 whitespace-nowrap border-(--x-border) bg-transparent text-(length:--x-text-xs) text-(--x-text)" }, { label: "Flex Board에 쓰기", href: "#screen-ta-41" }, { label: "영상 만들기", href: "#screen-ta-35" }] },
  { kind: "소품", name: "아기 카시트·쪽쪽이", nameClass: "mt-1 text-(length:--x-text-xs) font-medium", meta: "안3 가족 SUV 광고 › 소품", actions: [{ label: "Flex Board에 쓰기", href: "#screen-ta-41" }, { label: "영상 만들기", href: "#screen-ta-35" }] },
  { kind: "배경", name: "소금 사막 · 흩날리는 사진⁠(가로)", nameClass: "mt-1 text-(length:--x-text-xs) leading-snug font-medium", meta: "Seedream 배너 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-ta-41" }, { label: "영상 만들기", href: "#screen-ta-35" }] },
  { kind: "배경", name: "소금 사막 · 흩날리는 사진⁠(세로)", nameClass: "mt-1 text-(length:--x-text-xs) leading-snug font-medium", meta: "Seedream 배너 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-ta-41" }, { label: "영상 만들기", href: "#screen-ta-35" }] },
]
const taMoreTools = [
  { tool: "이미지 생성", title: "이미지 생성", description: "Seedream 5.5 · GPT Image 2 · Nano Banana 등" },
  { tool: "Director's Cut", title: "디렉터스 컷", description: "그림체 + 대본 → 9컷 스토리보드" },
  { tool: "Art Director Pro", title: "아트 디렉터 프로", description: "이미지 1장에서 키프레임 6장" },
  { tool: "SceneSnap", title: "씬 스냅", description: "모든 컷에서 같은 인물", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "YouTube Ref", title: "유튜브 레퍼런스", description: "유튜브 영상의 느낌으로 스토리보드", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "Director's Sequence", title: "디렉터스 시퀀스", description: "키프레임 + 줄거리 → 8장면", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "Face Swap", title: "얼굴 바꾸기", description: "원래 얼굴을 다른 얼굴로 정확히", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "Expression Transformer", title: "표정 변환", description: "표정·시점·크기를 바꿔요", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "ClothSwap", title: "의상 바꾸기", description: "옷 부분을 칠하면 참고 옷으로", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "이미지 업스케일", title: "이미지 업스케일", description: "저화질 사진 → 4K (Topaz)" },
  { tool: "배경 지우기", title: "배경 지우기", description: "인물만 남기고 배경은 투명하게" },
  { tool: "CineGrade · AI 색보정", title: "색보정", description: "영화 장면의 색을 AI가 그대로", titleClass: "text-(length:--x-text-xs) font-bold" },
  { tool: "Cinematic Image Blender", title: "이미지 블렌드", description: "인물 + 배경 합치기", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "Auto Angle Generator", title: "자동 앵글", description: "이미지 1장에서 최대 34각도", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "SpinAngle", title: "스핀 앵글", description: "원 위에서 카메라 자리 고르기", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "Arrow View", title: "화살표 시점", description: "화살표를 그리면 그 시점으로", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "영상 생성", title: "영상 생성", description: "Seedance 2.5 · Kling 4.0 · Veo 3.1 등" },
  { tool: "Lip Sync", title: "립싱크", description: "어떤 목소리에도 입 모양 맞추기", titleClass: "text-(length:--x-text-sm) font-bold" },
  { tool: "SeedAudio", title: "SeedAudio", description: "스튜디오 · 보이스 · 드라마 · 템플릿", titleClass: "text-(length:--x-text-sm) font-bold" },
]

// ── mo-23 (mo) ──
// 공통 블록 데이터 (docs/common-blocks.md) — 마크업 대신 데이터만 둔다.
const moRecentAssets = [
  { kind: "인물", name: "아빠", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-13" }] },
  { kind: "인물", name: "엄마", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-13" }] },
  { kind: "인물", name: "아들", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-13" }] },
  { kind: "인물", name: "아기", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-13" }] },
  { kind: "배경", name: "집 앞 정면", meta: "안3 가족 SUV 광고 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-13" }] },
  { kind: "배경", name: "차 실내 전체", meta: "안3 가족 SUV 광고 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-13" }] },
  { kind: "배경", name: "차 실내 운전석", meta: "프로젝트 없음", actions: [{ label: "프로젝트로 옮기기", href: "#mo-18" }, { label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-13" }] },
  { kind: "소품", name: "아기 카시트·쪽쪽이", meta: "안3 가족 SUV 광고 › 소품", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-13" }] },
  { kind: "배경", name: "소금 사막 · 흩날리는 사진(가로)", nameClass: "mb-0 mt-1 text-(length:--x-text-sm) font-bold", meta: "Seedream 배너 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-13" }] },
  { kind: "배경", name: "소금 사막 · 흩날리는 사진(세로)", nameClass: "mb-0 mt-1 text-(length:--x-text-sm) font-bold", meta: "Seedream 배너 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#mo-41" }, { label: "영상 만들기", href: "#mo-13" }] },
]
const moMoreTools = [
  { tool: "이미지 생성", title: "이미지 생성", description: "Seedream 5.5 · GPT Image 2 · Nano Banana 등", href: "#mo-10" },
  { tool: "Director's Cut", title: "디렉터스 컷", description: "그림체 + 대본 → 9컷 스토리보드", href: "#mo-10" },
  { tool: "Art Director Pro", title: "아트 디렉터 프로", description: "이미지 1장에서 키프레임 6장", href: "#mo-10" },
  { tool: "SceneSnap", title: "씬 스냅", description: "모든 컷에서 같은 인물", href: "#mo-10" },
  { tool: "YouTube Ref", title: "유튜브 레퍼런스", description: "유튜브 영상의 느낌으로 스토리보드", href: "#mo-10" },
  { tool: "Director's Sequence", title: "디렉터스 시퀀스", description: "키프레임 + 줄거리 → 8장면", href: "#mo-10" },
  { tool: "Face Swap", title: "얼굴 바꾸기", description: "원래 얼굴을 다른 얼굴로 정확히", href: "#mo-12" },
  { tool: "Expression Transformer", title: "표정 변환", description: "표정·시점·크기를 바꿔요", href: "#mo-12" },
  { tool: "ClothSwap", title: "의상 바꾸기", description: "옷 부분을 칠하면 참고 옷으로", href: "#mo-12" },
  { tool: "이미지 업스케일", title: "이미지 업스케일", description: "저화질 사진 → 4K (Topaz)", href: "#mo-12" },
  { tool: "배경 지우기", title: "배경 지우기", description: "인물만 남기고 배경은 투명하게", href: "#mo-12" },
  { tool: "CineGrade · AI 색보정", title: "색보정", description: "영화 장면의 색을 AI가 그대로", href: "#mo-12" },
  { tool: "Cinematic Image Blender", title: "이미지 블렌드", description: "인물 + 배경 합치기", href: "#mo-12" },
  { tool: "Auto Angle Generator", title: "자동 앵글", description: "이미지 1장에서 최대 34각도", href: "#mo-12" },
  { tool: "SpinAngle", title: "스핀 앵글", description: "원 위에서 카메라 자리 고르기", href: "#mo-12" },
  { tool: "Arrow View", title: "화살표 시점", description: "화살표를 그리면 그 시점으로", href: "#mo-12" },
  { tool: "영상 생성", title: "영상 생성", description: "Seedance 2.5 · Kling 4.0 · Veo 3.1 등", href: "#mo-13" },
  { tool: "Lip Sync", title: "립싱크", description: "어떤 목소리에도 입 모양 맞추기", href: "#mo-16" },
  { tool: "SeedAudio", title: "SeedAudio", description: "스튜디오 · 보이스 · 드라마 · 템플릿", href: "#mo-17" },
]
</script>

<template>
  
  <XHeader device="pc" variant="plain" class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <XButton as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap w-9 px-0 justify-center text-(length:--x-text-sm) text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
    <XButton as="a" href="#screen-03" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 w-[108px] shrink-0 justify-between whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
  </XHeader>

  <div class="flex">
    <XSideNav v-show="sidebarOpen" />

    <main class="x-page min-w-0 flex-1">
      <div class="x-page-head">
        <div class="flex items-center gap-4">
          <h1 class="x-h1">무엇을 만들까요?</h1>
          <XButton as="a" href="#screen-24" variant="outline" class="h-8 w-[130px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
        </div>
        <p class="x-subtitle">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>
      </div>

      <BlocksStartCardGrid variant="tool" :items="pcHeroCards" grid-class="grid grid-cols-3 gap-5" card-class="gap-0 py-0" content-class="px-5 py-4" eyebrow-class="x-eyebrow mt-4" title-class="mt-2 text-(length:--x-text-xl) font-bold tracking-[-0.3px] text-(--x-text-strong)" description-class="mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)" />

      <BlocksScreenSection title="프로젝트 · 최근 에셋" head-class="x-section-head mt-12">
        <template #action>
          <XButton as="a" href="#screen-18" variant="outline" class="h-9 whitespace-nowrap px-4 text-(length:--x-text-sm) font-medium text-(--x-text)">모두 보기 →</XButton>
        </template>
      </BlocksScreenSection>
      <BlocksAssetCardGrid :items="pcRecentAssets" grid-class="mt-5 grid grid-cols-5 gap-4" card-class="gap-0 py-0 h-full w-full border-(--x-border) bg-(--x-card) text-(--x-text)" content-class="flex h-full flex-col p-3" actions-class="mt-auto flex flex-row flex-wrap items-center gap-2 pt-3" />

      <BlocksScreenSection title="모든 컷을 연출하세요" description="컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다." head-class="x-section-head mt-12" />
      <BlocksStartCardGrid variant="tool" title-row :items="pcDirectCards" grid-class="mt-5 grid grid-cols-3 gap-5" card-class="gap-0 py-0" content-class="px-4 pt-4 pb-4" title-class="" description-class="mt-1 italic x-aux" />

      <BlocksScreenSection title="더 많은 도구" description="이미지·영상·오디오 도구 19개" head-class="x-section-head mt-12">
        <template #action>
          <XButton as="a" href="#screen-12" variant="outline" class="h-8 w-[120px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기 →</XButton>
        </template>
      </BlocksScreenSection>
      <BlocksToolCardGrid :items="pcMoreTools" grid-class="mt-5 flex flex-wrap gap-5 pb-4" card-class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)" />
    </main>
  </div>

</template>
