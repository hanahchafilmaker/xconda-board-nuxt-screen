<!-- 이미지 생성 안의 시트 탭 (공통, Cha 2026-12-16).
     이미지 도구 메뉴 삭제, 캐릭터 시트·배경 시트는 이미지 생성 안에 둔다. -->
<script setup>
import { ref } from 'vue'
const tab = ref('image')
const tabs = [
  { id: 'image', label: '이미지 생성' },
  { id: 'character', label: '캐릭터 시트' },
  { id: 'background', label: '배경 시트' },
]
</script>

<template>
  <div class="x-sheet-tabs">
    <div class="x-sheet-tabbar" role="tablist" aria-label="이미지 생성 종류">
      <button
        v-for="t in tabs" :key="t.id" type="button" role="tab"
        :aria-selected="tab === t.id" :class="{ on: tab === t.id }"
        @click="tab = t.id"
      >{{ t.label }}</button>
    </div>

    <section v-if="tab === 'character'" class="x-sheet-panel">
      <h2>캐릭터 시트</h2>
      <p>얼굴·의상 레퍼런스를 넣으면 항상 이 템플릿으로 만들어요. 회색 배경에 정면 전신 · 후면 전신 · 얼굴 클로즈업 3패널이에요.</p>
      <XCharacterSheet class="x-sheet-preview" />
      <div class="x-sheet-actions">
        <button type="button" class="ghost">얼굴 레퍼런스 넣기</button>
        <button type="button" class="ghost">의상 레퍼런스 넣기</button>
        <button type="button" class="cta">캐릭터 시트 만들기</button>
      </div>
    </section>

    <section v-else-if="tab === 'background'" class="x-sheet-panel">
      <h2>배경 시트</h2>
      <p>도면과 분위기 레퍼런스 2종을 넣으면 공간이 여러 방향으로 담긴 배경 시트를 만들어요.</p>
      <div class="x-sheet-slots">
        <div class="x-sheet-slot"><strong>도면</strong><span>위에서 본 배치 넣기</span></div>
        <div class="x-sheet-slot"><strong>분위기</strong><span>공간 분위기 레퍼런스 넣기</span></div>
      </div>
      <div class="x-sheet-actions">
        <button type="button" class="cta">배경 시트 만들기</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.x-sheet-tabs { margin: 16px 0 4px; }
.x-sheet-tabbar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.x-sheet-tabbar button { box-sizing: border-box; flex: 0 0 auto; height: 40px; min-height: 40px; padding: 0 16px; border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); background: transparent; color: var(--x-text-2, var(--x-text)); font-size: var(--x-text-sm); line-height: 20px; font-weight: 600; white-space: nowrap; cursor: pointer; }
.x-sheet-tabbar button.on { background: var(--x-brand); border-color: var(--x-brand); color: #111; }
.x-sheet-panel { margin-top: 12px; padding: 16px; border: 1px solid var(--x-border); border-radius: var(--x-radius-lg, 14px); background: var(--x-card); }
.x-sheet-panel h2 { font-size: var(--x-text-base); font-weight: 700; }
.x-sheet-panel p { margin-top: 6px; font-size: var(--x-text-sm); line-height: 1.6; color: var(--x-text-3); }
.x-sheet-preview { margin-top: 12px; max-width: 560px; }
.x-sheet-slots { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 1fr; gap: 8px; margin-top: 12px; }
.x-sheet-slot { box-sizing: border-box; display: flex; flex-direction: column; gap: 4px; align-items: center; justify-content: center; min-height: 112px; padding: 16px; border: 1.5px dashed var(--x-border-strong, var(--x-border)); border-radius: var(--x-radius-lg, 14px); text-align: center; }
.x-sheet-slot strong { font-size: var(--x-text-sm); line-height: 20px; }
.x-sheet-slot span { font-size: var(--x-text-xs); line-height: 16px; color: var(--x-text-3); }
.x-sheet-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
.x-sheet-actions button { box-sizing: border-box; flex: 0 0 auto; height: 40px; min-height: 40px; padding: 0 16px; border-radius: var(--x-radius-md); font-size: var(--x-text-sm); line-height: 20px; font-weight: 700; white-space: nowrap; cursor: pointer; }
.x-sheet-actions .ghost { border: 1px solid var(--x-border); background: transparent; color: var(--x-text); }
.x-sheet-actions .cta { border: 1px solid var(--x-brand); background: var(--x-brand); color: #111; }
</style>
