<!-- 프로필 메뉴 — 05 PC/태블릿 · mo-14 모바일 더보기
     메뉴·모달 공통 틀(menus/MenuScreenShell.vue)이 device prop으로 이 본문을 고른다.
     모달 틀은 common/XModal.vue, 드롭다운 틀은 common/XDropdown.vue 재사용.
     기기별 본문은 원문 그대로 보존했고(상태 이름만 기기 접두사),
     <section> 껍데기(id·class·data-title·style)는 viewer-1208 래퍼 파일에 남겼다. -->
<script setup>
import { Compass, Globe, Pencil, Menu, Clapperboard, Ellipsis, Folder, House, Image as ImageIcon } from '@lucide/vue'
import { ref } from 'vue'
import ToolDownloads from '~/components/ToolDownloads.vue'

defineProps({
  device: { type: String, required: true }, // 'pc' | 'ta' | 'mo'
})

// ── pc-05 (pc) ──
const pcSidebarOpen = ref(true)

// 프로필 메뉴: 이 화면이 '열림' 상태라 기본 표시.
const pcShowProfile = ref(true)
const pcShowVerify = ref(false)
// ── ta-05 (ta) ──
const taShowNav = ref(true)
// ── mo-14 (mo) ──
const moShowVerify = ref(false)
</script>

