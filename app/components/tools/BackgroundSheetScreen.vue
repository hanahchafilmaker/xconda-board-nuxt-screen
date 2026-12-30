<!-- 배경 시트 — 반응형 단일 마크업 (2026-12-18 Cha "반응형이 우선")
     기기별 pc/ta/mo 복제 템플릿·자체 헤더·사이드바를 제거했다.
     헤더·메뉴는 공통 셸, 레이아웃은 폭 기준 반응형. -->
<script setup>
defineProps({
  device: { type: String, required: true }, // 호환용. 레이아웃은 폭 기준 반응형
})
</script>

<template>
    <main class="x-responsive-tool x-page-tool">
      <div class="x-page-head mb-0!">
        <div class="flex items-center gap-2">
        <h1 class="x-h1">배경 시트</h1>
        <span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">차기</span>
        </div>
        <p class="x-subtitle max-w-180">공간 사진과 위에서 본 배치로 여러 방향이 한 장에 담긴 배경 시트를 만들어요. 만든 시트는 프로젝트 배경으로 저장돼요.</p>
      </div>
      <!-- 전 도구 3열 (결-45): 레퍼런스 / 입력·견적·만들기 / 결과 -->
      <div class="mt-4 flex gap-4 service-tool-layout">
        <div class="service-tool-refcol">
          <p class="service-tool-refcol-head">레퍼런스</p>
          <p class="text-(length:--x-text-xs)">사진 넣기</p>
          <div class="flex h-49.5 items-center justify-center rounded-md border border-dashed border-(--x-border) bg-(--x-white)/3">
            <XButton size="sm" as="a" href="#screen-08" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">사진 넣기</XButton>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div><p class="text-(length:--x-text-xs)">위에서 본 배치 · 선택</p><XButton size="sm" as="a" href="#screen-19" variant="outline" class="mt-2 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">+ 프로젝트에서</XButton></div>
            <div><p class="text-(length:--x-text-xs)">참고 사진 · 선택</p><XButton size="sm" as="a" href="#screen-19" variant="outline" class="mt-2 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">+ 프로젝트에서</XButton></div>
          </div>
        </div>
      <XCard class="gap-0 py-0 h-fit w-full service-tool-panel">
        <CardContent class="space-y-0 p-5">
          <div><label for="pc-08-name" class="block text-(length:--x-text-xs)">이름</label><XInput id="pc-08-name" placeholder="예) 집 앞 진입로 — 여름 아침" class="mt-2 h-10 border-(--x-border) bg-(--x-white)/3 text-(--x-text)" /></div>
          <div class="flex items-center gap-3 pt-3"><p class="text-(length:--x-text-xs)">저장 위치</p><p class="text-(length:--x-text-xs) text-(--x-text-3)"><SaveTarget /></p></div>
          <div class="pt-2">
            <XButton size="lg" as="a" href="#screen-35" class="w-full justify-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) font-bold">배경 시트 만들기<span class="text-(length:--x-text-xs) font-normal text-black/70">크레딧 확인 중</span></XButton>
          </div>
        </CardContent>
      </XCard>
      <div class="min-w-0 flex-1 service-tool-results">
      <h2 class="mt-0 text-(length:--x-text-sm) font-semibold">만든 시트 · 3장</h2>
      <div class="mt-2 grid grid-cols-2 gap-2 pb-4">
        <XCard class="gap-0 py-0 w-full min-w-0"><CardContent class="px-3 pt-2 pb-3"><p class="text-(length:--x-text-sm) font-medium">집 앞 정면</p><p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 배경에 저장됨</p><div class="mt-2 flex flex-col items-start gap-2"><XButton size="sm" as="a" href="#screen-41" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">플렉스보드에 쓰기</XButton><XButton size="sm" as="a" href="#screen-13" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 @Image1로</XButton></div></CardContent></XCard><XCard class="gap-0 py-0 w-full min-w-0"><CardContent class="px-3 pt-2 pb-3"><p class="text-(length:--x-text-sm) font-medium">차 실내 전체</p><p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 배경에 저장됨</p><div class="mt-2 flex flex-col items-start gap-2"><XButton size="sm" as="a" href="#screen-41" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">플렉스보드에 쓰기</XButton><XButton size="sm" as="a" href="#screen-13" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 @Image1로</XButton></div></CardContent></XCard><XCard class="gap-0 py-0 w-full min-w-0"><CardContent class="px-3 pt-2 pb-3"><p class="text-(length:--x-text-sm) font-medium">차 실내 운전석</p><p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 배경에 저장됨</p><div class="mt-2 flex flex-col items-start gap-2"><XButton size="sm" as="a" href="#screen-41" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">플렉스보드에 쓰기</XButton><XButton size="sm" as="a" href="#screen-13" variant="outline" class="whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 @Image1로</XButton></div></CardContent></XCard>
      </div>
      <ResultShareBar />
      </div>
      </div>
    </main>
</template>
