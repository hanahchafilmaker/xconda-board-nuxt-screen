<!-- 03 PC · 로그인 후 홈 — Figma 1208_대표공지_VIVE_AI 1:227 · rebuilt as shadcn + Tailwind flex · static mock, no logic/API. Text kept exactly as designed; sidebar items missing in the previous file (캐릭터 시트 / 배경 시트) restored from Figma. Full natural height: no internal scroll, all home content shown. -->
<script setup>
import { ref } from 'vue'
import { Compass, Globe } from '@lucide/vue'
import BlocksAssetCardGrid from '~/components/blocks/AssetCardGrid.vue'
import BlocksScreenSection from '~/components/blocks/ScreenSection.vue'
import BlocksToolCardGrid from '~/components/blocks/ToolCardGrid.vue'

const sidebarOpen = ref(true)

// 공통 블록 데이터 (docs/common-blocks.md) — 마크업 대신 데이터만 둔다.
const recentAssets = [
  { kind: "인물", name: "아빠", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "인물", name: "엄마", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "인물", name: "아들", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "인물", name: "아기", meta: "안3 가족 SUV 광고 › 인물", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "배경", name: "집 앞 정면", nameClass: "mt-1 text-[12px] font-medium", meta: "안3 가족 SUV 광고 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "배경", name: "차 실내 전체", nameClass: "mt-1 text-[12px] font-medium", meta: "안3 가족 SUV 광고 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "배경", name: "차 실내 운전석", nameClass: "mt-1 text-[12px] font-medium", meta: "프로젝트 없음", actions: [{ label: "프로젝트로 옮기기", href: "#screen-18" }] },
  { kind: "소품", name: "아기 카시트·쪽쪽이", nameClass: "mt-1 text-[12px] font-medium", meta: "안3 가족 SUV 광고 › 소품", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "배경", name: "소금 사막 · 흩날리는 사진⁠(가로)", nameClass: "mt-1 text-[12px] leading-snug font-medium", meta: "Seedream 배너 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
  { kind: "배경", name: "소금 사막 · 흩날리는 사진⁠(세로)", nameClass: "mt-1 text-[12px] leading-snug font-medium", meta: "Seedream 배너 › 배경", actions: [{ label: "Flex Board에 쓰기", href: "#screen-41" }] },
]
const moreTools = [
  { tool: "이미지 생성", title: "이미지 생성", description: "Seedream 5.5 · GPT Image 2 · Nano Banana 등", href: "#screen-10" },
  { tool: "Director's Cut", title: "Director's Cut", description: "그림체 + 대본 → 9컷 스토리보드", href: "#screen-12" },
  { tool: "Art Director Pro", title: "Art Director Pro", description: "이미지 1장에서 키프레임 6장", href: "#screen-12" },
  { tool: "SceneSnap", title: "SceneSnap", description: "모든 컷에서 같은 인물", href: "#screen-12" },
  { tool: "YouTube Ref", title: "YouTube Ref", description: "유튜브 영상의 느낌으로 스토리보드", href: "#screen-12", titleClass: "text-[13px] font-bold" },
  { tool: "Director's Sequence", title: "Director's Sequence", description: "키프레임 + 줄거리 → 8장면", href: "#screen-12", titleClass: "text-[13px] font-bold" },
  { tool: "Face Swap", title: "Face Swap", description: "원래 얼굴을 다른 얼굴로 정확히", href: "#screen-12", titleClass: "text-[14px] font-bold" },
  { tool: "Expression Transformer", title: "Expression Transformer", description: "표정·시점·크기를 바꿔요", href: "#screen-12", titleClass: "text-[13px] font-bold" },
  { tool: "ClothSwap", title: "ClothSwap", description: "옷 부분을 칠하면 참고 옷으로", href: "#screen-12", titleClass: "text-[14px] font-bold" },
  { tool: "이미지 업스케일", title: "이미지 업스케일", description: "저화질 사진 → 4K (Topaz)", href: "#screen-12" },
  { tool: "배경 지우기", title: "배경 지우기", description: "인물만 남기고 배경은 투명하게", href: "#screen-12" },
  { tool: "CineGrade · AI 색보정", title: "CineGrade · AI 색보정", description: "영화 장면의 색을 AI가 그대로", href: "#screen-12", titleClass: "text-[12px] font-bold" },
  { tool: "Cinematic Image Blender", title: "Cinematic Image Blender", description: "인물 + 배경 합치기", href: "#screen-12", titleClass: "text-[13px] font-bold" },
  { tool: "Auto Angle Generator", title: "Auto Angle Generator", description: "이미지 1장에서 최대 34각도", href: "#screen-12", titleClass: "text-[13px] font-bold" },
  { tool: "SpinAngle", title: "SpinAngle", description: "원 위에서 카메라 자리 고르기", href: "#screen-12", titleClass: "text-[14px] font-bold" },
  { tool: "Arrow View", title: "Arrow View", description: "화살표를 그리면 그 시점으로", href: "#screen-12", titleClass: "text-[14px] font-bold" },
  { tool: "영상 생성", title: "영상 생성", description: "Seedance 2.5 · Kling 4.0 · Veo 3.1 등", href: "#screen-13" },
  { tool: "Lip Sync", title: "Lip Sync", description: "어떤 목소리에도 입 모양 맞추기", href: "#screen-16", titleClass: "text-[13px] font-bold" },
  { tool: "SeedAudio", title: "SeedAudio", description: "스튜디오 · 보이스 · 드라마 · 템플릿", href: "#screen-17", titleClass: "text-[14px] font-bold" },
]
</script>

<template>
<section id="screen-03" class="screen x-polish" data-title="03 PC · 로그인 후 홈" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 items-center gap-2 px-6">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-2 text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3 text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-20" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[12px] text-(--x-text)">요금</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-46" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2 text-[13px] text-(--x-text)">이용 신청</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-04" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent w-9 px-0 justify-center text-[12px] text-(--x-text)" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
    <Button as="a" href="#screen-03" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-18" variant="outline" class="h-9 w-[108px] shrink-0 justify-between whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">새 소식</Button>
    <a href="#screen-20" class="contents"><span class="shrink-0 whitespace-nowrap text-[13px]">개인 ✦ 52,587</span></a>
    <a href="#screen-05" class="contents"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-card) text-[13px]">J</span></a>
  </div>

  <div class="flex">
    <aside class="flex w-[206px] shrink-0 flex-col gap-0 overflow-hidden border-r border-(--x-border) px-2.5 py-3" v-show="sidebarOpen">
      <p class="px-2 pt-[8px] pb-[8px] x-aux">메뉴 찾기</p>
      <Button as="a" href="#screen-03" variant="ghost" class="h-[31px] justify-start whitespace-nowrap px-3 text-[13px] text-(--x-text)">홈</Button>
      <div class="flex h-[37px] items-center rounded-md border border-(--x-border) bg-(--x-card) px-2">
        <span class="px-2 text-[13px]">홈</span>
      </div>
      <Button as="a" href="#screen-18" variant="ghost" class="h-[37px] px-3 justify-between whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
      <p class="px-2 pt-3 pb-1 x-aux">스튜디오</p>
      <Button as="a" href="#screen-06" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">어떻게 시작할까요?</Button>
      <p class="px-2 pt-3 pb-1 x-aux">인물·공간 준비</p>
      <Button as="a" href="#screen-07" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">캐릭터 시트</Button>
      <Button as="a" href="#screen-08" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 시트</Button>
      <Button as="a" href="#screen-09" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">Turn</Button>
      <p class="px-2 pt-3 pb-1 x-aux">연출 — 둘 중 하나</p>
      <Button as="a" href="#screen-41" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">Flex Board</Button>
      <Button as="a" href="#screen-42" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[13px] text-(--x-text)">Blocking Board</Button>
      <p class="px-2 pt-3 pb-1 x-aux">이미지</p>
      <Button as="a" href="#screen-10" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 생성</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 업스케일</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 지우기</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">옷 바꾸기</Button>
      <p class="px-2 pt-3 pb-1 x-aux">영상</p>
      <Button as="a" href="#screen-13" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">영상 생성</Button>
      <Button as="a" href="#screen-16" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
      <p class="px-2 pt-3 pb-1 x-aux">오디오 · 커뮤니티</p>
      <Button as="a" href="#screen-17" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
      <Button as="a" href="#screen-22" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
      <Button as="a" href="#screen-12" variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap text-[12px] text-(--x-text)">전체 도구 보기</Button>
      <div class="flex-1" />
      <Button variant="ghost" class="h-[37px] px-3 justify-start whitespace-nowrap x-aux" @click="sidebarOpen = false">« 메뉴 접기</Button>
    </aside>

    <main class="min-w-0 flex-1 x-page-pc pt-10 pb-16">
      <div class="flex items-center gap-[16px]">
        <h1 class="x-h1">무엇을 만들까요?</h1>
        <Button as="a" href="#screen-24" variant="outline" class="h-[29px] w-[130px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">▶ 사용법 따라 하기</Button>
      </div>
      <p class="x-subtitle mt-2">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>

      <div class="mt-8 grid grid-cols-3 gap-5">
        <a href="#screen-41" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[20px] py-[16px]">
            <ToolIcon tool="Flex Board" /><p class="x-eyebrow mt-4">01 · 스토리보드</p>
            <CardTitle class="mt-2 text-[20px] font-bold tracking-[-0.3px] text-(--x-text-strong)">Flex Board</CardTitle>
            <p class="mt-2 text-[13px] leading-relaxed text-(--x-text-2)">시나리오를 컷으로 나누고 컷마다 고칩니다.</p>
          </CardContent>
        </Card></a>
        <a href="#screen-42" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[20px] py-[16px]">
            <ToolIcon tool="Blocking Board" /><p class="x-eyebrow mt-4">02 · 3D 리허설</p>
            <CardTitle class="mt-2 text-[20px] font-bold tracking-[-0.3px] text-(--x-text-strong)">Blocking Board</CardTitle>
            <p class="mt-2 text-[13px] leading-relaxed text-(--x-text-2)">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</p>
          </CardContent>
        </Card></a>
        <a href="#screen-09" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[20px] py-[16px]">
            <ToolIcon tool="Turn" /><p class="x-eyebrow mt-4">03 · 가상 세트</p>
            <CardTitle class="mt-2 text-[20px] font-bold tracking-[-0.3px] text-(--x-text-strong)">Turn</CardTitle>
            <p class="mt-2 text-[13px] leading-relaxed text-(--x-text-2)">사진 한 장으로 360° 세트를 만듭니다.</p>
          </CardContent>
        </Card></a>
      </div>

      <BlocksScreenSection title="프로젝트 · 최근 에셋" head-class="x-section-head mt-12">
        <template #action>
          <Button as="a" href="#screen-18" variant="outline" class="h-9 whitespace-nowrap border-(--x-border) bg-transparent px-4 text-[13px] font-medium text-(--x-text)">모두 보기 →</Button>
        </template>
      </BlocksScreenSection>
      <BlocksAssetCardGrid :items="recentAssets" grid-class="mt-5 grid grid-cols-5 gap-4" card-class="gap-0 py-0 h-full w-full border-(--x-border) bg-(--x-card) text-(--x-text)" content-class="flex h-full flex-col p-3" actions-class="mt-auto flex flex-row flex-wrap items-center gap-1.5 pt-3" />

      <BlocksScreenSection title="모든 컷을 연출하세요" description="컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다." head-class="x-section-head mt-12" />
      <div class="mt-5 grid grid-cols-3 gap-5">
        <a href="#screen-41" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[16px] pt-[16px] pb-[16px]">
            <ToolIcon tool="Flex Board" /><div class="flex items-center gap-2"><CardTitle class="text-[14px] text-(--x-text)">Flex Board</CardTitle><div class="flex-1" /><span class="text-[12px]">열기 →</span></div>
            <p class="mt-[4px] italic x-aux">시나리오 → 6~36컷 스토리보드</p>
          </CardContent>
        </Card></a>
        <a href="#screen-42" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[16px] pt-[16px] pb-[16px]">
            <ToolIcon tool="Blocking Board" /><div class="flex items-center gap-2"><CardTitle class="">Blocking Board</CardTitle><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">BETA</span><div class="flex-1" /><span class="text-[12px]">열기 →</span></div>
            <p class="mt-[4px] italic x-aux">동선을 그리고 3D로 미리 보기</p>
          </CardContent>
        </Card></a>
        <a href="#screen-09" class="contents"><Card class="gap-0 py-0 border-(--x-border) bg-(--x-card) text-(--x-text)">
          <CardContent class="px-[16px] pt-[16px] pb-[16px]">
            <ToolIcon tool="Turn" /><div class="flex items-center gap-2"><CardTitle class="">Turn</CardTitle><span class="rounded bg-(--x-brand) px-1.5 py-0.5 text-[11px] font-bold text-black">신규</span><div class="flex-1" /><span class="text-[12px]">열기 →</span></div>
            <p class="mt-[4px] italic x-aux">사진 한 장 → 360° 세트</p>
          </CardContent>
        </Card></a>
      </div>

      <BlocksScreenSection title="더 많은 도구" description="이미지·영상·오디오 도구 19개" head-class="x-section-head mt-12">
        <template #action>
          <Button as="a" href="#screen-12" variant="outline" class="h-[33px] w-[120px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">전체 도구 보기 →</Button>
        </template>
      </BlocksScreenSection>
      <BlocksToolCardGrid :items="moreTools" grid-class="mt-5 flex flex-wrap gap-5 pb-4" card-class="gap-0 py-0 w-[210px] shrink-0 border-(--x-border) bg-(--x-card) text-(--x-text)" />
    </main>
  </div>
</section>
</template>
