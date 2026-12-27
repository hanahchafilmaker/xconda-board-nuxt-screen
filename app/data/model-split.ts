// 영상 내보내기 — 고른 AI 모델의 최대 길이를 넘으면 여러 파일로 나눈다 (2026-12-27).
// 모델 길이의 정본은 models.ts(VIDEO_MODELS). 여기 따로 적는 것은 서비스에서 생성하지 않는 외부 모델뿐이다.
import { VIDEO_MODELS } from './models.ts'

export interface SplitModel { id: string, label: string, min: number, max: number, beta?: boolean }
export interface SplitPart { sec: number, midCut: boolean } // midCut = 이 파일의 끝이 컷 중간

/** 서비스에서 생성하지 않지만 내보낸 영상을 가져다 쓰는 모델. 60초는 베타 표기라 공식 문서 확인 필요 */
export const EXTERNAL_SPLIT_MODELS: SplitModel[] = [
  { id: 'pixverse-v7', label: 'PixVerse V7', min: 3, max: 60, beta: true },
]
export const SPLIT_MODELS: SplitModel[] = [
  ...VIDEO_MODELS.map(m => ({ id: m.id, label: m.label, min: m.durationMin, max: m.durationMax })),
  ...EXTERNAL_SPLIT_MODELS,
]
/** 선택 메뉴용 — 최대 길이가 같은 모델끼리, 긴 것부터 */
export const SPLIT_GROUPS = [...new Set(SPLIT_MODELS.map(m => m.max))].sort((a, b) => b - a)
  .map(max => ({ max, models: SPLIT_MODELS.filter(m => m.max === max) }))

/** 실제로 파일을 자를 길이 — 모델 최대 길이와 영상 레퍼런스 길이 중 짧은 쪽. 0이나 잘못된 값은 제한 없음 */
export function withReference(max: number, reference: number | string): number {
  const ref = Number(reference)
  if (!(max > 0) || !(ref > 0)) return max
  return Math.min(max, Math.max(0.5, ref))
}

const round = (n: number) => Math.round(n * 10) / 10

/**
 * 컷 길이 목록을 파일로 나눈다. 컷이 바뀌는 자리에서만 자르고, 최대 길이보다 긴 컷만 똑같은 길이로 쪼갠다.
 * 최소 길이보다 짧은 파일이 가장 적은 쪽 → 파일 수가 적은 쪽 순으로 고른다.
 */
export function splitByModel(cuts: number[], min: number, max: number): SplitPart[] {
  const total = cuts.reduce((a, b) => a + b, 0)
  if (!(total > 0)) return []
  if (!(max > 0) || total <= max + 1e-6) return [{ sec: round(total), midCut: false }]
  const pieces = cuts.flatMap((sec) => {
    const n = Math.max(1, Math.ceil(sec / max - 1e-6))
    return Array.from({ length: n }, (_, i) => ({ sec: sec / n, midCut: i < n - 1 }))
  })
  // best[i] = 앞에서 i조각까지 담는 가장 나은 방법
  const best: ({ short: number, files: number, from: number } | null)[] = [{ short: 0, files: 0, from: 0 }]
  for (let i = 1; i <= pieces.length; i++) {
    best[i] = null
    let sec = 0
    for (let j = i - 1; j >= 0; j--) {
      sec += pieces[j]!.sec
      if (sec > max + 1e-6) break
      const head = best[j]
      if (!head) continue
      const next = { short: head.short + (sec < min - 1e-6 ? 1 : 0), files: head.files + 1, from: j }
      const now = best[i]
      if (!now || next.short < now.short || (next.short === now.short && next.files < now.files)) best[i] = next
    }
  }
  const parts: SplitPart[] = []
  for (let i = pieces.length; i > 0; i = best[i]!.from) {
    const from = best[i]!.from
    parts.unshift({ sec: round(pieces.slice(from, i).reduce((a, p) => a + p.sec, 0)), midCut: pieces[i - 1]!.midCut })
  }
  return parts
}
