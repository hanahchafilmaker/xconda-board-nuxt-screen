<!-- Blocking Board 내보내기 서랍(BbExportDrawer 형태) — 작업공간 위에 오른쪽 서랍으로 열림. 📤 내보내기 제목 + 2열 카드
     (🎬영문 프롬프트/📋연출 노트/🎥무빙 영상/⚡한 번에 내보내기 ZIP/✂️만든 영상 잇기/이미지 PNG/샷북/Flex Board로 보내기).
     목업만(변환·녹화·ZIP 생성 없음), @click 위임 1개. -->
<script setup>
import { computed, ref } from 'vue'
import { ArrowLeft } from '@lucide/vue'
import { toast } from 'vue-sonner'
import BbClipJoin from './BbClipJoin.vue'
import { SPLIT_GROUPS, SPLIT_MODELS, splitByModel, withReference } from '~/data/model-split'

const props = defineProps({
  device: { type: String, default: 'pc' },
  s: { type: Object, required: true },
  cutSeconds: { type: Array, required: true }, // 무대 위 컷 띠와 같은 컷 길이(초)
})
const s = props.s
const btn = props.device === 'mo' ? 'h-11' : 'h-8'
const btnBase = 'rounded-md px-3 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)'
const btnGhost = `${btnBase} border border-(--x-border) bg-transparent text-(--x-text) hover:bg-(--x-chip)`
const btnBrand = `${btnBase} bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover)`
const card = 'rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card) p-4'

const promptResult = ref('')
const sourceConfig = ref('V1')
const capsule = ref(false)
// 모델 길이 맞추기 — 'none' 나누지 않음 · 'custom' 직접 입력 · 그 밖은 모델 id
const splitModel = ref('none')
const customSec = ref(10)
const modelLimit = computed(() => {
  if (splitModel.value === 'none') return { min: 0, max: 0 }
  if (splitModel.value === 'custom') return { min: 0, max: Math.min(600, Math.max(1, Number(customSec.value) || 10)) }
  return SPLIT_MODELS.find(m => m.id === splitModel.value) || { min: 0, max: 0 }
})
// 영상 레퍼런스 길이 — 모델마다 따로 기억한다. 비우면 모델 최대 길이, 0은 제한 없음
const refSecByModel = ref({})
const refSec = computed({
  get: () => refSecByModel.value[splitModel.value] ?? modelLimit.value.max,
  set: (v) => { refSecByModel.value = { ...refSecByModel.value, [splitModel.value]: v === '' || v == null ? undefined : v } },
})
const splitLimit = computed(() => ({ min: modelLimit.value.min, max: withReference(modelLimit.value.max, refSec.value) }))
const splitParts = computed(() => splitByModel(props.cutSeconds, splitLimit.value.min, splitLimit.value.max))
const totalSec = computed(() => Math.round(props.cutSeconds.reduce((a, b) => a + b, 0) * 10) / 10)
const zipItems = ref([
  { label: '영문 프롬프트', on: true },
  { label: '한국어 연출 노트', on: true },
  { label: '무빙 영상 (MP4)', on: true },
  { label: '인물·공간 레퍼런스 이미지', on: false },
  { label: '컷별 첫·끝 프레임 PNG', on: false },
])

