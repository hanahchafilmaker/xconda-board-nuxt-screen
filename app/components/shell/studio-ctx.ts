// 스튜디오 모드 탭·작업 도구 패널이 셸(pages/service.vue)에서 받는 것.
// 셸이 provide하고, 화면 안 StudioModeBar와 OperatingToolPanel이 inject한다.
// 셸 밖(/1208 뷰어)에는 없으므로 모드 탭은 그리지 않는다.
import type { InjectionKey, Ref } from 'vue'
import type { StudioMode, StudioScreen } from '~/data/studio'

export type StudioCtx = {
  /** 지금 주소의 모드 id (?mode=) */
  mode: Ref<string | null>
  lang: Ref<string>
  t: (ko: string) => string
  select: (def: StudioScreen, mode: StudioMode) => void
}

export const STUDIO_CTX: InjectionKey<StudioCtx> = Symbol('studio-ctx')

/** 작업 도구 패널이 셸에서 받는 동작 */
export type OpToolCtx = {
  toast: (msg: string) => void
  /** 견적 확인 대화상자 → 확인하면 onConfirm */
  confirmCost: (onConfirm: () => void) => void
  generatingToast: (startMsg: string, doneMsg: string) => void
  close: () => void
}
