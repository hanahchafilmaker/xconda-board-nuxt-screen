<!-- 공통 크레딧 잔액 표기: 숫자는 app/data/wallet.ts 한 곳에서 관리한다.
     모양(칩·링크·강조)은 감싸는 요소가 정하고, 이 컴포넌트는 클래스 없는 <span>
     하나로 텍스트만 렌더해 기존 화면 모양을 바꾸지 않는다. 태그 없이 글자만
     렌더하면 SSR이 앞 글자와 한 텍스트 노드로 합쳐 hydration 불일치가 난다.
     variant: personal="개인 ✦ 잔액" · balance="✦ 잔액" · amount="잔액" -->
<script setup lang="ts">
import { computed } from 'vue'
import { CREDIT_BALANCE_LABEL, CREDIT_BALANCE_TEXT, PERSONAL_CREDIT_LABEL } from '~/data/wallet'

const props = withDefaults(defineProps<{ variant?: 'personal' | 'balance' | 'amount' }>(), { variant: 'personal' })
const label = computed(() =>
  props.variant === 'balance' ? CREDIT_BALANCE_LABEL
    : props.variant === 'amount' ? CREDIT_BALANCE_TEXT
      : PERSONAL_CREDIT_LABEL,
)
</script>

<template><span>{{ label }}</span></template>
