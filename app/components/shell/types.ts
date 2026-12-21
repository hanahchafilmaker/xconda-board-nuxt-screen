// 서비스 셸 틀(헤더·메뉴·푸터) 컴포넌트가 셸(pages/service.vue)에서 받는 것.
// 틀 컴포넌트는 화면 이동·패널 열기 같은 셸 동작을 직접 하지 않고 이 함수들을 부른다.
import type { Ref } from 'vue'
import type { Lang } from '~/composables/useServiceI18n'
import type { StudioMode, StudioScreen } from '~/data/studio'

export type AccountKind = 'personal' | 'org'
export type StudioMenuRow = { label: string, screen: number, moScreen: number, mode: string }

export type ShellCtx = {
  device: string
  lang: Ref<Lang>
  account: Ref<AccountKind>
  t: (ko: string) => string
  goTo: (screen: number, article: null, mode?: string) => void
  openShell: (kind: 'qna' | 'trial') => void
  openLangMenu: (btn: HTMLElement) => void
  openWallet: () => void
  switchAccount: (kind: AccountKind) => void
  hasWorkspace: () => boolean
  creditLabel: (kind: AccountKind) => string
  studioMenuRows: (def: StudioScreen) => StudioMenuRow[]
  studioScreenLabel: (def: StudioScreen) => string
  studioModeLabel: (mode: StudioMode) => string
  /** 헤더 드롭다운은 한 번에 하나만: 열 때 다른 메뉴를 닫는다. 반환값으로 등록을 푼다. */
  registerMenu: (close: () => void) => () => void
  closeOtherMenus: (self: () => void) => void
}
