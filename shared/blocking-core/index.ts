/**
 * Typed public surface of the ported `@xconda/blocking-core` (0.3.1).
 *
 * Source: `hanahchafilmaker/xconda-board`, `packages/blocking-core`
 * (commit 9c9c3642589d9363c25e04341f93f523e24c96d2).
 *
 * The modules under this folder are a faithful port of the original
 * untyped JS, so their functions carry `(x?: any)` parameters. This file
 * is the typed surface Vue code should import: every function listed in
 * the upstream `packages/blocking-core/index.d.ts` is re-exported here
 * with that file's signature (see `types.ts`).
 *
 * Import in Vue: `import { resolveFacingSeats } from '#shared/blocking-core'`
 * or use the `useBlockingCore()` composable.
 */

import {
  resolveFacingSeats as _resolveFacingSeats,
  normalizeTimeline as _normalizeTimeline,
  kindOf as _propKindOf,
  verbKind as _actionVerbKind,
  seatBindingAt as _seatBindingAt,
} from './prop-interactions.ts'
import { planSeatApproaches as _planSeatApproaches } from './seat-approach.ts'
import { planStretchFastWalks as _planStretchFastWalks } from './walk-pace.ts'
import {
  GAIT as _GAIT,
  strideLengthM as _strideLengthM,
  strideRatioAt as _strideRatioAt,
  gaitPhaseAt as _gaitPhaseAt,
  humanoidGaitAngles as _humanoidGaitAngles,
  naturalGaitAngles as _naturalGaitAngles,
  idleOffsets as _idleOffsets,
  poseBlendAt as _poseBlendAt,
  poseNameOf as _poseNameOf,
  FOOT_LOCK as _FOOT_LOCK,
  footLockMode as _footLockMode,
  footLockPre as _footLockPre,
  footLockPost as _footLockPost,
} from './ops-motion.ts'
import {
  presetFurnitureCounts as _presetFurnitureCounts,
  trimPresetToCounts as _trimPresetToCounts,
} from './furniture-counts.ts'
import {
  PROMPT_SOURCE_ARMS as _PROMPT_SOURCE_ARMS,
  mannequinPromptLines as _mannequinPromptLines,
  personImageTags as _personImageTags,
  promptForSource as _promptForSource,
} from './seedance-package.ts'
import {
  CUT_RULES as _CUT_RULES,
  cutRuleWarnings as _cutRuleWarnings,
  editIntentWarnings as _editIntentWarnings,
} from './seedance-parts.ts'
import * as _compiler from './prompt-compiler.ts'
import type {
  BoardItem,
  TimelineAction,
  Warning,
  FootLockState,
  PresetRow,
  GaitConstants,
  FootLockConstants,
  PromptSourceArm,
  PromptCompiler,
} from './types.ts'

export type {
  BoardItem,
  TimelineAction,
  Warning,
  FootLockState,
  PresetRow,
  GaitConstants,
  FootLockConstants,
  PromptSourceArm,
  PromptCompiler,
} from './types.ts'

export const VERSION = '0.3.1'

export const resolveFacingSeats: (
  actions: TimelineAction[],
  items: BoardItem[],
  options?: { pxPerM?: number, inventSeat?: boolean, newId?: () => string | number },
) => { retargeted: number, added: BoardItem[] } = _resolveFacingSeats

export const normalizeTimeline: (
  actions: TimelineAction[],
  items: BoardItem[],
) => TimelineAction[] = _normalizeTimeline

export const propKindOf: (
  prop: BoardItem,
) => 'seat' | 'table' | 'window' | 'vehicle' | 'door' | 'other' = _propKindOf

export const actionVerbKind: (
  action: TimelineAction,
  targetKind?: string | null,
) => string = _actionVerbKind

export const seatBindingAt: (
  actor: BoardItem,
  t: number,
  state: { actionTimeline?: TimelineAction[], items?: BoardItem[] },
  cutLen: number,
) => { resolved: boolean, active: boolean, seatId: string | number | null, event: TimelineAction | null } = _seatBindingAt

export const planSeatApproaches: (
  board: { items: BoardItem[], actionTimeline: TimelineAction[] },
  options?: {
    cutLen?: number
    pxPerM?: number
    seatFeetForwardM?: number
    actorRadius?: (actor: BoardItem) => number
    routeLength?: (from: { x: number, y: number }, to: { x: number, y: number }, actor: BoardItem, tNorm: number, solids: BoardItem[]) => number
  },
) => number = _planSeatApproaches

export const planStretchFastWalks: (
  board: { items: BoardItem[], beats?: { start: number, end: number }[] },
  options?: {
    cutLen?: number
    pxPerM?: number
    routePoints?: (actor: BoardItem) => { x: number, y: number, t: number }[]
  },
) => number = _planStretchFastWalks

export const GAIT: GaitConstants = _GAIT

