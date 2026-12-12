<!-- 17 PC · 오디오 — Figma 1208_대표공지_VIVE_AI 1:9450 · rebuilt as shadcn-vue + Tailwind flex/grid · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { Compass, Globe } from '@lucide/vue'
import { ref } from 'vue'

const studioOpen = ref(false)
const imageOpen = ref(false)
const videoOpen = ref(false)
const sidebarCollapsed = ref(false)
</script>
<template>
<section id="screen-17" class="screen x-polish" data-title="17 PC · 오디오" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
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
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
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
      <div class="flex flex-wrap items-center gap-1.5"><p class="shrink-0 text-xs leading-relaxed">오디오</p></div>
      <div class="flex flex-wrap items-center gap-1.5"><h2 class="text-[20px] font-semibold leading-tight">오디오</h2></div>
      <p class="w-full text-[11px] leading-relaxed">음성·효과음·음악은 기존 SeedAudio에서 만들어요. 립싱크는 영상 › 편집에 있어요.</p>
      <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)"><div class="flex flex-wrap items-center gap-1.5"><span class="text-xs leading-relaxed">SeedAudio</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-sm leading-relaxed">스튜디오</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-[11px] leading-relaxed">장면에 맞는 소리를 한곳에서</span></div></Card>
      <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)"><div class="flex flex-wrap items-center gap-1.5"><span class="text-xs leading-relaxed">SeedAudio</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-sm leading-relaxed">보이스</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-[11px] leading-relaxed">대사·나레이션 목소리</span></div></Card>
      <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)"><div class="flex flex-wrap items-center gap-1.5"><span class="text-xs leading-relaxed">SeedAudio</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-sm leading-relaxed">드라마</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-[11px] leading-relaxed">여러 인물 대화</span></div></Card>
      <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)"><div class="flex flex-wrap items-center gap-1.5"><span class="text-xs leading-relaxed">SeedAudio</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-sm leading-relaxed">템플릿</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><span class="text-[11px] leading-relaxed">자주 쓰는 소리 바로 쓰기</span></div></Card>
      <Card class="w-full shrink-0 gap-[8px] border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)">
        <p class="m-0 text-sm font-semibold leading-relaxed">미리듣기</p>
        <AudioWavePlayer />
      </Card>
      <div class="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1.5">
        <Button as="a" href="#screen-16" variant="outline" class="h-[28px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">영상 › 립싱크로 가기 →</Button>
      </div>
    </div>
  </div>
  </div>
</section>
</template>
