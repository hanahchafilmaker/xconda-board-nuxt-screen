<!-- 01 태블릿 · S-00 랜딩(로그인 전) — PC pc-01.vue 기반 768×1024 세로 재배열 · Figma 1208_대표공지_VIVE_AI 1:3 · rebuilt as shadcn + Tailwind flex · static mock, no logic/API. Text kept exactly as designed. Top bar: logo + AI 제작 맡기기 + 물어보기 버튼 + login/profile; other nav in menu panel (mo-02 pattern). Sidebar becomes a horizontal tab strip. -->
<script setup>
import { ref } from 'vue'
import { Menu, Play } from '@lucide/vue'
import hero0 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.jpg'
import still1 from '~/assets/img/1208/99a350d1c061e6026e116f75e7c93a15164f651a.jpg'
import still2 from '~/assets/img/1208/140dad1b386b40821d359c9c9b679dba6affb8eb.jpg'
import still3 from '~/assets/img/1208/a9680085997f8026930f94718d00afd099f6d694.jpg'
import still4 from '~/assets/img/1208/7dec9d088a5406337ee1a69fba473e1136c14b55.jpg'
import still5 from '~/assets/img/1208/43de9df10f32eba9d32cb5e93c18b1f9b234f2b5.jpg'
const heroSlides = [
  { img: hero0, alt: 'Division 0 장면', title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷' },
  { img: still1, alt: '목구령 포도청 스틸', title: '목구령 포도청', sub: '조선 괴담 · 공식 공개 영상 중 한 컷' },
  { img: still2, alt: 'COLD SIGHT 스틸', title: 'COLD SIGHT', sub: '설원 SF · 공식 공개 영상 중 한 컷' },
  { img: still3, alt: 'Toy Farm 스틸', title: 'Toy Farm', sub: '펠트 스톱모션 · 공식 공개 영상 중 한 컷' },
  { img: still4, alt: '수묵 조선 액션 스틸', title: '수묵 조선 액션', sub: '수묵 액션 · 공식 공개 영상 중 한 컷' },
  { img: still5, alt: '이상한 나라의 이엘 스틸', title: '이상한 나라의 이엘', sub: '한강 야경 판타지 · 공식 공개 영상 중 한 컷' },
]
const { emblaRef, selectedIndex, scrollSnaps, scrollTo, onDragPointerDown, onDragClickCapture } = useCutCarousel()
// 공개 컷 재생 라이트박스: 카드/중앙 재생/예시 보기 클릭 시 연다.
const playingCut = ref(null)
const playCut = (slide) => { playingCut.value = { title: slide.title, sub: slide.sub, poster: slide.img } }
const promptText = "어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서"
async function copyText(t) { try { await navigator.clipboard.writeText(t) } catch (e) {} }
</script>
<template>
<section id="screen-ta-01" class="screen x-polish flex flex-col" data-title="01 태블릿 · S-00 랜딩(로그인 전)" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <div class="flex h-[56px] items-center gap-1.5 border-b border-(--x-border) px-[32px]">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 whitespace-nowrap border border-(--x-brand)/60 bg-transparent text-[11px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-ta-23" variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">AI에게 물어보기</Button>
    <details class="relative shrink-0"><summary class="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) text-[14px] text-(--x-text)"><Menu :size="14" /></summary><div class="absolute right-0 top-[40px] z-20 w-[280px] rounded-md border border-(--x-border) bg-(--x-card) p-2 shadow-xl"><Button as="a" href="#screen-ta-06" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">스튜디오 ▾</Button><Button as="a" href="#screen-ta-10" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">이미지 ▾</Button><Button as="a" href="#screen-ta-13" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">영상 ▾</Button><Button as="a" href="#screen-ta-17" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">오디오</Button><Button as="a" href="#screen-ta-22" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">커뮤니티</Button><Button as="a" href="#screen-ta-45" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">Workspace</Button><Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">Hub</Button><Button as="a" href="#screen-ta-20" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">요금</Button><Button as="a" href="#screen-ta-43" variant="ghost" class="h-[32px] w-full justify-start whitespace-nowrap text-[13px] text-(--x-text)">MCP</Button></div></details>
    <div class="flex-1" />
    <Button as="a" href="#screen-ta-02" variant="outline" class="h-[41px] shrink-0 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">로그인</Button>
    <Button as="a" href="#screen-ta-02" class="h-[39px] shrink-0 whitespace-nowrap bg-(--x-brand) text-[12px] font-semibold text-black hover:bg-(--x-brand)/90">가입하고 시작하기</Button>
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
      <h1 class="x-rise mt-2 text-[34px] leading-tight font-semibold">무엇부터 만들까요?</h1>
      <div class="mt-3 flex gap-3">
        <a href="#screen-ta-13" class="x-rise x-lift block min-w-0 flex-1 cursor-pointer"><Card class="gap-2 h-full border-(--x-border) bg-(--x-card) p-4 text-(--x-text)" style="--i:1">
          <p class="text-[14px] font-semibold">AI 제작하기</p>
          <p class="mt-1 text-[12px] text-(--x-text-3)">말로 맡기면 계획과 견적부터 보여줘요</p>
        </Card></a>
        <a href="#screen-ta-13" class="x-rise x-lift block min-w-0 flex-1 cursor-pointer"><Card class="gap-2 h-full border-(--x-border) bg-(--x-card) p-4 text-(--x-text)" style="--i:2">
          <p class="text-[14px] font-semibold">영상 한 컷 만들기</p>
          <p class="mt-1 text-[12px] text-(--x-text-3)">참조 이미지와 설명으로 바로 생성</p>
        </Card></a>
      </div>
      <a href="#screen-ta-06" class="x-rise x-lift mt-3 block cursor-pointer"><Card class="gap-2 w-full border-(--x-border) bg-(--x-card) p-4 text-(--x-text)" style="--i:3">
        <p class="text-[14px] font-semibold">작품 시작하기</p>
        <p class="mt-1 text-[12px] text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</p>
      </Card></a>
      <a href="#screen-ta-10" class="x-rise x-lift mt-3 block cursor-pointer"><Card class="gap-2 border-(--x-border) bg-(--x-card) p-4 text-(--x-text)" style="--i:4">
        <p class="text-[14px] font-semibold">이미지 만들기</p>
        <p class="mt-1 text-[12px] text-(--x-text-3)">설명과 참조 이미지로 바로 생성</p>
      </Card></a>
      <p class="mt-3 text-[11px] text-(--x-text-3)">만들기는 가입 후 바로 이어져요.</p>
    </div>

    <div class="min-w-0 flex-1">
      <Card class="gap-2 overflow-hidden border-(--x-border) bg-(--x-card) text-(--x-text) py-0">
        <div class="relative">
          <div ref="emblaRef" class="overflow-hidden" @pointerdown="onDragPointerDown" @click.capture="onDragClickCapture">
            <div class="flex">
              <div v-for="slide in heroSlides" :key="slide.alt" class="min-w-0 flex-[0_0_100%]">
                <button type="button" :aria-label="`${slide.title} 영상 재생`" class="block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="playCut(slide)">
                  <img :src="slide.img" :alt="slide.alt" class="h-[300px] w-full object-cover" draggable="false">
                </button>
              </div>
            </div>
          </div>
          <span class="pointer-events-none absolute top-3 left-3 rounded bg-black/60 px-2 py-1 text-[11px]">방송급 웹드라마</span>
          <button type="button" :aria-label="`${heroSlides[selectedIndex].title} 영상 재생`" class="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-[20px] leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playCut(heroSlides[selectedIndex])"><Play :size="22" /></button>

          <div class="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            <button v-for="(_, i) in scrollSnaps" :key="i" type="button" aria-label="슬라이드로 이동" class="h-1.5 rounded-full border-0 p-0 transition-[width,background-color]" :class="i === selectedIndex ? 'w-4 bg-(--x-brand)' : 'w-1.5 bg-white/40'" @click="scrollTo(i)" />
          </div>
        </div>
        <CardContent class="p-4">
          <div class="flex items-center gap-3">
            <p class="text-[13px] font-medium">{{ heroSlides[selectedIndex].title }}</p>
            <div class="flex-1" />
            <Button variant="outline" class="h-[41px] whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)" @click="playCut(heroSlides[selectedIndex])">예시 보기</Button>
          </div>
          <p class="mt-1 text-[11px] text-(--x-text-3)">{{ heroSlides[selectedIndex].sub }}</p>
          <p class="mt-2 text-[11px] font-medium">이 컷의 설명</p>
          <p class="mt-2 text-[12px] leading-relaxed">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서</p>
          <Button @click="copyText(promptText)" variant="outline" class="h-[34px] mt-2 whitespace-nowrap border-(--x-border) bg-transparent text-[12px] text-(--x-text)">프롬프트 복사</Button>
        </CardContent>
      </Card>
    </div>
  </div>

  <div class="mt-3 flex items-center gap-2 px-[32px]">
    <Button as="a" href="#screen-ta-22" variant="outline" class="h-[34px] whitespace-nowrap border-(--x-border) bg-transparent text-[11px] text-(--x-text)">커뮤니티 갤러리 →</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-ta-20" variant="ghost" class="h-[34px] whitespace-nowrap text-[11px] text-(--x-text)">요금제 보기</Button>
    <Button as="a" href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" variant="ghost" class="h-[34px] whitespace-nowrap text-[11px] text-(--x-text)">이용약관</Button>
    <Button as="a" href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" variant="ghost" class="h-[34px] whitespace-nowrap text-[11px] text-(--x-text)">개인정보 처리방침</Button>
  </div>
  <p class="px-[32px] pt-3 text-[14px] text-(--x-text-3)">Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee ·</p>
  </div>
  <PublicCutLightbox v-model="playingCut" />
</section>
</template>