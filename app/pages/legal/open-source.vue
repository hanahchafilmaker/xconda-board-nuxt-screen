<!-- 오픈소스 고지 (OPS-OSS1) — 하단 약관 및 정책에서 연다.
     목록은 빌드 때 클라이언트 번들에 실제로 들어간 패키지에서 자동으로 뽑는다(scripts/vite-oss-notices.mjs).
     항목을 펼치면 저작권 표시와 라이선스 원문이 보인다. 언어는 ?lang= (서비스와 같은 사전). -->
<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { Search } from '@lucide/vue'
import logoUrl from '~/assets/img/xconda-logo.png'
import { blockingBoardNotices } from '~/data/oss-blocking'
import { LANGS, useServiceI18n } from '~/composables/useServiceI18n'
import type { Lang } from '~/composables/useServiceI18n'

interface OssPackage { name: string, version: string, license: string, copyright: string, homepage: string, text: string }
interface OssNotices { generatedAt: string, packages: OssPackage[], texts: Record<string, string> }


const route = useRoute()
const lang = ref<Lang>(LANGS.includes(route.query.lang as Lang) ? (route.query.lang as Lang) : 'ko')
const rootRef = ref<HTMLElement | null>(null)
const { applyLang: applyDom, t } = useServiceI18n(lang, rootRef, () => {})
const pageTitle = ref('오픈소스 고지 · Xconda')
useHead({ title: pageTitle })
async function applyLang() {
  await applyDom()
  pageTitle.value = t('오픈소스 고지 · Xconda')
}
const config = useRuntimeConfig()
const licenseBase = `${config.app.baseURL.replace(/\/$/, '')}/legal/licenses/`

const data = ref<OssNotices | null>(null)
const failed = ref(false)
const query = ref('')
const license = ref('전체')

const licenses = computed(() => {
  const count = new Map<string, number>()
  for (const p of data.value?.packages ?? []) count.set(p.license, (count.get(p.license) ?? 0) + 1)
  return ['전체', ...[...count.entries()].sort((a, b) => b[1] - a[1]).map(([l]) => l)]
})
const list = computed(() => {
  const q = query.value.trim().toLowerCase()
  return (data.value?.packages ?? []).filter((p) =>
    (license.value === '전체' || p.license === license.value)
    && (!q || p.name.toLowerCase().includes(q) || p.copyright.toLowerCase().includes(q)))
})
const homeHref = computed(() => (lang.value === 'ko' ? '/service/' : `/service/?lang=${lang.value}`))

onMounted(async () => {
  try {
    const res = await fetch(`${config.app.baseURL.replace(/\/$/, '')}${config.app.buildAssetsDir}oss-notices.json`)
    if (!res.ok) throw new Error(String(res.status))
    data.value = await res.json()
  } catch {
    failed.value = true
  }
  await nextTick()
  void applyLang()
})
watch(list, () => nextTick(() => void applyLang()))
// 정적 생성 페이지는 하이드레이션 중에 주소의 쿼리가 잠깐 빠졌다 돌아온다 — 돌아온 언어로 다시 맞춘다
watch(() => route.query.lang, (v) => {
  const next = LANGS.includes(v as Lang) ? (v as Lang) : 'ko'
  if (next !== lang.value) { lang.value = next; nextTick(() => void applyLang()) }
})
</script>

