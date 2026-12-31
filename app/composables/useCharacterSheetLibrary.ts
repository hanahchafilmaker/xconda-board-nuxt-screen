// 캐릭터 시트 개인 라이브러리 — 이 프리뷰 범위에서는 브라우저 IndexedDB에 저장한다.
// 계정별 서버 저장이 아니다. 같은 브라우저에서 새로고침·재접속해도 목록이 유지되고,
// 다른 기기·다른 브라우저와는 동기화되지 않는다. 운영 연동 때 서버 저장으로 교체한다.
export interface CharacterSheetRecord {
  id: number
  name: string
  /** 생성된 시트 이미지 (data URI) */
  image: string
  createdAt: number
  model: string
  promptVersion: string
  /** 재생성용 입력 스냅샷 (로컬에만 보관) */
  inputs: {
    referenceImage: string
    outfitText: string
    outfitImage: string
    accessoryText: string
    accessoryImage: string
  }
}

const DB_NAME = 'xconda-character-sheets'
const STORE = 'sheets'

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) {
        req.result.createObjectStore(STORE, { keyPath: 'id' })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function tx<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb()
  try {
    return await new Promise<T>((resolve, reject) => {
      const req = run(db.transaction(STORE, mode).objectStore(STORE))
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
  } finally {
    db.close()
  }
}

export async function listCharacterSheets(): Promise<CharacterSheetRecord[]> {
  const all = await tx<CharacterSheetRecord[]>('readonly', s => s.getAll() as IDBRequest<CharacterSheetRecord[]>)
  return all.sort((a, b) => b.createdAt - a.createdAt || b.id - a.id)
}

/** 새 항목으로 저장한다. 재생성도 덮어쓰지 않고 새 id로 쌓인다. */
export async function addCharacterSheet(record: Omit<CharacterSheetRecord, 'id' | 'createdAt'>): Promise<CharacterSheetRecord> {
  const saved: CharacterSheetRecord = { ...record, id: Date.now() * 1000 + Math.floor(Math.random() * 1000), createdAt: Date.now() }
  await tx('readwrite', s => s.add(saved))
  return saved
}

export async function renameCharacterSheet(id: number, name: string): Promise<void> {
  const current = await tx<CharacterSheetRecord | undefined>('readonly', s => s.get(id) as IDBRequest<CharacterSheetRecord | undefined>)
  if (!current) throw new Error('시트를 찾을 수 없어요.')
  await tx('readwrite', s => s.put({ ...current, name }))
}

export async function deleteCharacterSheet(id: number): Promise<void> {
  await tx('readwrite', s => s.delete(id))
}
