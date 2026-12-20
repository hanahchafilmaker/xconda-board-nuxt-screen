<!-- 스튜디오 — 06 PC/태블릿 · mo-03 모바일
     목록·카드 공통 틀(lists/ListScreenShell.vue)이 device prop으로 이 본문을 고른다.
     기기별 본문은 원문 그대로 보존했고(이름 충돌만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { ref } from 'vue'
import { Compass, Globe } from '@lucide/vue'
import moStartThumb1 from '~/assets/img/1208/dc6fd0a1d9c236caeea17caab072fe6226f9534f.webp'
import moStartThumb2 from '~/assets/img/1208/edc7b200596758c4c151c75b884ac739692ddaeb.webp'
import moStartThumb3 from '~/assets/img/1208/19ca7127574dc76bb1c12afd682b9a26eaff5cfc.webp'
import moStartThumb4 from '~/assets/img/1208/6b55265a06c091217ba1f4564caaecfe18f529a1.webp'
import moStartThumb5 from '~/assets/img/1208/ccf968fc78265488b2f8e98a173654ea8713604f.webp'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// ── pc-06 (pc) ──
const sidebarOpen = ref(true)

// ── ta-06 (ta) ──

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
    <XSideNav v-show="sidebarOpen" />

    <main class="x-page min-w-0 flex-1 overflow-y-auto">
      <div class="x-page-head">
        <p class="x-eyebrow x-rise" style="--i:0">스튜디오</p>
        <div class="flex items-center gap-3">
        <h1 data-tour="studio-start" class="x-h1 x-rise" style="--i:0">어떻게 시작할까요?</h1>
        <span class="flex-1" />
        <XButton as="a" href="#screen-24" variant="outline" class="h-11 w-[130px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton><button type="button" data-studio-tour-replay class="flex h-11 shrink-0 items-center rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">스튜디오 둘러보기</button>
        </div>
        <p style="--i:1" class="x-subtitle x-rise max-w-[720px]">아래 네 단계를 따라가면 영상 생성까지 끝나요. 레퍼런스부터 넣고, 프롬프트를 적고, 견적을 승인하면 바로 만들어요.</p>
      </div>
      <XStartFlow generate-href="#screen-13" class="x-rise" style="--i:2" />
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
