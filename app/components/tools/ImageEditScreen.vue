<!-- 이미지 결과 편집 — 11 PC/태블릿 · mo-26 모바일
     생성 도구 공통 틀(tools/ToolScreenShell.vue)이 device prop으로 이 본문을 고른다.
     레퍼런스 패널·프롬프트 입력·옵션·결과 영역 본문은 기기별 원문 그대로 보존했고,
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { ref } from 'vue'
import { sampleOcrInk } from '~/data/image-edit-sample'
import { Check, Pencil, Plus, Star, Bell, Compass, Copy, Globe, Import, PenLine, RotateCcw, Trash2, Menu, Ellipsis, Folder, House, Image as ImageIcon, Play, Eye, EyeOff } from '@lucide/vue'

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
</script>

<template>
  <template v-if="device === 'pc'">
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
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-12" variant="ghost" class="h-9 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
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
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">13px</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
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
      <p class="w-full text-(length:--x-text-xs) leading-relaxed">베이스 1 + 레이어 12 · [텍스트 정보 다운로드] · [전체 PNG 다운로드 ↓]</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">생성 기록 · 7개</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 크기</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Layers 13 · [전체 표시]</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">웹사이트 · 레이어 12 · PNG · OCR</p></div>
      <img src="~/assets/img/1208/dc2a47acb66531c78e3400c39895132d33ea5a39.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">전화번호 · 레이어 11 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">소셜 미디어 · 레이어 10 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">이메일 주소 · 레이어 9 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">화살표 · 레이어 8 · PNG</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">수신자 · 레이어 7 · PNG · OCR</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed font-semibold">카드와 폰 1인칭</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">발표자 · 레이어 6 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">부제목 · 레이어 5 · PNG · OCR</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">바로 적용</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">크레딧 없음</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">시계탑 · 레이어 4 · PNG</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">자르기·회전 무료</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">메인 제목 · 레이어 3 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">날짜 · 레이어 2 · PNG · OCR</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-12" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">밝기 무료</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">브랜드 로고 · 레이어 1 · PNG</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">베이스 배경 · 베이스 · PNG</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">필터</XButton>
        <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">색 보정</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">필터·색 보정 크레딧은 옵션을 고르면 표시돼요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">눈 아이콘으로 표시를 바꾸세요.</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">AI 편집</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">크레딧은 옵션을 고르면 표시</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">레이어 나누기 별도 개발</XButton>
        <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">글자 고치기</XButton>
        <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">바깥 늘리기</XButton>
        <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">업스케일</XButton>
        <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton>
        <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">디테일 보정</XButton>
        <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">조명 바꾸기</XButton>
        <XButton as="a" href="#screen-12" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">앵글 바꾸기</XButton>
      </div>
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
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">31자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">오늘 10:05 시작 · 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">9:16</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed"><RotateCcw :size="15" aria-hidden="true" class="shrink-0 mr-1" />다시 실행</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed"><Copy :size="15" aria-hidden="true" class="shrink-0 mr-1" />프롬프트 복사</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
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
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">Photorealistic exterior photograph, 16:9, eye leve</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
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
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Nano Banana Pro</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">445자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:42 시작 · 11초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Photorealistic car interior, 16:9, 24 mm lens, see</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">. Beige leather seats, black dashboard, steering w</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">, in the same morning light. No people, no text.</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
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
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">331자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 10:43 시작 · 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">Photorealistic close-up, 4:3, 50 mm lens. The grey</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">, shot from the open rear door. A light-blue pacif</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">4:3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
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
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">695자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:41 시작 · 8초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">2장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
        <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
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
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
        <XButton as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">363자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:42 시작 · 9초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Same scene as</p><p class="shrink-0 text-sm leading-relaxed">, recomposed as a vertical 9:16 mobile banner. Kee</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">. The model is centred and fills the lower half; t</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">9:16</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
        <XButton as="a" href="#screen-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed"><RotateCcw :size="15" aria-hidden="true" class="shrink-0 mr-1" />다시 실행</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed"><Copy :size="15" aria-hidden="true" class="shrink-0 mr-1" />프롬프트 복사</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2">
        <XButton as="a" href="#screen-10" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
        <XButton as="a" href="#screen-18" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      </div>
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
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">이미지 업스케일</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">배경 지우기</XButton>
        <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 w-full shrink-0 justify-start px-3 text-(length:--x-text-sm) font-medium text-(--x-text)">옷 바꾸기</XButton>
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
    <XButton as="a" href="#screen-ta-11" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 29</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="min-h-0 flex-1 overflow-y-auto px-8 py-4">
