<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { ArrowRight } from '@lucide/vue'
import { GUIDE_TOOLS, guideToolBySlug } from '~/data/guide-content'
// 드라이브 가이드 영상 연동(2026-12-31): guide-content의 driveFileId가 있는 도구는
// 구글 드라이브 임베드로 재생하고, 없는 도구만 샘플 영상 목업으로 재생한다.
import sampleGuideVideo from '~/assets/media/sample-result.mp4'

const props = withDefaults(
  defineProps<{ device?: 'pc' | 'ta' | 'mo'; initialTool?: string }>(),
  { device: 'mo', initialTool: '17-turn' },
)

const selectedSlug = ref(props.initialTool)
const tool = computed(() => guideToolBySlug(selectedSlug.value))
// 허브는 외부 링크만 (정책 제49조, Cha 결정 2026-12-12)
const hubHref = 'https://hub.xconda.ai'

const selectedVideoId = ref<string | undefined>(undefined)
const currentVideo = computed(() =>
  tool.value.driveVideos?.find((v) => v.id === selectedVideoId.value)
  ?? tool.value.driveVideos?.[0])

function selectTool(slug: string) {
  selectedSlug.value = slug
  selectedVideoId.value = undefined
}
// 탭 27개는 가로 스크롤 행으로 두고, 선택한 탭이 보이도록 스크롤한다.
const tabsEl = ref<HTMLElement | null>(null)
watch(() => tool.value.slug, async () => {
  await nextTick()
  tabsEl.value?.querySelector('.guide-tab.active')
    ?.scrollIntoView({ block: 'nearest', inline: 'center' })
}, { immediate: true })
const statusLabel = computed(() =>
  tool.value.status === 'planned' ? '제작 예정'
    : tool.value.status === 'proposed' ? '번호 제안' : '')
</script>

<template>
  <div class="guide" :class="`guide-${props.device}`">
    <!-- 헤더는 서비스 공통 헤더 하나만 쓴다 (2026-12-31 이중 헤더 제거) -->

    <!-- 도구 탭 행 -->
    <nav ref="tabsEl" class="guide-tabs" aria-label="도구 가이드">
      <button
        v-for="item in GUIDE_TOOLS" :key="item.slug" type="button"
        class="guide-tab" :class="{ active: item.slug === tool.slug }"
        :aria-current="item.slug === tool.slug ? 'page' : undefined"
        @click="selectTool(item.slug)"
      ><span class="guide-tab-num">{{ item.number }}</span>{{ item.name.replace('FlexBoard', 'Flex Board') }}</button>
    </nav>

    <main class="guide-main x-page">
      <div class="x-page-head">
        <p class="x-eyebrow">{{ tool.number }} · {{ tool.eyebrow }}<span v-if="statusLabel" class="guide-status">{{ statusLabel }}</span></p>
        <h1 class="x-h1">{{ tool.name.replace('FlexBoard', 'Flex Board') }}</h1>
        <p v-if="tool.subtitle" class="x-subtitle">{{ tool.subtitle }}</p>
      </div>

      <!-- 가이드 영상: 운영 GuideVideo 방식(플레이스홀더 → 클릭 재생).
           드라이브 파일이 연결된 도구는 드라이브 임베드, 나머지는 샘플 목업. -->
      <div v-if="tool.status" class="guide-video-wrap guide-video-empty">
        <p class="guide-video-empty-title">{{ tool.number }} {{ tool.name.replace('FlexBoard', 'Flex Board') }}</p>
        <p class="guide-video-empty-meta">가이드 영상 {{ statusLabel }}</p>
      </div>
      <GuideVideo
        v-else
        :key="`${tool.slug}-${currentVideo?.id ?? 'sample'}`"
        class="guide-video-wrap"
        :src="sampleGuideVideo"
        :drive-file-id="currentVideo?.id"
        :title="currentVideo?.title ?? tool.name.replace('FlexBoard', 'Flex Board')"
        :meta="currentVideo ? '가이드 영상' : '가이드 영상 · 샘플 영상(목업)'"
        :duration-label="currentVideo ? '' : '0:05'"
      />
      <div v-if="(tool.driveVideos?.length ?? 0) > 1" class="guide-video-list" aria-label="가이드 영상 목록">
        <button
          v-for="v in tool.driveVideos" :key="v.id" type="button"
          class="guide-video-item" :class="{ active: v.id === currentVideo?.id }"
          :aria-current="v.id === currentVideo?.id ? 'true' : undefined"
          @click="selectedVideoId = v.id"
        >{{ v.title }}</button>
      </div>

      <!-- 설명 카드: 실제 가이드 영상이 없어 빈 영상 상자 대신 공통 카드로 -->
      <XCard v-if="tool.description || tool.modes.length" class="guide-card">
        <p v-if="tool.description" class="guide-desc">{{ tool.description }}</p>
        <div v-if="tool.modes.length" class="guide-modes" aria-label="화면 안 모드">
          <XChip v-for="mode in tool.modes" :key="mode">{{ mode }}</XChip>
        </div>
      </XCard>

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
      <a v-if="tool.href && tool.useLabel" :href="tool.href[props.device]" class="guide-use">
        <span>{{ tool.useLabel }}</span>
        <span class="guide-use-tag">STUDIO</span>
      </a>

      <p v-if="tool.sourceFile" class="guide-source">원본 파일: {{ tool.sourceFile }} · YouTube</p>
    </main>
  </div>
</template>

