<!-- 캐릭터 시트 템플릿 (공통, Cha 2026-12-16 확정).
     무조건 이 형태: 회색 배경, 정면 전신 · 후면 전신 · 얼굴 클로즈업 3패널.
     인물 준비 화면과 AI 제작 맡기기 레퍼런스 단계가 같은 미리보기를 쓴다. -->
<script setup>
import templateImg from '~/assets/character-sheet-template'

defineProps({
  caption: { type: Boolean, default: true },
  // 생성 결과를 같은 자리에 보여줄 때 쓴다. 없으면 템플릿 예시 이미지.
  image: { type: String, default: '' },
  alt: { type: String, default: '' },
})
const panels = ['정면 전신', '후면 전신', '얼굴 클로즈업']
</script>

<template>
  <figure class="x-char-sheet">
    <div class="x-char-sheet-frame">
      <img :src="image || templateImg" :alt="alt || '캐릭터 시트 템플릿 — 회색 배경, 정면 전신·후면 전신·얼굴 클로즈업 3패널'" loading="lazy" decoding="async">
      <span v-for="(label, i) in panels" :key="label" class="x-char-sheet-label" :style="{ left: `${(i * 100) / 3}%` }">{{ label }}</span>
    </div>
    <figcaption v-if="caption" class="x-char-sheet-caption">
      캐릭터 시트는 항상 이 형태로 만들어요. 회색 배경에 정면 전신 · 후면 전신 · 얼굴 클로즈업 3패널, 같은 의상으로 고정돼요.
    </figcaption>
  </figure>
</template>

<style scoped>
.x-char-sheet { margin: 0; }
.x-char-sheet-frame { position: relative; overflow: hidden; border: 1px solid var(--x-border); border-radius: var(--x-radius-lg, 14px); background: var(--x-sheet-bg); }
.x-char-sheet-frame img { display: block; width: 100%; height: auto; }
.x-char-sheet-label { position: absolute; bottom: 8px; transform: translateX(8px); padding: var(--x-space-2) var(--x-space-8); border-radius: var(--x-radius-pill); background: rgba(0,0,0,.62); color: var(--x-white); font-size: var(--x-text-xs); font-weight: 700; white-space: nowrap; }
.x-char-sheet-caption { margin-top: 8px; font-size: var(--x-text-xs); line-height: 1.6; color: var(--x-text-3); }
</style>
