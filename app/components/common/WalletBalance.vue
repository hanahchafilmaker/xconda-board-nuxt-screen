<!-- 생성 화면의 "○○ 지갑 잔액 N" 한 줄. 헤더에서 조직으로 바꾸면 조직 지갑으로 같이 바뀐다 (UX-025). -->
<script setup lang="ts">
import { useWallet } from '~/composables/useWallet'

const { isOrg, balance } = useWallet()
</script>

<template>
  <span><span>{{ isOrg ? '조직 지갑 잔액' : '개인 지갑 잔액' }}</span>&nbsp;<span>{{ balance.toLocaleString('ko-KR') }}</span></span>
</template>
