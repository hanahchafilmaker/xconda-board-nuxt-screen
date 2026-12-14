// Blocking Board ↔ Blender 씬 교환 규격 (xconda-blocking-bridge v1)
// 규격 문서: ~/workspace/your_files/blocking-blender-bridge-spec.md
// 좌표계: 블로킹 = X 동쪽(도면 오른쪽), Y 남쪽(도면 아래), Z 위, 단위 m.
//         Blender = X 동쪽, Y 북쪽, Z 위 (Z-up 오른손 좌표계).
//         변환: blender = (x, -y, z), yaw(위에서 본 시계 방향 +) → blender yaw = -yaw.
// 이 파일은 새로 설계한 연동 규격이다. 기존 블로킹 계산 로직과 무관하다.

export const BRIDGE_FORMAT = 'xconda-blocking-bridge'
export const BRIDGE_VERSION = '1.0.0'

export type Vec3 = [number, number, number]

export interface BridgeObject {
  id: string
  name: string
  kind: 'person' | 'furniture' | 'prop' | 'wall' | 'door' | 'window' | 'animal' | 'creature' | 'place'
  /** 중심 위치 [x, y, z] m (z = 바닥에서 중심까지) */
  position: Vec3
  /** 위에서 내려다봤을 때 시계 방향 회전각(도). 0 = 동쪽(+X)을 향함 */
  yawDeg: number
  /** 크기 [가로 x, 세로 y, 높이 z] m */
  size: Vec3
  color?: string
}

export interface BridgeCamera {
  id: string
  name: string
  position: Vec3
  lookAt: Vec3
  lensMm: number
  sensorWidthMm: number
  movement: 'static' | 'pan' | 'tilt' | 'dolly-in' | 'dolly-out' | 'tracking' | 'handheld'
  movementSpeed?: 'slow' | 'normal' | 'fast'
}

export interface BridgeKeyframe {
  /** 컷 시작 기준 초 */
  timeSec: number
  position: Vec3
  yawDeg: number
}

export interface BridgeCut {
  id: string
  number: number
  durationSec: number
  cameraId: string
  description: string
  /** 이 컷에 등장하는 오브젝트 id */
  objectIds: string[]
  /** 오브젝트 id → 액션 키프레임 (자리 확보, 없으면 빈 객체) */
  keyframes: Record<string, BridgeKeyframe[]>
}

export interface BridgeScene {
  format: typeof BRIDGE_FORMAT
  version: string
  exportedAt: string
  source: 'xconda-blocking-board' | 'blender'
  units: 'm'
  coordinateSystem: {
    blocking: 'x-east_y-south_z-up'
    blender: 'x-east_y-north_z-up'
    transform: 'blender=(x,-y,z); blenderYawDeg=-yawDeg'
  }
  scene: { id: string; name: string; fps: number }
  room: { widthM: number; depthM: number; heightM: number }
  objects: BridgeObject[]
  cameras: BridgeCamera[]
  cuts: BridgeCut[]
}

/** 프로토타입 42번 무대(도면 SVG)와 같은 배치의 목업 씬. 도면 40px = 1m, 방 7.5×5m. */
export function buildPrototypeScene(): BridgeScene {
  const objects: BridgeObject[] = [
    { id: 'person-a', name: '주인공 A', kind: 'person', position: [1.13, 4.13, 0.85], yawDeg: -50, size: [0.45, 0.3, 1.7], color: '#fdcb1d' },
    { id: 'person-b', name: '상대 B', kind: 'person', position: [3.38, 2.45, 0.85], yawDeg: 130, size: [0.45, 0.3, 1.7], color: '#ececee' },
    { id: 'table', name: '테이블', kind: 'furniture', position: [3.75, 2.3, 0.38], yawDeg: 0, size: [2.5, 1.1, 0.75], color: '#3a3a42' },
    { id: 'sofa', name: '소파', kind: 'furniture', position: [1.38, 4.13, 0.4], yawDeg: 0, size: [1.75, 0.75, 0.8], color: '#3a3a42' },
    { id: 'bookshelf', name: '책장', kind: 'furniture', position: [6.55, 1.88, 1.0], yawDeg: 0, size: [1.1, 2.25, 2.0], color: '#3a3a42' },
    { id: 'door', name: '문', kind: 'door', position: [1.13, 0.05, 1.05], yawDeg: 0, size: [0.9, 0.1, 2.1], color: '#4a4a52' },
    { id: 'window', name: '창', kind: 'window', position: [5.6, 0.05, 1.5], yawDeg: 0, size: [1.8, 0.1, 1.4], color: '#4a4a52' },
  ]
  const cameras: BridgeCamera[] = [
    { id: 'camera-1', name: '카메라 1', position: [6.75, 4.58, 1.6], lookAt: [2.6, 3.1, 1.2], lensMm: 50, sensorWidthMm: 36, movement: 'static' },
    { id: 'camera-2', name: '카메라 2', position: [0.6, 0.6, 2.4], lookAt: [3.4, 3.0, 1.0], lensMm: 24, sensorWidthMm: 36, movement: 'pan', movementSpeed: 'slow' },
    { id: 'camera-3', name: '카메라 3', position: [4.9, 3.6, 1.6], lookAt: [1.13, 4.13, 1.35], lensMm: 85, sensorWidthMm: 36, movement: 'dolly-in', movementSpeed: 'slow' },
    { id: 'camera-4', name: '카메라 4', position: [2.2, 1.1, 1.6], lookAt: [3.38, 2.45, 1.35], lensMm: 85, sensorWidthMm: 36, movement: 'static' },
  ]
  const allIds = objects.map((o) => o.id)
  const cutDefs: Array<[number, number, string, string]> = [
    [1, 4.2, 'camera-1', '두 사람이 마주 앉은 미디엄 투샷'],
    [2, 4.8, 'camera-2', '방 전체 와이드, 상대가 문으로 들어온다'],
    [3, 6.0, 'camera-1', '침묵이 흐르는 미디엄 투샷'],
    [4, 4.2, 'camera-3', '주인공 클로즈업'],
    [5, 4.2, 'camera-4', '상대 클로즈업'],
    [6, 6.6, 'camera-2', '창가 나란히 앉은 와이드'],
  ]
  const cuts: BridgeCut[] = cutDefs.map(([number, durationSec, cameraId, description]) => {
    const keyframes: Record<string, BridgeKeyframe[]> = number === 3
      ? {
          'person-a': [
            { timeSec: 0, position: [1.13, 4.13, 0.85], yawDeg: -50 },
            { timeSec: 3, position: [2.2, 3.4, 0.85], yawDeg: -35 },
            { timeSec: 6, position: [3.0, 2.9, 0.85], yawDeg: -20 },
          ],
        }
      : {}
    return {
      id: `cut-${number}`,
      number,
      durationSec,
      cameraId,
      description,
      objectIds: allIds,
      keyframes,
    }
  })
  return {
    format: BRIDGE_FORMAT,
    version: BRIDGE_VERSION,
    exportedAt: new Date().toISOString(),
    source: 'xconda-blocking-board',
    units: 'm',
    coordinateSystem: {
      blocking: 'x-east_y-south_z-up',
      blender: 'x-east_y-north_z-up',
      transform: 'blender=(x,-y,z); blenderYawDeg=-yawDeg',
    },
    scene: { id: 'scene-42', name: '엑스콘다 블로킹보드 씬', fps: 24 },
    room: { widthM: 7.5, depthM: 5, heightM: 3 },
    objects,
    cameras,
    cuts,
  }
}

