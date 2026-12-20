<!-- 워크스페이스 비교표 (요금 화면 공용) — 데이터는 app/data/pricing.ts ORG_COMPARE_*.
     넓은 화면은 표, 좁은 화면(<640px)은 열마다 카드로 접는다. -->
<script setup lang="ts">
import { ORG_COMPARE_COLUMNS, ORG_COMPARE_ROWS } from '~/data/pricing'
</script>

<template>
  <div class="poc">
    <table class="poc-table">
      <thead>
        <tr>
          <th scope="col"><span class="sr-only">항목</span></th>
          <th v-for="c in ORG_COMPARE_COLUMNS" :key="c.key" scope="col">{{ c.title }}<span class="poc-sub">{{ c.sub }}</span></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in ORG_COMPARE_ROWS" :key="r.label">
          <th scope="row">{{ r.label }}</th>
          <td v-for="(v, i) in r.values" :key="i">{{ v }}</td>
        </tr>
      </tbody>
    </table>
    <div class="poc-cards">
      <section v-for="(c, ci) in ORG_COMPARE_COLUMNS" :key="c.key" class="poc-card" :aria-label="c.title">
        <p class="poc-card-title">{{ c.title }}<span class="poc-sub">{{ c.sub }}</span></p>
        <div v-for="r in ORG_COMPARE_ROWS" :key="r.label" class="poc-row"><span>{{ r.label }}</span><strong>{{ r.values[ci] }}</strong></div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.poc { width: 100%; }
.poc-table { width: 100%; border-collapse: collapse; border: 1px solid var(--x-border); border-radius: 12px; overflow: hidden; background: var(--x-card); font-size: var(--x-text-xs); }
.poc-table th, .poc-table td { padding: 10px 16px; text-align: left; vertical-align: top; border-bottom: 1px solid var(--x-border); line-height: 1.5; color: var(--x-text); }
.poc-table tbody tr:last-child th, .poc-table tbody tr:last-child td { border-bottom: 0; }
.poc-table thead th { font-size: var(--x-text-sm); font-weight: 700; color: var(--x-text-strong); padding-top: 14px; }
.poc-table tbody th { font-weight: 500; color: var(--x-text-2); width: 28%; }
.poc-sub { display: block; margin-top: 2px; font-size: var(--x-text-xs); font-weight: 400; color: var(--x-text-3); }
.poc-cards { display: none; flex-direction: column; gap: 12px; }
.poc-card { border: 1px solid var(--x-border); border-radius: 12px; background: var(--x-card); padding: 16px; }
.poc-card-title { margin: 0 0 6px; font-size: var(--x-text-base); font-weight: 700; color: var(--x-text-strong); }
.poc-row { display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; border-top: 1px solid var(--x-border); font-size: var(--x-text-sm); }
.poc-row span { color: var(--x-text-2); }
.poc-row strong { text-align: right; font-weight: 600; color: var(--x-text); }
@media (max-width: 639px) {
  .poc-table { display: none; }
  .poc-cards { display: flex; }
}
</style>
