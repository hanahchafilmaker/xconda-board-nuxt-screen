<!-- 영상 생성 결과·프롬프트를 커뮤니티(밈 프롬프트/에셋)에 공유하는 공통 버튼+모달.
     실제 게시 전송은 목업. PC·태블릿·모바일 영상 생성 화면이 함께 쓴다. -->
<script setup>
// 루트가 버튼+모달 두 개라 부모가 준 여백 클래스(mt-2·mb-2)가
// 자동으로 붙지 않는다. 버튼에 직접 연결해 세로 버튼 간격을 지킨다.
defineOptions({ inheritAttrs: false })
import { computed, ref, useAttrs } from 'vue'
const attrs = useAttrs()
import { Check, Share2, X } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = defineProps({
  device: { type: String, default: 'pc' },
  wide: { type: Boolean, default: false },
  prompt: { type: String, default: '카메라를 향해 천천히 뒤돌아보며 놀란 표정, 5초, 클로즈업' },
})
const open = ref(false)
const shared = ref(false)
const title = ref('내 밈 프롬프트')
const sharePrompt = ref(true)
const shareRefs = ref(true)
const communityHref = computed(() => props.device === 'mo' ? '#mo-22' : props.device === 'ta' ? '#screen-ta-22' : '#screen-22')

function openModal() { shared.value = false; open.value = true }
function share() {
  if (!title.value.trim()) { toast('제목을 적어 주세요'); return }
  shared.value = true
  toast.success('커뮤니티에 공유했어요 (목업 — 실제 게시 전송 없음)')
}
const chip = 'flex h-9 items-center gap-2 whitespace-nowrap rounded-md border px-2.5 text-(length:--x-text-xs) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)'
const chipOn = 'border-(--x-brand) bg-(--x-brand)/15 font-bold text-(--x-brand)'
const chipOff = 'border-(--x-border) bg-white/[0.03] text-(--x-text-3) hover:text-(--x-text)'
</script>

<template>
  <button type="button" data-community-share
    class="flex h-8 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-(--x-brand)/70 px-3 text-(length:--x-text-xs) font-bold text-(--x-brand) hover:bg-(--x-brand)/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
    :class="[wide ? 'h-11 w-full text-(length:--x-text-sm)' : '', attrs.class]"
    @click="openModal">
    <Share2 :size="13" aria-hidden="true" />커뮤니티에 공유하기
  </button>

  <XModal v-if="open" label="커뮤니티에 공유하기" :sheet="device === 'mo'" class="community-share-modal" @close="open = false">
    <div class="flex items-start gap-3">
      <div class="min-w-0 flex-1">
        <h2 class="text-(length:--x-text-lg) font-extrabold leading-snug">커뮤니티에 공유하기</h2>
        <p class="mb-0 mt-1 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">영상과 함께 프롬프트·레퍼런스를 밈 프롬프트/에셋으로 공개해요.</p>
      </div>
      <button type="button" aria-label="닫기" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--x-border) text-(--x-text-3) hover:text-(--x-text)" @click="open = false">
        <X :size="16" aria-hidden="true" />
      </button>
    </div>

    <template v-if="!shared">
      <label class="mt-4 block text-(length:--x-text-xs) font-bold" for="community-share-title">제목</label>
      <input id="community-share-title" v-model="title" type="text"
        class="mt-1.5 h-10 w-full rounded-md border border-(--x-border) bg-(--x-panel) px-3 text-(length:--x-text-sm) text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">

      <p class="mb-0 mt-4 text-(length:--x-text-xs) font-bold">함께 공개</p>
      <div class="mt-1.5 flex flex-wrap gap-2">
        <button type="button" :aria-pressed="sharePrompt" :class="[chip, sharePrompt ? chipOn : chipOff]" @click="sharePrompt = !sharePrompt">
          <Check v-if="sharePrompt" :size="12" aria-hidden="true" />프롬프트
        </button>
        <button type="button" :aria-pressed="shareRefs" :class="[chip, shareRefs ? chipOn : chipOff]" @click="shareRefs = !shareRefs">
          <Check v-if="shareRefs" :size="12" aria-hidden="true" />레퍼런스·에셋
        </button>
      </div>
      <p v-if="sharePrompt" class="mb-0 mt-3 rounded-md border border-(--x-border) bg-(--x-panel) px-3 py-2.5 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">{{ prompt }}</p>
      <p v-if="shareRefs" class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-text-3)">@Image1 · 역할 장면 — 레퍼런스 썸네일이 함께 보여요.</p>

      <div class="mt-5 flex gap-2">
        <button type="button" class="flex h-11 flex-1 items-center justify-center rounded-md border border-(--x-border) text-(length:--x-text-sm) font-bold text-(--x-text)" @click="open = false">취소</button>
        <button type="button" class="flex h-11 flex-[2] items-center justify-center gap-2 rounded-md bg-(--x-brand) text-(length:--x-text-sm) font-extrabold text-(--x-on-brand) x-btn-primary" @click="share">
          <Share2 :size="14" aria-hidden="true" />커뮤니티에 공유하기
        </button>
      </div>
      <p class="mb-0 mt-2 text-center text-(length:--x-text-xs) text-(--x-text-3)">프로토타입이라 실제 게시 전송은 아직 없어요.</p>
    </template>

    <template v-else>
      <p class="mb-0 mt-5 flex items-center gap-2 rounded-md border border-(--x-brand)/50 bg-(--x-brand)/10 px-3 py-3 text-(length:--x-text-sm) font-bold text-(--x-brand)">
        <Check :size="15" aria-hidden="true" />「{{ title }}」을(를) 커뮤니티에 공유했어요.
      </p>
      <div class="mt-4 flex gap-2">
        <button type="button" class="flex h-11 flex-1 items-center justify-center rounded-md border border-(--x-border) text-(length:--x-text-sm) font-bold text-(--x-text)" @click="open = false">닫기</button>
        <a :href="communityHref" class="flex h-11 flex-[2] items-center justify-center rounded-md bg-(--x-brand) text-(length:--x-text-sm) font-extrabold text-(--x-on-brand)" @click="open = false">커뮤니티에서 보기</a>
      </div>
    </template>
  </XModal>
</template>

<style scoped>
:deep(.community-share-modal) { max-width: 520px; max-height: calc(100vh - 32px); overflow-y: auto; }
</style>
