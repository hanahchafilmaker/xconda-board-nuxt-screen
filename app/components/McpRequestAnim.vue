<!-- 요청해보세요 애니메이션 (Cha 2026-12-17 파일 Xconda_MCP-a7a46edd.html 기준):
     왼쪽 기능 목록이 세로로 굴러가고, 가운데 입력창에 요청이 타이핑되며,
     전송 펄스가 오른쪽 결과 목록·스테이지로 이어진다. 카드당 2.3초 순환 (피그마 18개×2.3=41.4초). -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import img00 from '~/assets/img/mcp/anim/00-0.webp'
import img01 from '~/assets/img/mcp/anim/01-0.webp'
import img02 from '~/assets/img/mcp/anim/02-0.webp'
import img03 from '~/assets/img/mcp/anim/03-0.webp'
import img04 from '~/assets/img/mcp/anim/04-0.webp'
import img05 from '~/assets/img/mcp/anim/05-0.webp'
import img06 from '~/assets/img/mcp/anim/06-0.webp'
import img07 from '~/assets/img/mcp/anim/07-0.webp'
import img08 from '~/assets/img/mcp/anim/08-0.webp'
import img09 from '~/assets/img/mcp/anim/09-0.webp'
import img10 from '~/assets/img/mcp/anim/10-0.webp'
import img11 from '~/assets/img/mcp/anim/11-0.webp'
import img12 from '~/assets/img/mcp/anim/12-0.webp'
import img13 from '~/assets/img/mcp/anim/13-0.webp'
import img14a from '~/assets/img/mcp/anim/14-0.webp'
import img14b from '~/assets/img/mcp/anim/14-1.webp'
import img14c from '~/assets/img/mcp/anim/14-2.webp'
import img15 from '~/assets/img/mcp/anim/15-0.webp'
import img16 from '~/assets/img/mcp/anim/16-0.webp'
import img17 from '~/assets/img/mcp/anim/17-0.webp'

type Item = { name: string, prompt: string, file: string, kind: 'image' | 'video' | 'seq', imgs: string[] }
const DATA: Item[] = [
  { name: '이미지 생성', prompt: '노을 강가 인물 사진 만들어줘', file: 'portrait_01.png', kind: 'image', imgs: [img00] },
  { name: 'Auto Angle', prompt: '하이 앵글로 바꿔줘', file: 'back_angle_01.png', kind: 'image', imgs: [img01] },
  { name: 'Expression', prompt: '로우 앵글로 바꿔줘', file: 'low_angle_01.png', kind: 'image', imgs: [img02] },
  { name: 'Spin Angle', prompt: '옆모습으로 돌려줘', file: 'spin_45_01.png', kind: 'image', imgs: [img03] },
  { name: 'Arrow View', prompt: '화면 왼쪽으로 옮겨줘', file: 'pan_left_01.png', kind: 'image', imgs: [img04] },
  { name: 'Face Swap', prompt: '이 얼굴로 바꿔줘', file: 'face_swap_01.png', kind: 'image', imgs: [img05] },
  { name: 'Cloth Swap', prompt: '빨간 수트로 바꿔줘', file: 'cloth_swap_01.png', kind: 'image', imgs: [img06] },
  { name: 'Image Blend', prompt: '사막 배경에 합성해줘', file: 'blend_01.png', kind: 'image', imgs: [img07] },
  { name: 'Cine Grade', prompt: '영화 색감으로 보정해줘', file: 'grade_4k_01.png', kind: 'image', imgs: [img08] },
  { name: 'Upscale', prompt: '4K로 화질 높여줘', file: 'upscale_4k_01.png', kind: 'image', imgs: [img09] },
  { name: '영상 생성', prompt: '해안 절벽 드론 영상 만들어줘', file: 'walk_01.mp4', kind: 'video', imgs: [img10] },
  { name: 'Lip Sync', prompt: '오디오에 맞춰 노래하게 해줘', file: 'lipsync_01.mp4', kind: 'video', imgs: [img11] },
  { name: 'Directors Cut', prompt: '웨스 앤더슨풍 9컷 만들어줘', file: 'directors_cut_9.png', kind: 'image', imgs: [img12] },
  { name: 'Art Director', prompt: '우주 탐사 9패널 만들어줘', file: 'art_director_9.png', kind: 'image', imgs: [img13] },
  { name: 'Directors Sequence', prompt: '추격 장면 이어서 만들어줘', file: 'sequence_01.png', kind: 'seq', imgs: [img14a, img14b, img14c] },
  { name: 'Scene Snap', prompt: '다른 순간 9장 만들어줘', file: 'scene_snap_9.png', kind: 'image', imgs: [img15] },
  { name: 'YouTube Ref', prompt: '요리 유튜브 스타일로 9샷', file: 'youtube_ref_9.png', kind: 'image', imgs: [img16] },
  { name: 'Turn 360°', prompt: '신전 360° 씬 만들어줘', file: 'turn_360_01.png', kind: 'image', imgs: [img17] },
]
const N = DATA.length
const mod = (i: number) => ((i % N) + N) % N
const HOLD = 900
const TYPE_MS = 22

