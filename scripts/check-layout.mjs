#!/usr/bin/env node
// 화면 위치 검사 (npm run check:layout) — 모든 화면(s=1~SCREEN_COUNT)과 셸 전체 화면 창을
// 실제 브라우저로 열어 "제목이 어디에 놓이는지"를 잰다. 규칙: doc/ui-layout-guide.md
//
//   일반 페이지(.x-page)      PC: 제목 왼쪽 = 가운데 1120 틀 + 좌우 40, 틀 위에서 48 / 모바일: 16, 24
//   사이드바 옆(.x-page-side) PC: 틀 왼쪽 + 40, 위 48                         / 모바일: 16, 24
//   작업 도구(.x-page-tool)   PC: 왼쪽 24, 위 24                               / 모바일: 16, 24
//   셸 전체 화면 창            = 일반 페이지
//   제목 32/800(모바일 26) · 눈썹 12/700 · 부제 15/400
//
// 보이는 화면 제목(h1.x-h1)이 위 틀 밖에 있으면 실패한다. 히어로(x-display) 화면은 제외.
// 전제: npm run generate 완료, Playwright(chromium) 설치 (scripts/axe.mjs와 같다).
import { createReadStream, existsSync, readFileSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const COUNT = Number(readFileSync(join(root, 'app/data/viewer-screens.ts'), 'utf8').match(/SCREEN_COUNT = (\d+)/)?.[1])

function loadChromium() {
  for (const paths of [undefined, [join(root, 'visual-tests')]]) {
    try { return require(require.resolve('playwright-core', paths ? { paths } : undefined)).chromium } catch {}
  }
  try { return require('playwright').chromium } catch { return null }
}
const chromium = loadChromium()
if (!chromium) { console.error('check-layout: playwright를 찾지 못했습니다 (scripts/axe.mjs 전제와 같음)'); process.exit(2) }

const publicDir = join(root, '.output/public')
if (!existsSync(join(publicDir, 'index.html'))) { console.error('check-layout: 먼저 npm run generate'); process.exit(2) }
const server = createServer((req, res) => {
  let p = normalize(join(publicDir, decodeURIComponent(new URL(req.url, 'http://x').pathname)))
  if (!p.startsWith(publicDir)) return res.writeHead(403).end()
  if (!extname(p)) p = join(p, 'index.html')
  if (!existsSync(p) || ['.mp4', '.webm', '.mp3'].includes(extname(p))) return res.writeHead(existsSync(p) ? 204 : 404).end()
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' }
  res.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' })
  createReadStream(p).pipe(res)
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = `http://127.0.0.1:${server.address().port}`

const launch = { args: ['--no-sandbox'] }
if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) launch.executablePath = process.env.CHROME_PATH
else if (existsSync('/opt/pw-browsers/chromium')) {
  const dir = readdirSync('/opt/pw-browsers').find((d) => d.startsWith('chromium-'))
  if (dir) launch.executablePath = join('/opt/pw-browsers', dir, 'chrome-linux/chrome')
  if (launch.executablePath && !existsSync(launch.executablePath)) delete launch.executablePath
}
void homedir
const browser = await chromium.launch(launch)

// 브라우저 안에서 잰다
function measure() {
  const inner = document.querySelector('.service-shell-screen-inner')
  const root = inner || document.querySelector('section.screen')
  if (!root) return { none: true }
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
  const h = [...root.querySelectorAll(inner ? ':scope > h2' : 'h1.x-h1')].find((e) => vis(e) && !e.classList.contains('service-sr-only'))
  if (!h) return { none: true }
  const frame = h.closest('.x-page, .x-page-side, .x-page-tool, .service-shell-screen-inner')
  const fs = (e) => { if (!e) return null; const c = getComputedStyle(e); return `${parseFloat(c.fontSize)}/${c.fontWeight}` }
  const head = h.closest('.x-page-head')
  const r = h.getBoundingClientRect()
  if (!frame) return { kind: 'NONE', text: h.textContent.trim().slice(0, 20) }
  const fr = frame.getBoundingClientRect()
  const top = (head && frame.contains(head) ? head : h).getBoundingClientRect().top - fr.top
  const kind = frame.classList.contains('x-page-side') ? 'side' : frame.classList.contains('x-page-tool') ? 'tool' : 'page'
  return {
    kind, text: h.textContent.trim().slice(0, 20), left: Math.round(r.left - fr.left), absLeft: Math.round(r.left),
    frameW: Math.round(fr.width), top: Math.round(top), title: fs(h),
    eyebrow: fs(head?.querySelector(':scope > .x-eyebrow')), sub: fs(head?.querySelector(':scope > .x-subtitle') || (inner && inner.querySelector('.service-shell-screen-desc'))),
  }
}

const problems = []
for (const [w, h, mo] of [[1440, 900, false], [390, 844, true]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } })
  const want = (kind) => mo ? { left: 16, top: 24 } : kind === 'tool' ? { left: 24, top: 24 } : { left: 40, top: 48 }
  const check = (label, m) => {
    if (!m || m.none) return
    if (m.kind === 'NONE') { problems.push(`${w}px ${label} "${m.text}": 제목이 .x-page/.x-page-side/.x-page-tool 틀 밖에 있음`); return }
    const t = want(m.kind)
    if (Math.abs(m.left - t.left) > 1) problems.push(`${w}px ${label} "${m.text}": 제목 왼쪽 ${m.left} (기준 ${t.left})`)
    if (Math.abs(m.top - t.top) > 1) problems.push(`${w}px ${label} "${m.text}": 제목 위 여백 ${m.top} (기준 ${t.top})`)
    if (!mo && m.kind === 'page' && m.frameW > 1200) problems.push(`${w}px ${label} "${m.text}": 틀 폭 ${m.frameW} (최대 1200)`)
    const title = mo ? '26/800' : '32/800'
    if (m.title !== title) problems.push(`${w}px ${label} "${m.text}": 제목 ${m.title} (기준 ${title})`)
    if (m.eyebrow && m.eyebrow !== '12/700') problems.push(`${w}px ${label}: 눈썹 ${m.eyebrow} (기준 12/700)`)
    if (m.sub && m.sub !== '15/400') problems.push(`${w}px ${label}: 부제 ${m.sub} (기준 15/400)`)
  }
  for (let n = 1; n <= COUNT; n++) {
    await page.goto(`${base}/service/?s=${n}&device=pc`, { waitUntil: 'load' })
    await page.waitForTimeout(900)
    check(`s${n}`, await page.evaluate(measure))
  }
  // 셸 전체 화면 창: 이미지 도구(s12)
  await page.goto(`${base}/service/?s=12&device=pc`); await page.waitForTimeout(900)
  check('창(이미지 도구)', await page.evaluate(measure))
  await page.close()
}
await browser.close()
server.close()

if (problems.length) {
  console.error(`화면 위치 검사 실패 ${problems.length}건 (doc/ui-layout-guide.md):\n  ` + problems.join('\n  '))
  process.exit(1)
}
console.log(`화면 위치 검사 통과: ${COUNT}개 화면 × PC·모바일`)
