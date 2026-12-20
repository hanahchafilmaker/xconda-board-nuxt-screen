<!-- 커뮤니티 — 밈 프롬프트/에셋 모달, 영상 만들기는 비디오 제너레이터로 이동.
     에셋 탭은 오른쪽 밈 패널 없이 전체 폭. 카드에는 썸네일+프로젝트로 가져오기만 두고
     레퍼런스·블로킹보드·블렌더 액션은 모달로 모았다 (Cha 2026-12-17).
     실제 생성·결제·공유 전송은 목업. 에셋 가격·판매 정책 미확정이라 금액 없이 무료/유료 구분만 표시. -->
<script setup>
import { ref, computed } from 'vue'
import { Play, Share2, Upload, FolderOpen, User, Home, Package, Plus, Check, Box, Download, RotateCcw, X, Copy } from '@lucide/vue'
import { toast } from 'vue-sonner'
import poster from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

const props = defineProps({ device: { type: String, default: 'pc' } })
const mo = computed(() => props.device === 'mo')
const ta = computed(() => props.device === 'ta')
const videoGenHref = computed(() => props.device === 'mo' ? '#mo-13' : props.device === 'ta' ? '#screen-ta-13' : '#screen-13')
const blockingHref = computed(() => props.device === 'mo' ? '#mo-42' : props.device === 'ta' ? '#screen-ta-42' : '#screen-42')

const tab = ref('meme') // meme | asset
const memes = [
  { id: 'm1', name: '뒤돌아보기', prompt: '카메라를 향해 천천히 뒤돌아보며 놀란 표정, 5초, 클로즈업', uses: '1,204', refRole: '인물', refHint: '인물 시트' },
  { id: 'm2', name: '슬로모션 입장', prompt: '문이 열리고 슬로모션으로 걸어 들어오는 주인공, 바람에 옷자락이 날린다, 5초', uses: '986', refRole: '인물', refHint: '인물 시트' },
  { id: 'm3', name: '줌인 반전', prompt: '평온한 얼굴에서 빠르게 줌인, 마지막에 씨익 웃는다, 5초', uses: '743', refRole: '얼굴', refHint: '인물 시트' },
  { id: 'm4', name: '비 오는 골목', prompt: '비 오는 골목을 우산 없이 걷다가 하늘을 올려다본다, 5초', uses: '512', refRole: '배경', refHint: '공간 시트' },
]
const selected = ref(memes[0])
const prompt = ref(memes[0].prompt)
function pickMeme(m) { selected.value = m; prompt.value = m.prompt }

const assets = ref([
  { id: 'a1', name: '검은 코트 주인공', cat: '캐릭터', paid: false, prompt: '@Image1 캐릭터가 비 오는 골목을 천천히 걸어 들어온다, 검은 코트 자락이 바람에 날린다, 5초' },
  { id: 'a2', name: '카페 바리스타', cat: '캐릭터', paid: true, prompt: '@Image1 바리스타가 컵을 건네며 미소 짓는다, 카페 창가 자연광, 5초' },
  { id: 'a3', name: '비 오는 골목 (3D)', cat: '배경', paid: true, prompt: '@Image1 배경 골목에서 주인공이 우산 없이 걸어온다, 젖은 바닥 반사, 5초' },
  { id: 'a4', name: '낡은 요양원 거실', cat: '배경', paid: false, prompt: '@Image1 거실에서 인물이 창밖을 바라본다, 오후 햇살, 조용한 분위기, 5초' },
  { id: 'a5', name: '나무 나비핀', cat: '소품', paid: false, prompt: '@Image1 나무 나비핀을 머리에 꽂은 인물이 뒤돌아본다, 클로즈업, 5초' },
  { id: 'a6', name: '흰 봉고차', cat: '소품', paid: true, prompt: '@Image1 흰 봉고차가 골목을 지나가고 주인공이 손을 흔든다, 5초' },
])
const assetCat = ref('전체')
const shownAssets = computed(() => assetCat.value === '전체' ? assets.value : assets.value.filter(a => a.cat === assetCat.value))
const imported = ref(new Set())
function importAsset(a) {
  imported.value = new Set([...imported.value, a.id])
  toast.success(`「${a.name}」을(를) 프로젝트로 가져왔어요 (목업)`)
}

