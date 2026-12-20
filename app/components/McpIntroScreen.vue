<!-- 43 MCP 소개 — MCP_UI.zip (MCP 소개 전체 1920) 반영:
     중앙 히어로+연결 다이어그램 · 3단계 연결(단계별 Claude 화면) ·
     요청해보세요(도구 카드 18종) · FAQ · 마무리 CTA. -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ArrowDown, ArrowRight, ExternalLink, Play } from '@lucide/vue'
import { toast } from 'vue-sonner'
import McpTopBar from '~/components/McpTopBar.vue'
import McpCopyField from '~/components/McpCopyField.vue'
import McpBottomNav from '~/components/McpBottomNav.vue'
import ClaudeLogo from '~/components/ClaudeLogo.vue'
import heroVideo from '~/assets/video/mcp/hero.mp4'
import heroVideoWebm from '~/assets/video/mcp/hero.webm'
import heroPoster from '~/assets/video/mcp/hero-poster.jpg'
import connectVideo from '~/assets/video/mcp/connect.mp4'
import connectVideoWebm from '~/assets/video/mcp/connect.webm'
import connectPoster from '~/assets/video/mcp/connect-poster.jpg'
import requestVideo from '~/assets/video/mcp/request.mp4'
import requestVideoWebm from '~/assets/video/mcp/request.webm'
import requestPoster from '~/assets/video/mcp/request-poster.jpg'

const props = defineProps<{ device: 'pc' | 'ta' | 'mo' }>()
const prefix = computed(() => (props.device === 'pc' ? '#screen-' : props.device === 'ta' ? '#screen-ta-' : '#mo-'))
const href = (n: number) => `${prefix.value}${String(n).padStart(2, '0')}`
const SERVER_URL = 'https://mcp.xconda.ai/mcp'

const heroSection = ref<HTMLElement | null>(null)
const connectSection = ref<HTMLElement | null>(null)
const heroVideoEl = ref<HTMLVideoElement | null>(null)
const connectVideoEl = ref<HTMLVideoElement | null>(null)
const requestVideoEl = ref<HTMLVideoElement | null>(null)
function hoverCapable() { return typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches }
function playEl(el: HTMLVideoElement | null) { el?.play().catch(() => {}) }
function pauseEl(el: HTMLVideoElement | null) { el?.pause() }
function toggleEl(el: HTMLVideoElement | null) { if (!el) return; if (el.paused) playEl(el); else pauseEl(el) }
function evPlay(e: Event) { playEl(e.currentTarget as HTMLVideoElement) }
function evPause(e: Event) { pauseEl(e.currentTarget as HTMLVideoElement) }
function evToggle(e: Event) { toggleEl(e.currentTarget as HTMLVideoElement) }


const faqs = [
  { q: 'Continue 후 다음 화면이 안 나와요', a: '서버 URL 확인. 앞뒤 공백, 마지막 /mcp 누락이 가장 흔한 원인. 직접 입력하지 말고 복사·붙여넣기.' },
  { q: 'Allow 대신 로그인 화면이 떠요', a: '정상 동작. Xconda에 로그인하지 않은 상태라 로그인 화면이 먼저 표시, 로그인 후 허용 창 표시.' },
  { q: 'Claude가 Xconda를 안 쓰고 대답해요', a: '채팅창 + 버튼(도구 메뉴)에서 Xconda 켜짐 확인. 요청 앞에 "Xconda로"를 붙이면 확실하게 사용.' },
  { q: '이미지 주소를 넣었는데 실패해요', a: '페이지 주소가 아닌 이미지 주소 필요. 이미지 위 오른쪽 클릭 → 이미지 주소 복사, 보통 .jpg, .png로 끝남.' },
  { q: '잔액이 안 바뀌어요', a: 'Xconda 화면은 자동 새로고침 없음. F5(맥은 Cmd+R)로 새로고침, 그래도 같으면 Claude 대화창에서 생성 진행 여부 확인.' },
  { q: '크레딧은 얼마나 차감되나요', a: 'Xconda 웹에서 생성할 때와 같은 기준으로 차감. 예: Auto Angle 뒷모습 1장 59 크레딧.' },
]

