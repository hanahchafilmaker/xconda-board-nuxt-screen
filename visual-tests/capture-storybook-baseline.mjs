// Storybook 스토리 기준선 캡처 (Lost Pixel 실행 불가 환경용 폴백)
// 사용: node capture-storybook-baseline.mjs [출력폴더]  기본 baseline-storybook-cdp
import { spawn } from 'node:child_process'
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const outDir = process.argv[2] || new URL('./baseline-storybook-cdp', import.meta.url).pathname
fs.mkdirSync(outDir, { recursive: true })
const index = JSON.parse(fs.readFileSync(new URL('../catalog/storybook-static/index.json', import.meta.url), 'utf8'))
const ids = Object.entries(index.entries).filter(([, v]) => v.type === 'story').map(([k]) => k)
const PORT = 9272
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const get = (p) => new Promise((res, rej) => http.get({ host: '127.0.0.1', port: PORT, path: p }, (r) => { let d = ''; r.on('data', (c) => (d += c)); r.on('end', () => res(JSON.parse(d))) }).on('error', rej))
const server = spawn('python3', ['-m', 'http.server', '6007', '--directory', new URL('../catalog/storybook-static', import.meta.url).pathname], { stdio: 'ignore' })
const chrome = spawn('/home/hatch/.cache/stock-chrome/chrome-linux/chrome',
  ['--headless=new', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${PORT}`, '--window-size=1280,800', '--user-data-dir=/tmp/chrome-visual-storybook'], { stdio: 'ignore' })
await sleep(5000)
const targets = await get('/json/list')
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl)
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })
let id = 0; const pending = new Map()
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) } }
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
await send('Page.enable')
const manifest = {}
for (const storyId of ids) {
  await send('Page.navigate', { url: `http://localhost:6007/iframe.html?id=${encodeURIComponent(storyId)}&viewMode=story` })
  await sleep(2200)
  const r = await send('Page.captureScreenshot', { format: 'png' })
  const buf = Buffer.from(r.result.data, 'base64')
  const name = storyId.replace(/[^\w.-]+/g, '_') + '.png'
  fs.writeFileSync(path.join(outDir, name), buf)
  manifest[name] = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 16)
  console.log(name, buf.length)
}
fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2))
ws.close(); chrome.kill(); server.kill()
console.log('done', Object.keys(manifest).length)
