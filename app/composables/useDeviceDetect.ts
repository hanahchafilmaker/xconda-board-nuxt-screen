// 기기 판별 삭제 (Cha 2026-12-19): PC 정본 하나를 반응형으로 쓴다.
// 모바일·태블릿 전용 UI와 기기 판정 분기는 없다. 폭이 좁아지면 CSS가 접는다.
import type { Device } from '~/data/viewer-screens'
export function effectiveWidth(): number {
  return typeof window === 'undefined' ? 1440 : window.innerWidth
}
export function detectDevice(): Device { return 'pc' }
export const DEVICE_PICKED_KEY = 'xconda-device-picked'
export function resolveDevice(_requested: Device): Device { return 'pc' }
