<!-- 영상 다듬기 — 16 PC/태블릿 · mo-09 모바일 (영상 편집 기능 없음)
     생성 도구 공통 틀(tools/ToolScreenShell.vue)이 device prop으로 이 본문을 고른다.
     레퍼런스 패널·프롬프트 입력·옵션·결과 영역 본문은 기기별 원문 그대로 보존했고,
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { Bell, Compass, Globe, Lock, Volume2 } from '@lucide/vue'
import { ref } from 'vue'
import resultPoster from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// ── pc-16 (pc) ──
const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const sidebarCollapsed = ref(false)
const mode = ref('text')

// ── mo-09 (mo) ──
const rangeEditor = ref(null)
const editorWrap = ref(null)
function openMode(m) {
  rangeEditor.value?.setMode(m)
  editorWrap.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  
  <XHeader device="pc" variant="plain" class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6">
    <a href="#screen-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="studioOpen = !studioOpen">스튜디오 ▾</XButton><div v-show="studioOpen" @click="studioOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)" @click="imageOpen = !imageOpen">이미지 ▾</XButton><div v-show="imageOpen" @click="imageOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" class="block rounded-sm px-3 py-2 text-(length:--x-text-xs) text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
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
    <XButton as="a" href="#screen-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <div class="flex" style="height:830px">
  <XSideNav v-show="!sidebarCollapsed" />
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="min-w-0 flex-1 overflow-y-auto px-14 pt-6 pb-4">
    <div class="flex flex-col gap-2">
      <div class="flex w-full shrink-0 flex-wrap items-center justify-end gap-2">
        <XButton as="a" href="#screen-24" variant="ghost" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-3)">▶ 사용법 따라 하기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">만들기 / 영상 생성</p></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-(length:--x-text-2xl) font-bold leading-tight tracking-[-0.02em]">영상 생성</h2></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">1080p 최종 생성 8초 1,808cr</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="mt-4 shrink-0 text-(length:--x-text-base) font-semibold leading-relaxed">모델</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">확인 · 진행 중 · 최종 · 1080p</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Seedance 2.5 · 최대 30초 · 1080p</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">글</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">첫/끝 프레임</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">늘리기</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">· 480p~1080p</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">· 4~30초</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">· 초안 지원</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="mt-4 shrink-0 text-(length:--x-text-base) font-semibold leading-relaxed">모드</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="mode = 'text'" :class="{ 'toggle-active': mode === 'text' }">텍스트로 영상 만들기</XButton>
        <XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="mode = 'image'" :class="{ 'toggle-active': mode === 'image' }">이미지로 영상 만들기</XButton>
        <XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="mode = 'reference'" :class="{ 'toggle-active': mode === 'reference' }">레퍼런스로 영상 만들기</XButton>
        <XButton variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" @click="mode = 'extend'" :class="{ 'toggle-active': mode === 'extend' }">영상 늘리기</XButton>
        <XButton as="a" href="#screen-19" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
      </div>
      <div class="w-full max-w-[760px] shrink-0 overflow-hidden rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card)">
        <LazyVideoRangeEditor :poster="resultPoster" @mode-change="(m) => { if (m) mode = m }" />
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="mt-4 shrink-0 text-(length:--x-text-base) font-semibold leading-relaxed">레퍼런스 입력</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">0 / 30장</p></div>
      <div class="flex flex-wrap items-center gap-2"><XButton as="a" href="#screen-19" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">+ @Image1</XButton></div>
      <div class="flex flex-wrap items-center gap-2"><XReferenceSlot label="@Image2" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image3" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image4" hint="이미지 넣기" class="w-[124px]" /></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed font-semibold">필수</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="mt-4 shrink-0 text-(length:--x-text-base) font-semibold leading-relaxed">프롬프트</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">13px</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">초안</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">480p<Lock :size="13" aria-hidden="true" class="shrink-0" /></XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">16:9 ▾</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">길이 ▾</XButton>
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Volume2 :size="15" aria-hidden="true" class="shrink-0" />소리 켬</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-19" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">추가하러 가기 →</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프롬프트로 가기 →</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 프롬프트가 비어 있어요. 만들 장면을 적으면 생성할 수 있어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✓ 초안 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-14" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">길이 고르기 →</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">✕ 길이를 골라 주세요. 고르면 예상 차감이 보여요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-14" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">5초 추천</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">초안 · 480p · 길이를 고르면 예상 차감이 보여요</p></div>
      <XButton as="a" href="#screen-14" class="h-12 w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold">길이를 골라 주세요</XButton>
      <div class="flex w-full shrink-0 flex-col gap-2"><CommunityShareButton device="pc" wide /><span class="w-full text-left text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">1080p 최종은 결과 카드에서 따로 · 크레딧 확인 중</span></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-16" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Bell :size="14" aria-hidden="true" class="shrink-0" />끝나면 알림</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">개인 지갑 잔액 <XCreditBadge variant="amount" /></p></div>
    </div>
  </div>
  </div>

</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
