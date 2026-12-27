<!-- 가이드 영상 플레이어: 운영 GuideVideo 방식 (2026-12-19).
     처음엔 플레이스홀더(재생 버튼 + 제목·메타 문구 + 하단 바)를 보여주고,
     클릭하면 네이티브 controls 영상으로 교체해 재생한다.
     src는 허브 MP4(https://hub.xconda.ai/assets/guides/current/video/{no}_{ko|en}.mp4)
     패턴을 그대로 받을 수 있고, 프리뷰에서는 샘플 영상을 목업으로 연결한다. -->
<script setup lang="ts">
import { ref } from 'vue'
import { Play } from '@lucide/vue'

withDefaults(
  defineProps<{
    src: string
    title: string
    meta?: string
    durationLabel?: string
    poster?: string
  }>(),
  { meta: '가이드 영상', durationLabel: '', poster: undefined },
)

const playing = ref(false)
const failed = ref(false)

function start() {
  failed.value = false
  playing.value = true
}
</script>

<template>
  <div class="guide-video">
    <video
      v-if="playing && !failed"
      class="guide-video-el"
      :src="src"
      :poster="poster"
      controls
      autoplay
      playsinline
      preload="metadata"
      :aria-label="`${title} 가이드 영상`"
      @error="failed = true"
    />
    <XTextButton
      v-else
      type="button"
      class="guide-video-placeholder aspect-video"
      :class="{ 'has-poster': !!poster }"
      :style="poster ? { '--guide-poster': `url(${poster})` } : undefined"
      @click="start"
    >
      <span class="guide-video-play" aria-hidden="true"><Play :size="26" fill="currentColor" /></span>
      <span class="guide-video-text">
        <span class="guide-video-title">{{ title }}</span>
        <span class="guide-video-meta">{{ failed ? '영상을 불러오지 못했어요. 다시 눌러 주세요.' : meta }}</span>
        <span class="sr-only">재생</span>
      </span>
      <span class="guide-video-bar" aria-hidden="true">
        <span class="guide-video-track"><span class="guide-video-fill" /></span>
        <span class="guide-video-time">0:00{{ durationLabel ? ` / ${durationLabel}` : '' }}</span>
      </span>
    </XTextButton>
  </div>
</template>

<style scoped>
.guide-video {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid var(--x-border);
  border-radius: var(--x-radius-lg, 16px);
  background: var(--x-bg);
}
.guide-video-el { position: absolute; inset: 0; display: block; width: 100%; height: 100%; background: var(--x-bg); }
.guide-video-placeholder {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: var(--x-space-16, 16px);
  min-height: 44px; max-height: none;
  padding: var(--x-space-24, 24px) var(--x-space-20, 20px) var(--x-space-48, 48px);
  border: 0; background:
    radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--x-brand) 14%, transparent), transparent 55%),
    var(--x-panel);
  color: var(--x-text);
  cursor: pointer; text-align: center;
}
/* 첫 장면을 깔아 빈 상자로 보이지 않게 (UX-048). 글자가 읽히게 어둡게 덮는다 */
.guide-video-placeholder.has-poster {
  background: linear-gradient(color-mix(in srgb, var(--x-black) 55%, transparent), color-mix(in srgb, var(--x-black) 72%, transparent)), var(--guide-poster) center / cover no-repeat;
  color: var(--x-white);
}
.guide-video-placeholder.has-poster .guide-video-meta { color: var(--x-white); }
.guide-video-placeholder:focus-visible { outline: 2px solid var(--x-brand); outline-offset: -2px; }
.guide-video-play {
  display: grid; place-items: center;
  width: 64px; height: 64px; border-radius: 50%;
  background: var(--x-brand); color: var(--x-on-brand);
  box-shadow: 0 10px 28px color-mix(in srgb, var(--x-black) 45%, transparent);
}
.guide-video-text { display: flex; flex-direction: column; gap: 6px; max-width: 100%; }
.guide-video-title {
  font-size: var(--x-text-base, 16px); font-weight: 800; line-height: 1.35;
  overflow-wrap: anywhere;
}
.guide-video-meta { color: var(--x-text-2); font-size: var(--x-text-sm, 14px); line-height: 1.45; }
.guide-video-bar {
  position: absolute; left: 0; right: 0; bottom: 0;
  display: flex; align-items: center; gap: 12px;
  min-height: 44px; padding: 0 16px;
  background: linear-gradient(transparent, color-mix(in srgb, var(--x-black) 55%, transparent));
}
.guide-video-track {
  position: relative; flex: 1; height: 4px; border-radius: var(--x-radius-pill);
  background: color-mix(in srgb, var(--x-white) 28%, transparent);
}
.guide-video-fill {
  position: absolute; left: 0; top: 0; bottom: 0; width: 0;
  border-radius: var(--x-radius-pill); background: var(--x-brand);
}
.guide-video-time {
  color: var(--x-text-2); font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: var(--x-text-sm); font-weight: 700; white-space: nowrap;
}
@media (prefers-reduced-motion: reduce) { .guide-video * { transition: none !important; } }
</style>
