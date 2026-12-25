// 지금 쓰는 계정(개인/조직) 정본. 헤더의 계정 전환, 크레딧, 라이브러리가 같은 값을 본다.
// 라이브러리는 개인과 조직이 처음부터 따로라서(2026-12-25 Cha) 계정이 바뀌면 라이브러리도 통째로 바뀐다.
import { computed, ref } from 'vue'
import type { AccountKind } from '~/components/shell/types'

export const GUEST_KEY = 'xconda-guest'
export const WS_KEY = 'xconda-workspace'
const ACCOUNT_KEY = 'xconda-account'

export function isGuest(): boolean {
  try { return import.meta.client && sessionStorage.getItem(GUEST_KEY) === '1' } catch { return false }
}
// 워크스페이스 소속 여부 (Cha 2026-12-20): 둘러보기(비로그인)도 소속 없음이다.
// 미리보기: 주소에 ?ws=none 을 붙이면 소속 없음, ?ws=on 이면 되돌린다.
export function hasWorkspace(): boolean {
  if (isGuest()) return false
  try { return localStorage.getItem(WS_KEY) !== 'none' } catch { return true }
}

export const currentAccount = ref<AccountKind>('personal')
export function restoreAccount() {
  try { if (localStorage.getItem(ACCOUNT_KEY) === 'org') currentAccount.value = 'org' } catch { /* 무시 */ }
}
export function saveAccount(kind: AccountKind) {
  currentAccount.value = kind
  try { localStorage.setItem(ACCOUNT_KEY, kind) } catch { /* 무시 */ }
}
/** 지금 열어야 할 라이브러리. 조직 소속이 없으면 언제나 개인 라이브러리다. */
export const libraryAccount = computed<AccountKind>(() => currentAccount.value === 'org' && hasWorkspace() ? 'org' : 'personal')

// 조직에서 내 역할. 조직 관리자는 소유자 1명뿐이다(정책 결정 22·61). 워크스페이스의 권한 미리보기가 바꾼다.
export const orgRole = ref<'owner' | 'member'>('owner')
/** 새 프로젝트를 만들 수 있는가: 조직에서는 관리자(소유자)만 (2026-12-25 Cha). 복사도 새로 만드는 것이라 같다. */
export const canCreateProject = computed(() => libraryAccount.value === 'personal' || orgRole.value === 'owner')