// 상세 모달: 밈 프롬프트 / 에셋 공용
const detail = ref(null) // { kind: 'meme'|'asset', item }
function openMeme(m) { pickMeme(m); detail.value = { kind: 'meme', item: m } }
function openAsset(a) { detail.value = { kind: 'asset', item: a } }
const detailPrompt = computed(() => detail.value?.kind === 'meme' ? prompt.value : detail.value?.item.prompt || '')
const copied = ref(false)
async function copyPrompt() {
  try { await navigator.clipboard.writeText(detailPrompt.value) } catch { /* 클립보드 불가 환경은 표시만 */ }
  copied.value = true
  setTimeout(() => { copied.value = false }, 1600)
}

// 블렌더 애드온 xconda_board_io 왕복 규격 자리표시 JSON (오브젝트·카메라·컷 타임라인·키프레임). 계산 로직 아님.
function exportBlenderJson(a) {
  const data = { format: 'xconda_board_io', version: 1, asset: { name: a.name, category: a.cat },
    objects: [{ name: a.name, type: a.cat, position: [0, 0, 0], rotation: [0, 0, 0] }],
    cameras: [], cuts: [], keyframes: [] }
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
  const el = document.createElement('a'); el.href = url; el.download = a.name.replace(/\s+/g, '-') + '.xconda.json'; el.click()
  URL.revokeObjectURL(url)
  toast.success('블렌더 JSON을 내보냈어요 (xconda_board_io 규격 자리표시)')
}
const blenderInput = ref(null)
function importBlenderJson(e) {
  const f = e.target.files?.[0]
  if (f) toast.success(`「${f.name}」을(를) 다시 가져왔어요 — 블렌더 수정본 반영은 목업이에요`)
  e.target.value = ''
}

const reference = ref('')
const fileInput = ref(null)
function setRef(label) { reference.value = label }
function onFile(e) {
  const f = e.target.files?.[0]
  if (f) setRef(`파일 · ${f.name}`)
}
function assetAsRef(a) { setRef(`에셋 · ${a.name}`); toast.success(`「${a.name}」을(를) 레퍼런스로 넣었어요`) }

// 영상 만들기 = 비디오 제너레이터로 이동. 프롬프트·레퍼런스는 1회성 핸드오프로 넘긴다.
function handoff(title, promptText, refLabel) {
  try { sessionStorage.setItem('xconda-community-handoff', JSON.stringify({ title, prompt: promptText, reference: refLabel })) } catch { /* 저장 불가면 이동만 */ }
  detail.value = null
}

const shareOpen = ref(false)
const myAssetName = ref('')
const myAssetCat = ref('캐릭터')
function shareMyAsset() {
  if (!myAssetName.value.trim()) { toast('에셋 이름을 적어 주세요'); return }
  assets.value = [{ id: 'mine' + Date.now(), name: myAssetName.value.trim(), cat: myAssetCat.value, paid: false, mine: true, prompt: `@Image1 ${myAssetName.value.trim()}을(를) 활용한 장면, 5초` }, ...assets.value]
  myAssetName.value = ''; shareOpen.value = false; assetCat.value = '전체'
  toast.success('내 에셋을 커뮤니티에 공유했어요 (목업)')
}

const chip = 'flex h-9 items-center gap-2 whitespace-nowrap rounded-md border px-2.5 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)'
const chipOn = 'border-(--x-brand) bg-(--x-brand)/15 font-bold text-(--x-brand)'
const chipOff = 'border-(--x-border) bg-white/[0.03] text-(--x-text-3) hover:text-(--x-text)'
</script>

