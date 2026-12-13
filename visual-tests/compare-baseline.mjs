// 기준선 vs 현재 캡처 해시 비교: 다르면 종료 코드 1
// 사용: node compare-baseline.mjs <기준선폴더> <현재폴더>
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const [base, cur] = process.argv.slice(2)
const hash = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 16)
let diff = 0
for (const name of fs.readdirSync(base).filter((f) => f.endsWith('.png'))) {
  const c = path.join(cur, name)
  if (!fs.existsSync(c)) { console.log('누락', name); diff++; continue }
  if (hash(path.join(base, name)) !== hash(c)) { console.log('변경', name); diff++ }
}
console.log(diff ? `차이 ${diff}건` : '차이 없음')
process.exit(diff ? 1 : 0)