const requestSection = ref<HTMLElement | null>(null)

// 호버 시 재생·해제 시 정지 (Cha 2026-12-18). 모바일은 화면 진입 시 재생.
let io: IntersectionObserver | null = null
onMounted(() => {
  for (const sec of [heroSection.value, connectSection.value, requestSection.value]) {
    const v = sec?.querySelector('video')
    if (!v) continue
    v.addEventListener('mouseenter', () => playEl(v))
    v.addEventListener('mouseleave', () => pauseEl(v))
    v.addEventListener('click', () => toggleEl(v))
  }
  if (hoverCapable()) return
  io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.target === heroSection.value) { if (e.isIntersecting) playEl(heroVideoEl.value); else pauseEl(heroVideoEl.value) }
      else if (e.target === connectSection.value) { if (e.isIntersecting) playEl(connectVideoEl.value); else pauseEl(connectVideoEl.value) }
      else if (e.target === requestSection.value) { if (e.isIntersecting) playEl(requestVideoEl.value); else pauseEl(requestVideoEl.value) }
    }
  }, { threshold: 0.1 })
  for (const el of [heroSection.value, connectSection.value, requestSection.value]) if (el) io.observe(el)
})
onBeforeUnmount(() => { io?.disconnect() })

function scrollToConnect() {
  document.getElementById(`mcp-connect-${props.device}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
function guideVideo() { toast('가이드 영상은 준비 중이에요. 연결 단계는 이 화면에서 바로 확인할 수 있어요') }
</script>

<template>
  <McpTopBar :device="device" :current="43" />
  <main class="mcp-scroll" :class="`dev-${device}`">
    <!-- 히어로 -->
    <!-- 화면 머리말은 다른 화면과 같은 틀·위치 (doc/ui-layout-guide.md, 2026-12-20) -->
    <section ref="heroSection" class="hero x-page" :aria-labelledby="`mcp-hero-title-${device}`">
      <!-- F12: 대표 행동(연결하기)은 머리말 오른쪽 주 버튼 -->
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div class="x-page-head mb-0!">
          <p class="x-eyebrow">MCP</p>
          <h1 :id="`mcp-hero-title-${device}`" class="x-h1">Claude에서 바로 이미지·영상 생성</h1>
          <p class="x-subtitle">서버 URL 하나로 연결. 대화 속 요청 그대로 생성, 결과물은 Library에 자동 저장.</p>
        </div>
        <XButton as="a" :href="href(44)" class="h-11 shrink-0 gap-1.5 px-5 font-bold"><span>연결하기</span><ArrowRight :size="16" aria-hidden="true" /></XButton>
      </div>
      <div class="hero-copy"><McpCopyField :value="SERVER_URL" :primary="false" /></div>
      <div class="hero-links">
        <a class="text-link" href="https://claude.ai/settings" target="_blank" rel="noopener">
          <ClaudeLogo :size="16" /><span>Claude 설정 바로가기</span><ExternalLink :size="14" aria-hidden="true" />
        </a>
        <span class="dot-sep" aria-hidden="true">·</span>
        <button type="button" class="text-link" @click="scrollToConnect">
          <span>3단계 연결 방법</span><ArrowDown :size="14" aria-hidden="true" />
        </button>
      </div>
      <video
        ref="heroVideoEl" class="hero-video" :poster="heroPoster"
        muted loop playsinline preload="metadata" aria-label="Claude 대화에서 Xconda로 이미지·영상을 생성해 Library에 저장하는 영상"
        @mouseenter="evPlay" @mouseleave="evPause" @click="evToggle"
      ><source :src="heroVideoWebm" type="video/webm"><source :src="heroVideo" type="video/mp4"></video>
    </section>

    <!-- 3단계 연결: 영상 크게, 버튼은 영상 아래 따로 (Cha 2026-12-18) -->
    <section :id="`mcp-connect-${device}`" ref="connectSection" class="wrap section connect" :aria-labelledby="`mcp-connect-title-${device}`">
      <p class="eyebrow"><span>CONNECT · 약 1분</span></p>
      <h2 :id="`mcp-connect-title-${device}`">3단계로 연결하세요.</h2>
      <video
        ref="connectVideoEl" class="connect-video" :poster="connectPoster"
        muted loop playsinline preload="metadata" aria-label="Claude 설정에서 플러그인을 추가하고 서버 URL을 붙여넣어 Xconda를 연결하는 영상"
        @mouseenter="evPlay" @mouseleave="evPause" @click="evToggle"
      ><source :src="connectVideoWebm" type="video/webm"><source :src="connectVideo" type="video/mp4"></video>
      <div class="cta-row connect-cta">
        <XButton as="a" href="https://claude.ai/settings" target="_blank" rel="noopener" class="cta-btn">
          <ClaudeLogo :size="16" /><span>Claude 설정 열기</span><ExternalLink :size="15" aria-hidden="true" />
        </XButton>
        <XButton variant="outline" class="cta-btn" @click="guideVideo">
          <Play :size="15" aria-hidden="true" /><span>가이드 영상</span>
        </XButton>
      </div>
    </section>

    <!-- 요청 예시 -->
    <section ref="requestSection" class="wrap section request-scroll" :aria-labelledby="`mcp-request-title-${device}`"><div class="request-sticky">
      <p class="eyebrow"><span>REQUEST</span></p>
      <h2 :id="`mcp-request-title-${device}`">요청해보세요.</h2>
      <p class="lead small">Claude 대화창에 말하듯 요청하면 Xconda 기능이 실행되고, 결과물은 Library에 저장됩니다.</p>
      <video
        ref="requestVideoEl" class="request-video" :poster="requestPoster"
        muted loop playsinline preload="metadata" aria-label="Claude에 요청하면 Xconda 기능이 실행되고 결과가 Library에 저장되는 영상"
        @mouseenter="evPlay" @mouseleave="evPause" @click="evToggle"
      ><source :src="requestVideoWebm" type="video/webm"><source :src="requestVideo" type="video/mp4"></video>
      </div>
    </section>

    <!-- FAQ -->
    <section class="wrap section" :aria-labelledby="`mcp-faq-title-${device}`">
      <div class="faq-head">
        <div>
          <p class="eyebrow"><span>FAQ</span></p>
          <h2 :id="`mcp-faq-title-${device}`">자주 묻는 질문</h2>
        </div>
        <a class="text-link" href="https://hub.xconda.ai" target="_blank" rel="noopener">
          <span>Hub Q&amp;A 전체 보기</span><ArrowRight :size="15" aria-hidden="true" />
        </a>
      </div>
      <div class="faq-grid">
        <article v-for="f in faqs" :key="f.q" class="faq-item">
          <h3><span class="faq-q" aria-hidden="true">Q</span>{{ f.q }}</h3>
          <p>{{ f.a }}</p>
        </article>
      </div>
      <div class="help-box">
        <div>
          <p class="help-title">해결되지 않았나요?</p>
          <p class="help-desc">연결 화면에서 상태 확인 후 문의</p>
        </div>
        <div class="cta-row">
          <XButton variant="outline" as="a" :href="href(44)" class="cta-btn"><span>연결 상태 확인</span></XButton>
          <XButton as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" class="cta-btn">
            <span>문의하기</span><ArrowRight :size="15" aria-hidden="true" />
          </XButton>
        </div>
      </div>
    </section>

    <!-- 마무리 CTA -->
    <section class="wrap final-cta" :aria-labelledby="`mcp-final-title-${device}`">
      <div>
        <p class="eyebrow"><span>START · 약 1분</span></p>
        <h2 :id="`mcp-final-title-${device}`">지금 Claude에<br>Xconda를 연결하세요.</h2>
      </div>
      <div class="final-side">
        <XButton as="a" :href="href(44)" class="cta-btn">
          <span>연결 화면으로</span><ArrowRight :size="15" aria-hidden="true" />
        </XButton>
      </div>
    </section>
  </main>
  <McpBottomNav v-if="device === 'mo'" />
</template>

<style scoped>
.mcp-scroll { flex: 1; overflow-y: auto; overflow-x: hidden; background: var(--x-bg); color: var(--x-text); scroll-behavior: smooth; }
.wrap { box-sizing: border-box; max-width: calc(var(--x-page-max) + 2 * var(--x-page-gutter)); margin: 0 auto; padding-left: var(--x-page-gutter); padding-right: var(--x-page-gutter); } /* = .x-page 좌우 */
.dev-ta .wrap { padding-left: 32px; padding-right: 32px; }
.dev-mo .wrap { padding-left: var(--x-page-pad-mo); padding-right: var(--x-page-pad-mo); }
@media (max-width: 767px) { .wrap { padding-left: var(--x-page-gutter-mo); padding-right: var(--x-page-gutter-mo); } }
.section { padding-top: var(--x-space-96); }
.dev-mo .section { padding-top: 48px; }
/* 크기·굵기는 공통 .x-display (위계 통일 2026-12-20) — 여기서는 간격·정렬만 */
h2 { font-size: 34px; font-weight: 900; letter-spacing: -0.015em; margin: 10px 0 0; }
.dev-mo h2 { font-size: var(--x-text-2xl); }
h3 { margin: 0; }
/* 피그마 1:2 — 구간 라벨은 노란 대시 + 회색 작은 글자 */
.eyebrow { display: flex; align-items: center; gap: 8px; margin: 0; color: var(--x-text-dim); font-size: var(--x-text-xs); font-weight: 700; letter-spacing: 0.08em; }
.eyebrow:not(.center)::before { content: ''; width: 14px; height: 2px; background: var(--x-brand); flex: 0 0 auto; }
.eyebrow.center { justify-content: center; }
.beta-badge { background: var(--x-elevated); color: var(--x-brand); border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); padding: 2px 8px; font-size: var(--x-text-xs); letter-spacing: 0; }
.lead { margin: var(--x-space-16) 0 0; color: var(--x-text-soft); font-size: var(--x-text-lg); line-height: 1.65; }
.lead.center { text-align: center; }
.lead.small { font-size: var(--x-text-sm); }
.hero-copy { max-width: 560px; margin: 0; }
.hero-links { display: flex; align-items: center; justify-content: flex-start; gap: 6px; margin-top: 10px; flex-wrap: wrap; }
.dot-sep { color: var(--x-text-dim); }
.hero-diagram-wrap { position: relative; width: 100%; max-width: 1200px; margin: var(--x-space-48) auto 0; overflow: hidden; border-radius: var(--x-radius-lg); }
.hero-reveal { position: absolute; top: 0; height: 100%; background: var(--x-bg); pointer-events: none; opacity: 0; }
.hero-diagram-wrap.play .hero-reveal, .hero-diagram-wrap.paused .hero-reveal { animation: mcp-hero-reveal 14s linear infinite; }
.hero-reveal.r1 { left: 0; width: 27%; animation-delay: 0s; }
.hero-reveal.r2 { left: 27%; width: 40%; animation-delay: 1.3s; }
.hero-reveal.r3 { left: 67%; width: 33%; animation-delay: 5s; }
@keyframes mcp-hero-reveal { 0% { opacity: 1; transform: translateY(0); } 6% { opacity: 0; transform: translateY(8px); } 92% { opacity: 0; } 98%, 100% { opacity: 1; } }
.hero-diagram { display: block; width: 100%; border-radius: var(--x-radius-lg); }
.hero-slot { position: absolute; display: block; object-fit: cover; object-position: center 28%; }
.hero-diagram-wrap.play .hero-slot, .hero-diagram-wrap.paused .hero-slot { animation: mcp-hero-pop 14s linear infinite; }
.hero-diagram-wrap.paused .hero-reveal, .hero-diagram-wrap.paused .hero-slot { animation-play-state: paused; }
@keyframes mcp-hero-pop { 0%, 4% { opacity: 0; transform: translateY(6px); } 9%, 92% { opacity: 1; transform: translateY(0); } 98%, 100% { opacity: 0; } }
.hero-diagram-wrap.play .hero-slot.flip, .hero-diagram-wrap.paused .hero-slot.flip { animation-name: mcp-hero-pop-flip; }
@keyframes mcp-hero-pop-flip { 0%, 4% { opacity: 0; transform: scaleX(-1) translateY(6px); } 9%, 92% { opacity: 1; transform: scaleX(-1) translateY(0); } 98%, 100% { opacity: 0; } }
.slot-grid { width: 5.13%; height: 11.54%; }
.hero-menu { position: absolute; left: 80.75%; top: 52.17%; width: 9.25%; height: 19.4%; display: block; }
/* 피그마 1:87 — 14초 루프: 아래에서 떠오르며 나타나고 끝에서 사라진다 */
@keyframes mcp-hero-loop {
  0% { opacity: 0; transform: translateY(24px); }
  6.44% { opacity: 1; }
  8.25% { transform: translateY(0); }
  89.71% { opacity: 1; }
  98.07%, 100% { opacity: 0; }
}
.text-link {
  display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 6px;
  background: none; border: 0; color: var(--x-text-soft); font-size: var(--x-text-sm); font-weight: 700;
  text-decoration: underline; text-underline-offset: 4px; cursor: pointer; border-radius: var(--x-radius-md);
}
.text-link:hover { color: var(--x-brand); }
.cta-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: var(--x-space-24); }
.cta-btn { min-height: 48px; padding: 0 20px; font-size: var(--x-text-sm); font-weight: 800; }
.hero-video, .connect-video { display: block; width: 100%; height: auto; aspect-ratio: auto; object-fit: contain; margin-top: var(--x-space-32); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); background: var(--x-panel); }
.connect-video { margin-top: 24px; }
.connect-cta { margin-top: 20px; justify-content: flex-end; }
.connect-visual { position: relative; aspect-ratio: 1 / 1; border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); overflow: hidden; background: var(--x-panel); }
.connect-visual img, .connect-visual video { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }
.connect-visual img { opacity: 0; transition: opacity 0.65s ease; }
.request-video { display: block; width: 100%; margin-top: 20px; border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); background: var(--x-panel); }
.connect-visual img.on { opacity: 1; }
@keyframes mcp-step-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
.step-list { list-style: none; margin: 32px 0 0; padding: 0; border-left: 1px solid var(--x-border); }
.step-btn {
  position: relative; display: flex; gap: 14px; width: 100%; text-align: left; cursor: pointer;
  background: none; border: 0; padding: 16px 4px 16px var(--x-space-24); color: var(--x-text); min-height: 76px;
}
.step-marker {
  position: absolute; left: -5px; top: 24px; width: 9px; height: 9px;
  background: var(--x-bg); border: 1px solid var(--x-border-strong);
}
.step-btn.on .step-marker { background: var(--x-brand); border-color: var(--x-brand); }
.step-progress { position: absolute; left: -1px; top: 0; width: 2px; background: var(--x-brand); }
.step-num { flex: 0 0 auto; color: var(--x-text-dim); font-size: var(--x-text-sm); font-weight: 800; padding-top: 4px; }
.step-btn.on .step-num { color: var(--x-brand); }
.step-text { display: flex; flex-direction: column; gap: 4px; font-size: var(--x-text-sm); line-height: 1.6; color: var(--x-text-2); }
.step-text strong { color: var(--x-text-2); font-size: var(--x-text-base); }
.step-btn.on .step-text strong { color: var(--x-text); }
.step-url { font-family: 'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif; font-size: var(--x-text-sm); font-weight: 500; letter-spacing: -0.01em; color: var(--x-text-soft); }
.chip-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
/* 피그마 1:2 요청 구간(PC): 칩 줄 없이 카드만, 자동 루핑으로 전환 */
.dev-pc .chip-row { display: none; }
.req-chip { min-height: 44px; padding: 0 16px; font-size: var(--x-text-sm); font-weight: 700; cursor: pointer; }
/* 모바일: 칩 한 줄 가로 스크롤 — 다이어그램이 화면 안에 보이게 (Cha 2026-12-17) */
.dev-mo .chip-row {
  flex-wrap: nowrap; overflow-x: auto; overflow-y: hidden;
  margin-left: calc(-1 * var(--x-page-pad-mo)); margin-right: calc(-1 * var(--x-page-pad-mo)); padding: 2px var(--x-page-pad-mo) 6px;
  scrollbar-width: none; -webkit-overflow-scrolling: touch; overscroll-behavior-x: contain;
}
.dev-mo .chip-row::-webkit-scrollbar { display: none; }
.dev-mo .req-chip { flex: 0 0 auto; white-space: nowrap; }
.request-card { margin: 20px 0 0; border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); overflow: hidden; background: var(--x-panel); }
.request-card img { display: block; width: 100%; animation: mcp-req-in 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
/* 피그마 결과 이미지 자리(1:316) — 오른쪽에서 들어온다 */
@keyframes mcp-req-in { from { opacity: 0; transform: translateX(14px); } to { opacity: 1; transform: translateX(0); } }
/* 피그마 요청 제목(1:271) — 아래 60px에서 떠오르며 나타난다 */
.request-sticky > * { opacity: 0; transform: translateY(60px); animation: mcp-req-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
.request-sticky > *:nth-child(2) { animation-delay: 0.08s; }
.request-sticky > *:nth-child(3) { animation-delay: 0.16s; }
.request-sticky > *:nth-child(4) { animation-delay: 0.24s; }
.request-sticky > *:nth-child(5) { animation-delay: 0.32s; }
@keyframes mcp-req-rise { to { opacity: 1; transform: translateY(0); } }
.faq-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.faq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0 48px; margin-top: var(--x-space-16); }
.dev-ta .faq-grid, .dev-mo .faq-grid { grid-template-columns: 1fr; }
.faq-item { padding: var(--x-space-20) 0; border-top: 1px solid var(--x-border); }
.faq-item h3 { display: flex; gap: 10px; font-size: var(--x-text-base); font-weight: 800; line-height: 1.45; }
.faq-q { color: var(--x-brand); font-weight: 900; }
.faq-item p { margin: 8px 0 0 24px; color: var(--x-text-2); font-size: var(--x-text-sm); line-height: 1.7; }
.help-box {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px;
  margin-top: var(--x-space-24); padding: var(--x-space-20); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); background: var(--x-panel);
}
.help-title { margin: 0; font-size: var(--x-text-base); font-weight: 900; }
.help-desc { margin: 4px 0 0; color: var(--x-text-2); font-size: var(--x-text-sm); }
.help-box .cta-row { margin-top: 0; }
.final-cta {
  display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center;
  margin-top: var(--x-space-96); padding-top: 64px; padding-bottom: var(--x-space-96); border-top: 1px solid var(--x-border);
}
.dev-ta .final-cta, .dev-mo .final-cta { grid-template-columns: 1fr; gap: var(--x-space-24); }
.final-cta h2 { font-size: 38px; line-height: 1.3; }
.dev-mo .final-cta h2 { font-size: var(--x-text-2xl); }
/* 마무리 CTA (Cha 2026-12-20): 제목 왼쪽 · 버튼 오른쪽 끝, 세로 가운데 */
.final-side { display: flex; align-items: center; justify-content: flex-end; }
.dev-ta .final-side, .dev-mo .final-side { justify-content: flex-start; }
.final-side .mcp-copy { width: 100%; }
.final-side .cta-row { margin-top: 14px; }
button:focus-visible, a:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  .mcp-scroll { scroll-behavior: auto; }
  /* Cha 확정: 히어로·3단계·요청 루핑은 reduced-motion이어도 재생 */
}
</style>

<style scoped>
/* 스크롤 구간 동안 다이어그램이 붙어 있고 도구 선택이 이동한다 */
.request-scroll { min-height: 0; }
.dev-mo .request-scroll { min-height: 0; }
.request-sticky { position: static; }
.request-card img { background: var(--x-panel); }
.dev-mo .request-card img { max-height: 38vh; object-fit: contain; }
@media (prefers-reduced-motion: reduce) { .request-scroll { min-height: 0; } .request-sticky { position: static; } }
</style>
