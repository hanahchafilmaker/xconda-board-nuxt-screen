// 올린 에셋이 AI 모델의 입력 스펙에 맞는지 검사한다 (2026-12-27).
// 정본: Seedance는 블로킹보드 레포 js/video/seedance-request.js의 SEEDANCE_INPUT_LIMITS와 BytePlus ModelArk 영상 생성 API 문서,
// Seedream은 ModelArk 이미지 생성 API 문서, Kling 4.0은 공식 API 가이드, GPT Image는 data/models.ts의 refNote.
// 확인하지 못한 모델은 표에 넣지 않는다 — 스펙을 지어내지 않고 검사도 하지 않는다.
// 브라우저가 읽을 수 없는 값(fps·코덱, 열리지 않는 파일의 크기·길이)은 비워 두고 건너뛴다.

export type AssetFileKind = 'image' | 'video' | 'audio'
export interface AssetFile { kind: AssetFileKind | null, ext: string, bytes: number, width?: number, height?: number, sec?: number }
interface KindSpec {
  formats?: string[]
  maxMB?: number
  side?: [number, number] // 가로·세로 각각(px)
  ratio?: [number, number] // 가로÷세로
  pixels?: [number, number] // 가로×세로
  /** pixels 범위를 화면에 보여 줄 때 쓰는 크기 예 */
  pixelsLabel?: [string, string]
  sec?: [number, number] // 파일 하나의 길이
  totalSec?: number // 같은 종류를 모두 더한 길이
}
export type AssetSpec = Partial<Record<AssetFileKind, KindSpec>>

const IMAGE_FORMATS = ['jpeg', 'png', 'webp', 'bmp', 'tiff', 'gif', 'heic', 'heif']
const seedance = (maxSec: number, maxPixels: number, maxLabel: string): AssetSpec => ({
  image: { formats: IMAGE_FORMATS, maxMB: 30, side: [300, 6000], ratio: [0.4, 2.5] },
  video: { formats: ['mp4', 'mov'], maxMB: 200, side: [300, 6000], ratio: [0.4, 2.5], pixels: [407696, maxPixels], pixelsLabel: ['640×640', maxLabel], sec: [2, maxSec], totalSec: maxSec },
  audio: { formats: ['wav', 'mp3'], maxMB: 15, sec: [2, maxSec], totalSec: maxSec },
})
const SEEDANCE_25 = seedance(30, 8847360, '4096×2160')
const SEEDANCE_20 = seedance(15, 8295044, '3326×2494')
const SEEDREAM: AssetSpec = { image: { formats: IMAGE_FORMATS, maxMB: 30, side: [15, Infinity], ratio: [1 / 16, 16], pixels: [196, 36000000], pixelsLabel: ['15×15', '6000×6000'] } }

const SPECS: Record<string, AssetSpec> = {
  'seedance-2.5': SEEDANCE_25,
  'seedance-2.6': SEEDANCE_25,
  'seedance-2.6-flash': SEEDANCE_25,
  'seedance-2.0': SEEDANCE_20,
  'seedance-2.0-fast': SEEDANCE_20,
  'seedance-2.0-mini': SEEDANCE_20,
  'kling-4.0': {
    image: { maxMB: 30, ratio: [0.4, 2.5] },
    video: { maxMB: 300, ratio: [0.4, 2.5], sec: [3, 30], totalSec: 30 },
  },
  'seedream-5.5': SEEDREAM,
  'seedream-5.0-pro': SEEDREAM,
  'seedream-5.0-lite': SEEDREAM,
  'gpt-image-2.5': { image: { maxMB: 50 } },
}
/** 모델을 고르지 않는 화면(라이브러리 등)이 기준으로 삼는 추천 모델 */
export const DEFAULT_SPEC_MODEL = 'seedance-2.5'
export const assetSpecFor = (model: string): AssetSpec | null => SPECS[model] ?? null

