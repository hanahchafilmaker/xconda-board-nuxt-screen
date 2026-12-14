<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, Globe, Menu, Play } from '@lucide/vue'
import { GUIDE_TOOLS, guideToolBySlug } from '~/data/guide-content'
import ResultVideoPlayer from '~/components/ResultVideoPlayer.vue'

const props = withDefaults(
  defineProps<{ device?: 'pc' | 'ta' | 'mo'; initialTool?: string }>(),
  { device: 'mo', initialTool: 'turn' },
)

const selectedSlug = ref(props.initialTool)
const playing = ref(false)
const tool = computed(() => guideToolBySlug(selectedSlug.value))
// 허브는 외부 링크만 (정책 제49조, Cha 결정 2026-12-12)
const hubHref = 'https://hub.xconda.ai'
const menuHref = computed(() =>
  props.device === 'mo' ? '#mo-02' : props.device === 'ta' ? '#screen-ta-04' : '#screen-04')
const loginHref = computed(() =>
  props.device === 'mo' ? '#mo-22' : props.device === 'ta' ? '#screen-ta-02' : '#screen-02')
const homeHref = computed(() =>
  props.device === 'mo' ? '#mo-01' : props.device === 'ta' ? '#screen-ta-01' : '#screen-01')
const guideHref = computed(() =>
  props.device === 'mo' ? '#mo-15' : props.device === 'ta' ? '#screen-ta-24' : '#screen-24')
const mcpHref = computed(() =>
  props.device === 'mo' ? '#mo-43' : props.device === 'ta' ? '#screen-ta-43' : '#screen-43')

function selectTool(slug: string) {
  selectedSlug.value = slug
  playing.value = false
}
</script>

<template>
  <div class="guide" :class="`guide-${props.device}`">
    <!-- 운영 상단: 로고 · 가이드·허브·MCP · 햄버거 · 지구본 · 로그인 -->
    <header class="guide-top">
      <a :href="homeHref" class="guide-logo" aria-label="Xconda 홈">
        <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda">
      </a>
      <nav class="guide-nav" aria-label="주 메뉴">
        <a :href="guideHref" aria-current="page" class="guide-nav-link on">가이드</a>
        <a :href="hubHref" target="_blank" rel="noopener" class="guide-nav-link">허브</a>
        <a :href="mcpHref" class="guide-nav-link">MCP</a>
      </nav>
      <span class="guide-top-spacer" />
      <a :href="menuHref" class="guide-icon-btn" aria-label="메뉴"><Menu :size="24" aria-hidden="true" /></a>
      <a :href="guideHref" class="guide-globe" aria-label="언어 선택"><Globe :size="18" aria-hidden="true" />KO</a>
      <a :href="loginHref" class="guide-login">로그인</a>
    </header>

    <!-- 도구 탭 행 -->
    <nav class="guide-tabs" aria-label="도구 가이드">
      <button
        v-for="item in GUIDE_TOOLS" :key="item.slug" type="button"
        class="guide-tab" :class="{ active: item.slug === tool.slug }"
        :aria-current="item.slug === tool.slug ? 'page' : undefined"
        @click="selectTool(item.slug)"
      >{{ item.tab.replace('FlexBoard', 'Flex Board') }}</button>
    </nav>

    <main class="guide-main">
      <p class="guide-eyebrow">{{ tool.eyebrow }}</p>
      <h1 class="guide-title">{{ tool.heading.replace('FlexBoard', 'Flex Board') }}</h1>
      <p v-if="tool.subtitle" class="guide-subtitle">{{ tool.subtitle }}</p>
      <p v-if="tool.description" class="guide-desc">{{ tool.description }}</p>

      <!-- 가이드 영상 박스 -->
      <div class="guide-video">
        <ResultVideoPlayer v-if="playing" :key="tool.slug" autoplay class="guide-player" />
        <template v-else>
          <button type="button" class="guide-video-body" aria-label="가이드 영상 보기" @click="playing = true">
            <span class="guide-play-box"><Play :size="34" fill="currentColor" aria-hidden="true" /></span>
            <span class="guide-video-meta">YOUTUBE · GUIDE VIDEO · {{ tool.tab.replace('FlexBoard', 'Flex Board') }} · KO</span>
            <span class="guide-video-label">가이드 영상 보기</span>
          </button>
          <div class="guide-video-bar" aria-hidden="true">
            <Play :size="16" fill="currentColor" />
            <span class="guide-video-track" />
            <span class="guide-video-host">youtube.com</span>
          </div>
        </template>
      </div>

      <p v-if="!tool.steps.length" class="guide-empty">가이드 영상은 준비 중이에요. 진행 순서는 이 화면에서 바로 확인할 수 있어요</p>

      <!-- 사용 순서 -->
      <section v-if="tool.steps.length" class="guide-steps" aria-labelledby="guide-steps-title">
        <div class="guide-section-head">
          <h2 id="guide-steps-title">사용 순서</h2>
          <span class="guide-steps-count">{{ tool.steps.length }} STEPS</span>
        </div>
        <ol class="guide-step-list">
          <li v-for="(step, index) in tool.steps" :key="step" class="guide-step">
            <span class="guide-step-num">{{ String(index + 1).padStart(2, '0') }}</span>
            <p>{{ step }}</p>
          </li>
        </ol>
      </section>

      <!-- 디렉터의 팁 -->
      <section v-if="tool.tip.length" class="guide-tip" aria-labelledby="guide-tip-title">
        <h2 id="guide-tip-title">디렉터의 팁</h2>
        <p v-for="paragraph in tool.tip" :key="paragraph">{{ paragraph }}</p>
      </section>

      <a :href="hubHref" target="_blank" rel="noopener" class="guide-cta">
        <span>허브에서 전체 가이드 보기</span>
        <ArrowRight :size="22" aria-hidden="true" />
      </a>
      <a :href="tool.href[props.device]" class="guide-use">
        <span>{{ tool.useLabel }}</span>
        <span class="guide-use-tag">STUDIO</span>
      </a>

      <p v-if="tool.sourceFile" class="guide-source">원본 파일: {{ tool.sourceFile }} · YouTube</p>
    </main>
  </div>
