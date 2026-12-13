#!/usr/bin/env node
// 접근성 검사 (npm run axe) — axe-core를 실제 브라우저에 주입해 대표 화면을 검사한다.
//
// 전제:
//   1. npm run generate 완료 (.output/public 서빙 대상)
//   2. Playwright 브라우저: visual-tests 의존성 재사용
//      (npm ci --prefix visual-tests && npx --prefix visual-tests playwright install chromium)
//      로컬 stock Chrome은 CHROME_PATH 환경변수로 지정할 수 있다.
//
// 사용:
//   npm run axe                          # critical 위반에서 실패 (기본)
//   npm run axe -- --fail-on=serious     # serious 이상에서 실패
//   npm run axe -- --fail-on=none        # 보고만
//   AXE_BASE_URL=http://localhost:3000 npm run axe   # 이미 떠 있는 서버 검사
//
// 기본 게이트가 critical인 이유: 기존 화면의 serious 이하 위반 baseline이
// 아직 정리되지 않았다. 위반 목록은 전부 출력하니, baseline을 정리한 뒤
// CI의 --fail-on을 serious로 올리는 래칫으로 쓴다.
import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)

const failOn =
  process.argv.find((a) => a.startsWith('--fail-on='))?.split('=')[1] ??
  process.env.AXE_FAIL_ON ??
  'critical'
const IMPACT_RANK = { minor: 1, moderate: 2, serious: 3, critical: 4 }
if (failOn !== 'none' && !(failOn in IMPACT_RANK)) {
  console.error(`axe: --fail-on은 critical|serious|moderate|minor|none 중 하나여야 합니다 (받음: ${failOn})`)
  process.exit(2)
}

// 대표 화면: 랜딩·스튜디오·요금제·Flex (PC) + 홈 (모바일)
const TARGETS = [
  '/service/?s=1&device=pc',
  '/service/?s=6&device=pc',
  '/service/?s=20&device=pc',
  '/service/?s=41&device=pc',
  '/service/?s=1&device=mo',
]

// ── Playwright 로드 (루트 → visual-tests 순) ─────────────────────────
function loadChromium() {
  for (const paths of [undefined, [join(root, 'visual-tests')]]) {
    try {
      const resolved = require.resolve('playwright-core', paths ? { paths } : undefined)
      return require(resolved).chromium
    } catch {
      // 다음 후보로
    }
  }
  return null
}

const chromium = loadChromium()
if (!chromium) {
  console.error(
    'axe: playwright-core를 찾지 못했습니다.\n' +
      '  npm ci --prefix visual-tests\n' +
      '  npx --prefix visual-tests playwright install chromium',
  )
  process.exit(2)
}

const axeSourcePath = join(root, 'node_modules/axe-core/axe.min.js')
if (!existsSync(axeSourcePath)) {
  console.error('axe: axe-core가 없습니다. 먼저 npm ci를 실행하세요.')
  process.exit(2)
}
const axeSource = readFileSync(axeSourcePath, 'utf8')

// ── 정적 서버 (.output/public) ───────────────────────────────────────
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
  '.zip': 'application/zip',
}

async function startServer() {
  const publicDir = join(root, '.output/public')
  if (!existsSync(join(publicDir, 'index.html'))) {
    console.error('axe: .output/public이 없습니다. 먼저 npm run generate를 실행하세요.')
    process.exit(2)
  }
  const server = createServer((req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    let filePath = normalize(join(publicDir, urlPath))
    if (!filePath.startsWith(publicDir)) {
      res.writeHead(403).end()
      return
    }
    if (!extname(filePath)) filePath = join(filePath, 'index.html')
    if (!existsSync(filePath)) {
      res.writeHead(404).end('not found')
      return
    }
    res.writeHead(200, { 'content-type': MIME[extname(filePath)] ?? 'application/octet-stream' })
    res.end(readFileSync(filePath))
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  return { server, baseUrl: `http://127.0.0.1:${server.address().port}` }
}

// ── 검사 ─────────────────────────────────────────────────────────────
const externalBase = process.env.AXE_BASE_URL
const { server, baseUrl } = externalBase
  ? { server: null, baseUrl: externalBase.replace(/\/$/, '') }
  : await startServer()

const launchOptions = { args: ['--no-sandbox'] }
if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) {
  launchOptions.executablePath = process.env.CHROME_PATH
}

let browser
try {
  browser = await chromium.launch(launchOptions)
} catch (error) {
  console.error(
    `axe: 브라우저 실행 실패 — ${error.message.split('\n')[0]}\n` +
      '  npx --prefix visual-tests playwright install chromium\n' +
      '  또는 CHROME_PATH=/path/to/chrome npm run axe',
  )
  server?.close()
  process.exit(2)
}

let worstRank = 0
const totals = { critical: 0, serious: 0, moderate: 0, minor: 0 }

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  for (const target of TARGETS) {
    await page.goto(baseUrl + target, { waitUntil: 'networkidle', timeout: 60_000 })
    await page.addStyleTag({
      content: '* { animation: none !important; transition: none !important; }',
    })
    await page.waitForTimeout(800)
    await page.addScriptTag({ content: axeSource })
    const violations = await page.evaluate(async () => {
      const result = await window.axe.run(document, { resultTypes: ['violations'] })
      return result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.length,
      }))
    })

    console.log(`\n${target} — 위반 ${violations.length}종`)
    for (const v of violations) {
      totals[v.impact] = (totals[v.impact] ?? 0) + v.nodes
      worstRank = Math.max(worstRank, IMPACT_RANK[v.impact] ?? 0)
      console.log(`  [${v.impact}] ${v.id} ×${v.nodes} — ${v.help}`)
    }
    if (!violations.length) console.log('  위반 없음')
  }
} finally {
  await browser.close()
  server?.close()
}

console.log(
  `\naxe 합계(노드 수): critical ${totals.critical} · serious ${totals.serious} · ` +
    `moderate ${totals.moderate} · minor ${totals.minor}`,
)
if (failOn !== 'none' && worstRank >= IMPACT_RANK[failOn]) {
  console.log(`axe 실패: ${failOn} 이상 위반이 있습니다.`)
  process.exit(1)
}
console.log(`axe 통과 (게이트: ${failOn})`)
