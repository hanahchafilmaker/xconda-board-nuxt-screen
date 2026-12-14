<!-- Blocking Board 내보내기 서랍(BbExportDrawer 형태) — 작업공간 위에 오른쪽 서랍으로 열림. 📤 내보내기 제목 + 2열 카드
     (🎬영문 프롬프트/📋연출 노트/🎥무빙 영상/⚡한 번에 내보내기 ZIP/이미지 PNG/샷북/영상 도구로 보내기).
     목업만(변환·녹화·ZIP 생성 없음), @click 위임 1개. -->
<script setup>
import { ref } from 'vue'
import { ArrowLeft } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = defineProps({
  device: { type: String, default: 'pc' },
  s: { type: Object, required: true },
})
const s = props.s
const btn = props.device === 'mo' ? 'h-11' : 'h-8'
const btnBase = 'rounded-md px-3 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)'
const btnGhost = `${btnBase} border border-(--x-border) bg-transparent text-(--x-text) hover:bg-(--x-chip)`
const btnBrand = `${btnBase} bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover)`
const card = 'rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card) p-4'

const promptResult = ref('')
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
    toast.success('보드 프롬프트 변환 ✦25 — 변환했어요')
  }
  else if (a === 'copy-prompt') copyText(promptResult.value || '변환 결과가 아직 없어요', '영문 프롬프트를')
  else if (a === 'note') toast.success('연출 노트를 만들었어요 — 목업이라 파일은 만들지 않아요')
  else if (a === 'copy-note') copyText('컷 3 · 카메라 1 · 돌리 인 · 주인공이 테이블로 이동', '연출 노트를')
  else if (a === 'mp4') toast.info('무빙 영상은 동선을 녹화해요 — 목업에서는 녹화하지 않아요')
  else if (a === 'zip') toast.success('ZIP 한 번에 내려받기 — 목업이라 파일은 만들지 않아요')
  else if (a === 'png') toast.success(`${el.dataset.val} PNG 저장 — 목업이라 파일은 만들지 않아요`)
  else if (a === 'shotbook') toast.success('샷북을 만들었어요 — 목업이라 파일은 만들지 않아요')
  else if (a === 'video-tool') toast.info('영상 도구로 보내기 — 영상 프롬프트 묘사 ✦20 · 스킬 영상 프롬프트 ✦30')
}
</script>