<template>
  <div ref="rootRef" class="min-h-screen bg-(--x-bg) text-(--x-text)">
    <header class="flex items-center gap-3 border-b border-(--x-border) px-5 py-3">
      <a :href="homeHref" aria-label="Xconda 홈으로" class="flex items-center"><img :src="logoUrl" alt="Xconda" class="h-6 w-auto"></a>
    </header>
    <main class="mx-auto w-full max-w-[960px] px-5 py-8">
      <p class="x-eyebrow">약관 및 정책</p>
      <h1 class="x-h1 mt-1">오픈소스 고지</h1>
      <p v-if="data" class="m-0 mt-2 text-(length:--x-text-sm) text-(--x-text-3)" :title="`목록 생성 ${data.generatedAt.slice(0, 10)}`">{{ data.packages.length }}개 패키지</p>

      <div class="mt-5 flex flex-wrap items-center gap-2">
        <XInput v-model="query" type="search" aria-label="패키지 찾기" placeholder="패키지 찾기" class="min-w-[220px] flex-1">
          <template #icon><Search :size="14" aria-hidden="true" /></template>
        </XInput>
        <div class="flex flex-wrap gap-1.5" role="radiogroup" aria-label="라이선스">
          <button v-for="l in licenses" :key="l" type="button" role="radio" :aria-checked="license === l" class="h-10 rounded-full border px-3 text-(length:--x-text-xs)" :class="license === l ? 'border-(--x-brand) bg-(--x-brand)/10 font-semibold text-(--x-brand)' : 'border-(--x-border) bg-(--x-chip) text-(--x-text)'" @click="license = l">{{ l }}</button>
        </div>
      </div>

      <p v-if="failed" role="alert" class="m-0 mt-6 text-(length:--x-text-sm) text-(--x-error-soft)">목록을 불러오지 못했어요</p>
      <p v-else-if="!data" class="m-0 mt-6 text-(length:--x-text-sm) text-(--x-text-3)">불러오는 중</p>

      <div v-else class="mt-5 overflow-hidden rounded-(--x-radius-md) border border-(--x-border)">
        <div class="grid grid-cols-[minmax(0,2fr)_90px_120px_minmax(0,2fr)] gap-3 border-b border-(--x-border) bg-(--x-card-muted) px-4 py-2 text-(length:--x-text-xs) font-semibold text-(--x-text-3)" aria-hidden="true">
          <span>패키지</span><span>버전</span><span>라이선스</span><span>저작권자</span>
        </div>
        <details v-for="p in list" :key="`${p.name}@${p.version}`" class="group border-b border-(--x-border) last:border-b-0" data-oss-row>
          <summary class="grid cursor-pointer list-none grid-cols-[minmax(0,2fr)_90px_120px_minmax(0,2fr)] gap-3 px-4 py-2.5 text-(length:--x-text-sm) hover:bg-(--x-hover)">
            <span class="truncate font-semibold" translate="no">{{ p.name }}</span>
            <span class="tabular-nums text-(--x-text-2)" translate="no">{{ p.version }}</span>
            <span class="truncate text-(--x-text-2)" translate="no">{{ p.license }}</span>
            <span class="truncate text-(--x-text-2)" translate="no">{{ p.copyright || '—' }}</span>
          </summary>
          <div class="bg-(--x-card-muted) px-4 py-3">
            <a :href="p.homepage" target="_blank" rel="noopener" class="text-(length:--x-text-xs) font-semibold text-(--x-brand) hover:underline">패키지 페이지</a>
            <pre v-if="p.text && data.texts[p.text]" class="m-0 mt-2 max-h-[280px] overflow-auto whitespace-pre-wrap text-(length:--x-text-xs) leading-relaxed text-(--x-text-2)" translate="no">{{ data.texts[p.text] }}</pre>
          </div>
        </details>
        <p v-if="!list.length" class="m-0 px-4 py-6 text-center text-(length:--x-text-sm) text-(--x-text-3)">맞는 패키지가 없어요</p>
      </div>
      <section class="mt-10" aria-labelledby="oss-blocking">
        <h2 id="oss-blocking" class="m-0 text-lg font-semibold">블로킹보드</h2>
        <p class="m-0 mt-2 text-(length:--x-text-sm) text-(--x-text-2)">Xconda 블로킹보드는 아래 오픈소스 소프트웨어와 데이터를 사용합니다. 각 저작권은 해당 권리자에게 있으며, 각 라이선스 조건을 따릅니다.</p>
        <ul class="m-0 mt-4 list-none overflow-hidden rounded-(--x-radius-md) border border-(--x-border) p-0">
          <li v-for="p in blockingBoardNotices" :key="p.name" class="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-(--x-border) px-4 py-2.5 text-(length:--x-text-sm) last:border-b-0" translate="no">
            <a :href="p.homepage" target="_blank" rel="noopener" class="font-semibold hover:underline">{{ p.name }}</a>
            <span class="tabular-nums text-(--x-text-2)">{{ p.version }}</span>
            <span class="text-(--x-text-2)">{{ p.license }}</span>
            <span class="min-w-0 break-words text-(--x-text-2)">{{ p.copyright ? `© ${p.copyright}` : '' }}</span>
            <a :href="`${licenseBase}${p.file}.txt`" target="_blank" rel="noopener" class="ml-auto text-(length:--x-text-xs) font-semibold text-(--x-brand) hover:underline" :aria-label="`${p.name} license`">LICENSE</a>
            <a v-if="p.file === 'dexie'" :href="`${licenseBase}dexie-notice.txt`" target="_blank" rel="noopener" class="text-(length:--x-text-xs) font-semibold text-(--x-brand) hover:underline">NOTICE</a>
          </li>
        </ul>

        <h3 class="m-0 mt-6 text-base font-semibold">모션 데이터</h3>
        <p class="m-0 mt-2 text-(length:--x-text-sm) text-(--x-text-2)" translate="no">CMU Graphics Lab Motion Capture Database · BVH conversion by Bruce Hahne (cgspeed)</p>
        <blockquote class="m-0 mt-2 border-l-2 border-(--x-border) pl-3 text-(length:--x-text-sm) text-(--x-text-2)" lang="en" translate="no">
          The data used in this project was obtained from mocap.cs.cmu.edu.<br>The database was created with funding from NSF EIA-0196217.
        </blockquote>

        <h3 class="m-0 mt-6 text-base font-semibold">3D 모델</h3>
        <p class="m-0 mt-2 text-(length:--x-text-sm) text-(--x-text-2)" translate="no">Kenney Furniture Kit (CC0) · three.js example models (originally Adobe Mixamo)</p>

        <h3 class="m-0 mt-6 text-base font-semibold">문의</h3>
        <p class="m-0 mt-2 text-(length:--x-text-sm)"><a href="mailto:cubeberry@cuberry.kr" class="text-(--x-brand) hover:underline" translate="no">cubeberry@cuberry.kr</a></p>
      </section>
    </main>
  </div>
</template>
