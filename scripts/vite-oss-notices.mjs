// 오픈소스 고지 목록 자동 생성 (OPS-OSS1).
// 클라이언트 번들에 실제로 들어간 모듈 경로에서 node_modules 패키지를 뽑아
// 이름·버전·라이선스·저작권자와 라이선스 원문을 oss-notices.json으로 함께 내보낸다.
// /legal/open-source 페이지가 이 파일을 읽는다. 패키지를 추가·삭제하면 다음 빌드에 저절로 반영된다.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createHash } from 'node:crypto'


/** @param {string} id @returns {string | null} */
function pkgRoot(id) {
  const clean = id.replace(/\\/g, '/').replace(/^\0/, '').split('?')[0] ?? ''
  const i = clean.lastIndexOf('/node_modules/')
  if (i < 0) return null
  const rest = clean.slice(i + '/node_modules/'.length).split('/')
  const name = rest[0]?.startsWith('@') ? `${rest[0]}/${rest[1]}` : rest[0]
  if (!name) return null
  return clean.slice(0, i) + '/node_modules/' + name
}

/** @param {unknown} p @returns {string} */
function personName(p) {
  if (!p) return ''
  if (typeof p === 'string') return p.replace(/\s*[<(].*$/, '').trim()
  if (typeof p === 'object' && 'name' in p) return String(p.name)
  return ''
}

/** @param {string} root @param {Record<string, string>} texts */
export function readPackage(root, texts) {
  const pj = join(root, 'package.json')
  if (!existsSync(pj)) return null
  const pkg = JSON.parse(readFileSync(pj, 'utf8'))
  const lic = typeof pkg.license === 'string' ? pkg.license : pkg.license?.type ?? (Array.isArray(pkg.licenses) ? pkg.licenses.map((l) => l.type).join(' OR ') : '')
  const file = readdirSync(root).find((f) => /^(licen[cs]e|copying)(\.|$)/i.test(f))
  const body = file ? readFileSync(join(root, file), 'utf8').trim() : ''
  const copyLine = body.split('\n').map((l) => l.trim()).find((l) => /^(copyright\s*(\(c\)|©)|copyright\s+\d|\(c\)\s*\d|©\s*\d)/i.test(l)) ?? ''
  const copyright = copyLine.replace(/^copyright\s*(\(c\)|©)?\s*/i, '').replace(/\s*<[^>]*>/g, '').trim() || personName(pkg.author) || (Array.isArray(pkg.contributors) ? personName(pkg.contributors[0]) : '')
  let key = ''
  if (body) {
    key = createHash('sha1').update(body).digest('hex').slice(0, 12)
    texts[key] = body
  }
  const repo = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url ?? ''
  const homepage = pkg.homepage || repo.replace(/^git\+/, '').replace(/\.git$/, '').replace(/^git:\/\//, 'https://') || `https://www.npmjs.com/package/${pkg.name}`
  return { name: pkg.name, version: pkg.version, license: lic || '확인 필요', copyright, homepage, text: key }
}

/** @returns {import('vite').Plugin} */
export function ossNoticesPlugin() {
  return {
    name: 'xconda-oss-notices',
    apply: 'build',
    generateBundle(_options, bundle) {
      // 서버(SSR) 번들은 브라우저로 배포되지 않으므로 클라이언트 번들만 본다
      const env = this.environment?.name
      if (env && env !== 'client') return
      if (!env && !String(_options.dir ?? '').includes('client')) return
      const roots = new Set()
      for (const out of Object.values(bundle)) {
        if (out.type !== 'chunk') continue
        for (const id of Object.keys(out.modules)) {
          const r = pkgRoot(id)
          if (r) roots.add(r)
        }
      }
      const texts = {}
      const seen = new Set()
      const packages = []
      for (const root of [...roots].sort()) {
        // 패키지 안쪽 하위 폴더(dist/package.json 등)가 아니라 패키지 루트 기준
        let dir = root
        while (!existsSync(join(dir, 'package.json')) && dir !== dirname(dir)) dir = dirname(dir)
        const p = readPackage(dir, texts)
        if (!p || seen.has(`${p.name}@${p.version}`)) continue
        seen.add(`${p.name}@${p.version}`)
        packages.push(p)
      }
      packages.sort((a, b) => a.name.localeCompare(b.name))
      const data = { generatedAt: new Date().toISOString(), packages, texts }
      // Nuxt는 클라이언트 출력 중 빌드 자산 폴더(_nuxt/)만 배포 폴더로 옮긴다
      this.emitFile({ type: 'asset', fileName: '_nuxt/oss-notices.json', source: JSON.stringify(data) })
    },
  }
}
