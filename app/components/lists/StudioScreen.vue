<!-- 스튜디오 — 06 PC/태블릿 · mo-03 모바일
     목록·카드 공통 틀(lists/ListScreenShell.vue)이 device prop으로 이 본문을 고른다.
     기기별 본문은 원문 그대로 보존했고(이름 충돌만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

</script>

<template>
  

  <div class="flex min-h-0 flex-1" style="height:calc(100% - 64px)">

    <main class="x-page service-start min-w-0 flex-1 overflow-y-auto">
      <div class="x-page-head">
        <p class="x-eyebrow x-rise" style="--i:0">스튜디오</p>
        <div class="flex items-center gap-3">
        <h1 data-tour="studio-start" class="x-h1 x-rise" style="--i:0">어떻게 시작할까요?</h1>
        <span class="flex-1" />
        <XButton as="a" href="#screen-24" variant="outline" class="h-11 w-[130px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton><button type="button" data-studio-tour-replay class="flex h-11 shrink-0 items-center rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">스튜디오 둘러보기</button>
        </div>
        <p style="--i:1" class="x-subtitle x-rise max-w-[720px]">아래 네 단계를 따라가면 영상 생성까지 끝나요. 레퍼런스부터 넣고, 프롬프트를 적고, 견적을 승인하면 바로 만들어요.</p>
      </div>
      <XStartFlow generate-href="#screen-13" class="x-rise" style="--i:2" />
      <p class="mt-10 text-(length:--x-text-sm) font-semibold">직접 도구로 시작하기</p>
      <div class="service-start-grid mt-4 grid grid-cols-4 gap-6 pb-4">
        <a href="#screen-41" class="block cursor-pointer"><XCard data-tour="studio-flex" class="x-rise x-lift gap-0 h-full min-h-[232px] py-0" style="--i:1"><CardContent class="flex h-full flex-col p-6"><CardTitle class="text-(length:--x-text-lg) font-bold tracking-[-0.2px] text-(--x-text-strong)">Flex Board</CardTitle><p class="x-eyebrow mt-2">대본으로 시작</p><p class="mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">대본을 컷으로 나누고 컷마다 그림을 고쳐요</p><p class="mt-auto pt-6 text-(length:--x-text-sm) font-semibold text-(--x-brand)">시작하기 →</p></CardContent></XCard></a>
        <a href="#screen-42" class="block cursor-pointer"><XCard data-tour="studio-blocking" class="x-rise x-lift gap-0 h-full min-h-[232px] py-0" style="--i:2"><CardContent class="flex h-full flex-col p-6"><CardTitle class="text-(length:--x-text-lg) font-bold tracking-[-0.2px] text-(--x-text-strong)">Blocking Board</CardTitle><p class="x-eyebrow mt-2">동선·카메라부터</p><p class="mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">인물 위치와 카메라를 3D로 먼저 잡아요</p><p class="mt-auto pt-6 text-(length:--x-text-sm) font-semibold text-(--x-brand)">시작하기 →</p></CardContent></XCard></a>
        <a href="#screen-09" class="block cursor-pointer"><XCard class="x-rise x-lift gap-0 h-full min-h-[232px] py-0" style="--i:3"><CardContent class="flex h-full flex-col p-6"><CardTitle class="text-(length:--x-text-lg) font-bold tracking-[-0.2px] text-(--x-text-strong)">Turn</CardTitle><p class="x-eyebrow mt-2">공간부터</p><p class="mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">사진 한 장으로 360° 세트를 만들어요</p><p class="mt-auto pt-6 text-(length:--x-text-sm) font-semibold text-(--x-brand)">시작하기 →</p></CardContent></XCard></a>
        <a href="#screen-13" class="block cursor-pointer"><XCard data-tour="studio-onecut" class="x-rise x-lift gap-0 h-full min-h-[232px] py-0" style="--i:4"><CardContent class="flex h-full flex-col p-6"><CardTitle class="text-(length:--x-text-lg) font-bold tracking-[-0.2px] text-(--x-text-strong)">영상 생성</CardTitle><p class="x-eyebrow mt-2">바로 한 컷</p><p class="mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">설명과 참조 이미지로 영상 한 컷을 바로 만들어요</p><p class="mt-auto pt-6 text-(length:--x-text-sm) font-semibold text-(--x-brand)">시작하기 →</p></CardContent></XCard></a>
      </div>
    </main>
  </div>

</template>