<template>
  <template v-if="device === 'pc'">
  <XHeader device="pc" variant="plain" class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <XButton as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton>
    <XButton as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton>
    <XButton as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton>
    <XButton as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">Hub</XButton>
    <XButton as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">요금</XButton>
    <XButton as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton>
    <div class="flex-1" />
    <XButton as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap w-9 px-0 justify-center text-(length:--x-text-sm) text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></XButton>
    <XButton as="a" href="#screen-05" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton>
    <XButton as="a" href="#screen-18" variant="outline" class="h-9 w-[108px] shrink-0 justify-between whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
    <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm)"><XCreditBadge /></span></a>
    <span class="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)" @click="pcShowProfile = !pcShowProfile">J</span>
  </XHeader>

  <div class="flex">
    <aside class="flex w-[206px] shrink-0 flex-col gap-0 overflow-hidden border-r border-(--x-border) px-2.5 py-3" v-show="pcSidebarOpen">
      <p class="px-2 pt-2 pb-2 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</p>
      <XButton as="a" href="#screen-03" variant="ghost" class="h-8 justify-start whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">홈</XButton>
      <div class="flex h-9 items-center rounded-lg border border-(--x-border) bg-(--x-card) px-2">
        <span class="px-2 text-(length:--x-text-sm)">홈</span>
      </div>
      <XButton as="a" href="#screen-18" variant="ghost" class="h-9 px-3 justify-between whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
      <XButton as="a" href="#screen-06" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">어떻게 시작할까요?</XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
      <XButton as="a" href="#screen-07" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">캐릭터 시트</XButton>
      <XButton as="a" href="#screen-08" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 시트</XButton>
      <XButton as="a" href="#screen-09" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
      <XButton as="a" href="#screen-41" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board</XButton>
      <XButton as="a" href="#screen-42" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
      <XButton as="a" href="#screen-10" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 생성</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 업스케일</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">옷 바꾸기</XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
      <XButton as="a" href="#screen-13" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 생성</XButton>
      <XButton as="a" href="#screen-16" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">립싱크</XButton>
      <p class="px-2 pt-3 pb-1 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
      <XButton as="a" href="#screen-17" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
      <XButton as="a" href="#screen-22" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
      <XButton as="a" href="#screen-12" variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기</XButton>
      <div class="flex-1" />
      <XButton variant="ghost" class="h-9 px-3 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-3)" @click="pcSidebarOpen = false">« 메뉴 접기</XButton>
    </aside>

    <main class="min-w-0 flex-1 px-14 py-6">
      <div class="flex items-center gap-4">
        <h1 class="text-(length:--x-text-xl) font-semibold">무엇을 만들까요?</h1>
        <XButton as="a" href="#screen-24" variant="outline" class="h-8 w-[130px] whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
      </div>
      <p class="mt-0 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>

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
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">Director's Cut</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">그림체 + 대본 → 9컷 스토리보드</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">Art Director Pro</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">모든 컷에서 같은 인물</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">SceneSnap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">이미지 1장에서 키프레임 6장</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">YouTube Ref</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">유튜브 영상의 느낌으로 스토리보드</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Director's Sequence</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">키프레임 + 줄거리 → 8장면</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Face Swap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">원래 얼굴을 다른 얼굴로 정확히</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Expression Transformer</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">표정·시점·크기를 바꿔요</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">ClothSwap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">옷 부분을 칠하면 참고 옷으로</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">이미지 업스케일</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">저화질 사진 → 4K (Topaz)</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">배경 지우기</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">인물만 남기고 배경은 투명하게</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-xs) font-bold">CineGrade · AI 색보정</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">영화 장면의 색을 AI가 그대로</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Cinematic Image Blender</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">인물 + 배경 합치기</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Auto Angle Generator</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">이미지 1장에서 최대 34각도</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">SpinAngle</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">원 위에서 카메라 자리 고르기</p></CardContent></XCard></a>
        <a href="#screen-12" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Arrow View</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">화살표를 그리면 그 시점으로</p></CardContent></XCard></a>
        <a href="#screen-16" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">Lip Sync</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">어떤 목소리에도 입 모양 맞추기</p></CardContent></XCard></a>
        <a href="#screen-17" class="contents"><XCard class="gap-0 py-0 w-[210px] shrink-0"><CardContent class="p-3"><p class="text-(length:--x-text-sm) font-bold">SeedAudio</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">스튜디오 · 보이스 · 드라마 · 템플릿</p></CardContent></XCard></a>
      </div>
    </main>
  </div>
  <XDropdown v-show="pcShowProfile" class="x-popover absolute top-[53px] right-[16px] z-10 w-[220px] gap-0 py-0 shadow-xl">
    <CardContent class="space-y-0 p-4">
      <a href="#screen-18" class="contents"><div class="flex h-9 items-center justify-between px-2 py-0"><span class="text-(length:--x-text-xs)">프로젝트</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">에셋 29개</span></div></a>
      <div class="my-1 border-t border-(--x-border)" />
      <div class="my-1 border-t border-(--x-border)" />
      <XButton as="a" href="#screen-01" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap px-3 text-(length:--x-text-sm) text-(--x-text)">로그아웃</XButton>
    </CardContent>
  </XDropdown>
  <VerifySheet :open="pcShowVerify" @close="pcShowVerify = false" />
  </template>
  <template v-else-if="device === 'ta'">
  <XHeader device="ta" variant="plain" class="flex h-[56px] items-center gap-2 border-b border-(--x-border) px-8">
    <a href="#screen-ta-03" class="contents" aria-label="Xconda 홈"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0" loading="eager" decoding="async"></a>
    <details class="relative shrink-0"><summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) text-(length:--x-text-sm) text-(--x-text)"><Menu :size="14" /></summary><div class="absolute right-0 top-[40px] z-20 w-[280px] rounded-lg border border-(--x-border) bg-(--x-card) p-2 shadow-xl"><XButton as="a" href="#screen-ta-06" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">스튜디오 ▾</XButton><XButton as="a" href="#screen-ta-10" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 ▾</XButton><XButton as="a" href="#screen-ta-13" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 ▾</XButton><XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton><XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton><XButton as="a" href="#screen-ta-45" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Workspace</XButton><XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Hub</XButton><XButton as="a" href="#screen-ta-20" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">요금</XButton><XButton as="a" href="#screen-ta-43" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">MCP</XButton>
    <XButton as="a" href="#screen-ta-46" variant="ghost" class="h-8 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이용 신청</XButton><XButton as="a" href="#screen-ta-04" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Compass :size="15" aria-hidden="true" class="shrink-0" />페이지 네비게이션</XButton><XButton as="a" href="#screen-ta-05" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</XButton><div class="flex items-center justify-between px-2 py-1.5"><span class="text-(length:--x-text-sm)">프로젝트</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">29</span></div><XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">새 소식</XButton></div></details>
    <div class="flex-1" />
    <a href="#screen-ta-20" class="contents"><span class="shrink-0 whitespace-nowrap text-(length:--x-text-sm)"><XCreditBadge /></span></a>
    <a href="#screen-ta-05" class="contents"><span class="flex h-9 w-[34px] shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm)">J</span></a>
  </XHeader>

  <nav v-show="taShowNav" class="flex h-[48px] shrink-0 items-center gap-2 overflow-x-auto border-b border-(--x-border) px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">메뉴 찾기</p>
    <a href="#screen-ta-03" class="contents"><div class="flex items-center rounded-lg border border-(--x-border) bg-(--x-card) px-2 py-1.5">
      <span class="px-2 text-(length:--x-text-sm)">홈</span>
    </div></a>
    <XButton as="a" href="#screen-ta-18" variant="ghost" class="h-10 justify-between whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트 <span>29</span></XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오</p>
    <XButton as="a" href="#screen-ta-06" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">어떻게 시작할까요?</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">인물·공간 준비</p>
    <XButton as="a" href="#screen-ta-07" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">캐릭터 시트</XButton>
    <XButton as="a" href="#screen-ta-08" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 시트</XButton>
    <XButton as="a" href="#screen-ta-09" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Turn</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">보드</p>
    <XButton as="a" href="#screen-ta-41" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board</XButton>
    <XButton as="a" href="#screen-ta-42" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Blocking Board</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">이미지</p>
    <XButton as="a" href="#screen-ta-10" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 생성</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">이미지 업스케일</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">배경 지우기</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">옷 바꾸기</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">영상</p>
    <XButton as="a" href="#screen-ta-13" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 생성</XButton>
    <XButton as="a" href="#screen-ta-16" variant="ghost" class="h-10 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">립싱크</XButton>
    <p class="shrink-0 whitespace-nowrap px-1 text-(length:--x-text-xs) text-(--x-text-3)">오디오 · 커뮤니티</p>
    <XButton as="a" href="#screen-ta-17" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">오디오</XButton>
    <XButton as="a" href="#screen-ta-22" variant="ghost" class="h-8 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">커뮤니티</XButton>
    <XButton as="a" href="#screen-ta-12" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기</XButton>
    <XButton @click="taShowNav = !taShowNav" variant="ghost" class="h-9 justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text-3)">« 메뉴 접기</XButton>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>

  <div class="flex min-h-0 flex-1 flex-col overflow-y-auto px-8 py-4">

    <main class="min-w-0 flex-1">
      <div class="flex items-center gap-3">
        <h1 class="text-(length:--x-text-xl) font-semibold">무엇을 만들까요?</h1>
        <XButton as="a" href="#screen-ta-24" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">▶ 사용법 따라 하기</XButton>
      </div>
      <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>

      <div class="mt-2 grid grid-cols-2 gap-3">
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">01 · 스토리보드</p>
            <CardTitle class="mt-1 text-(length:--x-text-base) text-(--x-text)">Flex Board</CardTitle>
            <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p>
          </CardContent>
        </XCard>
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">02 · 3D 리허설</p>
            <CardTitle class="mt-1 text-(length:--x-text-xl) text-(--x-text)">Blocking Board</CardTitle>
            <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</p>
          </CardContent>
        </XCard>
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <p class="text-(length:--x-text-xs) text-(--x-text-3)">03 · 가상 세트</p>
            <CardTitle class="mt-1 text-(length:--x-text-xl) text-(--x-text)">Turn</CardTitle>
            <p class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">사진 한 장으로 360° 세트를 만듭니다.</p>
          </CardContent>
        </XCard>
      </div>

      <div class="mt-3 flex items-center gap-3">
        <h2 class="text-(length:--x-text-sm) font-semibold">프로젝트 · 최근 에셋</h2>
        <XButton as="a" href="#screen-ta-19" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">모두 보기 →</XButton>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3">
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아빠 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">엄마 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아들 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">인물</p><p class="mt-1 text-(length:--x-text-sm) font-medium">아기 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 인물</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">집 앞 정면 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">차 실내 전체 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 배경</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) font-medium">차 실내 운전석 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 없음</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-18" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">프로젝트로 옮기기</XButton><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">소품</p><p class="mt-1 text-(length:--x-text-xs) font-medium">아기 카시트·쪽쪽이 <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">안3 가족 SUV 광고 › 소품</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(가로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-semibold text-(--x-text-2)">배경</p><p class="mt-1 text-(length:--x-text-xs) leading-snug font-medium">소금 사막 · 흩날리는 사진⁠(세로) <Pencil :size="13" aria-hidden="true" class="ml-0.5 shrink-0 text-(--x-text-3)" /></p><p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">Seedream 배너 › 배경</p><div class="mt-1 flex flex-col gap-1"><XButton as="a" href="#screen-ta-41" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">Flex Board에 쓰기</XButton><XButton as="a" href="#screen-ta-35" variant="outline" class="h-8 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">영상 만들기</XButton></div></CardContent></XCard>
      </div>

      <div class="mt-3 flex items-baseline gap-3">
        <h2 class="text-(length:--x-text-sm) font-semibold">모든 컷을 연출하세요</h2>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다.</p>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3">
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-sm) text-(--x-text)">Flex Board</CardTitle><div class="flex-1" /><a href="#screen-ta-06" class="contents"><span class="text-(length:--x-text-xs)">열기 →</span></a></div>
            <p class="mt-2 text-(length:--x-text-xs) italic text-(--x-text-3)">시나리오 → 6~36컷 스토리보드</p>
          </CardContent>
        </XCard>
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-base) text-(--x-text)">Blocking Board</CardTitle><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">BETA</span><div class="flex-1" /><a href="#screen-ta-06" class="contents"><span class="text-(length:--x-text-xs)">열기 →</span></a></div>
            <p class="mt-2 text-(length:--x-text-xs) italic text-(--x-text-3)">동선을 그리고 3D로 미리 보기</p>
          </CardContent>
        </XCard>
        <XCard class="gap-2 py-0">
          <CardContent class="p-4">
            <div class="flex items-center gap-2"><CardTitle class="text-(length:--x-text-base) text-(--x-text)">Turn</CardTitle><span class="rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-black">신규</span><div class="flex-1" /><a href="#screen-ta-09" class="contents"><span class="text-(length:--x-text-xs)">열기 →</span></a></div>
            <p class="mt-2 text-(length:--x-text-xs) italic text-(--x-text-3)">사진 한 장 → 360° 세트</p>
          </CardContent>
        </XCard>
      </div>

      <div class="mt-3 flex items-center gap-3">
        <h2 class="text-(length:--x-text-sm) font-semibold">더 많은 도구</h2>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">이미지·영상·오디오 도구 22개</p>
        <div class="flex-1" />
        <XButton as="a" href="#screen-ta-12" variant="outline" class="h-9 whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">전체 도구 보기 →</XButton>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3 pb-4">
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-bold">Director's Cut</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">그림체 + 대본 → 9컷 스토리보드</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-bold">Art Director Pro</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">모든 컷에서 같은 인물</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">SceneSnap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">이미지 1장에서 키프레임 6장</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">YouTube Ref</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">유튜브 영상의 느낌으로 스토리보드</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Director's Sequence</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">키프레임 + 줄거리 → 8장면</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Face Swap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">원래 얼굴을 다른 얼굴로 정확히</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Expression Transformer</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">표정·시점·크기를 바꿔요</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">ClothSwap</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">옷 부분을 칠하면 참고 옷으로</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-bold">이미지 업스케일</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">저화질 사진 → 4K (Topaz)</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-xs) font-bold">CineGrade · AI 색보정</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">영화 장면의 색을 AI가 그대로</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Cinematic Image Blender</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">인물 + 배경 합치기</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Auto Angle Generator</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">이미지 1장에서 최대 34각도</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">SpinAngle</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">원 위에서 카메라 자리 고르기</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Arrow View</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">화살표를 그리면 그 시점으로</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">Lip Sync</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">어떤 목소리에도 입 모양 맞추기</p></CardContent></XCard>
        <XCard class="gap-2 py-0"><CardContent class="p-4"><p class="text-(length:--x-text-sm) font-bold">SeedAudio</p><p class="mt-1 text-(length:--x-text-xs) italic text-(--x-text-3)">스튜디오 · 보이스 · 드라마 · 템플릿</p></CardContent></XCard>
      </div>
    </main>
  </div>
  <XDropdown class="gap-2 absolute top-[56px] right-[16px] z-10 w-[260px] shadow-xl py-0">
    <CardContent class="space-y-1 p-4">
      <a href="#screen-ta-18" class="contents"><div class="flex items-center justify-between px-2 py-1.5"><span class="text-(length:--x-text-xs)">프로젝트</span><span class="text-(length:--x-text-xs) text-(--x-text-3)">에셋 29개</span></div></a>
      <div class="my-1 border-t border-(--x-border)" />
      <div class="my-1 border-t border-(--x-border)" />
      <XButton as="a" href="#screen-ta-01" variant="ghost" class="h-10 w-full justify-start whitespace-nowrap text-(length:--x-text-sm) text-(--x-text)">로그아웃</XButton>
    </CardContent>
  </XDropdown>
  </template>
  <template v-else-if="device === 'mo'">