async function copyText(text, label) {
  try { await navigator.clipboard.writeText(text); toast.success(`${label} 복사했어요`) }
  catch { toast.info('복사할 수 없어요 — 직접 선택해 복사해 주세요') }
}
function onClick(e) {
  const el = e.target.closest('[data-act]')
  if (!el) return
  e.stopPropagation()
  const a = el.dataset.act
  if (a === 'back') { s.exportOpen = false; s.step = 3 }
  else if (a === 'convert') {
    promptResult.value = 'A medium two-shot inside the office. The lead walks toward the table while the other character turns to face the window, camera dollying in slowly.'
    toast.success('변환했어요 — 처음 ✦100 · 재생성 ✦50 기준')
  }
  else if (a === 'copy-prompt') copyText(promptResult.value || '변환 결과가 아직 없어요', '영문 프롬프트를')
  else if (a === 'note') toast.success('연출 노트를 만들었어요 — 목업이라 파일은 만들지 않아요')
  else if (a === 'copy-note') copyText('컷 3 · 카메라 1 · 돌리 인 · 주인공이 테이블로 이동', '연출 노트를')
  else if (a === 'mp4') toast.info(splitParts.value.length > 1 ? `영상 ${splitParts.value.length}개로 나눠 내보내요 — 목업에서는 녹화하지 않아요` : '무빙 영상은 동선을 녹화해요 — 목업에서는 녹화하지 않아요')
  else if (a === 'zip') toast.success('ZIP 한 번에 내려받기 — 목업이라 파일은 만들지 않아요')
  else if (a === 'png') toast.success(`${el.dataset.val} PNG 저장 — 목업이라 파일은 만들지 않아요`)
  else if (a === 'shotbook') toast.success('샷북을 만들었어요 — 목업이라 파일은 만들지 않아요')
  else if (a === 'source-config') { sourceConfig.value = el.dataset.val; toast(`소스 구성 ${sourceConfig.value} — 프롬프트와 첨부 순서를 함께 바꿔요`) }
  else if (a === 'flex-tool') toast.info('플렉스보드로 보내기 — 카메라 구간→컷')
}
</script>

