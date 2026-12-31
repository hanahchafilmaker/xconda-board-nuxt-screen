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

// 영상 번호 -> 가이드 도구 slug. 새 도구가 생기면 여기 한 줄만 추가한다.
const NUMBER_TO_SLUG = {
  '01': 'image-create',
  '02': 'video',
  '17': 'sheet',
  '18': 'blocking-board',
  '19': 'flex-board',
  '21': 'library',
  '25': 'workspace',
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
  const m = f.name.match(/^(\d{2})_(.+)_KO\.mp4$/i)
  if (!m) continue
  const [, num, name] = m
  const entry = { file: f.name, id: f.id, modified: f.modifiedTime ?? null }
  const slug = NUMBER_TO_SLUG[num]
  if (slug) videos[slug] = { number: num, ...entry }
  else unassigned.push({ number: num, name, ...entry })
}

const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : { videos: {} }
const added = Object.keys(videos).filter((s) => !prev.videos?.[s])
const removed = Object.keys(prev.videos ?? {}).filter((s) => !videos[s])
const changed = Object.keys(videos).filter(
  (s) => prev.videos?.[s] && prev.videos[s].id !== videos[s].id,
)

const result = {
  generatedAt: new Date().toISOString(),
  source: 'Google Drive xconda_video_guide/Korean',
  videos,
  unassigned,
}
if (!process.argv.includes('--check')) {
  writeFileSync(OUT, JSON.stringify(result, null, 2) + '\n')
}
console.log(`연결 ${Object.keys(videos).length}개: ${Object.keys(videos).join(', ')}`)
if (added.length) console.log(`추가됨: ${added.join(', ')}`)
if (removed.length) console.log(`삭제됨(매핑에서 제거): ${removed.join(', ')}`)
if (changed.length) console.log(`교체됨(id 변경): ${changed.join(', ')}`)
if (unassigned.length) {
  console.log(`미배정 영상 ${unassigned.length}개 (NUMBER_TO_SLUG에 번호를 추가하면 연결):`)
  for (const u of unassigned) console.log(`  ${u.number}_${u.name}_KO.mp4`)
}
console.log(process.argv.includes('--check') ? '(--check: 파일은 쓰지 않음)' : `기록: ${OUT}`)
