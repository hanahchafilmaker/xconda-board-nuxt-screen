<!-- 프로젝트 빈 상태 공통 화면 — 31·32·33 (모바일 mo-32·33·34), 상태는 state prop, 기기는 device prop -->
<script setup>
import { computed, ref } from 'vue'
import { Clapperboard, Compass, Ellipsis, Folder, Globe, House, Image as ImageIcon, Menu, Star } from '@lucide/vue'

// 프로젝트 빈 상태 공통 화면 (31 첫 생성 기록 없음 · 32 에셋 검색 결과 없음 · 33 불러오기 실패).
// 모바일 대응: mo-32(31) · mo-33(32) · mo-34(33). 기기별 레이아웃·하단 내비는 device 분기로 보존하고,
// 상태별 문구·개수·링크는 아래 STATE_CFG 한 곳에서 관리한다.
const props = defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
  state: { type: String, required: true }, // 'empty' | 'asset-empty' | 'load-failed'
})

const STATE_CFG = {
  empty: {
    projectCount: 0,
    historyCount: '0',
    counts: { all: 0, person: 0, bg: 0, prop: 0, video: 0 },
    subtitle: '만든 결과가 날짜별로 모여요. 다시 로그인해도 그대로 있어요.',
    heading: '아직 생성 기록이 없어요',
    desc: '이미지나 영상을 만들면 결과가 여기에 자동으로 모여요.',
    ctaLabel: '스튜디오로 가기',
    selfHref: { pc: '#screen-31', ta: '#screen-ta-31' },
    historyHref: '#screen-31',
    assetHref: '#screen-19',
    ctaHref: { pc: '#screen-06', ta: '#screen-ta-06', mo: '#mo-06' },
    pcEmptyClass: 'mt-8 flex h-[334px] flex-col items-center justify-center text-center',
    pcCtaClass: 'mt-4 h-[38px] whitespace-nowrap',
    tab: 'history',
    historyTabVariant: 'primary',
    assetTabVariant: 'ghost',
    moChipsClass: 'mb-5 flex flex-wrap gap-1.5',
    moEyebrow: '생성 기록 없음',
    moHeadingClass: 'text-(length:--x-text-sm) font-bold',
    moCtaVariant: 'primary',
    moCtaClass: 'h-[46.5px] w-full justify-center whitespace-nowrap font-bold',
  },
  'asset-empty': {
    projectCount: 29,
    historyCount: '14',
    counts: { all: 29, person: 11, bg: 11, prop: 5, video: 2 },
    subtitle: '한 번 올린 인물·배경·소품을 모든 도구에서 다시 씁니다. 어디서 올려도 여기 한 곳에 모',
    subtitleMo: '한 번 올린 인물·배경·소품을 모든 도구에서 다시 씁니다. 어디서 올려도 여기 한 곳에 모…',
    heading: '‘야경’에 맞는 에셋이 없어요',
    desc: '다른 이름으로 검색하거나 검색어를 지워 전체 에셋을 다시 보세요.',
    ctaLabel: '검색어 지우기',
    selfHref: { pc: '#screen-32', ta: '#screen-ta-32' },
    historyHref: '#screen-18',
    assetHref: '#screen-32',
    ctaHref: { pc: '#screen-19', ta: '#screen-ta-32', mo: '#mo-32' },
    pcEmptyClass: 'mt-6 flex h-[334px] flex-col items-center justify-center text-center',
    pcCtaClass: 'mt-4 h-[40px] whitespace-nowrap',
    tab: 'asset',
    historyTabVariant: 'ghost',
    assetTabVariant: 'primary',
    moChipsClass: 'mb-3 flex flex-wrap gap-1.5',
    moEyebrow: '에셋 검색 결과 없음',
    moHeadingClass: 'text-(length:--x-text-sm) font-bold',
    moCtaVariant: 'outline',
    moCtaClass: 'h-[41px] w-full justify-center whitespace-nowrap bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover)',
  },
  'load-failed': {
    projectCount: 29,
    historyCount: '–',
    counts: { all: 29, person: 11, bg: 11, prop: 5, video: 2 },
    subtitle: '만든 결과가 날짜별로 모여요. 다시 로그인해도 그대로 있어요.',
    heading: '생성 기록을 불러오지 못했어요',
    desc: '연결 상태를 확인한 뒤 다시 시도해 주세요.',
    ctaLabel: '다시 불러오기',
    selfHref: { pc: '#screen-33', ta: '#screen-ta-33' },
    historyHref: '#screen-33',
    assetHref: '#screen-19',
    ctaHref: { pc: '#screen-18', ta: '#screen-ta-33', mo: '#mo-33' },
    pcEmptyClass: 'mt-8 flex h-[334px] flex-col items-center justify-center text-center',
    pcCtaClass: 'mt-4 h-[38px] whitespace-nowrap',
    tab: 'history',
    historyTabVariant: 'primary',
    assetTabVariant: 'ghost',
    moChipsClass: 'mb-5 flex flex-wrap gap-1.5',
    moEyebrow: '생성 기록 불러오기 실패',
    moHeadingClass: 'text-(length:--x-text-sm) font-bold text-(--x-error)',
    moCtaVariant: 'primary',
    moCtaClass: 'h-[46.5px] w-full justify-center whitespace-nowrap font-bold',
  },
}

