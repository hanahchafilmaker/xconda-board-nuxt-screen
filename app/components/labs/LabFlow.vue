<script setup lang="ts">
// Vue Flow(@xyflow/vue) 노드 다이어그램 — 제작 워크플로우 예시.
// 이 컴포넌트 자체가 labs 페이지에서 비동기 로드되어 본체 번들에 안 실린다.
import { ref } from 'vue'
import { Background, Controls, VueFlow } from '@xyflow/vue'
import '@xyflow/vue/dist/style.css'
import '@xyflow/vue/dist/base.css'

const nodes = ref([
  { id: '1', position: { x: 0, y: 60 }, data: { label: '대본' } },
  { id: '2', position: { x: 180, y: 0 }, data: { label: '플렉스보드 컷' } },
  { id: '3', position: { x: 180, y: 120 }, data: { label: '레퍼런스 이미지' } },
  { id: '4', position: { x: 380, y: 60 }, data: { label: '영상 생성' } },
  { id: '5', position: { x: 560, y: 60 }, data: { label: '다듬기·다운로드' } },
])
const edges = ref([
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e1-3', source: '1', target: '3' },
  { id: 'e2-4', source: '2', target: '4' },
  { id: 'e3-4', source: '3', target: '4' },
  { id: 'e4-5', source: '4', target: '5' },
])
</script>

<template>
  <div style="height: 260px" class="overflow-hidden rounded-xl border border-white/10">
    <VueFlow v-model:nodes="nodes" v-model:edges="edges" fit-view-on-init>
      <Background />
      <Controls />
    </VueFlow>
  </div>
</template>
