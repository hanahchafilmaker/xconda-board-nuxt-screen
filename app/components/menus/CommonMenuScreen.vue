<!-- 공통 메뉴 — 04 PC/태블릿(스튜디오 ▾ 열림) · mo-02 모바일 메뉴
     메뉴·모달 공통 틀(menus/MenuScreenShell.vue)이 device prop으로 이 본문을 고른다.
     모달 틀은 common/XModal.vue, 드롭다운 틀은 common/XDropdown.vue 재사용.
     기기별 본문은 원문 그대로 보존했고(상태 이름만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { Pencil } from '@lucide/vue'
import { ref } from 'vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

const pcShowStudio = ref(false)
const { onDragPointerDown: moOnDragPointerDown, onDragClickCapture: moOnDragClickCapture } = useDragClickGuard()

</script>

<template>
  

  <div class="flex">

    <main class="x-page min-w-0 flex-1">
      <div class="x-page-head">
        <div class="flex items-center gap-4">
          <h1 class="x-h1">무엇을 만들까요?</h1>
          <XButton as="a" href="#screen-24" variant="outline" class="h-8 w-[130px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
        </div>
        <p class="x-subtitle">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>
      </div>

      <div class="mt-0 grid grid-cols-3 gap-4">
        <a href="#screen-41" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-5 py-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">01 · 스토리보드</p>
            <CardTitle class="mt-0 text-(length:--x-text-base) text-(--x-text)">Flex Board</CardTitle>
            <p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p>
          </CardContent>
        </XCard></a>
        <a href="#screen-42" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-5 py-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">02 · 3D 리허설</p>
            <CardTitle class="mt-0 text-(length:--x-text-xl) text-(--x-text)">Blocking Board</CardTitle>
            <p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</p>
          </CardContent>
        </XCard></a>
        <a href="#screen-09" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-5 py-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">03 · 가상 세트</p>
            <CardTitle class="mt-0 text-(length:--x-text-xl) text-(--x-text)">Turn</CardTitle>
            <p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">사진 한 장으로 360° 세트를 만듭니다.</p>
          </CardContent>
        </XCard></a>
      </div>

      <div class="mt-0 flex items-center gap-3 pt-6">
        <h2 class="text-(length:--x-text-sm) font-semibold">프로젝트 · 최근 에셋</h2>
        <XButton as="a" href="#screen-18" variant="outline" class="h-8 w-[92px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">모두 보기 →</XButton>
      </div>
      <div class="mt-0 flex flex-wrap gap-4 pt-3">
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아빠 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">엄마 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아들 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아기 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">집 앞 정면 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">차 실내 전체 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">차 실내 운전석 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 없음</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-18" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트로 옮기기</XButton><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">소품</p><p class="mt-1 text-(length:--x-text-xs) font-medium">아기 카시트·쪽쪽이 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 소품</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(가로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-0 py-0 w-[200px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(세로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-3 flex flex-row flex-wrap items-center gap-2"><XButton as="a" href="#screen-41" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-13" variant="outline" class="h-8 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
      </div>

      <div class="mt-0 flex items-baseline gap-3 pt-8">
        <h2 class="text-(length:--x-text-sm) font-semibold">모든 컷을 연출하세요</h2>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다.</p>
      </div>
      <div class="mt-0 grid grid-cols-3 gap-4 pt-3">
        <a href="#screen-41" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-4 pt-4 pb-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-sm) text-(--x-text)">Flex Board</CardTitle><div class="flex-1" /><span class="text-(length:--x-text-xs)">열기 →</span></div>
            <p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">시나리오 → 6~36컷 스토리보드</p>
          </CardContent>
        </XCard></a>
        <a href="#screen-42" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-4 pt-4 pb-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-base) text-(--x-text)">Blocking Board</CardTitle><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">BETA</span><div class="flex-1" /><span class="text-(length:--x-text-xs)">열기 →</span></div>
            <p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">동선을 그리고 3D로 미리 보기</p>
          </CardContent>
        </XCard></a>
        <a href="#screen-09" class="contents"><XCard class="gap-0 py-0">
          <CardContent class="px-4 pt-4 pb-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-base) text-(--x-text)">Turn</CardTitle><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">신규</span><div class="flex-1" /><span class="text-(length:--x-text-xs)">열기 →</span></div>
            <p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">사진 한 장 → 360° 세트</p>
          </CardContent>
        </XCard></a>
      </div>

      <div class="mt-0 flex items-center gap-3 pt-8">
        <h2 class="text-(length:--x-text-sm) font-semibold">더 많은 도구</h2>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">이미지·영상·오디오 도구 22개</p>
        <div class="flex-1" />
        <XButton as="a" href="#screen-12" variant="outline" class="h-8 w-[120px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기 →</XButton>
      </div>
      <div class="mt-0 flex flex-wrap gap-3 pt-3 pb-4">
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">디렉터스 컷</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">그림체 + 대본 → 9컷 스토리보드</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">아트 디렉터 프로</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">모든 컷에서 같은 인물</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">씬 스냅</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">이미지 1장에서 키프레임 6장</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">유튜브 레퍼런스</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">유튜브 영상의 느낌으로 스토리보드</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">디렉터스 시퀀스</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">키프레임 + 줄거리 → 8장면</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">얼굴 바꾸기</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">원래 얼굴을 다른 얼굴로 정확히</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">표정 변환</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">표정·시점·크기를 바꿔요</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">의상 바꾸기</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">옷 부분을 칠하면 참고 옷으로</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">이미지 업스케일</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">저화질 사진 → 4K (Topaz)</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">배경 지우기</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">인물만 남기고 배경은 투명하게</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">색보정</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">영화 장면의 색을 AI가 그대로</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">이미지 블렌드</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">인물 + 배경 합치기</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">자동 앵글</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">이미지 1장에서 최대 34각도</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">스핀 앵글</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">원 위에서 카메라 자리 고르기</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">화살표 시점</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">화살표를 그리면 그 시점으로</p></CardContent></XCard></a>
        <a href="#screen-16" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">립싱크</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">어떤 목소리에도 입 모양 맞추기</p></CardContent></XCard></a>
        <a href="#screen-17" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">SeedAudio</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">스튜디오 · 보이스 · 드라마 · 템플릿</p></CardContent></XCard></a>
      </div>
    </main>
  </div>
  <XDropdown v-show="pcShowStudio" class="x-popover absolute top-[52px] left-[157px] z-10 w-[500px] gap-0 py-0 shadow-xl">
    <CardContent class="space-y-1 p-2">
      <div>
        <p class="pt-2 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">시작</p>
        <a href="#screen-06" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><p class="text-(length:--x-text-xs) font-bold">어떻게 시작할까요?</p><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">대본·동선·공간 중 어디서 시작할지 골라요</p></div></a>
      </div>
      <div class="flex gap-1">
        <div class="flex flex-1 flex-col gap-0.5">
          <p class="pt-2 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
          <a href="#screen-07" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><p class="text-(length:--x-text-xs) font-bold">캐릭터 시트</p><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">얼굴·의상·소품 → 시트 · 차기</p></div></a>
          <a href="#screen-08" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><p class="text-(length:--x-text-xs) font-bold">배경 시트</p><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">위에서 본 배치 → 시트 · 차기</p></div></a>
          <a href="#screen-09" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><div class="flex items-center gap-2"><p class="text-(length:--x-text-sm) font-bold">턴</p><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">신규</span></div><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">360° 공간 → 에셋</p></div></a>
        </div>
        <div class="flex flex-1 flex-col gap-0.5">
          <p class="pt-2 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">연출 — 둘 중 하나를 골라요</p>
          <a href="#screen-41" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><p class="text-(length:--x-text-sm) font-bold">플렉스보드</p><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">대본 → 컷 → 영상</p></div></a>
          <a href="#screen-42" class="contents"><div class="flex min-h-[48px] flex-col justify-center rounded-lg px-2 py-2 hover:bg-(--x-chip)"><p class="text-(length:--x-text-sm) font-bold">블로킹보드</p><p class="mt-0 text-(length:--x-text-xs) italic text-(--x-text-3)">동선·카메라 → 영상</p></div></a>
        </div>
      </div>
    </CardContent>
  </XDropdown>

</template>

<style scoped>
.menu-chev { transition: transform .18s ease; }
details[open] > summary .menu-chev { transform: rotate(180deg); }
details[open] > .menu-sub { animation: menu-sub-in .18s ease; }
@keyframes menu-sub-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .menu-chev { transition: none; }
  details[open] > .menu-sub { animation: none; }
}
</style>