<style scoped>
.guide { box-sizing:border-box; width:100%; background:var(--x-bg); color:var(--x-text); text-align:left; }
.guide-logo { display:inline-flex; align-items:center; height:44px; flex-shrink:0; } .guide-logo img { display:block; height:22px; width:auto; animation:none; -webkit-mask-image:none; mask-image:none; }
.guide-tabs { display:flex; gap:var(--x-space-8); overflow-x:auto; padding:var(--x-space-8) max(var(--x-space-16), calc((100% - var(--x-page-max)) / 2)); border-bottom:1px solid var(--x-border); background:var(--x-panel); scrollbar-width:none; }
.guide-tabs::-webkit-scrollbar { display:none; }
.guide-tab { height:36px; min-height:36px; flex-shrink:0; padding:0 var(--x-space-16) !important; border:0; border-radius:var(--x-radius-md); background:var(--x-elevated); color:var(--x-text-2); font-size:var(--x-text-sm); font-weight:600; cursor:pointer; white-space:nowrap; }
.guide-tab-num { margin-right:var(--x-space-8); font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-weight:800; opacity:.65; }
.guide-status { margin-left:var(--x-space-8); padding:2px var(--x-space-8); border:1px solid var(--x-border-strong); border-radius:999px; letter-spacing:0; }
.guide-video-empty { box-sizing:border-box; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:var(--x-space-8); aspect-ratio:16/9; border:1px dashed var(--x-border-strong); border-radius:var(--x-radius-lg, 16px); background:var(--x-panel); text-align:center; padding:var(--x-space-24); }
.guide-video-empty-title { margin:0; font-size:var(--x-text-base); font-weight:800; }
.guide-video-empty-meta { margin:0; color:var(--x-text-2); font-size:var(--x-text-sm); }
.guide-tab.active { background:rgba(253,203,29,0.14); color:var(--x-brand); font-weight:800; box-shadow:inset 0 0 0 1px rgba(253,203,29,0.55); }
.guide-main { }
.guide-video-wrap { margin-top:var(--x-space-24); }
.guide-video-list { display:flex; flex-wrap:wrap; gap:var(--x-space-8); margin-top:var(--x-space-12); }
.guide-video-item { min-height:44px; padding:0 var(--x-space-16); border:0; border-radius:var(--x-radius-md); background:var(--x-elevated); color:var(--x-text-2); font-size:var(--x-text-sm); font-weight:600; cursor:pointer; text-align:left; }
.guide-video-item.active { background:rgba(253,203,29,0.14); color:var(--x-brand); font-weight:800; box-shadow:inset 0 0 0 1px rgba(253,203,29,0.55); }
.guide-card { margin-top:var(--x-space-16); padding:var(--x-space-20); }
.guide-desc { margin:0; color:var(--x-text-2); font-size:var(--x-text-base); line-height:1.7; }
.guide-modes { display:flex; flex-wrap:wrap; gap:var(--x-space-8); margin-top:var(--x-space-16); }
.guide-steps { margin-top:var(--x-space-40); border-top:2px solid var(--x-border-strong); padding-top:var(--x-space-24); }
.guide-section-head { display:flex; align-items:baseline; justify-content:space-between; gap:var(--x-space-16); }
.guide-section-head h2, .guide-tip h2 { margin:0; font-size:var(--x-text-lg); font-weight:800; letter-spacing:-.01em; }
.guide-steps-count { color:var(--x-text-3); font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:13px; font-weight:700; letter-spacing:.22em; }
.guide-step-list { margin:var(--x-space-8) 0 0; padding:0; list-style:none; }
.guide-step { display:flex; gap:var(--x-space-16); padding:var(--x-space-16) 0; border-bottom:1px solid var(--x-border); }
.guide-step:first-child { border-top:1px solid var(--x-border); margin-top:var(--x-space-16); }
.guide-step-num { flex-shrink:0; padding-top:2px; color:var(--x-brand); font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:16px; font-weight:800; }
.guide-step p { margin:0; color:var(--x-text-soft); font-size:var(--x-text-base); line-height:1.7; }
.guide-tip { margin-top:var(--x-space-32); }
.guide-tip p { margin:var(--x-space-12) 0 0; color:var(--x-text-2); font-size:var(--x-text-base); line-height:1.75; }
.guide-cta { display:flex; box-sizing:border-box; width:100%; min-height:44px; align-items:center; justify-content:space-between; gap:var(--x-space-16); margin-top:var(--x-space-40); padding:0 var(--x-space-20); border-radius:var(--x-radius-md); background:var(--x-brand); color:var(--x-on-brand); font-size:var(--x-text-base); font-weight:800; text-decoration:none; }
.guide-use { display:flex; box-sizing:border-box; width:100%; min-height:44px; align-items:center; justify-content:space-between; gap:var(--x-space-16); margin-top:var(--x-space-8); padding:0 var(--x-space-20); border:1px solid var(--x-border-strong); border-radius:var(--x-radius-md); color:var(--x-text); font-size:var(--x-text-base); font-weight:700; text-decoration:none; }
.guide-use-tag { color:var(--x-text-3); font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:13px; font-weight:700; letter-spacing:.22em; }
.guide-source { margin:var(--x-space-24) 0 0; color:var(--x-text-dim); font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:13px; }
.guide button:focus-visible, .guide a:focus-visible { outline:2px solid var(--x-brand); outline-offset:3px; }


@media (prefers-reduced-motion: reduce) { .guide * { transition:none !important; } }
</style>
