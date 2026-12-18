<!-- 11 PC · S-15 이미지 결과 편집 탭 — Figma 1208_대표공지_VIVE_AI 1:4130 · rebuilt as shadcn-vue + Tailwind flex/grid · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { sampleOcrInk } from '~/data/image-edit-sample'
import { Check, Pencil, Plus, Star, Bell, Compass, Copy, Globe, Import, PenLine, RotateCcw, Trash2 } from '@lucide/vue'

const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const sidebarCollapsed = ref(false)
</script>
<template>
<section id="screen-11" class="screen x-polish" data-title="11 PC · S-15 이미지 결과 편집 탭" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6">
    <a href="#screen-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="studioOpen = !studioOpen">스튜디오 ▾</Button><div v-show="studioOpen" @click="studioOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="imageOpen = !imageOpen">이미지 ▾</Button><div v-show="imageOpen" @click="imageOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="videoOpen = !videoOpen">영상 ▾</Button><div v-show="videoOpen" @click="videoOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-13" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">영상 생성</a><a href="#screen-16" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">립싱크</a></div></div>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3 text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">이용 신청</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent w-9 px-0 justify-center text-[12px] text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
    <Button as="a" href="#screen-11" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 29</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[13px] text-(--x-text)">J</div></a>
  </div>
  <div class="flex" style="height:830px">
  <aside v-show="!sidebarCollapsed" class="flex w-[206px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <Input placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-[33px] shrink-0 border-(--x-border) bg-white/[0.03] text-[12px] text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="shrink-0 px-2 text-[12px] text-(--x-text-3)">홈</p>
    <Button as="a" href="#screen-03" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">홈</Button>
    <Button as="a" href="#screen-18" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">프로젝트<span class="ml-auto text-[12px] text-(--x-text-3)">29</span></Button>
    <p class="shrink-0 px-2 text-[12px] text-(--x-text-3)">스튜디오</p>
    <Button as="a" href="#screen-06" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">어떻게 시작할까요?</Button>
    <p class="shrink-0 px-2 text-[12px] text-(--x-text-3)">인물·공간 준비</p>
    <Button as="a" href="#screen-09" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Turn</Button>
    <p class="shrink-0 px-2 text-[12px] text-(--x-text-3)">연출 — 둘 중 하나</p>
    <Button as="a" href="#screen-41" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Flex Board</Button>
    <Button as="a" href="#screen-42" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Blocking Board</Button>
    <p class="shrink-0 px-2 text-[12px] text-(--x-text-3)">이미지</p>
    <Button as="a" href="#screen-10" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 생성</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 업스케일</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">배경 지우기</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">옷 바꾸기</Button>
    <p class="shrink-0 px-2 text-[12px] text-(--x-text-3)">영상</p>
    <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">영상 생성</Button>
    <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">립싱크</Button>
    <p class="shrink-0 px-2 text-[12px] text-(--x-text-3)">오디오 · 커뮤니티</p>
    <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">전체 도구 보기</Button>
    <Button variant="ghost" class="mt-auto h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)" @click="sidebarCollapsed = !sidebarCollapsed">« 메뉴 접기</Button>
  </aside>
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" aria-label="메뉴 펼치기" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-[14px] text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="flex min-h-0 flex-1 gap-[4px] px-[28px] pt-[24px] pb-4">
    <div class="flex w-[520px] shrink-0 flex-col gap-0 overflow-y-auto pr-1">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-24" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▶ 사용법 따라 하기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">만들기 / 이미지 생성</p><p class="shrink-0 text-xs leading-relaxed">thank-you-poster.png · 1K · 최대 출력 15장 · 텍스트 인식 켜짐 · 프롬프트 없음 · [입력 설정으로]</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><h2 class="text-[20px] font-semibold leading-tight">이미지 생성</h2></div>
      <div class="flex flex-wrap items-center gap-1.5"><h2 class="text-[20px] font-semibold leading-tight">레이어 분해 완료</h2></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">모델</p></div>
      <p class="w-full text-xs leading-relaxed">전체 합성 · 선택 레이어 · 원본 · ✓ 선택 영역</p>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Seedream 5.5 · 4K UHD까지 · 참조 이미지 10장 · 레이어 분리 · New</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">참조 이미지 최대 10장</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3) italic">· 1K~4K UHD</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3) italic">· 레이어 분리</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-19" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">에셋 관리 ›</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">참조 이미지</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">0 / 10장</p></div>
      <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)"><div class="flex flex-wrap items-center gap-1.5"><span class="text-[20px] font-semibold leading-tight">→</span></div></Card>
      <div class="flex flex-wrap items-center gap-1.5"><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">+ @Image1 선택</Button><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">+ @Image2 선택</Button><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">+ @Image3 선택</Button><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">+ @Image4 선택</Button></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. 정적 PNG·JPE</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이번만 쓰기</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">프로젝트에도 저장</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">컴퓨터에서 올린 그림은</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">프롬프트</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-[13px] leading-relaxed">13px</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A+</Button>
      </div>
      <p class="w-full text-sm leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p>
      <p class="w-full text-xs leading-relaxed">1366 × 768 · 전체 합성 · 13 / 13 표시 중</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">메인 제목 · 텍스트 · [선택 PNG ↓] 1467x715 px · PNG · 투명 배경 인식된 텍스트 [복사] THANK YOU Arial · {{ sampleOcrInk }} · 굵게 인식된 글꼴·스타일은 유사값입니다.</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">695 / 32,000</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">16:9 ▾</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">2K ▾</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">배경: 자동 ▾</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">1장 ▾</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">바꾸기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3) font-semibold">안3 가족 SUV 광고 › 집 앞 → 차 안</p></div>
      <Button as="a" href="#screen-35" class="h-[46.5px] w-full shrink-0 whitespace-nowrap bg-(--x-brand) text-[12px] font-semibold text-black hover:bg-(--x-brand)/90">생성 · 1장 크레딧 확인 중</Button>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:482px;height:46px"></div><span class="w-[482px] text-center text-[12px] leading-relaxed text-(--x-text-3)"><Bell :size="14" aria-hidden="true" class="shrink-0 mr-1" />끝나면 알림</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">개인 지갑 잔액 52,587</p></div>
    </div>
    <div class="w-[10px] shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>
    <div class="flex w-[638px] shrink-0 flex-col gap-3 overflow-y-auto pr-1">
      <p class="w-full text-[12px] leading-relaxed">베이스 1 + 레이어 12 · [텍스트 정보 다운로드] · [전체 PNG 다운로드 ↓]</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">생성 기록 · 7개</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스 크기</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Layers 13 · [전체 표시]</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">웹사이트 · 레이어 12 · PNG · OCR</p></div>
      <img src="~/assets/img/1208/dc2a47acb66531c78e3400c39895132d33ea5a39.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">정보</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">편집</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">전화번호 · 레이어 11 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">소셜 미디어 · 레이어 10 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">이메일 주소 · 레이어 9 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">화살표 · 레이어 8 · PNG</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">수신자 · 레이어 7 · PNG · OCR</p><p class="shrink-0 text-[13px] leading-relaxed font-semibold">카드와 폰 1인칭</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">발표자 · 레이어 6 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">부제목 · 레이어 5 · PNG · OCR</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">바로 적용</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">크레딧 없음</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">시계탑 · 레이어 4 · PNG</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">자르기·회전 무료</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">메인 제목 · 레이어 3 · PNG · OCR</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">날짜 · 레이어 2 · PNG · OCR</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-12" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">밝기 무료</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">브랜드 로고 · 레이어 1 · PNG</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">베이스 배경 · 베이스 · PNG</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">필터</Button>
        <Button as="a" href="#screen-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">색 보정</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">필터·색 보정 크레딧은 옵션을 고르면 표시돼요</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">눈 아이콘으로 표시를 바꾸세요.</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">AI 편집</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">크레딧은 옵션을 고르면 표시</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">레이어 나누기 별도 개발</Button>
        <Button as="a" href="#screen-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">글자 고치기</Button>
        <Button as="a" href="#screen-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">바깥 늘리기</Button>
        <Button as="a" href="#screen-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">업스케일</Button>
        <Button as="a" href="#screen-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">배경 지우기</Button>
        <Button as="a" href="#screen-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">디테일 보정</Button>
        <Button as="a" href="#screen-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">조명 바꾸기</Button>
        <Button as="a" href="#screen-12" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">앵글 바꾸기</Button>
      </div>
      <img src="~/assets/img/1208/06ff73056ba8fc50521c60223ba914608b0dacf9.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">정보</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">편집</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[16px] font-semibold leading-snug">회색 카드와 폰</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">31자</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">오늘 10:05 시작 · 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">9:16</p><p class="shrink-0 text-[13px] leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed"><RotateCcw :size="15" aria-hidden="true" class="shrink-0 mr-1" />다시 실행</p><p class="shrink-0 text-[12px] leading-relaxed"><Copy :size="15" aria-hidden="true" class="shrink-0 mr-1" />프롬프트 복사</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-10" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
      </div>
      <img src="~/assets/img/1208/90b3f03be8b6f7c762910752f3560c0e6dc3ace0.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:337px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">정보</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">편집</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="선택" title="선택"><Check :size="10" /></Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">집 앞 정면 2K</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">GPT Image 2.5 Flare</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">397자</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">11월 11일 10:41 시작 · 10초</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">Photorealistic exterior photograph, 16:9, eye leve</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-[13px] leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-10" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
        <Button as="a" href="#screen-10" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
      </div>
      <img src="~/assets/img/1208/b0a045cd6383480c526572f4c3ed36598c50ac4d.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:337px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">정보</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">편집</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="선택" title="선택"><Check :size="10" /></Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">차 실내 전체</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Nano Banana Pro</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">445자</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">11월 11일 10:42 시작 · 11초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Photorealistic car interior, 16:9, 24 mm lens, see</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">. Beige leather seats, black dashboard, steering w</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-[12px] leading-relaxed">, in the same morning light. No people, no text.</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-[13px] leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-10" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
        <Button as="a" href="#screen-10" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
      </div>
      <img src="~/assets/img/1208/fc44887f3f7f72a7e5000ec52a9d48ee639ef132.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">정보</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">편집</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="선택" title="선택"><Check :size="10" /></Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[16px] font-semibold leading-snug">아기 카시트·쪽쪽이</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">331자</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">11월 10일 10:43 시작 · 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">Photorealistic close-up, 4:3, 50 mm lens. The grey</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">, shot from the open rear door. A light-blue pacif</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">4:3</p><p class="shrink-0 text-[13px] leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-10" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
        <Button as="a" href="#screen-10" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
      </div>
      <img src="~/assets/img/1208/f060d766a83cfa2d69749870a50667608bb4fdb3.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:337px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">정보</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">편집</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">2K · 2장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[16px] font-semibold leading-snug">배너 배경(가로)</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">695자</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">11월 11일 10:41 시작 · 8초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">Advertising banner photograph, 16:9, low angle, 35</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">참조 없이 글만으로 만들었어요</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">16:9</p><p class="shrink-0 text-[13px] leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">2장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-10" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
        <Button as="a" href="#screen-10" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><PenLine :size="15" aria-hidden="true" class="shrink-0" />프롬프트 다시 쓰기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
      </div>
      <img src="~/assets/img/1208/eee1cab2182107935c4b3071fdbb618aa7a7c7f1.webp" alt="Image" class="shrink-0 rounded-lg object-cover" style="width:326px;height:360px" loading="lazy" decoding="async">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">정보</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">편집</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">2K · 1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[16px] font-semibold leading-snug">배너 배경(세로)</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-11" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedream 5.5</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-xs leading-relaxed">363자</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">11월 11일 10:42 시작 · 9초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Same scene as</p><p class="shrink-0 text-sm leading-relaxed">, recomposed as a vertical 9:16 mobile banner. Kee</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">. The model is centred and fills the lower half; t</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">9:16</p><p class="shrink-0 text-[13px] leading-relaxed">2K</p><p class="shrink-0 text-xs leading-relaxed">1장</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-11" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed"><RotateCcw :size="15" aria-hidden="true" class="shrink-0 mr-1" />다시 실행</p><p class="shrink-0 text-[12px] leading-relaxed"><Copy :size="15" aria-hidden="true" class="shrink-0 mr-1" />프롬프트 복사</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-10" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
      </div>
    </div>
  </div>
  </div>
</section>
</template>
