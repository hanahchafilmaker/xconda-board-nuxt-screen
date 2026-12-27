<!-- 견적 아래 한 줄: 달러 어림값(영어 화면) + 생성하고 나면 남는 잔액. 달러가 잔액 값으로 읽히지 않게 앞에 둔다.
     잔액보다 비싸면 그리지 않는다(부족 안내는 화면이 따로 한다). -->
<script setup lang="ts">
import { computed } from 'vue'
import { usdApprox } from '~/data/usd'
import { useWallet } from '~/composables/useWallet'

const props = defineProps<{ credits: number | null, balance?: number }>()
const { balance: walletBalance } = useWallet()
const after = computed(() => props.credits == null ? -1 : (props.balance ?? walletBalance.value) - props.credits)
</script>

<template>
  <p v-if="credits != null && after >= 0" class="x-cost-after m-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-2)" data-cost-after>
    <span class="x-usd" translate="no">Cost: {{ usdApprox(credits) }} ·&nbsp;</span><span>{{ `생성 후 잔액 ${after.toLocaleString()} 크레딧` }}</span>
  </p>
</template>
