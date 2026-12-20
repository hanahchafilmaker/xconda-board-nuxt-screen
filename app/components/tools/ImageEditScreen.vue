<!-- 이미지 결과 편집 — 11 PC/태블릿 · mo-26 모바일
     생성 도구 공통 틀(tools/ToolScreenShell.vue)이 device prop으로 이 본문을 고른다.
     레퍼런스 패널·프롬프트 입력·옵션·결과 영역 본문은 기기별 원문 그대로 보존했고,
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { computed, ref } from 'vue'
import { sampleOcrInk } from '~/data/image-edit-sample'
import { Check, Pencil, Plus, Star, Bell, Compass, Copy, Globe, Import, PenLine, RotateCcw, Trash2, Eye, EyeOff } from '@lucide/vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// ── pc-11 (pc) ──
const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const sidebarCollapsed = ref(false)

// ── mo-26 (mo) ──
const copyText = (t) => { navigator.clipboard?.writeText(t) }
// 레이어 표시 토글 (눈 아이콘). 표시=Eye 노랑, 숨김=EyeOff 흐리게.
const layerRows = ref([
  '웹사이트 · 레이어 12 · PNG · OCR', '전화번호 · 레이어 11 · PNG · OCR',
  '소셜 미디어 · 레이어 10 · PNG · OCR', '이메일 주소 · 레이어 9 · PNG · OCR',
  '화살표 · 레이어 8 · PNG', '수신자 · 레이어 7 · PNG · OCR',
  '발표자 · 레이어 6 · PNG · OCR', '부제목 · 레이어 5 · PNG · OCR',
  '시계탑 · 레이어 4 · PNG', '메인 제목 · 레이어 3 · PNG · OCR',
  '날짜 · 레이어 2 · PNG · OCR', '브랜드 로고 · 레이어 1 · PNG',
  '베이스 배경 · 베이스 · PNG',
].map((name) => ({ name, visible: true })))
// F10: PC 편집 — 선택한 레이어·편집 종류의 도구만 보인다
const pcLayer = ref(0)
const pcEditMode = ref('basic')
const pcEditModes = [
  { value: 'basic', label: '기본 편집' },
  { value: 'color', label: '필터·색' },
  { value: 'ai', label: 'AI 편집' },
]
const pcAiTools = computed(() => [
  ...(layerRows.value[pcLayer.value].name.includes('OCR') ? ['글자 고치기'] : []),
  '바깥 늘리기', '업스케일', '배경 지우기', '디테일 보정', '조명 바꾸기', '앵글 바꾸기',
])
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
    <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-(length:--x-text-sm) text-(--x-text)">J</div></a>
  </XHeader>
  <div class="flex" style="height:830px">
  <XSideNav v-show="!sidebarCollapsed" />
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-(length:--x-text-sm) text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="flex min-h-0 flex-1 gap-1 px-6 pt-6 pb-4">
    <div class="flex w-[520px] shrink-0 flex-col gap-2 overflow-y-auto pr-1">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-24" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">만들기 / 이미지 생성</p><p class="shrink-0 text-xs leading-relaxed">thank-you-poster.png · 1K · 최대 출력 15장 · 텍스트 인식 켜짐 · 프롬프트 없음 · [입력 설정으로]</p></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-(length:--x-text-2xl) font-bold leading-tight tracking-[-0.02em]">이미지 생성</h2></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-(length:--x-text-xl) font-semibold leading-tight">레이어 분해 완료</h2></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모델</p></div>
      <p class="w-full text-xs leading-relaxed">전체 합성 · 선택 레이어 · 원본 · ✓ 선택 영역</p>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 min-w-0 max-w-full shrink justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><span class="min-w-0 truncate">Seedream 5.5 · 4K UHD까지 · 참조 이미지 10장 · 레이어 분리 · New</span></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 이미지 최대 10장</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">· 1K~4K UHD</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">· 레이어 분리</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-19" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">참조 이미지</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">0 / 10장</p></div>
      <div class="flex flex-wrap items-center gap-2"><XReferenceSlot label="@Image1" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image2" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image3" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image4" hint="이미지 넣기" class="w-[124px]" /></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. 정적 PNG·JPE</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이번만 쓰기</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트에도 저장</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">컴퓨터에서 올린 그림은</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p></div>
      <p class="w-full text-sm leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p>
      <p class="w-full text-xs leading-relaxed">1366 × 768 · 전체 합성 · 13 / 13 표시 중</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">메인 제목 · 텍스트 · [선택 PNG ↓] 1467x715 px · PNG · 투명 배경 인식된 텍스트 [복사] THANK YOU Arial · {{ sampleOcrInk }} · 굵게 인식된 글꼴·스타일은 유사값입니다.</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">695 / 32,000</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">16:9 ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">2K ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경: 자동 ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1장 ▾</XButton>
        
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
      <XButton as="a" href="#screen-35" class="h-12 w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold">생성 · 1장 크레딧 확인 중</XButton>
      <div class="flex w-full shrink-0 flex-col gap-2"><CommunityShareButton device="pc" wide /><span class="w-full text-left text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><Bell :size="14" aria-hidden="true" class="shrink-0 mr-1" />끝나면 알림</span></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">개인 지갑 잔액 <XCreditBadge variant="amount" /></p></div>
    </div>
    <div class="w-[10px] shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>
    <div class="flex w-[638px] shrink-0 flex-col gap-3 overflow-y-auto pr-1">
      <img src="~/assets/img/1208/dc2a47acb66531c78e3400c39895132d33ea5a39.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      </div>
      <!-- F10: 레이어 편집 — 레이어 목록 1개 + 모드(기본/필터·색/AI) 중 고른 것만, 선택한 레이어 도구만 표시 -->
      <section class="ie-layers" aria-label="레이어 편집">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="x-h3 flex items-baseline gap-2"><span>레이어 {{ layerRows.length }}</span><span class="x-aux font-normal">베이스 1 + 레이어 {{ layerRows.length - 1 }}</span></h2>
          <div class="flex gap-2">
            <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">텍스트 정보 받기</XButton>
            <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 PNG ↓</XButton>
          </div>
        </div>
        <div class="ie-layer-list" role="listbox" aria-label="레이어 선택">
          <button v-for="(row, i) in layerRows" :key="row.name" type="button" role="option" :aria-selected="pcLayer === i" class="ie-layer-row" :class="{ 'is-active': pcLayer === i, 'is-hidden': !row.visible }" @click="pcLayer = i">
            <span class="min-w-0 flex-1 truncate">{{ row.name }}</span>
            <EyeOff v-if="!row.visible" :size="15" aria-label="숨김" />
          </button>
        </div>
        <SegmentControl v-model="pcEditMode" :options="pcEditModes" aria-label="편집 종류" size="sm" />
        <p class="x-aux flex flex-wrap gap-x-2"><span class="font-semibold text-(--x-text-2)">{{ layerRows[pcLayer].name }}</span><span>{{ pcEditMode === 'basic' ? '바로 적용 · 크레딧 없음' : '크레딧은 옵션을 고르면 표시돼요' }}</span></p>
        <div class="flex flex-wrap gap-2">
          <template v-if="pcEditMode === 'basic'">
            <XButton variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" :aria-pressed="!layerRows[pcLayer].visible" @click="layerRows[pcLayer].visible = !layerRows[pcLayer].visible"><Eye v-if="layerRows[pcLayer].visible" :size="15" aria-hidden="true" /><EyeOff v-else :size="15" aria-hidden="true" />{{ layerRows[pcLayer].visible ? '숨기기' : '보이기' }}</XButton>
            <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">자르기·회전</XButton>
            <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">밝기</XButton>
          </template>
          <template v-else-if="pcEditMode === 'color'">
            <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">필터</XButton>
            <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">색 보정</XButton>
          </template>
          <template v-else>
            <XButton v-for="tool in pcAiTools" :key="tool" as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">{{ tool }}</XButton>
          </template>
        </div>
      </section>
      <p class="x-h3 mt-2">생성 기록 · 7개</p>
      <img src="~/assets/img/1208/06ff73056ba8fc50521c60223ba914608b0dacf9.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">회색 카드와 폰</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">31자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">오늘 10:05 시작 · 12초</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">9:16</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <details class="ie-card-more"><summary>작업 더보기</summary><div class="ie-card-more-body">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed"><RotateCcw :size="15" aria-hidden="true" class="shrink-0 mr-1" />다시 실행</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed"><Copy :size="15" aria-hidden="true" class="shrink-0 mr-1" />프롬프트 복사</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
      </div></details>
      <img src="~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:337px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="선택" title="선택"><Check :size="10" /></XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">집 앞 정면 2K</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">GPT Image 2.5 Flare</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">397자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:41 시작 · 10초</p></div>
      <div class="flex flex-wrap items-center gap-2"></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">Photorealistic exterior photograph, 16:9, eye leve</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <details class="ie-card-more"><summary>작업 더보기</summary><div class="ie-card-more-body">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
      </div></details>
      <img src="~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:337px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="선택" title="선택"><Check :size="10" /></XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">차 실내 전체</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Nano Banana Pro</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">445자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:42 시작 · 11초</p></div>
      <p class="w-full text-sm leading-relaxed">Photorealistic car interior, 16:9, 24 mm lens, see</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">. Beige leather seats, black dashboard, steering w</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">, in the same morning light. No people, no text.</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <details class="ie-card-more"><summary>작업 더보기</summary><div class="ie-card-more-body">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
      </div></details>
      <img src="~/assets/img/1208/fc44887f3f7f72a7e5000ec52a9d48ee639ef132.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="선택" title="선택"><Check :size="10" /></XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">아기 카시트·쪽쪽이</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">331자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 10:43 시작 · 12초</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">Photorealistic close-up, 4:3, 50 mm lens. The grey</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">, shot from the open rear door. A light-blue pacif</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">4:3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <details class="ie-card-more"><summary>작업 더보기</summary><div class="ie-card-more-body">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
      </div></details>
      <img src="~/assets/img/1208/f060d766a83cfa2d69749870a50667608bb4fdb3.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:337px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 2장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">배너 배경(가로)</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">695자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:41 시작 · 8초</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">2장</p></div>
      <details class="ie-card-more"><summary>작업 더보기</summary><div class="ie-card-more-body">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
      </div></details>
      <img src="~/assets/img/1208/eee1cab2182107935c4b3071fdbb618aa7a7c7f1.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">배너 배경(세로)</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">363자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:42 시작 · 9초</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Same scene as</p><p class="shrink-0 text-sm leading-relaxed">, recomposed as a vertical 9:16 mobile banner. Kee</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">. The model is centred and fills the lower half; t</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">9:16</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <details class="ie-card-more"><summary>작업 더보기</summary><div class="ie-card-more-body">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed"><RotateCcw :size="15" aria-hidden="true" class="shrink-0 mr-1" />다시 실행</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed"><Copy :size="15" aria-hidden="true" class="shrink-0 mr-1" />프롬프트 복사</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
      </div></details>
    </div>
  </div>
  </div>

