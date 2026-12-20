<script setup lang="ts">
// 관리자 화면 (/admin) — 목업. 본체 /service와 분리된 단독 페이지.
import AdminConsole from '~/components/admin/AdminConsole.vue'

useHead({ title: 'Xconda 관리자', meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <AdminConsole />
</template>
