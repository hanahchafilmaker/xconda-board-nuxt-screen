<!-- 38 PC · S-16 영상 생성 — 삭제 확인 — Figma 1208_대표공지_VIVE_AI 2559:2 · rebuilt with shadcn-vue + Tailwind flex/grid 2026-12-10 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { Globe } from '@lucide/vue'
import { ref } from 'vue'

const showDelete = ref(false)
</script>

<template>
<section id="screen-38" class="screen x-polish" data-title="38 PC · S-16 영상 생성 — 삭제 확인" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
<header class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) bg-(--x-panel) px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-xs">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-xs">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-xs">영상 ▾</Button>
    <a href="#screen-17" class="contents"><span class="shrink-0 whitespace-nowrap px-1 text-xs text-(--x-text)">오디오</span></a>
    <a href="#screen-22" class="contents"><span class="shrink-0 whitespace-nowrap px-1 text-xs text-(--x-text)">커뮤니티</span></a>
    <Button as="a" href="#screen-23" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-[12px]">AI에게 물어보기</Button>
    <Button as="a" href="#screen-13" class="h-9 border border-(--x-brand)/60 bg-transparent text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90 border-transparent shrink-0 whitespace-nowrap px-2.5 text-[12px]">AI에게 제작 맡기기</Button>
    <div class="ml-auto flex shrink-0 items-center gap-2">
      <div class="flex shrink-0 items-center gap-2">
      <a href="#screen-45" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">Workspace</span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="whitespace-nowrap text-[13px] text-(--x-text)">Hub</span></a>
      <a href="#screen-20" class="contents"><span class="whitespace-nowrap text-[12px] text-(--x-text)">요금</span></a>
      <a href="#screen-43" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">MCP</span></a>
    <a href="#screen-46" class="contents"><span class="whitespace-nowrap text-[13px] text-(--x-text)">이용 신청</span></a>
      </div>
      <Button as="a" href="#screen-38" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-xs"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
      <Button as="a" href="#screen-18" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-xs">프로젝트 29</Button>
      <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) shrink-0 whitespace-nowrap px-2.5 text-[12px]">새 소식</Button>
      <a href="#screen-20" class="contents"><span class="whitespace-nowrap text-sm text-(--x-text)">개인 ✦ 52,587</span></a>
      <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-white/[0.03] text-[13px] text-(--x-text)">J</span></a>
    </div>
  </header>
  <div class="flex h-[830px]">
<aside class="flex w-[206px] shrink-0 flex-col gap-0.5 overflow-hidden border-r border-(--x-border) bg-(--x-panel) px-2.5 py-2.5">
    <span class="px-2 pt-1.5 text-[10px] text-(--x-text-3)">메뉴 찾기</span>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">홈</span>
    <Button as="a" href="#screen-03" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">홈</Button>
    <Button as="a" href="#screen-18" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">프로젝트<span class="ml-auto text-xs text-(--x-text-3)">29</span></Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">스튜디오</span>
    <Button as="a" href="#screen-06" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">어떻게 시작할까요?</Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">인물·공간 준비</span>
    <Button as="a" href="#screen-09" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">Turn</Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">연출 — 둘 중 하나</span>
    <Button as="a" href="#screen-41" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">Flex Board</Button>
    <Button as="a" href="#screen-42" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">Blocking Board</Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">이미지</span>
    <Button as="a" href="#screen-10" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">이미지 생성</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">이미지 업스케일</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">배경 지우기</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">옷 바꾸기</Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">영상</span>
    <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-(--x-border) bg-white/[0.03]">영상 생성</Button>
    <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">립싱크</Button>
    <span class="px-2 pt-2 text-[10px] text-(--x-text-3)">오디오 · 커뮤니티</span>
    <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">오디오</Button>
    <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">커뮤니티</Button>
    <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">전체 도구 보기</Button>
    <div class="mt-auto pt-2">
    <Button as="a" href="#screen-38" variant="ghost" class="h-[37px] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) w-full justify-start text-xs border border-transparent">« 메뉴 접기</Button>
    </div>
  </aside>
    <main class="flex min-w-0 flex-1 flex-col overflow-hidden px-7 pt-6">
      <p class="text-[10px] text-(--x-text-3)">영상 / 영상 생성</p>
      <h1 class="mt-2 text-xl font-medium text-(--x-text)">영상 생성</h1>
      <div class="mt-4 flex gap-5">
