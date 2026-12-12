<!-- 04 PC · 공통 메뉴(스튜디오 ▾ 열림) — Figma 1208_대표공지_VIVE_AI 1:805 · rebuilt as shadcn + Tailwind flex · static mock, no logic/API. Same home body as pc-03 plus the open Studio dropdown (static Card overlay). Dropdown descriptions missing in the previous file restored from Figma. -->
<script setup>
import { Compass, Globe, Pencil } from '@lucide/vue'
import { ref } from 'vue'

const sidebarOpen = ref(true)

// 스튜디오 드롭다운: 이 화면이 '열림' 상태라 기본 표시.
const showStudio = ref(true)
</script>

<template>
<section id="screen-04" class="screen x-polish" data-title="04 PC · 공통 메뉴(스튜디오 ▾ 열림)" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover"></a>
    <Button variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)" @click="showStudio = !showStudio">스튜디오 ▾</Button>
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
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 w-[108px] shrink-0 justify-between whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px]">개인 ✦ 52,587</span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>

  <div class="flex">
    <aside class="flex w-[206px] shrink-0 flex-col gap-0 overflow-hidden border-r border-(--x-border) px-2.5 py-3" v-show="sidebarOpen">
      <p class="px-2 pt-[8px] pb-[8px] text-[10px] text-(--x-text-3)">메뉴 찾기</p>
      <Button as="a" href="#screen-03" variant="ghost" class="h-[31px] justify-start whitespace-nowrap px-3 text-[13px] text-(--x-text)">홈</Button>
      <div class="flex h-[37px] items-center rounded-md border border-(--x-border) bg-(--x-card) px-2">
        <span class="px-2 text-[13px]">홈</span>
      </div>
      <Button as="a" href="#screen-18" variant="ghost" class="h-[37px] px-3 justify-between whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
      <p class="px-2 pt-3 pb-1 text-[10px] text-(--x-text-3)">스튜디오</p>
      <Button as="a" href="#screen-06" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">어떻게 시작할까요?</Button>
      <p class="px-2 pt-3 pb-1 text-[10px] text-(--x-text-3)">인물·공간 준비</p>
      <Button as="a" href="#screen-07" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">캐릭터 시트</Button>
      <Button as="a" href="#screen-08" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 시트</Button>
      <Button as="a" href="#screen-09" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">Turn</Button>
      <p class="px-2 pt-3 pb-1 text-[10px] text-(--x-text-3)">연출 — 둘 중 하나</p>
      <Button as="a" href="#screen-41" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">Flex Board</Button>
      <Button as="a" href="#screen-42" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">Blocking Board</Button>
      <p class="px-2 pt-3 pb-1 text-[10px] text-(--x-text-3)">이미지</p>
      <Button as="a" href="#screen-10" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 생성</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 업스케일</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 지우기</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[11px] text-(--x-text)">옷 바꾸기</Button>
      <p class="px-2 pt-3 pb-1 text-[10px] text-(--x-text-3)">영상</p>
      <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[11px] text-(--x-text)">영상 생성</Button>
      <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
      <p class="px-2 pt-3 pb-1 text-[10px] text-(--x-text-3)">오디오 · 커뮤니티</p>
      <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
      <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[11px] text-(--x-text)">전체 도구 보기</Button>
      <div class="flex-1" />
      <Button variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[10px] text-(--x-text-3)" @click="sidebarOpen = false">« 메뉴 접기</Button>
    </aside>

    <main class="min-w-0 flex-1 px-[56px] py-6">
      <div class="flex items-center gap-[16px]">
        <h1 class="text-[21px] font-semibold">무엇을 만들까요?</h1>
        <Button as="a" href="#screen-24" variant="outline" class="h-[29px] w-[130px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">▶ 사용법 따라 하기</Button>
      </div>
      <p class="mt-0 text-[11px] text-(--x-text-3)">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>

      <div class="mt-0 grid grid-cols-3 gap-[16px]">
        <a href="#screen-41" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[20px] py-[16px]">
            <ToolIcon tool="Flex Board" /><p class="text-[10px] text-(--x-text-3)">01 · 스토리보드</p>
            <CardTitle class="mt-0 text-[17px] text-(--x-text)">Flex Board</CardTitle>
            <p class="mt-0 text-[11px] text-(--x-text-3)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p>
          </CardContent>
        </Card></a>
        <a href="#screen-42" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[20px] py-[16px]">
            <ToolIcon tool="Blocking Board" /><p class="text-[10px] text-(--x-text-3)">02 · 3D 리허설</p>
            <CardTitle class="mt-0 text-[18px] text-(--x-text)">Blocking Board</CardTitle>
            <p class="mt-0 text-[11px] text-(--x-text-3)">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</p>
          </CardContent>
        </Card></a>
        <a href="#screen-09" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[20px] py-[16px]">
            <ToolIcon tool="Turn" /><p class="text-[10px] text-(--x-text-3)">03 · 가상 세트</p>
            <CardTitle class="mt-0 text-[19px] text-(--x-text)">Turn</CardTitle>
            <p class="mt-0 text-[10px] text-(--x-text-3)">사진 한 장으로 360° 세트를 만듭니다.</p>
          </CardContent>
        </Card></a>
      </div>

      <div class="mt-0 flex items-center gap-3 pt-[24px]">
        <h2 class="text-[14px] font-semibold">프로젝트 · 최근 에셋</h2>
        <Button as="a" href="#screen-18" variant="outline" class="h-[33px] w-[92px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">모두 보기 →</Button>
      </div>
      <div class="mt-0 flex flex-wrap gap-[16px] pt-[12px]">
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="text-[10px] text-(--x-text-3)">인물</p><p class="mt-1 text-[14px] font-medium">아빠 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[10px] text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="text-[10px] text-(--x-text-3)">인물</p><p class="mt-1 text-[14px] font-medium">엄마 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[10px] text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="text-[10px] text-(--x-text-3)">인물</p><p class="mt-1 text-[14px] font-medium">아들 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[10px] text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="text-[10px] text-(--x-text-3)">인물</p><p class="mt-1 text-[14px] font-medium">아기 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[10px] text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="text-[10px] text-(--x-text-3)">배경</p><p class="mt-1 text-[12px] font-medium">집 앞 정면 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[10px] text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="text-[10px] text-(--x-text-3)">배경</p><p class="mt-1 text-[12px] font-medium">차 실내 전체 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[10px] text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="text-[10px] text-(--x-text-3)">배경</p><p class="mt-1 text-[12px] font-medium">차 실내 운전석 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[10px] text-(--x-text-3)">프로젝트 없음</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-18" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">프로젝트로 옮기기</Button><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="text-[10px] text-(--x-text-3)">소품</p><p class="mt-1 text-[12px] font-medium">아기 카시트·쪽쪽이 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[10px] text-(--x-text-3)">안3 가족 SUV 광고 › 소품</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="text-[10px] text-(--x-text-3)">배경</p><p class="mt-1 text-[10px] leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(가로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[10px] text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-0 py-0 w-[200px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><p class="text-[10px] text-(--x-text-3)">배경</p><p class="mt-1 text-[10px] leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(세로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[10px] text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-1.5"><Button as="a" href="#screen-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
      </div>

      <div class="mt-0 flex items-baseline gap-3 pt-[28px]">
        <h2 class="text-[14px] font-semibold">모든 컷을 연출하세요</h2>
        <p class="text-[10px] text-(--x-text-3)">컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다.</p>
      </div>
      <div class="mt-0 grid grid-cols-3 gap-[16px] pt-[12px]">
        <a href="#screen-41" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[16px] pt-[16px] pb-[16px]">
            <ToolIcon tool="Flex Board" /><div class="flex items-center gap-2"><CardTitle class="text-[15px] text-(--x-text)">Flex Board</CardTitle><div class="flex-1" /><span class="text-[11px]">열기 →</span></div>
            <p class="mt-[4px] text-[11px] italic text-(--x-text-3)">시나리오 → 6~36컷 스토리보드</p>
          </CardContent>
        </Card></a>
        <a href="#screen-42" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[16px] pt-[16px] pb-[16px]">
            <ToolIcon tool="Blocking Board" /><div class="flex items-center gap-2"><CardTitle class="text-[16px] text-(--x-text)">Blocking Board</CardTitle><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">BETA</span><div class="flex-1" /><span class="text-[11px]">열기 →</span></div>
            <p class="mt-[4px] text-[10px] italic text-(--x-text-3)">동선을 그리고 3D로 미리 보기</p>
          </CardContent>
        </Card></a>
        <a href="#screen-09" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[16px] pt-[16px] pb-[16px]">
            <ToolIcon tool="Turn" /><div class="flex items-center gap-2"><CardTitle class="text-[17px] text-(--x-text)">Turn</CardTitle><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[10px] font-bold text-black">신규</span><div class="flex-1" /><span class="text-[11px]">열기 →</span></div>
            <p class="mt-[4px] text-[10px] italic text-(--x-text-3)">사진 한 장 → 360° 세트</p>
          </CardContent>
        </Card></a>
      </div>

      <div class="mt-0 flex items-center gap-3 pt-[28px]">
        <h2 class="text-[14px] font-semibold">더 많은 도구</h2>
        <p class="text-[10px] text-(--x-text-3)">이미지·영상·오디오 도구 22개</p>
        <div class="flex-1" />
        <Button as="a" href="#screen-12" variant="outline" class="h-[33px] w-[120px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">전체 도구 보기 →</Button>
      </div>
      <div class="mt-0 flex flex-wrap gap-3 pt-[12px] pb-4">
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Director's Cut" /><p class="text-[12px] font-bold">Director's Cut</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">그림체 + 대본 → 9컷 스토리보드</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Art Director Pro" /><p class="text-[12px] font-bold">Art Director Pro</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">모든 컷에서 같은 인물</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="SceneSnap" /><p class="text-[15px] font-bold">SceneSnap</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">이미지 1장에서 키프레임 6장</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="YouTube Ref" /><p class="text-[13px] font-bold">YouTube Ref</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">유튜브 영상의 느낌으로 스토리보드</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Director's Sequence" /><p class="text-[13px] font-bold">Director's Sequence</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">키프레임 + 줄거리 → 8장면</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Face Swap" /><p class="text-[14px] font-bold">Face Swap</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">원래 얼굴을 다른 얼굴로 정확히</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Expression Transformer" /><p class="text-[13px] font-bold">Expression Transformer</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">표정·시점·크기를 바꿔요</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="ClothSwap" /><p class="text-[15px] font-bold">ClothSwap</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">옷 부분을 칠하면 참고 옷으로</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="이미지 업스케일" /><p class="text-[12px] font-bold">이미지 업스케일</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">저화질 사진 → 4K (Topaz)</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="배경 지우기" /><p class="text-[12px] font-bold">배경 지우기</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">인물만 남기고 배경은 투명하게</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="CineGrade · AI 색보정" /><p class="text-[11px] font-bold">CineGrade · AI 색보정</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">영화 장면의 색을 AI가 그대로</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Cinematic Image Blender" /><p class="text-[13px] font-bold">Cinematic Image Blender</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">인물 + 배경 합치기</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Auto Angle Generator" /><p class="text-[13px] font-bold">Auto Angle Generator</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">이미지 1장에서 최대 34각도</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="SpinAngle" /><p class="text-[14px] font-bold">SpinAngle</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">원 위에서 카메라 자리 고르기</p></CardContent></Card></a>
        <a href="#screen-12" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Arrow View" /><p class="text-[14px] font-bold">Arrow View</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">화살표를 그리면 그 시점으로</p></CardContent></Card></a>
        <a href="#screen-16" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="Lip Sync" /><p class="text-[13px] font-bold">Lip Sync</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">어떤 목소리에도 입 모양 맞추기</p></CardContent></Card></a>
        <a href="#screen-17" class="contents"><Card class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="p-3"><ToolIcon tool="SeedAudio" /><p class="text-[15px] font-bold">SeedAudio</p><p class="mt-1 text-[10px] italic text-(--x-text-3)">스튜디오 · 보이스 · 드라마 · 템플릿</p></CardContent></Card></a>
      </div>
    </main>
  </div>
  <Card v-show="showStudio" class="x-popover absolute top-[52px] left-[157px] z-10 w-[500px] gap-0 border-(--x-border) bg-(--x-card) py-0 shadow-xl text-(--x-text)">
    <CardContent class="space-y-1 p-[8px]">
      <div>
        <p class="pt-[8px] pb-[4px] text-[10px] text-(--x-text-3)">시작</p>
        <a href="#screen-06" class="contents"><div class="flex min-h-[53px] flex-col justify-center rounded-lg px-[8px] py-[8px] hover:bg-(--x-chip)"><p class="text-[12px] font-bold">어떻게 시작할까요?</p><p class="mt-0 text-[10px] italic text-(--x-text-3)">대본·동선·공간 중 어디서 시작할지 골라요</p></div></a>
      </div>
      <div class="flex gap-1">
        <div class="flex flex-1 flex-col gap-[2px]">
          <p class="pt-[8px] pb-[4px] text-[10px] text-(--x-text-3)">인물·공간 준비</p>
          <a href="#screen-07" class="contents"><div class="flex min-h-[53px] flex-col justify-center rounded-lg px-[8px] py-[8px] hover:bg-(--x-chip)"><p class="text-[12px] font-bold">캐릭터 시트</p><p class="mt-0 text-[10px] italic text-(--x-text-3)">얼굴·의상·소품 → 시트 · 차기</p></div></a>
          <a href="#screen-08" class="contents"><div class="flex min-h-[53px] flex-col justify-center rounded-lg px-[8px] py-[8px] hover:bg-(--x-chip)"><p class="text-[12px] font-bold">배경 시트</p><p class="mt-0 text-[10px] italic text-(--x-text-3)">위에서 본 배치 → 시트 · 차기</p></div></a>
          <a href="#screen-09" class="contents"><div class="flex min-h-[53px] flex-col justify-center rounded-lg px-[8px] py-[8px] hover:bg-(--x-chip)"><div class="flex items-center gap-2"><p class="text-[14px] font-bold">Turn</p><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[10px] font-bold text-black">신규</span></div><p class="mt-0 text-[10px] italic text-(--x-text-3)">360° 공간 → 에셋</p></div></a>
        </div>
        <div class="flex flex-1 flex-col gap-[2px]">
          <p class="pt-[8px] pb-[4px] text-[10px] text-(--x-text-3)">연출 — 둘 중 하나를 골라요</p>
          <a href="#screen-41" class="contents"><div class="flex min-h-[53px] flex-col justify-center rounded-lg px-[8px] py-[8px] hover:bg-(--x-chip)"><p class="text-[13px] font-bold">Flex Board</p><p class="mt-0 text-[10px] italic text-(--x-text-3)">대본 → 컷 → 영상</p></div></a>
          <a href="#screen-42" class="contents"><div class="flex min-h-[53px] flex-col justify-center rounded-lg px-[8px] py-[8px] hover:bg-(--x-chip)"><p class="text-[13px] font-bold">Blocking Board</p><p class="mt-0 text-[10px] italic text-(--x-text-3)">동선·카메라 → 영상</p></div></a>
        </div>
      </div>
    </CardContent>
  </Card>
</section>
</template>