const cfg = computed(() => {
  const c = STATE_CFG[props.state]
  return {
    ...c,
    subtitle: props.device === 'mo' && c.subtitleMo ? c.subtitleMo : c.subtitle,
    selfHref: c.selfHref[props.device],
    ctaHref: c.ctaHref[props.device],
  }
})

// 태블릿 상단 메뉴 / 모바일 탭 / 태블릿 에셋 필터 (원본 화면별 초기값 그대로)
const showNav = ref(true)
const assetFilter = ref('all')
const tab = ref(STATE_CFG[props.state].tab)
</script>

<template>
  <template v-if="device === 'pc'">
<XHeader device="pc" class="h-16 shrink-0 gap-2">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <XButton as="a" href="#screen-06" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-10" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-13" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">영상 ▾</XButton>
    <a href="#screen-17" class="contents"><span class="shrink-0 whitespace-nowrap px-1 text-xs text-(--x-text)">오디오</span></a>
    <a href="#screen-22" class="contents"><span class="shrink-0 whitespace-nowrap px-1 text-xs text-(--x-text)">커뮤니티</span></a>
    
    <div class="ml-auto flex shrink-0 items-center gap-2">
      <div class="flex shrink-0 items-center gap-2">
      <a href="#screen-45" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</span></a>
      <a href="#screen-20" class="contents"><span class="whitespace-nowrap text-(length:--x-text-xs) text-(--x-text)">요금</span></a>
      <a href="#screen-43" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</span></a>
    <a href="#screen-46" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</span></a>
      </div>
      <XButton as="a" href="#screen-04" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
      <XButton as="a" :href="cfg.selfHref" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
      <XButton as="a" href="#screen-18" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">프로젝트 {{ cfg.projectCount }}</XButton>
      <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">새 소식</XButton>
      <a href="#screen-20" class="contents"><span class="whitespace-nowrap text-sm text-(--x-text)"><XCreditBadge /></span></a>
      <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</span></a>
    </div>
  </XHeader>
  <div class="flex h-[830px]">
