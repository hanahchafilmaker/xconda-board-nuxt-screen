<!-- 관리자 표: 카드(XCard p-0) 안에 가로 스크롤 표. 글자는 .x-table / .x-table-head.
     셀 내용을 바꿔야 하는 열은 #cell 슬롯으로 그린다. -->
<script setup lang="ts">
import XCard from '~/components/common/XCard.vue'

defineProps<{
  columns: string[]
  rows: (string | number)[][]
  /** 표 이름 (스크린리더용 caption) */
  caption: string
}>()
</script>

<template>
  <XCard class="p-0 admin-table-card">
    <div class="admin-table-scroll">
      <table class="x-table admin-table">
        <caption class="sr-only">{{ caption }}</caption>
        <thead>
          <tr>
            <th v-for="col in columns" :key="col" scope="col" class="x-table-head">{{ col }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, r) in rows" :key="r">
            <td v-for="(cell, c) in row" :key="c">
              <slot name="cell" :value="cell" :row="r" :col="c">{{ cell }}</slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </XCard>
</template>

<style scoped>
.admin-table-card { overflow: hidden; }
.admin-table-scroll { overflow-x: auto; }
.admin-table { width: 100%; border-collapse: collapse; }
.admin-table th,
.admin-table td { padding: var(--x-space-12) var(--x-space-16); text-align: left; white-space: nowrap; border-bottom: 1px solid var(--x-border); }
.admin-table th { background: var(--x-elevated); color: var(--x-text-2); }
.admin-table tbody tr:last-child td { border-bottom: 0; }
</style>
