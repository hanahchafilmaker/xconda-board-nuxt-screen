<!-- 공통 메뉴 — 04 PC/태블릿(스튜디오 ▾ 열림) · mo-02 모바일 메뉴
     메뉴·모달 공통 틀(menus/MenuScreenShell.vue)이 device prop으로 이 본문을 고른다.
     모달 틀은 common/XModal.vue, 드롭다운 틀은 common/XDropdown.vue 재사용.
     기기별 본문은 원문 그대로 보존했고(상태 이름만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { Compass, Globe, Pencil, Menu, AudioLines, Blocks, Box, Building2, ChevronDown, ChevronRight, Clapperboard, CreditCard, Film, FolderOpen, House, Image as ImageIcon, LayoutGrid, Orbit, Play, Sparkles, Users, X, Library } from '@lucide/vue'
import { ref } from 'vue'
import hero0 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'
import still1 from '~/assets/img/1208/99a350d1c061e6026e116f75e7c93a15164f651a.webp'
import still2 from '~/assets/img/1208/140dad1b386b40821d359c9c9b679dba6affb8eb.webp'
import still3 from '~/assets/img/1208/a9680085997f8026930f94718d00afd099f6d694.webp'
import still4 from '~/assets/img/1208/7dec9d088a5406337ee1a69fba473e1136c14b55.webp'
import still5 from '~/assets/img/1208/43de9df10f32eba9d32cb5e93c18b1f9b234f2b5.webp'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// ── pc-04 (pc) ──
const pcSidebarOpen = ref(true)

// 스튜디오 드롭다운: 이 화면이 '열림' 상태라 기본 표시.
const pcShowStudio = ref(false)
// ── ta-04 (ta) ──
const taShowNav = ref(true)
// ── mo-02 (mo) ──
const moCutSlides = [
  { img: still1, alt: '목구령 포도청 스틸', title: '목구령 포도청', sub: '조선 괴담' },
  { img: still2, alt: 'COLD SIGHT 스틸', title: 'COLD SIGHT', sub: '설원 SF' },
  { img: still3, alt: 'Toy Farm 스틸', title: 'Toy Farm', sub: '펠트 스톱모션' },
  { img: still4, alt: '수묵 조선 액션 스틸', title: '수묵 조선 액션', sub: '수묵 액션' },
  { img: still5, alt: '이상한 나라의 이엘 스틸', title: '이상한 나라의 이엘', sub: '한강 야경 판타지' },
]
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
const moPlayingCut = ref(null)
const moHeroCut = { title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', poster: hero0 }
const moPlayCut = (slide) => { moPlayingCut.value = { title: slide.title, sub: slide.sub, poster: slide.img } }
const { onDragPointerDown: moOnDragPointerDown, onDragClickCapture: moOnDragClickCapture } = useDragClickGuard()

// 메뉴 오버레이: 이 화면 자체가 메뉴라 기본 표시. 상단 메뉴 버튼으로 다시 열고, ×·배경 클릭으로 닫음.
const moShowMenu = ref(true)
// 언어 행: /service 셸의 언어 전환 FAB를 눌러 선택지를 연다 (/1208 뷰어에는 FAB가 없어 no-op)
function moOpenLang() {
  document.querySelector('button[aria-label$=" Language"]')?.click()
}
</script>

<template>
  <template v-if="device === 'pc'">
  <XHeader device="pc" variant="plain" class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-2 text-(length:--x-text-xs) text-(--x-text)" @click="pcShowStudio = !pcShowStudio">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-2 text-(length:--x-text-xs) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-2 text-(length:--x-text-xs) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-2 text-(length:--x-text-xs) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-2 text-(length:--x-text-xs) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-(length:--x-text-xs) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap w-9 px-0 justify-center text-(length:--x-text-xs) text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
    <XButton as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 w-[108px] shrink-0 justify-between whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">프로젝트 <span>29</span></XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
  </XHeader>

  <div class="flex">
    <aside class="flex w-[206px] shrink-0 flex-col gap-0 overflow-hidden border-r border-(--x-border) px-2.5 py-3" v-show="pcSidebarOpen">
      <p class="px-2 pt-2 pb-2 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</p>
      <XButton as="a" href="#screen-03" variant="ghost" class="h-8 justify-start whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">홈</XButton>
      <div class="flex h-9 items-center rounded-lg border border-(--x-border) bg-(--x-card) px-2">
        <span class="px-2 text-(length:--x-text-sm)">홈</span>
      </div>
      <XButton as="a" href="#screen-18" variant="ghost" class="h-9 px-3 justify-between whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">프로젝트 <span>29</span></XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
      <XButton as="a" href="#screen-06" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">어떻게 시작할까요?</XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
      <XButton as="a" href="#screen-07" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">캐릭터 시트</XButton>
      <XButton as="a" href="#screen-08" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">배경 시트</XButton>
      <XButton as="a" href="#screen-09" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
      <XButton as="a" href="#screen-41" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board</XButton>
      <XButton as="a" href="#screen-42" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
      <XButton as="a" href="#screen-10" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">이미지 생성</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">이미지 업스케일</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">배경 지우기</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">옷 바꾸기</XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
      <XButton as="a" href="#screen-13" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 생성</XButton>
      <XButton as="a" href="#screen-16" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">립싱크</XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
      <XButton as="a" href="#screen-17" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">오디오</XButton>
      <XButton as="a" href="#screen-22" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">커뮤니티</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">전체 도구 보기</XButton>
      <div class="flex-1" />
      <XButton variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text-3)" @click="pcSidebarOpen = false">« 메뉴 접기</XButton>
    </aside>

    <main class="min-w-0 flex-1 px-14 py-6">
      <div class="flex items-center gap-4">
        <h1 class="text-(length:--x-text-xl) font-semibold">무엇을 만들까요?</h1>
        <XButton as="a" href="#screen-24" variant="outline" class="h-8 w-[130px] whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">▶ 사용법 따라 하기</XButton>
      </div>
      <p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>

      <div class="mt-0 grid grid-cols-3 gap-4">
        <a href="#screen-41" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-5 py-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">01 · 스토리보드</p>
            <CardTitle class="mt-0 text-(length:--x-text-base) text-(--x-text)">Flex Board</CardTitle>
            <p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p>
          </CardContent>
        </XCard></a>
        <a href="#screen-42" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-5 py-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">02 · 3D 리허설</p>
            <CardTitle class="mt-0 text-(length:--x-text-xl) text-(--x-text)">Blocking Board</CardTitle>
            <p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</p>
          </CardContent>
        </XCard></a>
        <a href="#screen-09" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-5 py-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">03 · 가상 세트</p>
            <CardTitle class="mt-0 text-(length:--x-text-xl) text-(--x-text)">Turn</CardTitle>
            <p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">사진 한 장으로 360° 세트를 만듭니다.</p>
          </CardContent>
        </XCard></a>
      </div>

      <div class="mt-0 flex items-center gap-3 pt-6">
        <h2 class="text-(length:--x-text-sm) font-semibold">프로젝트 · 최근 에셋</h2>
        <XButton as="a" href="#screen-18" variant="outline" class="h-8 w-[92px] whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">모두 보기 →</XButton>
      </div>
      <div class="mt-0 flex flex-wrap gap-4 pt-3">
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아빠 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">엄마 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아들 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아기 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">집 앞 정면 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">차 실내 전체 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">차 실내 운전석 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 없음</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-18" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">프로젝트로 옮기기</XButton><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">소품</p><p class="mt-1 text-(length:--x-text-xs) font-medium">아기 카시트·쪽쪽이 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 소품</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(가로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(세로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
      </div>

      <div class="mt-0 flex items-baseline gap-3 pt-8">
        <h2 class="text-(length:--x-text-sm) font-semibold">모든 컷을 연출하세요</h2>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다.</p>
      </div>
      <div class="mt-0 grid grid-cols-3 gap-4 pt-3">
        <a href="#screen-41" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-4 pt-4 pb-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-sm) text-(--x-text)">Flex Board</CardTitle><div class="flex-1" /><span class="text-(length:--x-text-xs)">열기 →</span></div>
            <p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">시나리오 → 6~36컷 스토리보드</p>
          </CardContent>
        </XCard></a>
        <a href="#screen-42" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-4 pt-4 pb-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-base) text-(--x-text)">Blocking Board</CardTitle><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">BETA</span><div class="flex-1" /><span class="text-(length:--x-text-xs)">열기 →</span></div>
            <p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">동선을 그리고 3D로 미리 보기</p>
          </CardContent>
        </XCard></a>
        <a href="#screen-09" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-4 pt-4 pb-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-base) text-(--x-text)">Turn</CardTitle><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">신규</span><div class="flex-1" /><span class="text-(length:--x-text-xs)">열기 →</span></div>
            <p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">사진 한 장 → 360° 세트</p>
          </CardContent>
        </XCard></a>
      </div>

      <div class="mt-0 flex items-center gap-3 pt-8">
        <h2 class="text-(length:--x-text-sm) font-semibold">더 많은 도구</h2>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">이미지·영상·오디오 도구 22개</p>
        <div class="flex-1" />
        <XButton as="a" href="#screen-12" variant="outline" class="h-8 w-[120px] whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">전체 도구 보기 →</XButton>
      </div>
      <div class="mt-0 flex flex-wrap gap-3 pt-3 pb-4">
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">Director's Cut</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">그림체 + 대본 → 9컷 스토리보드</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">Art Director Pro</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">모든 컷에서 같은 인물</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">SceneSnap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">이미지 1장에서 키프레임 6장</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">YouTube Ref</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">유튜브 영상의 느낌으로 스토리보드</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Director's Sequence</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">키프레임 + 줄거리 → 8장면</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Face Swap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">원래 얼굴을 다른 얼굴로 정확히</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Expression Transformer</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">표정·시점·크기를 바꿔요</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">ClothSwap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">옷 부분을 칠하면 참고 옷으로</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">이미지 업스케일</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">저화질 사진 → 4K (Topaz)</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">배경 지우기</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">인물만 남기고 배경은 투명하게</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">CineGrade · AI 색보정</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">영화 장면의 색을 AI가 그대로</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Cinematic Image Blender</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">인물 + 배경 합치기</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Auto Angle Generator</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">이미지 1장에서 최대 34각도</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">SpinAngle</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">원 위에서 카메라 자리 고르기</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Arrow View</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">화살표를 그리면 그 시점으로</p></CardContent></XCard></a>
        <a href="#screen-16" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Lip Sync</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">어떤 목소리에도 입 모양 맞추기</p></CardContent></XCard></a>
        <a href="#screen-17" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">SeedAudio</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">스튜디오 · 보이스 · 드라마 · 템플릿</p></CardContent></XCard></a>
      </div>
    </main>
  </div>
  <XDropdown v-show="pcShowStudio" class="x-popover absolute top-[52px] left-[157px] z-10 w-[500px] gap-0 py-0 shadow-xl">
    <CardContent class="space-y-1 p-2">
      <div>
        <p class="pt-2 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">시작</p>
        <a href="#screen-06" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><p class="text-(length:--x-text-xs) font-bold">어떻게 시작할까요?</p><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">대본·동선·공간 중 어디서 시작할지 골라요</p></div></a>
      </div>
      <div class="flex gap-1">
        <div class="flex flex-1 flex-col gap-0.5">
          <p class="pt-2 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
          <a href="#screen-07" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><p class="text-(length:--x-text-xs) font-bold">캐릭터 시트</p><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">얼굴·의상·소품 → 시트 · 차기</p></div></a>
          <a href="#screen-08" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><p class="text-(length:--x-text-xs) font-bold">배경 시트</p><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">위에서 본 배치 → 시트 · 차기</p></div></a>
          <a href="#screen-09" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><div class="flex items-center gap-2"><p class="text-(length:--x-text-sm) font-bold">Turn</p><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">신규</span></div><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">360° 공간 → 에셋</p></div></a>
        </div>
        <div class="flex flex-1 flex-col gap-0.5">
          <p class="pt-2 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">연출 — 둘 중 하나를 골라요</p>
          <a href="#screen-41" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><p class="text-(length:--x-text-sm) font-bold">Flex Board</p><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">대본 → 컷 → 영상</p></div></a>
          <a href="#screen-42" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><p class="text-(length:--x-text-sm) font-bold">Blocking Board</p><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">동선·카메라 → 영상</p></div></a>
        </div>
      </div>
    </CardContent>
  </XDropdown>
  </template>
  <template v-else-if="device === 'ta'">
  <XHeader device="ta" variant="plain" class="flex h-[56px] items-center gap-2 border-b border-(--x-border) px-8">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <details class="relative shrink-0"><summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) text-(length:--x-text-sm) text-(--x-text)"><Menu :size="14" /></summary><div class="absolute right-0 top-[40px] z-20 w-[280px] rounded-lg border border-(--x-border) bg-(--x-card) p-2 shadow-xl"><XButton as="a" href="#screen-ta-06" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton><XButton as="a" href="#screen-ta-10" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton><XButton as="a" href="#screen-ta-13" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton><XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton><XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton><XButton as="a" href="#screen-ta-45" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton><XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</XButton><XButton as="a" href="#screen-ta-20" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">요금</XButton><XButton as="a" href="#screen-ta-43" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-ta-46" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton><XButton as="a" href="#screen-ta-04" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</XButton><XButton as="a" href="#screen-ta-04" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton><div class="flex items-center justify-between px-2 py-1.5"><span class="text-(length:--x-text-sm)">프로젝트</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">29</span></div><XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton></div></details>
    <div class="flex-1" />
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm)"><XCreditBadge /></span></a>
    <a href="#screen-ta-05" class="contents"><span class="flex h-9 w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
  </XHeader>

  <nav v-show="taShowNav" class="flex h-[48px] shrink-0 items-center gap-2 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</p>
    <a href="#screen-ta-03" class="contents"><div class="flex items-center rounded-lg border border-(--x-border) bg-(--x-card) px-2 py-1.5">
      <span class="px-2 text-(length:--x-text-sm)">홈</span>
    </div></a>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-between whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">프로젝트 <span>29</span></XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
    <XButton as="a" href="#screen-ta-07" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">캐릭터 시트</XButton>
    <XButton as="a" href="#screen-ta-08" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">배경 시트</XButton>
    <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
    <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">옷 바꾸기</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">립싱크</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">전체 도구 보기</XButton>
    <XButton @click="taShowNav = !taShowNav" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-xs) text-(--x-text-3)">« 메뉴 접기</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>

  <div class="flex min-h-0 flex-1 flex-col overflow-y-auto px-8 py-4">

    <main class="min-w-0 flex-1">
      <div class="flex items-center gap-3">
        <h1 class="text-(length:--x-text-xl) font-semibold">무엇을 만들까요?</h1>
        <XButton as="a" href="#screen-ta-24" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">▶ 사용법 따라 하기</XButton>
      </div>
      <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>

      <div class="mt-2 grid grid-cols-2 gap-3">
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">01 · 스토리보드</p>
            <CardTitle class="mt-1 text-(length:--x-text-base) text-(--x-text)">Flex Board</CardTitle>
            <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p>
          </CardContent>
        </XCard>
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">02 · 3D 리허설</p>
            <CardTitle class="mt-1 text-(length:--x-text-xl) text-(--x-text)">Blocking Board</CardTitle>
            <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</p>
          </CardContent>
        </XCard>
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">03 · 가상 세트</p>
            <CardTitle class="mt-1 text-(length:--x-text-xl) text-(--x-text)">Turn</CardTitle>
            <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">사진 한 장으로 360° 세트를 만듭니다.</p>
          </CardContent>
        </XCard>
      </div>

      <div class="mt-3 flex items-center gap-3">
        <h2 class="text-(length:--x-text-sm) font-semibold">프로젝트 · 최근 에셋</h2>
        <XButton as="a" href="#screen-ta-19" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">모두 보기 →</XButton>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3">
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아빠 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">엄마 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아들 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아기 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">집 앞 정면 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">차 실내 전체 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">차 실내 운전석 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 없음</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">프로젝트로 옮기기</XButton><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">소품</p><p class="mt-1 text-(length:--x-text-xs) font-medium">아기 카시트·쪽쪽이 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 소품</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(가로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(세로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
      </div>

      <div class="mt-3 flex items-baseline gap-3">
        <h2 class="text-(length:--x-text-sm) font-semibold">모든 컷을 연출하세요</h2>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다.</p>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3">
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-sm) text-(--x-text)">Flex Board</CardTitle><div class="flex-1" /><a href="#screen-ta-06" class="contents"><span class="text-(length:--x-text-xs)">열기 →</span></a></div>
            <p class="mt-2 text-(length:--x-text-xs) italic text-(--x-text-3)">시나리오 → 6~36컷 스토리보드</p>
          </CardContent>
        </XCard>
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-base) text-(--x-text)">Blocking Board</CardTitle><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">BETA</span><div class="flex-1" /><a href="#screen-ta-06" class="contents"><span class="text-(length:--x-text-xs)">열기 →</span></a></div>
            <p class="mt-2 text-(length:--x-text-xs) italic text-(--x-text-3)">동선을 그리고 3D로 미리 보기</p>
          </CardContent>
        </XCard>
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-base) text-(--x-text)">Turn</CardTitle><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">신규</span><div class="flex-1" /><a href="#screen-ta-09" class="contents"><span class="text-(length:--x-text-xs)">열기 →</span></a></div>
            <p class="mt-2 text-(length:--x-text-xs) italic text-(--x-text-3)">사진 한 장 → 360° 세트</p>
          </CardContent>
        </XCard>
      </div>

      <div class="mt-3 flex items-center gap-3">
        <h2 class="text-(length:--x-text-sm) font-semibold">더 많은 도구</h2>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">이미지·영상·오디오 도구 22개</p>
        <div class="flex-1" />
        <XButton as="a" href="#screen-ta-12" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">전체 도구 보기 →</XButton>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3 pb-4">
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-bold">Director's Cut</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">그림체 + 대본 → 9컷 스토리보드</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-bold">Art Director Pro</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">모든 컷에서 같은 인물</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">SceneSnap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">이미지 1장에서 키프레임 6장</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">YouTube Ref</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">유튜브 영상의 느낌으로 스토리보드</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Director's Sequence</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">키프레임 + 줄거리 → 8장면</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Face Swap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">원래 얼굴을 다른 얼굴로 정확히</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Expression Transformer</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">표정·시점·크기를 바꿔요</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">ClothSwap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">옷 부분을 칠하면 참고 옷으로</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-bold">이미지 업스케일</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">저화질 사진 → 4K (Topaz)</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-bold">CineGrade · AI 색보정</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">영화 장면의 색을 AI가 그대로</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Cinematic Image Blender</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">인물 + 배경 합치기</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Auto Angle Generator</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">이미지 1장에서 최대 34각도</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">SpinAngle</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">원 위에서 카메라 자리 고르기</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Arrow View</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">화살표를 그리면 그 시점으로</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Lip Sync</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">어떤 목소리에도 입 모양 맞추기</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">SeedAudio</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">스튜디오 · 보이스 · 드라마 · 템플릿</p></CardContent></XCard>
      </div>
    </main>
  </div>
  <XDropdown class="gap-2 absolute top-[56px] left-[16px] z-10 w-[482px] shadow-xl py-0">
    <CardContent class="space-y-3 p-4">
      <div>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">시작</p>
        <a href="#screen-ta-06" class="contents"><div class="rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-(length:--x-text-xs) font-bold">어떻게 시작할까요?</p><p class="mt-0.5 text-(length:--x-text-xs) italic text-(--x-text-3)">대본·동선·공간 중 어디서 시작할지 골라요</p></div></a>
      </div>
      <div>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
        <a href="#screen-ta-07" class="contents"><div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-(length:--x-text-xs) font-bold">캐릭터 시트</p><p class="text-(length:--x-text-xs) italic text-(--x-text-3)">얼굴·의상·소품 → 시트 · 차기</p></div></a>
        <a href="#screen-ta-08" class="contents"><div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-(length:--x-text-xs) font-bold">배경 시트</p><p class="text-(length:--x-text-xs) italic text-(--x-text-3)">위에서 본 배치 → 시트 · 차기</p></div></a>
        <a href="#screen-ta-09" class="contents"><div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-(length:--x-text-sm) font-bold">Turn</p><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">신규</span><p class="text-(length:--x-text-xs) italic text-(--x-text-3)">360° 공간 → 에셋</p></div></a>
      </div>
      <div>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">연출 — 둘 중 하나를 골라요</p>
        <a href="#screen-ta-41" class="contents"><div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-(length:--x-text-sm) font-bold">Flex Board</p><p class="text-(length:--x-text-xs) italic text-(--x-text-3)">대본 → 컷 → 영상</p></div></a>
        <a href="#screen-ta-42" class="contents"><div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-(length:--x-text-sm) font-bold">Blocking Board</p><p class="text-(length:--x-text-xs) italic text-(--x-text-3)">동선·카메라 → 영상</p></div></a>
      </div>
    </CardContent>
  </XDropdown>
  </template>
  <template v-else-if="device === 'mo'">