<aside class="flex w-[206px] shrink-0 flex-col gap-0.5 overflow-hidden border-r border-(--x-border) bg-(--x-panel) px-2.5 py-2.5">
    <span class="px-2 pt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</span>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">홈</span>
    <XButton as="a" href="#screen-03" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">홈</XButton>
    <XButton as="a" href="#screen-18" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border bg-white/[0.03]">프로젝트<span class="ml-auto text-xs text-(--x-text-3)">{{ cfg.projectCount }}</span></XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</span>
    <XButton as="a" href="#screen-06" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">어떻게 시작할까요?</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</span>
    <XButton as="a" href="#screen-09" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">Turn</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">보드</span>
    <XButton as="a" href="#screen-41" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">Flex Board</XButton>
    <XButton as="a" href="#screen-42" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">Blocking Board</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">이미지</span>
    <XButton as="a" href="#screen-10" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">이미지 생성</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">배경 지우기</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">옷 바꾸기</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">영상</span>
    <XButton as="a" href="#screen-13" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">영상 생성</XButton>
    <XButton as="a" href="#screen-16" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">립싱크</XButton>
    <span class="px-2 pt-2 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</span>
    <XButton as="a" href="#screen-17" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">커뮤니티</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">전체 도구 보기</XButton>
    <div class="mt-auto pt-2">
    <XButton as="a" :href="cfg.selfHref" variant="ghost" class="h-10 font-medium text-(--x-text) hover:bg-white/[0.06] w-full justify-start text-(length:--x-text-sm) border">« 메뉴 접기</XButton>
    </div>
  </aside>
    <main class="flex min-w-0 flex-1 flex-col px-6 pt-6">
      <div class="flex items-center gap-3">
        <span class="whitespace-nowrap text-(length:--x-text-xs) text-(--x-text-3)">홈 / 프로젝트</span>
        <XButton as="a" href="#screen-24" variant="outline" class="h-8 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">▶ 사용법 따라 하기</XButton>
      </div>
      <h1 class="mt-2 text-(length:--x-text-xl) font-medium text-(--x-text)">프로젝트</h1>
      <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">{{ cfg.subtitle }}</p>
<div class="mt-4 flex flex-wrap items-center gap-1.5">
      <XButton as="a" :href="cfg.historyHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">생성 기록 {{ cfg.historyCount }}</XButton>
      <span class="h-[25px] w-px shrink-0 bg-(--x-border)"></span>
      <span class="shrink-0 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text-3)">에셋</span>
      <XButton as="a" :href="cfg.assetHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">전체 {{ cfg.counts.all }}</XButton>
      <XButton as="a" :href="cfg.assetHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">인물 {{ cfg.counts.person }}</XButton>
      <XButton as="a" :href="cfg.assetHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">배경 {{ cfg.counts.bg }}</XButton>
      <XButton as="a" :href="cfg.assetHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">소품 {{ cfg.counts.prop }}</XButton>
      <XButton as="a" :href="cfg.assetHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">영상 {{ cfg.counts.video }}</XButton>
    </div>
    <div v-if="state === 'asset-empty'" class="flex items-center gap-2.5 pt-4">
      <XButton as="a" href="#screen-32" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] w-[150px] shrink-0 justify-start whitespace-nowrap px-3 text-(length:--x-text-sm)">전체</XButton>
      <XInput aria-label="에셋 검색" value="야경" readonly class="h-[39px] w-[162px] shrink-0 border-(--x-border) bg-(--x-card) text-xs text-(--x-text)" />
      <XButton as="a" href="#screen-32" variant="outline" class="h-11 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)"><Star :size="15" aria-hidden="true" class="shrink-0" />즐겨찾기만</XButton>
      <span class="ml-auto whitespace-nowrap text-(length:--x-text-xs) text-(--x-text-3)">썸네일</span>
    </div>
      <div :class="cfg.pcEmptyClass">
        <!-- Figma 상태 아이콘 44×44 자리 -->
        <div class="h-11 w-11 shrink-0"></div>
        <p class="mt-4 text-(length:--x-text-xl) text-(--x-text)">{{ cfg.heading }}</p>
        <p class="mt-2 text-(length:--x-text-sm) text-(--x-text-3)">{{ cfg.desc }}</p>
        <XButton as="a" :href="cfg.ctaHref" :class="cfg.pcCtaClass">{{ cfg.ctaLabel }}</XButton>
      </div>
    </main>
  </div>
  </template>
  <template v-else-if="device === 'ta'">
