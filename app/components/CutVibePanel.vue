<!-- 컷 편집 안의 Vibe AI 패널. 셸의 VibePanel과 같은 모양(vibe-panel.css)으로, 카드 러프를 받아
     레퍼런스 → 되묻기 → 계획·견적 → 승인 → 컷별 결과까지 처리한다. 상태는 useCutEdit이 들고 있고 여기서는 그리기만 한다. -->
<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { ArrowUp, Check, LoaderCircle, Timer, X } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { CUT_TODO_LABEL, cutLength, secLabel, totalLength } from '~/data/cut-edit'
import type { CutTodo, PlanItem } from '~/data/cut-edit'
import type { CutEdit } from '~/composables/useCutEdit'

const props = defineProps<{ edit: CutEdit, compact: boolean }>()
const emit = defineEmits<{ close: [], jump: [id: number], undoable: [text: string], compare: [], rewrite: [id: number] }>()

const job = computed(() => props.edit.job)
const steps = ['레퍼런스', '프롬프트', '견적', '승인', '생성 중', '완료']
const stepIndex = computed(() => ({ reading: 0, reference: 0, ask: 1, quote: 2, expired: 2, running: 4, done: 5 })[job.value?.stage ?? 'reading'])
const roughSummary = computed(() => (Object.keys(CUT_TODO_LABEL) as CutTodo[])
  .map(k => [CUT_TODO_LABEL[k], job.value?.rough.filter(c => c.todo === k).length ?? 0] as const)
  .filter(([, n]) => n))
const blankCount = computed(() => job.value?.rough.filter(c => c.blank && c.todo !== 'keep').length ?? 0)
const slowCut = computed(() => job.value?.rough.findIndex(c => c.todo !== 'keep' && c.todo !== 'trim' && /천천/.test(c.memo)) ?? -1)
const clock = computed(() => `${Math.floor((job.value?.left ?? 0) / 60)}:${String((job.value?.left ?? 0) % 60).padStart(2, '0')}`)
const results = computed(() => job.value?.items.filter(i => i.status !== 'idle') ?? [])
const finished = computed(() => results.value.filter(i => i.status !== 'wait' && i.status !== 'running').length)
const suggestions = computed(() => (props.edit.cuts.length ? ['3번 컷 짧게', '2번 컷 뒤로', '5번 컷 재생성'] : ['러프 짜 줘']))
const ANSWERS = ['카메라 움직임을 천천히', '인물 동작을 천천히', '둘 다 천천히']
const STATUS: Record<string, string> = {
  wait: '대기', running: '만드는 중', done: '완료', stopped: '취소했어요',
  failed: '만들지 못했어요. 크레딧은 자동으로 돌려드렸어요',
}
const statusText = (i: PlanItem) =>
  i.decision === 'accepted' ? '내 편집에 반영했어요' : i.decision === 'rejected' ? '이전 컷을 유지했어요' : STATUS[i.status]

const input = ref('')
function send(text = input.value) {
  if (text === input.value) input.value = ''
  const undoable = props.edit.command(text)
  if (undoable) emit('undoable', undoable)
}
function acceptCuts(ids: number[]) {
  if (props.edit.accept(ids)) emit('undoable', '내 편집에 반영했어요')
  else toast('목록에서 뺀 컷이라 반영하지 않았어요')
}
// 컷마다 붙는 버튼은 한 곳에서 처리한다 (@click 예산)
function onResult(e: Event) {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-act]')
  if (!el) return
  const id = Number(el.dataset.id)
  if (el.dataset.act === 'accept') acceptCuts([id])
  else if (el.dataset.act === 'reject') { props.edit.reject(id); toast('이전 컷을 유지했어요. 새 영상은 라이브러리에 있어요') }
  else if (el.dataset.act === 'rewrite') { props.edit.reject(id); emit('rewrite', id) }
  else if (!props.edit.rerun(id)) toast('크레딧이 부족해요')
}
function startNewChat() {
  if (!props.edit.newChat()) toast('만드는 중에는 새 대화를 열 수 없어요')
}

const body = ref<HTMLElement | null>(null)
// 새 말·새 단계가 생기면 맨 아래를 보여 준다. 컷별 진행만 바뀔 때는 읽던 자리를 지킨다.
watch(() => [props.edit.messages.length, job.value?.stage], () => nextTick(() => {
  body.value?.scrollTo({ top: body.value.scrollHeight })
}), { immediate: true, flush: 'post' })
</script>

