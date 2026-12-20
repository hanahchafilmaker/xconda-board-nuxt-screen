<!-- 자주 묻는 것 (공용): 데이터는 app/data/pricing.ts PRICING_FAQ 한 곳에서 온다.
     네이티브 <details>라 클릭·키보드(Enter/Space)로 열고 닫히고, 첫 질문만 펼쳐 둔다. -->
<script setup lang="ts">
import { PRICING_FAQ } from '~/data/pricing'

withDefaults(defineProps<{ items?: { q: string, a: string }[], title?: string }>(), {
  items: () => PRICING_FAQ,
  title: '자주 묻는 것',
})
const uid = useId()
</script>

<template>
  <section class="x-faq" :aria-labelledby="`${uid}-h`">
    <h2 :id="`${uid}-h`" class="x-h2 m-0">{{ title }}</h2>
    <div class="x-faq-list">
      <details v-for="(it, i) in items" :key="it.q" class="x-faq-item" :open="i === 0">
        <summary class="x-faq-q tree-summary">{{ it.q }}</summary>
        <p class="x-faq-a">{{ it.a }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.x-faq { width: 100%; max-width: 860px; }
.x-faq-list { margin-top: 12px; border-top: 1px solid var(--x-border); }
.x-faq-item { border-bottom: 1px solid var(--x-border); }
.x-faq-q {
  min-height: 44px; padding: 10px 2px; cursor: pointer; list-style: none;
  font-size: var(--x-text-sm); font-weight: 600; line-height: 1.5; color: var(--x-text-strong);
}
.x-faq-q::-webkit-details-marker { display: none; }
.x-faq-q:hover { color: var(--x-text); }
.x-faq-q:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 2px; border-radius: 4px; }
.x-faq-a {
  margin: 0; padding: 0 2px 14px 13px;
  font-size: var(--x-text-sm); line-height: 1.7; color: var(--x-text-2);
}
</style>
