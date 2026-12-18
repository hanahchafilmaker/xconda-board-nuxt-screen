<!-- 생각 오브 — thinking-orbs(libraries.dev/orbs, MIT) 개념을 Vue 캔버스로 자체 구현.
     점묘 구가 상태별로 다르게 움직인다. 한 화면에 1개만 쓸 것.
     DPR 상한 2, 화면 밖·탭 숨김 시 정지, reduced-motion에서는 정적 프레임. -->
<template>
  <canvas
    ref="canvasRef"
    class="thinking-orb"
    :style="{ width: size + 'px', height: size + 'px' }"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
  />
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  state?: 'breathing' | 'working' | 'searching' | 'composing'
  size?: number
  label?: string
}>(), { state: 'breathing', size: 20, label: 'AI 대기 중' })

const canvasRef = ref<HTMLCanvasElement | null>(null)
let raf = 0
let running = false
let visible = true
let observer: IntersectionObserver | null = null
const reduced = typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 구 표면 점 분포 (피보나치 구)
const POINTS = 140
const pts: { x: number, y: number, z: number }[] = []
for (let i = 0; i < POINTS; i++) {
  const y = 1 - (i / (POINTS - 1)) * 2
  const r = Math.sqrt(Math.max(0, 1 - y * y))
  const theta = i * 2.399963
  pts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r })
}

function draw(t: number) {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const px = props.size * dpr
  if (canvas.width !== px) { canvas.width = px; canvas.height = px }
  ctx.clearRect(0, 0, px, px)
  const speed = props.state === 'working' ? 0.0016
    : props.state === 'searching' ? 0.0011
    : props.state === 'composing' ? 0.0008 : 0.00045
  const rot = t * speed
  const breathe = props.state === 'breathing'
    ? 1 + Math.sin(t * 0.0016) * 0.07
    : 1 + Math.sin(t * 0.003) * 0.03
  // 점이 캔버스 밖으로 잘리지 않게 여백을 두고, 숨쉬기 배율도 그 안에 가둔다
  const maxDot = 1.1 * dpr * Math.pow(props.size / 20, 0.25)
  const radius = Math.min((px / 2 - maxDot - dpr) * breathe, px / 2 - maxDot)
  const cx = px / 2
  const cy = px / 2
  const cosR = Math.cos(rot)
  const sinR = Math.sin(rot)
  const tilt = 0.42
  const cosT = Math.cos(tilt)
  const sinT = Math.sin(tilt)
  for (const p of pts) {
    const x1 = p.x * cosR + p.z * sinR
    const z1 = -p.x * sinR + p.z * cosR
    const y2 = p.y * cosT - z1 * sinT
    const z2 = p.y * sinT + z1 * cosT
    const depth = (z2 + 1) / 2 // 0 뒤 ~ 1 앞
    // 점 크기를 크기에 비례시키면 큰 사이즈에서 점끼리 뭉개져 검은 덩어리가 된다.
    // 아주 완만하게만 키워 점 사이 간격이 유지되게 한다.
    const dotR = (0.35 + depth * 0.75) * dpr * Math.pow(props.size / 20, 0.25)
    ctx.beginPath()
    ctx.arc(cx + x1 * radius, cy + y2 * radius, Math.max(dotR, 0.4), 0, Math.PI * 2)
    ctx.fillStyle = `rgba(20, 16, 0, ${0.12 + depth * 0.66})`
    ctx.fill()
  }
}

function loop(t: number) {
  if (!running) return
  draw(t)
  raf = requestAnimationFrame(loop)
}
function start() {
  if (running || reduced || !visible || document.hidden) return
  running = true
  raf = requestAnimationFrame(loop)
}
function stop() {
  running = false
  cancelAnimationFrame(raf)
}
function onVisibility() {
  if (document.hidden) stop()
  else start()
}

onMounted(() => {
  draw(0)
  if (reduced) return
  if (canvasRef.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
      if (visible) start()
      else stop()
    })
    observer.observe(canvasRef.value)
  }
  document.addEventListener('visibilitychange', onVisibility)
  start()
})
watch(() => props.state, () => { if (reduced) draw(0) })
onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<style scoped>
.thinking-orb { display: inline-block; flex: none; }
</style>
