<!-- 결과 영상 플레이어 (Vidstack 웹 컴포넌트 + 최소 커스텀 컨트롤).
     포스터는 기존 썸네일 유지. 기본은 재생을 눌러야 재생되고,
     autoplay(라이트박스처럼 클릭으로 열린 경우)면 열리자마자 재생한다.
     소리 있는 자동재생이 브라우저 정책에 막히면 음소거로 재시도하고,
     하단 음소거 토글로 소리를 켤 수 있다. -->
<script setup>
import { computed, onMounted, ref } from 'vue'
import { Maximize, Pause, Play, Volume2, VolumeX } from '@lucide/vue'
import 'vidstack/player/styles/base.css'
import sampleVideoMp4 from '~/assets/media/sample-result.mp4'
import sampleVideoWebm from '~/assets/media/sample-result.webm'

const props = defineProps({
  poster: { type: String, default: '' },
  autoplay: { type: Boolean, default: false },
  src: { type: String, default: '' },
})

// H.264를 못 읽는 브라우저(오픈소스 Chromium 등)에서는 WebM으로 재생한다.
const videoSrc = ref(props.src || sampleVideoMp4)

const player = ref(null)
const paused = ref(true)
const ended = ref(false)
const started = ref(false)
const muted = ref(false)
const current = ref(0)
const duration = ref(0)
let pendingPlay = props.autoplay
let videoBound = false
let canPlay = false

// 재생 시도: 준비 전이면 can-play까지 미루고, 소리 있는 재생이 정책에
// 막히면 음소거로 한 번 더 시도한다.
async function tryPlay(el) {
  if (el.state?.canPlay) canPlay = true
  if (!canPlay) {
    pendingPlay = true
    el.startLoading?.()
    return
  }
  try {
    await el.play()
  } catch {
    try {
      el.muted = true
      muted.value = true
      await el.play()
    } catch { /* 그래도 막히면 가운데 재생 버튼이 남는다 */ }
  }
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) sec = 0
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}
const timeLabel = computed(() => `${formatTime(current.value)} / ${formatTime(duration.value)}`)

onMounted(async () => {
  const probe = document.createElement('video')
  if (!probe.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"')) {
    if (!props.src) videoSrc.value = sampleVideoWebm
  }
  await import('vidstack/player')
  const el = player.value
  if (!el) return
  // paused/ended/muted는 상태 구독이 가장 확실하다.
  el.subscribe(({ paused: p, ended: e, muted: m }) => {
    paused.value = p
    ended.value = e
    muted.value = m
    if (!p) started.value = true
  })
  el.addEventListener('duration-change', (e) => { if (e.detail) duration.value = e.detail })
  // play/timeupdate 같은 네이티브 이벤트는 video 요소에서 버블링되지 않아 직접 붙인다.
  const bindVideo = () => {
    const video = el.querySelector('video')
    if (!video || videoBound) return
    videoBound = true
    video.addEventListener('timeupdate', () => { current.value = video.currentTime })
    video.addEventListener('loadedmetadata', () => { if (video.duration) duration.value = video.duration })
    if (video.duration) duration.value = video.duration
  }
  el.addEventListener('can-play', () => {
    canPlay = true
    bindVideo()
    if (pendingPlay) {
      pendingPlay = false
      tryPlay(el)
    }
  })
  bindVideo()
  // autoplay: 로딩을 시작해 can-play에서 바로 재생한다.
  // 첫 로드에서는 can-play가 리스너를 붙이기 전에 지나갈 수 있어,
  // 재생이 시작될 때까지 상태(el.state.canPlay)를 짧게 재확인한다.
  if (props.autoplay) {
    el.startLoading?.()
    let tries = 0
    const timer = setInterval(() => {
      if (started.value || ++tries > 12) {
        clearInterval(timer)
        return
      }
      if (canPlay || el.state?.canPlay) {
        canPlay = true
        pendingPlay = false
        tryPlay(el)
      }
    }, 300)
  }
})

function toggle() {
  const el = player.value
  if (!el) return
  if (paused.value) {
    if (ended.value) el.currentTime = 0
    tryPlay(el)
  } else {
    el.pause()
  }
}
function toggleMute() {
  const el = player.value
  if (!el) return
  el.muted = !muted.value
  muted.value = el.muted
}
function seek(event) {
  const el = player.value
  if (!el) return
  const value = Number(event.target.value)
  current.value = value
  el.currentTime = value
}
function fullscreen() {
  player.value?.requestFullscreen()
}
</script>

<template>
  <div class="result-video-player relative overflow-hidden bg-black">
    <media-player
      ref="player"
      :src="videoSrc"
      :poster="poster"
      playsinline
      load="eager"
      poster-load="eager"
      class="absolute inset-0 block h-full w-full"
    >
      <media-provider />
    </media-player>

    <!-- 재생 전 포스터: 기존 썸네일 유지 -->
    <img
      v-if="poster && !started"
      :src="poster"
      alt=""
      class="pointer-events-none absolute inset-0 h-full w-full object-cover"
    >

    <!-- 일시정지 상태: 가운데 큰 재생 버튼 -->
    <XHitArea
      v-if="paused"
      type="button"
      aria-label="재생"
      class="absolute inset-0 z-10 flex items-center justify-center bg-black/25"
      @click="toggle"
    >
      <span class="flex h-14 w-14 items-center justify-center rounded-full bg-(--x-brand) text-black shadow-lg">
        <Play :size="26" fill="currentColor" class="ml-0.5" />
      </span>
    </XHitArea>

    <!-- 하단 컨트롤 바 -->
    <div class="absolute inset-x-0 bottom-0 z-20 flex items-center gap-2 bg-gradient-to-t from-black/75 to-transparent px-3 pb-2 pt-6">
      <XIconButton
        type="button"
        :aria-label="paused ? '재생' : '일시정지'"
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/15"
        @click="toggle"
      >
        <Play v-if="paused" :size="17" fill="currentColor" />
        <Pause v-else :size="17" fill="currentColor" />
      </XIconButton>
      <input
        type="range"
        aria-label="재생 위치"
        min="0"
        :max="duration || 0"
        step="0.01"
        :value="current"
        class="h-11 min-w-0 flex-1 cursor-pointer accent-(--x-brand)"
        @input="seek"
      >
      <span class="shrink-0 text-(length:--x-text-xs) tabular-nums text-white/90">{{ timeLabel }}</span>
      <XIconButton
        type="button"
        :aria-label="muted ? '소리 켜기' : '음소거'"
        :aria-pressed="muted"
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/15"
        @click="toggleMute"
      >
        <VolumeX v-if="muted" :size="17" />
        <Volume2 v-else :size="17" />
      </XIconButton>
      <XIconButton
        type="button"
        aria-label="전체화면"
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/15"
        @click="fullscreen"
      >
        <Maximize :size="16" />
      </XIconButton>
    </div>
  </div>
</template>

<style scoped>
.result-video-player :deep(media-provider) {
  position: absolute;
  inset: 0;
}
.result-video-player :deep(video) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
