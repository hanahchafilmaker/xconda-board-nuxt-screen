<!-- 15 PC · S-16 조직 결제 보류 — Figma 1208_대표공지_VIVE_AI 1:7478 · rebuilt as shadcn-vue + Tailwind flex/grid · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { Maximize2, Pencil, Plus, Star, Bell, Compass, Copy, Globe, Import, Lock, RotateCcw, Trash2, TriangleAlert, Volume2 } from '@lucide/vue'

const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const sidebarCollapsed = ref(false)
const mode = ref('text')
</script>
<template>
<section id="screen-15" class="screen x-polish" data-title="15 PC · S-16 조직 결제 보류" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6">
    <a href="#screen-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="studioOpen = !studioOpen">스튜디오 ▾</Button><div v-show="studioOpen" @click="studioOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-06" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">스튜디오</a><a href="#screen-06" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">어떻게 시작할까요?</a><a href="#screen-41" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Flex Board</a><a href="#screen-42" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Blocking Board</a><a href="#screen-09" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">Turn</a></div></div>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="imageOpen = !imageOpen">이미지 ▾</Button><div v-show="imageOpen" @click="imageOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-10" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">이미지 생성</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">이미지 업스케일</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">배경 지우기</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">옷 바꾸기</a><a href="#screen-12" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">전체 도구 보기</a></div></div>
    <div class="relative shrink-0"><Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="videoOpen = !videoOpen">영상 ▾</Button><div v-show="videoOpen" @click="videoOpen = false" class="absolute left-0 top-full z-50 mt-1 w-52 rounded-md border border-(--x-border) bg-(--x-card) p-1 shadow-xl"><a href="#screen-13" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">영상 생성</a><a href="#screen-16" class="block rounded px-3 py-2 text-[12px] text-(--x-text) hover:bg-white/5">립싱크</a></div></div>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent w-9 px-0 justify-center text-[12px] text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">AI에게 제작 맡기기</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">이용 신청</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-15" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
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
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">모델</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Seedance 2.5 · 최대 30초 · 1080p</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">글</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">첫/끝 프레임</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스</p><p class="shrink-0 text-[12px] leading-relaxed">편집</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">늘리기</p><p class="shrink-0 text-[12px] leading-relaxed">· 480p~1080p</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">· 4~30초</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">· 초안 지원</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">모드</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" @click="mode = 'text'" :class="{ 'toggle-active': mode === 'text' }">텍스트로 영상 만들기</Button>
        <Button variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" @click="mode = 'image'" :class="{ 'toggle-active': mode === 'image' }">이미지로 영상 만들기</Button>
      </div>
      <div class="flex shrink-0 cursor-pointer flex-col items-center gap-1" @click="mode = 'reference'"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:91px;height:66px"></div><span class="w-[91px] text-center text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</span></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" @click="mode = 'edit'" :class="{ 'toggle-active': mode === 'edit' }">영상 편집</Button>
        <Button variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" @click="mode = 'extend'" :class="{ 'toggle-active': mode === 'extend' }">영상 늘리기</Button>
        <Button as="a" href="#screen-24" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▶ 사용법 따라 하기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">만들기 / 영상 생성</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><h2 class="text-[20px] font-semibold leading-tight">영상 생성</h2></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-19" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">에셋 관리 ›</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">레퍼런스 입력</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">0 / 30장</p></div>
      <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)"><div class="flex flex-wrap items-center gap-1.5"><span class="text-[20px] font-semibold leading-tight">→</span></div></Card>
      <div class="flex flex-wrap items-center gap-1.5"><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">+ @Image1</Button></div>
      <div class="flex flex-wrap items-center gap-1.5"><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">+ @Image2 선택</Button><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">+ @Image3 선택</Button><Button as="a" href="#screen-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">+ @Image4 선택</Button></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed font-semibold">필수</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">프롬프트</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-[13px] leading-relaxed">13px</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A+</Button>
      </div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Draft</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">480p<Lock :size="13" aria-hidden="true" class="shrink-0" /></Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">16:9 ▾</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">5초 ▾</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Volume2 :size="15" aria-hidden="true" class="shrink-0" />소리 켬</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">✕ 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-21" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">결제 수정하기 →</Button>
        <Button as="a" href="#screen-19" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">추가하러 가기 →</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <p class="w-full text-[12px] leading-relaxed">✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 @Image1, @Image2, @Ima</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
      <p class="w-full text-[12px] leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 조직 결제가 보류돼 생성할 수 없어요. 작업물은 그대로 볼 수 있어요</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">초안 · 1일 간격 3회 재시도 후 15일 보류</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">초안 · 소유자만 수정할 수 있어요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">바꾸기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3) font-semibold">안3 가족 SUV 광고 › 집 앞 → 차 안</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">Draft · 5초 · 480p · 예상 차감</p><p class="shrink-0 text-xs leading-relaxed">205</p><p class="shrink-0 text-[12px] leading-relaxed">크레딧</p></div>
      <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)"><div class="flex flex-wrap items-center gap-1.5"><span class="text-xs leading-relaxed">조직 결제 보류 중</span></div></Card>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:482px;height:46px"></div><span class="w-[482px] text-center text-[12px] leading-relaxed text-(--x-text-3)">1080p 최종은 결과 카드에서 따로 · 1,130 크레딧</span></div>
      <Button as="a" href="#screen-13" class="h-[46.5px] w-full shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:482px;height:46px"></div><span class="w-[482px] text-center text-[12px] leading-relaxed text-(--x-text-3)"><Bell :size="14" aria-hidden="true" class="shrink-0 mr-1" />끝나면 알림</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">개인 지갑 잔액 52,587</p></div>
    </div>
    <div class="w-[10px] shrink-0"><div class="mx-auto h-full w-px bg-(--x-border)" /></div>
    <div class="flex w-[638px] shrink-0 flex-col gap-3 overflow-y-auto pr-1">
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">생성 기록 · 5개</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스 크기</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">480p 초안</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">1080p 최종</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">1080p 최종</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">G1 파트1 4차 — 잘못 탄 가족</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed">10,214자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">11월 10일 14:02 시작 · 1분 48초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, wrong seats, 8 seconds, one har</p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-xs leading-relaxed">is the house and driveway,</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the rear seat with the baby car seat,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-[12px] leading-relaxed">is the car interior seen from the passenger seat,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-[12px] leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image5</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat and the pacifier. Characters.</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p><p class="shrink-0 text-[12px] leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image7</p><p class="shrink-0 text-[12px] leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image8</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">1080p</p><p class="shrink-0 text-xs leading-relaxed">0:08</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <p class="w-full text-[12px] leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">480p 초안</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">1080p 최종</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">480p 초안</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">G2 파트2 바깥 4차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed">10,401자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">11월 10일 13:51 시작 · 2분 05초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-[12px] leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-[13px] leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-[12px] leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:10</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <p class="w-full text-[12px] leading-relaxed text-(--x-text-3)">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 </p>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기 · 크게 보기" title="즐겨찾기 · 크게 보기"><Star :size="12" fill="currentColor" /> <Maximize2 :size="12" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">480p 초안</p><p class="shrink-0 text-[16px] font-semibold leading-snug">G3 파트2 실내 1차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed">10,207자</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">11월 10일 14:11 시작 · 실패</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)"><TriangleAlert :size="15" aria-hidden="true" class="shrink-0 mr-1 text-(--x-brand)" />생성 실패 · 서버 오류</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed italic">실패</p><p class="shrink-0 text-xs leading-relaxed italic">→</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3) italic">돌려주는 중</p><p class="shrink-0 text-xs leading-relaxed italic">→</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3) italic">돌려받음 · 205 크레딧</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">사용 내역에 + 로 남아요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-13" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
        <Button as="a" href="#screen-13" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">다른 모델로 시도 (Kling 4.0)</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-[12px] leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-[13px] leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-[12px] leading-relaxed">is the son,</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:05</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="크게 보기 · 레퍼런스로 추가" title="크게 보기 · 레퍼런스로 추가"><Maximize2 :size="12" /> <Plus :size="12" /></Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">480p 초안</p><p class="shrink-0 text-[16px] font-semibold leading-snug">G3 파트2 실내</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed">10,207자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">11월 10일 14:20 시작 · 1분 12초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, happy ending inside the car, 5 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image1</p><p class="shrink-0 text-sm leading-relaxed">is the full car interior seen from the dashboard l</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-[12px] leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-[13px] leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p><p class="shrink-0 text-[12px] leading-relaxed">is the son,</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기 @Image5 is the baby,</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:05</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-35" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">1080p 최종 만들기 · 1,130 크레딧</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · D-11</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="크게 보기" title="크게 보기"><Maximize2 :size="12" /></Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="레퍼런스로 추가" title="레퍼런스로 추가"><Plus :size="12" /></Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)" aria-label="즐겨찾기" title="즐겨찾기"><Star :size="12" fill="currentColor" /></Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">480p 초안</p><p class="shrink-0 text-[16px] font-semibold leading-snug">G2 파트2 바깥 3차</p><p class="shrink-0 text-sm leading-relaxed italic"><Pencil :size="14" /></p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">Seedance 2.5</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed">10,401자</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A−</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[13px] text-(--x-text)">A+</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">·</p><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">11월 9일 13:51 시작 · 2분 05초</p><p class="shrink-0 text-xs leading-relaxed font-semibold">12.5px</p></div>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the house, driveway and car seen from across th</p><p class="shrink-0 text-sm leading-relaxed">@Image1</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the son,</p><p class="shrink-0 text-sm leading-relaxed">@Image2</p><p class="shrink-0 text-[12px] leading-relaxed">is the dad,</p><p class="shrink-0 text-sm leading-relaxed">@Image3</p><p class="shrink-0 text-[13px] leading-relaxed">is the mom,</p><p class="shrink-0 text-sm leading-relaxed">@Image4</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▼ 전체 프롬프트 보기 @Image5</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-sm leading-relaxed">is the baby car seat. Characters. The dad is a man</p><p class="shrink-0 text-[12px] leading-relaxed">is the baby,</p><p class="shrink-0 text-sm leading-relaxed">@Image6</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[13px] leading-relaxed">480p</p><p class="shrink-0 text-xs leading-relaxed">0:10</p><p class="shrink-0 text-xs leading-relaxed">16:9</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-35" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">1080p 최종 만들기 · 2,260 크레딧</Button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3) italic">1080p 전환 가능 · D-10</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-[12px] leading-relaxed text-(--x-text-3)">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p></div>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 실행</Button>
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">이어서 ▾</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Copy :size="15" aria-hidden="true" class="shrink-0" />프롬프트 복사</Button>
        <Button as="a" href="#screen-38" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Trash2 :size="15" aria-hidden="true" class="shrink-0" />삭제</Button>
        <Button as="a" href="#screen-15" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><Import :size="15" aria-hidden="true" class="shrink-0" />프롬프트·참조 가져오기</Button>
        <Button as="a" href="#screen-18" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">생성 기록 보기 →</Button>
      </div>
    </div>
  </div>
  </div>
</section>
</template>

<style scoped>
.toggle-active { background-color: rgba(255,255,255,0.14) !important; border-color: var(--x-brand) !important; }
</style>
