/**
 * Thin Vue-facing wrapper for the ported `@xconda/blocking-core` (0.3.1).
 *
 * The logic itself lives in `shared/blocking-core/` and is framework-free;
 * this composable only exposes it to Vue code. Auto-imported by Nuxt as
 * `useBlockingCore()`.
 *
 * @example
 * const core = useBlockingCore()
 * const counts = core.presetFurnitureCounts('카페, 오후. 테이블 하나와 의자 두 개.')
 */
import * as core from '#shared/blocking-core'

export type * from '#shared/blocking-core'

export function useBlockingCore() {
  return core
}

export default useBlockingCore