<div class="relative mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="h-[72px] gap-2 px-3.5">
<a href="#mo-01" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
<span class="flex-1" />
<XButton as="a" href="#mo-02" variant="outline" class="h-10 shrink-0 whitespace-nowrap bg-(--x-chip) text-(--x-text)">로그인</XButton>
<XButton variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)" @click="moShowMenu = true"><Menu :size="15" /></XButton>
</XHeader>
<main class="px-4 pb-6 pt-4">
<p class="mb-0 text-(length:--x-text-sm) text-(--x-text-3)">AI로 영상 한 컷부터 작품까지</p>
<h1 class="mb-0 text-(length:--x-text-xl) font-extrabold tracking-[-0.3px]">무엇부터 만들까요?</h1>
<XButton as="a" href="#mo-13" class="mb-2.5 mt-3 flex h-auto min-h-16 w-full items-center gap-2 whitespace-normal px-4 py-3 text-left font-bold"><span aria-hidden="true"><Play :size="15" /></span><span><strong class="text-(length:--x-text-sm)">영상 한 컷 만들기</strong><br><span class="text-(length:--x-text-xs) font-normal opacity-75">참조 이미지와 설명으로 바로 생성</span></span></XButton>
<XButton as="a" href="#mo-06" variant="outline" class="mb-2.5 flex h-auto min-h-16 w-full items-center gap-2 whitespace-normal bg-(--x-chip) px-4 py-3 text-left text-(--x-text)"><span aria-hidden="true"><Pencil :size="15" /></span><span><strong class="text-(length:--x-text-sm)">작품 시작하기</strong><br><span class="text-(length:--x-text-xs) font-normal text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</span></span></XButton>
<XButton as="a" href="#mo-10" variant="outline" class="flex h-12 w-full items-center gap-2 whitespace-normal bg-(--x-chip) px-4 text-left text-(length:--x-text-sm) text-(--x-text)"><span aria-hidden="true"><ImageIcon :size="15" /></span><span>이미지 만들기</span></XButton>
<div class="mb-0 mt-4 flex items-baseline justify-between">
<h2 class="text-base font-bold">Xconda로 만든 웹드라마</h2>
<span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-3)">공개 컷</span>
</div>
<XCard class="mt-2.5 gap-0 overflow-hidden bg-(--x-card-muted) p-0 shadow-none">
<div class="relative h-[206px] overflow-hidden rounded-none border-0"><button type="button" aria-label="Division 0 영상 재생" class="block h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="moPlayingCut = moHeroCut"><img :src="hero0" alt="Division 0 장면" class="h-full w-full object-cover" draggable="false" loading="eager" decoding="async"></button><XChip class="pointer-events-none absolute left-2.5 top-2.5 px-2 py-0.5 text-xs text-(--x-text)">방송급 웹드라마</XChip><button type="button" aria-label="Division 0 영상 재생" class="absolute left-1/2 top-1/2 flex h-11 w-[48px] shrink-0 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="moPlayingCut = moHeroCut"><Play :size="20" /></button></div>
<CardContent class="px-4 pb-3 pt-3">
<strong class="text-(length:--x-text-sm)">Division 0</strong>
<p class="mb-2.5 mt-0 text-(length:--x-text-sm) text-(--x-text-3)">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
<XButton variant="outline" class="h-12 w-full justify-center whitespace-nowrap bg-(--x-chip) text-(--x-text)" @click="moPlayingCut = moHeroCut">▶&nbsp; 예시 보기</XButton>
</CardContent>
</XCard>
<div class="mt-3 flex gap-2.5 overflow-x-auto pb-1" @pointerdown="moOnDragPointerDown" @click.capture="moOnDragClickCapture">
<button v-for="slide in moCutSlides" :key="slide.title" type="button" :aria-label="`${slide.title} 영상 재생`" class="w-[150px] shrink-0 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="moPlayCut(slide)">
<img :src="slide.img" :alt="slide.alt" class="block h-[83px] w-full object-cover" draggable="false" loading="lazy" decoding="async">
<p class="mb-0 mt-1.5 text-(length:--x-text-sm) font-bold">{{ slide.title }}</p>
<p class="mb-0 mt-0.5 text-xs text-(--x-text-3)">{{ slide.sub }}</p>
</button>
<a href="#mo-22" class="flex w-[110px] shrink-0 items-center justify-center whitespace-nowrap text-(length:--x-text-sm) text-(--x-text) no-underline">더 보기 →</a>
</div>
</main>
<XModal sheet v-show="moShowMenu"  @close="moShowMenu = false">
<div role="dialog" aria-modal="true" aria-label="메뉴" class="x-sheet max-h-[92dvh] w-full overflow-y-auto rounded-t-(--x-radius-lg) bg-(--x-card-muted) px-4 pb-24 pt-3">
<div class="x-sheet-handle" aria-hidden="true" />
<div class="flex h-11 items-center justify-between">
<strong class="whitespace-nowrap text-(length:--x-text-base)">메뉴</strong>
<XButton variant="outline" aria-label="닫기" class="h-10 w-10 shrink-0 rounded-full bg-(--x-chip) px-3 text-(--x-text)" @click="moShowMenu = false"><X :size="16" /></XButton>
</div>
<div class="flex gap-2 pt-2">
<XButton as="a" href="#mo-02" variant="outline" class="h-11 flex-1 justify-center whitespace-nowrap bg-(--x-chip) text-(--x-text)">로그인</XButton>
<XButton variant="outline" as="a" href="#mo-02" class="h-11 flex-1 justify-center whitespace-nowrap border border-(--x-brand)/60 font-bold text-(--x-brand)">가입하기</XButton>
</div>
<nav class="mt-3">
<details open>
<summary class="flex min-h-[48px] cursor-pointer list-none items-center gap-3 rounded-xl px-2 text-(length:--x-text-sm) font-semibold hover:bg-(--x-elevated)"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><House :size="18" /></span><span class="flex-1">스튜디오</span><ChevronDown :size="18" class="menu-chev shrink-0 text-(--x-text-dim)" /></summary>
<div class="menu-sub space-y-0.5 pb-2 pl-12 pr-1">
<a href="#mo-06" class="flex h-12 items-center gap-3 rounded-xl px-3 text-(length:--x-text-sm) text-(--x-text) no-underline hover:bg-(--x-chip) active:bg-(--x-border)"><Clapperboard :size="18" class="shrink-0 text-(--x-text-2)" /><span class="flex-1">작품 만들기</span><ChevronRight :size="16" class="shrink-0 text-(--x-disabled)" /></a>
<a href="#mo-41" class="flex h-12 items-center gap-3 rounded-xl px-3 text-(length:--x-text-sm) text-(--x-text) no-underline hover:bg-(--x-chip) active:bg-(--x-border)"><LayoutGrid :size="18" class="shrink-0 text-(--x-text-2)" /><span class="flex-1">Flex Board</span><ChevronRight :size="16" class="shrink-0 text-(--x-disabled)" /></a>
<a href="#mo-42" class="flex h-12 items-center gap-3 rounded-xl px-3 text-(length:--x-text-sm) text-(--x-text) no-underline hover:bg-(--x-chip) active:bg-(--x-border)"><Box :size="18" class="shrink-0 text-(--x-text-2)" /><span class="flex-1">Blocking Board</span><ChevronRight :size="16" class="shrink-0 text-(--x-disabled)" /></a>
<a href="#mo-09" class="flex h-12 items-center gap-3 rounded-xl px-3 text-(length:--x-text-sm) text-(--x-text) no-underline hover:bg-(--x-chip) active:bg-(--x-border)"><Orbit :size="18" class="shrink-0 text-(--x-text-2)" /><span class="flex-1">Turn</span><ChevronRight :size="16" class="shrink-0 text-(--x-disabled)" /></a>
</div>
</details>
<a href="#mo-10" class="flex min-h-[48px] items-center gap-3 rounded-xl px-2 text-(length:--x-text-sm) font-semibold text-(--x-text) no-underline hover:bg-(--x-elevated)"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><ImageIcon :size="18" /></span><span class="flex-1">이미지</span><ChevronRight :size="18" class="shrink-0 text-(--x-text-dim)" /></a>
<a href="#mo-13" class="flex min-h-[48px] items-center gap-3 rounded-xl px-2 text-(length:--x-text-sm) font-semibold text-(--x-text) no-underline hover:bg-(--x-elevated)"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><Film :size="18" /></span><span class="flex-1">영상</span><ChevronRight :size="18" class="shrink-0 text-(--x-text-dim)" /></a>
<a href="#mo-17" class="flex min-h-[48px] items-center gap-3 rounded-xl px-2 text-(length:--x-text-sm) font-semibold text-(--x-text) no-underline hover:bg-(--x-elevated)"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><AudioLines :size="18" /></span><span class="flex-1">오디오</span><ChevronRight :size="18" class="shrink-0 text-(--x-text-dim)" /></a>
<a href="#mo-22" class="flex min-h-[48px] items-center gap-3 rounded-xl px-2 text-(length:--x-text-sm) font-semibold text-(--x-text) no-underline hover:bg-(--x-elevated)"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><Users :size="18" /></span><span class="flex-1">커뮤니티</span><ChevronRight :size="18" class="shrink-0 text-(--x-text-dim)" /></a>
</nav>
<div class="mt-3 grid grid-cols-2 gap-2 border-t border-(--x-chip) pt-4">
<a href="#mo-18" class="flex h-[48px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-(length:--x-text-sm) font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><FolderOpen :size="18" class="shrink-0 text-(--x-text-2)" />프로젝트</a>
<a href="#mo-20" class="flex h-[48px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-(length:--x-text-sm) font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><CreditCard :size="18" class="shrink-0 text-(--x-text-2)" />요금제</a>
<a href="https://hub.xconda.ai" target="_blank" rel="noopener" class="flex h-[48px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-(length:--x-text-sm) font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><Library :size="18" aria-hidden="true" class="shrink-0 text-(--x-text-2)" />허브</a>
<a href="#mo-13" class="flex h-[48px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-(length:--x-text-sm) font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><Sparkles :size="18" class="shrink-0 text-(--x-text-2)" />무료 체험</a>
<a href="#mo-45" class="flex h-[48px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-(length:--x-text-sm) font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><Building2 :size="18" class="shrink-0 text-(--x-text-2)" />워크스페이스</a>
<a href="#mo-43" class="flex h-[48px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-(length:--x-text-sm) font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><Blocks :size="18" class="shrink-0 text-(--x-text-2)" />MCP 안내</a>
<a href="#mo-46" class="flex h-[48px] items-center gap-2.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3.5 text-(length:--x-text-sm) font-medium text-(--x-text) no-underline hover:bg-(--x-hover)"><Building2 :size="18" class="shrink-0 text-(--x-text-2)" />이용 신청</a>
</div>
<button type="button" class="mt-2 flex min-h-11 w-full items-center gap-3 rounded-xl px-2 text-left text-(length:--x-text-sm) font-semibold text-(--x-text) hover:bg-(--x-elevated)" @click="moOpenLang"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-(--x-radius-md) bg-(--x-chip) text-(--x-text-soft)"><Globe :size="18" /></span><span class="flex-1">언어</span><span class="text-(length:--x-text-sm) font-normal text-(--x-text-3)">한국어</span><ChevronRight :size="18" class="shrink-0 text-(--x-text-dim)" /></button>
<div class="flex justify-center gap-5 pt-4">
<a href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" class="py-1 text-(length:--x-text-sm) text-(--x-text-3) no-underline">이용약관</a>
<a href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" class="py-1 text-(length:--x-text-sm) text-(--x-text-3) no-underline">개인정보 처리방침</a>
</div>
</div>
</XModal>
<PublicCutLightbox v-model="moPlayingCut" />
</div>
  </template>
</template>

<style scoped>
.menu-chev { transition: transform .18s ease; }
details[open] > summary .menu-chev { transform: rotate(180deg); }
details[open] > .menu-sub { animation: menu-sub-in .18s ease; }
@keyframes menu-sub-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .menu-chev { transition: none; }
  details[open] > .menu-sub { animation: none; }
}
</style>