<template>
  <div class="x-page">
    <div class="x-page-head">
      <p class="x-eyebrow">밈 프롬프트 · 에셋</p>
      <h1 class="x-h1">커뮤니티</h1>
      <p class="x-subtitle">밈 프롬프트나 에셋을 눌러 보고, 영상 만들기를 누르면 비디오 제너레이터로 이동해요.</p>
    </div>

    <!-- 에셋 탭: 오른쪽 밈 패널 없이 전체 폭 (Cha 2026-12-17) -->
    <div :class="tab === 'asset' || mo ? '' : 'grid grid-cols-[1fr_380px] items-start gap-5'">
      <div class="min-w-0">
        <div class="flex gap-2" role="tablist" aria-label="커뮤니티 둘러보기">
          <button type="button" role="tab" :aria-selected="tab === 'meme'" :class="[chip, tab === 'meme' ? chipOn : chipOff]" @click="tab = 'meme'">밈 프롬프트</button>
          <button type="button" role="tab" :aria-selected="tab === 'asset'" :class="[chip, tab === 'asset' ? chipOn : chipOff]" @click="tab = 'asset'">에셋</button>
        </div>

        <div v-if="tab === 'meme'" :class="mo ? 'mt-3 grid grid-cols-2 gap-2.5' : 'mt-3 grid grid-cols-2 gap-3'">
          <button v-for="m in memes" :key="m.id" type="button" :aria-pressed="selected.id === m.id"
            class="overflow-hidden rounded-xl border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
            :class="selected.id === m.id ? 'border-(--x-brand) bg-(--x-card)' : 'border-(--x-border) bg-(--x-card) hover:border-(--x-text-3)'"
            @click="openMeme(m)">
            <span class="relative block">
              <img :src="poster" :alt="m.name + ' 예시 영상'" class="h-[104px] w-full object-cover" loading="lazy" decoding="async">
              <span class="absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded-sm bg-black/60 px-1.5 py-0.5 text-(length:--x-text-xs) text-white"><Play :size="11" aria-hidden="true" />예시</span>
              <span v-if="selected.id === m.id" class="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-sm bg-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-(--x-on-brand)"><Check :size="11" aria-hidden="true" />선택됨</span>
            </span>
            <span class="block px-3 py-2.5">
              <span class="flex items-center justify-between gap-2"><strong class="text-(length:--x-text-sm)">{{ m.name }}</strong><span class="shrink-0 text-(length:--x-text-xs) text-(--x-text-3)">{{ m.uses }}회 사용</span></span>
              <span class="mt-1 line-clamp-2 block min-h-10 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">{{ m.prompt }}</span>
            </span>
          </button>
        </div>

        <div v-else class="mt-3">
          <div class="flex flex-wrap gap-2" aria-label="에셋 분류">
            <button v-for="c in ['전체', '캐릭터', '배경', '소품']" :key="c" type="button" :aria-pressed="assetCat === c"
              :class="[chip, assetCat === c ? chipOn : chipOff]" @click="assetCat = c">{{ c }}</button>
            <span class="flex-1" />
            <button type="button" :class="[chip, chipOff]" @click="shareOpen = !shareOpen"><Plus :size="13" aria-hidden="true" />내 에셋 공유하기</button>
          </div>

          <div v-if="shareOpen" class="mt-3 rounded-xl border border-(--x-border) bg-(--x-card) p-3">
            <label class="text-(length:--x-text-xs) font-bold" for="my-asset-name">내 에셋 이름</label>
            <div class="mt-1.5 flex flex-wrap gap-2">
              <input id="my-asset-name" v-model="myAssetName" type="text" placeholder="예: 우리 주인공 시트"
                class="h-9 min-w-[180px] flex-1 rounded-md border border-(--x-border) bg-(--x-panel) px-2.5 text-(length:--x-text-sm) text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">
              <button v-for="c in ['캐릭터', '배경', '소품']" :key="c" type="button" :aria-pressed="myAssetCat === c"
                :class="[chip, myAssetCat === c ? chipOn : chipOff]" @click="myAssetCat = c">{{ c }}</button>
              <button type="button" class="flex h-9 items-center gap-2 rounded-md bg-(--x-brand) px-3 text-(length:--x-text-sm) font-bold text-(--x-on-brand) x-btn-primary" @click="shareMyAsset"><Share2 :size="13" aria-hidden="true" />공유하기</button>
            </div>
            <p class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">가격·판매 정책은 확정 전이라 무료로만 공유돼요. (확인 필요)</p>
          </div>

          <!-- 카드: 썸네일 + 프로젝트로 가져오기만. 나머지는 모달에서 (Cha 2026-12-17) -->
          <div :class="mo ? 'mt-3 grid grid-cols-2 gap-2.5' : ta ? 'mt-3 grid grid-cols-2 gap-3' : 'mt-3 grid grid-cols-3 gap-3'">
            <div v-for="a in shownAssets" :key="a.id" class="overflow-hidden rounded-xl border border-(--x-border) bg-(--x-card)">
              <button type="button" class="relative block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" :aria-label="a.name + ' 자세히 보기'" @click="openAsset(a)">
                <span class="community-asset-thumb" :data-cat="a.cat" role="img" :aria-label="a.name + ' 썸네일 자리'">
                  <User v-if="a.cat === '캐릭터'" :size="44" aria-hidden="true" />
                  <Home v-else-if="a.cat === '배경'" :size="44" aria-hidden="true" />
                  <Package v-else :size="44" aria-hidden="true" />
                  <span>{{ a.name }}</span>
                </span>
                <span class="absolute right-1.5 top-1.5 rounded-sm bg-black/60 px-1.5 py-0.5 text-(length:--x-text-xs) text-white">{{ a.paid ? '유료' : '무료' }}</span>
                <span class="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-sm bg-black/60 px-1.5 py-0.5 text-(length:--x-text-xs) text-white">
                  <User v-if="a.cat === '캐릭터'" :size="11" aria-hidden="true" />
                  <Home v-else-if="a.cat === '배경'" :size="11" aria-hidden="true" />
                  <Package v-else :size="11" aria-hidden="true" />{{ a.cat }} 3D
                </span>
              </button>
              <div class="p-3">
                <strong class="block truncate text-(length:--x-text-sm)">{{ a.name }}</strong>
                <p class="mb-0 mt-0.5 text-(length:--x-text-xs) text-(--x-text-3)"><span v-if="a.mine">내가 공유함 · </span>{{ imported.has(a.id) ? '프로젝트에 있음' : '블로킹보드·블렌더 연동' }}</p>
                <div class="mt-2.5 flex gap-2">
                  <button type="button" class="flex h-9 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-(--x-brand) px-3 text-(length:--x-text-sm) font-bold text-(--x-on-brand) x-btn-primary" @click="importAsset(a)">
                    <FolderOpen :size="13" aria-hidden="true" />프로젝트로 가져오기
                  </button>
                  <button type="button" :class="[chip, chipOff]" @click="openAsset(a)">자세히</button>
                </div>
              </div>
            </div>
          </div>
          <p class="mt-2 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">카드를 누르면 프롬프트·레퍼런스 역할과 블로킹보드 배치, 블렌더 JSON을 볼 수 있어요. 유료 에셋 가격은 정책 확정 후 표시돼요. (확인 필요)</p>
        </div>
      </div>

      <!-- 오른쪽: 밈 탭에서만. 영상 만들기는 비디오 제너레이터로 이동 -->
      <div v-if="tab === 'meme' && !mo" class="rounded-xl border border-(--x-border) bg-(--x-card) p-5">
        <p class="text-(length:--x-text-xs) font-bold text-(--x-text-3)">1 · 밈 프롬프트</p>
        <p class="mt-1 text-(length:--x-text-sm) font-bold">{{ selected.name }}</p>
        <label class="sr-only" for="meme-prompt">프롬프트</label>
        <textarea id="meme-prompt" v-model="prompt" rows="3"
          class="mt-1.5 w-full resize-none rounded-md border border-(--x-border) bg-(--x-panel) px-2.5 py-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" />

        <p class="mt-4 text-(length:--x-text-xs) font-bold text-(--x-text-3)">2 · 레퍼런스 넣기</p>
        <div class="mt-1.5 flex flex-wrap gap-2">
          <button type="button" :class="[chip, chipOff]" @click="fileInput?.click()"><Upload :size="13" aria-hidden="true" />파일 올리기</button>
          <input ref="fileInput" type="file" accept="image/*" class="hidden" aria-label="레퍼런스 파일 올리기" @change="onFile">
          <button type="button" :class="[chip, reference === '라이브러리에서 고름' ? chipOn : chipOff]" @click="setRef('라이브러리에서 고름')"><FolderOpen :size="13" aria-hidden="true" />라이브러리</button>
          <button type="button" :class="[chip, reference === '인물 시트' ? chipOn : chipOff]" @click="setRef('인물 시트')"><User :size="13" aria-hidden="true" />인물 시트</button>
          <button type="button" :class="[chip, reference === '공간 시트' ? chipOn : chipOff]" @click="setRef('공간 시트')"><Home :size="13" aria-hidden="true" />공간 시트</button>
        </div>
        <p id="meme-make-reason" class="mb-0 mt-1.5 text-(length:--x-text-xs)" :class="reference ? 'text-(--x-brand)' : 'text-(--x-text-3)'">
          {{ reference ? '@Image1 · 역할 ' + selected.refRole + ' — ' + reference : '레퍼런스를 넣어야 만들 수 있어요. 추천: ' + selected.refHint }}
        </p>

        <p class="mt-4 text-(length:--x-text-xs) font-bold text-(--x-text-3)">3 · 영상 만들기</p>
        <a v-if="reference" :href="videoGenHref"
          class="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand)"
          @click="handoff(selected.name, prompt, reference)">
          <Play :size="15" aria-hidden="true" />영상 만들기
        </a>
        <!-- F11: 비활성 이유는 호버·포커스로 (disabled 대신 aria-disabled — 커서를 올리면 이유가 보이게) -->
        <button v-else type="button" aria-disabled="true" title="레퍼런스를 먼저 넣어 주세요" aria-describedby="meme-make-reason"
          class="mt-2 flex h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-md bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) opacity-50 x-btn-primary" @click.prevent>
          <Play :size="15" aria-hidden="true" />영상 만들기
        </button>
        <p class="mb-0 mt-1.5 text-(length:--x-text-xs) text-(--x-text-3)">누르면 프롬프트·레퍼런스를 들고 비디오 제너레이터로 이동해요. 견적·생성은 거기서 해요.</p>
      </div>
    </div>

    <!-- 밈 프롬프트/에셋 상세 모달 -->
    <XModal v-if="detail" :label="detail.item.name + ' 상세'" :sheet="mo" class="community-detail-modal" @close="detail = null">
      <div class="relative">
        <img v-if="detail.kind === 'meme'" :src="poster" :alt="detail.item.name + ' 미리보기'" class="aspect-video w-full object-cover" loading="lazy" decoding="async">
        <span v-else class="community-asset-thumb community-asset-thumb--large" :data-cat="detail.item.cat" role="img" :aria-label="detail.item.name + ' 썸네일 자리'">
          <User v-if="detail.item.cat === '캐릭터'" :size="64" aria-hidden="true" />
          <Home v-else-if="detail.item.cat === '배경'" :size="64" aria-hidden="true" />
          <Package v-else :size="64" aria-hidden="true" />
          <span>{{ detail.item.name }}</span>
        </span>
        <button type="button" aria-label="닫기" class="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-md bg-black/60 text-white" @click="detail = null">
          <X :size="16" aria-hidden="true" />
        </button>
        <span class="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-sm bg-black/60 px-2 py-1 text-(length:--x-text-xs) text-white">
          <Play :size="11" aria-hidden="true" />{{ detail.kind === 'meme' ? '밈 프롬프트 · ' + detail.item.uses + '회 사용' : detail.item.cat + ' 3D · ' + (detail.item.paid ? '유료' : '무료') }}
        </span>
      </div>
      <div class="p-4">
        <h2 class="text-(length:--x-text-lg) font-extrabold leading-snug">{{ detail.item.name }}</h2>

        <p class="mb-0 mt-3 text-(length:--x-text-xs) font-bold text-(--x-text-3)">프롬프트</p>
        <div class="mt-1.5 rounded-md border border-(--x-border) bg-(--x-panel) px-3 py-2.5">
          <p class="mb-0 text-(length:--x-text-sm) leading-relaxed">{{ detailPrompt }}</p>
          <button type="button" class="mt-2 flex items-center gap-1 text-(length:--x-text-sm) font-bold text-(--x-brand)" @click="copyPrompt">
            <Check v-if="copied" :size="12" aria-hidden="true" /><Copy v-else :size="12" aria-hidden="true" />{{ copied ? '복사됨' : '프롬프트 복사' }}
          </button>
        </div>

        <p class="mb-0 mt-3 text-(length:--x-text-xs) font-bold text-(--x-text-3)">레퍼런스</p>
        <p class="mb-0 mt-1.5 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">
          <template v-if="detail.kind === 'meme'">@Image1 · 역할 {{ detail.item.refRole }} — {{ reference || detail.item.refHint + '를 넣어 주세요' }}</template>
          <template v-else>@Image1 · 역할 {{ detail.item.cat }} — 이 에셋이 레퍼런스로 들어가요</template>
        </p>
        <div v-if="detail.kind === 'meme'" class="mt-2 flex flex-wrap gap-2">
          <button v-for="r in ['인물 시트', '공간 시트', '라이브러리에서 고름']" :key="r" type="button"
            :class="[chip, reference === r ? chipOn : chipOff]" @click="setRef(r)">{{ r }}</button>
        </div>

        <div v-if="detail.kind === 'asset'" class="mt-3 flex flex-wrap gap-2">
          <button type="button" :class="[chip, chipOff]" @click="importAsset(detail.item)"><FolderOpen :size="13" aria-hidden="true" />프로젝트로 가져오기</button>
          <button type="button" :class="[chip, reference === '에셋 · ' + detail.item.name ? chipOn : chipOff]" @click="assetAsRef(detail.item)">레퍼런스로 넣기</button>
          <a :href="blockingHref" :class="[chip, chipOff]" @click="detail = null"><Box :size="13" aria-hidden="true" />블로킹보드에 배치</a>
          <button type="button" :class="[chip, chipOff]" @click="exportBlenderJson(detail.item)"><Download :size="13" aria-hidden="true" />블렌더 JSON 내보내기</button>
          <button type="button" :class="[chip, chipOff]" @click="blenderInput?.click()"><RotateCcw :size="13" aria-hidden="true" />다시 가져오기</button>
          <input ref="blenderInput" type="file" accept=".json,application/json" class="hidden" aria-label="블렌더 수정본 JSON 다시 가져오기" @change="importBlenderJson">
        </div>

        <a v-if="detail.kind === 'asset' || reference" :href="videoGenHref"
          class="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-(--x-brand) text-(length:--x-text-sm) font-extrabold text-(--x-on-brand)"
          @click="handoff(detail.item.name, detailPrompt, detail.kind === 'asset' ? '에셋 · ' + detail.item.name : reference)">
          <Play :size="15" aria-hidden="true" />영상 만들기
        </a>
        <button v-else type="button" aria-disabled="true" title="레퍼런스를 먼저 넣어 주세요"
          class="mt-4 flex h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-md bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) opacity-50 x-btn-primary" @click.prevent>
          <Play :size="15" aria-hidden="true" />레퍼런스를 먼저 넣어 주세요
        </button>
        <p class="mb-0 mt-2 text-center text-(length:--x-text-xs) text-(--x-text-3)">비디오 제너레이터로 이동해요. 실제 생성·차감은 거기서 확인해요.</p>
      </div>
    </XModal>
  </div>
</template>

<style scoped>
:deep(.community-detail-modal) { max-width: 680px; max-height: calc(100vh - 32px); overflow-y: auto; padding: 0; }
/* 에셋 썸네일 자리: 실제 썸네일이 오면 이 자리에 이미지를 넣는다 */
.community-asset-thumb {
  display: flex; aspect-ratio: 16 / 9; width: 100%;
  flex-direction: column; align-items: center; justify-content: center; gap: 8px;
  color: rgba(255,255,255,.82); font-size: var(--x-text-sm); font-weight: 700;
  background:
    linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px),
    linear-gradient(135deg, #2a2d33, #17191d);
  background-size: 36px 36px, 36px 36px, cover;
}
.community-asset-thumb[data-cat="캐릭터"] { background-color: #23201a; }
.community-asset-thumb[data-cat="배경"] { background-color: #182028; }
.community-asset-thumb[data-cat="소품"] { background-color: #201a24; }
.community-asset-thumb--large { font-size: var(--x-text-base); }
</style>