const EXT_KIND: Record<string, AssetFileKind> = {
  jpeg: 'image', png: 'image', webp: 'image', bmp: 'image', tiff: 'image', gif: 'image', heic: 'image', heif: 'image', avif: 'image', svg: 'image',
  mp4: 'video', mov: 'video', webm: 'video', mkv: 'video', avi: 'video', m4v: 'video',
  wav: 'audio', mp3: 'audio', m4a: 'audio', aac: 'audio', ogg: 'audio', flac: 'audio',
}
const EXT_ALIAS: Record<string, string> = { 'jpg': 'jpeg', 'jfif': 'jpeg', 'tif': 'tiff', 'svg+xml': 'svg', 'quicktime': 'mov', 'x-wav': 'wav', 'wave': 'wav', 'vnd.wave': 'wav', 'x-ms-bmp': 'bmp', 'x-matroska': 'mkv', 'x-msvideo': 'avi', 'x-m4v': 'm4v', 'x-m4a': 'm4a', 'x-flac': 'flac' }

/** 파일 이름과 MIME으로 종류와 형식을 정한다. audio/mpeg는 mp3, video/mpeg는 mpeg로 남긴다 */
export function assetFormat(name: string, mime = ''): { kind: AssetFileKind | null, ext: string } {
  const [top = '', sub = ''] = mime.toLowerCase().split(';')[0]!.split('/')
  const fromName = name.includes('.') ? name.split('.').pop()!.toLowerCase() : ''
  const raw = top === 'audio' && sub === 'mpeg' ? 'mp3' : top === 'audio' && sub === 'mp4' ? 'm4a' : sub && sub !== 'octet-stream' ? sub : fromName
  const ext = EXT_ALIAS[raw] ?? raw
  const kind = (['image', 'video', 'audio'] as const).find(k => k === top) ?? (mime && top !== 'application' ? null : EXT_KIND[ext] ?? null)
  return { kind, ext }
}

const KIND_NAME: Record<AssetFileKind, string> = { image: '이미지', video: '영상', audio: '오디오' }
const short = (n: number) => String(Math.round(n * 10) / 10)
/** 경계를 살짝 넘은 값이 반올림돼 "30초인데 30초까지"로 보이지 않게 한다 */
const over = (n: number, max: number) => Number(short(n)) > max ? short(n) : String(Math.ceil(n * 100) / 100)
const SEC_SLACK = 0.05 // 인코딩 때문에 30.02초처럼 생기는 오차는 봐준다

/** 파일 하나가 스펙에 안 맞는 이유들. 맞으면 빈 배열 */
export function checkAsset(file: AssetFile, spec: AssetSpec | null): string[] {
  if (!file.kind) return ['이미지·영상·오디오 파일이 아니에요.']
  const s = spec?.[file.kind]
  if (!s) return []
  const out: string[] = []
  const { width: w, height: h, sec } = file
  if (s.formats && file.ext && !s.formats.includes(file.ext)) out.push(`${file.ext.toUpperCase()} 형식은 쓸 수 없어요. ${s.formats.map(f => f === 'jpeg' ? 'JPG' : f.toUpperCase()).join('·')} 파일로 바꿔 주세요.`)
  const mb = file.bytes / 1048576
  if (s.maxMB && mb > s.maxMB) out.push(`용량이 ${over(mb, s.maxMB)}MB예요. ${s.maxMB}MB까지 쓸 수 있어요.`)
  if (w && h) {
    const [lo, hi] = s.side ?? [0, Infinity]
    const small = Math.min(w, h) < lo
    const big = Math.max(w, h) > hi
    if (small) out.push(`크기가 ${w}×${h}px라 작아요. 가로와 세로가 모두 ${lo}px 이상이어야 해요.`)
    if (big) out.push(`크기가 ${w}×${h}px라 커요. 가로와 세로가 모두 ${hi}px 이하여야 해요.`)
    if (s.pixels && !small && w * h < s.pixels[0]) out.push(`화면이 ${w}×${h}px라 작아요. ${s.pixelsLabel![0]}px 정도보다 커야 해요.`)
    if (s.pixels && !big && w * h > s.pixels[1]) out.push(`화면이 ${w}×${h}px라 커요. ${s.pixelsLabel![1]}px 정도까지 쓸 수 있어요.`)
    if (s.ratio && w / h < s.ratio[0]) out.push(`세로로 너무 길어요(${w}×${h}px). 세로가 가로의 ${short(1 / s.ratio[0])}배를 넘지 않게 잘라 주세요.`)
    if (s.ratio && w / h > s.ratio[1]) out.push(`가로로 너무 길어요(${w}×${h}px). 가로가 세로의 ${short(s.ratio[1])}배를 넘지 않게 잘라 주세요.`)
  }
  if (s.sec && sec != null) {
    if (sec < s.sec[0] - SEC_SLACK) out.push(`길이가 ${short(sec)}초라 짧아요. ${s.sec[0]}초 이상이어야 해요.`)
    if (sec > s.sec[1] + SEC_SLACK) out.push(`길이가 ${over(sec, s.sec[1])}초라 길어요. ${s.sec[1]}초까지 쓸 수 있어요.`)
  }
  return out
}

