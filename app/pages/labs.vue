<script setup lang="ts">
// 신규 라이브러리 시험 화면 (/labs) — 본체 /service와 분리.
// 무거운 라이브러리는 전부 동적 import라 본체 초기 번들에 실리지 않는다.
// Yjs는 서버 없이 두 문서 동기화까지만(실서비스는 y-websocket 서버 필요),
// Sentry는 DSN이 있을 때만 켜진다(자리만).
import { defineAsyncComponent, onMounted, ref } from 'vue'

const LabFlow = defineAsyncComponent(() => import('~/components/labs/LabFlow.vue'))
const LabPrime = defineAsyncComponent(() => import('~/components/labs/LabPrime.vue'))

useHead({
  title: 'Xconda Labs',
  link: [{ rel: 'manifest', href: '/manifest.webmanifest' }],
})

const status = ref<Record<string, string>>({})

// ---- Yjs: 두 문서 실시간 동기화 (로컬 목업, 서버 없음) ----
const yA = ref('')
const yB = ref('')
let yDocA: any
let yDocB: any
async function initYjs() {
  const Y = await import('yjs')
  yDocA = new Y.Doc()
  yDocB = new Y.Doc()
  const textA = yDocA.getText('prompt')
  const textB = yDocB.getText('prompt')
  textA.insert(0, '새벽 항구, 안개 속 등대')
  Y.applyUpdate(yDocB, Y.encodeStateAsUpdate(yDocA))
  yA.value = textA.toString()
  yB.value = textB.toString()
  yDocA.on('update', (u: Uint8Array) => Y.applyUpdate(yDocB, u))
  yDocB.on('update', (u: Uint8Array) => Y.applyUpdate(yDocA, u))
  textA.observe(() => { yA.value = textA.toString() })
  textB.observe(() => { yB.value = textB.toString() })
  status.value.yjs = '동작 중 (로컬 두 문서 동기화, 서버 연결은 별도)'
}
function editY(which: 'a' | 'b', value: string) {
  const text = (which === 'a' ? yDocA : yDocB)?.getText('prompt')
  if (!text) return
  text.delete(0, text.length)
  text.insert(0, value)
}

// ---- Dexie: IndexedDB 로컬 저장 ----
const dexieInput = ref('')
const dexieRows = ref<{ id?: number, text: string }[]>([])
let dexieDb: any
async function initDexie() {
  const { default: Dexie } = await import('dexie')
  dexieDb = new Dexie('xconda-labs')
  dexieDb.version(1).stores({ prompts: '++id, createdAt' })
  await loadDexie()
  status.value.dexie = '동작 중 (브라우저 IndexedDB)'
}
async function loadDexie() {
  dexieRows.value = await dexieDb.prompts.orderBy('id').reverse().limit(5).toArray()
}
async function saveDexie() {
  if (!dexieInput.value.trim()) return
  await dexieDb.prompts.add({ text: dexieInput.value.trim(), createdAt: Date.now() })
  dexieInput.value = ''
  await loadDexie()
}
async function deleteDexie(id?: number) {
  await dexieDb.prompts.delete(id)
  await loadDexie()
}

// ---- Workbox: PWA 서비스워커 등록 ----
async function initWorkbox() {
  if (!('serviceWorker' in navigator)) {
    status.value.workbox = '이 브라우저는 서비스워커 미지원'
    return
  }
  const { Workbox } = await import('workbox-window')
  const wb = new Workbox('/sw.js')
  wb.addEventListener('controlling', () => { status.value.workbox = '동작 중 (서비스워커 제어 중, 오프라인 캐시)' })
  await wb.register()
  status.value.workbox = status.value.workbox || '등록 완료 (새로고침하면 오프라인 캐시 동작)'
}

// ---- Lottie: 모션그래픽 ----
const lottieBox = ref<HTMLElement | null>(null)
async function initLottie() {
  const { default: lottie } = await import('lottie-web')
  // 노랑 원이 커졌다 작아지는 최소 Lottie 데이터 (외부 파일 없음)
  const animationData = {
    v: '5.7.4', fr: 30, ip: 0, op: 60, w: 200, h: 120, nm: 'pulse', ddd: 0, assets: [],
    layers: [{
      ddd: 0, ind: 1, ty: 4, nm: 'dot', sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 60, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [
          { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 0, s: [40, 40, 100] },
          { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 30, s: [100, 100, 100] },
          { t: 60, s: [40, 40, 100] },
        ] },
      },
      ao: 0,
      shapes: [{
        ty: 'gr', nm: 'g', np: 2,
        it: [
          { ty: 'el', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [80, 80] } },
          { ty: 'fl', c: { a: 0, k: [0.992, 0.796, 0.114, 1] }, o: { a: 0, k: 100 } },
          { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
        ],
      }],
      ip: 0, op: 60, st: 0, bm: 0,
    }],
  }
  if (lottieBox.value) {
    lottie.loadAnimation({ container: lottieBox.value, renderer: 'svg', loop: true, autoplay: true, animationData })
    status.value.lottie = '동작 중 (인라인 Lottie 데이터 재생)'
  }
}

