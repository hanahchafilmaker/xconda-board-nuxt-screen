<!-- 03 PC · 로그인 후 홈 — Figma 1208_대표공지_VIVE_AI 1:227 · rebuilt as shadcn + Tailwind flex · static mock, no logic/API. Text kept exactly as designed; sidebar items missing in the previous file (캐릭터 시트 / 배경 시트) restored from Figma. Full natural height: no internal scroll, all home content shown. -->
<script setup>
import { ref } from 'vue'
import { Compass, Globe, Pencil } from '@lucide/vue'

const sidebarOpen = ref(true)
</script>

<template>
<section id="screen-03" class="screen x-polish" data-title="03 PC · 로그인 후 홈" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-23" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">AI에게 물어보기</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3 text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">이용 신청</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent w-9 px-0 justify-center text-[12px] text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
    <Button as="a" href="#screen-03" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 w-[108px] shrink-0 justify-between whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px]">개인 ✦ 52,587</span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>

  <div class="flex">
    <aside class="flex w-[206px] shrink-0 flex-col gap-0 overflow-hidden border-r border-(--x-border) px-2.5 py-3" v-show="sidebarOpen">
      <p class="px-2 pt-[8px] pb-[8px] x-aux">메뉴 찾기</p>
      <Button as="a" href="#screen-03" variant="ghost" class="h-[31px] justify-start whitespace-nowrap px-3 text-[13px] text-(--x-text)">홈</Button>
      <div class="flex h-[37px] items-center rounded-md border border-(--x-border) bg-(--x-card) px-2">
        <span class="px-2 text-[13px]">홈</span>
      </div>
      <Button as="a" href="#screen-18" variant="ghost" class="h-[37px] px-3 justify-between whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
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
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[11px] text-(--x-text)">옷 바꾸기</Button>
      <p class="px-2 pt-3 pb-1 x-aux">영상</p>
      <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[11px] text-(--x-text)">영상 생성</Button>
      <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
      <p class="px-2 pt-3 pb-1 x-aux">오디오 · 커뮤니티</p>
      <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
      <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[11px] text-(--x-text)">전체 도구 보기</Button>
      <div class="flex-1" />
      <Button variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap x-aux" @click="sidebarOpen = false">« 메뉴 접기</Button>
    </aside>

    <main class="min-w-0 flex-1 x-page-pc pt-10 pb-16">
      <div class="flex items-center gap-[16px]">
        <h1 class="x-h1">무엇을 만들까요?</h1>
        <Button as="a" href="#screen-24" variant="outline" class="h-[29px] w-[130px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">▶ 사용법 따라 하기</Button>
      </div>
      <p class="x-subtitle mt-2">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>

      <div class="mt-8 grid grid-cols-3 gap-5">
        <a href="#screen-41" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[20px] py-[16px]">
            <ToolIcon tool="Flex Board" /><p class="x-eyebrow mt-4">01 · 스토리보드</p>
            <CardTitle class="mt-2 text-[20px] font-bold tracking-[-0.3px] text-(--x-text-strong)">Flex Board</CardTitle>
            <p class="mt-2 text-[13px] leading-relaxed text-(--x-text-2)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p>
          </CardContent>
        </Card></a>
        <a href="#screen-42" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[20px] py-[16px]">
            <ToolIcon tool="Blocking Board" /><p class="x-eyebrow mt-4">02 · 3D 리허설</p>
            <CardTitle class="mt-2 text-[20px] font-bold tracking-[-0.3px] text-(--x-text-strong)">Blocking Board</CardTitle>
            <p class="mt-2 text-[13px] leading-relaxed text-(--x-text-2)">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</p>
          </CardContent>
        </Card></a>
        <a href="#screen-09" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[20px] py-[16px]">
            <ToolIcon tool="Turn" /><p class="x-eyebrow mt-4">03 · 가상 세트</p>
            <CardTitle class="mt-2 text-[20px] font-bold tracking-[-0.3px] text-(--x-text-strong)">Turn</CardTitle>
            <p class="mt-2 text-[13px] leading-relaxed text-(--x-text-2)">사진 한 장으로 360° 세트를 만듭니다.</p>
          </CardContent>
        </Card></a>
      </div>

      <div class="x-section-head mt-12">
        <h2 class="x-h2">프로젝트 · 최근 에셋</h2>
        <Button as="a" href="#screen-18" variant="outline" class="h-9 whitespace-nowrap border-(--x-border) bg-transparent px-4 text-[13px] font-medium text-(--x-text)">모두 보기 →</Button>
      </div>
      <div class="mt-5 flex flex-wrap gap-5">
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="x-aux">인물</p><p class="mt-1 text-[14px] font-medium">아빠 <Pencil :size="13" aria-hidden="true" class="ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)" /></p><p class="mt-1 x-aux">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="x-aux">인물</p><p class="mt-1 text-[14px] font-medium">엄마 <Pencil :size="13" aria-hidden="true" class="ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)" /></p><p class="mt-1 x-aux">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="x-aux">인물</p><p class="mt-1 text-[14px] font-medium">아들 <Pencil :size="13" aria-hidden="true" class="ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)" /></p><p class="mt-1 x-aux">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="x-aux">인물</p><p class="mt-1 text-[14px] font-medium">아기 <Pencil :size="13" aria-hidden="true" class="ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)" /></p><p class="mt-1 x-aux">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="x-aux">배경</p><p class="mt-1 text-[12px] font-medium">집 앞 정면 <Pencil :size="13" aria-hidden="true" class="ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)" /></p><p class="mt-1 x-aux">안3 가족 SUV 광고 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="x-aux">배경</p><p class="mt-1 text-[12px] font-medium">차 실내 전체 <Pencil :size="13" aria-hidden="true" class="ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)" /></p><p class="mt-1 x-aux">안3 가족 SUV 광고 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="x-aux">배경</p><p class="mt-1 text-[12px] font-medium">차 실내 운전석 <Pencil :size="13" aria-hidden="true" class="ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)" /></p><p class="mt-1 x-aux">프로젝트 없음</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-18" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">프로젝트로 옮기기</Button><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="x-aux">소품</p><p class="mt-1 text-[12px] font-medium">아기 카시트·쪽쪽이 <Pencil :size="13" aria-hidden="true" class="ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)" /></p><p class="mt-1 x-aux">안3 가족 SUV 광고 › 소품</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="x-aux">배경</p><p class="mt-1 text-[11px] leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(가로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)" /></p><p class="mt-1 x-aux">Seedream 배너 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="x-aux">배경</p><p class="mt-1 text-[11px] leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(세로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 inline shrink-0 align-[-2px] text-(--x-text-3)" /></p><p class="mt-1 x-aux">Seedream 배너 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
      </div>

      <div class="x-section-head mt-12">
        <h2 class="x-h2">모든 컷을 연출하세요</h2>
        <p class="x-aux">컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다.</p>
      </div>
      <div class="mt-5 grid grid-cols-3 gap-5">
        <a href="#screen-41" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[16px] pt-[16px] pb-[16px]">
            <ToolIcon tool="Flex Board" /><div class="flex items-center gap-2"><CardTitle class="text-[14px] text-(--x-text)">Flex Board</CardTitle><div class="flex-1" /><span class="text-[11px]">열기 →</span></div>
            <p class="mt-[4px] italic x-aux">시나리오 → 6~36컷 스토리보드</p>
          </CardContent>
        </Card></a>
        <a href="#screen-42" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[16px] pt-[16px] pb-[16px]">
            <ToolIcon tool="Blocking Board" /><div class="flex items-center gap-2"><CardTitle class="">Blocking Board</CardTitle><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">BETA</span><div class="flex-1" /><span class="text-[11px]">열기 →</span></div>
            <p class="mt-[4px] italic x-aux">동선을 그리고 3D로 미리 보기</p>
          </CardContent>
        </Card></a>
        <a href="#screen-09" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[16px] pt-[16px] pb-[16px]">
            <ToolIcon tool="Turn" /><div class="flex items-center gap-2"><CardTitle class="">Turn</CardTitle><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">신규</span><div class="flex-1" /><span class="text-[11px]">열기 →</span></div>
            <p class="mt-[4px] italic x-aux">사진 한 장 → 360° 세트</p>
          </CardContent>
        </Card></a>
      </div>

      <div class="x-section-head mt-12">
        <h2 class="x-h2">더 많은 도구</h2>
        <p class="x-aux">이미지·영상·오디오 도구 19개</p>
        <div class="flex-1" />
        <Button as="a" href="#screen-12" variant="outline" class="h-[33px] w-[120px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">전체 도구 보기 →</Button>
      </div>
      <div class="mt-5 flex flex-wrap gap-5 pb-4">
        <a href="#screen-10" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="이미지 생성" /><p class="mt-3 text-[14px] font-bold text-(--x-text-strong)">이미지 생성</p><p class="mt-1 italic x-aux">Seedream 5.5 · GPT Image 2 · Nano Banana 등</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Director's Cut" /><p class="mt-3 text-[14px] font-bold text-(--x-text-strong)">Director's Cut</p><p class="mt-1 italic x-aux">그림체 + 대본 → 9컷 스토리보드</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Art Director Pro" /><p class="mt-3 text-[14px] font-bold text-(--x-text-strong)">Art Director Pro</p><p class="mt-1 italic x-aux">이미지 1장에서 키프레임 6장</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="SceneSnap" /><p class="mt-3 text-[14px] font-bold text-(--x-text-strong)">SceneSnap</p><p class="mt-1 italic x-aux">모든 컷에서 같은 인물</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="YouTube Ref" /><p class="text-[13px] font-bold">YouTube Ref</p><p class="mt-1 italic x-aux">유튜브 영상의 느낌으로 스토리보드</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Director's Sequence" /><p class="text-[13px] font-bold">Director's Sequence</p><p class="mt-1 italic x-aux">키프레임 + 줄거리 → 8장면</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Face Swap" /><p class="text-[14px] font-bold">Face Swap</p><p class="mt-1 italic x-aux">원래 얼굴을 다른 얼굴로 정확히</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Expression Transformer" /><p class="text-[13px] font-bold">Expression Transformer</p><p class="mt-1 italic x-aux">표정·시점·크기를 바꿔요</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="ClothSwap" /><p class="text-[14px] font-bold">ClothSwap</p><p class="mt-1 italic x-aux">옷 부분을 칠하면 참고 옷으로</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="이미지 업스케일" /><p class="mt-3 text-[14px] font-bold text-(--x-text-strong)">이미지 업스케일</p><p class="mt-1 italic x-aux">저화질 사진 → 4K (Topaz)</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="배경 지우기" /><p class="mt-3 text-[14px] font-bold text-(--x-text-strong)">배경 지우기</p><p class="mt-1 italic x-aux">인물만 남기고 배경은 투명하게</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="CineGrade · AI 색보정" /><p class="text-[11px] font-bold">CineGrade · AI 색보정</p><p class="mt-1 italic x-aux">영화 장면의 색을 AI가 그대로</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Cinematic Image Blender" /><p class="text-[13px] font-bold">Cinematic Image Blender</p><p class="mt-1 italic x-aux">인물 + 배경 합치기</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Auto Angle Generator" /><p class="text-[13px] font-bold">Auto Angle Generator</p><p class="mt-1 italic x-aux">이미지 1장에서 최대 34각도</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="SpinAngle" /><p class="text-[14px] font-bold">SpinAngle</p><p class="mt-1 italic x-aux">원 위에서 카메라 자리 고르기</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Arrow View" /><p class="text-[14px] font-bold">Arrow View</p><p class="mt-1 italic x-aux">화살표를 그리면 그 시점으로</p></CardContent></Card></a>
        <a href="#screen-13" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="영상 생성" /><p class="mt-3 text-[14px] font-bold text-(--x-text-strong)">영상 생성</p><p class="mt-1 italic x-aux">Seedance 2.5 · Kling 4.0 · Veo 3.1 등</p></CardContent></Card></a>
        <a href="#screen-16" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Lip Sync" /><p class="text-[13px] font-bold">Lip Sync</p><p class="mt-1 italic x-aux">어떤 목소리에도 입 모양 맞추기</p></CardContent></Card></a>
        <a href="#screen-17" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="SeedAudio" /><p class="text-[14px] font-bold">SeedAudio</p><p class="mt-1 italic x-aux">스튜디오 · 보이스 · 드라마 · 템플릿</p></CardContent></Card></a>
      </div>
    </main>
  </div>
</section>
</template>
