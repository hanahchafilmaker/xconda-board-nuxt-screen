<script setup>
import { ref } from 'vue'
import { Compass, Globe } from '@lucide/vue'

const sidebarOpen = ref(true)
</script>

<template>
<section id="screen-06" class="screen x-polish" data-title="06 PC · S-30 스튜디오" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3 text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">이용 신청</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent w-9 px-0 justify-center text-[12px] text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 shrink-0 justify-center gap-2 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px]">개인 ✦ 52,587</span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>

  <div class="flex min-h-0 flex-1" style="height:calc(100% - 64px)">
    <aside class="flex w-[216px] shrink-0 flex-col gap-0.5 overflow-hidden border-r border-(--x-border) px-3 py-4" v-show="sidebarOpen">
      <p class="px-2 pt-[8px] pb-[8px] x-aux">메뉴 찾기</p>
      <Button as="a" href="#screen-03" variant="ghost" class="h-[31px] justify-start whitespace-nowrap px-3 text-[13px] text-(--x-text)">홈</Button>
      <Button as="a" href="#screen-18" data-tour="studio-projects" variant="ghost" class="h-[37px] px-3 justify-between whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
      <p class="px-2 pt-3 pb-1 x-aux">스튜디오</p>
      <Button as="a" href="#screen-06" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">어떻게 시작할까요?</Button>
      <p class="px-2 pt-3 pb-1 x-aux">인물·공간 준비</p>
      <Button as="a" href="#screen-07" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">캐릭터 시트</Button>
      <Button as="a" href="#screen-08" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 시트</Button>
      <Button as="a" href="#screen-09" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">Turn</Button>
      <p class="px-2 pt-3 pb-1 x-aux">연출 — 둘 중 하나</p>
      <Button as="a" href="#screen-41" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">Flex Board</Button>
      <Button as="a" href="#screen-42" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">Blocking Board</Button>
      <p class="px-2 pt-3 pb-1 x-aux">이미지</p>
      <Button as="a" href="#screen-10" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 생성</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 업스케일</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 지우기</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">옷 바꾸기</Button>
      <p class="px-2 pt-3 pb-1 x-aux">영상</p>
      <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">영상 생성</Button>
      <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
      <p class="px-2 pt-3 pb-1 x-aux">오디오 · 커뮤니티</p>
      <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
      <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">전체 도구 보기</Button>
      <div class="flex-1" />
      <Button variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap x-aux" @click="sidebarOpen = false">« 메뉴 접기</Button>
    </aside>

    <main class="min-w-0 flex-1 overflow-y-auto x-page-pc pt-10 pb-16">
      <p class="x-eyebrow x-rise" style="--i:0">스튜디오</p>
      <div class="mt-2 flex items-center gap-3">
        <h1 data-tour="studio-start" class="x-h1 x-rise" style="--i:0">어떻게 시작할까요?</h1>
        <span class="flex-1" />
        <Button as="a" href="#screen-24" variant="outline" class="h-11 w-[130px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">▶ 사용법 따라 하기</Button><button type="button" data-studio-tour-replay class="flex h-11 shrink-0 items-center rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-[12px] font-semibold text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">스튜디오 둘러보기</button>
      </div>
      <p class="x-subtitle x-rise mt-3 max-w-[720px]" style="--i:1">한 편을 만들 때 어디서부터 시작할지 고르세요. 한 컷만 빨리 만들 때는 위쪽 「영상」으로 바로 가면 돼요.</p>
      <div class="x-rise mt-10 flex items-center gap-3" style="--i:2">
        <span class="flex h-8 w-8 items-center justify-center rounded-full border border-(--x-border-strong) bg-(--x-chip) text-[13px] font-bold text-(--x-text)">1</span>
        <span class="text-[14px] font-medium text-(--x-text)">대본·아이디어</span><span class="text-(--x-text-3)">→</span>
        <span class="flex h-8 w-8 items-center justify-center rounded-full border border-(--x-border-strong) bg-(--x-chip) text-[13px] font-bold text-(--x-text)">2</span>
        <span class="text-[14px] font-medium text-(--x-text)">인물·공간</span><span class="text-(--x-text-3)">→</span>
        <span class="flex h-8 w-8 items-center justify-center rounded-full border border-(--x-border-strong) bg-(--x-chip) text-[13px] font-bold text-(--x-text)">3</span>
        <span class="text-[14px] font-medium text-(--x-text)">연출(둘 중 하나)</span><span class="text-(--x-text-3)">→</span>
        <span class="flex h-8 w-8 items-center justify-center rounded-full border border-(--x-border-strong) bg-(--x-chip) text-[13px] font-bold text-(--x-text)">4</span>
        <span class="text-[14px] font-medium text-(--x-text)">영상으로 보내기</span>
      </div>
      <div class="mt-10 grid grid-cols-4 gap-6 pb-4">
        <a href="#screen-41" class="block cursor-pointer"><Card data-tour="studio-flex" class="x-rise x-lift gap-0 h-full min-h-[232px] py-0 border-(--x-border) bg-(--x-card) text-(--x-text)" style="--i:1"><CardContent class="flex h-full flex-col p-7"><ToolIcon tool="Flex Board" /><CardTitle class="mt-5 text-[17px] font-bold tracking-[-0.2px] text-(--x-text-strong)">Flex Board</CardTitle><p class="x-eyebrow mt-2">대본으로 시작</p><p class="mt-2 text-[13px] leading-relaxed text-(--x-text-2)">대본을 컷으로 나누고 컷마다 그림을 고쳐요</p><p class="mt-auto pt-6 text-[13px] font-semibold text-(--x-brand)">시작하기 →</p></CardContent></Card></a>
        <a href="#screen-42" class="block cursor-pointer"><Card data-tour="studio-blocking" class="x-rise x-lift gap-0 h-full min-h-[232px] py-0 border-(--x-border) bg-(--x-card) text-(--x-text)" style="--i:2"><CardContent class="flex h-full flex-col p-7"><ToolIcon tool="Blocking Board" /><CardTitle class="mt-5 text-[17px] font-bold tracking-[-0.2px] text-(--x-text-strong)">Blocking Board</CardTitle><p class="x-eyebrow mt-2">동선·카메라부터</p><p class="mt-2 text-[13px] leading-relaxed text-(--x-text-2)">인물 위치와 카메라를 3D로 먼저 잡아요</p><p class="mt-auto pt-6 text-[13px] font-semibold text-(--x-brand)">시작하기 →</p></CardContent></Card></a>
        <a href="#screen-09" class="block cursor-pointer"><Card class="x-rise x-lift gap-0 h-full min-h-[232px] py-0 border-(--x-border) bg-(--x-card) text-(--x-text)" style="--i:3"><CardContent class="flex h-full flex-col p-7"><ToolIcon tool="Turn" /><CardTitle class="mt-5 text-[17px] font-bold tracking-[-0.2px] text-(--x-text-strong)">Turn</CardTitle><p class="x-eyebrow mt-2">공간부터</p><p class="mt-2 text-[13px] leading-relaxed text-(--x-text-2)">사진 한 장으로 360° 세트를 만들어요</p><p class="mt-auto pt-6 text-[13px] font-semibold text-(--x-brand)">시작하기 →</p></CardContent></Card></a>
        <a href="#screen-13" class="block cursor-pointer"><Card data-tour="studio-onecut" class="x-rise x-lift gap-0 h-full min-h-[232px] py-0 border-(--x-border) bg-(--x-card) text-(--x-text)" style="--i:4"><CardContent class="flex h-full flex-col p-7"><ToolIcon tool="영상 생성" /><CardTitle class="mt-5 text-[17px] font-bold tracking-[-0.2px] text-(--x-text-strong)">영상 생성</CardTitle><p class="x-eyebrow mt-2">바로 한 컷</p><p class="mt-2 text-[13px] leading-relaxed text-(--x-text-2)">설명과 참조 이미지로 영상 한 컷을 바로 만들어요</p><p class="mt-auto pt-6 text-[13px] font-semibold text-(--x-brand)">시작하기 →</p></CardContent></Card></a>
      </div>
    </main>
  </div>
</section>
</template>