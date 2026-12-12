<!-- 16 태블릿 · 영상 편집(이어서 › 립싱크·업스케일) — Figma 1208_대표공지_VIVE_AI 1:8458 · tablet (768×1024) adaptation of pc-16 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { Menu, Bell, Compass, Globe, Lock, Volume2 } from '@lucide/vue'
import resultPoster from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.jpg'
</script>

<template>
<section id="screen-ta-16" class="screen x-polish flex flex-col" data-title="16 태블릿 · 영상 편집(이어서 › 립싱크·업스케일)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-[56px] shrink-0 items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <details class="relative shrink-0">
      <summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[14px] text-(--x-text)"><Menu :size="14" /></summary>
      <div class="absolute left-0 top-[40px] z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-md border border-(--x-border) bg-(--x-card) p-2 shadow-xl">
        <Input placeholder="메뉴 찾기" aria-label="메뉴 찾기" class="mb-2 h-8 w-full shrink-0 border-(--x-border) bg-white/[0.03] text-[11px] text-(--x-text) placeholder:text-(--x-text-3)" />
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">홈</p>
        <Button as="a" href="#screen-ta-03" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">홈</Button>
        <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">프로젝트<span class="ml-auto text-[12px] text-(--x-text-3)">29</span></Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">스튜디오</p>
        <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">어떻게 시작할까요?</Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">인물·공간 준비</p>
        <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Turn</Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">연출 — 둘 중 하나</p>
        <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Flex Board</Button>
        <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">Blocking Board</Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">이미지</p>
        <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 생성</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">이미지 업스케일</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">배경 지우기</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">옷 바꾸기</Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">영상</p>
        <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">영상 생성</Button>
        <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">립싱크</Button>
        <p class="mt-3 px-2 text-[10px] text-(--x-text-3) first:mt-0">오디오 · 커뮤니티</p>
        <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">오디오</Button>
        <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">커뮤니티</Button>
        <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] w-full shrink-0 justify-start px-3 text-[12px] font-normal text-(--x-text)">전체 도구 보기</Button>
      </div>
    </details>
    <div class="flex-1" />
    <Button as="a" href="#screen-ta-23" variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">AI에게 물어보기</Button>
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[11px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px] text-(--x-text)">개인 ✦ 52,587</span></a>
    <a href="#screen-ta-05" class="contents"><div class="flex size-8 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[13px] text-(--x-text)">J</div></a>
  </div>
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-[32px] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-ta-45" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-ta-20" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-ta-43" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-ta-46" variant="ghost" class="h-[32px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이용 신청</Button>
    <Button as="a" href="#screen-ta-04" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</Button>
    <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 29</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[34px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">새 소식</Button>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <div class="min-h-0 flex-1 overflow-y-auto px-[32px] py-4">
<div class="w-full">
    <div class="flex flex-col gap-3">
      <Button as="a" href="#screen-ta-24" variant="outline" class="h-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">▶ 사용법 따라 하기</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">만들기 / 영상 생성</p></div>
      <div class="flex flex-wrap items-center gap-2"><h2 class="text-[20px] font-semibold leading-tight">영상 생성</h2></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[11px] leading-relaxed">1080p 최종 생성 8초 1,808cr</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[13px] leading-relaxed">모델</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">확인 · 진행 중 · FINAL · 1080p</p></div>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">Seedance 2.5 · 최대 30초 · 1080p</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[11px] leading-relaxed">글</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">첫/끝 프레임</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">레퍼런스</p><p class="shrink-0 text-[11px] leading-relaxed">편집</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">늘리기</p><p class="shrink-0 text-[11px] leading-relaxed">· 480p~1080p</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">· 4~30초</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">· 초안 지원</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[13px] leading-relaxed">모드</p></div>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">텍스트로 영상 만들기</Button>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">이미지로 영상 만들기</Button>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:91px;height:66px"></div><span class="w-[91px] text-center text-[10px] leading-relaxed text-(--x-text-3)">레퍼런스로 영상 만들기</span></div>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">영상 편집</Button>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">영상 늘리기</Button>
      <Button as="a" href="#screen-ta-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">에셋 관리 ›</Button>
      <div class="w-full shrink-0 overflow-hidden rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card)">
        <VideoRangeEditor :poster="resultPoster" />
      </div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-sm leading-relaxed">레퍼런스 입력</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">0 / 30장</p></div>
      <Card class="w-full shrink-0 gap-2 border-(--x-border) bg-(--x-card) p-[16px] text-(--x-text)"><div class="flex flex-wrap items-center gap-2"><span class="text-[20px] font-semibold leading-tight">→</span></div></Card>
      <div class="flex flex-wrap items-center gap-2"><Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">+ @Image1</Button></div>
      <div class="flex flex-wrap items-center gap-2"><Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">+ @Image2 선택</Button><Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">+ @Image3 선택</Button><Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">+ @Image4 선택</Button></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[11px] leading-relaxed font-semibold">필수</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[11px] leading-relaxed">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[13px] leading-relaxed">프롬프트</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">@를 치면 내 에셋을 불러와요</p><p class="shrink-0 text-[13px] leading-relaxed">13px</p></div>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">A−</Button>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">A+</Button>
      <p class="w-full text-sm leading-relaxed">Family commercial, everyone in the right seat, 10 </p>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p></div>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">Draft</Button>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">480p<Lock :size="13" aria-hidden="true" class="shrink-0" /></Button>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">16:9 ▾</Button>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">길이 ▾</Button>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)"><Volume2 :size="15" aria-hidden="true" class="shrink-0" />소리 켬</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3) font-semibold">생성 전 점검</p></div>
      <Button as="a" href="#screen-ta-19" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">추가하러 가기 →</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <Button as="a" href="#screen-ta-13" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">프롬프트로 가기 →</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">✕ 프롬프트가 비어 있어요. 만들 장면을 적으면 생성할 수 있어요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p></div>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)">길이 고르기 →</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">✕ 길이를 골라 주세요. 고르면 예상 차감이 보여요</p></div>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">생성이 꺼진 이유 · 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p></div>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[32px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">바꾸기</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">저장 위치</p><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3) font-semibold">안3 가족 SUV 광고 › 집 앞 → 차 안</p></div>
      <Button as="a" href="#screen-ta-14" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">5초 추천</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[10px] leading-relaxed text-(--x-text-3)">Draft · 480p · 길이를 고르면 예상 차감이 보여요</p></div>
      <Button as="a" href="#screen-ta-16" class="h-[46.5px] w-full shrink-0 whitespace-nowrap bg-(--x-brand) text-[12px] font-semibold text-black hover:bg-(--x-brand)/90">길이를 골라 주세요</Button>
      <div class="flex shrink-0 flex-col items-center gap-1"><div class="rounded-lg border border-(--x-border) bg-white/[0.03]" style="width:100%;max-width:482px;height:46px"></div><span class="w-full text-center text-[10px] leading-relaxed text-(--x-text-3)">1080p 최종은 결과 카드에서 따로 · 크레딧 확인 중</span></div>
      <Button as="a" href="#screen-ta-16" variant="outline" class="h-[34px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[10px] text-(--x-text)"><Bell :size="14" aria-hidden="true" class="shrink-0" />끝나면 알림</Button>
      <div class="flex flex-wrap items-center gap-2"><p class="shrink-0 text-[11px] leading-relaxed">개인 지갑 잔액 52,587</p></div>
    </div>
  </div>
  </div>
</section>
</template>
