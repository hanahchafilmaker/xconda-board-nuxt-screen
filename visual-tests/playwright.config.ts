// Playwright 스크린샷 비교: /service 대표 화면 × 기기 3종
// 실행: npx playwright test --update-snapshots  (기준선 생성/갱신)
//       npx playwright test                     (비교)
// 전제: 본체 npx nuxt generate 완료 (.output/public 서빙)
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  snapshotDir: './baseline-pages',
  outputDir: './test-results',
  timeout: 60_000,
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.001,
      animations: 'disabled',
    },
  },
  use: {
    baseURL: 'http://localhost:3100',
    // 로컬 stock Chrome 사용 (브라우저 다운로드 생략). CI에서는 제거 가능
    launchOptions: {
      executablePath: process.env.CHROME_PATH || '/home/hatch/.cache/stock-chrome/chrome-linux/chrome',
      args: ['--no-sandbox'],
    },
  },
  webServer: {
    command: 'python3 -m http.server 3100 --directory ../.output/public',
    url: 'http://localhost:3100/service/',
    reuseExistingServer: true,
    timeout: 30_000,
  },
  projects: [
    { name: 'pc', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'ta', use: { viewport: { width: 834, height: 1112 } } },
    { name: 'mo', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
})
