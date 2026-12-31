<!-- 배경 시트 — 반응형 단일 마크업 (2026-12-18 Cha "반응형이 우선")
     기기별 pc/ta/mo 복제 템플릿·자체 헤더·사이드바를 제거했다.
     헤더·메뉴는 공통 셸, 레이아웃은 폭 기준 반응형. -->
<script setup>
defineProps({
  device: { type: String, required: true }, // 호환용. 레이아웃은 폭 기준 반응형
})
</script>

<template>
    <main class="x-responsive-tool mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      <p class="text-[12px] text-(--x-text-3)">스튜디오 / 이미지 생성 / 배경 시트</p>
      <div class="mt-0 flex items-center gap-2 pt-[8px]">
        <h1 class="text-[20px] font-semibold">배경 시트</h1>
        <span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">차기</span>
      </div>
      <p class="mt-0 max-w-[720px] text-[12px] leading-relaxed text-(--x-text-3)">공간 사진과 위에서 본 배치로 여러 방향이 한 장에 담긴 배경 시트를 만들어요. 만든 시트는 프로젝트 배경으로 저장돼요.</p>
      <div class="mt-4 flex flex-col gap-4 lg:flex-row">
      <XCard class="gap-0 py-0 w-full shrink-0 lg:w-[300px]">
        <CardContent class="space-y-0 px-[20px] pt-[20px] pb-[16px]">
          <p class="text-[12px]">사진 넣기</p>
          <div class="mt-2 flex h-[198px] items-center justify-center rounded-md border border-dashed border-(--x-border) bg-[rgba(255,255,255,0.03)]">
            <XButton as="a" href="#screen-08" variant="outline" class="h-[32px] whitespace-nowrap px-3 text-[12px] text-(--x-text)">사진 넣기</XButton>
          </div>
          <div class="mt-4 grid grid-cols-2 gap-4">
            <div><p class="text-[12px]">위에서 본 배치 · 선택</p><XButton as="a" href="#screen-19" variant="outline" class="mt-2 h-[32px] whitespace-nowrap px-3 text-[12px] text-(--x-text)">+ 프로젝트에서</XButton></div>
            <div><p class="text-[12px]">참고 사진 · 선택</p><XButton as="a" href="#screen-19" variant="outline" class="mt-2 h-[32px] whitespace-nowrap px-3 text-[12px] text-(--x-text)">+ 프로젝트에서</XButton></div>
          </div>
          <div class="pt-[16px]"><label for="pc-08-name" class="block text-[12px]">이름</label><XInput id="pc-08-name" placeholder="예) 집 앞 진입로 — 여름 아침" class="mt-[8px] h-10 border-(--x-border) bg-[rgba(255,255,255,0.03)] text-(--x-text)" /></div>
          <div class="pt-[16px]"><label for="pc-08-prompt" class="block text-[12px]">프롬프트</label><textarea id="pc-08-prompt" rows="3" placeholder="예) 여름 아침, 진입로 양쪽에 낮은 돌담과 소나무" class="mt-[8px] w-full resize-none rounded-md border border-(--x-border) bg-[rgba(255,255,255,0.03)] px-3 py-2 text-[12px] text-(--x-text) outline-none placeholder:text-(--x-text-3)"></textarea></div>
          <div class="flex items-center gap-3 pt-[12px]"><p class="text-[12px]">저장 위치</p><p class="text-[12px] text-(--x-text-3)">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
          <div class="pt-[8px]">
            <XButton as="a" href="#screen-35" class="h-10 w-full justify-center gap-[8px] whitespace-nowrap px-3 text-[13px] font-semibold">배경 시트 만들기<span class="text-[12px] font-normal text-black/70">크레딧 확인 중</span></XButton>
          </div>
        </CardContent>
      </XCard>
      <div class="min-w-0 flex-1 pt-[16px]">
      <h2 class="mt-0 text-[14px] font-semibold">만든 시트 · 3장</h2>
      <div class="mt-2 grid grid-cols-2 gap-2 pb-4 xl:grid-cols-4">
        <XCard class="gap-0 py-0 w-full min-w-0"><CardContent class="px-[12px] pt-[8px] pb-[12px]"><p class="text-[14px] font-medium">집 앞 정면</p><p class="mt-0 text-[12px] text-(--x-text-3)">프로젝트 배경에 저장됨</p><div class="mt-[8px] flex flex-col items-start gap-[8px]"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-[12px] text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-[12px] text-(--x-text)">영상 @Image1로</XButton></div></CardContent></XCard><XCard class="gap-0 py-0 w-full min-w-0"><CardContent class="px-[12px] pt-[8px] pb-[12px]"><p class="text-[14px] font-medium">차 실내 전체</p><p class="mt-0 text-[12px] text-(--x-text-3)">프로젝트 배경에 저장됨</p><div class="mt-[8px] flex flex-col items-start gap-[8px]"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-[12px] text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-[12px] text-(--x-text)">영상 @Image1로</XButton></div></CardContent></XCard><XCard class="gap-0 py-0 w-full min-w-0"><CardContent class="px-[12px] pt-[8px] pb-[12px]"><p class="text-[14px] font-medium">차 실내 운전석</p><p class="mt-0 text-[12px] text-(--x-text-3)">프로젝트 배경에 저장됨</p><div class="mt-[8px] flex flex-col items-start gap-[8px]"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-[12px] text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-[12px] text-(--x-text)">영상 @Image1로</XButton></div></CardContent></XCard>
      </div>
      </div>
      </div>
    </main>
</template>
