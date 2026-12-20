<!-- 프로젝트 빈 상태 공통 화면 — 31·32·33 (모바일 mo-32·33·34), 상태는 state prop, 기기는 device prop -->
<script setup>
import { computed, ref } from 'vue'
import { Compass, Globe, Star } from '@lucide/vue'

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
const tab = ref(STATE_CFG[props.state].tab)
</script>

<template>
  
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
<XSideNav />
    <main class="x-page flex min-w-0 flex-1 flex-col">
      <div class="x-page-head">
        <p class="x-eyebrow">홈 / 프로젝트</p>
        <h1 class="x-h1">프로젝트</h1>
        <p class="x-subtitle">{{ cfg.subtitle }}</p>
      </div>
<div class="flex flex-wrap items-center gap-1.5">
      <XButton as="a" :href="cfg.historyHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">생성 기록 {{ cfg.historyCount }}</XButton>
      <span class="h-[25px] w-px shrink-0 bg-(--x-border)"></span>
      <span class="shrink-0 whitespace-nowrap text-(length:--x-text-xs) text-(--x-text-3)">에셋</span>
      <XButton as="a" :href="cfg.assetHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">전체 {{ cfg.counts.all }}</XButton>
      <XButton as="a" :href="cfg.assetHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">인물 {{ cfg.counts.person }}</XButton>
      <XButton as="a" :href="cfg.assetHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">배경 {{ cfg.counts.bg }}</XButton>
      <XButton as="a" :href="cfg.assetHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">소품 {{ cfg.counts.prop }}</XButton>
      <XButton as="a" :href="cfg.assetHref" variant="outline" class="h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-4 text-(length:--x-text-sm)">영상 {{ cfg.counts.video }}</XButton>
      <XButton as="a" href="#screen-24" variant="outline" class="ml-auto h-10 bg-white/[0.03] font-medium text-(--x-text) hover:bg-white/[0.06] shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm)">▶ 사용법 따라 하기</XButton>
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
