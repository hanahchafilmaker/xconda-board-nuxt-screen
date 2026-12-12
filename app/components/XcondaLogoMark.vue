<!-- Xconda 로고 X 마크 (SVG 재현: 노랑 슬래시 + 흰 삼각 2개).
     animated: 마운트 시 슬래시가 그어지고 삼각이 모이는 드로잉 모션.
     loading: 화면 전환·생성 진행 중 로딩 인디케이터 (슬래시 펄스 + 글로우 회전).
     prefers-reduced-motion에서는 정적 표시. -->
<template>
  <svg
    class="xconda-logo-mark"
    :class="{ 'is-animated': animated, 'is-loading': loading }"
    :width="Math.round(size * 0.83)"
    :height="size"
    viewBox="0 0 83 100"
    role="img"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
  >
    <!-- 원본 로고(image-926a114b.png, 1487x315) 마크 실측 비율 83:100:
         굵은 노랑 슬래시(\) + 오른쪽 위·왼쪽 아래 흰 삼각(둥근 모서리).
         dark(노랑 버튼 위)에서는 슬래시만 검정, 삼각은 흰색으로 유지해 X로 읽히게 한다. -->
    <path class="mark-tri mark-tri-top" d="M63 0h15q5 1 3.5 7L63.5 37q-2.5 4-6 .5L50 22q-2-5 2.5-10.5Z" fill="var(--x-text)" />
    <path class="mark-tri mark-tri-bottom" d="M23.5 56.5 36 76.5q2.5 3.5-.5 7.5L25 98q-2 2-5.5 2H4.5q-4.5 0-3-4.5L18 61q2-5 5.5-4.5Z" fill="var(--x-text)" />
    <polygon class="mark-slash" :class="tone === 'dark' ? '' : 'fill-(--x-brand)'" :fill="tone === 'dark' ? '#141000' : undefined" points="3.5,0 24.5,0 80.5,100 56,100" />
  </svg>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  size?: number
  animated?: boolean
  loading?: boolean
  label?: string
  /* dark: 노랑 버튼 위처럼 밝은 배경용 — 슬래시 검정, 삼각 반투명 검정 */
  tone?: 'light' | 'dark'
}>(), { size: 24, animated: false, loading: false, label: '', tone: 'light' })
</script>

<style scoped>
.xconda-logo-mark { display: inline-block; flex: none; overflow: visible; }

/* 드로잉: 슬래시가 위에서 아래로 그어지고, 삼각 2개가 제자리로 모인다 */
.is-animated .mark-slash {
  transform-origin: 14px 0;
  animation: mark-draw .55s cubic-bezier(.65, 0, .25, 1) both;
}
.is-animated .mark-tri-top { animation: mark-tri-in .45s .28s cubic-bezier(.34, 1.56, .64, 1) both; }
.is-animated .mark-tri-bottom { animation: mark-tri-in .45s .38s cubic-bezier(.34, 1.56, .64, 1) both; }
@keyframes mark-draw {
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 0 0); }
}
@keyframes mark-tri-in {
  from { opacity: 0; transform: translateY(-6px) scale(.7); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.mark-tri { transform-box: fill-box; transform-origin: center; }

/* 로딩: 슬래시가 숨 쉬듯 펄스하고 노랑 글로우가 돈다 */
.is-loading { animation: mark-loading-glow 1.6s ease-in-out infinite; }
.is-loading .mark-slash {
  transform-box: fill-box;
  transform-origin: center;
  animation: mark-loading-pulse 1.6s ease-in-out infinite;
}
.is-loading .mark-tri { animation: mark-loading-tri 1.6s ease-in-out infinite; }
.is-loading .mark-tri-bottom { animation-delay: .8s; }
@keyframes mark-loading-pulse {
  0%, 100% { transform: scaleY(1); filter: brightness(1); }
  50% { transform: scaleY(.86); filter: brightness(1.35); }
}
@keyframes mark-loading-tri {
  0%, 100% { opacity: .45; }
  50% { opacity: 1; }
}
@keyframes mark-loading-glow {
  0%, 100% { filter: drop-shadow(0 0 2px rgba(253, 203, 29, .25)); }
  50% { filter: drop-shadow(0 0 9px rgba(253, 203, 29, .75)); }
}

@media (prefers-reduced-motion: reduce) {
  .xconda-logo-mark, .xconda-logo-mark * { animation: none !important; }
}
</style>
