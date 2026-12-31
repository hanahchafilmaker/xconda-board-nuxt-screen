// 가이드 영상 매핑 자동 생성 (2026-12-31 Cha 지시: 툴·영상·가이드가 자주 바뀜)
// 드라이브 xconda_video_guide/Korean 폴더를 재귀 조회해
// app/data/guide-videos.generated.json 을 만든다.
// - 추가: 새 번호 영상(예: 26_MCP_KO.mp4)이 생기면 매핑에 자동 포함되고
//   NUMBER_TO_SLUG에 없는 번호는 "미배정"으로 보고된다.
// - 삭제: 드라이브에서 사라진 영상은 매핑에서 빠지고 "삭제됨"으로 보고된다.
// - 교체: 같은 파일명으로 덮어쓰면 id가 바뀌어도 자동 반영된다.
// 실행: node scripts/sync-guide-videos.mjs [--check]  (--check는 쓰지 않고 차이만 출력)
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'app/data/guide-videos.generated.json')
const KOREAN_FOLDER = '1I-yQ2IWA8cumPKaRqws4bP-OuV4xQGd9' // xconda_video_guide/Korean
const CLI = '/opt/hatch/bin/hatch_gws_cli'

// 영상 번호 -> 가이드 도구 slug. 도구당 여러 개 가능. 새 도구가 생기면 여기 한 줄만 추가한다.
// 23_xx는 웹사이트 매뉴얼 시리즈라 하위 번호까지 키로 쓴다.
const NUMBER_TO_SLUG = {
  '01': 'image-create',
  '02': 'video',
  '03': 'post',
  '04': 'image-polish',
  '05': 'image-polish',
  '06': 'image-polish',
  '07': 'image-polish',
  '08': 'video',
  '09': 'image-polish',
  '10': 'video',
  '11': 'image-polish',
  '12': 'video',
  '13': 'image-polish',
  '14': 'post',
  '15': 'image-polish',
  '16': 'video',
  '17': 'sheet',
  '18': 'blocking-board',
  '19': 'flex-board',
  '20': 'video',
  '21': 'library',
  '23_01': 'start',
  '23_02': 'start',
  '23_04': 'flex-board',
  '23_05': 'start',
  '23_06': 'sheet',
  '23_07': 'video',
  '23_08': 'image-polish',
  '23_09': 'blocking-board',
  '23_10': 'flex-board',
  '24': 'start',
  '25': 'workspace',
  '26': 'start',
}

// 도구별 대표 영상 번호. 목록 첫 번째로 고정한다. 나머지는 번호순.
const PRIMARY_NUMBER = {
  sheet: '17',
  'image-create': '01',
  'flex-board': '19',
  'blocking-board': '18',
  video: '02',
  library: '21',
  workspace: '25',
  start: '26',
}

function listFolder(folderId) {
  const params = JSON.stringify({
    q: `'${folderId}' in parents and trashed=false`,
    pageSize: 100,
    fields: 'files(id,name,mimeType,modifiedTime,size)',
  })
  const out = execFileSync(CLI, ['drive', 'files', 'list', '--params', params], { encoding: 'utf8' })
  return JSON.parse(out).files ?? []
}

function walk(folderId, acc = []) {
  for (const f of listFolder(folderId)) {
    if (f.mimeType === 'application/vnd.google-apps.folder') walk(f.id, acc)
    else acc.push(f)
  }
  return acc
}

const files = walk(KOREAN_FOLDER)
const videos = {}
const unassigned = []
for (const f of files) {
  const m = f.name.match(/^(\d{2}(?:_\d{2})?)_(.+)_KO\.mp4$/i)
  if (!m) continue
  let [, num, name] = m
  // 23_01_Website... 형태만 하위 번호를 키에 포함한다. 그 외는 두 자리 번호가 키다.
  if (!NUMBER_TO_SLUG[num] && num.includes('_')) {
    name = `${num.slice(3)}_${name}`
    num = num.slice(0, 2)
  }
  const entry = { number: num, file: f.name, id: f.id, modified: f.modifiedTime ?? null }
  const slug = NUMBER_TO_SLUG[num]
  if (slug) (videos[slug] ??= []).push(entry)
  else unassigned.push({ name, ...entry })
}
// 같은 번호 파일이 여러 폴더에 있으면 가장 최근 수정본만 남긴다.
for (const [slug, list] of Object.entries(videos)) {
  const byNumber = new Map()
  for (const e of list) {
    const cur = byNumber.get(e.number)
    if (!cur || (e.modified ?? '') > (cur.modified ?? '')) byNumber.set(e.number, e)
  }
  videos[slug] = [...byNumber.values()]
}
for (const [slug, list] of Object.entries(videos)) {
  list.sort((a, b) => {
    const pa = a.number === PRIMARY_NUMBER[slug] ? 0 : 1
    const pb = b.number === PRIMARY_NUMBER[slug] ? 0 : 1
    return pa - pb || a.number.localeCompare(b.number)
  })
}

// 이전 파일(도구당 1개 형식 포함)과 영상 단위로 비교한다.
const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : { videos: {} }
const flatten = (v) => Object.entries(v ?? {}).flatMap(([slug, list]) =>
  (Array.isArray(list) ? list : [list]).map((e) => ({ slug, ...e })))
const prevList = flatten(prev.videos)
const nowList = flatten(videos)
const prevByNum = new Map(prevList.map((e) => [e.number, e]))
const nowByNum = new Map(nowList.map((e) => [e.number, e]))
const added = nowList.filter((e) => !prevByNum.has(e.number))
const removed = prevList.filter((e) => !nowByNum.has(e.number))
const changed = nowList.filter((e) => prevByNum.has(e.number) && prevByNum.get(e.number).id !== e.id)
const renamed = nowList.filter((e) => prevByNum.has(e.number) && prevByNum.get(e.number).file !== e.file)

const result = {
  generatedAt: new Date().toISOString(),
  source: 'Google Drive xconda_video_guide/Korean',
  videos,
  unassigned,
}
if (!process.argv.includes('--check')) {
  writeFileSync(OUT, JSON.stringify(result, null, 2) + '\n')
}
const total = nowList.length
console.log(`연결 ${total}개 (도구 ${Object.keys(videos).length}개): ` +
  Object.entries(videos).map(([slug, list]) => `${slug} ${list.length}`).join(', '))
if (added.length) console.log(`추가됨: ${added.map((e) => `${e.number}(${e.slug})`).join(', ')}`)
if (removed.length) console.log(`삭제됨(매핑에서 제거): ${removed.map((e) => `${e.number}(${e.slug})`).join(', ')}`)
if (changed.length) console.log(`교체됨(id 변경): ${changed.map((e) => e.number).join(', ')}`)
if (renamed.length) {
  console.log('이름 바뀜(번호가 같아 연결 유지):')
  for (const e of renamed) console.log(`  ${e.number}: ${prevByNum.get(e.number).file} -> ${e.file}`)
}
if (unassigned.length) {
  console.log(`미배정 영상 ${unassigned.length}개 (NUMBER_TO_SLUG에 번호를 추가하면 연결):`)
  for (const u of unassigned) console.log(`  ${u.file}`)
}
console.log(process.argv.includes('--check') ? '(--check: 파일은 쓰지 않음)' : `기록: ${OUT}`)
