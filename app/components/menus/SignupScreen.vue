<!-- 가입 창 — 02 PC/태블릿 · mo-22 모바일 (가입 후 영상 만들기로)
     메뉴·모달 공통 틀(menus/MenuScreenShell.vue)이 device prop으로 이 본문을 고른다.
     모달 틀은 common/XModal.vue, 드롭다운 틀은 common/XDropdown.vue 재사용.
     기기별 본문은 원문 그대로 보존했고(상태 이름만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { ref } from 'vue'
import { Globe, Image as ImageIcon, Pencil, Play, Sparkles, Menu, X } from '@lucide/vue'
import hero0 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// ── pc-02 (pc) ──
// 가입 창 모달: 피그마 화면의 내용이라 로드 시 표시 (기본 true, 닫기 시 false 유지).
const pcShowSignup = ref(true)
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
const pcPlayingCut = ref(null)
const pcHeroCut = { title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', poster: hero0 }
// ── ta-02 (ta) ──
const taShowSignup = ref(true)
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
const taPlayingCut = ref(null)
const taHeroCut = { title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', poster: hero0 }
// ── mo-22 (mo) ──
const moShowSignup = ref(true)
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
const moPlayingCut = ref(null)
const moHeroCut = { title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', poster: hero0 }
</script>

<template>
  <template v-if="device === 'pc'">
  <XHeader device="pc" variant="plain" class="flex h-16 items-center gap-2 px-24">
    <a href="#screen-01" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="mr-4 shrink-0" loading="eager" decoding="async"></a>
    <XButton as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-02" variant="outline" class="ml-2 h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" aria-label="KO 언어 선택"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-02" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">로그인</XButton>
    <XButton class="h-9 shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm) font-bold" @click="pcShowSignup = true">가입하고 시작하기</XButton>
  </XHeader>

  <div class="flex items-start gap-12 px-24 pt-14">
    <div class="flex w-[558px] shrink-0 flex-col pt-2">
      <p class="x-eyebrow x-rise" style="--i:0">AI로 영상 한 컷부터 작품까지</p>
      <h1 class="x-rise mt-3 text-[42px] leading-[1.15] font-bold tracking-[-1px] text-(--x-text-strong)" style="--i:1">무엇부터 만들까요?</h1>
      <div class="mt-8 grid grid-cols-2 gap-3">
        <a href="#screen-13" class="block cursor-pointer"><XCard class="x-rise x-lift flex h-[88px] flex-row items-center justify-start gap-3 px-5 py-0 text-left" style="--i:2">
          <span class="flex h-[22px] w-[22px] shrink-0 items-center justify-center"><Sparkles :size="22" /></span>
          <p class="text-(length:--x-text-sm) font-medium">AI 제작 맡기기</p>
        </XCard></a>
        <a href="#screen-13" class="block cursor-pointer"><XCard class="x-rise x-lift flex h-[88px] flex-row items-center justify-start gap-3 px-5 py-0 text-left" style="--i:3">
          <span class="flex h-[22px] w-[22px] shrink-0 items-center justify-center"><Play :size="22" /></span>
          <div>
            <p class="text-(length:--x-text-sm) font-medium">영상 한 컷 만들기</p>
            <p class="mt-0.5 text-(length:--x-text-xs) text-(--x-text-3)">참조 이미지와 설명으로 바로 생성</p>
          </div>
        </XCard></a>
        <a href="#screen-06" class="block cursor-pointer"><XCard class="x-rise x-lift flex h-[88px] flex-row items-center justify-start gap-3 px-5 py-0 text-left" style="--i:4">
          <span class="flex h-[22px] w-[22px] shrink-0 items-center justify-center"><Pencil :size="22" /></span>
          <div>
            <p class="text-(length:--x-text-sm) font-medium">작품 시작하기</p>
            <p class="mt-0.5 text-(length:--x-text-xs) text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</p>
          </div>
        </XCard></a>
        <a href="#screen-10" class="block cursor-pointer"><XCard class="x-rise x-lift flex h-[88px] flex-row items-center justify-start gap-3 px-5 py-0 text-left" style="--i:5">
          <span class="flex h-[22px] w-[22px] shrink-0 items-center justify-center"><ImageIcon :size="22" /></span>
          <p class="text-(length:--x-text-sm) font-medium">이미지 만들기</p>
        </XCard></a>
      </div>
      <p class="x-aux x-rise pt-4" style="--i:6">만들기는 가입 후 바로 이어져요.</p>
    </div>

    <div class="min-w-0 flex-1">
      <XCard class="gap-0 py-0 overflow-hidden">
        <div class="relative">
          <button type="button" aria-label="Division 0 영상 재생" class="block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="pcPlayingCut = pcHeroCut"><img :src="hero0" alt="Division 0 장면" class="h-[360px] w-full object-cover" draggable="false" loading="eager" decoding="async"></button>
          <span class="pointer-events-none absolute top-3 left-3 rounded-sm bg-black/60 px-2 py-1 text-(length:--x-text-xs)">방송급 웹드라마</span>
          <button type="button" aria-label="Division 0 영상 재생" class="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-(length:--x-text-xl) leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="pcPlayingCut = pcHeroCut"><Play :size="22" /></button>
        </div>
        <CardContent class="p-4">
          <div class="flex items-center gap-3">
            <p class="text-(length:--x-text-sm) font-medium">Division 0</p>
            <div class="flex-1" />
            <XButton variant="outline" class="h-10 w-[111px] justify-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="pcPlayingCut = pcHeroCut"><span class="text-(length:--x-text-xl) leading-none"><Play :size="22" /></span>예시 보기</XButton>
          </div>
          <p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
          <p class="mt-3 text-(length:--x-text-xs) font-medium">이 컷의 설명</p>
          <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서 불씨가 튀기 시작해 주황색 불덩이로 점점 커진다. 카메라는 손 높이에서 고정, 배경은 어둡고 불빛만 밝게.</p>
        </CardContent>
      </XCard>
    </div>
  </div>

  <XFooter variant="plain"><div class="mt-10 flex items-center gap-2 px-24">
    <XButton as="a" href="#screen-22" variant="outline" class="h-10 w-[137px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티 갤러리 →</XButton>
    <div class="flex-1" />
    <XButton as="a" href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" variant="ghost" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용약관</XButton>
    <XButton as="a" href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" variant="ghost" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">개인정보 처리방침</XButton>
  </div>
  <p class="ml-24 max-w-[659px] pt-10 text-(length:--x-text-sm) text-(--x-text-3)">Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee · 사업자등록번호 480-88-03079 · 통신판매업 2026-광주동구-0289<br>전남광주통합특별시 동구 충장로 69-12, 2층 (충장로3가) (61482) · +82-70-8095-2302 · cubeberry@cuberry.kr · 업무 시간 10:00~17:00(한국 시간)<br>Xconda는 주식회사 큐브베리가 개발·운영합니다.</p></XFooter>

  <XModal v-show="pcShowSignup" class="z-10" @close="pcShowSignup = false">
    <XCard role="dialog" aria-modal="true" aria-label="가입하고 시작하기" class="x-modal gap-0 py-0 w-[420px] gap-0 px-5 pt-8 pb-5">
      <div class="flex items-start gap-3">
        <CardTitle class="text-(length:--x-text-base) text-(--x-text)">가입하고 시작하기</CardTitle>
        <div class="flex-1" />
        <XButton variant="outline" class="h-10 w-[55px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="pcShowSignup = false">닫기</XButton>
      </div>
      <p class="mt-3 text-(length:--x-text-xs) text-(--x-text-3)">가입하면 고른 화면으로 바로 돌아가요.</p>
      <p class="mt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">신규 가입 인증 보상(500 크레딧)은 2026년 11월 29일부터 일시 중단됐어요. 재개되면 따로 알려 드려요.</p>
      <div class="signup-actions mt-4 flex gap-2">
        <XButton as="a" href="#screen-03" class="h-10 w-[184px] whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold">가입하고 계속</XButton>
        <XButton variant="outline" class="h-10 w-[186px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="pcShowSignup = false">이미 계정이 있어요</XButton>
      </div>
      <p class="mt-2 text-center text-(length:--x-text-xs) text-(--x-text-3)">이용약관 · 개인정보 처리방침</p>
    </XCard>
  </XModal>
  <PublicCutLightbox v-model="pcPlayingCut" />
  </template>
  <template v-else-if="device === 'ta'">
  <XHeader device="ta" variant="plain" class="flex h-[56px] items-center gap-2 border-b border-(--x-border) px-8">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <details class="relative shrink-0"><summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) text-(length:--x-text-sm) text-(--x-text)"><Menu :size="14" /></summary><div class="absolute right-0 top-[40px] z-20 w-[280px] rounded-lg border border-(--x-border) bg-(--x-card) p-2 shadow-xl"><XButton as="a" href="#screen-ta-06" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton><XButton as="a" href="#screen-ta-10" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton><XButton as="a" href="#screen-ta-13" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton><XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton><XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton><XButton as="a" href="#screen-ta-45" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton><XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</XButton><XButton as="a" href="#screen-ta-20" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">요금</XButton><XButton as="a" href="#screen-ta-43" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</XButton></div></details>
    <div class="flex-1" />
    <XButton as="a" href="#screen-ta-02" variant="outline" class="h-10 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">로그인</XButton>
    <XButton as="a" href="#screen-ta-03" class="h-10 shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold">가입하고 시작하기</XButton>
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
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>

  <div class="min-h-0 flex-1 overflow-y-auto">
  <div class="flex flex-col gap-3 px-8 pt-3">
    <div class="flex w-full shrink-0 flex-col">
      <p class="text-(length:--x-text-xs) text-(--x-text)">AI로 영상 한 컷부터 작품까지</p>
      <h1 class="mt-2 text-[34px] leading-tight font-semibold">무엇부터 만들까요?</h1>
      <div class="mt-3 flex gap-3">
        <a href="#screen-ta-13" class="block min-w-0 flex-1 cursor-pointer"><XCard class="gap-2 h-full p-5">
          <p class="text-(length:--x-text-sm) font-medium">AI 제작 맡기기</p>
        </XCard></a>
        <a href="#screen-ta-13" class="block min-w-0 flex-1 cursor-pointer"><XCard class="gap-2 h-full p-5">
          <p class="text-(length:--x-text-sm) font-medium">영상 한 컷 만들기</p>
          <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">참조 이미지와 설명으로 바로 생성</p>
        </XCard></a>
      </div>
      <a href="#screen-ta-06" class="mt-3 block cursor-pointer"><XCard class="gap-2 w-full p-5">
        <p class="text-(length:--x-text-sm) font-medium">작품 시작하기</p>
        <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</p>
      </XCard></a>
      <a href="#screen-ta-10" class="mt-3 block cursor-pointer"><XCard class="gap-2 p-5">
        <p class="text-(length:--x-text-xs)">이미지 만들기</p>
      </XCard></a>
      <p class="mt-3 text-(length:--x-text-xs) text-(--x-text-3)">만들기는 가입 후 바로 이어져요.</p>
    </div>

    <div class="min-w-0 flex-1">
      <XCard class="gap-2 overflow-hidden py-0">
        <div class="relative">
          <button type="button" aria-label="Division 0 영상 재생" class="block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="taPlayingCut = taHeroCut"><img :src="hero0" alt="Division 0 장면" class="h-[300px] w-full object-cover" draggable="false" loading="eager" decoding="async"></button>
          <span class="pointer-events-none absolute top-3 left-3 rounded-sm bg-black/60 px-2 py-1 text-(length:--x-text-xs)">방송급 웹드라마</span>
          <button type="button" aria-label="Division 0 영상 재생" class="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-(length:--x-text-xl) leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="taPlayingCut = taHeroCut"><Play :size="22" /></button>
        </div>
        <CardContent class="p-4">
          <div class="flex items-center gap-3">
            <p class="text-(length:--x-text-sm) font-medium">Division 0</p>
            <div class="flex-1" />
            <XButton variant="outline" class="h-10 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="taPlayingCut = taHeroCut">예시 보기</XButton>
          </div>
          <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
          <p class="mt-2 text-(length:--x-text-xs) font-medium">이 컷의 설명</p>
          <p class="mt-2 text-(length:--x-text-xs) leading-relaxed">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서</p>
        </CardContent>
      </XCard>
    </div>
  </div>

  <XFooter variant="plain"><div class="mt-3 flex items-center gap-2 px-8">
    <XButton as="a" href="#screen-ta-22" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티 갤러리 →</XButton>
    <div class="flex-1" />
    <XButton as="a" href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" variant="ghost" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용약관</XButton>
    <XButton as="a" href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" variant="ghost" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">개인정보 처리방침</XButton>
  </div>
  <p class="px-8 pt-3 text-(length:--x-text-sm) text-(--x-text-3)">Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee ·</p></XFooter>

  </div>
  <XModal class="z-10" v-show="taShowSignup" @close="taShowSignup = false">
    <XCard role="dialog" aria-modal="true" aria-label="가입하고 시작하기" class="x-modal gap-2 w-[400px] p-5">
      <div class="flex items-start gap-3">
        <CardTitle class="text-(length:--x-text-base) text-(--x-text)">가입하고 시작하기</CardTitle>
        <div class="flex-1" />
        <XButton @click="taShowSignup = false" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">닫기</XButton>
      </div>
      <p class="mt-3 text-(length:--x-text-xs) text-(--x-text-3)">가입하면 고른 화면으로 바로 돌아가요.</p>
      <p class="mt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">신규 가입 인증 보상(500 크레딧)은 2026년 11월 29일부터 일시 중단됐어요. 재개되면 따로 알려 드려요.</p>
      <div class="mt-2 flex gap-2">
        <XButton as="a" href="#screen-ta-03" class="h-9 flex-1 whitespace-nowrap text-(length:--x-text-sm) font-bold">가입하고 계속</XButton>
        <XButton as="a" href="#screen-ta-02" variant="outline" class="h-9 flex-1 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미 계정이 있어요</XButton>
      </div>
      <p class="mt-2 text-center text-(length:--x-text-xs) text-(--x-text-3)">이용약관 · 개인정보 처리방침</p>
    </XCard>
  </XModal>
  <PublicCutLightbox v-model="taPlayingCut" />
  </template>
  <template v-else-if="device === 'mo'">
<div class="relative mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="gap-2 px-3.5 py-3">
<a href="#mo-01" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
<span class="flex-1" />
<XButton as="a" href="#mo-02" variant="outline" class="h-10 shrink-0 whitespace-nowrap bg-(--x-chip) text-(--x-text)">로그인</XButton>
<XButton as="a" href="#mo-04" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><Menu :size="15" /></XButton>
</XHeader>
<main class="px-4 pb-6 pt-4">
<p class="mb-1.5 text-(length:--x-text-sm) text-(--x-text-3)">AI로 영상 한 컷부터 작품까지</p>
<h1 class="mb-4 text-(length:--x-text-xl) font-extrabold tracking-[-0.3px]">무엇부터 만들까요?</h1>
<div class="flex flex-col gap-2">
<XButton @click="moShowSignup = true" variant="ghost" class="flex h-auto min-h-11 w-full items-center gap-3 whitespace-normal border bg-(--x-card-muted) p-3 text-left text-(--x-text) hover:bg-(--x-elevated)"><span class="min-w-0 flex-1"><strong class="text-sm">AI 제작 맡기기</strong></span><span aria-hidden="true" class="faq-chevron shrink-0">›</span></XButton>
<XButton @click="moShowSignup = true" variant="ghost" class="flex h-auto min-h-11 w-full items-center gap-3 whitespace-normal border bg-(--x-card-muted) p-3 text-left text-(--x-text) hover:bg-(--x-elevated)"><span class="min-w-0 flex-1"><strong class="text-sm">영상 한 컷 만들기</strong><br><span class="text-(length:--x-text-sm) font-normal text-(--x-text-3)">참조 이미지와 설명으로 바로 생성</span></span><span aria-hidden="true" class="faq-chevron shrink-0">›</span></XButton>
<XButton @click="moShowSignup = true" variant="ghost" class="flex h-auto min-h-11 w-full items-center gap-3 whitespace-normal border bg-(--x-card-muted) p-3 text-left text-(--x-text) hover:bg-(--x-elevated)"><span class="min-w-0 flex-1"><strong class="text-sm">작품 시작하기</strong><br><span class="text-(length:--x-text-sm) font-normal text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</span></span><span aria-hidden="true" class="faq-chevron shrink-0">›</span></XButton>
<XButton @click="moShowSignup = true" variant="ghost" class="flex h-auto min-h-11 w-full items-center gap-3 whitespace-normal border bg-(--x-card-muted) p-3 text-left text-(--x-text) hover:bg-(--x-elevated)"><span class="min-w-0 flex-1"><strong class="text-sm">이미지 만들기</strong></span><span aria-hidden="true" class="faq-chevron shrink-0">›</span></XButton>
</div>
<p class="mb-4 mt-3 text-(length:--x-text-sm) text-(--x-text-3)">만들기는 가입 후 바로 이어져요.</p>
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<div class="relative">
<button type="button" aria-label="Division 0 영상 재생" class="block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="moPlayingCut = moHeroCut"><img :src="hero0" alt="Division 0 장면" class="h-[200px] w-full object-cover" draggable="false" loading="lazy" decoding="async"></button>
<span class="pointer-events-none absolute left-2.5 top-2.5 rounded-sm bg-black/60 px-2 py-1 text-xs text-white">방송급 웹드라마</span>
<button type="button" aria-label="Division 0 영상 재생" class="absolute left-1/2 top-1/2 flex h-11 w-[48px] shrink-0 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="moPlayingCut = moHeroCut"><Play :size="20" /></button>
</div>
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-3"><strong class="text-(length:--x-text-sm)">Division 0</strong><span class="flex-1" /><XButton variant="outline" class="h-10 shrink-0 whitespace-nowrap bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)" @click="moPlayingCut = moHeroCut">예시 보기</XButton></div>
<p class="mb-3 mt-1 text-(length:--x-text-sm) text-(--x-text-3)">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
<p class="mb-1 text-(length:--x-text-sm) font-bold">이 컷의 설명</p>
<p class="m-0 text-(length:--x-text-sm) leading-relaxed text-(--x-text-soft)">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서</p>
</CardContent>
</XCard>
<XFooter variant="plain"><div class="mt-5 flex items-center gap-2">
<XButton as="a" href="#mo-22" variant="outline" class="h-10 shrink-0 whitespace-nowrap bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)">커뮤니티 밈 →</XButton>
<span class="flex-1" />
<XButton as="a" href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" variant="ghost" class="h-10 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-transparent">이용약관</XButton>
<XButton as="a" href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" variant="ghost" class="h-10 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-transparent">개인정보 처리방침</XButton>
</div>
<p class="mt-4 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee ·</p></XFooter>
</main>
<XModal sheet v-show="moShowSignup" @close="moShowSignup = false" >
<div role="dialog" aria-modal="true" aria-label="가입하고 시작하기" class="x-sheet w-full rounded-t-(--x-radius-lg) bg-(--x-card-muted) px-4 pb-6 pt-3">
<div class="x-sheet-handle" aria-hidden="true" />
<div class="flex items-start gap-3">
<strong class="whitespace-nowrap text-(length:--x-text-base)">가입하고 시작하기</strong>
<span class="flex-1" />
<XButton @click="moShowSignup = false" variant="outline" aria-label="닫기" class="h-10 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><X :size="15" /></XButton>
</div>
<p class="mb-0 mt-3 text-(length:--x-text-sm) text-(--x-text-3)">가입하면 고른 화면으로 바로 돌아가요.</p>
<p class="mb-0 mt-1.5 text-(length:--x-text-sm) text-(--x-text-3)">신규 가입 인증 보상(500 크레딧)은 2026년 11월 29일부터 일시 중단됐어요. 재개되면 따로 알려 드려요.</p>
<div class="mt-5 flex flex-col gap-2">
<XButton as="a" href="#mo-03" class="h-10 w-full justify-center whitespace-nowrap text-(length:--x-text-sm) font-bold">가입하고 계속</XButton>
<XButton as="a" href="#mo-02" variant="outline" class="h-10 w-full justify-center whitespace-nowrap bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)">이미 계정이 있어요</XButton>
</div>
<p class="mb-0 mt-4 text-center text-(length:--x-text-xs) text-(--x-text-3)">이용약관 · 개인정보 처리방침</p>
</div>
</XModal>
<PublicCutLightbox v-model="moPlayingCut" />
</div>
  </template>
</template>