</template>

<style scoped>
/* F10: 레이어 편집 패널 — 목록은 스크롤, 도구는 선택한 레이어·편집 종류만 */
.ie-layers { display: flex; flex-direction: column; gap: 12px; padding: 16px; border: 1px solid var(--x-border); border-radius: var(--x-radius-lg, 12px); background: var(--x-card-muted); }
.ie-layer-list { display: flex; flex-direction: column; max-height: 220px; overflow-y: auto; border: 1px solid var(--x-border); border-radius: var(--x-radius-md, 8px); }
.ie-layer-row { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 12px; border: 0; border-bottom: 1px solid var(--x-border); background: transparent; color: var(--x-text-2); font-size: var(--x-text-sm); text-align: left; cursor: pointer; }
.ie-layer-row:last-child { border-bottom: 0; }
.ie-layer-row:hover { background: var(--x-hover); color: var(--x-text); }
.ie-layer-row.is-active { background: color-mix(in srgb, var(--x-brand) 12%, transparent); color: var(--x-brand); font-weight: 700; }
.ie-layer-row.is-hidden span { text-decoration: line-through; opacity: .6; }
.ie-layer-row:focus-visible { outline: 2px solid var(--x-brand); outline-offset: -2px; }
.ie-card-more { border-top: 1px solid var(--x-border); padding-top: 8px; }
.ie-card-more > summary { display: inline-flex; align-items: center; min-height: 36px; cursor: pointer; color: var(--x-text-2); font-size: var(--x-text-sm); font-weight: 600; list-style: none; }
.ie-card-more > summary::-webkit-details-marker { display: none; }
.ie-card-more > summary::after { content: '▾'; margin-left: 6px; }
.ie-card-more[open] > summary::after { content: '▴'; }
.ie-card-more-body { display: flex; flex-direction: column; gap: 8px; padding-top: 8px; }
</style>