<XHeader device="ta" class="h-[56px] shrink-0 gap-2 px-8"><details class="relative shrink-0"><summary class="flex h-9 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)"><Menu :size="15" /></summary><div class="absolute left-0 top-[46px] z-20 w-[430px] rounded-lg border border-(--x-border) bg-(--x-card) p-3 shadow-xl"><p class="px-1 pb-2 text-(length:--x-text-xs) text-(--x-text-3)">상단 메뉴</p><div class="flex flex-wrap gap-1.5"><XButton as="a" href="#screen-ta-06" variant="outline" class="h-8 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">스튜디오 ▾</XButton><XButton as="a" href="#screen-ta-10" variant="outline" class="h-8 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">이미지 ▾</XButton><XButton as="a" href="#screen-ta-13" variant="outline" class="h-8 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">영상 ▾</XButton><a href="#screen-ta-17" class="contents"><span class="shrink-0 whitespace-nowrap px-2 py-1.5 text-xs text-(--x-text)">오디오</span></a><a href="#screen-ta-22" class="contents"><span class="shrink-0 whitespace-nowrap px-2 py-1.5 text-xs text-(--x-text)">커뮤니티</span></a></div><div class="mt-3 grid grid-cols-3 gap-1.5 border-t border-(--x-border) pt-3"><a href="#screen-ta-45" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">Workspace</span></a><a href="https://hub.xconda.ai" target="_blank" rel="noopener" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">Hub</span></a><a href="#screen-ta-20" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">요금</span></a><a href="#screen-ta-43" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">MCP</span></a>
    <a href="#screen-ta-46" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">이용 신청</span></a><XButton as="a" href="#screen-ta-04" variant="outline" class="h-9 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</XButton><a :href="cfg.selfHref" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0 mr-1" />KO</span></a><a href="#screen-ta-18" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">프로젝트 {{ cfg.projectCount }}</span></a><a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)">새 소식</span></a><a href="#screen-ta-20" class="contents"><span class="whitespace-nowrap rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center text-xs text-(--x-text)"><XCreditBadge /></span></a></div></div></details><a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a><span class="flex-1"></span><a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-sm text-(--x-text)"><XCreditBadge /></span></a><a href="#screen-ta-05" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</span></a></XHeader>
