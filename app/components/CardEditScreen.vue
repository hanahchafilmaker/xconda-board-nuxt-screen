<!-- 카드 편집 — 타임라인이 아니라 컷 카드 목록 + 에이전트 대화로 편집한다.
     조작은 카드/Vibe, 실행은 서버. 프로젝트 원본은 서버 라이브러리.
     프리미어 프로젝트 파일(XML/EDL) 내보내기 1차, 실시간 동기화 후순위. 현재 편집툴 없음. -->
<script setup>
import { computed, ref } from 'vue'
import { useMediaQuery } from '@vueuse/core'
import { ArrowDown, ArrowLeft, ArrowUp, Clapperboard, Download, GripVertical, RefreshCw, Send, X } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = defineProps({
  project: { type: String, required: true },
  kind: { type: String, default: '영상' }, // 영상 | 블로킹보드
  thumbs: { type: Array, default: () => [] },
  device: { type: String, default: 'pc' },
})
const emit = defineEmits(['close'])

// PC 정본 반응형: 기기 prop이 아니라 폭으로 판정한다. 좁으면 카드 목록 위, 대화 아래.
const narrow = useMediaQuery('(max-width: 1023px)')
const isMo = computed(() => props.device === 'mo' || narrow.value)
const seedCuts = [
  { name: '오프닝 — 전경', sec: 5 }, { name: '주인공 등장', sec: 4 },
  { name: '제품 클로즈업', sec: 5 }, { name: '사용 장면', sec: 6 },
  { name: '반응 컷', sec: 3 }, { name: '엔딩 카드', sec: 4 },
]
let uid = 0
const cuts = ref(seedCuts.map((c, i) => ({
  id: ++uid, ...c, thumb: props.thumbs[i % Math.max(1, props.thumbs.length)] || '',
  state: '완료', take: 1,
})))
const selectedId = ref(cuts.value[0]?.id)
const selected = computed(() => cuts.value.find(c => c.id === selectedId.value))
const totalSec = computed(() => cuts.value.reduce((a, c) => a + c.sec, 0))
const dragId = ref(null)

function move(id, dir) {
  const i = cuts.value.findIndex(c => c.id === id)
  const j = i + dir
  if (i < 0 || j < 0 || j >= cuts.value.length) return
  const next = [...cuts.value]
  ;[next[i], next[j]] = [next[j], next[i]]
  cuts.value = next
}
function onDrop(targetId) {
  if (!dragId.value || dragId.value === targetId) return
  const from = cuts.value.findIndex(c => c.id === dragId.value)
  const to = cuts.value.findIndex(c => c.id === targetId)
  const next = [...cuts.value]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  cuts.value = next
  dragId.value = null
  log('agent', `컷 순서를 바꿨어요. 지금 순서: ${cuts.value.map((c, i) => `${i + 1}. ${c.name}`).join(' · ')}`)
}
function regenerate(cut) {
  if (!cut) return
  cut.state = '재생성 중'
  setTimeout(() => { cut.state = '완료'; cut.take += 1; log('agent', `${cut.name} 컷을 다시 만들었어요 (테이크 ${cut.take}). 서버에서 실행됐고 라이브러리에 저장됐어요.`) }, 900)
}

// 에이전트 대화: 지시가 카드에 반영되는 흐름
const messages = ref([
  { role: 'agent', text: `서버 라이브러리에서 「${props.project}」 프로젝트를 불러왔어요. 컷 ${cuts.value.length}개, 총 ${totalSec.value}초예요. 카드 순서를 끌어서 바꾸거나, 저에게 지시해 주세요.` },
])
const input = ref('')
function log(role, text) { messages.value = [...messages.value, { role, text }] }
function send() {
  const text = input.value.trim()
  if (!text) return
  input.value = ''
  log('user', text)
  const num = text.match(/(\d+)\s*번/)?.[1]
  const idx = num ? Number(num) - 1 : cuts.value.findIndex(c => c.id === selectedId.value)
  const cut = cuts.value[idx]
  if (!cut) { log('agent', '어느 컷인지 못 찾았어요. “3번 컷 재생성”처럼 말해 주세요.'); return }
  selectedId.value = cut.id
  if (/재생성|다시/.test(text)) { log('agent', `${idx + 1}번 「${cut.name}」 컷을 재생성할게요. 견적 확인 후 서버에서 실행돼요.`); regenerate(cut) }
  else if (/앞으로|위로/.test(text)) { move(cut.id, -1); log('agent', `${idx + 1}번 컷을 앞으로 옮겼어요.`) }
  else if (/뒤로|아래로/.test(text)) { move(cut.id, 1); log('agent', `${idx + 1}번 컷을 뒤로 옮겼어요.`) }
  else if (/길게|늘려/.test(text)) { cut.sec += 1; log('agent', `${idx + 1}번 컷 길이를 ${cut.sec}초로 늘렸어요. 총 ${totalSec.value}초예요.`) }
  else if (/짧게|줄여/.test(text)) { cut.sec = Math.max(1, cut.sec - 1); log('agent', `${idx + 1}번 컷 길이를 ${cut.sec}초로 줄였어요. 총 ${totalSec.value}초예요.`) }
  else log('agent', `「${cut.name}」 컷을 선택했어요. 재생성·순서·길이를 지시할 수 있어요.`)
}

