<!-- 생성 전 차감·저장 위치 한 줄 (결정표 6): 생성 버튼 바로 위에 둔다.
     화면에는 짧은 한 줄만, 세부는 (i) 말풍선 (Cha 2026-12-20). 지갑은 지금 계정을 따른다 (UX-025). -->
<script setup lang="ts">
import { computed } from 'vue'
import { useWallet } from '~/composables/useWallet'

const { isOrg } = useWallet()
const detail = computed(() => isOrg.value
  ? '조직 지갑에서 차감 · 조직 라이브러리 자동 저장 · 프로젝트 미연결 · 실패하면 자동 복구'
  : '개인 지갑에서 차감 · 개인 라이브러리 자동 저장 · 프로젝트 미연결 · 실패하면 자동 복구')
</script>

<template>
  <p class="service-deduction-line"><span>{{ isOrg ? '조직 지갑 차감' : '개인 지갑 차감' }}</span><XHint :text="detail" /></p>
</template>
