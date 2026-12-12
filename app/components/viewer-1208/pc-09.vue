<script setup>
import { ref } from 'vue'
import { Check, Compass, Globe, Pin, RotateCcw } from '@lucide/vue'

const sidebarOpen = ref(true)
</script>

<template>
<section id="screen-09" class="screen x-polish" data-title="09 PC · S-14 Turn" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-23" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">AI에게 물어보기</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3 text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[11.5px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[11.5px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[11.5px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[11.5px] text-(--x-text)">이용 신청</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent w-9 px-0 justify-center text-[12px] text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
    <Button as="a" href="#screen-09" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 w-[92px] shrink-0 justify-between whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[12.5px]">개인 ✦ 52,587</span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>

  <div class="flex" style="height:calc(890px - 60px)">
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

    <main class="min-w-0 flex-1 overflow-y-auto px-[28px] py-6">
      <div class="flex items-center gap-[16px]">
        <p class="text-[12px] text-(--x-text-3)">스튜디오 / 이미지 생성 / Turn</p>
        <Button as="a" href="#screen-24" variant="outline" class="h-[29px] w-[130px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">▶ 사용법 따라 하기</Button>
      </div>
      <div class="mt-0 flex items-center gap-3 pt-[8px]">
        <div class="min-w-0 flex-1">
          <h1 class="text-[21px] font-semibold">Turn</h1>
          <p class="mt-0 max-w-[720px] text-[12px] leading-relaxed text-(--x-text-3)">사진 1장(방향별 최대 4장)으로 360° 공간을 만들고, 원하는 시점을 프레임으로 저장합니다.</p>
          <FreeToolNotice />
        </div>
        <Button as="a" href="#screen-24" variant="outline" class="h-[40px] shrink-0 whitespace-nowrap rounded-lg border-(--x-border) bg-transparent px-4 text-[12px] text-(--x-text)">사용법</Button>
      </div>
      <div class="mt-0 flex h-[46px] flex-wrap items-center gap-[8px] pt-[16px] text-[12px]">
        <span class="font-medium">사용법</span><span class="flex h-5 w-5 items-center justify-center rounded-full bg-(--x-brand) text-black"><Check :size="11" /></span><span>레퍼런스</span><span class="flex h-5 w-5 items-center justify-center rounded-full bg-(--x-brand) text-black"><Check :size="11" /></span><span>360° 만들기</span><span class="flex h-5 w-5 items-center justify-center rounded-full bg-(--x-brand) text-black"><Check :size="11" /></span>
        <span class="flex h-5 w-5 items-center justify-center rounded-full bg-(--x-brand) text-[11px] font-bold text-black">3</span><span>시점 고르기</span>
        <span class="flex h-5 w-5 items-center justify-center rounded-full border border-(--x-border) text-[11px]">4</span><span>부분 고치기</span>
        <span class="flex h-5 w-5 items-center justify-center rounded-full border border-(--x-border) text-[11px]">5</span><span>프레임 저장</span>
      </div>
      <div class="mt-0 flex gap-4 pt-[16px] pb-4">
        <Card class="gap-0 py-0 w-[300px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="flex flex-1 flex-col space-y-0 px-[20px] pt-[20px] pb-[16px]">
            <p class="text-[11px] text-(--x-text-3)">방향별 사진 1장이면 충분</p>
            <div class="mt-[8px] grid grid-cols-2 gap-2">
              <div class="flex h-[92px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-[12px] font-medium">앞</p><p class="mt-1 text-[10px] text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
              <div class="flex h-[92px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-[12px] font-medium">왼쪽</p><p class="mt-1 text-[10px] text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
              <div class="flex h-[92px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-[12px] font-medium">오른쪽</p><p class="mt-1 text-[10px] text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
              <div class="flex h-[92px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-[12px] font-medium">뒤</p><p class="mt-1 text-[10px] text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
            </div>
            <div class="pt-[16px]"><p class="text-[12px]">또는 글로 설명</p><p class="mt-[8px] min-h-[90px] rounded-md border border-(--x-border) bg-[rgba(255,255,255,0.03)] px-[12px] py-[8px] text-[12px]">현대식 2층 주택 앞마당과 차고, 맑은 여름 아침</p></div>
            <div class="flex items-center gap-2.5 pt-[12px]"><p class="shrink-0 whitespace-nowrap text-[12px]">저장 위치</p><p class="min-w-0 flex-1 text-[11px] leading-snug text-(--x-text-3)">안3 가족 SUV 광고 › 집 앞 → 차 안</p><Button as="a" href="#screen-18" variant="outline" class="h-[30px] shrink-0 whitespace-nowrap rounded-lg border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">바꾸기</Button></div>
            <div class="mt-auto pt-[14px]">
              <Button as="a" href="#screen-35" variant="outline" class="h-[39px] w-full justify-center gap-[8px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 만들기<span class="text-[12px] font-normal text-(--x-text-3)">크레딧 확인 중</span></Button>
            </div>
          </CardContent>
        </Card>
        <Card class="gap-0 py-0 min-w-0 flex-1 overflow-hidden border-(--x-border) bg-(--x-card) text-(--x-text)">
          <div class="relative">
            <img src="~/assets/img/1208/07f523cf674f1c9d90eb9bcf9d60bd529af556f3.jpg" alt="Turn 360° 공간" class="h-[458px] w-full object-cover">
            <span class="absolute top-[11px] left-[11px] rounded bg-black/60 px-2 py-1 text-[11px]">0° · 정면</span>
            <span class="absolute bottom-[10px] right-[12px] rounded bg-black/60 px-2 py-1 text-[11px]">끌어서 둘러보기</span>
          </div>
          <CardContent class="space-y-0 px-4 py-3">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
              <div class="flex gap-0.5 rounded-lg border border-(--x-border) bg-(--x-chip) p-0.5" role="group" aria-label="카메라 각도">
                <Button as="a" href="#screen-09" variant="ghost" aria-pressed="false" class="h-8 whitespace-nowrap rounded-md px-3 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">부감</Button>
                <Button as="a" href="#screen-09" variant="ghost" aria-pressed="true" class="h-8 whitespace-nowrap rounded-md bg-(--x-elevated) px-3 text-[11.5px] font-semibold text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)">정면</Button>
                <Button as="a" href="#screen-09" variant="ghost" aria-pressed="false" class="h-8 whitespace-nowrap rounded-md px-3 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">앙각</Button>
              </div>
              <div class="flex gap-0.5 rounded-lg border border-(--x-border) bg-(--x-chip) p-0.5" role="group" aria-label="시점 방향">
                <Button as="a" href="#screen-09" variant="ghost" aria-pressed="true" class="h-8 whitespace-nowrap rounded-md bg-(--x-elevated) px-3 text-[11.5px] font-semibold text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)">앞</Button>
                <Button as="a" href="#screen-09" variant="ghost" aria-pressed="false" class="h-8 whitespace-nowrap rounded-md px-3 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">오른쪽</Button>
                <Button as="a" href="#screen-09" variant="ghost" aria-pressed="false" class="h-8 whitespace-nowrap rounded-md px-3 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">뒤</Button>
                <Button as="a" href="#screen-09" variant="ghost" aria-pressed="false" class="h-8 whitespace-nowrap rounded-md px-3 text-[11.5px] text-(--x-text-3) hover:bg-(--x-border) hover:text-(--x-text)">왼쪽</Button>
              </div>
              <div class="flex-1" />
              <div class="flex items-center gap-2">
                <Button as="a" href="#screen-19" variant="outline" class="h-10 whitespace-nowrap rounded-lg border-(--x-border) bg-transparent px-4 text-[11.5px] text-(--x-text)">내보내기</Button>
                <Button as="a" href="#screen-09" variant="outline" class="h-10 whitespace-nowrap rounded-lg border-(--x-border) bg-transparent px-4 text-[11.5px] text-(--x-text)">부분 고치기</Button>
                <Button as="a" href="#screen-19" class="h-10 whitespace-nowrap rounded-lg bg-(--x-brand) px-4 text-[11.5px] font-semibold text-black hover:bg-(--x-brand)/90"><Pin :size="15" aria-hidden="true" class="shrink-0" />이 시점 저장</Button>
              </div>
            </div>
            <div class="mt-3 border-t border-(--x-border) pt-3">
              <p class="text-[13px] font-medium">저장한 프레임 · 0장</p>
              <p class="mt-1.5 text-[11px] text-(--x-text-3)">아직 저장한 프레임이 없어요</p>
              <p class="mt-0.5 text-[11px] text-(--x-text-3)">원하는 시점에서 <Pin :size="13" aria-hidden="true" class="mr-0.5 shrink-0" />이 시점 저장을 누르세요.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  </div>
</section>
</template>