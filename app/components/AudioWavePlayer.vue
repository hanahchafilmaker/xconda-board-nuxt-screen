<!-- 오디오 파형 플레이어 (wavesurfer.js).
     파형 클릭/드래그로 구간 이동, 재생 버튼으로 실제 소리 재생. -->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Pause, Play } from '@lucide/vue'
import sampleAudio from '~/assets/media/sample-audio.mp3'

const props = defineProps({
  height: { type: Number, default: 56 },
})

const container = ref(null)
const playing = ref(false)
const current = ref(0)
const duration = ref(0)
let wavesurfer = null

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) sec = 0
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}
const timeLabel = computed(() => `${formatTime(current.value)} / ${formatTime(duration.value)}`)

onMounted(async () => {
  const { default: WaveSurfer } = await import('wavesurfer.js')
  if (!container.value) return
  wavesurfer = WaveSurfer.create({
    container: container.value,
    url: sampleAudio,
    height: props.height,
    waveColor: 'var(--x-wave)',
    progressColor: 'var(--x-brand)',
    cursorColor: 'var(--x-brand)',
    cursorWidth: 2,
    barWidth: 3,
    barGap: 2,
    barRadius: 2,
    dragToSeek: true,
  })
  wavesurfer.on('ready', (d) => { duration.value = d })
  wavesurfer.on('timeupdate', (t) => { current.value = t })
  wavesurfer.on('play', () => { playing.value = true })
  wavesurfer.on('pause', () => { playing.value = false })
  wavesurfer.on('finish', () => { playing.value = false })
})
onBeforeUnmount(() => {
  wavesurfer?.destroy()
  wavesurfer = null
})

function toggle() {
  wavesurfer?.playPause()
}
</script>

<template>
  <div class="flex items-center gap-3">
    <XIconButton
      type="button"
      :aria-label="playing ? '일시정지' : '재생'"
      class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--x-brand) text-black hover:bg-(--x-brand)/90"
      @click="toggle"
    >
      <Pause v-if="playing" :size="19" fill="currentColor" />
      <Play v-else :size="19" fill="currentColor" class="ml-0.5" />
    </XIconButton>
    <div ref="container" class="min-w-0 flex-1 cursor-pointer" />
    <span class="shrink-0 text-(length:--x-text-xs) tabular-nums text-(--x-text-2)">{{ timeLabel }}</span>
  </div>
</template>