<nav v-show="showNav" class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-8 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</p><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">홈</p><XButton as="a" href="#screen-ta-03" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">홈</XButton><a href="#screen-ta-18" class="contents"><div class="flex items-center rounded-lg border border-(--x-border) bg-(--x-card) px-2 py-1.5"><span class="px-2 text-(length:--x-text-xs)">프로젝트</span><span class="text-(length:--x-text-xs) text-(--x-text)">{{ cfg.projectCount }}</span></div></a><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p><XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">어떻게 시작할까요?</XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p><XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">보드</p><XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board</XButton><XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p><XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 생성</XButton><XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 업스케일</XButton><XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton><XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">옷 바꾸기</XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">영상</p><XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 생성</XButton><XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">립싱크</XButton><p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p><XButton as="a" href="#screen-ta-17" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton><XButton as="a" href="#screen-ta-22" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton><XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기</XButton><XButton @click="showNav = !showNav" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-3)">« 메뉴 접기</XButton><span aria-hidden="true" class="w-4 shrink-0" /></nav>
<main class="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto px-8 pb-8 pt-4">
<div class="flex items-center gap-3"><span class="whitespace-nowrap text-(length:--x-text-xs) text-(--x-text-3)">홈 / 프로젝트</span><XButton as="a" href="#screen-ta-24" variant="outline" class="h-8 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">▶ 사용법 따라 하기</XButton></div><h1 class="mt-3 text-(length:--x-text-xl) font-medium text-(--x-text)">프로젝트</h1><p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">{{ cfg.subtitle }}</p><div class="mt-2 flex flex-wrap items-center gap-2"><XButton as="a" :href="cfg.selfHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">생성 기록 {{ cfg.historyCount }}</XButton><span class="shrink-0 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text-3)">에셋</span><XButton as="a" :href="cfg.selfHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">전체 {{ cfg.counts.all }}</XButton><XButton as="a" :href="cfg.selfHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">인물 {{ cfg.counts.person }}</XButton><XButton as="a" :href="cfg.selfHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">배경 {{ cfg.counts.bg }}</XButton><XButton as="a" :href="cfg.selfHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">소품 {{ cfg.counts.prop }}</XButton><XButton as="a" :href="cfg.selfHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">영상 {{ cfg.counts.video }}</XButton></div><div v-if="state === 'asset-empty'" class="mt-2 flex flex-wrap items-center gap-2"><XButton @click="assetFilter = 'all'" :class="{ 'border-(--x-brand) bg-(--x-brand)/10': assetFilter === 'all' }" variant="outline" class="h-9 h-10 w-[150px] shrink-0 justify-start whitespace-nowrap border-(--x-border) bg-white/[0.03] px-3 font-medium text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) text-(length:--x-text-sm)">전체</XButton><XInput aria-label="에셋 검색" value="야경" readonly class="h-10 w-[160px] shrink-0 border-(--x-border) bg-(--x-card) text-xs text-(--x-text)" /><XButton @click="assetFilter = 'fav'" :class="{ 'border-(--x-brand) bg-(--x-brand)/10': assetFilter === 'fav' }" variant="outline" class="h-11 h-10 shrink-0 whitespace-nowrap border-(--x-border) bg-white/[0.03] px-3 font-medium text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) text-(length:--x-text-sm)"><Star :size="15" aria-hidden="true" class="shrink-0" />즐겨찾기만</XButton><span class="ml-auto whitespace-nowrap text-(length:--x-text-xs) text-(--x-text-3)">썸네일</span></div><div class="flex flex-1 flex-col items-center justify-center gap-3 py-16 text-center"><p class="text-(length:--x-text-xl) text-(--x-text)">{{ cfg.heading }}</p><p class="text-(length:--x-text-sm) text-(--x-text-3)">{{ cfg.desc }}</p><XButton as="a" :href="cfg.ctaHref" class="h-11 mt-2 whitespace-nowrap">{{ cfg.ctaLabel }}</XButton></div>
</main>
  </template>
  <template v-else>
