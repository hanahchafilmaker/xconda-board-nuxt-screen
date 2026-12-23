<!-- 참조 이미지 썸네일 칸 (공통). 빈 칸은 점선·+·@Image 이름으로
     "이미지 넣는 곳"으로 보이게 하고, 넣으면 썸네일이 칸을 채운다.
     src가 없으면 눌러서 채워진 형태를 미리 볼 수 있다(목업). -->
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
const filled = computed(() => Boolean(props.src) || demoFilled.value)
function onClick(e) {
  if (!props.src) demoFilled.value = !demoFilled.value
  emit('click', e)
}
</script>

<template>
  <button
    type="button"
    class="x-ref-slot"
    :class="{ 'x-ref-slot--filled': filled }"
    :aria-label="filled ? `${label} ${name || '넣은 이미지'}` : `${hint} ${label} 빈 칸, 눌러서 이미지 넣기`"
    @click="onClick"
  >
    <img v-if="src" :src="src" :alt="name || label" class="x-ref-slot-img" loading="lazy" decoding="async">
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
.x-ref-slot--filled { border-style: solid; border-color: var(--x-border); padding: 0; }
.x-ref-slot-img, .x-ref-slot-demo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.x-ref-slot-demo { background: linear-gradient(135deg, var(--x-demo-1) 0%, var(--x-demo-2) 55%, var(--x-demo-3) 100%); }
.x-ref-slot-plus { display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: var(--x-radius-pill); border: 1.5px dashed currentColor; font-size: var(--x-text-xl); line-height: 1; }
.x-ref-slot-hint { font-size: var(--x-text-xs); font-weight: 700; }
.x-ref-slot-label {
  position: absolute; left: 6px; bottom: 6px; padding: 1px 6px; border-radius: var(--x-radius-sm);
  background: rgba(0,0,0,.72); color: var(--x-white); font-size: var(--x-text-xs); font-weight: 800; letter-spacing: .01em;
}
.x-ref-slot:not(.x-ref-slot--filled) .x-ref-slot-label { position: static; background: var(--x-chip, rgba(255,255,255,.08)); color: var(--x-text-2); }
.x-ref-slot-name {
  position: absolute; right: 6px; bottom: 6px; max-width: 55%; padding: 1px 6px; border-radius: var(--x-radius-sm);
  background: rgba(0,0,0,.72); color: var(--x-white); font-size: var(--x-text-xs); font-weight: 600;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.x-ref-slot-check {
  position: absolute; right: 6px; top: 6px; display: flex; align-items: center; justify-content: center;
  width: 20px; height: 20px; border-radius: var(--x-radius-pill); background: var(--x-brand); color: var(--x-on-brand);
}
</style>
