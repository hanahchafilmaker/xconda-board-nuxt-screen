import { test, expect } from '@playwright/test'

// 대표 화면: 랜딩·홈·스튜디오·이미지·영상·프로젝트·요금제·가이드·Flex·Blocking·MCP·워크스페이스
// 기기별 번호가 다른 화면은 기기 프로젝트 이름으로 분기한다.
const screens: Record<string, { n: number; name: string }[]> = {
  pc: [
    { n: 1, name: 'landing' }, { n: 3, name: 'home' }, { n: 6, name: 'studio' },
    { n: 10, name: 'image-gen' }, { n: 13, name: 'video-gen' }, { n: 18, name: 'project' },
    { n: 20, name: 'pricing' }, { n: 24, name: 'guide' }, { n: 41, name: 'flex' },
    { n: 42, name: 'blocking' }, { n: 43, name: 'mcp' }, { n: 45, name: 'workspace' },
  ],
  ta: [
    { n: 1, name: 'landing' }, { n: 3, name: 'home' }, { n: 6, name: 'studio' },
    { n: 10, name: 'image-gen' }, { n: 13, name: 'video-gen' }, { n: 18, name: 'project' },
    { n: 20, name: 'pricing' }, { n: 24, name: 'guide' }, { n: 41, name: 'flex' },
    { n: 42, name: 'blocking' }, { n: 43, name: 'mcp' }, { n: 45, name: 'workspace' },
  ],
  mo: [
    { n: 1, name: 'landing' }, { n: 3, name: 'studio' }, { n: 5, name: 'image-gen' },
    { n: 6, name: 'video-gen' }, { n: 11, name: 'project' }, { n: 12, name: 'pricing' },
    { n: 20, name: 'guide' }, { n: 41, name: 'flex' }, { n: 42, name: 'blocking' },
    { n: 43, name: 'mcp' }, { n: 45, name: 'workspace' },
  ],
}

for (const [device, list] of Object.entries(screens)) {
  test.describe(device, () => {
    for (const s of list) {
      test(`${device}-${String(s.n).padStart(2, '0')}-${s.name}`, async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== device, '기기 프로젝트 전용')
        // 스튜디오 온보딩 투어는 진입 900ms 뒤 자동으로 뜬다(plugins/studio-tour.client.ts).
        // 캡처 시점과 겹치면 실행마다 화면이 달라지므로 '본 적 있음'으로 막는다.
        await page.addInitScript(() => {
          try { localStorage.setItem('xconda-studio-tour-seen', '1') } catch {}
        })
        await page.goto(`/service/?s=${s.n}&device=${device}`)
        await page.waitForLoadState('networkidle')
        await page.addStyleTag({
          content: '* { animation: none !important; transition: none !important; }',
        })
        await page.waitForTimeout(800)
        await expect(page).toHaveScreenshot(`${device}-${String(s.n).padStart(2, '0')}-${s.name}.png`)
      })
    }
  })
}
