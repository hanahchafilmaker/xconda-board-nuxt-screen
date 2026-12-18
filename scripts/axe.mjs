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
//   npm run axe                                  # critical 위반에서 실패 (기본)
//   npm run axe -- --fail-on=serious             # serious 이상에서 실패
//   npm run axe -- --fail-on=none                # 보고만
//   npm run axe -- --json=axe-report.json        # 화면·노드 상세 JSON 저장
//   npm run axe -- --only=home,workspace         # 일부 화면만 검사
//   AXE_BASE_URL=http://localhost:3000 npm run axe
//   AXE_PUBLIC_DIR=/path/to/.output/public npm run axe
//
// 기본 게이트가 critical인 이유: 기존 화면의 serious 이하 위반 baseline이
// 아직 정리되지 않았다. 위반은 심각도 순으로 전부 출력하니, baseline을
// 정리한 뒤 CI의 --fail-on을 serious로 올리는 래칫으로 쓴다.
// 사람이 보는 점검은 docs/ux-checklist.md를 함께 쓴다.
import { createReadStream, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)

const argValue = (name) =>
  process.argv.find((a) => a.startsWith(`${name}=`))?.slice(name.length + 1)
const failOn = argValue('--fail-on') ?? process.env.AXE_FAIL_ON ?? 'critical'
const jsonPath = argValue('--json') ?? process.env.AXE_JSON ?? null
const only = (argValue('--only') ?? process.env.AXE_ONLY ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
const IMPACT_RANK = { minor: 1, moderate: 2, serious: 3, critical: 4 }
if (failOn !== 'none' && !(failOn in IMPACT_RANK)) {
  console.error(`axe: --fail-on은 critical|serious|moderate|minor|none 중 하나여야 합니다 (받음: ${failOn})`)
  process.exit(2)
}

// 대표 화면: 홈 + 스튜디오 6화면(IA v0.9) + 라이브러리·프로젝트·커뮤니티·
// 요금·워크스페이스·가이드·MCP (PC) + 홈 (모바일).
// 스토리보드는 Flex를 기본으로 검사하고 Blocking 모드도 따로 본다.
const ALL_TARGETS = [
  { id: 'home', label: '홈', path: '/service/?s=1&device=pc' },
  { id: 'studio-sheet', label: '스튜디오 · 이미지 준비 시트', path: '/service/?s=7&device=pc&mode=character' },
  { id: 'studio-image-create', label: '스튜디오 · 이미지 제작', path: '/service/?s=10&device=pc&mode=generate' },
  { id: 'studio-image-polish', label: '스튜디오 · 이미지 다듬기', path: '/service/?s=12&device=pc&mode=face-swap' },
  { id: 'studio-board', label: '스튜디오 · 영상 준비 스토리보드(Flex)', path: '/service/?s=41&device=pc&mode=flex' },
  { id: 'studio-blocking', label: '스튜디오 · 영상 준비 스토리보드(Blocking)', path: '/service/?s=42&device=pc&mode=blocking' },
  { id: 'studio-video', label: '스튜디오 · 영상 제작', path: '/service/?s=13&device=pc&mode=general' },
  { id: 'studio-post', label: '스튜디오 · 영상 다듬기', path: '/service/?s=16&device=pc&mode=cine-grade' },
  { id: 'library', label: '라이브러리', path: '/service/?s=19&device=pc' },
  { id: 'project', label: '프로젝트', path: '/service/?s=18&device=pc' },
  { id: 'community', label: '커뮤니티', path: '/service/?s=22&device=pc' },
  { id: 'pricing', label: '요금', path: '/service/?s=20&device=pc' },
  { id: 'workspace', label: '워크스페이스', path: '/service/?s=45&device=pc' },
  { id: 'guide', label: '가이드', path: '/service/?s=24&device=pc' },
  { id: 'mcp', label: 'MCP', path: '/service/?s=43&device=pc' },
  { id: 'home-mobile', label: '홈 · 모바일', path: '/service/?s=1&device=mo', viewport: { width: 390, height: 844 } },
]
const TARGETS = only.length
  ? ALL_TARGETS.filter((t) => only.includes(t.id))
  : ALL_TARGETS
if (!TARGETS.length) {
  console.error(`axe: --only에 맞는 화면이 없습니다. 가능한 id: ${ALL_TARGETS.map((t) => t.id).join(', ')}`)
  process.exit(2)
}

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
const axeVersion = JSON.parse(
  readFileSync(join(root, 'node_modules/axe-core/package.json'), 'utf8'),
).version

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
  const publicDir = process.env.AXE_PUBLIC_DIR
    ? resolve(process.env.AXE_PUBLIC_DIR)
    : join(root, '.output/public')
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
    // 동영상·오디오는 접근성 검사에 필요 없고, 통째로 읽으면 서버가 막힌다.
    if (['.mp4', '.webm', '.mp3'].includes(extname(filePath))) {
      res.writeHead(204).end()
      return
    }
    res.writeHead(200, { 'content-type': MIME[extname(filePath)] ?? 'application/octet-stream' })
    createReadStream(filePath).pipe(res)
  })
  await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen))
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
} else {
  // playwright-core 버전과 브라우저 빌드가 어긋나면 설치된 headless shell을 쓴다.
  const cacheDir = join(homedir(), '.cache/ms-playwright')
  const candidates = existsSync(cacheDir)
    ? readdirSync(cacheDir)
        .sort()
        .reverse()
        .flatMap((name) => [
          join(cacheDir, name, 'chrome-headless-shell-linux64/chrome-headless-shell'),
          join(cacheDir, name, 'chrome-linux/chrome'),
        ])
        .filter((p) => existsSync(p))
    : []
  if (candidates[0]) launchOptions.executablePath = candidates[0]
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
const report = {
  tool: 'axe-core',
  axeVersion,
  generatedAt: new Date().toISOString(),
  baseUrl,
  failOn,
  targets: [],
  totals,
}

try {
  for (const target of TARGETS) {
    const page = await browser.newPage({
      viewport: target.viewport ?? { width: 1440, height: 900 },
    })
    try {
      console.log(`\n검사 중: ${target.label} (${target.path})`)
      await page.route('**/*', (route) =>
        ['media', 'font'].includes(route.request().resourceType())
          ? route.abort()
          : route.continue(),
      )
      await page.goto(baseUrl + target.path, { waitUntil: 'domcontentloaded', timeout: 60_000 })
      await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {})
      await page.addStyleTag({
        content: '* { animation: none !important; transition: none !important; }',
      })
      await page.waitForTimeout(800)
      await page.addScriptTag({ content: axeSource })
      const violations = await page.evaluate(async () => {
        const result = await window.axe.run(document, {
          resultTypes: ['violations'],
          iframes: false,
          preload: false,
        })
        return result.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          helpUrl: v.helpUrl,
          tags: v.tags,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            html: n.html?.slice(0, 500),
            failureSummary: n.failureSummary,
          })),
        }))
      })
      violations.sort(
        (a, b) =>
          (IMPACT_RANK[b.impact] ?? 0) - (IMPACT_RANK[a.impact] ?? 0) ||
          b.nodes.length - a.nodes.length ||
          a.id.localeCompare(b.id),
      )

      const byImpact = { critical: 0, serious: 0, moderate: 0, minor: 0 }
      for (const v of violations) {
        byImpact[v.impact] = (byImpact[v.impact] ?? 0) + v.nodes.length
        totals[v.impact] = (totals[v.impact] ?? 0) + v.nodes.length
        worstRank = Math.max(worstRank, IMPACT_RANK[v.impact] ?? 0)
      }
      const nodeCount = violations.reduce((sum, v) => sum + v.nodes.length, 0)
      report.targets.push({ ...target, url: baseUrl + target.path, byImpact, violations })

      console.log(
        `\n${target.label} (${target.path}) — 위반 ${violations.length}종 · 노드 ${nodeCount}개` +
          ` [critical ${byImpact.critical} · serious ${byImpact.serious} · moderate ${byImpact.moderate} · minor ${byImpact.minor}]`,
      )
      for (const v of violations) {
        console.log(`  [${v.impact}] ${v.id} ×${v.nodes.length} — ${v.help}`)
        for (const node of v.nodes.slice(0, 3)) {
          console.log(`      ${JSON.stringify(node.target)} ${node.html ?? ''}`)
        }
        if (v.nodes.length > 3) console.log(`      … 외 ${v.nodes.length - 3}개`)
      }
      if (!violations.length) console.log('  위반 없음')
    } finally {
      await page.close()
    }
  }
} finally {
  await browser.close()
  server?.close()
}

console.log(
  `\naxe 합계(노드 수): critical ${totals.critical} · serious ${totals.serious} · ` +
    `moderate ${totals.moderate} · minor ${totals.minor}`,
)
if (jsonPath) {
  const out = resolve(root, jsonPath)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`)
  console.log(`axe JSON 저장: ${out}`)
}
if (failOn !== 'none' && worstRank >= IMPACT_RANK[failOn]) {
  console.log(`axe 실패: ${failOn} 이상 위반이 있습니다.`)
  process.exit(1)
}
console.log(`axe 통과 (게이트: ${failOn})`)
