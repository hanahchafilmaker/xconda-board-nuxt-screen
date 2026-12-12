import { defineStore } from 'pinia'
import type { LibraryAsset } from '~/data/library-assets'

export type ReferenceTarget = 'image' | 'video' | 'flex' | 'blocking' | 'turn'

/**
 * 라이브러리 → 생성 도구 레퍼런스 전달 스토어.
 * 라이브러리에서 "레퍼런스로 쓰기"로 고른 에셋을 도구별로 실어 두면,
 * 도착 화면의 LibraryReferencePanel이 소비(consume)해 슬롯에 꽂는다.
 * 소비하면 비워지므로 같은 에셋이 화면 재진입 때 중복으로 꽂히지 않는다.
 */
export const useReferenceTransferStore = defineStore('reference-transfer', {
  state: () => ({
    pending: {} as Partial<Record<ReferenceTarget, LibraryAsset[]>>,
  }),
  actions: {
    stage(target: ReferenceTarget, assets: LibraryAsset[]) {
      if (!assets.length) return
      const existing = this.pending[target] ?? []
      const seen = new Set(existing.map(a => a.id))
      this.pending[target] = [...existing, ...assets.filter(a => !seen.has(a.id))]
    },
    consume(target: ReferenceTarget): LibraryAsset[] {
      const list = this.pending[target] ?? []
      if (list.length) this.pending[target] = []
      return list
    },
    peek(target: ReferenceTarget): LibraryAsset[] {
      return this.pending[target] ?? []
    },
  },
})
