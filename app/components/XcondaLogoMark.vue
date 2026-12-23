<!-- Xconda 로고 마크 모션: Info 레포(hanahchafilmaker/XCONDA_info)의
     로고 영상 assets/img/logo/xconda-ai-avatar.webm 을 그대로 재생한다.
     정적 표시는 Cha 원본 이미지(image-926a114b.png)와 바이트가 같은 파일의
     X 부분만 잘라 보여준다. SVG로 다시 그리지 않는다 (Cha 2026-12-13). -->
<template>
  <span
    class="xconda-logo-mark"
    :class="{ 'is-loading': loading }"
    :style="{ height: `${size}px`, width: `${size}px` }"
    aria-hidden="true"
  >
    <video
      v-if="(animated || loading) && !reducedMotion"
      ref="videoRef"
      autoplay
      muted
      loop
      playsinline
      webkit-playsinline
      disablepictureinpicture
      preload="auto"
      :style="{ height: `${size}px`, width: `${size}px` }"
    >
      <source :src="logoVideoMp4" type="video/mp4">
      <source :src="logoVideo" type="video/webm">
    </video>
    <span v-else class="xconda-logo-static" :style="{ height: `${size}px`, width: `${Math.round(size * 0.82)}px` }">
      <img
        src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png"
        alt=""
        :style="{ height: `${size}px` }"
        draggable="false"
      >
    </span>
  </span>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import logoVideo from '~/assets/media/xconda-ai-avatar.webm'
import logoVideoMp4 from '~/assets/media/xconda-ai-avatar.mp4'

withDefaults(defineProps<{
  size?: number
  animated?: boolean
  loading?: boolean
  label?: string
  /* tone은 하위 호환용 — 원본 영상·이미지를 그대로 쓰므로 색을 바꾸지 않는다 */
  tone?: 'light' | 'dark'
}>(), { size: 24, animated: false, loading: false, label: '', tone: 'light' })

const reducedMotion = ref(false)
const videoRef = ref<HTMLVideoElement | null>(null)
onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // iOS Safari: WebM 미지원이라 MP4를 먼저 주고, muted 속성을 프로퍼티로도
  // 강제해야 자동재생이 허용된다. 실패하면 첫 터치에서 재생을 시도한다.
  const v = videoRef.value
  if (v) {
    v.muted = true
    v.setAttribute('muted', '')
    const tryPlay = () => { v.play().catch(() => {}) }
    tryPlay()
    v.addEventListener('canplay', tryPlay, { once: true })
    document.addEventListener('touchstart', tryPlay, { once: true, passive: true })
  }
})
</script>

<style scoped>
.xconda-logo-mark { display: inline-flex; flex: none; align-items: center; justify-content: center; overflow: hidden; border-radius: 22%; }
/* 영상 배경(검정)이 어두운 면에 녹아들게 screen 블렌드 */
.xconda-logo-mark video { display: block; object-fit: cover; mix-blend-mode: screen; }
.xconda-logo-static { display: inline-block; overflow: hidden; }
.xconda-logo-static img { display: block; width: auto; max-width: none; object-fit: contain; }

.is-loading { animation: mark-loading 1.4s ease-in-out infinite; }
@keyframes mark-loading {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 2px color-mix(in srgb, var(--x-brand) 30%, transparent)); }
  50% { transform: scale(1.12); filter: brightness(1.15) drop-shadow(0 0 9px color-mix(in srgb, var(--x-brand) 80%, transparent)); }
}

@media (prefers-reduced-motion: reduce) {
  .xconda-logo-mark { animation: none !important; }
}
</style>
