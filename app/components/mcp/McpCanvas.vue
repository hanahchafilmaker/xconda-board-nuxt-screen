<script setup lang="ts">
/**
 * McpCanvas — 1920px 고정 폭으로 설계된 피그마 화면을
 * 뷰포트 너비에 맞춰 축소해 보여주는 래퍼.
 * 안쪽은 피그마 절대 좌표 그대로 두기 때문에, 화면이 1920px보다
 * 좁아도 레이아웃이 깨지지 않고 비율대로 줄어든다.
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{ width?: number, height?: number }>(), {
  width: 1920,
  height: 1080,
})

const wrap = ref<HTMLElement | null>(null)
const scale = ref(1)
let ro: ResizeObserver | null = null

function update() {
  if (wrap.value)
    scale.value = wrap.value.clientWidth / props.width
}

onMounted(() => {
  update()
  ro = new ResizeObserver(update)
  if (wrap.value)
    ro.observe(wrap.value)
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <div ref="wrap" class="mcp-canvas-wrap" :style="{ height: `${height * scale}px` }">
    <div
      class="mcp-canvas"
      :style="{ width: `${width}px`, height: `${height}px`, transform: `scale(${scale})` }"
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>
.mcp-canvas-wrap {
  width: 100%;
  overflow: hidden;
  background: #0e0e0e;
}
.mcp-canvas {
  position: relative;
  transform-origin: top left;
}
</style>
