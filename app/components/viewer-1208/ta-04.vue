<!-- 04 태블릿 · 공통 메뉴(스튜디오 ▾ 열림) — PC pc-04.vue 기반 768×1024 세로 재배열 · Figma 1208_대표공지_VIVE_AI 1:805 · rebuilt as shadcn + Tailwind flex · static mock, no logic/API. Text kept exactly as designed. Top bar: logo + AI에게 제작 맡기기 버튼 + login/profile; other nav in menu panel (mo-02 pattern). Sidebar becomes a horizontal tab strip. -->
<script setup>
import { ref } from 'vue'
import { Menu, Compass, Globe, Pencil } from '@lucide/vue'
const showNav = ref(true)
</script>
<template>
<section id="screen-ta-04" class="screen x-polish flex flex-col" data-title="04 태블릿 · 공통 메뉴(스튜디오 ▾ 열림)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-[56px] items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <details class="relative shrink-0"><summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) text-[14px] text-(--x-text)"><Menu :size="14" /></summary><div class="absolute right-0 top-[40px] z-20 w-[280px] rounded-md border border-(--x-border) bg-(--x-card) p-2 shadow-xl"><Button as="a" href="#screen-ta-06" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">스튜디오 ▾</Button><Button as="a" href="#screen-ta-10" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">이미지 ▾</Button><Button as="a" href="#screen-ta-13" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">영상 ▾</Button><Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">오디오</Button><Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">커뮤니티</Button><Button as="a" href="#screen-ta-45" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">Workspace</Button><Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">Hub</Button><Button as="a" href="#screen-ta-20" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">요금</Button><Button as="a" href="#screen-ta-43" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-ta-46" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">이용 신청</Button><Button as="a" href="#screen-ta-04" variant="ghost" class="h-[34px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</Button><Button as="a" href="#screen-ta-04" variant="ghost" class="h-[34px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button><div class="flex items-center justify-between px-2 py-1.5"><span class="text-[13px]">프로젝트</span><span class="text-[12px] text-(--x-text-3)">29</span></div><Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[34px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">새 소식</Button></div></details>
    <div class="flex-1" />
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[14px]">개인 ✦ 52,587</span></a>
    <a href="#screen-ta-05" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>

  <nav v-show="showNav" class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-[32px] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">메뉴 찾기</p>
    <a href="#screen-ta-03" class="contents"><div class="flex items-center rounded-md border border-(--x-border) bg-(--x-card) px-2 py-1.5">
      <span class="px-2 text-[13px]">홈</span>
    </div></a>
    <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] justify-between whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">스튜디오</p>
    <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">어떻게 시작할까요?</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">인물·공간 준비</p>
    <Button as="a" href="#screen-ta-07" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">캐릭터 시트</Button>
    <Button as="a" href="#screen-ta-08" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 시트</Button>
    <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">Turn</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">연출 — 둘 중 하나</p>
    <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Flex Board</Button>
    <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">Blocking Board</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">이미지</p>
    <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 생성</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 업스케일</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 지우기</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">옷 바꾸기</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">영상</p>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">영상 생성</Button>
    <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[12px] text-(--x-text-3)">오디오 · 커뮤니티</p>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">전체 도구 보기</Button>
    <Button @click="showNav = !showNav" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text-3)">« 메뉴 접기</Button>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>

  <div class="flex min-h-0 flex-1 flex-col overflow-y-auto px-[32px] py-4">

    <main class="min-w-0 flex-1">
      <div class="flex items-center gap-3">
        <h1 class="text-[20px] font-semibold">무엇을 만들까요?</h1>
        <Button as="a" href="#screen-ta-24" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">▶ 사용법 따라 하기</Button>
      </div>
      <p class="mt-2 text-[12px] text-(--x-text-3)">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>

      <div class="mt-2 grid grid-cols-2 gap-3">
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
          <CardContent class="p-4">
            <ToolIcon tool="Flex Board" /><p class="text-[12px] text-(--x-text-3)">01 · 스토리보드</p>
            <CardTitle class="mt-1 text-[16px] text-(--x-text)">Flex Board</CardTitle>
            <p class="mt-2 text-[12px] text-(--x-text-3)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p>
          </CardContent>
        </Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
          <CardContent class="p-4">
            <ToolIcon tool="Blocking Board" /><p class="text-[12px] text-(--x-text-3)">02 · 3D 리허설</p>
            <CardTitle class="mt-1 text-[20px] text-(--x-text)">Blocking Board</CardTitle>
            <p class="mt-2 text-[12px] text-(--x-text-3)">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</p>
          </CardContent>
        </Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
          <CardContent class="p-4">
            <ToolIcon tool="Turn" /><p class="text-[12px] text-(--x-text-3)">03 · 가상 세트</p>
            <CardTitle class="mt-1 text-[20px] text-(--x-text)">Turn</CardTitle>
            <p class="mt-2 text-[12px] text-(--x-text-3)">사진 한 장으로 360° 세트를 만듭니다.</p>
          </CardContent>
        </Card>
      </div>

      <div class="mt-3 flex items-center gap-3">
        <h2 class="text-[14px] font-semibold">프로젝트 · 최근 에셋</h2>
        <Button as="a" href="#screen-ta-19" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">모두 보기 →</Button>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3">
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[12px] font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-[14px] font-medium">아빠 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[12px] text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-[4px] flex flex-col gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-35" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[12px] font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-[14px] font-medium">엄마 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[12px] text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-[4px] flex flex-col gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-35" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[12px] font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-[14px] font-medium">아들 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[12px] text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-[4px] flex flex-col gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-35" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[12px] font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-[14px] font-medium">아기 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[12px] text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-[4px] flex flex-col gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-35" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[12px] font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-[12px] font-medium">집 앞 정면 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[12px] text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-[4px] flex flex-col gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-35" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[12px] font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-[12px] font-medium">차 실내 전체 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[12px] text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-[4px] flex flex-col gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-35" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[12px] font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-[12px] font-medium">차 실내 운전석 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[12px] text-(--x-text-3)">프로젝트 없음</p><div class="mt-[4px] flex flex-col gap-[4px]"><Button as="a" href="#screen-ta-18" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">프로젝트로 옮기기</Button><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-35" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[12px] font-semibold text-(--x-text-2)">소품</p><p class="mt-1 text-[12px] font-medium">아기 카시트·쪽쪽이 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[12px] text-(--x-text-3)">안3 가족 SUV 광고 › 소품</p><div class="mt-[4px] flex flex-col gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-35" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[12px] font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-[12px] leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(가로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[12px] text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-[4px] flex flex-col gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-35" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[12px] font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-[12px] leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(세로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-[12px] text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-[4px] flex flex-col gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-35" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">영상 만들기</Button></div></CardContent></Card>
      </div>

      <div class="mt-3 flex items-baseline gap-3">
        <h2 class="text-[14px] font-semibold">모든 컷을 연출하세요</h2>
        <p class="text-[12px] text-(--x-text-3)">컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다.</p>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3">
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
          <CardContent class="p-4">
            <ToolIcon tool="Flex Board" /><div class="flex items-center gap-2"><CardTitle class="text-[14px] text-(--x-text)">Flex Board</CardTitle><div class="flex-1" /><a href="#screen-ta-06" class="contents"><span class="text-[12px]">열기 →</span></a></div>
            <p class="mt-2 text-[12px] italic text-(--x-text-3)">시나리오 → 6~36컷 스토리보드</p>
          </CardContent>
        </Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
          <CardContent class="p-4">
            <ToolIcon tool="Blocking Board" /><div class="flex items-center gap-2"><CardTitle class="text-[16px] text-(--x-text)">Blocking Board</CardTitle><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">BETA</span><div class="flex-1" /><a href="#screen-ta-06" class="contents"><span class="text-[12px]">열기 →</span></a></div>
            <p class="mt-2 text-[12px] italic text-(--x-text-3)">동선을 그리고 3D로 미리 보기</p>
          </CardContent>
        </Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
          <CardContent class="p-4">
            <ToolIcon tool="Turn" /><div class="flex items-center gap-2"><CardTitle class="text-[16px] text-(--x-text)">Turn</CardTitle><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">신규</span><div class="flex-1" /><a href="#screen-ta-09" class="contents"><span class="text-[12px]">열기 →</span></a></div>
            <p class="mt-2 text-[12px] italic text-(--x-text-3)">사진 한 장 → 360° 세트</p>
          </CardContent>
        </Card>
      </div>

      <div class="mt-3 flex items-center gap-3">
        <h2 class="text-[14px] font-semibold">더 많은 도구</h2>
        <p class="text-[12px] text-(--x-text-3)">이미지·영상·오디오 도구 22개</p>
        <div class="flex-1" />
        <Button as="a" href="#screen-ta-12" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">전체 도구 보기 →</Button>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3 pb-4">
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="Director's Cut" /><p class="text-[12px] font-bold">Director's Cut</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">그림체 + 대본 → 9컷 스토리보드</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="Art Director Pro" /><p class="text-[12px] font-bold">Art Director Pro</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">모든 컷에서 같은 인물</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="SceneSnap" /><p class="text-[14px] font-bold">SceneSnap</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">이미지 1장에서 키프레임 6장</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="YouTube Ref" /><p class="text-[13px] font-bold">YouTube Ref</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">유튜브 영상의 느낌으로 스토리보드</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="Director's Sequence" /><p class="text-[13px] font-bold">Director's Sequence</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">키프레임 + 줄거리 → 8장면</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="Face Swap" /><p class="text-[14px] font-bold">Face Swap</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">원래 얼굴을 다른 얼굴로 정확히</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="Expression Transformer" /><p class="text-[13px] font-bold">Expression Transformer</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">표정·시점·크기를 바꿔요</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="ClothSwap" /><p class="text-[14px] font-bold">ClothSwap</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">옷 부분을 칠하면 참고 옷으로</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="이미지 업스케일" /><p class="text-[12px] font-bold">이미지 업스케일</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">저화질 사진 → 4K (Topaz)</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="CineGrade · AI 색보정" /><p class="text-[12px] font-bold">CineGrade · AI 색보정</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">영화 장면의 색을 AI가 그대로</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="Cinematic Image Blender" /><p class="text-[13px] font-bold">Cinematic Image Blender</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">인물 + 배경 합치기</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="Auto Angle Generator" /><p class="text-[13px] font-bold">Auto Angle Generator</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">이미지 1장에서 최대 34각도</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="SpinAngle" /><p class="text-[14px] font-bold">SpinAngle</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">원 위에서 카메라 자리 고르기</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="Arrow View" /><p class="text-[14px] font-bold">Arrow View</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">화살표를 그리면 그 시점으로</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="Lip Sync" /><p class="text-[13px] font-bold">Lip Sync</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">어떤 목소리에도 입 모양 맞추기</p></CardContent></Card>
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><ToolIcon tool="SeedAudio" /><p class="text-[14px] font-bold">SeedAudio</p><p class="mt-1 text-[12px] italic text-(--x-text-3)">스튜디오 · 보이스 · 드라마 · 템플릿</p></CardContent></Card>
      </div>
    </main>
  </div>
  <Card class="gap-2 absolute top-[56px] left-[16px] z-10 w-[482px] border-(--x-border) bg-(--x-card) shadow-xl text-(--x-text) py-0">
    <CardContent class="space-y-3 p-4">
      <div>
        <p class="text-[12px] text-(--x-text-3)">시작</p>
        <a href="#screen-ta-06" class="contents"><div class="rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-[12px] font-bold">어떻게 시작할까요?</p><p class="mt-0.5 text-[12px] italic text-(--x-text-3)">대본·동선·공간 중 어디서 시작할지 골라요</p></div></a>
      </div>
      <div>
        <p class="text-[12px] text-(--x-text-3)">인물·공간 준비</p>
        <a href="#screen-ta-07" class="contents"><div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-[12px] font-bold">캐릭터 시트</p><p class="text-[12px] italic text-(--x-text-3)">얼굴·의상·소품 → 시트 · 차기</p></div></a>
        <a href="#screen-ta-08" class="contents"><div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-[12px] font-bold">배경 시트</p><p class="text-[12px] italic text-(--x-text-3)">위에서 본 배치 → 시트 · 차기</p></div></a>
        <a href="#screen-ta-09" class="contents"><div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-[14px] font-bold">Turn</p><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">신규</span><p class="text-[12px] italic text-(--x-text-3)">360° 공간 → 에셋</p></div></a>
      </div>
      <div>
        <p class="text-[12px] text-(--x-text-3)">연출 — 둘 중 하나를 골라요</p>
        <a href="#screen-ta-41" class="contents"><div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-[13px] font-bold">Flex Board</p><p class="text-[12px] italic text-(--x-text-3)">대본 → 컷 → 영상</p></div></a>
        <a href="#screen-ta-42" class="contents"><div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-(--x-chip)"><p class="text-[13px] font-bold">Blocking Board</p><p class="text-[12px] italic text-(--x-text-3)">동선·카메라 → 영상</p></div></a>
      </div>
    </CardContent>
  </Card>
</section>
</template>
