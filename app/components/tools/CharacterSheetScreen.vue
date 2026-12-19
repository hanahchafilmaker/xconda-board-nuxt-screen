<!-- 캐릭터 시트 — 반응형 단일 마크업 (2026-12-18 Cha "반응형이 우선")
     기기별 pc/ta/mo 복제 템플릿·자체 헤더·사이드바를 제거했다.
     헤더·메뉴는 공통 셸, 레이아웃은 폭 기준 반응형. -->
<script setup>
defineProps({
  device: { type: String, required: true }, // 호환용. 레이아웃은 폭 기준 반응형
})
</script>

<template>
    <main class="x-responsive-tool mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      <p class="text-(length:--x-text-xs) text-(--x-text-3)">스튜디오 / 이미지 생성 / 캐릭터 시트</p>
      <div class="mt-0 flex items-center gap-2 pt-2">
        <h1 class="text-(length:--x-text-xl) font-semibold">캐릭터 시트</h1>
        <span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">차기</span>
      </div>
      <p class="mt-0 max-w-[885px] text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">회색 배경에 정면 전신 · 후면 전신 · 얼굴 클로즈업 3패널로 만들어요. 항상 이 템플릿 형태예요.</p>
      <div class="mt-4 flex flex-col gap-4 lg:flex-row">
      <XCard class="gap-0 py-0 w-full shrink-0 lg:w-[300px]">
        <CardContent class="space-y-0 px-5 pt-5 pb-4">
          <p class="text-(length:--x-text-xs)">사진 넣기</p>
          <div class="mt-2 flex h-[198px] items-center justify-center rounded-md border border-dashed border-(--x-border) bg-[rgba(255,255,255,0.03)]">
            <XButton as="a" href="#screen-07" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">사진 넣기</XButton>
          </div>
          <div class="mt-4 grid grid-cols-2 gap-4">
            <div><p class="text-(length:--x-text-xs)">의상 · 선택</p><XButton as="a" href="#screen-19" variant="outline" class="mt-2 h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">+ 프로젝트에서</XButton></div>
            <div><p class="text-(length:--x-text-xs)">소품 · 선택</p><XButton as="a" href="#screen-19" variant="outline" class="mt-2 h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">+ 프로젝트에서</XButton></div>
          </div>
          <div class="pt-4"><label for="pc-07-name" class="block text-(length:--x-text-xs)">이름</label><XInput id="pc-07-name" placeholder="예) 유나 — 해변 운전자" class="mt-2 h-10 border-(--x-border) bg-[rgba(255,255,255,0.03)] text-(--x-text)" /></div>
          <div class="flex items-center gap-3 pt-3"><p class="text-(length:--x-text-xs)">저장 위치</p><p class="text-(length:--x-text-xs) text-(--x-text-3)">개인 라이브러리 자동 저장 · 프로젝트 미연결</p></div>
          <div class="pt-2">
            <XButton as="a" href="#screen-35" class="h-10 w-full justify-center gap-2 whitespace-nowrap px-3 text-(length:--x-text-sm) font-semibold">캐릭터 시트 만들기<span class="text-(length:--x-text-xs) font-normal text-black/70">크레딧 확인 중</span></XButton>
          </div>
        </CardContent>
      </XCard>
      <div class="min-w-0 flex-1 pt-4">
      <p class="text-(length:--x-text-xs) text-(--x-text-3)">시트 미리보기 · 템플릿</p><XCharacterSheet class="mt-2 max-w-[560px]" />
      <h2 class="mt-4 text-(length:--x-text-sm) font-semibold">만든 시트 · 4장</h2>
      <div class="mt-2 grid grid-cols-2 gap-2 pb-4 xl:grid-cols-4">
        <XCard class="gap-0 py-0 w-full min-w-0"><CardContent class="px-3 pt-2 pb-3"><p class="text-(length:--x-text-sm) font-medium">아빠</p><p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-2 flex flex-col items-start gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 @Image1로</XButton></div></CardContent></XCard><XCard class="gap-0 py-0 w-full min-w-0"><CardContent class="px-3 pt-2 pb-3"><p class="text-(length:--x-text-sm) font-medium">엄마</p><p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-2 flex flex-col items-start gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 @Image1로</XButton></div></CardContent></XCard><XCard class="gap-0 py-0 w-full min-w-0"><CardContent class="px-3 pt-2 pb-3"><p class="text-(length:--x-text-sm) font-medium">아들</p><p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-2 flex flex-col items-start gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 @Image1로</XButton></div></CardContent></XCard><XCard class="gap-0 py-0 w-full min-w-0"><CardContent class="px-3 pt-2 pb-3"><p class="text-(length:--x-text-sm) font-medium">아기</p><p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 인물에 저장됨</p><div class="mt-2 flex flex-col items-start gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-xs) text-(--x-text)">영상 @Image1로</XButton></div></CardContent></XCard>
      </div>
      </div>
      </div>
    </main>
</template>
