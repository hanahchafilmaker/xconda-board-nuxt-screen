<!-- Turn — 반응형 단일 마크업 (2026-12-18 Cha "반응형이 우선")
     기기별 pc/ta/mo 복제 템플릿·자체 헤더·사이드바를 제거했다. -->
<script setup>
import { Check, Pin, RotateCcw } from '@lucide/vue'
defineProps({
  device: { type: String, required: true }, // 호환용. 레이아웃은 폭 기준 반응형
})
</script>

<template>
    <main class="x-responsive-tool mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      <div class="flex items-center gap-4">
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">스튜디오 / 이미지 생성 / Turn</p>
        <XButton as="a" href="#screen-24" variant="outline" class="h-8 w-[130px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
      </div>
      <div class="mt-0 flex items-center gap-3 pt-2">
        <div class="min-w-0 flex-1">
          <h1 class="text-(length:--x-text-xl) font-semibold">Turn</h1>
          <p class="mt-0 max-w-[720px] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">사진 1장(방향별 최대 4장)으로 360° 공간을 만들고, 원하는 시점을 프레임으로 저장합니다.</p>
          <p class="mb-0 mt-3 inline-flex rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-3 py-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-2)">Turn 공간 만들기는 크레딧이 차감돼요 · 작업 1건 예상 90~156 크레딧 (모델에 따라 다름)</p>
        </div>
      </div>
      <div class="mt-0 flex h-[46px] flex-wrap items-center gap-2 pt-4 text-(length:--x-text-xs)">
        <span class="font-medium">사용법</span><span class="flex h-5 w-5 items-center justify-center rounded-full bg-(--x-brand) text-black"><Check :size="11" /></span><span>레퍼런스</span><span class="flex h-5 w-5 items-center justify-center rounded-full bg-(--x-brand) text-black"><Check :size="11" /></span><span>360° 만들기</span><span class="flex h-5 w-5 items-center justify-center rounded-full bg-(--x-brand) text-black"><Check :size="11" /></span>
        <span class="flex h-5 w-5 items-center justify-center rounded-full bg-(--x-brand) text-(length:--x-text-xs) font-bold text-black">3</span><span>시점 고르기</span>
        <span class="flex h-5 w-5 items-center justify-center rounded-full border border-(--x-border) text-(length:--x-text-xs)">4</span><span>부분 고치기</span>
        <span class="flex h-5 w-5 items-center justify-center rounded-full border border-(--x-border) text-(length:--x-text-xs)">5</span><span>프레임 저장</span>
      </div>
      <div class="mt-0 flex flex-col gap-4 pt-4 pb-4 lg:flex-row">
        <XCard class="gap-0 py-0 w-full shrink-0 lg:w-[300px]">
          <CardContent class="flex flex-1 flex-col space-y-0 px-5 pt-5 pb-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">방향별 사진 1장이면 충분</p>
            <div class="mt-2 grid grid-cols-2 gap-2">
              <div class="flex h-[92px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-(length:--x-text-xs) font-medium">앞</p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
              <div class="flex h-[92px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-(length:--x-text-xs) font-medium">왼쪽</p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
              <div class="flex h-[92px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-(length:--x-text-xs) font-medium">오른쪽</p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
              <div class="flex h-[92px] flex-col items-center justify-center rounded-xl border border-(--x-border) p-3 text-center"><p class="text-(length:--x-text-xs) font-medium">뒤</p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">+ 선택 (없어도 돼요)</p></div>
            </div>
            <div class="pt-4"><p class="text-(length:--x-text-xs)">또는 글로 설명</p><p class="mt-2 min-h-[90px] rounded-md border border-(--x-border) bg-[rgba(255,255,255,0.03)] px-3 py-2 text-(length:--x-text-xs)">현대식 2층 주택 앞마당과 차고, 맑은 여름 아침</p></div>
            <div class="flex items-center gap-2.5 pt-3"><p class="shrink-0 whitespace-nowrap text-(length:--x-text-xs)">저장 위치</p><p class="min-w-0 flex-1 text-(length:--x-text-xs) leading-snug text-(--x-text-3)">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
            <div class="mt-auto pt-3.5">
              <XButton as="a" href="#screen-35" variant="outline" class="h-10 w-full justify-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><RotateCcw :size="15" aria-hidden="true" class="shrink-0" />다시 만들기<span class="text-(length:--x-text-xs) font-medium text-(--x-text-3)">✦90~156</span></XButton>
            </div>
          </CardContent>
        </XCard>
        <XCard class="gap-0 py-0 min-w-0 flex-1 overflow-hidden">
          <div class="relative">
            <img src="~/assets/img/1208/07f523cf674f1c9d90eb9bcf9d60bd529af556f3.webp" alt="Turn 360° 공간" class="h-[280px] w-full object-cover sm:h-[380px] lg:h-[458px]" loading="eager" decoding="async">
            <span class="absolute top-[11px] left-[11px] rounded-sm bg-black/60 px-2 py-1 text-(length:--x-text-xs)">0° · 정면</span>
            <span class="absolute bottom-[10px] right-[12px] rounded-sm bg-black/60 px-2 py-1 text-(length:--x-text-xs)">끌어서 둘러보기</span>
          </div>
          <CardContent class="space-y-0 px-4 py-3">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
              <div class="flex gap-0.5 rounded-lg border border-(--x-border) bg-(--x-chip) p-0.5" role="group" aria-label="카메라 각도">
                <XButton as="a" href="#screen-09" variant="ghost" aria-pressed="false" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text-3)">부감</XButton>
                <XButton as="a" href="#screen-09" variant="ghost" aria-pressed="true" class="h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) hover:bg-(--x-elevated)">정면</XButton>
                <XButton as="a" href="#screen-09" variant="ghost" aria-pressed="false" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text-3)">앙각</XButton>
              </div>
              <div class="flex gap-0.5 rounded-lg border border-(--x-border) bg-(--x-chip) p-0.5" role="group" aria-label="시점 방향">
                <XButton as="a" href="#screen-09" variant="ghost" aria-pressed="true" class="h-8 whitespace-nowrap bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) hover:bg-(--x-elevated)">앞</XButton>
                <XButton as="a" href="#screen-09" variant="ghost" aria-pressed="false" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text-3)">오른쪽</XButton>
                <XButton as="a" href="#screen-09" variant="ghost" aria-pressed="false" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text-3)">뒤</XButton>
                <XButton as="a" href="#screen-09" variant="ghost" aria-pressed="false" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text-3)">왼쪽</XButton>
              </div>
              <div class="flex-1" />
              <div class="flex items-center gap-2">
                <XButton as="a" href="#screen-19" variant="outline" class="h-10 whitespace-nowrap px-4 text-(length:--x-text-sm) text-(--x-text)">내보내기</XButton>
                <XButton as="a" href="#screen-09" variant="outline" class="h-10 whitespace-nowrap px-4 text-(length:--x-text-sm) text-(--x-text)">부분 고치기</XButton>
                <XButton as="a" href="#screen-19" class="h-10 whitespace-nowrap px-4 text-(length:--x-text-sm) font-bold"><Pin :size="15" aria-hidden="true" class="shrink-0" />이 시점 저장</XButton>
              </div>
            </div>
            <div class="mt-3 border-t border-(--x-border) pt-3">
              <p class="text-(length:--x-text-sm) font-medium">저장한 프레임 · 0장</p>
              <p class="mt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">아직 저장한 프레임이 없어요</p>
              <p class="mt-0.5 text-(length:--x-text-xs) text-(--x-text-3)">원하는 시점에서 <Pin :size="13" aria-hidden="true" class="mr-0.5 shrink-0" />이 시점 저장을 누르세요.</p>
            </div>
          </CardContent>
        </XCard>
      </div>
    </main>
</template>
