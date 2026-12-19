<!-- 오디오 — 반응형 단일 마크업 (2026-12-18 Cha "프리뷰를 반응형으로")
     기기별 pc/ta/mo 복제 템플릿을 하나로 합쳤다. PC 기준 레이아웃에서
     태블릿·모바일은 폭에 따라 카드 열 수와 여백만 줄어든다.
     헤더·하단 메뉴는 공통 셸이 담당하므로 여기서 다시 만들지 않는다. -->
<script setup>
import { ref } from 'vue'

defineProps({
  device: { type: String, required: true }, // 호환용. 레이아웃은 폭 기준 반응형
})

const audioKindOptions = [
  { value: 'studio', label: '스튜디오' },
  { value: 'voice', label: '보이스' },
  { value: 'drama', label: '드라마' },
  { value: 'template', label: '템플릿' },
]
const audioKind = ref('voice')
const voiceOptions = [
  { value: 'calm-male', label: '차분한 남성' },
  { value: 'bright-female', label: '밝은 여성' },
  { value: 'low-narration', label: '낮은 내레이션' },
  { value: 'child', label: '아이' },
]
const voice = ref('calm-male')
const kinds = [
  { title: '스튜디오', desc: '장면에 맞는 소리를 한곳에서' },
  { title: '보이스', desc: '대사·나레이션 목소리' },
  { title: '드라마', desc: '여러 인물 대화' },
  { title: '템플릿', desc: '자주 쓰는 소리 바로 쓰기' },
]
</script>

<template>
  <main class="x-responsive-tool mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
    <p class="text-xs text-(--x-text-3)">오디오</p>
    <h2 class="mt-2 text-(length:--x-text-2xl) font-bold leading-tight tracking-[-0.02em]">오디오</h2>
    <p class="mt-2 max-w-[720px] text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">
      음성·효과음·음악은 기존 SeedAudio에서 만들어요. 립싱크는 영상 › 다듬기에 있어요.
    </p>

    <div class="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
      <section aria-label="오디오 만들기" class="min-w-0">
        <SegmentControl v-model="audioKind" aria-label="오디오 종류" :options="audioKindOptions" />
        <p class="mb-2 mt-6 text-sm font-bold">읽을 글</p>
        <textarea
          aria-label="읽을 글"
          rows="4"
          class="w-full resize-y rounded-xl border border-(--x-border) bg-(--x-elevated) p-3 text-(length:--x-text-sm) leading-6 text-(--x-text) placeholder:text-(--x-text-2)"
        >비가 그친 새벽, 경비실의 불은 아직 꺼지지 않았다.</textarea>
        <p class="mb-2 mt-6 text-sm font-bold">목소리</p>
        <SegmentControl v-model="voice" variant="chips" aria-label="목소리" :options="voiceOptions" />
        <XButton as="a" href="#screen-16" class="mt-6 h-12 w-full justify-center whitespace-nowrap text-(length:--x-text-sm) font-bold sm:w-auto sm:px-8">만들기</XButton>
        <XCard class="mt-6 gap-2 p-5">
          <p class="m-0 text-sm font-semibold">미리듣기</p>
          <LazyAudioWavePlayer />
        </XCard>
        <XButton as="a" href="#screen-16" variant="outline" class="mt-4 h-10 whitespace-nowrap text-(length:--x-text-sm)">영상 › 립싱크로 가기 →</XButton>
      </section>

      <section aria-label="SeedAudio 종류" class="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <XCard v-for="kind in kinds" :key="kind.title" class="gap-2 p-5">
          <span class="text-xs text-(--x-text-3)">SeedAudio</span>
          <span class="text-sm font-semibold">{{ kind.title }}</span>
          <span class="text-(length:--x-text-xs) text-(--x-text-2)">{{ kind.desc }}</span>
        </XCard>
      </section>
    </div>
  </main>
</template>