<div class="flex w-full flex-col gap-3">
    <div class="flex w-full flex-col gap-3">
      <XButton as="a" href="#screen-ta-24" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">만들기 / 이미지 생성</p><p class="shrink-0 text-xs leading-relaxed">thank-you-poster.png · 1K · 최대 출력 15장 · 텍스트 인식 켜짐 · 프롬프트 없음 · [입력 설정으로]</p></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-(length:--x-text-2xl) font-bold leading-tight tracking-[-0.02em]">이미지 생성</h2></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-(length:--x-text-xl) font-semibold leading-tight">레이어 분해 완료</h2></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">모델</p></div>
      <p class="w-full text-xs leading-relaxed">전체 합성 · 선택 레이어 · 원본 · ✓ 선택 영역</p>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 min-w-0 max-w-full shrink justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><span class="min-w-0 truncate">Seedream 5.5 · 4K UHD까지 · 참조 이미지 10장 · 레이어 분리 · New</span></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 이미지 최대 10장</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">· 1K~4K UHD</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) italic">· 레이어 분리</p></div>
      <XButton as="a" href="#screen-ta-19" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">참조 이미지</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">0 / 10장</p></div>
      <div class="flex flex-wrap items-center gap-2"><XReferenceSlot label="@Image1" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image2" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image3" hint="이미지 넣기" class="w-[124px]" /><XReferenceSlot label="@Image4" hint="이미지 넣기" class="w-[124px]" /></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. 정적 PNG·JPE</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이번만 쓰기</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트에도 저장</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">컴퓨터에서 올린 그림은</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">프롬프트</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">13px</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <p class="w-full text-sm leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p>
      <p class="w-full text-xs leading-relaxed">1366 × 768 · 전체 합성 · 13 / 13 표시 중</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">메인 제목 · 텍스트 · [선택 PNG ↓] 1467x715 px · PNG · 투명 배경 인식된 텍스트 [복사] THANK YOU Arial · {{ sampleOcrInk }} · 굵게 인식된 글꼴·스타일은 유사값입니다.</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">695 / 32,000</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">16:9 ▾</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">2K ▾</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경: 자동 ▾</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">1장 ▾</XButton>
      
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3) font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
      <XButton as="a" href="#screen-ta-35" class="h-9 w-full shrink-0 whitespace-nowrap text-(length:--x-text-sm) font-bold">생성 · 1장 크레딧 확인 중</XButton>
      <div class="flex w-full shrink-0 flex-col gap-2"><CommunityShareButton device="ta" wide /><span class="w-full text-left text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)"><Bell :size="14" aria-hidden="true" class="shrink-0 mr-1" />끝나면 알림</span></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">개인 지갑 잔액 <XCreditBadge variant="amount" /></p></div>
    </div>
    <div class="flex w-full flex-col gap-3">
      <p class="w-full text-(length:--x-text-xs) leading-relaxed">베이스 1 + 레이어 12 · [텍스트 정보 다운로드] · [전체 PNG 다운로드 ↓]</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">생성 기록 · 7개</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">레퍼런스 크기</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Layers 13 · [전체 표시]</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">웹사이트 · 레이어 12 · PNG · OCR</p></div>
      <img src="~/assets/img/1208/dc2a47acb66531c78e3400c39895132d33ea5a39.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">전화번호 · 레이어 11 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">소셜 미디어 · 레이어 10 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">이메일 주소 · 레이어 9 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">화살표 · 레이어 8 · PNG</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">수신자 · 레이어 7 · PNG · OCR</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed font-semibold">카드와 폰 1인칭</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">발표자 · 레이어 6 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">부제목 · 레이어 5 · PNG · OCR</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">바로 적용</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">크레딧 없음</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">시계탑 · 레이어 4 · PNG</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">자르기·회전 무료</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">메인 제목 · 레이어 3 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">날짜 · 레이어 2 · PNG · OCR</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">밝기 무료</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">브랜드 로고 · 레이어 1 · PNG</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">베이스 배경 · 베이스 · PNG</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">필터</XButton>
        <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">색 보정</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">필터·색 보정 크레딧은 옵션을 고르면 표시돼요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">눈 아이콘으로 표시를 바꾸세요.</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">AI 편집</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">크레딧은 옵션을 고르면 표시</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">레이어 나누기 별도 개발</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">글자 고치기</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">바깥 늘리기</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">업스케일</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">디테일 보정</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">조명 바꾸기</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">앵글 바꾸기</XButton>
      <img src="~/assets/img/1208/06ff73056ba8fc50521c60223ba914608b0dacf9.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">회색 카드와 폰</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">31자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">오늘 10:05 시작 · 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">9:16</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed"><RotateCcw :size="15" aria-hidden="true" class="shrink-0 mr-1" />다시 실행</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed"><Copy :size="15" aria-hidden="true" class="shrink-0 mr-1" />프롬프트 복사</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <img src="~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:337px" loading="lazy" decoding="async">
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="선택" title="선택"><Check :size="10" /></XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">집 앞 정면 2K</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">GPT Image 2.5 Flare</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">397자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:41 시작 · 10초</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">Photorealistic exterior photograph, 16:9, eye leve</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <img src="~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:337px" loading="lazy" decoding="async">
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="선택" title="선택"><Check :size="10" /></XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">차 실내 전체</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Nano Banana Pro</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">445자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:42 시작 · 11초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Photorealistic car interior, 16:9, 24 mm lens, see</p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">. Beige leather seats, black dashboard, steering w</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed">, in the same morning light. No people, no text.</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <img src="~/assets/img/1208/fc44887f3f7f72a7e5000ec52a9d48ee639ef132.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="선택" title="선택"><Check :size="10" /></XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">아기 카시트·쪽쪽이</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">331자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 10일 10:43 시작 · 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">Photorealistic close-up, 4:3, 50 mm lens. The grey</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">, shot from the open rear door. A light-blue pacif</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">4:3</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <img src="~/assets/img/1208/f060d766a83cfa2d69749870a50667608bb4fdb3.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:337px" loading="lazy" decoding="async">
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 2장</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">배너 배경(가로)</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">695자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:41 시작 · 8초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">2장</p></div>
      <XButton as="a" href="#screen-ta-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
      <img src="~/assets/img/1208/eee1cab2182107935c4b3071fdbb618aa7a7c7f1.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">정보</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">편집</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-(length:--x-text-base) font-semibold leading-snug">배너 배경(세로)</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">363자</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">11월 11일 10:42 시작 · 9초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">Same scene as</p><p class="shrink-0 text-sm leading-relaxed">, recomposed as a vertical 9:16 mobile banner. Kee</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">. The model is centred and fills the lower half; t</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-8 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▼ 전체 프롬프트 보기</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed">9:16</p><p class="shrink-0 text-(length:--x-text-sm) leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이어서 ▾</XButton>
      <XButton as="a" href="#screen-ta-38" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</XButton>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-xs leading-relaxed"><RotateCcw :size="15" aria-hidden="true" class="shrink-0 mr-1" />다시 실행</p><p class="shrink-0 text-(length:--x-text-xs) leading-relaxed"><Copy :size="15" aria-hidden="true" class="shrink-0 mr-1" />프롬프트 복사</p></div>
      <XButton as="a" href="#screen-ta-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
      <XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">생성 기록 보기 →</XButton>
    </div>
  </div>
  </div>
  </template>
  <template v-else-if="device === 'mo'">
