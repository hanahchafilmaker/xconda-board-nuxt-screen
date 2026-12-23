<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight, GraduationCap, Library, Play } from '@lucide/vue'
import { HUB_CATEGORY_LABEL, hubItemBySlug } from '~/data/hub-content'
import type { HubItem } from '~/data/hub-content'

const props = withDefaults(defineProps<{
  slugs: string[]
  device?: 'pc' | 'ta' | 'mo'
  title?: string
}>(), { device: 'pc', title: '허브에서 더 보기' })

const items = computed(() => props.slugs
  .map((slug) => hubItemBySlug(slug)).filter((item): item is HubItem => Boolean(item)))
// 허브는 외부 링크만 (정책 제49조, Cha 결정 2026-12-12)
const hubHref = 'https://hub.xconda.ai'
</script>

<template>
  <section class="hub-related-links" :class="`hub-related-${props.device}`" aria-label="허브 관련 가이드">
    <div class="hub-related-head">
      <div>
        <p><GraduationCap :size="13" aria-hidden="true" />허브 가이드 영상</p>
        <h2>{{ props.title }}</h2>
      </div>
      <a :href="hubHref" target="_blank" rel="noopener" class="hub-related-all"><Library :size="15" aria-hidden="true" />허브 전체 보기 <ArrowUpRight :size="16" aria-hidden="true" /></a>
    </div>
    <div class="hub-related-grid">
      <a
        v-for="item in items" :key="item.slug" :href="hubHref" target="_blank" rel="noopener"
        class="hub-related-card"
      >
        <span class="hub-related-thumb">
          <img v-if="item.thumbnail" :src="item.thumbnail" alt="">
          <span class="hub-related-play">
            <Play v-if="item.kind === 'video'" :size="17" fill="currentColor" aria-hidden="true" />
            <GraduationCap v-else :size="17" aria-hidden="true" />
          </span>
          <span v-if="item.duration" class="hub-related-duration">{{ item.duration }}</span>
        </span>
        <span class="hub-related-copy">
          <small>{{ item.kind === 'video' ? '가이드 영상' : HUB_CATEGORY_LABEL[item.category] }}</small>
          <strong>{{ item.title }}</strong>
          <span>{{ item.summary }}</span>
        </span>
        <ArrowUpRight class="hub-related-arrow" :size="18" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>

<style scoped>
.hub-related-links { margin:32px 0 8px; padding:20px; border:1px solid var(--x-border); border-radius:var(--x-radius-lg); background:var(--x-panel); color:var(--x-text); }
.hub-related-head { display:flex; align-items:flex-end; justify-content:space-between; gap:16px; margin-bottom:14px; }
.hub-related-head p { display:flex; align-items:center; gap:6px; margin:0 0 4px; color:var(--x-brand); font-size:var(--x-text-xs); font-weight:800; letter-spacing:.04em; }
.hub-related-head h2 { margin:0; font-size:var(--x-text-xl); letter-spacing:-.02em; }
.hub-related-all { display:inline-flex; min-height:44px; align-items:center; gap:6px; color:var(--x-brand); font-size:var(--x-text-sm); font-weight:750; white-space:nowrap; }
.hub-related-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
.hub-related-card { display:flex; min-height:112px; align-items:flex-start; gap:14px; padding:14px; border:1px solid var(--x-border); border-radius:var(--x-radius-lg); background:var(--x-card-muted); color:var(--x-text); }
.hub-related-card:hover { border-color:var(--x-border-strong); background:var(--x-elevated); }
.hub-related-card:focus-visible,.hub-related-all:focus-visible { outline:2px solid var(--x-brand); outline-offset:3px; }
.hub-related-thumb { position:relative; display:block; width:116px; flex-shrink:0; overflow:hidden; aspect-ratio:16/10; border-radius:var(--x-radius-md); background:var(--x-elevated); }
.hub-related-thumb img { width:100%; height:100%; object-fit:cover; }
.hub-related-play { position:absolute; left:50%; top:50%; display:flex; width:36px; height:36px; align-items:center; justify-content:center; transform:translate(-50%,-50%); border-radius:var(--x-radius-pill); background:var(--x-brand); color:var(--x-black); }
.hub-related-duration { position:absolute; right:6px; bottom:6px; padding:2px 6px; border-radius:var(--x-radius-pill); background:color-mix(in srgb, var(--x-black) 78%, transparent); color:var(--x-white); font-size:var(--x-text-xs); font-weight:750; }
.hub-related-copy { display:flex; min-width:0; flex:1; flex-direction:column; gap:4px; }
.hub-related-copy small { color:var(--x-brand); font-size:var(--x-text-xs); font-weight:800; }
.hub-related-copy strong { font-size:var(--x-text-sm); line-height:1.42; }
.hub-related-copy > span { display:-webkit-box; overflow:hidden; color:var(--x-text-3); font-size:var(--x-text-xs); line-height:1.5; -webkit-box-orient:vertical; -webkit-line-clamp:2; }
.hub-related-arrow { flex-shrink:0; color:var(--x-text-dim); }
.hub-related-mo { margin:20px 16px 24px; padding:16px; }
.hub-related-mo .hub-related-grid { grid-template-columns:1fr; }
.hub-related-mo .hub-related-thumb { width:96px; }
.hub-related-ta .hub-related-grid { grid-template-columns:1fr; }
</style>
