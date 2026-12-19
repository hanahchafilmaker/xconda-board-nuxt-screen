<!-- 인앱 허브 없음 (정책 제49조, Cha 결정 2026-12-12).
     허브는 서비스 안 화면으로 만들지 않고 외부 링크로만 연다. -->
<script setup>
import { ArrowUpRight, Library } from '@lucide/vue'
</script>

<template>
  <section aria-label="허브" class="mx-auto flex w-full max-w-[560px] flex-col items-start gap-4 rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card) p-6 text-(--x-text)">
    <span class="flex h-11 w-11 items-center justify-center rounded-full bg-(--x-brand) text-black">
      <Library :size="20" aria-hidden="true" />
    </span>
    <h1 class="m-0 text-(length:--x-text-xl) font-extrabold tracking-[-0.3px]">허브</h1>
    <p class="m-0 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">가이드 영상·Q&amp;A·공지는 외부 허브에서 볼 수 있어요.</p>
    <a
      href="https://hub.xconda.ai"
      target="_blank"
      rel="noopener"
      class="inline-flex min-h-[48px] items-center gap-2 rounded-(--x-radius-md) bg-(--x-brand) px-5 text-(length:--x-text-sm) font-bold text-black no-underline hover:bg-(--x-brand)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"
    >허브 열기 <ArrowUpRight :size="17" aria-hidden="true" /></a>
    <p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">새 창에서 열려요</p>
  </section>
</template>
