<!-- 02 태블릿 · 가입 창(가입 후 영상 만들기로) — PC pc-02.vue 기반 768×1024 세로 재배열 · Figma 1208_대표공지_VIVE_AI 1:107 · rebuilt as shadcn + Tailwind flex · static mock, no logic/API. Text kept exactly as designed. Top bar: logo + AI 제작 맡기기 + 물어보기 버튼 + login/profile; other nav in menu panel (mo-02 pattern). Sidebar becomes a horizontal tab strip. -->
<script setup>
import { ref } from 'vue'
import { Menu, Play } from '@lucide/vue'
import hero0 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.jpg'
const showSignup = ref(true)
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
const playingCut = ref(null)
const heroCut = { title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', poster: hero0 }
</script>
<template>
<section id="screen-ta-02" class="screen x-polish flex flex-col" data-title="02 태블릿 · 가입 창(가입 후 영상 만들기로)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-[56px] items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[11px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-ta-23" variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">AI에게 물어보기</Button>
    <details class="relative shrink-0"><summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) text-[14px] text-(--x-text)"><Menu :size="14" /></summary><div class="absolute right-0 top-[40px] z-20 w-[280px] rounded-md border border-(--x-border) bg-(--x-card) p-2 shadow-xl"><Button as="a" href="#screen-ta-06" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">스튜디오 ▾</Button><Button as="a" href="#screen-ta-10" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">이미지 ▾</Button><Button as="a" href="#screen-ta-13" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">영상 ▾</Button><Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">오디오</Button><Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">커뮤니티</Button><Button as="a" href="#screen-ta-45" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">Workspace</Button><Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">Hub</Button><Button as="a" href="#screen-ta-20" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">요금</Button><Button as="a" href="#screen-ta-43" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">MCP</Button></div></details>
    <div class="flex-1" />
    <Button as="a" href="#screen-ta-02" variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">로그인</Button>
    <Button as="a" href="#screen-ta-03" class="h-[39px] shrink-0 whitespace-nowrap bg-(--x-brand) text-[12px] font-semibold text-black hover:bg-(--x-brand)/90">가입하고 시작하기</Button>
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
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>

  <div class="min-h-0 flex-1 overflow-y-auto">
  <div class="flex flex-col gap-3 px-[32px] pt-3">
    <div class="flex w-full shrink-0 flex-col">
      <p class="text-[11px] text-(--x-text)">AI로 영상 한 컷부터 작품까지</p>
      <h1 class="mt-2 text-[34px] leading-tight font-semibold">무엇부터 만들까요?</h1>
      <div class="mt-3 flex gap-3">
        <a href="#screen-ta-13" class="block min-w-0 flex-1 cursor-pointer"><Card class="gap-2 h-full border-(--x-border) bg-(--x-card) p-4 text-(--x-text)">
          <p class="text-[13px] font-medium">AI 제작하기</p>
        </Card></a>
        <a href="#screen-ta-13" class="block min-w-0 flex-1 cursor-pointer"><Card class="gap-2 h-full border-(--x-border) bg-(--x-card) p-4 text-(--x-text)">
          <p class="text-[13px] font-medium">영상 한 컷 만들기</p>
          <p class="mt-1 text-[10px] text-(--x-text-3)">참조 이미지와 설명으로 바로 생성</p>
        </Card></a>
      </div>
      <a href="#screen-ta-06" class="mt-3 block cursor-pointer"><Card class="gap-2 w-full border-(--x-border) bg-(--x-card) p-4 text-(--x-text)">
        <p class="text-[14px] font-medium">작품 시작하기</p>
        <p class="mt-1 text-[11px] text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</p>
      </Card></a>
      <a href="#screen-ta-10" class="mt-3 block cursor-pointer"><Card class="gap-2 border-(--x-border) bg-(--x-card) p-4 text-(--x-text)">
        <p class="text-[12px]">이미지 만들기</p>
      </Card></a>
      <p class="mt-3 text-[10px] text-(--x-text-3)">만들기는 가입 후 바로 이어져요.</p>
    </div>

    <div class="min-w-0 flex-1">
      <Card class="gap-2 overflow-hidden border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
        <div class="relative">
          <button type="button" aria-label="Division 0 영상 재생" class="block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><img :src="hero0" alt="Division 0 장면" class="h-[300px] w-full object-cover" draggable="false"></button>
          <span class="pointer-events-none absolute top-3 left-3 rounded bg-black/60 px-2 py-1 text-[10px]">방송급 웹드라마</span>
          <button type="button" aria-label="Division 0 영상 재생" class="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-[22px] leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playingCut = heroCut"><Play :size="22" /></button>
        </div>
        <CardContent class="p-4">
          <div class="flex items-center gap-3">
            <p class="text-[13px] font-medium">Division 0</p>
            <div class="flex-1" />
            <Button variant="outline" class="h-[41px] whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)" @click="playingCut = heroCut">예시 보기</Button>
          </div>
          <p class="mt-1 text-[10px] text-(--x-text-3)">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
          <p class="mt-2 text-[11px] font-medium">이 컷의 설명</p>
          <p class="mt-2 text-[12px] leading-relaxed">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서</p>
        </CardContent>
      </Card>
    </div>
  </div>

  <div class="mt-3 flex items-center gap-2 px-[32px]">
    <Button as="a" href="#screen-ta-22" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">커뮤니티 갤러리 →</Button>
    <div class="flex-1" />
    <Button as="a" href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" variant="ghost" class="h-[34px] whitespace-nowrap text-[11px] text-(--x-text)">이용약관</Button>
    <Button as="a" href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" variant="ghost" class="h-[34px] whitespace-nowrap text-[11px] text-(--x-text)">개인정보 처리방침</Button>
  </div>
  <p class="px-[32px] pt-3 text-[14px] text-(--x-text-3)">Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee ·</p>

  </div>
  <div class="x-scrim absolute inset-0 z-10 flex items-center justify-center bg-black/60" v-show="showSignup" @click.self="showSignup = false">
    <Card role="dialog" aria-modal="true" aria-label="가입하고 시작하기" class="x-modal gap-2 w-[400px] border-(--x-border) bg-(--x-card) p-6 text-(--x-text)">
      <div class="flex items-start gap-3">
        <CardTitle class="text-[16px] text-(--x-text)">가입하고 시작하기</CardTitle>
        <div class="flex-1" />
        <Button @click="showSignup = false" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">닫기</Button>
      </div>
      <p class="mt-3 text-[12px] text-(--x-text-3)">가입하면 고른 화면으로 바로 돌아가요.</p>
      <p class="mt-1.5 text-[12px] text-(--x-text-3)">웰컴 크레딧 지급은 현재 중단됐어요. 재개되면 공지로 알려 드려요.</p>
      <div class="mt-2 flex gap-2">
        <Button as="a" href="#screen-ta-03" class="h-[34px] flex-1 whitespace-nowrap bg-(--x-brand) text-[12px] font-semibold text-black hover:bg-(--x-brand)/90">가입하고 계속</Button>
        <Button as="a" href="#screen-ta-02" variant="outline" class="h-[34px] flex-1 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">이미 계정이 있어요</Button>
      </div>
      <p class="mt-2 text-center text-[10px] text-(--x-text-3)">이용약관 · 개인정보 처리방침</p>
    </Card>
  </div>
  <PublicCutLightbox v-model="playingCut" />
</section>
</template>
