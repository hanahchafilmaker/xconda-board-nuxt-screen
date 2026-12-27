<!-- 작업 도구 패널 (Cha 2026-12-17): 전용 화면이 없는 도구를 한 가지 틀로 연다.
     왼쪽 레퍼런스 슬롯, 가운데 프롬프트·선택지·견적·생성, 오른쪽 결과.
     도구마다 다른 것은 data/operating-tools.ts의 설명과 입력 칸뿐이다.
     셸(pages/service.vue)이 화면 위에 띄우고 닫는다. 생성 버튼은 조용히 죽어 있지 않는다
     (Cha 2026-12-17 "버튼 안눌러짐"): 빈 칸이 있으면 무엇이 필요한지 안내하고,
     다 채우면 견적 확인 → 생성 → 결과 목업이 돈다. -->
<script setup lang="ts">
import { computed, provide, reactive, ref } from 'vue'
import { OPERATING_TOOLS, type OpField } from '~/data/operating-tools'
import type { StudioScreen } from '~/data/studio'
import { STUDIO_CTX, type OpToolCtx, type StudioCtx } from './studio-ctx'
import StudioModeBar from './StudioModeBar.vue'
import { useWallet } from '~/composables/useWallet'

const props = defineProps<{
  toolKey: string
  label: string
  /** 스튜디오 화면 모드 도구면 패널 안에도 모드 탭을 둔다 (화면 이동 없이 전환) */
  studio: StudioScreen | null
  studioCtx: StudioCtx
  ctx: OpToolCtx
}>()
provide(STUDIO_CTX, props.studioCtx)
const { isOrg } = useWallet()

const spec = computed(() => OPERATING_TOOLS[props.toolKey]!)
type FieldState = { field: OpField, index: number, filled: boolean, value: string, chip: string | null, missing: boolean }
const fields = reactive<FieldState[]>(spec.value.fields.map((field, index) => ({ field, index, filled: false, value: '', chip: null, missing: false })))
const refFields = computed(() => fields.filter(f => f.field.kind === 'upload'))
// 프롬프트가 먼저, 도구별 추가 기능(선택지)은 그 아래에만 붙는다.
const promptFields = computed(() => fields.filter(f => f.field.kind !== 'upload')
  .sort((a, b) => (a.field.kind === 'textarea' ? 0 : 1) - (b.field.kind === 'textarea' ? 0 : 1)))

const fieldEls = new Map<number, HTMLElement>()
const result = ref<'none' | 'running' | 'done'>('none')
const resultText = computed(() => ({ none: '아직 결과가 없습니다', running: '생성하고 있어요…', done: '결과가 준비됐어요' })[result.value])

function toggleUpload(f: FieldState) {
  const was = f.filled
  f.filled = !was
  f.missing = false
  props.ctx.toast(was ? `${f.field.label} 선택을 해제했어요` : `${f.field.label} 파일을 골랐어요`)
}
function pickDefault(f: FieldState) {
  f.filled = true
  props.ctx.toast(`${f.field.label} 기본값을 골랐어요`)
}
function pickChip(f: FieldState, option: string) {
  f.chip = option
  f.filled = true
}
function isMissing(f: FieldState) {
  if (/선택\s*사항/.test(f.field.label)) return false
  if (f.field.kind === 'upload') return !f.filled
  if (f.field.kind === 'text' || f.field.kind === 'textarea') return !f.value.trim()
  return false
}
function generate() {
  fields.forEach((f) => { f.missing = isMissing(f) })
  const missing = fields.filter(f => f.missing)
  if (missing.length) {
    props.ctx.toast(`${missing.map(f => f.field.label).join(', ')}부터 채워 주세요. 그래야 생성할 수 있어요`)
    fieldEls.get(missing[0]!.index)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }
  props.ctx.confirmCost(() => {
    result.value = 'running'
    props.ctx.generatingToast('생성하고 있어요', '생성이 완료됐어요')
    setTimeout(() => { result.value = 'done' }, 1500)
  })
}
</script>

