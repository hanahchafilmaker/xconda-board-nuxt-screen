// 셸 밖(Storybook 카탈로그 등)에서 공통 헤더를 그대로 그릴 때 쓰는 ctx.
// 화면 이동은 해시 주소로만 하고, Q&A·체험하기·언어·지갑 패널은 열지 않는다.
// 실제 서비스 동작은 pages/service.vue의 shellCtx()가 정본이다.
import { ref } from 'vue'
import type { Lang } from '~/composables/useServiceI18n'
import { CREDIT_BALANCE_LABEL, ORG_CREDIT_LABEL } from '~/data/wallet'
import type { AccountKind, ShellCtx } from './types'

export function staticShellCtx(device: 'pc' | 'ta' | 'mo' = 'pc'): ShellCtx {
  const account = ref<AccountKind>('personal')
  const closers = new Set<() => void>()
  const prefix = device === 'mo' ? '#mo-' : device === 'ta' ? '#screen-ta-' : '#screen-'
  return {
    device,
    lang: ref<Lang>('ko'),
    account,
    t: ko => ko,
    goTo: (n) => { location.hash = `${prefix}${String(n).padStart(2, '0')}` },
    openShell: () => {},
    openLangMenu: () => {},
    openWallet: () => {},
    switchAccount: (kind) => { account.value = kind },
    hasWorkspace: () => true,
    creditLabel: kind => (kind === 'org' ? `조직 ${ORG_CREDIT_LABEL}` : `개인 ${CREDIT_BALANCE_LABEL}`),
    registerMenu: (close) => { closers.add(close); return () => { closers.delete(close) } },
    closeOtherMenus: self => closers.forEach((c) => { if (c !== self) c() }),
  }
}
