// 나눠 만든 영상 잇기 — 고른 파일에 나누기 계획의 겹침과 길이를 채운다 (2026-12-27).
// 실제로 자르고 잇는 일은 블로킹보드(xconda-board의 js/video/clip-joiner.js)가 한다. 여기는 화면에 필요한 계산뿐이다.
import type { SplitPart } from './model-split.ts'

export interface JoinClip { name: string, overlapSec: number, wantSec: number | '' } // wantSec '' = 길이를 맞추지 않음

/** 조각 앞이 앞 조각 끝과 겹치는 최대 길이(초). 모델 최대 길이를 넘지 않는 만큼만 겹친다 */
export const JOIN_OVERLAP_SEC = 1

const round = (n: number) => Math.round(n * 10) / 10

/** 파일 이름의 숫자 순서로 놓고, 파일 수가 나누기 계획과 같으면 겹침과 길이를 채운다 */
export function planClips(names: string[], parts: SplitPart[], max: number): { clips: JoinClip[], matched: boolean } {
  const sorted = [...names].sort((a, b) => a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' }))
  const matched = parts.length > 0 && parts.length === names.length
  const clips = sorted.map((name, i): JoinClip => {
    const part = matched ? parts[i] : undefined
    if (!part) return { name, overlapSec: 0, wantSec: '' }
    const room = max > 0 ? Math.max(0, max - part.sec) : JOIN_OVERLAP_SEC
    return { name, overlapSec: i > 0 ? round(Math.min(JOIN_OVERLAP_SEC, room)) : 0, wantSec: part.sec }
  })
  return { clips, matched }
}

/** i번 영상을 하나 앞으로. 겹침과 길이는 자리에 딸린 값이라 파일만 바꾼다 */
export function moveClipUp(clips: JoinClip[], i: number): JoinClip[] {
  const above = clips[i - 1], self = clips[i]
  if (!above || !self) return clips
  return clips.map((c, k) => k === i ? { ...c, name: above.name } : k === i - 1 ? { ...c, name: self.name } : c)
}
