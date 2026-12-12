<!-- 07 태블릿 · S-36 캐릭터 시트(차기) — PC pc-07.vue 기반 768×1024 세로 재배열 · Figma 1208_대표공지_VIVE_AI 1:2307 · rebuilt as shadcn + Tailwind flex · static mock, no logic/API. Text kept exactly as designed. Top bar: logo + AI 제작 맡기기 + 물어보기 버튼 + login/profile; other nav in menu panel (mo-02 pattern). Sidebar becomes a horizontal tab strip. -->
<script setup>
import { ref } from 'vue'
import { Menu, Compass, Globe } from '@lucide/vue'
const showNav = ref(true)
</script>
<template>
<section id="screen-ta-07" class="screen x-polish flex flex-col" data-title="07 태블릿 · S-36 캐릭터 시트(차기)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-[56px] items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[11px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-ta-23" variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">AI에게 물어보기</Button>
    <details class="relative shrink-0"><summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) text-[14px] text-(--x-text)"><Menu :size="14" /></summary><div class="absolute right-0 top-[40px] z-20 w-[280px] rounded-md border border-(--x-border) bg-(--x-card) p-2 shadow-xl"><Button as="a" href="#screen-ta-06" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">스튜디오 ▾</Button><Button as="a" href="#screen-ta-10" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">이미지 ▾</Button><Button as="a" href="#screen-ta-13" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">영상 ▾</Button><Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">오디오</Button><Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">커뮤니티</Button><Button as="a" href="#screen-ta-45" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">Workspace</Button><Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">Hub</Button><Button as="a" href="#screen-ta-20" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">요금</Button><Button as="a" href="#screen-ta-43" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-ta-46" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">이용 신청</Button><Button as="a" href="#screen-ta-04" variant="ghost" class="h-[34px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</Button><Button as="a" href="#screen-ta-07" variant="ghost" class="h-[34px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button><div class="flex items-center justify-between px-2 py-1.5"><span class="text-[13px]">프로젝트</span><span class="text-[12px] text-(--x-text-3)">29</span></div><Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[34px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">새 소식</Button></div></details>
    <div class="flex-1" />
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[14px]">개인 ✦ 52,587</span></a>
    <a href="#screen-ta-05" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>

  <nav v-show="showNav" class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-[32px] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">메뉴 찾기</p>
    <a href="#screen-ta-03" class="contents"><div class="flex items-center rounded-md border border-(--x-border) bg-(--x-card) px-2 py-1.5">
      <span class="px-2 text-[13px]">홈</span>
    </div></a>
    <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] justify-between whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">스튜디오</p>
    <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">어떻게 시작할까요?</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">인물·공간 준비</p>
    <Button as="a" href="#screen-ta-07" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">캐릭터 시트</Button>
    <Button as="a" href="#screen-ta-08" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 시트</Button>
    <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">Turn</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">연출 — 둘 중 하나</p>
    <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Flex Board</Button>
    <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">Blocking Board</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">이미지</p>
    <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 생성</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 업스케일</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 지우기</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[11px] text-(--x-text)">옷 바꾸기</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">영상</p>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[11px] text-(--x-text)">영상 생성</Button>
    <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">오디오 · 커뮤니티</p>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[11px] text-(--x-text)">전체 도구 보기</Button>
    <Button @click="showNav = !showNav" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[10px] text-(--x-text-3)">« 메뉴 접기</Button>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>

  <div class="flex min-h-0 flex-1 flex-col overflow-y-auto px-[32px] py-4">

    <main class="min-w-0 flex-1">
      <p class="text-[12px] text-(--x-text-3)">스튜디오 / 이미지 생성 / 캐릭터 시트</p>
      <div class="mt-2 flex items-center gap-2">
        <h1 class="text-[21px] font-semibold">캐릭터 시트</h1>
        <span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">차기</span>
      </div>
      <p class="mt-2 max-w-[720px] text-[12px] leading-relaxed text-(--x-text-3)">얼굴·의상·소품 사진으로 앞·옆·뒤 모습이 한 장에 담긴 캐릭터 시트를 만들어요. 만든 시</p>
      <Card class="gap-2 mt-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
        <CardContent class="space-y-3 p-4">
          <div class="flex h-[120px] items-center justify-center rounded-md border border-dashed border-(--x-border) bg-[rgba(255,255,255,0.03)]">
            <Button as="a" href="#screen-ta-07" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">사진 넣기</Button>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div><p class="text-[12px]">의상 · 선택</p><Button as="a" href="#screen-ta-19" variant="outline" class="h-[34px] mt-2 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">+ 프로젝트에서</Button></div>
            <div><p class="text-[12px]">소품 · 선택</p><Button as="a" href="#screen-ta-19" variant="outline" class="h-[34px] mt-2 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">+ 프로젝트에서</Button></div>
          </div>
          <div><label for="ta-07-name" class="block text-[12px]">이름</label><Input id="ta-07-name" placeholder="예) 유나 — 해변 운전자" class="mt-2 border-(--x-border) bg-[rgba(255,255,255,0.03)] text-(--x-text)" /></div>
          <div class="flex items-center gap-3"><p class="text-[12px]">저장 위치</p><p class="text-[12px] text-(--x-text-3)">안3 가족 SUV 광고 › 집 앞 → 차 안</p><Button as="a" href="#screen-ta-07" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">바꾸기</Button></div>
          <div class="flex items-center gap-3">
            <Button as="a" href="#screen-ta-35" class="h-[34px] whitespace-nowrap bg-(--x-brand) text-[13px] font-semibold text-black hover:bg-(--x-brand)/90">캐릭터 시트 만들기</Button>
            <span class="text-[12px] text-(--x-text-3)">크레딧 확인 중</span>
          </div>
        </CardContent>
      </Card>
      <h2 class="mt-3 text-[14px] font-semibold">만든 시트 · 4장</h2>
      <div class="mt-3 grid grid-cols-2 gap-3 pb-4">
        <Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[14px] font-medium">아빠</p><p class="mt-1 text-[10px] text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-[4px] flex gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">영상 @Image1로</Button></div></CardContent></Card><Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[14px] font-medium">엄마</p><p class="mt-1 text-[10px] text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-[4px] flex gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">영상 @Image1로</Button></div></CardContent></Card><Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[14px] font-medium">아들</p><p class="mt-1 text-[10px] text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-[4px] flex gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">영상 @Image1로</Button></div></CardContent></Card><Card class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text) py-0"><CardContent class="p-4"><p class="text-[14px] font-medium">아기</p><p class="mt-1 text-[10px] text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-[4px] flex gap-[4px]"><Button as="a" href="#screen-ta-41" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-ta-13" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">영상 @Image1로</Button></div></CardContent></Card>
      </div>
    </main>
  </div>
</section>
</template>