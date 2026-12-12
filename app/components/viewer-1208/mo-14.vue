<!-- 14 모바일 · 더보기 — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<script setup>
import { ref } from 'vue'
import { Clapperboard, Ellipsis, Folder, House, Image as ImageIcon } from '@lucide/vue'
import ToolDownloads from '~/components/ToolDownloads.vue'
const showVerify = ref(false)
</script>

<template>
<section id="mo-14" class="screen relative" data-title="14 모바일 · 더보기" style="background:var(--x-panel);color:var(--x-text);max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden">
<header class="flex h-[69px] items-center gap-2 border-b border-(--x-elevated) px-3.5">
<Button as="a" href="#mo-23" variant="ghost" aria-label="뒤로" class="h-11 w-11 shrink-0 text-[20px] text-(--x-text) hover:bg-(--x-elevated) hover:text-(--x-text)">‹</Button>
<strong class="ml-2 whitespace-nowrap text-[14px]">더보기</strong>
<span class="flex-1" />
<span class="whitespace-nowrap rounded-full border border-(--x-border) bg-(--x-elevated) px-3 py-1.5 text-[13px]">✦ 52,587</span>
</header>
<main class="px-4 pb-6 pt-4">
<div class="flex flex-col">
<Button variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b border-(--x-border) px-0 py-[8px] text-left text-(--x-text) hover:bg-transparent hover:text-(--x-text)" @click="showVerify = true"><span><strong class="block text-[14px]">인증하기</strong><span class="text-[12px] text-(--x-text-3)">이메일 인증 · 휴대폰 인증</span></span><span class="faq-chevron text-[20px] text-(--x-text-2)">›</span></Button>
<Button as="a" href="#mo-10" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b border-(--x-border) px-0 py-[8px] text-left text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><span><strong class="block text-[14px]">오디오</strong><span class="text-[12px] text-(--x-text-3)">SeedAudio · 보이스 · 드라마</span></span><span class="faq-chevron text-[20px] text-(--x-text-2)">›</span></Button>
<Button as="a" href="#mo-30" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b border-(--x-border) px-0 py-[8px] text-left text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><span><strong class="block text-[14px]">커뮤니티</strong><span class="text-[12px] text-(--x-text-3)">갤러리 · 공식 공개 영상</span></span><span class="faq-chevron text-[20px] text-(--x-text-2)">›</span></Button>
<Button as="a" href="#mo-12" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b border-(--x-border) px-0 py-[8px] text-left text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><span><strong class="block text-[14px]">요금제</strong><span class="text-[12px] text-(--x-text-3)">구독 · 크레딧 팩 · 환불</span></span><span class="faq-chevron text-[20px] text-(--x-text-2)">›</span></Button>
<Button as="a" href="https://hub.xconda.ai" target="_blank" rel="noopener" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b border-(--x-border) px-0 py-[8px] text-left text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><span><strong class="block text-[14px]">허브</strong><span class="text-[12px] text-(--x-text-3)">공지 · 툴 사용법 · 뉴스 · Q&amp;A</span></span><span class="faq-chevron text-[20px] text-(--x-text-2)">›</span></Button>
<Button as="a" href="#mo-45" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b border-(--x-border) px-0 py-[8px] text-left text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><span><strong class="block text-[14px]">워크스페이스</strong><span class="text-[12px] text-(--x-text-3)">내 조직 · 멤버</span></span><span class="faq-chevron text-[20px] text-(--x-text-2)">›</span></Button>
<Button as="a" href="#mo-44" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b border-(--x-border) px-0 py-[8px] text-left text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><span><strong class="block text-[14px]">MCP 연결</strong><span class="text-[12px] text-(--x-text-3)">Claude에서 바로 만들기</span></span><span class="faq-chevron text-[20px] text-(--x-text-2)">›</span></Button>
<Button as="a" href="#mo-46" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b border-(--x-border) px-0 py-[8px] text-left text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><span><strong class="block text-[14px]">이용 신청</strong><span class="text-[12px] text-(--x-text-3)">Enterprise · 워크스페이스 심사</span></span><span class="faq-chevron text-[20px] text-(--x-text-2)">›</span></Button>
<a href="#mo-06" class="flex items-center justify-between whitespace-nowrap border-b border-(--x-border) py-[8px] text-(--x-text) no-underline"><span><strong class="block text-[14px]">무료 체험 ↗</strong><span class="text-[12px] text-(--x-text-3)">새 창</span></span><span class="faq-chevron text-[20px] text-(--x-text-2)">›</span></a>
<Button as="a" href="#mo-14" variant="ghost" class="h-auto w-full justify-between whitespace-nowrap rounded-none border-b border-(--x-border) px-0 py-[8px] text-left text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><span><strong class="block text-[14px]">언어</strong><span class="text-[12px] text-(--x-text-3)">한국어</span></span><span class="faq-chevron text-[20px] text-(--x-text-2)">›</span></Button>
<Button as="a" href="#mo-01" variant="ghost" class="h-auto w-full justify-start whitespace-nowrap rounded-none px-0 py-[8px] text-left text-(--x-text) hover:bg-transparent hover:text-(--x-text)"><strong class="text-[14px]">로그아웃</strong></Button>
</div>
<section aria-labelledby="mo14-downloads-title" class="mt-6">
<h2 id="mo14-downloads-title" class="mb-1 text-[14px] font-black">도구 다운로드</h2>
<p class="mb-3 text-[12px] leading-relaxed text-(--x-text-3)">크롬 확장과 블렌더 애드온을 내려받아 설치하세요.</p>
<ToolDownloads compact />
</section>
</main>
<nav aria-label="하단 메뉴" class="flex border-t border-(--x-border) bg-(--x-bg) px-0.5 py-[8px]">
<Button as="a" href="#mo-03" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-[12px] text-(--x-text-2) hover:bg-transparent hover:text-(--x-text)"><span class="text-[20px] leading-none"><House :size="18" /></span>스튜디오</Button>
<Button as="a" href="#mo-05" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-[12px] text-(--x-text-2) hover:bg-transparent hover:text-(--x-text)"><span class="text-[20px] leading-none"><ImageIcon :size="18" /></span>이미지</Button>
<Button as="a" href="#mo-06" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-[12px] text-(--x-text-2) hover:bg-transparent hover:text-(--x-text)"><span class="text-[20px] leading-none"><Clapperboard :size="18" /></span>영상</Button>
<Button as="a" href="#mo-11" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-[12px] text-(--x-text-2) hover:bg-transparent hover:text-(--x-text)"><span class="text-[20px] leading-none"><Folder :size="18" /></span>프로젝트</Button>
<Button as="a" href="#mo-14" variant="ghost" class="h-12 flex-1 flex-col gap-0.5 whitespace-nowrap rounded-none px-0 text-[12px] text-(--x-brand) hover:bg-transparent hover:text-(--x-brand)"><span class="text-[20px] leading-none"><Ellipsis :size="18" /></span>더보기</Button>
</nav>
<VerifySheet sheet :open="showVerify" @close="showVerify = false" />
</section>
</template>
