// 기기 판별 — service.vue에서 분리 (2026-12-13 고도화 ①).
import type { Device } from '~/data/viewer-screens'

// Safari 페이지 줌(aA)은 innerWidth를 흔들 수 있어, 기기 화면 너비와 함께 본다.
// 폰(screen.width ≤480)은 줌 상태와 무관하게 모바일로 잡힌다.
export function effectiveWidth(): number {
  const screenW = window.screen?.width || window.innerWidth
  return Math.min(window.innerWidth, screenW)
}
export function detectDevice(): Device {
  const w = effectiveWidth()
  // 태블릿 전용 화면은 없앴다 (Cha 2026-12-18): 481 이상은 PC 화면을 쓴다.
  return w >= 481 ? 'pc' : 'mo'
}

// 폰에서 ?device=pc 링크를 열면 PC 레이아웃이 축소돼 보인다. 기기 전환기로
// 직접 고른 경우(sessionStorage 표시)가 아니면, 폰 너비에서는 모바일로 강제한다.
export const DEVICE_PICKED_KEY = 'xconda-device-picked'
export function resolveDevice(requested: Device): Device {
  if (requested === 'ta') requested = 'pc' // 옛 태블릿 주소는 PC로
  if (typeof window === 'undefined') return requested
  if (effectiveWidth() <= 480 && requested !== 'mo') {
    try {
      if (sessionStorage.getItem(DEVICE_PICKED_KEY) === requested) return requested
    } catch { /* 저장소 차단 시 모바일 우선 */ }
    return 'mo'
  }
  return requested
}
