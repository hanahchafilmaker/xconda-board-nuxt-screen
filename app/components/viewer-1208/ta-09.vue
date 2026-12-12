<!-- 09 태블릿 · S-14 Turn — PC pc-09.vue 기반 768×1024 세로 재배열 · Figma 1208_대표공지_VIVE_AI 1:2874 · rebuilt as shadcn + Tailwind flex · static mock, no logic/API. Text kept exactly as designed. Top bar: logo + AI 제작 맡기기 + 물어보기 버튼 + login/profile; other nav in menu panel (mo-02 pattern). Sidebar becomes a horizontal tab strip. -->
<script setup>
import { ref } from 'vue'
import { Check, Menu, Compass, Globe, Pin, RotateCcw } from '@lucide/vue'
const showNav = ref(true)
const camAngle = ref('front')
const direction = ref('front')
</script>
<template>
<section id="screen-ta-09" class="screen x-polish flex flex-col" data-title="09 태블릿 · S-14 Turn" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-[56px] items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[11px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-ta-23" variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">AI에게 물어보기</Button>
    <details class="relative shrink-0"><summary class="flex h-[41px] w-[41px] cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) text-[14px] text-(--x-text)"><Menu :size="14" /></summary><div class="absolute right-0 top-[40px] z-20 w-[280px] rounded-md border border-(--x-border) bg-(--x-card) p-2 shadow-xl"><Button as="a" href="#screen-ta-06" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">스튜디오 ▾</Button><Button as="a" href="#screen-ta-10" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">이미지 ▾</Button><Button as="a" href="#screen-ta-13" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">영상 ▾</Button><Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">오디오</Button><Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">커뮤니티</Button><Button as="a" href="#screen-ta-45" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">Workspace</Button><Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">Hub</Button><Button as="a" href="#screen-ta-20" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">요금</Button><Button as="a" href="#screen-ta-43" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-ta-46" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">이용 신청</Button><Button as="a" href="#screen-ta-04" variant="ghost" class="h-[34px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</Button><Button as="a" href="#screen-ta-09" variant="ghost" class="h-[34px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button><div class="flex items-center justify-between px-2 py-1.5"><span class="text-[13px]">프로젝트</span><span class="text-[12px] text-(--x-text-3)">29</span></div><Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[34px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">새 소식</Button></div></details>
    <div class="flex-1" />
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[14px]">개인 ✦ 52,587</span></a>
    <a href="#screen-ta-05" class="contents"><span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>

  <nav v-show="showNav" class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-[32px] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">메뉴 찾기</p>
    <a href="#screen-ta-03" class="contents"><div class="flex shrink-0 items-center rounded-md border border-(--x-border) bg-(--x-card) px-2 py-1.5">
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

  <div class="flex min-h-0 flex-1 flex-col overflow-y-auto px-[32px] py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

    <main class="min-w-0 flex-1">
      <p class="text-[12px] text-(--x-text-3)">스튜디오 / 이미지 생성 / Turn</p>
      <div class="mt-2 flex items-center gap-3">
        <h1 class="text-[21px] font-semibold">Turn</h1>
        <Button as="a" href="#screen-ta-24" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">▶ 사용법 따라 하기</Button>
      </div>
      <p class="mt-2 max-w-[720px] text-[12px] leading-relaxed text-(--x-text-3)">사진 1장(방향별 최대 4장)으로 360° 공간을 만들고, 원하는 시점을 프레임으로 저장합니다.</p>
      <FreeToolNotice />
      <div class="mt-2 flex flex-wrap items-center gap-2 text-[12px]">
        <span class="font-medium">사용법</span><span class="flex h-6 w-6 items-center justify-center rounded-full bg-(--x-brand) text-black"><Check :size="12" /></span><span>레퍼런스</span><span class="flex h-6 w-6 items-center justify-center rounded-full bg-(--x-brand) text-black"><Check :size="12" /></span><span>360° 만들기</span><span class="flex h-6 w-6 items-center justify-center rounded-full bg-(--x-brand) text-black"><Check :size="12" /></span>
        <span class="flex h-6 w-6 items-center justify-center rounded-full bg-(--x-brand) text-[11px] font-bold text-black">3</span><span>시점 고르기</span>
        <span class="flex h-6 w-6 items-center justify-center rounded-full border border-(--x-border) text-[11px]">4</span><span>부분 고치기</span>
        <span class="flex h-6 w-6 items-center justify-center rounded-full border border-(--x-border) text-[11px]">5</span><span>프레임 저장</span>
      </div>
      <div class="mt-2 flex flex-col gap-4 pb-4">
        <Card class="gap-2 w-full shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
          <CardContent class="space-y-3 p-4">
            <p class="text-[11px] text-(--x-text-3)">방향별 사진 1장이면 충분</p>
            <div class="grid grid-cols-2 gap-2">
              <div class="flex h-[84px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-[12px] font-medium">앞</p><p class="mt-1 text-[10px] text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
              <div class="flex h-[84px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-[12px] font-medium">왼쪽</p><p class="mt-1 text-[10px] text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
              <div class="flex h-[84px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-[12px] font-medium">오른쪽</p><p class="mt-1 text-[10px] text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
              <div class="flex h-[84px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-[12px] font-medium">뒤</p><p class="mt-1 text-[10px] text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
            </div>
            <div><p class="text-[12px]">또는 글로 설명</p><p class="mt-2 rounded-md border border-(--x-border) bg-[rgba(255,255,255,0.03)] p-3 text-[12px]">현대식 2층 주택 앞마당과 차고, 맑은 여름 아침</p></div>
            <div class="flex items-center gap-3"><p class="shrink-0 whitespace-nowrap text-[12px]">저장 위치</p><p class="min-w-0 flex-1 truncate text-[11px] text-(--x-text-3)">안3 가족 SUV 광고 › 집 앞 → 차 안</p><Button as="a" href="#screen-ta-09" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap rounded-lg border-(--x-border) bg-transparent px-4 text-[11px] text-(--x-text)">바꾸기</Button></div>
            <div class="flex items-center gap-3">
              <Button as="a" href="#screen-ta-35" variant="outline" class="h-11 flex-1 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-transparent text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 만들기<span class="font-normal text-(--x-text-3)">크레딧 확인 중</span></Button>
            </div>
          </CardContent>
        </Card>
        <Card class="gap-2 min-w-0 flex-1 overflow-hidden border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
          <div class="relative">
            <img src="~/assets/img/1208/07f523cf674f1c9d90eb9bcf9d60bd529af556f3.jpg" alt="Turn 360° 공간" class="h-[240px] w-full object-cover">
            <span class="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 text-[11px]">0° · 정면</span>
            <span class="absolute bottom-3 right-3 rounded bg-black/60 px-2 py-1 text-[11px]">끌어서 둘러보기</span>
          </div>
          <CardContent class="space-y-3 p-4">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
              <div class="flex gap-0.5 rounded-lg border border-(--x-border) bg-(--x-chip) p-0.5" role="group" aria-label="카메라 각도">
                <Button @click="camAngle = 'high'" :class="{ 'bg-(--x-elevated) font-semibold text-(--x-text)': camAngle === 'high' }" variant="ghost" class="h-9 whitespace-nowrap rounded-md px-3.5 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">부감</Button>
                <Button @click="camAngle = 'front'" :class="{ 'bg-(--x-elevated) font-semibold text-(--x-text)': camAngle === 'front' }" variant="ghost" class="h-9 whitespace-nowrap rounded-md px-3.5 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">정면</Button>
                <Button @click="camAngle = 'low'" :class="{ 'bg-(--x-elevated) font-semibold text-(--x-text)': camAngle === 'low' }" variant="ghost" class="h-9 whitespace-nowrap rounded-md px-3.5 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">앙각</Button>
              </div>
              <div class="flex gap-0.5 rounded-lg border border-(--x-border) bg-(--x-chip) p-0.5" role="group" aria-label="시점 방향">
                <Button @click="direction = 'front'" :class="{ 'bg-(--x-elevated) font-semibold text-(--x-text)': direction === 'front' }" variant="ghost" class="h-9 whitespace-nowrap rounded-md px-3.5 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">앞</Button>
                <Button @click="direction = 'right'" :class="{ 'bg-(--x-elevated) font-semibold text-(--x-text)': direction === 'right' }" variant="ghost" class="h-9 whitespace-nowrap rounded-md px-3.5 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">오른쪽</Button>
                <Button @click="direction = 'back'" :class="{ 'bg-(--x-elevated) font-semibold text-(--x-text)': direction === 'back' }" variant="ghost" class="h-9 whitespace-nowrap rounded-md px-3.5 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">뒤</Button>
                <Button @click="direction = 'left'" :class="{ 'bg-(--x-elevated) font-semibold text-(--x-text)': direction === 'left' }" variant="ghost" class="h-9 whitespace-nowrap rounded-md px-3.5 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">왼쪽</Button>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-2">
              <Button as="a" href="#screen-ta-19" variant="outline" class="h-11 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-transparent text-[12px] text-(--x-text)">내보내기</Button>
              <Button as="a" href="#screen-ta-09" variant="outline" class="h-11 justify-center whitespace-nowrap rounded-xl border-(--x-border) bg-transparent text-[12px] text-(--x-text)">부분 고치기</Button>
              <Button as="a" href="#screen-ta-18" class="h-11 justify-center whitespace-nowrap rounded-xl bg-(--x-brand) text-[12px] font-semibold text-black hover:bg-(--x-brand)/90"><Pin :size="15" aria-hidden="true" class="shrink-0" />이 시점 저장</Button>
            </div>
            <div class="border-t border-(--x-border) pt-3">
              <p class="text-[13px] font-medium">저장한 프레임 · 0장</p>
              <p class="mt-1 text-[11px] text-(--x-text-3)">아직 저장한 프레임이 없어요</p>
              <p class="mt-0.5 text-[11px] text-(--x-text-3)">원하는 시점에서 <Pin :size="15" aria-hidden="true" class="shrink-0 mr-1" />이 시점 저장을 누르세요.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  </div>
</section>
</template>