<div class="mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="gap-2 px-3.5 py-3">
<XButton as="a" href="#mo-03" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 px-0 text-(length:--x-text-xl) text-(--x-text) hover:bg-transparent">‹</XButton>
<strong class="whitespace-nowrap text-(length:--x-text-sm)">프로젝트</strong>
<span class="flex-1" />
<XButton as="a" href="#mo-04" variant="outline" aria-label="메뉴" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><Menu :size="15" /></XButton>
<a href="#mo-20" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-(length:--x-text-sm)"><strong><XCreditBadge /></strong> <span class="text-(--x-text-2)">크레딧</span></span></a>
</XHeader>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="16" aria-hidden="true" class="shrink-0 mr-1" />메뉴 찾기</summary>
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
<p class="text-(length:--x-text-sm) text-(--x-text-3)">홈 / 프로젝트</p>
<p class="mt-2 text-(length:--x-text-sm) font-medium text-(--x-brand)">▶ 사용법 따라 하기</p>
<h1 class="mb-1.5 mt-3 text-(length:--x-text-xl) font-extrabold tracking-[-0.3px]">프로젝트</h1>
<p class="mb-4 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">{{ cfg.subtitle }}</p>
<div role="tablist" aria-label="프로젝트 보기" class="mb-3 flex gap-1 rounded-xl border border-(--x-border) bg-(--x-card-muted) p-1">
<XButton @click="tab = 'history'" :variant="cfg.historyTabVariant" role="tab" :aria-selected="tab === 'history'" :class="tab === 'history' ? 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) font-bold hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">생성 기록 {{ cfg.historyCount }}</XButton>
<XButton @click="tab = 'asset'" :variant="cfg.assetTabVariant" role="tab" :aria-selected="tab === 'asset'" :class="tab === 'asset' ? 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) font-bold hover:bg-(--x-brand)/90' : 'h-10 flex-1 whitespace-nowrap px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-(--x-elevated) hover:text-(--x-text-2)'">에셋</XButton>
</div>
<div :class="cfg.moChipsClass">
<XChip class="border-(--x-brand) bg-(--x-brand)/10 px-3 py-1.5 text-(length:--x-text-xs) text-(--x-text)">전체 {{ cfg.counts.all }}</XChip>
<XChip class="px-3 py-1.5 text-(length:--x-text-xs) text-(--x-text-3)">인물 {{ cfg.counts.person }}</XChip>
<XChip class="px-3 py-1.5 text-(length:--x-text-xs) text-(--x-text-3)">배경 {{ cfg.counts.bg }}</XChip>
<XChip class="px-3 py-1.5 text-(length:--x-text-xs) text-(--x-text-3)">소품 {{ cfg.counts.prop }}</XChip>
<XChip class="px-3 py-1.5 text-(length:--x-text-xs) text-(--x-text-3)">영상 {{ cfg.counts.video }}</XChip>
</div>
<template v-if="state === 'asset-empty'">
<XInput value="야경" readonly aria-label="에셋 검색" class="mb-3 h-11 rounded-xl border-(--x-border) bg-(--x-elevated) text-sm text-(--x-text) placeholder:text-(--x-text-3)" />
<div class="mb-5 flex flex-wrap gap-1.5">
<a href="#mo-32" class="contents"><XChip class="border-(--x-brand) bg-(--x-brand)/10 px-3 py-1.5 text-(length:--x-text-xs) text-(--x-text)">전체</XChip></a>
<a href="#mo-32" class="contents"><span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-card-muted) px-3 py-1.5 text-(length:--x-text-xs) text-(--x-text-3)"><Star :size="15" aria-hidden="true" class="shrink-0 mr-1" />즐겨찾기만</span></a>
<a href="#mo-32" class="contents"><XChip class="px-3 py-1.5 text-(length:--x-text-xs) text-(--x-text-3)">썸네일</XChip></a>
</div>
</template>
<XCard class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 text-center shadow-none">
<div class="img-ph mx-auto mb-4 h-[120px] w-full">{{ cfg.moEyebrow }}</div>
<p :class="cfg.moHeadingClass">{{ cfg.heading }}</p>
<p class="mb-4 mt-1.5 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">{{ cfg.desc }}</p>
<XButton as="a" :href="cfg.ctaHref" :variant="cfg.moCtaVariant" :class="cfg.moCtaClass">{{ cfg.ctaLabel }}</XButton>
</XCard>
</main>
<nav aria-label="하단 메뉴" class="mt-auto flex border-t border-(--x-border) bg-(--x-bg) px-0.5 pb-2 pt-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><House :size="18" /></span>스튜디오</XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><ImageIcon :size="18" /></span>이미지</XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Clapperboard :size="18" /></span>영상</XButton>
<XButton as="a" href="#mo-18" variant="ghost" aria-current="page" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-lg leading-none"><Folder :size="18" /></span>프로젝트</XButton>
<XButton as="a" href="#mo-05" variant="ghost" class="h-auto flex-1 flex-col gap-0.5 whitespace-nowrap px-1 py-1 text-(length:--x-text-sm) font-medium text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="text-lg leading-none"><Ellipsis :size="18" /></span>더보기</XButton>
</nav>
</div>
  </template>
</template>