</template>

<style scoped>
.guide { box-sizing:border-box; width:100%; background:var(--x-bg); color:var(--x-text); text-align:left; }
.guide-top { display:flex; align-items:center; gap:8px; padding:18px 16px 14px; }
.guide-logo { flex-shrink:0; } .guide-logo img { display:block; width:118px !important; height:auto !important; object-fit:contain; animation:none; -webkit-mask-image:none; mask-image:none; }
.guide-nav { display:flex; align-items:center; gap:2px; margin-left:10px; }
.guide-nav-link { display:inline-flex; align-items:center; min-height:44px; padding:0 10px; border-radius:var(--x-radius-md); color:var(--x-text-2); font-size:14px; font-weight:600; text-decoration:none; white-space:nowrap; }
.guide-nav-link:hover { background:var(--x-elevated); color:var(--x-text); }
.guide-nav-link.on { color:var(--x-brand); }
.guide-top-spacer { flex:1; }
/* 모바일은 로고 행 아래로 내비를 접어 로그인·메뉴가 잘리지 않게 */
.guide-mo .guide-top { flex-wrap:wrap; }
.guide-mo .guide-nav { order:5; width:100%; margin:4px 0 0; }
.guide-icon-btn { display:flex; width:44px; height:44px; flex-shrink:0; align-items:center; justify-content:center; color:var(--x-text); }
.guide-globe { display:flex; gap:5px; padding:0 12px; height:48px; font-size:13px; font-weight:700; text-decoration:none; flex-shrink:0; align-items:center; justify-content:center; border:1px solid var(--x-border-strong); border-radius:var(--x-radius-sm); color:var(--x-text); }
.guide-login { display:flex; height:48px; flex-shrink:0; align-items:center; padding:0 16px; white-space:nowrap; border:1px solid var(--x-border-strong); border-radius:var(--x-radius-sm); color:var(--x-text); font-size:16px; font-weight:650; text-decoration:none; }
.guide-tabs { display:flex; gap:8px; overflow-x:auto; padding:12px 16px 14px; border-bottom:1px solid var(--x-border); scrollbar-width:none; }
.guide-tabs::-webkit-scrollbar { display:none; }
.guide-tab { height:40px; min-height:40px; flex-shrink:0; padding:0 18px !important; border:0; border-radius:var(--x-radius-sm); background:var(--x-elevated); color:var(--x-text-2); font-size:16px; font-weight:600; cursor:pointer; }
.guide-tab.active { background:rgba(253,203,29,0.14); color:var(--x-brand); font-weight:800; box-shadow:inset 0 0 0 1px rgba(253,203,29,0.55); }
.guide-main { padding:34px 16px 48px; }
.guide-eyebrow { margin:0 0 14px; color:var(--x-text-3); font-size:14px; font-weight:600; letter-spacing:.14em; }
.guide-title { margin:0; font-size:50px; font-weight:800; line-height:1.12; letter-spacing:-.02em; }
.guide-subtitle { margin:22px 0 0; font-size:20px; font-weight:750; line-height:1.45; }
.guide-desc { margin:18px 0 0; color:var(--x-text-2); font-size:16.5px; line-height:1.75; }
.guide-video { margin-top:36px; border:1px solid var(--x-border); background:var(--x-panel); }
.guide-video-body { display:flex; width:100%; flex-direction:column; align-items:center; gap:20px; padding:52px 16px 44px; border:0; background:transparent; color:var(--x-text); cursor:pointer; }
.guide-play-box { display:flex; width:96px; height:96px; align-items:center; justify-content:center; border:2px solid var(--x-brand); color:var(--x-brand); }
.guide-video-meta { color:var(--x-text-soft); font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:13px; font-weight:700; letter-spacing:.18em; text-align:center; }
.guide-video-label { color:var(--x-text-2); font-size:16px; }
.guide-video-bar { display:flex; align-items:center; gap:16px; padding:18px 22px; border-top:1px solid var(--x-border); color:var(--x-text-soft); }
.guide-video-track { flex:1; height:2px; background:var(--x-border-strong); }
.guide-video-host { font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:14px; color:var(--x-text-3); }
.guide-player { width:100%; aspect-ratio:16/9; }
.guide-empty { margin:28px 0 0; color:var(--x-text-2); font-size:14px; line-height:1.65; }
.guide-steps { margin-top:44px; border-top:2px solid var(--x-border-strong); padding-top:26px; }
.guide-section-head { display:flex; align-items:baseline; justify-content:space-between; gap:16px; }
.guide-section-head h2, .guide-tip h2 { margin:0; font-size:20px; font-weight:800; letter-spacing:-.01em; }
.guide-steps-count { color:var(--x-text-3); font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:13px; font-weight:700; letter-spacing:.22em; }
.guide-step-list { margin:10px 0 0; padding:0; list-style:none; }
.guide-step { display:flex; gap:22px; padding:24px 0; border-bottom:1px solid var(--x-border); }
.guide-step:first-child { border-top:1px solid var(--x-border); margin-top:18px; }
.guide-step-num { flex-shrink:0; padding-top:2px; color:var(--x-brand); font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:16px; font-weight:800; }
.guide-step p { margin:0; color:var(--x-text-soft); font-size:16.5px; line-height:1.7; }
.guide-tip { margin-top:40px; }
.guide-tip p { margin:18px 0 0; color:var(--x-text-2); font-size:16.5px; line-height:1.75; }
.guide-cta { display:flex; min-height:72px; align-items:center; justify-content:space-between; gap:16px; margin-top:44px; padding:0 26px; border-radius:var(--x-radius-sm); background:var(--x-brand); color:var(--x-on-brand); font-size:20px; font-weight:800; text-decoration:none; }
.guide-use { display:flex; min-height:72px; align-items:center; justify-content:space-between; gap:16px; margin-top:14px; padding:0 26px; border:1px solid var(--x-border-strong); border-radius:var(--x-radius-sm); color:var(--x-text); font-size:16px; font-weight:600; text-decoration:none; }
.guide-use-tag { color:var(--x-text-3); font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:13px; font-weight:700; letter-spacing:.22em; }
.guide-source { margin:26px 0 0; color:var(--x-text-dim); font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:13px; }
.guide button:focus-visible, .guide a:focus-visible { outline:2px solid var(--x-brand); outline-offset:3px; }

/* PC·태블릿: 운영 구조 유지, 본문 칼럼만 넓힘 */
.guide-pc .guide-top, .guide-ta .guide-top { padding:22px 40px 16px; }
.guide-pc .guide-tabs, .guide-ta .guide-tabs { padding:14px 40px 16px; }
.guide-pc .guide-main { max-width:920px; margin:0 auto; padding:48px 40px 64px; }
.guide-ta .guide-main { max-width:760px; margin:0 auto; padding:40px 32px 56px; }
.guide-pc .guide-title { font-size:54px; }
.guide-ta .guide-title { font-size:46px; }
.guide-pc .guide-subtitle { font-size:23px; }
.guide-pc .guide-desc, .guide-pc .guide-step p, .guide-pc .guide-tip p { font-size:17.5px; }
@media (prefers-reduced-motion: reduce) { .guide * { transition:none !important; } }
</style>
