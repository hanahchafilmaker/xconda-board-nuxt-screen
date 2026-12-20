<!-- 호버 설명 (Cha 2026-12-20): 화면에 설명 문장을 박아 두지 않고
     작은 (i) 아이콘에 올리거나 포커스하면 말풍선으로 보여 준다. -->
<script setup lang="ts">
import { Info } from '@lucide/vue'
defineProps<{ text: string, side?: 'top' | 'bottom' }>()
</script>

<template>
  <span class="x-hint" :data-side="side || 'top'">
    <button type="button" class="x-hint-btn" :aria-label="text" data-ref-nodrag @click.stop.prevent><Info :size="13" :stroke-width="2" aria-hidden="true" /></button>
    <span class="x-hint-tip" role="tooltip">{{ text }}</span>
  </span>
</template>