<template>
  <div class="h-full min-h-0 overflow-y-auto px-4 py-4" @click="onClick">
    <div class="w-full">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 class="m-0 text-[20px] font-bold text-(--x-text)">📤 내보내기</h2>
          <p class="m-0 mt-1 text-[13px] leading-relaxed text-(--x-text-3)">{{ s.projectName }} · 컷 {{ s.selectedCut }} · 카메라 {{ s.camera }} {{ s.lens }} · {{ s.move }}</p>
        </div>
        <button type="button" :class="[btnGhost, btn]" class="flex items-center gap-1" data-act="back"><ArrowLeft :size="13" />워크벤치로 돌아가기</button>
      </div>

      <div class="mt-4 grid gap-3" :class="device === 'mo' ? 'grid-cols-1' : 'grid-cols-2'">
        <!-- 🎬 영문 프롬프트 -->
        <section :class="card" aria-label="영문 프롬프트">
          <h3 class="m-0 text-[15px] font-bold text-(--x-text)">🎬 영문 프롬프트</h3>
          <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-3)">보드 프롬프트 변환 <strong class="text-(--x-brand)">✦25</strong> · 좌표 없이 자연어로 바꿔요</p>
          <label class="mt-3 block text-[12px] font-semibold text-(--x-text-3)" for="bb-export-prompt">English · 영상 도구 입력용</label>
          <textarea id="bb-export-prompt" v-model="promptResult" rows="3" class="mt-1.5 w-full resize-y rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) p-3 text-[13px] leading-relaxed text-(--x-text) outline-none placeholder:text-(--x-text-3) focus:border-(--x-brand)" placeholder="변환 실행을 누르면 영문 프롬프트가 여기에 나와요" />
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" :class="[btnBrand, btn]" data-act="convert">변환 실행</button>
            <button type="button" :class="[btnGhost, btn]" data-act="copy-prompt">결과 복사</button>
          </div>
        </section>

        <!-- 📋 연출 노트 -->
        <section :class="card" aria-label="연출 노트">
          <h3 class="m-0 text-[15px] font-bold text-(--x-text)">📋 연출 노트</h3>
          <ul class="m-0 mt-2 list-none p-0 text-[13px] leading-relaxed text-(--x-text-soft)">
            <li>컷 {{ s.selectedCut }} · {{ s.part }} · 컷 길이 {{ s.cutLen }}초</li>
            <li>카메라 {{ s.camera }} · {{ s.lens }} · {{ s.move }} ({{ s.speed }})</li>
            <li>주인공이 테이블 쪽으로 이동, 상대는 창 쪽을 봄</li>
            <li>광원 {{ s.sunDir }} · {{ s.sunTime }} · 180° 축선 정상</li>
          </ul>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" :class="[btnBrand, btn]" data-act="note">연출 노트 만들기</button>
            <button type="button" :class="[btnGhost, btn]" data-act="copy-note">복사</button>
          </div>
        </section>

        <!-- 🎥 무빙 영상 -->
        <section :class="card" aria-label="무빙 영상">
          <h3 class="m-0 text-[15px] font-bold text-(--x-text)">🎥 무빙 영상</h3>
          <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-3)">동선·카메라 무빙을 MP4 가이드 영상으로 녹화해요 (4–30초)</p>
          <div class="mt-3 flex flex-col gap-2 text-[13px] text-(--x-text)">
            <label class="flex items-center gap-2"><input type="checkbox" class="h-4 w-4 accent-(--x-brand)">블록 프리비즈 (사람 → 블록 대역)</label>
            <label class="flex items-center gap-2"><input type="checkbox" class="h-4 w-4 accent-(--x-brand)">캡슐 대역 (사람 → 줄무늬 캡슐)</label>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" :class="[btnBrand, btn]" data-act="mp4">🎥 무빙 영상 (MP4) 내보내기</button>
          </div>
        </section>

        <!-- ⚡ 한 번에 내보내기 ZIP -->
        <section :class="card" aria-label="한 번에 내보내기 ZIP">
          <h3 class="m-0 text-[15px] font-bold text-(--x-text)">⚡ 한 번에 내보내기 ZIP</h3>
          <div class="mt-2 flex flex-col gap-2 text-[13px] text-(--x-text)">
            <label v-for="item in zipItems" :key="item.label" class="flex items-center gap-2"><input v-model="item.on" type="checkbox" class="h-4 w-4 accent-(--x-brand)">{{ item.label }}</label>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" :class="[btnBrand, btn]" data-act="zip">⚡ ZIP 한 번에 내려받기</button>
          </div>
        </section>

        <!-- 이미지 PNG -->
        <section :class="card" aria-label="이미지 PNG">
          <h3 class="m-0 text-[15px] font-bold text-(--x-text)">🖼 이미지 PNG</h3>
          <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-3)">도면·첫 프레임·끝 프레임을 이미지로 저장해요</p>
          <div class="mt-3 flex flex-wrap gap-1.5">
            <button v-for="p in ['도면 탑뷰', '첫 프레임', '끝 프레임', '무대 레이아웃', '콘택트 시트']" :key="p" type="button" :class="[btnGhost, btn]" class="rounded-full" data-act="png" :data-val="p">{{ p }}</button>
          </div>
        </section>

        <!-- 샷북 + 영상 도구로 보내기 -->
        <section :class="card" aria-label="샷북과 영상 도구">
          <h3 class="m-0 text-[15px] font-bold text-(--x-text)">📖 샷북</h3>
          <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-3)">컷별 도면·카메라·대사를 한 문서로 묶어요</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" :class="[btnGhost, btn]" data-act="shotbook">샷북 만들기</button>
          </div>
          <h3 class="m-0 mt-5 text-[15px] font-bold text-(--x-text)">🎬 영상 도구로 보내기</h3>
          <p class="m-0 mt-1 text-[12px] leading-relaxed text-(--x-text-3)">영상 프롬프트 묘사 <strong class="text-(--x-brand)">✦20</strong> · 스킬 영상 프롬프트 <strong class="text-(--x-brand)">✦30</strong></p>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" :class="[btnBrand, btn]" data-act="video-tool">영상 도구로 보내기</button>
          </div>
        </section>
      </div>

      <p class="m-0 mt-4 text-[12px] leading-relaxed text-(--x-text-3)">장면 초안 ✦40 · 사진+장면 ✦50 · 이미지→공간 ✦15 · 보드 프롬프트 변환 ✦25 · 영상 프롬프트 묘사 ✦20 · 스킬 영상 프롬프트 ✦30 — 2027년 1월 31일부터 차감돼요. 그전까지는 무료예요</p>
    </div>
  </div>
</template>