<div class="rounded-lg mx-auto flex min-h-[844px] w-[390px] max-w-full flex-col bg-(--x-bg)">
<XHeader device="mo" class="gap-2 px-3.5 py-3">
<XButton as="a" href="#mo-04" variant="outline" aria-label="메뉴 열기" class="h-11 w-11 shrink-0 bg-(--x-chip) px-3 text-(--x-text)"><Menu :size="15" /></XButton>
<strong class="ml-1 whitespace-nowrap text-(length:--x-text-sm)">이미지 생성</strong>
<span class="flex-1" />
<a href="#mo-20" class="contents"><span class="whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><XCreditBadge /></span></a>
<a href="#mo-05" class="contents"><span class="flex h-9 w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
</XHeader>
<main class="px-4 pb-6 pt-4">
<details class="mb-4 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-2">
<summary class="cursor-pointer py-1.5 text-sm font-bold"><Menu :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> 메뉴 찾기</summary>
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
<XButton as="a" href="#mo-26" variant="outline" class="mb-3 h-8 whitespace-nowrap bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
<p class="mb-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">만들기 / 이미지 생성</p>
<p class="mb-3 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">thank-you-poster.png · 1K · 최대 출력 15장 · 텍스트 인식 켜짐 · 프롬프트 없음 · [입력 설정으로]</p>
<h1 class="mb-0 text-(length:--x-text-xl) font-extrabold tracking-[-0.3px]">이미지 생성</h1>
<h2 class="mb-0 mt-1 text-(length:--x-text-xl) font-extrabold tracking-[-0.3px]">레이어 분해 완료</h2>
<p class="mb-0 mt-4 text-(length:--x-text-sm)">모델</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">전체 합성 · 선택 레이어 · 원본 · ✓ 선택 영역</p>
<XButton as="a" href="#mo-11" variant="outline" class="mt-2 h-10 w-full justify-start whitespace-normal bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)">Seedream 5.5 · 4K UHD까지 · 참조 이미지 10장 · 레이어 분리 · New</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">참조 이미지 최대 10장 · 1K~4K UHD · 레이어 분리</p>
<XButton as="a" href="#mo-18" variant="outline" class="mt-3 h-8 whitespace-nowrap bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)">에셋 관리 ›</XButton>
<div class="mt-4 flex items-center gap-2"><p class="m-0 text-(length:--x-text-sm)">참조 이미지</p><span class="text-(length:--x-text-xs) text-(--x-text-3)">0 / 10장</span></div>
<XCard class="mt-2 gap-0 p-3 shadow-none"><span class="text-(length:--x-text-xl) font-semibold leading-tight">→</span></XCard>
<div class="mt-2 flex flex-wrap gap-2">
<XReferenceSlot label="@Image1" hint="이미지 넣기" class="w-[124px]" />
<XReferenceSlot label="@Image2" hint="이미지 넣기" class="w-[124px]" />
<XReferenceSlot label="@Image3" hint="이미지 넣기" class="w-[124px]" />
<XReferenceSlot label="@Image4" hint="이미지 넣기" class="w-[124px]" />
</div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. 정적 PNG·JPE</p>
<div class="mt-2 flex gap-2">
<XButton as="a" href="#mo-11" variant="outline" class="h-8 flex-1 whitespace-nowrap bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)">이번만 쓰기</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-8 flex-1 whitespace-nowrap bg-(--x-chip) text-(length:--x-text-sm) text-(--x-text)">프로젝트에도 저장</XButton>
</div>
<p class="mb-0 mt-3 text-(length:--x-text-xs) text-(--x-text-3)">컴퓨터에서 올린 그림은</p>
<div class="mt-3 flex items-center gap-2"><p class="m-0 text-(length:--x-text-sm)">프롬프트</p><span class="text-(length:--x-text-xs) text-(--x-text-3)">@를 치면 내 에셋을 불러와요</span><span class="text-(length:--x-text-sm)">13px</span></div>
<div class="mt-2 flex items-center gap-2">
<XButton as="a" href="#mo-11" variant="outline" class="h-8 w-11 shrink-0 bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">A−</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-8 w-11 shrink-0 bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">A+</XButton>
</div>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">1366 × 768 · 전체 합성 · 13 / 13 표시 중</p>
<p class="mb-0 mt-3 text-(length:--x-text-xs) leading-relaxed">메인 제목 · 텍스트 · [선택 PNG ↓] 1467x715 px · PNG · 투명 배경 인식된 텍스트 [복사] THANK YOU Arial · {{ sampleOcrInk }} · 굵게 인식된 글꼴·스타일은 유사값입니다.</p>
<div class="mt-2 flex items-start justify-between gap-3"><p class="mb-0 min-w-0 flex-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p><span class="shrink-0 pt-0.5 text-(length:--x-text-xs) tabular-nums text-(--x-text-3)">695 / 32,000</span></div>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-11" variant="outline" class="h-8 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">16:9 ▾</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-8 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">2K ▾</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-8 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">배경: 자동 ▾</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-8 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">1장 ▾</XButton>

