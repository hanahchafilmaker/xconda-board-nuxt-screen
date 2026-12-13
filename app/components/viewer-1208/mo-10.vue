<!-- 10 모바일 · 오디오 — source: parts/screens-mo-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { Folder, House, Image as ImageIcon, Play, Ellipsis } from '@lucide/vue'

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
</script>

<template>
<section id="mo-10" class="screen" data-title="10 모바일 · 오디오" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<div class="bg-(--x-bg) font-['Noto_Sans_KR',sans-serif]">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-border) px-3.5">
<Button as="a" href="#mo-10" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 rounded-xl px-0 text-[20px] text-(--x-text-strong) hover:bg-transparent hover:text-(--x-text-strong)">‹</Button>
<span class="ml-2 min-w-0 flex-1 whitespace-nowrap text-[14px] font-extrabold text-(--x-text-strong)">오디오</span>
<span class="flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-(--x-border) bg-(--x-elevated) px-[12px] text-[13px] text-(--x-text-strong)">✦ 52,587</span>
</header>
<div class="px-4 pb-5 pt-4">
<p class="m-0 text-base font-bold text-(--x-text-strong)">SeedAudio</p>
<SegmentControl v-model="audioKind" aria-label="오디오 종류" :options="audioKindOptions" class="mt-2" />
<p class="mb-2.5 mt-0 pt-3.5 text-sm font-bold text-(--x-text-strong)">읽을 글</p>
<textarea aria-label="읽을 글" rows="4" class="w-full resize-y rounded-xl border border-(--x-border) bg-(--x-elevated) p-3 text-[13px] leading-6 text-(--x-text-strong) placeholder:text-(--x-text-2)">비가 그친 새벽, 경비실의 불은 아직 꺼지지 않았다.</textarea>
<p class="mb-2 mt-0 pt-3.5 text-sm font-bold text-(--x-text-strong)">목소리</p>
<SegmentControl v-model="voice" variant="chips" aria-label="목소리" :options="voiceOptions" />
<Button as="a" href="#mo-36" class="mt-4 h-12 w-full justify-center whitespace-nowrap rounded-(--x-radius-lg) bg-(--x-brand) text-[14px] font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90">만들기</Button>
<div class="mt-4 rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) p-4">
<p class="m-0 mb-3 text-sm font-bold text-(--x-text-strong)">미리듣기</p>
<LazyAudioWavePlayer />
</div>
<Button as="a" href="#mo-09" variant="outline" class="mt-2.5 h-12 w-full justify-center whitespace-nowrap rounded-(--x-radius-lg) border-(--x-border) bg-(--x-elevated) text-[14px] text-(--x-text-strong) hover:bg-(--x-hover) hover:text-(--x-text-strong)">영상 › 립싱크로 가기 →</Button>
</div>
<nav aria-label="하단 메뉴" class="flex border-t border-(--x-border) px-0.5 py-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><House :size="18" /></span>스튜디오</Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><ImageIcon :size="18" /></span>이미지</Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><Play :size="18" /></span>영상</Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-normal text-(--x-text-2) hover:bg-transparent hover:text-(--x-text-2)"><span class="block text-lg leading-[1.3]"><Folder :size="18" /></span>프로젝트</Button>
<Button as="a" href="#mo-14" variant="ghost" aria-current="page" class="h-12 flex-1 flex-col gap-0 whitespace-nowrap px-1 text-xs font-bold text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="block text-lg leading-[1.3]"><Ellipsis :size="18" aria-hidden="true" class="mx-auto shrink-0" /></span>더보기</Button>
</nav>
</div>
</section>
</template>