<template>
  <div class="service-op-tool" :data-op-tool="toolKey">
    <div class="service-op-card" role="region" :aria-label="label">
      <div class="service-op-head"><XTextButton v-if="!studio" type="button" class="service-op-close" aria-label="돌아가기" @click.prevent.stop="ctx.close()">← 돌아가기</XTextButton><h2>{{ label }}</h2><span class="service-op-head-spacer" /></div>
      <p class="service-op-desc">{{ spec.desc }}</p>
      <div class="service-op-body">
        <section class="service-op-ref" aria-label="레퍼런스">
          <p class="service-op-col-label">레퍼런스</p>
          <template v-if="refFields.length">
            <label v-for="f in refFields" :key="f.index" :ref="el => el && fieldEls.set(f.index, el as HTMLElement)" class="service-op-field" :class="{ 'service-op-missing': f.missing }"><span>{{ f.field.label }}</span><XTextButton type="button" class="service-op-upload" :class="{ 'service-selected': f.filled }" @click.prevent.stop="toggleUpload(f)">{{ f.filled ? `선택됨 · ${f.field.label} 샘플 파일` : '파일 올리기 · 라이브러리에서 고르기' }}</XTextButton><small v-if="f.field.hint">{{ f.field.hint }}</small></label>
          </template>
          <p v-else class="service-op-col-empty">레퍼런스 없이 만들 수 있어요</p>
        </section>
        <section class="service-op-panel" aria-label="프롬프트">
          <StudioModeBar v-if="studio" :studio="studio.id" />
          <p class="service-op-col-label">프롬프트</p>
          <template v-if="promptFields.length">
            <label v-for="f in promptFields" :key="f.index" :ref="el => el && fieldEls.set(f.index, el as HTMLElement)" class="service-op-field" :class="{ 'service-op-missing': f.missing }"><span>{{ f.field.label }}</span>
              <XTextarea v-if="f.field.kind === 'textarea'" v-model="f.value" rows="3" :invalid="f.missing" :placeholder="f.field.hint || ''" @input="f.missing = false" />
              <XInput v-else-if="f.field.kind === 'seconds'" v-model="f.value" type="number" min="0" max="60" step="0.1" inputmode="decimal" placeholder="0.0" />
              <XInput v-else-if="f.field.kind === 'text'" v-model="f.value" :invalid="f.missing" :placeholder="f.field.hint || ''" @input="f.missing = false" />
              <div v-else-if="f.field.kind === 'chips'" class="service-op-chips"><XTextButton v-for="o in f.field.options || ['기본']" :key="o" type="button" :class="{ 'service-selected': f.chip === o }" @click.prevent.stop="pickChip(f, o)">{{ o }}</XTextButton></div>
              <XTextButton v-else type="button" class="service-op-select" :class="{ 'service-selected': f.filled }" @click.prevent.stop="pickDefault(f)">{{ f.filled ? '기본값 선택됨 ▾' : '고르기 ▾' }}</XTextButton>
              <small v-if="f.field.kind !== 'textarea' && f.field.kind !== 'text' && f.field.hint">{{ f.field.hint }}</small></label>
          </template>
          <p v-else class="service-op-col-empty">추가 입력 없이 생성해요</p>
          <p class="service-op-quote">{{ isOrg ? '조직 지갑에서 차감 · 조직 라이브러리 자동 저장 · 프로젝트 연결은 선택 · 청구는 여유 구간 포함 실제 생성 길이 기준' : '개인 지갑에서 차감 · 개인 라이브러리 자동 저장 · 프로젝트 연결은 선택 · 청구는 여유 구간 포함 실제 생성 길이 기준' }}</p>
          <XTextButton type="button" class="service-op-cta" @click.prevent.stop="generate">생성하기</XTextButton>
        </section>
        <section class="service-op-result" aria-label="결과">
          <p class="service-op-col-label">결과</p>
          <div class="service-project-area-empty mt-3"><p>{{ resultText }}</p></div><div data-op-actions><ResultActions v-if="result === 'done'" /></div>
        </section>
      </div>
    </div>
  </div>
</template>