export interface RejectedAsset<T> { item: T, problems: string[] }
/** 여러 파일을 순서대로 검사한다. 먼저 넣은 것(already)과 더해 합계 길이를 넘는 파일도 걸러 낸다.
 *  file이 없는 에셋(목업 카탈로그)은 스펙을 알 수 없어 그대로 통과한다. */
export function checkAssets<T extends { file?: AssetFile }>(list: T[], spec: AssetSpec | null, already: { file?: AssetFile }[] = []): { ok: T[], rejected: RejectedAsset<T>[] } {
  const total: Record<AssetFileKind, number> = { image: 0, video: 0, audio: 0 }
  for (const { file } of already) if (file?.kind) total[file.kind] += file.sec ?? 0
  const ok: T[] = []
  const rejected: RejectedAsset<T>[] = []
  for (const item of list) {
    const file = item.file
    const problems = file ? checkAsset(file, spec) : []
    if (file?.kind && file.sec && !problems.length) {
      const max = spec?.[file.kind]?.totalSec
      const sum = total[file.kind] + file.sec
      if (max && sum > max + SEC_SLACK) problems.push(`${KIND_NAME[file.kind]} 길이를 모두 더하면 ${over(sum, max)}초예요. 합쳐서 ${max}초까지 쓸 수 있어요.`)
      else total[file.kind] = sum
    }
    if (problems.length) rejected.push({ item, problems })
    else ok.push(item)
  }
  return { ok, rejected }
}

/** 브라우저에서 파일의 크기와 길이를 읽는다. 못 읽는 형식이면 그 값만 비운다 */
export async function readAssetFile(file: File | Blob, name = (file as File).name ?? ''): Promise<AssetFile> {
  const info: AssetFile = { ...assetFormat(name, file.type), bytes: file.size }
  if (!info.kind) return info
  const url = URL.createObjectURL(file)
  try {
    const media = info.kind === 'image' ? new Image() : document.createElement(info.kind)
    await new Promise<void>((resolve) => {
      const timer = setTimeout(resolve, 5000)
      const done = () => { clearTimeout(timer); resolve() }
      media.addEventListener(info.kind === 'image' ? 'load' : 'loadedmetadata', done)
      media.addEventListener('error', done)
      if (media instanceof HTMLMediaElement) media.preload = 'metadata'
      media.src = url
    })
    const [w, h] = media instanceof HTMLImageElement ? [media.naturalWidth, media.naturalHeight] : media instanceof HTMLVideoElement ? [media.videoWidth, media.videoHeight] : [0, 0]
    if (w && h) { info.width = w; info.height = h }
    if (media instanceof HTMLMediaElement && Number.isFinite(media.duration) && media.duration > 0) info.sec = media.duration
    media.removeAttribute('src')
  }
  finally { URL.revokeObjectURL(url) }
  return info
}
