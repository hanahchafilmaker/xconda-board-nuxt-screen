<!-- 생성 실패 카드 (REQ-V04 · UI1219-P0-01): 실패 이유 3종 + 이유별 다음 행동 + 크레딧 복구 상태.
     영상 생성 기록(34·35·39)과 Flex Board(41) 그림 생성 실패에서 같이 쓴다.
     이유 설명·크레딧 안내 문구는 화면에 늘어놓지 않고 칩 호버(title)로 보여 준다.
     복구 상태는 운영에서 서버 상태 값(none·restoring·restored)을 그대로 넣는다. -->
<script setup lang="ts">
import { computed } from 'vue'
import { TriangleAlert } from '@lucide/vue'

type Reason = 'external' | 'input' | 'policy'
type Credit = 'none' | 'restoring' | 'restored'
interface Action { label: string, href?: string, act?: string, arg?: string, primary?: boolean, title?: string }

const props = withDefaults(defineProps<{
  title: string
  meta?: string
  reason: Reason
  credit: Credit
  /** 이유별 기본 행동 주소: 다시 시도·입력 수정·가이드 보기 */
  retryHref?: string
  editHref?: string
  guideHref?: string
  /** 기본 행동 대신(또는 앞에) 둘 행동 — Flex의 순화해서 다시 보내기 등.
   *  primary는 노란 테두리 강조. 노란 채움은 화면의 주요 행동(생성·영상으로 만들기) 하나에만 쓴다 */
  actions?: Action[]
  compact?: boolean
}>(), { meta: '', retryHref: undefined, editHref: undefined, guideHref: undefined, actions: () => [], compact: false })

const REASON = {
  external: { label: '외부 장애', title: '생성 서버에 일시적인 문제가 생겼어요. 같은 설정으로 다시 시도할 수 있어요' },
  input: { label: '입력 오류', title: '참조나 설정 중 생성할 수 없는 값이 있어요. 입력을 고친 뒤 다시 만들어 주세요' },
  policy: { label: '콘텐츠 검수 거절', title: '콘텐츠 검수 기준에 맞지 않는 표현이 있어요. 가이드에서 허용 기준을 확인해 주세요' },
} as const
const CREDIT = {
  none: { label: '미차감', title: '생성 전에 멈춰서 크레딧이 차감되지 않았어요' },
  restoring: { label: '크레딧 복구 중', title: '실패하면 크레딧이 자동으로 돌아와요' },
  restored: { label: '크레딧 복구 완료', title: '실패하면 크레딧이 자동으로 돌아와요' },
} as const

const reasonCfg = computed(() => REASON[props.reason])
const creditCfg = computed(() => CREDIT[props.credit])
const defaultAction = computed<Action>(() => {
  if (props.reason === 'external') return { label: '다시 시도', href: props.retryHref, act: 'fail-retry', primary: true }
  if (props.reason === 'input') return { label: '입력 수정', href: props.editHref, act: 'fail-edit', primary: true }
  return { label: '가이드 보기', href: props.guideHref, act: 'fail-guide' }
})
const allActions = computed(() => [...props.actions, defaultAction.value])
</script>

<template>
  <XCard class="gap-0 border-(--x-error)/40 bg-(--x-error-bg)/60" :class="compact ? 'p-2.5' : 'p-3'" role="group" :aria-label="`${title} 생성 실패`" data-fail-card :data-reason="reason">
    <div class="flex flex-wrap items-center gap-2">
      <TriangleAlert :size="14" class="shrink-0 text-(--x-error-soft)" aria-hidden="true" />
      <p class="m-0 min-w-0 flex-1 truncate text-(length:--x-text-sm) font-semibold text-(--x-text)">{{ title }}</p>
      <XChip class="shrink-0 border-(--x-error)/50 px-2 py-0.5 text-(length:--x-text-xs) font-semibold text-(--x-error-soft)" :title="reasonCfg.title">{{ reasonCfg.label }}</XChip>
      <XChip class="shrink-0 px-2 py-0.5 text-(length:--x-text-xs) font-semibold" :class="credit === 'restored' ? 'border-(--x-success)/50 text-(--x-success)' : 'text-(--x-text-2)'" :title="creditCfg.title" role="status">{{ creditCfg.label }}</XChip>
    </div>
    <p v-if="meta" class="m-0 mt-1 text-(length:--x-text-xs) text-(--x-text-3)">{{ meta }}</p>
    <div class="mt-2.5 flex flex-wrap items-center gap-2">
      <XButton
        v-for="a in allActions"
        :key="a.label"
        :as="a.href ? 'a' : 'button'"
        :href="a.href"
        :type="a.href ? undefined : 'button'"
        variant="outline"
        :data-act="a.act"
        :data-arg="a.arg"
        :title="a.title"
        class="h-9 whitespace-nowrap px-3 text-(length:--x-text-sm)"
        :class="a.primary ? 'border-(--x-brand) font-bold text-(--x-brand)' : ''"
      >{{ a.label }}</XButton>
    </div>
  </XCard>
</template>