const idx = ref(0)
// 인덱스는 항상 mod()로 0..DATA.length-1 범위 — 범위 밖 접근이 없어 단언한다
const itemAt = (i: number): Item => DATA[i]!
const typed = ref(itemAt(0).prompt)
const sendPress = ref(false)
const pulseKey = ref(0)
const loading = ref(false)
const mediaShow = ref(true)
const slideY = ref(0)
const sliding = ref(false)
const progress = ref(0)
const paused = ref(false)
let token = 0
let holdTimer: ReturnType<typeof setTimeout> | null = null
let rafId = 0
let holdStart = 0
let holdLeft = HOLD
let phase: 'hold' | 'move' = 'hold'

const features = computed(() => {
  const out = []
  for (let k = -2; k <= 6; k++) out.push({ k, i: mod(idx.value + k - 2), d: itemAt(mod(idx.value + k - 2)) })
  return out
})
const ROW_TOP: Record<number, number> = { '-3': -40, '-2': 40, '-1': 120, 1: 410, 2: 490, 3: 570 }
const rows = computed(() => [-3, -2, -1, 1, 2, 3].map(o => ({ o, i: mod(idx.value + o), d: itemAt(mod(idx.value + o)) })))
const current = computed(() => itemAt(idx.value))

function wait(ms: number, t: number) {
  return new Promise<void>((res, rej) => setTimeout(() => (t === token ? res() : rej(new Error('cancel'))), ms))
}
function startHold() {
  if (holdTimer) clearTimeout(holdTimer)
  cancelAnimationFrame(rafId)
  holdStart = performance.now()
  const t = token
  if (!paused.value) holdTimer = setTimeout(() => { if (t === token) void goTo(mod(idx.value + 1), 1) }, holdLeft)
  const tick = () => {
    const elapsed = paused.value ? HOLD - holdLeft : (HOLD - holdLeft) + (performance.now() - holdStart)
    progress.value = Math.min(100, (elapsed / HOLD) * 100)
    if (t === token && phase === 'hold') rafId = requestAnimationFrame(tick)
  }
  tick()
}
// 마우스를 올려도 멈추지 않는다 (Cha 2026-12-17)
async function goTo(target: number, delta: number) {
  const t = ++token
  if (holdTimer) clearTimeout(holdTimer)
  cancelAnimationFrame(rafId)
  phase = 'move'
  progress.value = 0
  try {
    if (delta !== 0) {
      sliding.value = true
      slideY.value = -80 * delta
      mediaShow.value = false
      typed.value = ''
      await wait(300, t)
      sliding.value = false
      slideY.value = 0
    }
    idx.value = target
    typed.value = ''
    await wait(60, t)
    for (const ch of itemAt(idx.value).prompt) { typed.value += ch; await wait(TYPE_MS, t) }
    await wait(80, t)
    sendPress.value = true
    pulseKey.value++
    await wait(100, t)
    sendPress.value = false
    loading.value = true
    await wait(420, t)
    loading.value = false
    mediaShow.value = true
    phase = 'hold'
    holdLeft = HOLD
    startHold()
  } catch { /* 다른 항목을 눌러 중단됨 */ }
}
function userGo(target: number, delta: number) {
  if (target === idx.value && phase === 'hold') return
  sendPress.value = false
  loading.value = false
  void goTo(target, Math.max(-2, Math.min(2, delta)) || 0)
}

// 카드 폭에 맞춰 1200×600 무대를 통째로 줄인다 (모바일에서도 같은 애니메이션)
const wrap = ref<HTMLElement | null>(null)
const scale = ref(1)
const offsetX = ref(0)
let ro: ResizeObserver | null = null
onMounted(() => {
  if (wrap.value) {
    ro = new ResizeObserver(() => {
      const w = wrap.value?.clientWidth || 1200
      // 모바일은 전체를 줄이면 글자가 안 보여 가운데 입력+결과를 크게 보여준다
      if (w < 640) { scale.value = w / 720; offsetX.value = -430 * scale.value }
      else { scale.value = Math.min(1, w / 1200); offsetX.value = 0 }
    })
    ro.observe(wrap.value)
  }
  // Cha 확정: reduced-motion이어도 요청 애니메이션 재생
  startHold()
})
onBeforeUnmount(() => {
  token++
  if (holdTimer) clearTimeout(holdTimer)
  cancelAnimationFrame(rafId)
  ro?.disconnect()
})
</script>

