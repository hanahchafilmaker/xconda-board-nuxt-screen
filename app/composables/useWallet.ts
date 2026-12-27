// 지금 차감되는 지갑(개인/조직). 헤더 계정 전환(useAccount)과 같은 값을 본다.
// 견적·잔액·저장 위치 문구가 헤더 계정과 어긋나지 않게 전부 여기서 읽는다 (UX-025).
import { computed } from 'vue'
import { libraryAccount } from '~/composables/useAccount'
import { CREDIT_BALANCE, ORG_CREDIT_BALANCE } from '~/data/wallet'

export function useWallet() {
  const isOrg = computed(() => libraryAccount.value === 'org')
  const balance = computed(() => (isOrg.value ? ORG_CREDIT_BALANCE : CREDIT_BALANCE))
  const saveTarget = computed(() => (isOrg.value ? '조직 라이브러리 자동 저장 · 프로젝트 미연결' : '개인 라이브러리 자동 저장 · 프로젝트 미연결'))
  return { isOrg, balance, saveTarget }
}