<template>
  <div class="h-full min-h-0 overflow-y-auto px-4 py-4" @click="onClick">
    <div class="w-full">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 class="m-0 text-(length:--x-text-xl) font-bold text-(--x-text)">📤 내보내기</h2>
          <p class="m-0 mt-1 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">{{ s.projectName }} · 컷 {{ s.selectedCut }} · 카메라 {{ s.camera }} {{ s.lens }} · {{ s.move }}</p>
        </div>
        <XTextButton type="button" :class="[btnGhost, btn]" class="flex items-center gap-1" data-act="back"><ArrowLeft :size="13" />워크벤치로 돌아가기</XTextButton>
      </div>

      <div class="mt-4 grid gap-3" :class="device === 'mo' ? 'grid-cols-1' : 'grid-cols-2'">
        <!-- 🎬 영문 프롬프트 -->
        <section :class="card" aria-label="영문 프롬프트">
          <h3 class="m-0 text-(length:--x-text-base) font-bold text-(--x-text)">🎬 영문 프롬프트 <span class="rounded-full border border-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-(--x-brand)">핵심 1</span></h3>
          <p class="m-0 mt-2 text-(length:--x-text-xs) font-semibold text-(--x-text-3)">복사할 소스 구성</p>
          <div class="mt-1.5 flex flex-wrap gap-2" role="radiogroup" aria-label="소스 구성">
            <XMenuItem v-for="c in [{ v: 'T0', label: 'T0 · 텍스트만' }, { v: 'F1', label: 'F1 · 첫·끝 프레임' }, { v: 'V1', label: 'V1 · 프리비즈 영상' }, { v: 'R1', label: 'R1 · 인물·공간 레퍼런스' }, { v: 'ALL', label: 'ALL · 전체 소스' }]" :key="c.v" type="button" role="radio" :aria-checked="sourceConfig === c.v" :class="[btn, sourceConfig === c.v ? 'border border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand)' : btnGhost]" class="rounded-full" data-act="source-config" :data-val="c.v">{{ c.label }}</XMenuItem>
          </div>
          <p class="m-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">AI 제작 처음 <strong class="text-(--x-brand)">✦100</strong> · 재생성 <strong class="text-(--x-brand)">✦50</strong> · 손편집 무료 · 좌표 없이 자연어로 바꿔요</p>
          <label class="mt-3 block text-(length:--x-text-xs) font-semibold text-(--x-text-3)" for="bb-export-prompt">English · 영상 도구 입력용</label>
          <XTextarea id="bb-export-prompt" v-model="promptResult" rows="3" class="mt-1.5" placeholder="변환 실행을 누르면 영문 프롬프트가 여기에 나와요" />
          <div class="mt-3 flex flex-wrap gap-2">
            <XTextButton type="button" :class="[btnBrand, btn]" data-act="convert">변환 실행</XTextButton>
            <XTextButton type="button" :class="[btnGhost, btn]" data-act="copy-prompt">결과 복사</XTextButton>
          </div>
        </section>

        <!-- 📋 연출 노트 -->
        <section :class="card" aria-label="연출 노트">
          <h3 class="m-0 text-(length:--x-text-base) font-bold text-(--x-text)">📋 연출 노트</h3>
          <ul class="m-0 mt-2 list-none p-0 text-(length:--x-text-sm) leading-relaxed text-(--x-text-soft)">
            <li>컷 {{ s.selectedCut }} · {{ s.part }} · 컷 길이 {{ s.cutLen }}초</li>
            <li>카메라 {{ s.camera }} · {{ s.lens }} · {{ s.move }} ({{ s.speed }})</li>
            <li>주인공이 테이블 쪽으로 이동, 상대는 창 쪽을 봄</li>
            <li>광원 {{ s.sunDir }} · {{ s.sunTime }} · 180° 축선 정상</li>
          </ul>
          <div class="mt-3 flex flex-wrap gap-2">
            <XTextButton type="button" :class="[btnBrand, btn]" data-act="note">연출 노트 만들기</XTextButton>
            <XTextButton type="button" :class="[btnGhost, btn]" data-act="copy-note">복사</XTextButton>
          </div>
        </section>

        <!-- 🎥 무빙 영상 -->
        <section :class="card" aria-label="무빙 영상">
          <h3 class="m-0 text-(length:--x-text-base) font-bold text-(--x-text)">🎥 무빙 영상 <span class="rounded-full border border-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-(--x-brand)">핵심 2</span></h3>
          <p class="m-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">동선·카메라 무빙을 MP4 가이드 영상으로 녹화해요</p>
          <div class="mt-3 flex flex-col gap-2 text-(length:--x-text-sm) text-(--x-text)">
            <label class="flex items-center gap-2"><input v-model="capsule" type="checkbox" class="h-4 w-4 accent-(--x-brand)">캡슐 대역 (사람 → 줄무늬 캡슐) · 끄면 기본: 마네킹 + 인물 사진</label>
            <span class="flex items-center gap-2">인물 표현: <strong>{{ s.actorStyle === 'block' ? '블록프리비즈 (사람 → 블록 대역)' : '마네킹' }}</strong><span class="text-(--x-text-3)">(무대 상단에서 선택)</span></span>
          </div>
          <div class="mt-3 border-t border-(--x-border) pt-3">
            <div class="flex flex-wrap items-center gap-2 text-(length:--x-text-sm) text-(--x-text)">
              <label class="flex min-w-0 items-center gap-2">AI 모델 길이에 맞추기
                <XSelect v-model="splitModel" size="sm" aria-label="길이를 맞출 AI 모델">
                  <option value="none">나누지 않음 (한 파일)</option>
                  <optgroup v-for="g in SPLIT_GROUPS" :key="g.max" :label="`최대 ${g.max}초`">
                    <option v-for="m in g.models" :key="m.id" :value="m.id">{{ m.beta ? `${m.label} (베타)` : m.label }}</option>
                  </optgroup>
                  <option value="custom">직접 입력</option>
                </XSelect>
              </label>
              <label v-if="splitModel === 'custom'" class="flex items-center gap-1"><XInput v-model="customSec" type="number" min="1" max="600" aria-label="최대 길이(초)" class="w-20" /><span>초</span></label>
              <label v-if="splitModel !== 'none'" class="flex items-center gap-2">영상 레퍼런스 길이<XInput v-model="refSec" type="number" min="0" max="600" step="0.5" aria-label="영상 레퍼런스 길이(초), 0은 제한 없음" class="w-20" /><span>초</span></label>
            </div>
            <p v-if="splitModel !== 'none'" class="m-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">모델마다 따로 기억해요. 0을 넣으면 제한이 없고, 모델 최대 길이보다 길게는 나가지 않아요.</p>
            <!-- 파일마다 한 칸, 폭 = 길이 -->
            <div class="mt-2 flex gap-1" role="list" aria-label="내보낼 파일">
              <span v-for="(p, i) in splitParts" :key="i" role="listitem" class="flex h-7 min-w-0 items-center justify-center truncate rounded-sm border border-(--x-border) bg-(--x-chip) px-1 text-(length:--x-text-xs) tabular-nums text-(--x-text)" :style="{ flex: `${p.sec} 1 0` }">{{ p.sec }}초</span>
            </div>
            <p class="m-0 mt-1.5 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)" aria-live="polite">
              <span>{{ splitParts.length > 1 ? `지금 ${totalSec}초 → 파일 ${splitParts.length}개로 나눠요` : `지금 ${totalSec}초 → 한 파일로 내보내요` }}</span>
              <span v-if="splitParts.some(p => p.midCut)" class="block">최대 길이보다 긴 컷은 중간에서 나눠요</span>
              <span v-if="splitParts.some(p => p.sec < splitLimit.min)" class="block text-(--x-warning)">{{ `모델 최소 길이 ${splitLimit.min}초보다 짧은 파일이 있어요` }}</span>
            </p>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            <XTextButton type="button" :class="[btnBrand, btn]" data-act="mp4">🎥 무빙 영상 (MP4) 내보내기</XTextButton>
          </div>
        </section>

        <!-- ⚡ 한 번에 내보내기 ZIP -->
        <section :class="card" aria-label="한 번에 내보내기 ZIP">
          <h3 class="m-0 text-(length:--x-text-base) font-bold text-(--x-text)">⚡ 한 번에 내보내기 ZIP <span class="rounded-full border border-(--x-brand) px-1.5 py-0.5 text-(length:--x-text-xs) font-bold text-(--x-brand)">핵심 3</span></h3>
          <div class="mt-2 flex flex-col gap-2 text-(length:--x-text-sm) text-(--x-text)">
            <label v-for="item in zipItems" :key="item.label" class="flex items-center gap-2"><input v-model="item.on" type="checkbox" class="h-4 w-4 accent-(--x-brand)">{{ item.label }}</label>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            <XTextButton type="button" :class="[btnBrand, btn]" data-act="zip">⚡ ZIP 한 번에 내려받기</XTextButton>
          </div>
        </section>

        <!-- ✂️ 만든 영상 자동으로 잇기 -->
        <BbClipJoin :device="device" :parts="splitParts" :max="splitLimit.max" :class="device === 'mo' ? '' : 'col-span-2'" />

        <!-- 이미지 PNG -->
        <section :class="card" aria-label="이미지 PNG">
          <h3 class="m-0 text-(length:--x-text-base) font-bold text-(--x-text)">🖼 이미지 PNG</h3>
          <p class="m-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">도면·첫 프레임·끝 프레임을 이미지로 저장해요</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <XTextButton v-for="p in ['도면 탑뷰', '첫 프레임', '끝 프레임', '무대 레이아웃', '콘택트 시트']" :key="p" type="button" :class="[btnGhost, btn]" class="rounded-full" data-act="png" :data-val="p">{{ p }}</XTextButton>
          </div>
        </section>

        <!-- 샷북 + Flex Board로 보내기 (영상 도구로 보내기는 Cha 2026-12-17 제거, Vibe 다듬기로 보내기만 유지) -->
        <section :class="card" aria-label="샷북과 플렉스보드">
          <h3 class="m-0 text-(length:--x-text-base) font-bold text-(--x-text)">📖 샷북</h3>
          <p class="m-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">컷별 도면·카메라·대사를 한 문서로 묶어요</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <XTextButton type="button" :class="[btnGhost, btn]" data-act="shotbook">샷북 만들기</XTextButton>
          </div>
          <h3 class="m-0 mt-5 text-(length:--x-text-base) font-bold text-(--x-text)">🎬 플렉스보드로 보내기</h3>
          <div class="mt-3 flex flex-wrap gap-2">
            <a href="#screen-41" :class="[btnGhost, btn]" class="inline-flex items-center" data-act="flex-tool">플렉스보드로 보내기 (카메라 구간→컷)</a>
          </div>
        </section>
      </div>

      <p class="m-0 mt-4 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">AI 제작 처음 ✦100 · 재생성 ✦50 · 미사용 0cr · 그림 장당 8~14cr 별도 · 손편집 무료</p>
    </div>
  </div>
</template>
