<!-- 01 PC · S-00 랜딩(로그인 전) — Figma 1208_대표공지_VIVE_AI 1:3 · rebuilt as shadcn + Tailwind flex · static mock, no logic/API. Text kept exactly as designed. Hero prompt full text recovered from Figma screenshot (metadata truncates text names at 50 chars). Header 허브·워크스페이스·MCP 진입점 추가 (Cha 2026-12-12), 요금제 보기는 정책 제35조·별표2로 비노출 유지. Footer full text from Figma screenshot. -->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Globe, Image as ImageIcon, Pencil, Play, Sparkles } from '@lucide/vue'
import hero0 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'
import still1 from '~/assets/img/1208/99a350d1c061e6026e116f75e7c93a15164f651a.webp'
import still2 from '~/assets/img/1208/140dad1b386b40821d359c9c9b679dba6affb8eb.webp'
import still3 from '~/assets/img/1208/a9680085997f8026930f94718d00afd099f6d694.webp'
import still4 from '~/assets/img/1208/7dec9d088a5406337ee1a69fba473e1136c14b55.webp'
import still5 from '~/assets/img/1208/43de9df10f32eba9d32cb5e93c18b1f9b234f2b5.webp'
const heroSlides = [
  { img: hero0, alt: 'Division 0 장면', title: 'Division 0', sub: '오컬트 스릴러 · 공식 공개 영상 중 한 컷', desc: '어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서 불씨가 튀기 시작해 주황색 불덩이로 점점 커진다. 카메라는 손 높이에서 고정, 배경은 어둡고 불빛만 밝게.' },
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

const copyText = (text) => { if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText(text) }

// 히어로 자동 재생: 4초마다 다음 컷으로 슬라이드 (호버·포커스·reduced-motion에서는 멈춤)
const heroPaused = ref(false)
let heroTimer = null
onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  heroTimer = setInterval(() => {
    if (heroPaused.value || playingCut.value || !scrollSnaps.value.length) return
    scrollTo((selectedIndex.value + 1) % scrollSnaps.value.length)
  }, 4000)
})
onBeforeUnmount(() => { if (heroTimer) clearInterval(heroTimer) })
</script>

