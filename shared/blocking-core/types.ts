/**
 * Public types for the ported `@xconda/blocking-core` (0.3.1).
 *
 * Source: `hanahchafilmaker/xconda-board`, `packages/blocking-core/index.d.ts`
 * (commit 9c9c3642589d9363c25e04341f93f523e24c96d2). That file is a hand-written
 * minimal definition, so two shapes are fuller here than there:
 * - `FOOT_LOCK` lists all runtime fields (upstream lists only 3; the test
 *   fixtures use `maxM`, `stepDrainM`, `easeMps`).
 * - `PROMPT_SOURCE_ARMS` values also carry `ko` / `en` (used by
 *   `promptForSource`); upstream lists only the three booleans.
 * - `footLockMode` can also return `'standingUp'` (upstream omits it).
 */
export interface BoardItem {
  id: string | number
  type: 'prop' | 'actor' | 'camera' | 'room' | string
  kind?: string
  name?: string
  x?: number
  y?: number
  w?: number
  h?: number
  angle?: number
  [k: string]: unknown
}

export interface TimelineAction {
  type: 'action' | string
  who?: string
  actorId?: string | number
  text?: string
  actionType?: string
  targetId?: string | number
  range?: [number, number]
  [k: string]: unknown
}

export interface Warning {
  code: string
  message: string
  [k: string]: unknown
}

export interface FootLockState {
  side: 'L' | 'R' | null
  pos: { x: number, y: number, z: number } | null
  off: { x: number, z: number }
  t: number | null
}

export type PresetRow = [kind: string, dx: number, dy: number, angle: number]

export interface GaitConstants {
  bipedStrideFactor: number
  walkAmpDeg: number
  runAmpDeg: number
  fullAmpSpeedMps: number
  runSpeedMps: number
  movingMinMps: number
}

export interface FootLockConstants {
  maxM: number
  maxFarM: number
  farM: number
  decayPerSec: number
  settleMps: number
  recoverPerSec: number
  sitKeep: number
  nearM: number
  stepDrainM: number
  seatedSettleMps: number
  easeMps: number
}

export interface PromptSourceArm {
  frames: boolean
  references: boolean
  previz: boolean
  ko: string
  en: string
}

export interface CompiledPrompt {
  version: string
  target: string
  warnings: Warning[]
  shotIR: unknown
  koSegments: string[]
  enSegments: string[]
  promptKo: string
  promptEn: string
  bilingualPrompt: string
  coordinateFree: boolean
}

export interface PromptCompiler {
  compile: (ir: unknown, options?: { target?: string }) => CompiledPrompt
  [k: string]: unknown
}
