<script setup lang="ts">
// /admin → 서비스 안 어드민 화면(s=47)으로 보낸다. 어드민은 서비스 공통 헤더·푸터를 쓴다 (2026-12-20).
await navigateTo({ path: '/service', query: { s: '47', device: 'pc' } }, { replace: true })
</script>

<template>
  <div />
</template>
