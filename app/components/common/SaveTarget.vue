<!-- 생성 화면의 저장 위치 문구. 지금 계정(개인/조직)의 라이브러리를 가리킨다 (UX-025). -->
<script setup lang="ts">
import { useWallet } from '~/composables/useWallet'

const { saveTarget } = useWallet()
</script>

<template><span>{{ saveTarget }}</span></template>