</div>
<div class="mt-4 flex items-center justify-between gap-3"><p class="m-0 shrink-0 text-(length:--x-text-xs) text-(--x-text-3)">저장 위치</p><p class="m-0 min-w-0 truncate text-right text-(length:--x-text-xs) font-semibold">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
<XButton as="a" href="#mo-35" class="mt-3 h-12 w-full justify-center whitespace-nowrap text-(length:--x-text-sm) font-bold">생성 · 1장 크레딧 확인 중</XButton>
<div class="mt-2 flex w-full flex-col gap-2"><CommunityShareButton device="mo" wide /><span class="w-full text-left text-(length:--x-text-xs) text-(--x-text-3)"><Bell :size="18" :stroke-width="2" class="inline-block shrink-0 align-[-3px]" /> <span>끝나면 알림</span></span></div>
<p class="mb-0 mt-3 text-right text-(length:--x-text-xs) text-(--x-text-3)">개인 지갑 잔액 <XCreditBadge variant="amount" /></p>
<h2 class="mb-1 mt-8 text-base font-bold">레이어 분해 결과</h2>
<p class="mb-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">베이스 1 + 레이어 12 · [텍스트 정보 다운로드] · [전체 PNG 다운로드 ↓]</p>
<p class="mb-0 mt-2 text-(length:--x-text-xs)">생성 기록 · 7개</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Layers 13 · [전체 표시] · 레퍼런스 크기</p>
<img src="~/assets/img/1208/dc2a47acb66531c78e3400c39895132d33ea5a39.webp" alt="전체 합성 미리보기" class="mt-3 h-[200px] w-full rounded-lg object-cover" loading="lazy" decoding="async">
<div class="mt-3 flex flex-col gap-0 rounded-xl border border-(--x-border) bg-(--x-card-muted) px-3 py-1 text-(length:--x-text-sm)">
<div v-for="(row, i) in layerRows" :key="row.name" class="flex items-center justify-between gap-2 py-2" :class="i < layerRows.length - 1 ? 'border-b border-(--x-border)' : ''"><span :class="row.visible ? '' : 'text-(--x-text-3) line-through'">{{ row.name }}</span><button type="button" :aria-pressed="row.visible" :aria-label="`${row.name} ${row.visible ? '숨기기' : '보이기'}`" class="flex shrink-0 items-center gap-2 rounded-lg px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :class="row.visible ? 'text-(--x-text)' : 'text-(--x-text-dim)'" @click="row.visible = !row.visible"><Eye v-if="row.visible" :size="18" :stroke-width="2" class="text-(--x-brand)" /><EyeOff v-else :size="18" :stroke-width="2" /><span>{{ row.visible ? '표시' : '숨김' }}</span></button></div>
</div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">눈 아이콘으로 표시를 바꾸세요.</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">자르기·회전 무료</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">밝기 무료</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">필터</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">색 보정</XButton>
</div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">필터·색 보정 크레딧은 옵션을 고르면 표시돼요</p>
<div class="mt-4 flex items-center gap-2"><p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">AI 편집</p><span class="text-(length:--x-text-xs) text-(--x-text-3)">크레딧은 옵션을 고르면 표시</span></div>
<div class="mt-2 flex flex-wrap gap-2">
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">레이어 나누기 별도 개발</XButton>
<XButton as="a" href="#mo-12" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">글자 고치기</XButton>
<XButton as="a" href="#mo-12" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">바깥 늘리기</XButton>
<XButton as="a" href="#mo-12" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">업스케일</XButton>
<XButton as="a" href="#mo-12" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton>
<XButton as="a" href="#mo-12" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">디테일 보정</XButton>
<XButton as="a" href="#mo-12" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">조명 바꾸기</XButton>
<XButton as="a" href="#mo-12" variant="outline" class="h-9 whitespace-nowrap bg-(--x-chip) px-3 text-(length:--x-text-sm) text-(--x-text)">앵글 바꾸기</XButton>
</div>
<h2 class="mb-3 mt-8 text-base font-bold">생성 기록 · 7개</h2>
<div class="flex flex-col gap-3">
<XCard class="gap-0 rounded-2xl bg-(--x-card-muted) p-5 shadow-none">
<div class="flex items-center gap-2"><strong class="text-(length:--x-text-sm)">카드와 폰 1인칭</strong><span class="flex-1" /><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">정보</XButton><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">편집</XButton></div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">바로 적용 · 크레딧 없음</p>
</XCard>
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<img src="~/assets/img/1208/06ff73056ba8fc50521c60223ba914608b0dacf9.webp" alt="회색 카드와 폰" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">2K · 1장</p><span class="flex-1" /><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">정보</XButton><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">편집</XButton></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">회색 카드와 폰</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Plus :size="13" /></span><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 5.5 · 31자 · 오늘 10:05 시작 · 12초 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진</p>
<XButton as="a" href="#mo-11" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">참조 없이 글만으로 만들었어요</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs)">9:16 · 2K · 1장</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton @click="copyText(`축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<img src="~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp" alt="집 앞 정면 2K" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">2K · 1장</p><span class="flex-1" /><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">정보</XButton><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">편집</XButton></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">집 앞 정면 2K</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Check :size="13" /></span><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">GPT Image 2.5 Flare · 397자 · 11월 11일 10:41 시작 · 10초 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Photorealistic exterior photograph, 16:9, eye leve</p>
<XButton as="a" href="#mo-11" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">참조 없이 글만으로 만들었어요</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs)">16:9 · 2K · 1장</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton @click="copyText(`Photorealistic exterior photograph, 16:9, eye leve`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<img src="~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp" alt="차 실내 전체" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">2K · 1장</p><span class="flex-1" /><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">정보</XButton><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">편집</XButton></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">차 실내 전체</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Check :size="13" /></span><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Nano Banana Pro · 445자 · 11월 11일 10:42 시작 · 11초 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Photorealistic car interior, 16:9, 24 mm lens, see</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">. Beige leather seats, black dashboard, steering w</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed"><span>@Image1</span>, in the same morning light. No people, no text.</p>
<XButton as="a" href="#mo-11" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs)">16:9 · 2K · 1장</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton @click="copyText(`Photorealistic car interior, 16:9, 24 mm lens, see. Beige leather seats, black dashboard, steering w @Image1, in the same morning light. No people, no text.`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<img src="~/assets/img/1208/fc44887f3f7f72a7e5000ec52a9d48ee639ef132.webp" alt="아기 카시트·쪽쪽이" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">2K · 1장</p><span class="flex-1" /><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">정보</XButton><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">편집</XButton></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">아기 카시트·쪽쪽이</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Check :size="13" /></span><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 5.5 · 331자 · 11월 10일 10:43 시작 · 12초 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Photorealistic close-up, 4:3, 50 mm lens. The grey</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">, shot from the open rear door. A light-blue pacif</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">@Image1</p>
<XButton as="a" href="#mo-11" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs)">4:3 · 2K · 1장</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton @click="copyText(`Photorealistic close-up, 4:3, 50 mm lens. The grey, shot from the open rear door. A light-blue pacif @Image1`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<img src="~/assets/img/1208/f060d766a83cfa2d69749870a50667608bb4fdb3.webp" alt="배너 배경(가로)" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">2K · 2장</p><span class="flex-1" /><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">정보</XButton><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">편집</XButton></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">배너 배경(가로)</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Plus :size="13" /></span><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 5.5 · 695자 · 11월 11일 10:41 시작 · 8초 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p>
<XButton as="a" href="#mo-11" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">참조 없이 글만으로 만들었어요</p>
<p class="mb-0 mt-1 text-(length:--x-text-xs)">16:9 · 2K · 2장</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton @click="copyText(`Advertising banner photograph, 16:9, low angle, 35`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
<XCard class="gap-0 overflow-hidden rounded-2xl bg-(--x-card-muted) p-0 shadow-none">
<img src="~/assets/img/1208/eee1cab2182107935c4b3071fdbb618aa7a7c7f1.webp" alt="배너 배경(세로)" class="h-[190px] w-full object-cover" loading="lazy" decoding="async">
<CardContent class="px-3.5 pb-3.5 pt-3">
<div class="flex items-center gap-2"><p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">2K · 1장</p><span class="flex-1" /><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">정보</XButton><XButton as="a" href="#mo-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">편집</XButton></div>
<div class="mt-2 flex items-center gap-2"><strong class="text-(length:--x-text-sm)">배너 배경(세로)</strong><span class="text-(length:--x-text-sm) text-(--x-text-3)"><Pencil :size="13" /></span><span class="flex-1" /><span class="text-(length:--x-text-sm)"><Plus :size="13" /></span><span class="text-(length:--x-text-sm)"><Star :size="13" fill="currentColor" /></span></div>
<p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 5.5 · 363자 · 11월 11일 10:42 시작 · 9초 · 12.5px</p>
<p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed">Same scene as</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">, recomposed as a vertical 9:16 mobile banner. Kee</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">@Image1</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">. The model is centred and fills the lower half; t</p>
<p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed">@Image1</p>
<XButton as="a" href="#mo-11" variant="outline" class="mt-2 h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">▼ 전체 프롬프트 보기</XButton>
<p class="mb-0 mt-2 text-(length:--x-text-xs)">9:16 · 2K · 1장</p>
<div class="mt-3 flex flex-wrap gap-2">
<XButton as="a" href="#mo-11" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">이어서 ▾</XButton>
<XButton as="a" href="#mo-38" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Trash2 :size="18" :stroke-width="2" class="size-[18px] shrink-0" />삭제</XButton>
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</XButton>
<XButton @click="copyText(`Same scene as, recomposed as a vertical 9:16 mobile banner. Kee @Image1. The model is centred and fills the lower half; t @Image1`)" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</XButton>
<XButton as="a" href="#mo-10" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</XButton>
<XButton as="a" href="#mo-18" variant="outline" class="h-9 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) hover:bg-(--x-hover)">생성 기록 보기 →</XButton>
</div>
</CardContent>
</XCard>
</div>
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