<div class="flex w-[520px] shrink-0 flex-col overflow-hidden px-[20px] pt-[20px]">
      <p class="text-sm text-(--x-text)">모델 · Seedance 2.5</p>
      <p class="mt-1 text-[11px] text-(--x-text-3)">레퍼런스로 영상 만들기 · 최대 30초 · 1080p</p>
      <div class="mt-[16px] border-t border-(--x-border)"></div>
      <div class="mt-[16px] flex items-center justify-between">
        <span class="text-xs text-(--x-text)">레퍼런스 입력</span>
        <span class="text-[11px] text-(--x-text-3)">3 / 30장</span>
      </div>
      <div class="mt-[8px] flex items-start gap-2.5">
        <div class="flex h-[96px] w-[113px] shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-[13px] text-(--x-text)">@Image1</div>
        <div class="flex h-[96px] w-[113px] shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-[13px] text-(--x-text)">@Image2</div>
        <div class="flex h-[96px] w-[113px] shrink-0 items-end justify-center rounded-lg border border-(--x-border) bg-(--x-card) pb-2 text-[13px] text-(--x-text)">@Image3</div>
        <div class="flex h-[74px] w-[113px] shrink-0 items-center justify-center rounded-lg border border-(--x-border) bg-(--x-card) text-sm text-(--x-text)">+ @Image4</div>
      </div>
      <p class="mt-[16px] text-[13px] text-(--x-text)">프롬프트</p>
      <div class="mt-[8px] rounded-lg border border-(--x-border) bg-(--x-card) p-[12px]">
        <p class="text-[13px] leading-relaxed text-(--x-text)">화창한 아침, 가족이 집을 나와 SUV로 걸어간다. @Image1의 집과 @Image2의 차 실내를 이어서 보여 준다. 자연광을 유지하고 카메라는 고정한다.</p>
      </div>
      <p class="mt-[8px] text-[10px] text-(--x-text-3)">작성한 프롬프트와 참조는 자동으로 저장돼요.</p>
      <div class="mt-[16px] flex flex-wrap gap-1.5">
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-[11px] text-(--x-text)">Draft</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-[13px] text-(--x-text)">480p</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-[13px] text-(--x-text)">16:9</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-xs text-(--x-text)">5초</span>
        <span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1 text-[10px] text-(--x-text)">소리 켬</span>
      </div>
      <p class="mt-[16px] pl-3 text-[11px] text-(--x-text)">생성 전 점검</p>
      <p class="mt-1 pl-3 text-sm text-(--x-text)">필수 참조 이미지와 영상 길이가 설정됐어요.</p>
      <div class="mt-[16px] border-t border-(--x-border)"></div>
      <p class="mt-[16px] text-[10px] text-(--x-text-3)">저장 위치 · 안3 가족 SUV 광고</p>
      <div class="mt-[16px]"><Button as="a" href="#screen-35" variant="outline" class="border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) h-[40px] w-full whitespace-nowrap">초안 만들기</Button></div>
    </div>
      <div class="flex min-w-0 flex-1 flex-col overflow-hidden pt-4">
        <div class="flex items-center justify-between">
          <span class="text-sm text-(--x-text)">생성 기록</span>
          <span class="text-[11px] text-(--x-text-3)">최신 작업</span>
        </div>
        <div class="mt-3 flex flex-col gap-3">
<Card class="gap-0 border-(--x-border) bg-(--x-card) p-[12px] text-(--x-text)">
      <div class="flex items-center gap-[16px]">
        <!-- Figma 완료 썸네일 128×72 자리 (이미지 에셋 없음) -->
        <div class="h-[72px] w-[128px] shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div class="min-w-0 flex-1">
          <p class="text-xs text-(--x-text)">G1 파트1 — SUV 앞 장면</p>
          <p class="mt-1 text-[15px] text-(--x-text)">480p 초안 · 5초 · 16:9</p>
        </div>
        <span class="inline-flex h-[30px] shrink-0 items-center whitespace-nowrap rounded-full border border-(--x-brand) bg-(--x-brand) px-2 text-[11px] text-black">생성 완료</span>
      </div>
    </Card>
<Card class="gap-0 border-(--x-border) bg-(--x-card) p-[12px] text-(--x-text)">
      <div class="flex items-center justify-between gap-3">
        <p class="text-xs text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p>
        <span class="shrink-0 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] border-(--x-border) bg-white/[0.03] text-(--x-text-3)">1080p 최종</span>
      </div>
      <div class="mt-[12px] flex items-start gap-[16px]">
        <!-- Figma 최종 미리보기 썸네일 150×104 자리 (이미지 에셋 없음) -->
        <div class="h-[104px] w-[150px] shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div class="min-w-0 flex-1 pt-[8px]">
          <p class="text-xs text-(--x-text)">최종 영상</p>
          <p class="mt-[8px] text-[11px] text-(--x-text-3)">Seedance 2.5 · 8초 · 16:9</p>
          <div class="mt-[8px] flex items-center gap-2">
            <Button as="a" href="#screen-39" variant="outline" class="h-[40px] border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) whitespace-nowrap px-2.5 text-[11px]">영상 보기</Button>
            <Button variant="outline" class="h-[40px] border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) whitespace-nowrap px-2.5 text-xs" @click="showDelete = true">삭제</Button>
          </div>
        </div>
      </div>
    </Card>
        </div>
      </div>
      </div>
    </main>
  </div>
  <div v-show="showDelete" class="x-scrim absolute inset-0 z-10 flex items-center justify-center bg-black/60" @click.self="showDelete = false">
    <Card role="dialog" aria-modal="true" aria-label="이 영상을 삭제할까요?" class="x-modal w-[420px] gap-4 border-(--x-border) bg-(--x-card) p-[20px] text-(--x-text)">
      <CardHeader class="gap-[4px] px-0">
        <CardTitle class="text-[21px] text-(--x-text)">이 영상을 삭제할까요?</CardTitle>
        <CardDescription class="text-[15px] text-(--x-text-3)">선택한 영상이 생성 기록에서 삭제돼요.</CardDescription>
      </CardHeader>
      <CardContent class="flex h-[72px] items-center gap-3 px-0">
        <!-- Figma 삭제 대상 미리보기 88×50 자리 (썸네일 에셋 없음) -->
        <div class="h-[50px] w-[88px] shrink-0 rounded-lg border border-(--x-border) bg-(--x-card)"></div>
        <div>
          <p class="text-[15px] text-(--x-text)">G1 파트1 4차 — 잘못 탄 가족</p>
          <p class="mt-1 text-[13px] text-(--x-text-3)">1080p 최종 · 8초 · 16:9</p>
        </div>
      </CardContent>
      <CardFooter class="justify-end gap-2 px-0">
        <Button variant="outline" class="h-[40px] border-(--x-border) bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] hover:text-(--x-text) whitespace-nowrap" @click="showDelete = false">취소</Button>
        <Button as="a" href="#screen-40" variant="destructive" class="h-[40px] whitespace-nowrap" @click="showDelete = false">영상 삭제</Button>
      </CardFooter>
    </Card>
  </div>
</section>
</template>