// ---- Fabric.js: 이미지 편집 캔버스 ----
// 캔버스 fill은 CSS var()를 해석하지 못하므로 토큰 값을 읽어 넘긴다.
const tokenColor = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim()
const fabricCanvas = ref<HTMLCanvasElement | null>(null)
let fabricObj: any
async function initFabric() {
  const fabric = await import('fabric')
  if (!fabricCanvas.value) return
  fabricObj = new fabric.Canvas(fabricCanvas.value, { width: 520, height: 260, backgroundColor: tokenColor('--x-card') })
  const rect = new fabric.Rect({ left: 40, top: 40, width: 180, height: 120, fill: tokenColor('--x-brand'), rx: 12, ry: 12 })
  const text = new fabric.IText('자막 텍스트', { left: 260, top: 90, fill: tokenColor('--x-white'), fontSize: 28 })
  fabricObj.add(rect, text)
  status.value.fabric = '동작 중 (도형·텍스트 드래그/편집 가능)'
}
async function fabricAddText() {
  const fabric = await import('fabric')
  fabricObj?.add(new fabric.IText('새 텍스트', { left: 60, top: 190, fill: tokenColor('--x-brand'), fontSize: 24 }))
}
function fabricDownload() {
  if (!fabricObj) return
  const a = document.createElement('a')
  a.href = fabricObj.toDataURL({ format: 'png', multiplier: 2 })
  a.download = 'xconda-fabric.png'
  a.click()
}

// ---- Sentry: 오류 수집 자리 (DSN 있을 때만) ----
const config = useRuntimeConfig()
async function initSentry() {
  const dsn = (config.public as any).sentryDsn as string
  if (!dsn) {
    status.value.sentry = '자리만 준비 (NUXT_PUBLIC_SENTRY_DSN 설정 시 켜짐, 지금은 전송 없음)'
    return
  }
  const Sentry = await import('@sentry/vue')
  const app = useNuxtApp().vueApp
  Sentry.init({ app, dsn, tracesSampleRate: 0.1 })
  status.value.sentry = '동작 중 (DSN 연결됨)'
}

onMounted(async () => {
  status.value.flow = '동작 중 (노드 드래그·연결 가능)'
  status.value.prime = '동작 중 (표·검색 입력)'
  await Promise.allSettled([initYjs(), initDexie(), initWorkbox(), initLottie(), initFabric(), initSentry()])
})
</script>

<template>
  <main class="mx-auto max-w-3xl px-5 py-10 text-white">
    <h1 class="text-2xl font-bold">라이브러리 시험실</h1>
    <p class="mt-2 text-sm text-white/60">신규 라이브러리 8종을 실제 화면에 붙인 시험 페이지야. 본체 서비스 화면과는 분리돼 있어.</p>

    <section class="mt-10">
      <h2 class="text-lg font-semibold">Yjs · 실시간 공동 편집</h2>
      <p class="mb-3 text-sm text-white/50">{{ status.yjs || '불러오는 중…' }}</p>
      <div class="grid gap-3 sm:grid-cols-2">
        <label class="text-sm">편집자 A
          <textarea :value="yA" rows="3" class="mt-1 w-full rounded-xl border border-white/10 bg-white/5 p-3" @input="editY('a', ($event.target as HTMLTextAreaElement).value)" />
        </label>
        <label class="text-sm">편집자 B
          <textarea :value="yB" rows="3" class="mt-1 w-full rounded-xl border border-white/10 bg-white/5 p-3" @input="editY('b', ($event.target as HTMLTextAreaElement).value)" />
        </label>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-lg font-semibold">Dexie · 로컬 저장</h2>
      <p class="mb-3 text-sm text-white/50">{{ status.dexie || '불러오는 중…' }}</p>
      <div class="flex gap-2">
        <input v-model="dexieInput" placeholder="프롬프트 메모" class="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2" @keyup.enter="saveDexie">
        <button class="rounded-xl bg-(--x-brand) px-4 py-2 font-semibold text-(--x-on-brand) x-btn-primary" @click="saveDexie">저장</button>
      </div>
      <ul class="mt-3 space-y-2">
        <li v-for="row in dexieRows" :key="row.id" class="flex items-center justify-between rounded-xl border border-white/10 px-3 py-2 text-sm">
          <span>{{ row.text }}</span>
          <button class="text-white/50" @click="deleteDexie(row.id)">삭제</button>
        </li>
      </ul>
    </section>

    <section class="mt-10">
      <h2 class="text-lg font-semibold">Workbox · PWA 오프라인</h2>
      <p class="text-sm text-white/50">{{ status.workbox || '등록 중…' }}</p>
    </section>

    <section class="mt-10">
      <h2 class="text-lg font-semibold">Lottie · 모션그래픽</h2>
      <p class="mb-3 text-sm text-white/50">{{ status.lottie || '불러오는 중…' }}</p>
      <div ref="lottieBox" class="h-[120px] w-[200px]" />
    </section>

    <section class="mt-10">
      <h2 class="text-lg font-semibold">Vue Flow · 노드 다이어그램</h2>
      <p class="mb-3 text-sm text-white/50">{{ status.flow || '불러오는 중…' }}</p>
      <ClientOnly><LabFlow /></ClientOnly>
    </section>

    <section class="mt-10">
      <h2 class="text-lg font-semibold">Fabric.js · 이미지 편집</h2>
      <p class="mb-3 text-sm text-white/50">{{ status.fabric || '불러오는 중…' }}</p>
      <canvas ref="fabricCanvas" class="max-w-full rounded-xl border border-white/10" />
      <div class="mt-3 flex gap-2">
        <button class="rounded-xl border border-white/15 px-4 py-2 text-sm" @click="fabricAddText">텍스트 추가</button>
        <button class="rounded-xl border border-white/15 px-4 py-2 text-sm" @click="fabricDownload">PNG 다운로드</button>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-lg font-semibold">PrimeVue · 표·폼</h2>
      <p class="mb-3 text-sm text-white/50">{{ status.prime || '불러오는 중…' }}</p>
      <ClientOnly><LabPrime /></ClientOnly>
    </section>

    <section class="mt-10 pb-16">
      <h2 class="text-lg font-semibold">Sentry · 오류 수집</h2>
      <p class="text-sm text-white/50">{{ status.sentry || '확인 중…' }}</p>
    </section>
  </main>
</template>
