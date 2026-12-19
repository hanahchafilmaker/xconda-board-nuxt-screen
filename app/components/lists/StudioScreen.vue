<!-- 스튜디오 — 06 PC/태블릿 · mo-03 모바일
     목록·카드 공통 틀(lists/ListScreenShell.vue)이 device prop으로 이 본문을 고른다.
     기기별 본문은 원문 그대로 보존했고(이름 충돌만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { ref } from 'vue'
import { Compass, Globe, Menu, ArrowLeft, Ellipsis, Folder, House, Image as ImageIcon, Play, GraduationCap } from '@lucide/vue'
import moStartThumb1 from '~/assets/img/1208/dc6fd0a1d9c236caeea17caab072fe6226f9534f.webp'
import moStartThumb2 from '~/assets/img/1208/edc7b200596758c4c151c75b884ac739692ddaeb.webp'
import moStartThumb3 from '~/assets/img/1208/19ca7127574dc76bb1c12afd682b9a26eaff5cfc.webp'
import moStartThumb4 from '~/assets/img/1208/6b55265a06c091217ba1f4564caaecfe18f529a1.webp'
import moStartThumb5 from '~/assets/img/1208/ccf968fc78265488b2f8e98a173654ea8713604f.webp'
import BlocksThumbnailRowList from '~/components/blocks/ThumbnailRowList.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// ── pc-06 (pc) ──
const sidebarOpen = ref(true)

// ── ta-06 (ta) ──
const showNav = ref(true)

// ── mo-03 (mo) 공통 블록 데이터 ──
const moStartRows = [
  {
    "href": "#mo-41",
    "img": moStartThumb1,
    "alt": "대본 썸네일",
    "title": "대본으로 시작 · Flex Board",
    "description": "대본을 컷으로 나누고 컷마다 그림",
    "tour": "studio-flex"
  },
  {
    "href": "#mo-42",
    "img": moStartThumb2,
    "alt": "동선 썸네일",
    "title": "동선부터 · Blocking Board",
    "description": "인물 위치와 카메라를 3D로",
    "tour": "studio-blocking"
  },
  {
    "href": "#mo-09",
    "img": moStartThumb3,
    "alt": "공간 썸네일",
    "title": "공간부터 · Turn",
    "description": "사진 한 장으로 360° 세트"
  },
  {
    "href": "#mo-07",
    "img": moStartThumb4,
    "alt": "인물 썸네일",
    "title": "인물부터 · 캐릭터 시트",
    "description": "얼굴 · 의상 · 소품을 시트로",
    "badge": "차기"
  },
  {
    "href": "#mo-13",
    "img": moStartThumb5,
    "alt": "한 컷 썸네일",
    "title": "바로 한 컷 → 영상 생성",
    "description": "참조 이미지와 설명으로 바로 생성",
    "tour": "studio-onecut"
  }
]
</script>

<template>
  <template v-if="device === 'pc'">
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
    <XButton as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 justify-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
  </XHeader>

  <div class="flex min-h-0 flex-1" style="height:calc(100% - 64px)">
    <aside class="flex w-[216px] shrink-0 flex-col gap-0.5 overflow-hidden border-r border-(--x-border) px-3 py-4" v-show="sidebarOpen">
      <p class="px-2 pt-2 pb-2 x-aux">메뉴 찾기</p>
      <XButton as="a" href="#screen-03" variant="ghost" class="h-8 justify-start whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">홈</XButton>
      <XButton as="a" href="#screen-18" data-tour="studio-projects" variant="ghost" class="h-9 px-3 justify-between whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
      <p class="px-2 pt-3 pb-1 x-aux">스튜디오</p>
      <XButton as="a" href="#screen-06" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">어떻게 시작할까요?</XButton>
      <p class="px-2 pt-3 pb-1 x-aux">인물·공간 준비</p>
      <XButton as="a" href="#screen-07" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">캐릭터 시트</XButton>
      <XButton as="a" href="#screen-08" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 시트</XButton>
      <XButton as="a" href="#screen-09" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton>
      <p class="px-2 pt-3 pb-1 x-aux">보드</p>
      <XButton as="a" href="#screen-41" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board</XButton>
      <XButton as="a" href="#screen-42" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton>
      <p class="px-2 pt-3 pb-1 x-aux">이미지</p>
      <XButton as="a" href="#screen-10" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 생성</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 업스케일</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">옷 바꾸기</XButton>
      <p class="px-2 pt-3 pb-1 x-aux">영상</p>
      <XButton as="a" href="#screen-13" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 생성</XButton>
      <XButton as="a" href="#screen-16" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">립싱크</XButton>
      <p class="px-2 pt-3 pb-1 x-aux">오디오 · 커뮤니티</p>
      <XButton as="a" href="#screen-17" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
      <XButton as="a" href="#screen-22" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기</XButton>
      <div class="flex-1" />
      <XButton variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap x-aux" @click="sidebarOpen = false">« 메뉴 접기</XButton>
    </aside>

    <main class="min-w-0 flex-1 overflow-y-auto x-page-pc pt-10 pb-16">
      <p class="x-eyebrow x-rise" style="--i:0">스튜디오</p>
      <div class="mt-2 flex items-center gap-3">
        <h1 data-tour="studio-start" class="x-h1 x-rise" style="--i:0">어떻게 시작할까요?</h1>
        <span class="flex-1" />
        <XButton as="a" href="#screen-24" variant="outline" class="h-11 w-[130px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton><button type="button" data-studio-tour-replay class="flex h-11 shrink-0 items-center rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">스튜디오 둘러보기</button>
      </div>
      <p style="--i:1;text-align:left;margin-left:0" class="x-rise mt-3 max-w-[720px] text-left text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">아래 네 단계를 따라가면 영상 생성까지 끝나요. 레퍼런스부터 넣고, 프롬프트를 적고, 견적을 승인하면 바로 만들어요.</p>
      <XStartFlow generate-href="#screen-13" class="x-rise mt-8" style="--i:2" />
      <p class="mt-10 text-(length:--x-text-sm) font-semibold">직접 도구로 시작하기</p>
      <div class="mt-4 grid grid-cols-4 gap-6 pb-4">
        <a href="#screen-41" class="block cursor-pointer"><XCard data-tour="studio-flex" class="x-rise x-lift gap-0 h-full min-h-[232px] py-0" style="--i:1"><CardContent class="flex h-full flex-col p-6"><CardTitle class="text-(length:--x-text-lg) font-bold tracking-[-0.2px] text-(--x-text-strong)">Flex Board</CardTitle><p class="x-eyebrow mt-2">대본으로 시작</p><p class="mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">대본을 컷으로 나누고 컷마다 그림을 고쳐요</p><p class="mt-auto pt-6 text-(length:--x-text-sm) font-semibold text-(--x-brand)">시작하기 →</p></CardContent></XCard></a>
        <a href="#screen-42" class="block cursor-pointer"><XCard data-tour="studio-blocking" class="x-rise x-lift gap-0 h-full min-h-[232px] py-0" style="--i:2"><CardContent class="flex h-full flex-col p-6"><CardTitle class="text-(length:--x-text-lg) font-bold tracking-[-0.2px] text-(--x-text-strong)">Blocking Board</CardTitle><p class="x-eyebrow mt-2">동선·카메라부터</p><p class="mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">인물 위치와 카메라를 3D로 먼저 잡아요</p><p class="mt-auto pt-6 text-(length:--x-text-sm) font-semibold text-(--x-brand)">시작하기 →</p></CardContent></XCard></a>
        <a href="#screen-09" class="block cursor-pointer"><XCard class="x-rise x-lift gap-0 h-full min-h-[232px] py-0" style="--i:3"><CardContent class="flex h-full flex-col p-6"><CardTitle class="text-(length:--x-text-lg) font-bold tracking-[-0.2px] text-(--x-text-strong)">Turn</CardTitle><p class="x-eyebrow mt-2">공간부터</p><p class="mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">사진 한 장으로 360° 세트를 만들어요</p><p class="mt-auto pt-6 text-(length:--x-text-sm) font-semibold text-(--x-brand)">시작하기 →</p></CardContent></XCard></a>
        <a href="#screen-13" class="block cursor-pointer"><XCard data-tour="studio-onecut" class="x-rise x-lift gap-0 h-full min-h-[232px] py-0" style="--i:4"><CardContent class="flex h-full flex-col p-6"><CardTitle class="text-(length:--x-text-lg) font-bold tracking-[-0.2px] text-(--x-text-strong)">영상 생성</CardTitle><p class="x-eyebrow mt-2">바로 한 컷</p><p class="mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">설명과 참조 이미지로 영상 한 컷을 바로 만들어요</p><p class="mt-auto pt-6 text-(length:--x-text-sm) font-semibold text-(--x-brand)">시작하기 →</p></CardContent></XCard></a>
      </div>
    </main>
  </div>
  </template>
  <template v-else-if="device === 'ta'">
  <XHeader device="ta" variant="plain" class="flex h-[56px] items-center gap-2 border-b border-(--x-border) px-8">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <details class="relative shrink-0"><summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) text-(length:--x-text-sm) text-(--x-text)"><Menu :size="14" /></summary><div class="absolute right-0 top-[40px] z-20 w-[280px] rounded-lg border border-(--x-border) bg-(--x-card) p-2 shadow-xl"><XButton as="a" href="#screen-ta-06" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton><XButton as="a" href="#screen-ta-10" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton><XButton as="a" href="#screen-ta-13" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton><XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton><XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton><XButton as="a" href="#screen-ta-45" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton><XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</XButton><XButton as="a" href="#screen-ta-20" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">요금</XButton><XButton as="a" href="#screen-ta-43" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-ta-46" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton><XButton as="a" href="#screen-ta-04" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</XButton><XButton as="a" href="#screen-ta-06" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton><div class="flex items-center justify-between px-2 py-1.5"><span class="text-(length:--x-text-sm)">프로젝트</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">29</span></div><XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton></div></details>
    <div class="flex-1" />
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm)"><XCreditBadge /></span></a>
    <a href="#screen-ta-05" class="contents"><span class="flex h-9 w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
  </XHeader>

  <nav v-show="showNav" class="flex h-[48px] shrink-0 items-center gap-2 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</p>
    <a href="#screen-ta-03" class="contents"><div class="flex items-center rounded-lg border border-(--x-border) bg-(--x-card) px-2 py-1.5">
      <span class="px-2 text-(length:--x-text-sm)">홈</span>
    </div></a>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-between whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
    <XButton as="a" href="#screen-ta-07" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">캐릭터 시트</XButton>
    <XButton as="a" href="#screen-ta-08" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 시트</XButton>
    <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
    <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">옷 바꾸기</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">립싱크</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기</XButton>
    <XButton @click="showNav = !showNav" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-3)">« 메뉴 접기</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>

  <div class="flex min-h-0 flex-1 flex-col overflow-y-auto px-8 py-4">

    <main class="min-w-0 flex-1">
      <div class="flex items-center gap-3">
        <h1 class="x-rise text-(length:--x-text-xl) font-semibold">스튜디오</h1>
        <XButton as="a" href="#screen-ta-24" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
      </div>
      <h2 class="mt-2 text-(length:--x-text-base) font-semibold">어떻게 시작할까요?</h2>
      <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">아래 네 단계를 따라가면 영상 생성까지 끝나요.</p>
      <XStartFlow generate-href="#screen-ta-13" class="mt-3" />
      <p class="mt-5 text-(length:--x-text-sm) font-semibold">직접 도구로 시작하기</p>
      <div class="mt-3 grid grid-cols-2 gap-3 pb-4">
        <a href="#screen-ta-41" class="x-rise x-lift block cursor-pointer"><XCard class="gap-2 h-full py-0" style="--i:1"><CardContent class="p-4"><CardTitle class="text-(length:--x-text-sm) text-(--x-text)">Flex Board</CardTitle><p class="mt-1 text-(length:--x-text-xs) font-medium text-(--x-brand)">대본으로 시작</p><p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">대본을 컷으로 나누고 컷마다 그림을 고쳐요</p></CardContent></XCard></a>
        <a href="#screen-ta-42" class="x-rise x-lift block cursor-pointer"><XCard class="gap-2 h-full py-0" style="--i:2"><CardContent class="p-4"><CardTitle class="text-(length:--x-text-sm) text-(--x-text)">Blocking Board</CardTitle><p class="mt-1 text-(length:--x-text-xs) font-medium text-(--x-brand)">동선·카메라부터</p><p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">인물 위치와 카메라를 3D로 먼저 잡아요</p></CardContent></XCard></a>
        <a href="#screen-ta-09" class="x-rise x-lift block cursor-pointer"><XCard class="gap-2 h-full py-0" style="--i:3"><CardContent class="p-4"><CardTitle class="text-(length:--x-text-sm) text-(--x-text)">Turn</CardTitle><p class="mt-1 text-(length:--x-text-xs) font-medium text-(--x-brand)">공간부터</p><p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">사진 한 장으로 360° 세트를 만들어요</p></CardContent></XCard></a>
        <a href="#screen-ta-07" class="x-rise x-lift block cursor-pointer"><XCard class="gap-2 h-full py-0" style="--i:4"><CardContent class="p-4"><CardTitle class="text-(length:--x-text-sm) text-(--x-text)">캐릭터 시트</CardTitle><p class="mt-1 text-(length:--x-text-xs) font-medium text-(--x-brand)">인물부터</p><p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">얼굴·의상·소품을 시트로 정리해요</p></CardContent></XCard></a>
        <a href="#screen-ta-13" class="x-rise x-lift block cursor-pointer"><XCard class="gap-2 h-full py-0" style="--i:5"><CardContent class="p-4"><CardTitle class="text-(length:--x-text-sm) text-(--x-text)">영상 생성</CardTitle><p class="mt-1 text-(length:--x-text-xs) font-medium text-(--x-brand)">바로 한 컷</p><p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">설명과 참조 이미지로 영상 한 컷을 바로 만들어요</p></CardContent></XCard></a>
      </div>
    </main>
  </div>
  </template>
  <template v-else-if="device === 'mo'">
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="h-[72px] gap-2">
<XButton as="a" href="#mo-01" variant="outline" aria-label="뒤로" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><ArrowLeft :size="15" /></XButton>
<strong class="ml-2 whitespace-nowrap text-(length:--x-text-sm)">스튜디오</strong>
<span class="flex-1" />
<XButton as="a" href="#mo-23" variant="outline" aria-label="사용법" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><GraduationCap :size="18" aria-hidden="true" /></XButton>
<XChip class="px-2.5 py-1.5 text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge variant="balance" /></XChip>
</XHeader>
<main class="x-page-mo pb-10 pt-6">
<div class="mb-1 flex items-center justify-between gap-2"><p class="x-eyebrow">한 편을 처음부터 끝까지</p><button type="button" data-studio-tour-replay class="flex h-11 shrink-0 items-center rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">스튜디오 둘러보기</button></div>
<h1 data-tour="studio-start" class="x-h1 mb-5">어떻게 시작할까요?</h1>
<p class="mb-4 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">아래 네 단계를 따라가면 영상 생성까지 끝나요.</p>
<XStartFlow generate-href="#mo-13" class="mb-6" />
<p class="mb-3 text-(length:--x-text-sm) font-semibold">직접 도구로 시작하기</p>
<BlocksThumbnailRowList :items="moStartRows" />
<div class="mb-6 mt-5 flex items-center justify-between">
<h2 data-tour="studio-projects" class="x-h3">내 프로젝트</h2>
<XButton as="a" href="#mo-18" class="h-10 w-[101px] shrink-0 justify-center whitespace-nowrap px-0 font-bold">+ 새 프로젝트</XButton>
</div>
<p class="m-0 text-sm leading-7 text-(--x-text-soft)">아직 프로젝트가 없어요.<br>[+ 새 프로젝트]로 이름과 에피소드 수만 정하면 폴더와 파일 이름이 자동으로 만들어져요.</p>
</main>
<nav class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><House :size="12" /><span>스튜디오</span></XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><ImageIcon :size="12" /><span>이미지</span></XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><Play :size="12" /><span>영상</span></XButton>
<XButton as="a" href="#mo-18" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><Folder :size="12" /><span>프로젝트</span></XButton>
<XButton as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap px-1 text-(length:--x-text-sm) font-medium text-(--x-text) hover:bg-transparent"><Ellipsis :size="12" /><span>더보기</span></XButton>
</nav>
</div>
  </template>
</template>
