<!-- 크레딧 옆 달러 어림값. 영어 화면에서만 보인다(main.css .x-usd). -->
<script setup lang="ts">
import { usdApprox } from '~/data/usd'

defineProps<{ credits: number }>()
</script>

<template><span class="x-usd" translate="no">&nbsp;({{ usdApprox(credits) }})</span></template>