<template>
  <section class="cut-panel flex min-h-0 flex-col bg-(--x-panel)" aria-label="AI 제작 맡기기">
    <div class="vibe-head">
      <div class="vibe-title">
        <span class="vibe-title-icon"><XcondaLogoMark :size="17" animated :loading="job?.stage === 'reading' || job?.stage === 'running'" /></span>
        <span>AI 제작 맡기기</span>
      </div>
      <div class="vibe-head-btns">
        <XButton v-if="compact" variant="outline" size="sm" class="vibe-mini" @click="emit('close')">러프 보기</XButton>
        <XButton variant="outline" size="sm" class="vibe-mini" @click="startNewChat">새 대화</XButton>
        <XButton variant="outline" size="icon-sm" class="vibe-mini vibe-mini-icon" aria-label="패널 닫기" @click="emit('close')"><X :size="15" /></XButton>
      </div>
    </div>

    <div ref="body" class="vibe-body">
      <ol v-if="job" class="vibe-stepper" aria-label="에이전트 진행 단계">
        <li v-for="(s, i) in steps" :key="s" :class="{ done: stepIndex > i || job.stage === 'done', current: stepIndex === i && job.stage !== 'done' }" :aria-current="stepIndex === i ? 'step' : undefined">
          <span class="vibe-step-dot"><Check v-if="stepIndex > i || job.stage === 'done'" :size="11" /><span v-else>{{ i + 1 }}</span></span>
          <span class="vibe-step-label">{{ s }}</span>
        </li>
      </ol>

      <div v-if="!edit.messages.length" class="vibe-context">
        <p class="vibe-context-title">러프를 맡기거나, 바꾸고 싶은 컷을 말해 주세요</p>
        <p class="vibe-context-note">순서와 길이는 바로 카드에 반영돼요. 크레딧이 드는 일은 계획과 견적을 먼저 보여 드려요.</p>
      </div>
      <div v-else class="vibe-chat" aria-live="polite">
        <div v-for="(m, i) in edit.messages" :key="i" class="vibe-msg" :class="m.role"><p>{{ m.text }}</p></div>
      </div>

      <template v-if="job">
        <section class="vibe-card" aria-label="맡긴 러프">
          <p class="vibe-card-title">{{ `러프 · 컷 ${job.rough.length}개 · ${secLabel(totalLength(job.rough))}` }}</p>
          <div class="flex h-11 gap-1">
            <XHitArea v-for="(c, i) in job.rough" :key="c.id" class="cut-strip min-w-0 overflow-hidden rounded-(--x-radius-sm) bg-(--x-hover)" :style="{ flexGrow: cutLength(c), flexBasis: 0 }" :aria-label="`${i + 1}번 컷 보기`" @click="emit('jump', c.id)">
              <img v-if="c.thumb" :src="c.thumb" alt="" class="h-full w-full object-cover">
            </XHitArea>
          </div>
          <div class="vibe-chips mt-2.5"><span v-for="[label, n] in roughSummary" :key="label">{{ `${label} ${n}` }}</span></div>
        </section>

        <p v-if="job.stage === 'reading'" class="flex items-center gap-2 text-(length:--x-text-sm) text-(--x-text-2)" role="status"><LoaderCircle :size="15" class="vibe-spin" />러프를 읽고 있어요</p>

        <section v-if="job.stage === 'reference'" class="vibe-card" aria-label="빈 컷 레퍼런스">
          <p class="vibe-card-title">{{ `빈 컷 ${blankCount}개의 기준 이미지를 정해 주세요` }}</p>
          <p class="vibe-card-desc">인물과 공간이 다른 컷과 이어지려면 레퍼런스가 필요해요.</p>
          <div class="vibe-suggest">
            <XTextButton class="vibe-sug" @click="edit.giveReference('cut')"><strong>다른 컷에서 가져오기</strong><span>추가 비용이 없어요</span></XTextButton>
            <XTextButton class="vibe-sug" @click="edit.giveReference('frame')"><strong>첫 프레임부터 만들기</strong><span>Seedream 5.5 · 빈 컷마다 13크레딧</span></XTextButton>
          </div>
        </section>

        <section v-if="job.stage === 'ask'" class="vibe-card" aria-label="되묻기">
          <p class="vibe-card-title">{{ `${slowCut + 1}번 컷의 “천천히”는 어느 쪽인가요?` }}</p>
          <p class="vibe-card-desc">{{ `메모: ${job.rough[slowCut]?.memo}` }}</p>
          <div class="vibe-suggest">
            <XTextButton v-for="a in ANSWERS" :key="a" class="vibe-sug" @click="edit.giveAnswer(a)"><strong>{{ a }}</strong></XTextButton>
          </div>
        </section>

        <section v-if="job.items.length && job.stage !== 'done'" class="vibe-card" :class="{ 'vibe-quote': job.stage === 'quote' && !edit.stale }" aria-label="계획과 견적">
          <div class="vibe-card-head">
            <p class="vibe-card-title">이렇게 작업할게요</p>
            <span v-if="job.stage === 'quote' && !edit.stale" class="vibe-countdown" :class="{ urgent: job.left <= 60 }"><Timer :size="13" /><span>견적 유효 시간</span><strong>{{ clock }}</strong></span>
          </div>
          <ul class="cut-plan">
            <li v-for="i in job.items" :key="i.id">
              <input v-if="i.kind !== 'keep'" v-model="i.picked" type="checkbox" :disabled="job.stage !== 'quote' || edit.stale" :aria-label="`${edit.numberOf(i.id)}번 컷 작업에 넣기`">
              <span v-else aria-hidden="true" />
              <XTextButton class="cut-plan-name" @click="emit('jump', i.id)"><b>{{ edit.numberOf(i.id) ? `${edit.numberOf(i.id)}번 컷` : '뺀 컷' }}</b><span>{{ i.action }}</span></XTextButton>
              <span v-if="i.kind !== 'keep'" class="cut-plan-credit">{{ `${i.credits.toLocaleString()}크레딧` }}</span>
              <p v-if="i.note">{{ i.note }}</p>
            </li>
          </ul>
          <dl class="vibe-rows">
            <div><dt>모델</dt><dd>Seedance 2.5 · 480p 초안</dd></div>
            <div><dt>청구 기준</dt><dd>컷마다 여유 2초를 더한 생성 길이</dd></div>
            <div><dt>잔액</dt><dd>{{ `✦ ${edit.balance.toLocaleString()}` }}</dd></div>
            <div v-if="job.stage === 'quote'" class="items-center"><dt id="cut-limit">이번 작업 한도</dt><dd><XInput v-model.number="edit.limit" type="number" min="0" step="100" class="w-28! text-right" aria-labelledby="cut-limit" /></dd></div>
            <div class="vibe-rows-total"><dt>예상 크레딧</dt><dd>{{ `✦ ${edit.quote.toLocaleString()}` }}</dd></div>
          </dl>
          <CostAfterLine v-if="job.stage === 'quote' && edit.quote" :credits="edit.quote" :balance="edit.balance" />
          <template v-if="job.stage === 'quote' || job.stage === 'expired'">
            <p v-if="edit.stale" class="cut-warn" role="status">편집이 바뀌었어요. 계획을 다시 받아 주세요</p>
            <p v-else-if="job.stage === 'expired'" class="cut-warn" role="status">견적 유효 시간이 지났어요. 차감된 크레딧은 없어요</p>
            <p v-else-if="edit.shortBy" class="cut-warn" role="status">{{ `크레딧이 ${edit.shortBy.toLocaleString()} 부족해요. 컷을 빼거나 충전해 주세요` }}</p>
            <p v-else-if="edit.overBy" class="cut-warn" role="status">{{ `한도를 ${edit.overBy.toLocaleString()}크레딧 넘었어요. 컷을 빼거나 한도를 바꿔 주세요` }}</p>
            <div class="vibe-actions">
              <XButton v-if="edit.stale || job.stage === 'expired'" class="vibe-btn" :disabled="!edit.cuts.length" @click="edit.handOver()">{{ edit.stale ? '바뀐 내용 다시 전달' : '다시 견적 받기' }}</XButton>
              <template v-else>
                <XButton variant="outline" class="vibe-btn" @click="emit('rewrite', job.items.find(i => i.kind !== 'keep')?.id ?? 0)">러프 고치기</XButton>
                <XButton class="vibe-btn" :disabled="!edit.canApprove" @click="edit.approve()">{{ edit.quote ? '승인하고 만들기' : '승인하고 반영하기' }}</XButton>
              </template>
            </div>
          </template>
        </section>

        <section v-if="results.length" class="vibe-card" aria-label="컷별 결과" @click="onResult">
          <p class="vibe-card-title">{{ job.stage === 'running' ? `만드는 중 · ${finished}/${results.length}` : '결과를 확인해 주세요' }}</p>
          <p class="vibe-card-desc">{{ job.stage === 'running' ? '패널을 닫아도 계속 만들어요.' : '받은 컷만 내 편집에 들어가요.' }}</p>
          <ul class="cut-results">
            <li v-for="i in results" :key="i.id">
              <img v-if="(i.status === 'done' ? i.after : i.before)?.thumb" :src="(i.status === 'done' ? i.after : i.before)?.thumb" alt="">
              <span v-else class="cut-noimg" />
              <div>
                <p><b>{{ edit.numberOf(i.id) ? `${edit.numberOf(i.id)}번 컷` : '뺀 컷' }}</b> <span>{{ i.action }}</span></p>
                <p class="cut-status" :class="i.decision || i.status"><LoaderCircle v-if="i.status === 'running'" :size="13" class="vibe-spin" /><span>{{ statusText(i) }}</span></p>
              </div>
              <div v-if="i.status === 'done' && !i.decision" class="cut-result-actions">
                <XButton variant="outline" data-act="accept" :data-id="i.id">받기</XButton>
                <XButton variant="outline" data-act="reject" :data-id="i.id">되돌리기</XButton>
                <XButton variant="outline" data-act="rewrite" :data-id="i.id">다시 맡기기</XButton>
              </div>
              <div v-else-if="i.status === 'failed'" class="cut-result-actions">
                <XButton variant="outline" data-act="rerun" :data-id="i.id">{{ `다시 시도 · ${i.credits.toLocaleString()}크레딧` }}</XButton>
              </div>
            </li>
          </ul>
          <template v-if="job.stage === 'running'">
            <div class="vibe-actions"><XButton variant="outline" class="vibe-btn" :disabled="!results.some(i => i.status === 'wait')" @click="edit.stop()">남은 컷 멈추기</XButton></div>
            <XTextButton class="vibe-sim-link" @click="job.failNext = true; toast('지금 만드는 컷이 실패하는 상황을 보여 드려요')">프로토타입: 실패 상황 미리보기</XTextButton>
          </template>
          <div v-else-if="edit.undecided.length" class="vibe-actions">
            <XButton variant="outline" class="vibe-btn" @click="emit('compare')">이후 이어 보기</XButton>
            <XButton class="vibe-btn" @click="acceptCuts(edit.undecided.map(i => i.id))">모두 받기</XButton>
          </div>
        </section>
      </template>
    </div>

    <div class="vibe-composer">
      <div class="mb-2 flex gap-1.5 overflow-x-auto">
        <XChip v-if="edit.selected" selected class="shrink-0">{{ `선택 컷 ${edit.selectedIndex + 1}` }}</XChip>
        <XChip v-for="s in suggestions" :key="s" as="button" type="button" class="shrink-0" @click="send(s)">{{ s }}</XChip>
      </div>
      <form class="flex gap-2" @submit.prevent="send()">
        <XInput v-model="input" class="min-w-0 flex-1" placeholder="예: 3번 컷 조금 짧게" aria-label="AI에게 지시" autocomplete="off" />
        <MicButton @transcript="(t: string) => { input = input.trim() ? `${input.trim()} ${t}` : t }" />
        <XButton type="submit" variant="outline" size="icon" class="w-11 shrink-0" aria-label="보내기" :disabled="!input.trim()"><ArrowUp :size="16" /></XButton>
      </form>
    </div>
  </section>
