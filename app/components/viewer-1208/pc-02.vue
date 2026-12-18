<!-- 02 PC · 가입 창(가입 후 영상 만들기로) — Figma 1208_대표공지_VIVE_AI 1:107 · rebuilt as shadcn + Tailwind flex · static mock, no logic/API. Text kept exactly as designed. Signup shown as a static Card overlay (no Dialog state). Header 허브·워크스페이스·MCP 진입점 추가 (Cha 2026-12-12), 요금은 정책 제35조·별표2로 비노출 유지. -->
<script setup>
import { ref } from 'vue'
import { Globe, Image as ImageIcon, Pencil, Play, Sparkles } from '@lucide/vue'
import hero0 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

// 가입 창 모달: 피그마 화면의 내용이라 로드 시 표시 (기본 true, 닫기 시 false 유지).
const showSignup = ref(true)
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
const playingCut = ref(null)
const heroCut = { title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', poster: hero0 }
</script>

<template>
<section id="screen-02" class="screen x-polish" data-title="02 PC · 가입 창(가입 후 영상 만들기로)" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-16 items-center gap-2 px-[100px]">
    <a href="#screen-01" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="mr-4 h-6 w-[113px] shrink-0 object-cover" loading="eager" decoding="async"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[13px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[13px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[13px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-17" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[13px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[13px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-13" class="h-9 shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent px-3.5 text-[13px] font-semibold text-(--x-brand) hover:bg-(--x-brand)/10">AI에게 제작 맡기기</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-45" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2.5 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2.5 text-[13px] text-(--x-text)">Hub</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-9 shrink-0 whitespace-nowrap px-2.5 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-02" variant="outline" class="ml-2 h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[13px] text-(--x-text)" aria-label="언어 선택"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-02" variant="outline" class="h-9 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3.5 text-[13px] text-(--x-text)">로그인</Button>
    <Button class="h-9 shrink-0 whitespace-nowrap bg-(--x-brand) px-4 text-[13px] font-semibold text-black hover:bg-(--x-brand)/90" @click="showSignup = true">가입하고 시작하기</Button>
  </div>

  <div class="flex items-start gap-12 px-[100px] pt-14">
    <div class="flex w-[558px] shrink-0 flex-col pt-2">
      <p class="x-eyebrow x-rise" style="--i:0">AI로 영상 한 컷부터 작품까지</p>
      <h1 class="x-rise mt-3 text-[42px] leading-[1.15] font-bold tracking-[-1px] text-(--x-text-strong)" style="--i:1">무엇부터 만들까요?</h1>
      <div class="mt-7 grid grid-cols-2 gap-3">
        <a href="#screen-13" class="block cursor-pointer"><Card class="x-rise x-lift flex h-[88px] flex-row items-center justify-start gap-3 border-(--x-border) bg-(--x-card) px-5 py-0 text-left text-(--x-text)" style="--i:2">
          <span class="flex h-[22px] w-[22px] shrink-0 items-center justify-center"><Sparkles :size="22" /></span>
          <p class="text-[14px] font-medium">AI에게 제작 맡기기</p>
        </Card></a>
        <a href="#screen-13" class="block cursor-pointer"><Card class="x-rise x-lift flex h-[88px] flex-row items-center justify-start gap-3 border-(--x-border) bg-(--x-card) px-5 py-0 text-left text-(--x-text)" style="--i:3">
          <span class="flex h-[22px] w-[22px] shrink-0 items-center justify-center"><Play :size="22" /></span>
          <div>
            <p class="text-[14px] font-medium">영상 한 컷 만들기</p>
            <p class="mt-0.5 text-[12px] text-(--x-text-3)">참조 이미지와 설명으로 바로 생성</p>
          </div>
        </Card></a>
        <a href="#screen-06" class="block cursor-pointer"><Card class="x-rise x-lift flex h-[88px] flex-row items-center justify-start gap-3 border-(--x-border) bg-(--x-card) px-5 py-0 text-left text-(--x-text)" style="--i:4">
          <span class="flex h-[22px] w-[22px] shrink-0 items-center justify-center"><Pencil :size="22" /></span>
          <div>
            <p class="text-[14px] font-medium">작품 시작하기</p>
            <p class="mt-0.5 text-[12px] text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</p>
          </div>
        </Card></a>
        <a href="#screen-10" class="block cursor-pointer"><Card class="x-rise x-lift flex h-[88px] flex-row items-center justify-start gap-3 border-(--x-border) bg-(--x-card) px-5 py-0 text-left text-(--x-text)" style="--i:5">
          <span class="flex h-[22px] w-[22px] shrink-0 items-center justify-center"><ImageIcon :size="22" /></span>
          <p class="text-[14px] font-medium">이미지 만들기</p>
        </Card></a>
      </div>
      <p class="x-aux x-rise pt-4" style="--i:6">만들기는 가입 후 바로 이어져요.</p>
    </div>

    <div class="min-w-0 flex-1">
      <Card class="gap-0 py-0 overflow-hidden border-(--x-border) bg-(--x-card) text-(--x-text)">
        <div class="relative">
          <button type="button" aria-label="Division 0 영상 재생" class="block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><img :src="hero0" alt="Division 0 장면" class="h-[360px] w-full object-cover" draggable="false" loading="eager" decoding="async"></button>
          <span class="pointer-events-none absolute top-3 left-3 rounded bg-black/60 px-2 py-1 text-[12px]">방송급 웹드라마</span>
          <button type="button" aria-label="Division 0 영상 재생" class="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-[20px] leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><Play :size="22" /></button>
        </div>
        <CardContent class="p-4">
          <div class="flex items-center gap-3">
            <p class="text-[13px] font-medium">Division 0</p>
            <div class="flex-1" />
            <Button variant="outline" class="h-[42px] w-[111px] justify-center gap-[8px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)" @click="playingCut = heroCut"><span class="text-[20px] leading-none"><Play :size="22" /></span>예시 보기</Button>
          </div>
          <p class="mt-0 text-[12px] text-(--x-text-3)">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
          <p class="mt-3 text-[12px] font-medium">이 컷의 설명</p>
          <p class="mt-2 text-[12px] leading-relaxed">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서 불씨가 튀기 시작해 주황색 불덩이로 점점 커진다. 카메라는 손 높이에서 고정, 배경은 어둡고 불빛만 밝게.</p>
        </CardContent>
      </Card>
    </div>
  </div>

  <div class="mt-10 flex items-center gap-2 px-[100px]">
    <Button as="a" href="#screen-22" variant="outline" class="h-[40px] w-[137px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)">커뮤니티 갤러리 →</Button>
    <div class="flex-1" />
    <Button as="a" href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" variant="ghost" class="h-[32px] whitespace-nowrap px-3 text-[12px] text-(--x-text)">이용약관</Button>
    <Button as="a" href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" variant="ghost" class="h-[32px] whitespace-nowrap px-3 text-[12px] text-(--x-text)">개인정보 처리방침</Button>
  </div>
  <p class="ml-[100px] max-w-[659px] pt-[44px] text-[14px] text-(--x-text-3)">Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee · 사업자등록번호 480-88-03079 · 통신판매업 2026-광주동구-0289<br>전남광주통합특별시 동구 충장로 69-12, 2층 (충장로3가) (61482) · +82-70-8095-2302 · cubeberry@cuberry.kr · 업무 시간 10:00~17:00(한국 시간)<br>Xconda는 주식회사 큐브베리가 개발·운영합니다.</p>

  <div v-show="showSignup" class="x-scrim absolute inset-0 z-10 flex items-center justify-center bg-black/60" @click.self="showSignup = false">
    <Card role="dialog" aria-modal="true" aria-label="가입하고 시작하기" class="x-modal gap-0 py-0 w-[420px] gap-0 border-(--x-border) bg-(--x-card) px-[20px] pt-[28px] pb-[20px] text-(--x-text)">
      <div class="flex items-start gap-3">
        <CardTitle class="text-[16px] text-(--x-text)">가입하고 시작하기</CardTitle>
        <div class="flex-1" />
        <Button variant="outline" class="h-[41px] w-[55px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)" @click="showSignup = false">닫기</Button>
      </div>
      <p class="mt-[12px] text-[12px] text-(--x-text-3)">가입하면 고른 화면으로 바로 돌아가요.</p>
      <p class="mt-1.5 text-[12px] text-(--x-text-3)">웰컴 크레딧 지급은 현재 중단됐어요. 재개되면 공지로 알려 드려요.</p>
      <div class="mt-[16px] flex gap-2">
        <Button as="a" href="#screen-03" class="h-[40px] w-[184px] whitespace-nowrap bg-(--x-brand) px-3 text-[12px] font-semibold text-black hover:bg-(--x-brand)/90">가입하고 계속</Button>
        <Button variant="outline" class="h-[40px] w-[186px] whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)" @click="showSignup = false">이미 계정이 있어요</Button>
      </div>
      <p class="mt-2 text-center text-[12px] text-(--x-text-3)">이용약관 · 개인정보 처리방침</p>
    </Card>
  </div>
  <PublicCutLightbox v-model="playingCut" />
</section>
</template>