function exportPremiere() {
  // 서버 프로젝트 기준 프리미어 XML(xmeml) 내보내기 — 프리뷰에서는 목업 파일 생성
  let at = 0
  const clips = cuts.value.map((c, i) => {
    const start = at; at += c.sec * 30
    return `      <clipitem id="clip-${i + 1}"><name>${c.name}</name><start>${start}</start><end>${at}</end><in>0</in><out>${c.sec * 30}</out></clipitem>`
  }).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<!-- Xconda 서버 라이브러리 프로젝트: ${props.project} (프리뷰 목업) -->\n<xmeml version="4"><sequence><name>${props.project}</name><rate><timebase>30</timebase></rate><media><video><track>\n${clips}\n</track></video></media></sequence></xmeml>`
  const url = URL.createObjectURL(new Blob([xml], { type: 'application/xml' }))
  const a = document.createElement('a')
  a.href = url; a.download = `${props.project}-premiere.xml`; a.click()
  URL.revokeObjectURL(url)
  toast.success('프리미어 프로젝트 파일(XML)을 내보냈어요 — 프리뷰 목업이에요')
}
</script>

<template>
  <div class="fixed inset-0 z-[60] flex flex-col bg-(--x-bg)" role="dialog" aria-label="카드 편집">
    <div class="flex min-h-[56px] flex-wrap items-center gap-2 border-b border-(--x-border) px-4 py-2">
      <button type="button" class="flex h-11 items-center gap-1.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-semibold text-(--x-text) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="emit('close')">
        <ArrowLeft :size="15" />라이브러리
      </button>
      <div class="min-w-0">
        <p class="truncate text-(length:--x-text-base) font-bold text-(--x-text)">{{ project }} · 카드 편집</p>
        <p class="text-(length:--x-text-xs) text-(--x-text-3)">{{ kind }} 프로젝트 · 서버 라이브러리가 원본 · 컷 {{ cuts.length }}개 · 총 {{ totalSec }}초</p>
      </div>
      <span class="flex-1" />
      <button type="button" class="flex h-11 items-center gap-1.5 rounded-xl bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" @click="exportPremiere">
        <Download :size="15" />프리미어 프로젝트 내보내기
      </button>
      <button type="button" aria-label="카드 편집 닫기" class="flex h-11 w-11 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="emit('close')"><X :size="16" /></button>
    </div>

    <div class="grid min-h-0 flex-1" :class="isMo ? 'grid-cols-1 overflow-y-auto' : 'grid-cols-[320px_minmax(0,1fr)_280px]'">
      <!-- 에이전트 대화 -->
      <section class="flex min-h-0 flex-col border-(--x-border)" :class="isMo ? 'order-2 border-t' : 'border-r'" aria-label="에이전트 대화">
        <p class="px-4 pt-3 text-(length:--x-text-xs) font-bold text-(--x-text-2)">에이전트 대화 — 지시하면 카드에 반영돼요</p>
        <div class="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-3" :class="isMo ? 'max-h-[240px]' : ''">
          <p v-for="(m, i) in messages" :key="i" class="rounded-xl px-3 py-2 text-(length:--x-text-sm) leading-relaxed"
             :class="m.role === 'user' ? 'ml-8 bg-(--x-brand)/15 text-(--x-text)' : 'mr-4 bg-(--x-elevated) text-(--x-text-2)'">{{ m.text }}</p>
        </div>
        <div class="flex gap-2 border-t border-(--x-border) p-3">
          <input v-model="input" type="text" placeholder="예: 3번 컷 재생성 / 2번 컷 앞으로" aria-label="에이전트에게 지시"
                 class="h-11 min-w-0 flex-1 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) placeholder:text-(--x-text-3) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
                 @keydown.enter="send">
          <button type="button" aria-label="지시 보내기" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--x-brand) text-(--x-on-brand) hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" @click="send"><Send :size="16" /></button>
        </div>
      </section>

      <!-- 컷 카드 목록 -->
      <section class="min-h-0 overflow-y-auto p-4" :class="isMo ? 'order-1' : ''" aria-label="컷 카드 목록">
        <p class="mb-3 flex items-center gap-2 text-(length:--x-text-xs) text-(--x-text-3)"><Clapperboard :size="14" />카드를 끌어서 순서를 바꾸세요. 타임라인이 아니라 카드로 편집해요.</p>
        <div class="grid gap-3" :class="isMo ? 'grid-cols-2' : 'grid-cols-3'">
          <article v-for="(cut, i) in cuts" :key="cut.id" draggable="true"
                   class="overflow-hidden rounded-2xl border bg-(--x-card-muted) transition"
                   :class="cut.id === selectedId ? 'border-(--x-brand) ring-1 ring-(--x-brand)' : 'border-(--x-border)'"
                   @dragstart="dragId = cut.id" @dragover.prevent @drop="onDrop(cut.id)" @click="selectedId = cut.id">
            <div class="relative aspect-video bg-(--x-elevated)">
              <img v-if="cut.thumb" :src="cut.thumb" :alt="cut.name" class="h-full w-full object-cover" loading="lazy">
              <span class="absolute left-2 top-2 rounded-md bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-white">{{ i + 1 }}번 컷</span>
              <span class="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-(length:--x-text-xs) text-white">{{ cut.sec }}초</span>
              <span class="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white" aria-hidden="true"><GripVertical :size="13" /></span>
            </div>
            <div class="p-3">
              <p class="truncate text-(length:--x-text-sm) font-semibold text-(--x-text)">{{ cut.name }}</p>
              <p class="mt-0.5 text-(length:--x-text-xs) text-(--x-text-3)">테이크 {{ cut.take }} · {{ cut.state }}</p>
              <div class="mt-2 flex gap-1.5">
                <button type="button" :aria-label="`${i + 1}번 컷 앞으로`" class="flex h-11 w-11 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click.stop="move(cut.id, -1)"><ArrowUp :size="15" /></button>
                <button type="button" :aria-label="`${i + 1}번 컷 뒤로`" class="flex h-11 w-11 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click.stop="move(cut.id, 1)"><ArrowDown :size="15" /></button>
                <button type="button" class="flex h-11 flex-1 items-center justify-center gap-1 rounded-xl border border-(--x-border) bg-(--x-elevated) text-(length:--x-text-xs) font-semibold text-(--x-text) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click.stop="selectedId = cut.id; regenerate(cut)"><RefreshCw :size="13" />재생성</button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- 선택 컷 -->
      <aside v-if="!isMo" class="min-h-0 overflow-y-auto border-l border-(--x-border) p-4" aria-label="선택한 컷">
        <p class="text-(length:--x-text-xs) font-bold text-(--x-text-2)">선택한 컷</p>
        <template v-if="selected">
          <img v-if="selected.thumb" :src="selected.thumb" :alt="selected.name" class="mt-3 aspect-video w-full rounded-xl object-cover">
          <p class="mt-3 text-(length:--x-text-sm) font-bold text-(--x-text)">{{ selected.name }}</p>
          <p class="mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">길이 {{ selected.sec }}초 · 테이크 {{ selected.take }} · {{ selected.state }}<br>조작은 카드와 에이전트 대화로, 실행은 서버에서 해요. 현재 별도 편집툴은 없어요.</p>
          <button type="button" class="mt-3 flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" @click="regenerate(selected)"><RefreshCw :size="14" />이 컷 재생성</button>
        </template>
      </aside>
    </div>
  </div>
</template>
