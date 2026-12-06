// 예시 스토어 — 새 화면에서 상태가 필요해지면 이 패턴으로 app/stores/ 에 추가하세요.
// 상태가 필요 없으면 이 파일을 지워도 됩니다.
import { defineStore } from 'pinia'

export const useExampleStore = defineStore('example', {
  state: () => ({
    count: 0,
  }),
  actions: {
    increment() {
      this.count++
    },
  },
})
