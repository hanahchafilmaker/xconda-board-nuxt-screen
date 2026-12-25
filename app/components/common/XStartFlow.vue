<!-- 따라가면 영상 생성까지 가는 단계 흐름 (공통).
     1 레퍼런스 → 2 프롬프트 → 3 견적·승인 → 4 생성.
     각 단계에 다음 버튼 하나만 크게 두고, 진행 표시로 어디까지 왔는지 보인다. -->
<script setup>
import { computed, ref } from 'vue'
import { Check } from '@lucide/vue'

const props = defineProps({
  generateHref: { type: String, default: '#screen-13' },
})
const step = ref(1)
const prompt = ref('@Image1 인물이 카페 창가에 앉아 커피를 마시며 창밖을 봐요. 카메라는 천천히 다가갑니다.')
const steps = [
  { n: 1, label: '레퍼런스', title: '1. 레퍼런스 먼저 넣어요', desc: '인물·공간·첫 프레임 중 하나 이상 넣으면 얼굴과 공간이 흔들리지 않아요. 빈 칸을 눌러 이미지를 넣어 보세요.', next: '레퍼런스 넣었어요, 다음 →' },
  { n: 2, label: '프롬프트', title: '2. 무엇을 만들지 적어요', desc: '@Image1처럼 부르면 넣은 이미지를 그대로 씁니다. 움직임과 카메라만 짧게 적으면 돼요.', next: '견적 보기 →' },
  { n: 3, label: '견적·승인', title: '3. 견적을 확인하고 승인해요', desc: '승인 전에는 크레딧이 빠지지 않아요. 길이를 바꾸면 견적이 다시 계산돼요.', next: '승인하고 다음 →' },
  { n: 4, label: '생성', title: '4. 영상 만들기', desc: '버튼을 누르면 생성이 시작되고, 결과는 프로젝트에 저장돼요. 끝나면 알림을 보내요.', next: '' },
]
const current = computed(() => steps[step.value - 1])
</script>

<template>
  <div class="x-start-flow">
    <ol class="x-start-progress" aria-label="영상 만들기 단계">
      <li v-for="s in steps" :key="s.n">
        <button
          type="button" class="x-start-step" :aria-current="step === s.n ? 'step' : undefined"
          :class="{ 'is-now': step === s.n, 'is-done': step > s.n }"
          @click="step = s.n"
        >
          <span class="x-start-num"><Check v-if="step > s.n" :size="14" stroke-width="3" /><template v-else>{{ s.n }}</template></span>
          <span class="x-start-label">{{ s.label }}</span>
        </button>
        <span v-if="s.n < 4" class="x-start-arrow" aria-hidden="true">→</span>
      </li>
    </ol>

    <div class="x-start-panel">
      <p class="x-start-title">{{ current.title }}</p>
      <p class="x-start-desc">{{ current.desc }}</p>

      <div v-if="step === 1" class="x-start-slots">
        <XReferenceSlot label="@Image1" hint="인물 이미지 넣기" name="인물" />
        <XReferenceSlot label="@Image2" hint="공간 이미지 넣기" name="공간" />
        <XReferenceSlot label="@Image3" hint="첫 프레임 넣기" name="첫 프레임" />
      </div>

      <div v-else-if="step === 2">
        <textarea v-model="prompt" rows="3" aria-label="프롬프트" class="x-start-textarea" />
        <p class="x-start-note">@를 치면 넣은 레퍼런스를 불러와요.</p>
      </div>

      <div v-else-if="step === 3" class="x-start-quote">
        <p><span>레퍼런스</span><strong>1장 (@Image1)</strong></p>
        <p><span>길이 · 화질</span><strong>5초 · 초안 480p</strong></p>
        <p class="x-start-total"><span>예상 크레딧</span><strong>✦ 205</strong></p>
        <CostAfterLine :credits="205" />
      </div>

      <div v-else class="x-start-quote">
        <p><span>레퍼런스</span><strong>@Image1</strong></p>
        <p><span>프롬프트</span><strong class="x-start-ellipsis">{{ prompt }}</strong></p>
        <p class="x-start-total"><span>승인한 견적</span><strong>✦ 205</strong></p>
      </div>

      <div class="x-start-actions">
        <button v-if="step > 1" type="button" class="x-start-back" @click="step--">← 이전</button>
        <span class="flex-1" />
        <button v-if="step < 4" type="button" class="x-start-next" @click="step++">{{ current.next }}</button>
        <a v-else :href="props.generateHref" class="x-start-next">영상 만들기 · ✦ 205</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.x-start-flow { border: 1px solid var(--x-border); border-radius: var(--x-radius-lg, 14px); background: var(--x-card); padding: var(--x-space-20); }
