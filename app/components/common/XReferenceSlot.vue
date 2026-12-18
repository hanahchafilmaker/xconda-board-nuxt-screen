<!-- 참조 이미지 썸네일 칸 (공통). 빈 칸은 점선·+·@Image 이름으로
     "이미지 넣는 곳"으로 보이게 하고, 넣으면 썸네일이 칸을 채운다.
     src가 없으면 눌러서 채워진 형태를 미리 볼 수 있다(목업).
     결과 이미지를 끌어 놓거나, Ctrl+V로 붙여 넣어도 채워진다 (허PD 요청 2026-12-18,
     붙여넣기는 composables/useReferenceClipboard.ts가 'x-ref-fill' 이벤트로 보낸다). -->
<script setup>
import { computed, ref } from 'vue'
import { Check, ImagePlus } from '@lucide/vue'

const props = defineProps({
  label: { type: String, default: '@Image1' },
  src: { type: String, default: '' },
  name: { type: String, default: '' },
  hint: { type: String, default: '이미지 넣기' },
})
const emit = defineEmits(['click'])
const demoFilled = ref(false)
const placedSrc = ref('') // 끌어 놓기·붙여넣기로 넣은 이미지
const over = ref(false)
const shownSrc = computed(() => props.src || placedSrc.value)
const filled = computed(() => Boolean(shownSrc.value) || demoFilled.value)
function onClick(e) {
  if (placedSrc.value) placedSrc.value = '' // 넣은 이미지를 한 번 더 누르면 비운다
  else if (!props.src) demoFilled.value = !demoFilled.value
  emit('click', e)
}
function place(src) {
  if (!src) return
  placedSrc.value = src
  demoFilled.value = false
}
function onDragOver(e) {
  e.preventDefault()
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'
  over.value = true
}
function onDrop(e) {
  e.preventDefault()
  over.value = false
  const dt = e.dataTransfer
  if (!dt) return
  const file = [...dt.files].find((f) => f.type.startsWith('image/'))
  if (file) return place(URL.createObjectURL(file))
  const url = (dt.getData('text/uri-list') || dt.getData('text/plain') || '').split('\n')[0].trim()
  if (/^(https?:|blob:|data:image\/|\/)/.test(url)) place(url)
}
function onFill(e) { place(e.detail?.src) }
</script>

<template>
  <button
    type="button"
    class="x-ref-slot"
    :class="{ 'x-ref-slot--filled': filled, 'x-ref-slot--over': over }"
    :aria-label="filled ? `${label} ${name || '넣은 이미지'}` : `${hint} ${label} 빈 칸, 눌러서 이미지 넣기 · 끌어 놓기 · 붙여 넣기`"
    @click="onClick"
    @dragover="onDragOver"
    @dragleave="over = false"
    @drop="onDrop"
    @x-ref-fill="onFill"
  >
    <img v-if="shownSrc" :src="shownSrc" :alt="name || label" class="x-ref-slot-img" loading="lazy" decoding="async">
    <span v-else-if="demoFilled" class="x-ref-slot-demo" aria-hidden="true" />
    <template v-if="!filled">
      <span class="x-ref-slot-plus" aria-hidden="true"><ImagePlus :size="22" /></span>
      <span class="x-ref-slot-hint">{{ hint }}</span>
    </template>
    <span v-else class="x-ref-slot-check" aria-hidden="true"><Check :size="13" stroke-width="3" /></span>
    <span class="x-ref-slot-label">{{ label }}</span>
    <span v-if="filled && name" class="x-ref-slot-name">{{ name }}</span>
  </button>
</template>

<style scoped>
.x-ref-slot {
  position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 4px; width: 100%; aspect-ratio: 16 / 10; min-height: 76px; overflow: hidden;
  border: 1.5px dashed var(--x-border-strong); border-radius: var(--x-radius-lg, 14px);
  background: rgba(255,255,255,.03); color: var(--x-text-2); cursor: pointer; text-align: center;
  transition: border-color .15s, background .15s;
}
.x-ref-slot:hover { border-color: var(--x-brand); color: var(--x-brand); background: color-mix(in srgb, var(--x-brand) 6%, transparent); }
.x-ref-slot:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--x-brand); }
.x-ref-slot--over { border-color: var(--x-brand); border-style: solid; background: color-mix(in srgb, var(--x-brand) 12%, transparent); }
.x-ref-slot--filled { border-style: solid; border-color: var(--x-border); padding: 0; }
.x-ref-slot-img, .x-ref-slot-demo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.x-ref-slot-demo { background: linear-gradient(135deg, #2b3a4a 0%, #4a5d3a 55%, #8a6d3b 100%); }
.x-ref-slot-plus { display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 999px; border: 1.5px dashed currentColor; font-size: 20px; line-height: 1; }
.x-ref-slot-hint { font-size: 12px; font-weight: 700; }
.x-ref-slot-label {
  position: absolute; left: 6px; bottom: 6px; padding: 1px 6px; border-radius: 6px;
  background: rgba(0,0,0,.72); color: #fff; font-size: 11px; font-weight: 800; letter-spacing: .01em;
}
.x-ref-slot:not(.x-ref-slot--filled) .x-ref-slot-label { position: static; background: var(--x-chip, rgba(255,255,255,.08)); color: var(--x-text-2); }
.x-ref-slot-name {
  position: absolute; right: 6px; bottom: 6px; max-width: 55%; padding: 1px 6px; border-radius: 6px;
  background: rgba(0,0,0,.72); color: #fff; font-size: 11px; font-weight: 600;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.x-ref-slot-check {
  position: absolute; right: 6px; top: 6px; display: flex; align-items: center; justify-content: center;
  width: 20px; height: 20px; border-radius: 999px; background: var(--x-brand); color: #000;
}
</style>
