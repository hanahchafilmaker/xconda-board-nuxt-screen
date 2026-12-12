<script setup>
import { Compass, Globe } from '@lucide/vue'
import { ref } from 'vue'

const sidebarOpen = ref(true)
</script>

<template>
<section id="screen-07" class="screen x-polish" data-title="07 PC · S-36 캐릭터 시트(차기)" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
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
    <Button as="a" href="#screen-07" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 w-[108px] shrink-0 justify-between whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px]">개인 ✦ 52,587</span></a>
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
      <p class="text-[12px] text-(--x-text-3)">스튜디오 / 이미지 생성 / 캐릭터 시트</p>
      <div class="mt-0 flex items-center gap-2 pt-[8px]">
        <h1 class="text-[21px] font-semibold">캐릭터 시트</h1>
        <span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">차기</span>
      </div>
      <p class="mt-0 max-w-[885px] text-[12px] leading-relaxed text-(--x-text-3)">얼굴·의상·소품 사진으로 앞·옆·뒤 모습이 한 장에 담긴 캐릭터 시트를 만들어요. 만든 시트는 프로젝트 인물로 저장돼 모든 도구에서 같은 모습으로 나와요.</p>
      <div class="mt-0 flex gap-4">
      <Card class="gap-0 py-0 w-[300px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
        <CardContent class="space-y-0 px-[20px] pt-[20px] pb-[16px]">
          <p class="text-[12px]">사진 넣기</p>
          <div class="mt-2 flex h-[198px] items-center justify-center rounded-md border border-dashed border-(--x-border) bg-[rgba(255,255,255,0.03)]">
            <Button as="a" href="#screen-07" variant="outline" class="h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">사진 넣기</Button>
          </div>
          <div class="mt-4 grid grid-cols-2 gap-4">
            <div><p class="text-[12px]">의상 · 선택</p><Button as="a" href="#screen-19" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">+ 프로젝트에서</Button></div>
            <div><p class="text-[12px]">소품 · 선택</p><Button as="a" href="#screen-19" variant="outline" class="mt-2 h-[32px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">+ 프로젝트에서</Button></div>
          </div>
          <div class="pt-[16px]"><label for="pc-07-name" class="block text-[12px]">이름</label><Input id="pc-07-name" placeholder="예) 유나 — 해변 운전자" class="mt-[8px] h-[39px] border-(--x-border) bg-[rgba(255,255,255,0.03)] text-(--x-text)" /></div>
          <div class="flex items-center gap-3 pt-[12px]"><p class="text-[12px]">저장 위치</p><p class="text-[12px] text-(--x-text-3)">안3 가족 SUV 광고 › 집 앞 → 차 안</p><Button as="a" href="#screen-18" variant="outline" class="h-[29px] w-[60px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">바꾸기</Button></div>
          <div class="pt-[8px]">
            <Button as="a" href="#screen-35" class="h-[39px] w-full justify-center gap-[8px] whitespace-nowrap bg-(--x-brand) px-3 text-[13px] font-semibold text-black hover:bg-(--x-brand)/90">캐릭터 시트 만들기<span class="text-[12px] font-normal text-(--x-text-3)">크레딧 확인 중</span></Button>
          </div>
        </CardContent>
      </Card>
      <div class="min-w-0 flex-1 pt-[16px]">
      <h2 class="mt-0 text-[14px] font-semibold">만든 시트 · 4장</h2>
      <div class="mt-0 flex gap-[8px] pb-4">
        <Card class="gap-0 py-0 w-[135px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="px-[12px] pt-[8px] pb-[12px]"><p class="text-[14px] font-medium">아빠</p><p class="mt-0 text-[10px] text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-[8px] flex flex-col items-start gap-[8px]"><Button as="a" href="#screen-41" variant="outline" class="h-[28px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[28px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 @Image1로</Button></div></CardContent></Card><Card class="gap-0 py-0 w-[135px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="px-[12px] pt-[8px] pb-[12px]"><p class="text-[14px] font-medium">엄마</p><p class="mt-0 text-[10px] text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-[8px] flex flex-col items-start gap-[8px]"><Button as="a" href="#screen-41" variant="outline" class="h-[28px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[28px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 @Image1로</Button></div></CardContent></Card><Card class="gap-0 py-0 w-[135px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="px-[12px] pt-[8px] pb-[12px]"><p class="text-[14px] font-medium">아들</p><p class="mt-0 text-[10px] text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-[8px] flex flex-col items-start gap-[8px]"><Button as="a" href="#screen-41" variant="outline" class="h-[28px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[28px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 @Image1로</Button></div></CardContent></Card><Card class="gap-0 py-0 w-[135px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)"><CardContent class="px-[12px] pt-[8px] pb-[12px]"><p class="text-[14px] font-medium">아기</p><p class="mt-0 text-[10px] text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-[8px] flex flex-col items-start gap-[8px]"><Button as="a" href="#screen-41" variant="outline" class="h-[28px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">Flex Board에 쓰기</Button><Button as="a" href="#screen-13" variant="outline" class="h-[28px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[10px] text-(--x-text)">영상 @Image1로</Button></div></CardContent></Card>
      </div>
      </div>
      </div>
    </main>
  </div>
</section>
</template>