.x-start-progress { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0 0 16px; padding: 0; list-style: none; }
.x-start-progress li { display: flex; align-items: center; gap: 6px; }
.x-start-step { display: flex; align-items: center; gap: var(--x-space-6); min-height: 40px; padding: var(--x-space-4) var(--x-space-12) var(--x-space-4) var(--x-space-6); border-radius: var(--x-radius-pill); border: 1px solid var(--x-border); background: transparent; color: var(--x-text-3); cursor: pointer; }
.x-start-step.is-now { border-color: var(--x-brand); color: var(--x-text); background: color-mix(in srgb, var(--x-brand) 10%, transparent); }
.x-start-step.is-done { color: var(--x-text-2); }
.x-start-num { display: flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: var(--x-radius-pill); background: var(--x-chip, rgba(255,255,255,.08)); font-size: var(--x-text-sm); font-weight: 800; }
.is-now .x-start-num, .is-done .x-start-num { background: var(--x-brand); color: var(--x-on-brand); }
.x-start-label { font-size: var(--x-text-sm); font-weight: 700; white-space: nowrap; }
.x-start-arrow { color: var(--x-text-3); }
.x-start-title { font-size: var(--x-text-lg); font-weight: 800; color: var(--x-text); }
.x-start-desc { margin-top: 4px; font-size: var(--x-text-sm); line-height: 1.6; color: var(--x-text-2); max-width: 640px; }
.x-start-slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 16px; max-width: 720px; }
@media (max-width: 560px) { .x-start-slots { grid-template-columns: 1fr 1fr; } .x-start-flow { padding: 14px; } }
.x-start-textarea { width: 100%; max-width: 720px; margin-top: 16px; border: 1px solid var(--x-border); border-radius: var(--x-radius-lg, 14px); background: rgba(255,255,255,.03); padding: 12px; font-size: var(--x-text-sm); line-height: 1.6; color: var(--x-text); resize: vertical; }
.x-start-textarea:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--x-brand); }
.x-start-note { margin-top: 8px; font-size: var(--x-text-xs); color: var(--x-text-3); }
.x-start-quote { margin-top: 16px; max-width: 520px; border: 1px solid var(--x-border); border-radius: var(--x-radius-lg, 14px); padding: 6px 14px; }
.x-start-quote p { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; font-size: var(--x-text-sm); color: var(--x-text-2); border-bottom: 1px solid var(--x-border); }
.x-start-quote p:last-child { border-bottom: 0; }
.x-start-quote strong { color: var(--x-text); text-align: right; }
.x-start-total strong { color: var(--x-brand); font-size: var(--x-text-base); }
.x-start-ellipsis { max-width: 320px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.x-start-actions { display: flex; align-items: center; gap: 10px; margin-top: var(--x-space-16); }
.x-start-next { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 var(--x-space-20); border: 0; border-radius: var(--x-radius-lg); background: var(--x-brand); color: var(--x-on-brand); font-size: var(--x-text-sm); font-weight: 800; cursor: pointer; text-decoration: none; }
.x-start-next:hover { filter: brightness(1.06); }
.x-start-back { min-height: 44px; padding: 0 14px; border-radius: var(--x-radius-lg); border: 1px solid var(--x-border); background: transparent; color: var(--x-text-2); font-size: var(--x-text-sm); font-weight: 700; cursor: pointer; }
</style>
