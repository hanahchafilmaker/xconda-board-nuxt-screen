// 모바일 떠 있는 AI 버튼이 화면 버튼을 덮지 않는 자리를 찾는다 (UX-033).
// 지금 자리가 비어 있으면 그대로 두고, 덮고 있으면 오른쪽 → 왼쪽 가장자리를 아래에서 위로 훑는다.
const GAP = 4
const EDGE = 12
const LABEL = 34 // 버튼 아래 이름표 높이

export function findFabSpot(size: number, home: { left: number, top: number }): { left: number, top: number } | null {
  const screen = document.querySelector('.service-stage .screen')
  if (!screen) return null
  const boxes = [...screen.querySelectorAll('a[href], button, input, select, textarea, [role="button"], .x-gen-bar')]
    .filter(el => el.checkVisibility())
    .map(el => el.getBoundingClientRect())
    .filter(r => r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < innerHeight)
    // 카드 전체를 덮는 큰 링크는 어디로 가도 겹치므로 뺀다
    .filter(r => !(r.width > innerWidth * 0.7 && r.height > 160))
  const free = (left: number, top: number) => !boxes.some(r =>
    left < r.right + GAP && left + size > r.left - GAP && top < r.bottom + GAP && top + size > r.top - GAP)
  if (free(home.left, home.top)) return null
  const overlap = (left: number, top: number) => boxes.reduce((sum, r) => sum
    + Math.max(0, Math.min(left + size, r.right) - Math.max(left, r.left)) * Math.max(0, Math.min(top + size, r.bottom) - Math.max(top, r.top)), 0)
  const bottom = innerHeight - size - LABEL - EDGE
  let best = { left: home.left, top: home.top, area: overlap(home.left, home.top) }
  for (const left of [innerWidth - size - EDGE, EDGE]) {
    for (let top = bottom; top > innerHeight * 0.3; top -= 8) {
      if (free(left, top)) return { left, top }
      const area = overlap(left, top)
      if (area < best.area) best = { left, top, area }
    }
  }
  return { left: best.left, top: best.top } // 빈 자리가 없으면 가장 덜 덮는 자리
}
