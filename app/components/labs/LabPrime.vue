<script setup lang="ts">
// PrimeVue 표·폼 — 생성 기록 표 예시. labs 페이지에서만 비동기 로드된다.
// PrimeVue 플러그인은 이 컴포넌트 마운트 시점에 앱에 설치한다(본체 화면 무영향).
import { getCurrentInstance, onMounted, ref } from 'vue'
import PrimeDataTable from 'primevue/datatable'
import PrimeColumn from 'primevue/column'
import PrimeInputText from 'primevue/inputtext'

const ready = ref(false)
const rows = [
  { name: 'Division 0 컷 3', model: 'Seedance 2.5', credits: 736, status: '완료' },
  { name: '캐릭터 시트', model: 'Seedream 5.5', credits: 13, status: '완료' },
  { name: '배경 교체', model: 'Nano Banana Pro', credits: 54, status: '생성 중' },
]
const keyword = ref('')

onMounted(async () => {
  const app = getCurrentInstance()?.appContext.app
  const [{ default: PrimeVue }, { default: Aura }] = await Promise.all([
    import('primevue/config'),
    import('@primeuix/themes/aura'),
  ])
  if (app && !(app as any).__primevueInstalled) {
    app.use(PrimeVue, { theme: { preset: Aura, options: { darkModeSelector: '.dark' } } })
    ;(app as any).__primevueInstalled = true
  }
  ready.value = true
})
</script>

<template>
  <div v-if="ready">
    <PrimeInputText v-model="keyword" placeholder="기록 검색" class="mb-3 w-full" />
    <PrimeDataTable :value="rows.filter(r => !keyword || r.name.includes(keyword))" size="small">
      <PrimeColumn field="name" header="이름" />
      <PrimeColumn field="model" header="모델" />
      <PrimeColumn field="credits" header="크레딧" />
      <PrimeColumn field="status" header="상태" />
    </PrimeDataTable>
  </div>
  <p v-else class="text-sm text-white/50">PrimeVue 불러오는 중…</p>
</template>
