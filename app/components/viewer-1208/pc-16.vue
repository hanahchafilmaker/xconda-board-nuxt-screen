<!-- 16 PC · 영상 편집(이어서 › 립싱크·업스케일) — Figma 1208_대표공지_VIVE_AI 1:8458 · rebuilt as shadcn-vue + Tailwind flex/grid · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { Bell, Compass, Globe, Lock, Volume2 } from '@lucide/vue'
import { ref } from 'vue'
import resultPoster from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.jpg'

const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const sidebarCollapsed = ref(false)
const mode = ref('text')
</script>
<template>
<section id="screen-16" class="screen x-polish" data-title="16 PC · 영상 편집(이어서 › 립싱크·업스케일)" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="studioOpen = !studioOpen">스튜디오 ▾</Button><div v-show="studioOpen" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" @click="studioOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" @click="studioOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" @click="studioOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" @click="studioOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" @click="studioOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="imageOpen = !imageOpen">이미지 ▾</Button><div v-show="imageOpen" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" @click="imageOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-12" @click="imageOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-12" @click="imageOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-12" @click="imageOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" @click="imageOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="videoOpen = !videoOpen">영상 ▾</Button><div v-show="videoOpen" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-13" @click="videoOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">영상 생성</a><a href="#screen-16" @click="videoOpen = false" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">립싱크</a></div></div>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-23" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">AI에게 물어보기</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3 text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">이용 신청</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent w-9 px-0 justify-center text-[12px] text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
    <Button as="a" href="#screen-16" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 29</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
    <a href="#screen-05" class="contents"><div class="flex size-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[13px] text-(--x-text)">J</div></a>
  </div>
  <div class="flex" style="height:830px">
  <aside v-show="!sidebarCollapsed" class="flex w-[206px] shrink-0 flex-col gap-0 overflow-y-auto px-2.5 py-3">
    <Input placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="h-[33px] shrink-0 border-(--x-border) bg-white/[0.03] text-[11px] text-(--x-text) placeholder:text-(--x-text-3)" />
    <p class="shrink-0 px-2 text-[10px] text-(--x-text-3)">홈</p>
    <Button as="a" href="#screen-03" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">홈</Button>
    <Button as="a" href="#screen-18" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">프로젝트<span class="ml-auto text-[12px] text-(--x-text-3)">29</span></Button>
    <p class="shrink-0 px-2 text-[10px] text-(--x-text-3)">스튜디오</p>
    <Button as="a" href="#screen-06" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">어떻게 시작할까요?</Button>
    <p class="shrink-0 px-2 text-[10px] text-(--x-text-3)">인물·공간 준비</p>
    <Button as="a" href="#screen-09" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Turn</Button>
    <p class="shrink-0 px-2 text-[10px] text-(--x-text-3)">연출 — 둘 중 하나</p>
    <Button as="a" href="#screen-41" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Flex Board</Button>
    <Button as="a" href="#screen-42" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Blocking Board</Button>
    <p class="shrink-0 px-2 text-[10px] text-(--x-text-3)">이미지</p>
    <Button as="a" href="#screen-10" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 생성</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 업스케일</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">배경 지우기</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">옷 바꾸기</Button>
    <p class="shrink-0 px-2 text-[10px] text-(--x-text-3)">영상</p>
    <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">영상 생성</Button>
    <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">립싱크</Button>
    <p class="shrink-0 px-2 text-[10px] text-(--x-text-3)">오디오 · 커뮤니티</p>
    <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">전체 도구 보기</Button>
    <Button variant="ghost" class="mt-auto h-[37px] w-full shrink-0 justify-start px-3 text-[10px] font-normal text-(--x-text)" @click="sidebarCollapsed = !sidebarCollapsed">« 메뉴 접기</Button>
  </aside>
  <button v-show="sidebarCollapsed" @click="sidebarCollapsed = false" class="w-9 shrink-0 self-stretch border-r border-(--x-border) text-[14px] text-(--x-text) hover:bg-white/5" title="메뉴 펼치기">»</button>
  <div class="min-w-0 flex-1 overflow-y-auto px-[56px] pt-[24px] pb-4">
    <div class="flex flex-col gap-[8px]">
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-24" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">▶ 사용법 따라 하기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">만들기 / 영상 생성</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><h2 class="text-[20px] font-semibold leading-tight">영상 생성</h2></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[11px] leading-relaxed">1080p 최종 생성 8초 1,808cr</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">모델</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">확인 · 진행 중 · FINAL · 1080p</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Seedance 2.5 · 최대 30초 · 1080p</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[11px] leading-relaxed">글</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">첫/끝 프레임</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">레퍼런스</p><p class="shrink-0 text-[11px] leading-relaxed">편집</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">늘리기</p><p class="shrink-0 text-[11px] leading-relaxed">· 480p~1080p</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">· 4~30초</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">· 초안 지원</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">모드</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)" @click="mode = 'text'" :class="{ 'toggle-active': mode === 'text' }">텍스트로 영상 만들기</Button>
        <Button variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)" @click="mode = 'image'" :class="{ 'toggle-active': mode === 'image' }">이미지로 영상 만들기</Button>
      </div>
      <div class="flex shrink-0 cursor-pointer flex-col items-center gap-1" @click="mode = 'reference'"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:91px;height:66px"></div><span class="w-[91px] text-center text-[10px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</span></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)" @click="mode = 'edit'" :class="{ 'toggle-active': mode === 'edit' }">영상 편집</Button>
        <Button variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)" @click="mode = 'extend'" :class="{ 'toggle-active': mode === 'extend' }">영상 늘리기</Button>
        <Button as="a" href="#screen-19" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">에셋 관리 ›</Button>
      </div>
      <div class="w-full max-w-[760px] shrink-0 overflow-hidden rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card)">
        <VideoRangeEditor :poster="resultPoster" @mode-change="(m) => { if (m) mode = m }" />
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">레퍼런스 입력</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">0 / 30장</p></div>
      <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)"><div class="flex flex-wrap items-center gap-1.5"><span class="text-[20px] font-semibold leading-tight">→</span></div></Card>
      <div class="flex flex-wrap items-center gap-1.5"><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">+ @Image1</Button></div>
      <div class="flex flex-wrap items-center gap-1.5"><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">+ @Image2 선택</Button><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">+ @Image3 선택</Button><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">+ @Image4 선택</Button></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[11px] leading-relaxed font-semibold">필수</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[11px] leading-relaxed">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">프롬프트</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-[13px] leading-relaxed">13px</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A+</Button>
      </div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">Draft</Button>
        <Button as="a" href="#screen-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">480p<Lock :size="13" aria-hidden="true" class="shrink-0" /></Button>
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">16:9 ▾</Button>
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">길이 ▾</Button>
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)"><Volume2 :size="15" aria-hidden="true" class="shrink-0" />소리 켬</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-19" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">추가하러 가기 →</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">프롬프트로 가기 →</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">✕ 프롬프트가 비어 있어요. 만들 장면을 적으면 생성할 수 있어요</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-14" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">길이 고르기 →</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">✕ 길이를 골라 주세요. 고르면 예상 차감이 보여요</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">바꾸기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3) font-semibold">안3 가족 SUV 광고 › 집 앞 → 차 안</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">5초 추천</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">Draft · 480p · 길이를 고르면 예상 차감이 보여요</p></div>
      <Button as="a" href="#screen-14" class="h-[46.5px] w-full shrink-0 whitespace-nowrap bg-(--x-brand) text-[12px] font-semibold text-black hover:bg-(--x-brand)/90">길이를 골라 주세요</Button>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:482px;height:46px"></div><span class="w-[482px] text-center text-[10px] leading-relaxed text-(--x-text-3)">1080p 최종은 결과 카드에서 따로 · 크레딧 확인 중</span></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)"><Bell :size="14" aria-hidden="true" class="shrink-0" />끝나면 알림</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[11px] leading-relaxed">개인 지갑 잔액 52,587</p></div>
    </div>
  </div>
  </div>
</section>
</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