<template>
<section id="screen-01" class="screen x-polish flex flex-col" data-title="01 PC · S-00 랜딩(로그인 전)" style="position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <header class="mx-auto flex h-14 w-full max-w-[1280px] items-center gap-1 px-10">
    <a href="#screen-01" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="mr-6 h-[22px] w-[104px] shrink-0 object-contain" loading="eager" decoding="async"></a>
    <Button as="a" href="#screen-06" variant="outline" class="h-8 shrink-0 whitespace-nowrap border-transparent bg-transparent px-2.5 text-[13px] text-(--x-text)">스튜디오 ▾</Button>
    <Button as="a" href="#screen-10" variant="outline" class="h-8 shrink-0 whitespace-nowrap border-transparent bg-transparent px-2.5 text-[13px] text-(--x-text)">이미지 ▾</Button>
    <Button as="a" href="#screen-13" variant="outline" class="h-8 shrink-0 whitespace-nowrap border-transparent bg-transparent px-2.5 text-[13px] text-(--x-text)">영상 ▾</Button>
    <Button as="a" href="#screen-17" variant="outline" class="h-8 shrink-0 whitespace-nowrap border-transparent bg-transparent px-2.5 text-[13px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-22" variant="outline" class="h-8 shrink-0 whitespace-nowrap border-transparent bg-transparent px-2.5 text-[13px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-13" class="h-8 shrink-0 whitespace-nowrap border border-(--x-brand)/50 bg-transparent px-3 text-[13px] font-semibold text-(--x-brand) hover:bg-(--x-brand)/10">AI에게 제작 맡기기</Button>
    <div class="flex-1" />
    <Button as="a" href="#screen-45" variant="ghost" class="h-8 shrink-0 whitespace-nowrap px-2.5 text-[13px] text-(--x-text)">Workspace</Button>
    <Button as="a" href="#screen-24" variant="ghost" class="h-8 shrink-0 whitespace-nowrap px-2.5 text-[13px] text-(--x-text)">가이드</Button>
    <Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-8 shrink-0 whitespace-nowrap px-2.5 text-[13px] text-(--x-text)">허브</Button>
    <Button as="a" href="#screen-43" variant="ghost" class="h-8 shrink-0 whitespace-nowrap px-2.5 text-[13px] text-(--x-text)">MCP</Button>
    <Button as="a" href="#screen-01" variant="outline" class="ml-2 h-8 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[13px] text-(--x-text)" aria-label="언어 선택"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
    <Button as="a" href="#screen-02" variant="outline" class="h-8 shrink-0 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[13px] text-(--x-text)">로그인</Button>
    <Button as="a" href="#screen-02" class="h-8 shrink-0 whitespace-nowrap bg-(--x-brand) px-3.5 text-[13px] font-semibold text-black hover:bg-(--x-brand)/90">가입하고 시작하기</Button>
  </header>

  <main class="mx-auto flex w-full max-w-[1280px] flex-1 items-center gap-12 px-10 py-8">
    <div class="flex w-[520px] shrink-0 flex-col">
      <p class="x-eyebrow x-rise" style="--i:0">AI로 영상 한 컷부터 작품까지</p>
      <h1 class="x-rise mt-2 text-[40px] leading-[1.15] font-bold tracking-[-1px] text-(--x-text-strong)" style="--i:1">무엇부터 만들까요?</h1>
      <div class="mt-7 grid grid-cols-2 gap-3">
        <a href="#screen-13" class="block h-full cursor-pointer"><Card class="x-rise x-lift flex h-full h-[88px] flex-row items-center justify-start gap-3.5 border-(--x-border) bg-(--x-card) px-4 py-0 text-left text-(--x-text)" style="--i:2;align-items:center">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-(--x-hover) text-(--x-text-2)"><Sparkles :size="18" /></span>
          <div><p class="text-[14px] font-semibold">AI에게 제작 맡기기</p><p class="mt-0.5 text-[12px] leading-snug text-(--x-text-3)">견적 확인 후 바로 생성</p></div>
        </Card></a>
        <a href="#screen-13" class="block h-full cursor-pointer"><Card class="x-rise x-lift flex h-full h-[88px] flex-row items-center justify-start gap-3.5 border-(--x-border) bg-(--x-card) px-4 py-0 text-left text-(--x-text)" style="--i:3;align-items:center">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-(--x-hover) text-(--x-text-2)"><Play :size="18" /></span>
          <div>
            <p class="text-[14px] font-semibold">영상 한 컷 만들기</p>
            <p class="mt-0.5 text-[12px] leading-snug text-(--x-text-3)">참조 이미지와 설명으로 바로 생성</p>
          </div>
        </Card></a>
        <a href="#screen-06" class="block h-full cursor-pointer"><Card class="x-rise x-lift flex h-full h-[88px] flex-row items-center justify-start gap-3.5 border-(--x-border) bg-(--x-card) px-4 py-0 text-left text-(--x-text)" style="--i:4;align-items:center">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-(--x-hover) text-(--x-text-2)"><Pencil :size="18" /></span>
          <div>
            <p class="text-[14px] font-semibold">작품 시작하기</p>
            <p class="mt-0.5 text-[12px] leading-snug text-(--x-text-3)">시나리오부터 컷까지, 스튜디오에서</p>
          </div>
        </Card></a>
        <a href="#screen-10" class="block h-full cursor-pointer"><Card class="x-rise x-lift flex h-full h-[88px] flex-row items-center justify-start gap-3.5 border-(--x-border) bg-(--x-card) px-4 py-0 text-left text-(--x-text)" style="--i:5;align-items:center">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-(--x-hover) text-(--x-text-2)"><ImageIcon :size="18" /></span>
          <div><p class="text-[14px] font-semibold">이미지 만들기</p><p class="mt-0.5 text-[12px] leading-snug text-(--x-text-3)">설명과 참조 이미지로 생성</p></div>
        </Card></a>
      </div>
      <p class="x-aux x-rise pt-5" style="--i:6">만들기는 가입 후 바로 이어져요.</p>
    </div>

    <div class="x-rise min-w-0 flex-1" style="--i:2">
      <Card class="x-glow-card gap-0 py-0 overflow-hidden border-(--x-border) bg-(--x-card) text-(--x-text)">
        <div class="relative" @mouseenter="heroPaused = true" @mouseleave="heroPaused = false" @focusin="heroPaused = true" @focusout="heroPaused = false">
          <div ref="emblaRef" class="overflow-hidden" @pointerdown="onDragPointerDown" @click.capture="onDragClickCapture">
            <div class="flex">
              <div v-for="(slide, i) in heroSlides" :key="slide.alt" class="min-w-0 flex-[0_0_100%]">
                <button type="button" :aria-label="`${slide.title} 영상 재생`" class="block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)" @click="playCut(slide)">
                  <img :src="slide.img" :alt="slide.alt" :loading="i === 0 ? 'eager' : 'lazy'" :fetchpriority="i === 0 ? 'high' : 'auto'" decoding="async" class="x-kenburns h-[248px] w-full object-cover" draggable="false">
                </button>
              </div>
            </div>
          </div>
          <span class="pointer-events-none absolute top-3 left-3 rounded bg-black/60 px-2 py-1 text-[11px]">방송급 웹드라마</span>
          <button type="button" :aria-label="`${heroSlides[selectedIndex].title} 영상 재생`" class="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center x-play-pulse rounded-full bg-black/60 text-[20px] leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="playCut(heroSlides[selectedIndex])"><Play :size="22" /></button>
          <div class="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            <button v-for="(_, i) in scrollSnaps" :key="i" type="button" aria-label="슬라이드로 이동" class="flex h-6 items-center justify-center border-0 bg-transparent p-0" :class="i === selectedIndex ? 'w-8' : 'w-6'" @click="scrollTo(i)"><span class="block h-1.5 rounded-full transition-[width,background-color]" :class="i === selectedIndex ? 'w-4 bg-(--x-brand)' : 'w-1.5 bg-white/40'" /></button>
          </div>
        </div>
        <CardContent class="px-5 py-4">
          <div class="flex items-center gap-3">
            <p class="text-[13px] font-medium">{{ heroSlides[selectedIndex].title }}</p>
            <div class="flex-1" />
            <Button variant="outline" class="h-8 w-auto justify-center gap-1.5 whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)" @click="playCut(heroSlides[selectedIndex])"><Play :size="14" />예시 보기</Button>
          </div>
          <p class="mt-0 text-[11px] text-(--x-text-3)">{{ heroSlides[selectedIndex].sub }}</p>
          <p class="mt-2 text-[11px] font-medium">이 컷의 설명</p>
          <p class="mt-1.5 line-clamp-2 min-h-[42px] text-[12px] leading-relaxed">{{ heroSlides[selectedIndex].desc || heroSlides[selectedIndex].sub }}</p>
          <Button variant="outline" class="mt-2.5 h-8 w-auto whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[12px] text-(--x-text)" @click="copyText(heroSlides[selectedIndex].desc || heroSlides[selectedIndex].sub)">프롬프트 복사</Button>
        </CardContent>
      </Card>
    </div>
  </main>

  <div class="mx-auto flex w-full max-w-[1280px] items-center gap-2 border-t border-(--x-border) px-10 pt-4">
    <Button as="a" href="#screen-22" variant="outline" class="h-8 w-auto whitespace-nowrap border-(--x-border) bg-transparent px-3 text-[11px] text-(--x-text)">커뮤니티 갤러리 →</Button>
    <div class="flex-1" />
    <Button as="a" href="https://www.xconda.ai/legal/terms" target="_blank" rel="noopener" variant="ghost" class="h-[32px] whitespace-nowrap px-3 text-[11px] text-(--x-text)">이용약관</Button>
    <Button as="a" href="https://www.xconda.ai/legal/privacy" target="_blank" rel="noopener" variant="ghost" class="h-[32px] whitespace-nowrap px-3 text-[11px] text-(--x-text)">개인정보 처리방침</Button>
  </div>
  <p class="mx-auto w-full max-w-[1280px] px-10 pt-3 pb-5 text-[11px] leading-relaxed text-(--x-text-3)">Cubeberry Co., Ltd. (주식회사 큐브베리) · 대표 Jin Seo Lee · 사업자등록번호 480-88-03079 · 통신판매업 2026-광주동구-0289<br>전남광주통합특별시 동구 충장로 69-12, 2층 (충장로3가) (61482) · +82-70-8095-2302 · cubeberry@cuberry.kr · 업무 시간 10:00~17:00(한국 시간)<br>Xconda는 주식회사 큐브베리가 개발·운영합니다.</p>
  <PublicCutLightbox v-model="playingCut" />
</section>
</template>