<template>
  <div ref="wrap" class="anim-wrap" :style="{ height: `${600 * scale}px` }">
    <div
      class="anim-card" :style="{ transform: `translateX(${offsetX}px) scale(${scale})` }"
      role="group" :aria-label="`${current.name} 요청 예시: ${current.prompt}`"
    >
      <div class="features">
        <div class="ftrack" :class="{ anim: sliding }" :style="{ transform: `translateY(${slideY}px)` }">
          <XTextButton
            v-for="f in features" :key="`${f.k}-${f.i}`" type="button"
            class="fitem" :class="{ active: f.k === 2, edge: f.k === 0 || f.k === 4, far: f.k < 0 || f.k > 4 }"
            :style="{ top: `${80 + f.k * 80}px` }" :tabindex="f.k >= 0 && f.k <= 4 ? 0 : -1"
            @click="userGo(f.i, f.k - 2)"
          >
            <span>{{ f.d.name }}</span>
            <i v-if="f.k === 2" class="prog" :style="{ width: `${progress}%` }" />
          </XTextButton>
        </div>
      </div>

      <div :key="`l${pulseKey}`" class="line l" :class="{ pulse: pulseKey > 0 }" />
      <div class="input">
        <div class="txt"><span>{{ typed }}</span><span class="caret" /></div>
        <div class="send" :class="{ press: sendPress }">↑</div>
      </div>
      <div :key="`r${pulseKey}`" class="line r" :class="{ pulse: pulseKey > 0 }" />
      <div class="arrowhead" aria-hidden="true">▶</div>

      <div class="results">
        <div class="rtrack" :class="{ anim: sliding }" :style="{ transform: `translateY(${slideY ? Math.sign(slideY) * 80 : 0}px)` }">
          <XTextButton
            v-for="r in rows" :key="`${r.o}-${r.i}`" type="button"
            class="row" :class="{ edge: r.o === -2 || r.o === 2, far: r.o === -3 || r.o === 3 }"
            :style="{ top: `${ROW_TOP[r.o]}px` }" tabindex="-1"
            @click="userGo(r.i, r.o)"
          >
            <span class="thumb"><img :src="r.d.imgs[0]" alt=""></span>
            <span class="meta">
              <span class="fn">{{ r.d.file }}</span>
              <span class="sub">Library 저장됨 · 출처: MCP</span>
            </span>
          </XTextButton>
        </div>
        <div class="stage">
          <div class="media" :class="{ show: mediaShow && !loading }">
            <div v-if="current.kind === 'seq'" class="seq">
              <img v-for="(src, i) in current.imgs" :key="i" :src="src" :alt="`${current.name} 결과`">
            </div>
            <img v-else :src="current.imgs[0]" :alt="`${current.name} 결과`">
            <div v-if="current.kind === 'video'" class="play" aria-hidden="true">▶</div>
          </div>
          <div class="loading" :class="{ show: loading }">
            <div class="bar" />
            <div class="lt">Xconda · {{ current.name }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.anim-wrap { position: relative; width: 100%; max-width: 1200px; margin: 20px auto 0; overflow: hidden; }
.anim-card {
  position: absolute; left: 0; top: 0; width: 1200px !important; min-width: 1200px; max-width: none !important; height: 600px;
  transform-origin: top left; background: var(--x-mcp-bg); border: 1px solid var(--x-mcp-line); overflow: hidden;
  color: var(--x-mcp-text); font-family: inherit;
}
.features { position: absolute; left: 29px; top: 25px; width: 360px; height: 552px; overflow: hidden; }
.ftrack { position: absolute; left: 0; top: 0; width: 100%; will-change: transform; }
.ftrack.anim, .rtrack.anim { transition: transform .45s cubic-bezier(.4,0,.2,1); }
.fitem {
  position: absolute; left: 0; width: 360px; height: 72px; display: flex; align-items: center;
  padding: 0 0 0 24px; background: none; border: 1px solid transparent; cursor: pointer; text-align: left;
  transition: opacity .45s, background-color .45s, border-color .45s;
}
.fitem span { font-size: var(--x-text-base); line-height: 26px; color: var(--x-mcp-text-3); transition: color .45s; }
.fitem.edge { opacity: .55; }
.fitem.far { opacity: 0; pointer-events: none; }
.fitem.active { background: var(--x-mcp-active); border-color: color-mix(in srgb, var(--x-brand) 45%, transparent); }
.fitem.active span { color: var(--x-mcp-text); font-weight: 700; }
.fitem .prog { position: absolute; left: 0; bottom: -1px; height: 2px; background: var(--x-brand); }
.line { position: absolute; top: 301px; height: 1px; background: color-mix(in srgb, var(--x-brand) 60%, transparent); }
.line.l { left: 389px; width: 62px; }
.line.r { left: 751px; width: 54px; }
.line::after { content: ""; position: absolute; left: 0; top: -1px; height: 3px; width: 0; background: var(--x-brand); box-shadow: 0 0 8px color-mix(in srgb, var(--x-brand) 70%, transparent); opacity: 0; }
.line.pulse::after { animation: mcp-anim-pulse .5s ease-out forwards; }
.line.r.pulse::after { animation-delay: .12s; }
@keyframes mcp-anim-pulse { 0% { width: 0; opacity: 1; } 80% { width: 100%; opacity: 1; } 100% { width: 100%; opacity: 0; } }
.arrowhead { position: absolute; left: 801px; top: 294px; font-size: var(--x-text-xs); color: color-mix(in srgb, var(--x-brand) 80%, transparent); }
.input { position: absolute; left: 451px; top: 275px; width: 300px; height: 52px; background: var(--x-mcp-input); border: 1px solid var(--x-mcp-input-border); border-radius: var(--x-radius-sm); }
.input .txt { position: absolute; left: 16px; top: 14px; font-size: var(--x-text-md); line-height: 24px; color: var(--x-mcp-input-text); white-space: nowrap; display: flex; align-items: center; }
.input .caret { display: inline-block; width: 2px; height: 18px; margin-left: 1px; background: var(--x-mcp-input-text); animation: mcp-anim-blink 1s steps(1) infinite; }
@keyframes mcp-anim-blink { 50% { opacity: 0; } }
.input .send {
  position: absolute; left: 260px; top: 10px; width: 32px; height: 32px; border-radius: var(--x-radius-sm);
  background: var(--x-mcp-send); color: var(--x-mcp-send-text); font-weight: 700; font-size: var(--x-text-base);
  display: flex; align-items: center; justify-content: center; transition: background-color .15s, transform .15s;
}
.input .send.press { background: var(--x-brand); color: var(--x-mcp-bg); transform: scale(.92); }
.results { position: absolute; left: 811px; top: 0; width: 360px; height: 600px; overflow: hidden; }
.rtrack { position: absolute; left: 0; top: 0; width: 100%; will-change: transform; }
.row {
  position: absolute; left: 0; width: 360px; height: 72px; background: var(--x-mcp-bg); border: 1px solid var(--x-mcp-card-border);
  display: flex; align-items: center; cursor: pointer; padding: 0; text-align: left; transition: opacity .45s;
}
.row.edge { opacity: .55; }
.row.far { opacity: 0; pointer-events: none; }
.thumb { width: 56px; height: 56px; margin-left: 8px; flex: none; background: var(--x-mcp-thumb); border: 1px solid var(--x-mcp-thumb-border); overflow: hidden; }
.thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.meta { margin-left: 14px; display: flex; flex-direction: column; }
.meta .fn { font-size: var(--x-text-sm); line-height: 23px; color: var(--x-mcp-text-3); font-family: ui-monospace, monospace; }
.meta .sub { font-size: var(--x-text-xs); line-height: 19px; color: var(--x-mcp-text-4); }
.stage { position: absolute; left: 0; top: 200px; width: 360px; height: 202px; border: 1px solid color-mix(in srgb, var(--x-brand) 60%, transparent); background: var(--x-mcp-stage); overflow: hidden; }
.stage .media { position: absolute; inset: 0; opacity: 0; transform: scale(1.03); transition: opacity .55s ease, transform .9s ease; }
.stage .media.show { opacity: 1; transform: none; }
.stage img { width: 100%; height: 100%; object-fit: cover; display: block; }
.stage .seq { display: flex; gap: 2px; width: 100%; height: 100%; }
.stage .seq img { flex: 1 1 0; min-width: 0; }
.stage .play {
  position: absolute; left: 158px; top: 79px; width: 44px; height: 44px;
  background: rgba(14,14,14,.55); border: 1px solid color-mix(in srgb, var(--x-white) 28%, transparent);
  display: flex; align-items: center; justify-content: center; color: var(--x-white); font-size: var(--x-text-base);
}
.stage .loading { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; opacity: 0; transition: opacity .25s; }
.stage .loading.show { opacity: 1; }
.stage .loading .bar { width: 120px; height: 2px; background: var(--x-mcp-line); position: relative; overflow: hidden; }
.stage .loading .bar::after { content: ""; position: absolute; left: -40%; top: 0; width: 40%; height: 100%; background: var(--x-brand); animation: mcp-anim-load 1s linear infinite; }
@keyframes mcp-anim-load { to { left: 100%; } }
.stage .loading .lt { font-size: var(--x-text-sm); color: var(--x-mcp-text-2); font-family: ui-monospace, monospace; }
/* Cha 확정: reduced-motion이어도 요청 애니메이션 재생 */
</style>
