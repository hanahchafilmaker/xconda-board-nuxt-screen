// Lost Pixel: Storybook 카탈로그 스토리 기준선 캡처
// 실행: npx lost-pixel update   (기준선 생성/갱신)
//       npx lost-pixel          (비교, 차이 있으면 실패)
// 전제: catalog/storybook-static 빌드 존재 (catalog에서 npm run build-storybook)
import type { CustomProjectConfig } from 'lost-pixel'

export const config: CustomProjectConfig = {
  storybookShots: {
    storybookUrl: '../catalog/storybook-static',
  },
  imagePathBaseline: './baseline-storybook',
  imagePathCurrent: './current-storybook',
  imagePathDifference: './difference-storybook',
  generateOnly: false,
  failOnDifference: true,
  threshold: 0.001,
  waitBeforeScreenshot: 1000,
  browser: 'chromium',
  // 애니메이션·전환으로 인한 거짓 차이 방지
  beforeScreenshot: async (page) => {
    await page.addStyleTag({
      content: '* { animation: none !important; transition: none !important; }',
    })
  },
}
