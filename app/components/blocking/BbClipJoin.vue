<!-- 내보내기 서랍의 「만든 영상 자동으로 잇기」 카드 — 나눠 만든 영상을 고르면 순서·겹침·길이를 채워 보여 준다.
     블로킹보드의 같은 화면을 옮긴 목업: 파일은 이름만 읽고, 영상을 자르거나 잇지 않는다. -->
<script setup>
import { ref } from 'vue'
import { ArrowUp } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { moveClipUp, planClips } from '~/data/clip-join'

const props = defineProps({
  device: { type: String, default: 'pc' },
  parts: { type: Array, required: true }, // 무빙 영상 카드의 나누기 계획
  max: { type: Number, default: 0 }, // 고른 모델에서 파일 하나의 최대 길이(초), 0은 제한 없음
})
const btn = props.device === 'mo' ? 'h-11' : 'h-8'
const btnBase = 'rounded-md px-3 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) disabled:opacity-40'
const btnGhost = `${btnBase} border border-(--x-border) bg-transparent text-(--x-text) hover:bg-(--x-chip)`
const btnBrand = `${btnBase} bg-(--x-brand) font-bold text-(--x-on-brand) hover:bg-(--x-brand-hover)`

const fileInput = ref(null)
const clips = ref([])
const matched = ref(false)
const jumpCut = ref(true)

function onFiles(e) {
  const names = [...e.target.files].map(f => f.name)
  e.target.value = ''
  if (!names.length) return
  const plan = planClips(names, props.parts, props.max)
  clips.value = plan.clips
  matched.value = plan.matched
}
function join() {
  toast.info(`영상 ${clips.value.length}개를 하나로 이어요 — 목업에서는 영상을 만들지 않아요`)
}
</script>

<template>
  <section class="rounded-(--x-radius-md) border border-(--x-border) bg-(--x-card) p-4" aria-label="만든 영상 자동으로 잇기">
    <h3 class="m-0 text-(length:--x-text-base) font-bold text-(--x-text)">✂️ 만든 영상 자동으로 잇기</h3>
    <p class="m-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">AI로 나눠 만든 영상을 모두 고르면, 겹친 부분과 늘어진 구간을 자동으로 잘라 영상 하나로 이어 줘요. 예: part1.mp4, part2.mp4</p>
    <div class="mt-3 flex flex-wrap items-center gap-2">
      <XTextButton type="button" :class="[btnGhost, btn]" data-act="join-pick" @click="fileInput?.click()">영상 고르기</XTextButton>
      <input ref="fileInput" type="file" accept="video/*" multiple class="hidden" aria-label="이을 영상 고르기" @change="onFiles">
    </div>

    <template v-if="clips.length">
      <p class="m-0 mt-3 text-(length:--x-text-xs) leading-relaxed" :class="matched ? 'text-(--x-text-3)' : 'text-(--x-warning)'" role="status">{{ matched ? '지금 장면의 나누기 계획에서 겹침과 길이를 채웠어요. 순서가 맞는지 확인해 주세요.' : `지금 장면은 ${clips.length}개로 나누는 계획이 아니라서 겹침과 길이를 채우지 못했어요. 숫자를 직접 적거나, 비워 두면 자르지 않고 잇기만 해요.` }}</p>
      <ol class="m-0 mt-2 flex list-none flex-col gap-2 p-0" aria-label="이을 영상 순서">
        <li v-for="(c, i) in clips" :key="i" class="flex flex-wrap items-center gap-2 rounded-md border border-(--x-border) p-2 text-(length:--x-text-xs) text-(--x-text)">
          <XTextButton type="button" :class="[btnGhost, btn]" class="flex items-center" :disabled="i === 0" :aria-label="`${i + 1}번 영상을 앞으로`" data-act="join-up" @click="clips = moveClipUp(clips, i)"><ArrowUp :size="13" aria-hidden="true" /></XTextButton>
          <span class="w-4 text-center font-bold tabular-nums">{{ i + 1 }}</span>
          <span class="min-w-0 flex-1 basis-32 truncate font-semibold" translate="no" :title="c.name">{{ c.name }}</span>
          <label v-if="i > 0" class="flex items-center gap-1"><span class="whitespace-nowrap">앞 겹침</span><span class="w-20 shrink-0"><XInput v-model="c.overlapSec" type="number" min="0" step="0.1" aria-label="앞 겹침(초)" class="w-full" /></span><span>초</span></label>
          <label class="flex items-center gap-1"><span class="whitespace-nowrap">길이</span><span class="w-20 shrink-0"><XInput v-model="c.wantSec" type="number" min="0" step="0.1" aria-label="맞출 길이(초)" class="w-full" /></span><span>초</span></label>
        </li>
      </ol>
    </template>

    <label class="mt-3 flex items-center gap-2 text-(length:--x-text-sm) text-(--x-text)"><input v-model="jumpCut" type="checkbox" class="h-4 w-4 accent-(--x-brand)">계획보다 긴 영상은 점프컷으로 줄이기</label>
    <p class="m-0 mt-1 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">움직임이 적은 구간을 들어내 길이를 맞춰요. 말소리가 이어지는 구간은 자르지 않아요.</p>
    <div class="mt-3 flex flex-wrap gap-2">
      <XTextButton type="button" :class="[btnBrand, btn]" :disabled="!clips.length" data-act="join-run" @click="join">✂️ 자동으로 잇기</XTextButton>
    </div>
  </section>
</template>