export interface BridgeValidation {
  ok: boolean
  errors: string[]
  scene?: BridgeScene
}

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
const isVec3 = (v: unknown): v is Vec3 => Array.isArray(v) && v.length === 3 && v.every(isNum)

/** 가져오기 검증. 오류 문구는 사전 키와 같은 한국어 원문이다. */
export function validateBridgeScene(raw: unknown): BridgeValidation {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') return { ok: false, errors: ['JSON 형식이 올바르지 않아요'] }
  const s = raw as Record<string, unknown>
  if (s.format !== BRIDGE_FORMAT) errors.push('Blender 연동 파일이 아니에요 (format 불일치)')
  if (typeof s.version !== 'string' || !s.version.startsWith('1.')) errors.push('지원하지 않는 연동 파일 버전이에요')
  if (s.units !== 'm') errors.push('단위가 m가 아니에요')
  const objects = Array.isArray(s.objects) ? (s.objects as Record<string, unknown>[]) : null
  const cameras = Array.isArray(s.cameras) ? (s.cameras as Record<string, unknown>[]) : null
  const cuts = Array.isArray(s.cuts) ? (s.cuts as Record<string, unknown>[]) : null
  if (!objects) errors.push('오브젝트 목록이 없어요')
  if (!cameras || cameras.length === 0) errors.push('카메라가 없어요')
  if (!cuts || cuts.length === 0) errors.push('컷 목록이 없어요')
  if (errors.length) return { ok: false, errors }

  const ids = new Set<string>()
  for (const o of objects!) {
    if (typeof o.id !== 'string' || ids.has(o.id)) errors.push('오브젝트 id가 비었거나 겹쳐요')
    else ids.add(o.id)
    if (!isVec3(o.position) || !isVec3(o.size) || !isNum(o.yawDeg)) errors.push('오브젝트 위치·크기 값이 올바르지 않아요')
  }
  const camIds = new Set<string>()
  for (const c of cameras!) {
    if (typeof c.id !== 'string' || camIds.has(c.id)) errors.push('카메라 id가 비었거나 겹쳐요')
    else camIds.add(c.id)
    if (!isVec3(c.position) || !isVec3(c.lookAt) || !isNum(c.lensMm) || (c.lensMm as number) <= 0) {
      errors.push('카메라 위치·렌즈 값이 올바르지 않아요')
    }
  }
  for (const cut of cuts!) {
    if (!isNum(cut.durationSec) || (cut.durationSec as number) <= 0) errors.push('컷 길이가 올바르지 않아요')
    if (typeof cut.cameraId !== 'string' || !camIds.has(cut.cameraId)) errors.push('컷이 없는 카메라를 가리켜요')
    if (Array.isArray(cut.objectIds)) {
      for (const oid of cut.objectIds) if (typeof oid !== 'string' || !ids.has(oid)) errors.push('컷이 없는 오브젝트를 가리켜요')
    }
  }
  const unique = [...new Set(errors)]
  return unique.length ? { ok: false, errors: unique } : { ok: true, errors: [], scene: raw as BridgeScene }
}

/** 블로킹 좌표 → Blender 좌표 (애드온 bridge_core와 같은 규칙) */
export const toBlender = (p: Vec3): Vec3 => [p[0], -p[1], p[2]]
export const toBlocking = (p: Vec3): Vec3 => [p[0], -p[1], p[2]]