<XHeader device="mo" class="h-[72px] gap-2 border-(--x-elevated) px-3.5">
<XButton as="a" href="#mo-03" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 text-(length:--x-text-xl) text-(--x-text) hover:bg-(--x-elevated)">‹</XButton>
<strong class="ml-2 whitespace-nowrap text-(length:--x-text-sm)">더보기</strong>
<span class="flex-1" />
<XChip class="px-3 py-1.5 text-(length:--x-text-sm)"><XCreditBadge variant="balance" /></XChip>
</XHeader>
<main class="px-4 pb-6 pt-4">
<div class="flex flex-col">
<XButton as="a" href="#mo-17" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b px-0 py-2 text-left text-(--x-text) hover:bg-transparent"><span><strong class="block text-(length:--x-text-sm)">오디오</strong><span class="text-(length:--x-text-xs) text-(--x-text-3)">SeedAudio · 보이스 · 드라마</span></span><span class="faq-chevron text-(length:--x-text-xl) text-(--x-text-2)">›</span></XButton>
<XButton as="a" href="#mo-22" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b px-0 py-2 text-left text-(--x-text) hover:bg-transparent"><span><strong class="block text-(length:--x-text-sm)">커뮤니티</strong><span class="text-(length:--x-text-xs) text-(--x-text-3)">밈 프롬프트 · 에셋</span></span><span class="faq-chevron text-(length:--x-text-xl) text-(--x-text-2)">›</span></XButton>
<XButton as="a" href="#mo-20" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b px-0 py-2 text-left text-(--x-text) hover:bg-transparent"><span><strong class="block text-(length:--x-text-sm)">요금제</strong><span class="text-(length:--x-text-xs) text-(--x-text-3)">구독 · 크레딧 팩 · 환불</span></span><span class="faq-chevron text-(length:--x-text-xl) text-(--x-text-2)">›</span></XButton>
<XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b px-0 py-2 text-left text-(--x-text) hover:bg-transparent"><span><strong class="block text-(length:--x-text-sm)">허브</strong><span class="text-(length:--x-text-xs) text-(--x-text-3)">공지 · 툴 사용법 · 뉴스 · Q&amp;A</span></span><span class="faq-chevron text-(length:--x-text-xl) text-(--x-text-2)">›</span></XButton>
<XButton as="a" href="#mo-45" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b px-0 py-2 text-left text-(--x-text) hover:bg-transparent"><span><strong class="block text-(length:--x-text-sm)">워크스페이스</strong><span class="text-(length:--x-text-xs) text-(--x-text-3)">내 조직 · 멤버</span></span><span class="faq-chevron text-(length:--x-text-xl) text-(--x-text-2)">›</span></XButton>
<XButton as="a" href="#mo-44" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b px-0 py-2 text-left text-(--x-text) hover:bg-transparent"><span><strong class="block text-(length:--x-text-sm)">MCP 연결</strong><span class="text-(length:--x-text-xs) text-(--x-text-3)">Claude에서 바로 만들기</span></span><span class="faq-chevron text-(length:--x-text-xl) text-(--x-text-2)">›</span></XButton>
<XButton as="a" href="#mo-46" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b px-0 py-2 text-left text-(--x-text) hover:bg-transparent"><span><strong class="block text-(length:--x-text-sm)">이용 신청</strong><span class="text-(length:--x-text-xs) text-(--x-text-3)">Enterprise · 워크스페이스 심사</span></span><span class="faq-chevron text-(length:--x-text-xl) text-(--x-text-2)">›</span></XButton>
<a href="#mo-13" class="flex items-center justify-between whitespace-nowrap border-b border-(--x-border) py-2 text-(--x-text) no-underline"><span><strong class="block text-(length:--x-text-sm)">무료 체험 ↗</strong><span class="text-(length:--x-text-xs) text-(--x-text-3)">새 창</span></span><span class="faq-chevron text-(length:--x-text-xl) text-(--x-text-2)">›</span></a>
<XButton as="a" href="#mo-05" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b px-0 py-2 text-left text-(--x-text) hover:bg-transparent"><span><strong class="block text-(length:--x-text-sm)">언어</strong><span class="text-(length:--x-text-xs) text-(--x-text-3)">한국어</span></span><span class="faq-chevron text-(length:--x-text-xl) text-(--x-text-2)">›</span></XButton>
<XButton as="a" href="#mo-01" variant="ghost" class="h-auto w-full justify-start whitespace-nowrap rounded-none px-0 py-2 text-left text-(--x-text) hover:bg-transparent"><strong class="text-(length:--x-text-sm)">로그아웃</strong></XButton>
</div>
<section aria-labelledby="mo14-downloads-title" class="mt-6">
<h2 id="mo14-downloads-title" class="mb-1 text-(length:--x-text-sm) font-black">도구 다운로드</h2>
<p class="mb-3 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">크롬 확장과 블렌더 애드온을 내려받아 설치하세요.</p>
<ToolDownloads compact />
</section>
</main>
<nav aria-label="하단 메뉴" class="flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-2">
<XButton as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><House :size="18" /></span>스튜디오</XButton>
<XButton as="a" href="#mo-10" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><ImageIcon :size="18" /></span>이미지</XButton>
<XButton as="a" href="#mo-13" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><Clapperboard :size="18" /></span>영상</XButton>
<XButton as="a" href="#mo-18" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-text-2) hover:bg-transparent"><span class="text-(length:--x-text-xl) leading-none"><Folder :size="18" /></span>프로젝트</XButton>
<XButton as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-(length:--x-text-sm) text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-(length:--x-text-xl) leading-none"><Ellipsis :size="18" /></span>더보기</XButton>
</nav>
<VerifySheet sheet :open="moShowVerify" @close="moShowVerify = false" />
  </template>
</template>