export const strideLengthM: (heightM: number) => number = _strideLengthM
export const strideRatioAt: (speedMps: number) => number = _strideRatioAt
export const gaitPhaseAt: (travelM: number, strideM: number) => number = _gaitPhaseAt
export const humanoidGaitAngles: (phase: number, speedMps: number) => Record<string, number> = _humanoidGaitAngles
export const naturalGaitAngles: (phase: number, speedMps: number, legs?: unknown) => Record<string, unknown> = _naturalGaitAngles
export const idleOffsets: (timeSec: number, seed?: number) => Record<string, number> = _idleOffsets
export const poseBlendAt: (
  poseAt: (tSec: number) => string,
  tSec: number,
) => { from: string, to: string, u: number } = _poseBlendAt
export const poseNameOf: (pose: string) => 'stand' | 'sit' | 'kneel' | 'crouch' | 'lie' = _poseNameOf

export const FOOT_LOCK: FootLockConstants = _FOOT_LOCK

export const footLockMode: (
  blend: { from?: string, to?: string } | null,
) => 'stand' | 'sittingDown' | 'seated' | 'standingUp' | 'other' = _footLockMode

export const footLockPre: (
  st: FootLockState,
  frame: {
    timeSec: number
    enabled?: boolean
    blend?: { from?: string, to?: string, u?: number }
    hasFeet: boolean
    walking: boolean
  },
) => { dt: number, mode: string | null, apply: boolean, proceed: boolean } = _footLockPre

export const footLockPost: (
  st: FootLockState,
  frame: {
    mode: string
    walking: boolean
    gaitPhase?: number
    blendU?: number
    footL: { x: number, y: number, z: number }
    footR: { x: number, y: number, z: number }
    free?: (x: number, z: number) => boolean
    body?: { x: number, z: number } | null
  },
) => boolean = _footLockPost

export const presetFurnitureCounts: (raw: string) => Map<string, number> = _presetFurnitureCounts
export const trimPresetToCounts: (preset: PresetRow[], counts: Map<string, number>) => PresetRow[] = _trimPresetToCounts

export const PROMPT_SOURCE_ARMS: Record<string, PromptSourceArm> = _PROMPT_SOURCE_ARMS

export const mannequinPromptLines: (
  tag: string,
  people: { name: string, tag: string | null }[],
) => { head: string, tail: string } = _mannequinPromptLines

export const personImageTags: (
  headerLines: string[],
  names: string[],
) => { name: string, tag: string | null }[] = _personImageTags

export const promptForSource: (
  prompt: string,
  arm: 'T0' | 'F1' | 'V1' | 'R1' | 'ALL' | string,
  options?: { previz?: boolean, previzMode?: 'mannequin' | 'capsule' | 'timing', people?: string[] },
) => {
  arm: string
  prompt: string
  references: { tag: string, kind: string, index: number }[]
  previzTag: string | null
} = _promptForSource

export const CUT_RULES: { minCutSec: number, nearLimitSec: number } = _CUT_RULES

export const cutRuleWarnings: (
  cuts: { cutLabel?: string, durationSec?: number, cameraMoving?: boolean | null }[],
  parts: { partId?: string, label?: string, durationSec?: number }[],
  options?: { minCutSec?: number, nearLimitSec?: number },
) => Warning[] = _cutRuleWarnings

export const editIntentWarnings: (
  prompt: string,
  where?: string,
) => (Warning & { words: string[] })[] = _editIntentWarnings

export const promptCompiler: PromptCompiler = {
  EPSILON: _compiler.EPSILON,
  MAX_RELIABLE_CUT_SEC: _compiler.MAX_RELIABLE_CUT_SEC,
  MAX_RELIABLE_TIMELINE_SEC: _compiler.MAX_RELIABLE_TIMELINE_SEC,
  SHOT_LABELS: _compiler.SHOT_LABELS,
  semanticNode: _compiler.semanticNode,
  dialoguePlaceholder: _compiler.dialoguePlaceholder,
  serializeCutPlan: _compiler.serializeCutPlan,
  compileShot: _compiler.compileShot,
  cameraRoleSentence: _compiler.cameraRoleSentence,
  sanitizePrompt: _compiler.sanitizePrompt,
  promptLeaks: _compiler.promptLeaks,
  compile: _compiler.compile,
}

/* ── Extras: pure functions that live in the same source files but are NOT
   part of the upstream 0.3.1 public surface (index.d.ts). Ported because
   they are pure and the modules already carry them; re-exported here
   untyped (the modules' own `(x?: any)` signatures) for convenience. ── */
export {
  poseAt,
  openingAt,
} from './prop-interactions.ts'
export {
  planStandUps,
  standUpEase,
  assignSeatSlots,
  slotOffset,
} from './seat-approach.ts'
export {
  gaitAmplitudeDeg,
  motionIdOf,
  motionLocalSec,
  motionBlendWeight,
  effectiveMotionWeight,
  motionSampleAt,
  JOINT_POSES,
  MOTION_IDS,
  MOTION_REGISTRY,
  POSE_BLEND_SEC,
  MOTION_BLEND_SEC,
  NATURAL,
} from './ops-motion.ts'
export {
  SEEDANCE_INPUT_LIMITS,
  collectReferenceTags,
  parseReferenceTag,
  formatReferenceTag,
  kindOfSlot,
  promptTimeSpan,
} from './seedance-request.ts'
export {
  rebasePromptTimes,
  splitReferenceHeader,
  selectReferenceHeader,
  promptReferenceRows,
  nextPromptVideoTag,
  timingReferencePromptLine,
} from './seedance-package.ts'
