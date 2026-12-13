// 기준선 캡처 (Playwright 실행 불가 환경용 폴백): stock Chrome CDP로 대표 화면 캡처
// 사용: node capture-baseline.mjs [출력폴더]   기본 baseline-pages-cdp
import { spawn } from 'node:child_process'
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const outDir = process.argv[2] || new URL('./baseline-pages-cdp', import.meta.url).pathname
fs.mkdirSync(outDir, { recursive: true })
const PORT = 9271
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const get = (p) => new Promise((res, rej) => http.get({ host: '127.0.0.1', port: PORT, path: p }, (r) => { let d = ''; r.on('data', (c) => (d += c)); r.on('end', () => res(JSON.parse(d))) }).on('error', rej))

const server = spawn('python3', ['-m', 'http.server', '3100', '--directory', new URL('../.output/public', import.meta.url).pathname], { stdio: 'ignore' })
const chrome = spawn('/home/hatch/.cache/stock-chrome/chrome-linux/chrome',
  ['--headless=new', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${PORT}`, '--window-size=1440,900', '--user-data-dir=/tmp/chrome-visual-baseline'], { stdio: 'ignore' })
await sleep(5000)
const targets = await get('/json/list')
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl)
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })
let id = 0; const pending = new Map()
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) } }
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
const evalJs = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result?.result?.value
await send('Page.enable')

const devices = {
  pc: { width: 1440, height: 900, mobile: false, screens: [1, 3, 6, 10, 13, 18, 20, 24, 41, 42, 43, 45] },
  ta: { width: 834, height: 1112, mobile: false, screens: [1, 3, 6, 10, 13, 18, 20, 24, 41, 42, 43, 45] },
  mo: { width: 390, height: 844, mobile: true, screens: [1, 3, 5, 6, 11, 12, 20, 41, 42, 43, 45] },
}
const manifest = {}
for (const [dev, cfg] of Object.entries(devices)) {
  await send('Emulation.setDeviceMetricsOverride', { width: cfg.width, height: cfg.height, deviceScaleFactor: 1, mobile: cfg.mobile })
  for (const n of cfg.screens) {
    await send('Page.navigate', { url: `http://localhost:3100/service/?s=${n}&device=${dev}` })
    await sleep(2600)
    await evalJs(`(()=>{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)})()`)
    await sleep(400)
    const r = await send('Page.captureScreenshot', { format: 'png' })
    const buf = Buffer.from(r.result.data, 'base64')
    const name = `${dev}-${String(n).padStart(2, '0')}.png`
    fs.writeFileSync(path.join(outDir, name), buf)
    manifest[name] = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 16)
    console.log(name, buf.length)
  }
}
fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2))
ws.close(); chrome.kill(); server.kill()
console.log('done', Object.keys(manifest).length)