</template>

<style src="~/assets/css/vibe-panel.css"></style>
<style scoped>
.cut-strip { height:100%; }
.cut-plan,.cut-results { list-style:none; margin:0; padding:0; }
.cut-plan li { display:grid; grid-template-columns:20px minmax(0,1fr) auto; column-gap:10px; align-items:center; border-top:1px solid var(--x-border); padding:4px 0; font-size:var(--x-text-sm); }
.cut-plan input { width:20px; height:20px; margin:0; accent-color:var(--x-brand); }
.cut-plan-name { display:flex; flex-wrap:wrap; align-items:center; gap:0 8px; min-height:var(--x-touch-min); text-align:left; color:var(--x-text); }
.cut-plan-name:hover { color:var(--x-brand); }
.cut-plan-credit { white-space:nowrap; font-variant-numeric:tabular-nums; }
.cut-plan p { grid-column:2 / 4; margin:-6px 0 8px; font-size:var(--x-text-xs); line-height:1.5; color:var(--x-text-2); overflow-wrap:anywhere; }
.cut-plan + .vibe-rows { border-top:1px solid var(--x-border); padding-top:8px; }
.cut-warn { margin:10px 0 0; font-size:var(--x-text-sm); line-height:1.5; color:var(--x-error-soft); }
.cut-results li { display:grid; grid-template-columns:88px minmax(0,1fr); gap:8px 12px; align-items:center; border-top:1px solid var(--x-border); padding:12px 0; font-size:var(--x-text-sm); }
.cut-results img,.cut-noimg { width:100%; aspect-ratio:16/9; object-fit:cover; border-radius:var(--x-radius-sm); background:var(--x-hover); }
.cut-noimg { border:1px dashed var(--x-border-strong); }
.cut-results p { margin:0; }
.cut-status { display:flex; align-items:center; gap:6px; margin-top:2px !important; color:var(--x-text-2); }
.cut-status.done,.cut-status.accepted { color:var(--x-success); }
.cut-status.failed { color:var(--x-error-soft); }
.cut-result-actions { grid-column:1 / 3; display:flex; flex-wrap:wrap; gap:6px; }
</style>
