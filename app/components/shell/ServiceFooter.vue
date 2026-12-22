<!-- 서비스 공통 푸터 (Cha 2026-12-16): 왼쪽 로고·회사 정보, 오른쪽 링크 열.
     항목 정본: data/nav.ts FOOTER_COMPANY_LINES · FOOTER_COLUMNS.
     어디에 붙일지(스크롤 영역 끝 등)는 셸(pages/service.vue ensureFooterNav)이 정한다. -->
<script setup lang="ts">
import logoUrl from '~/assets/img/xconda-logo.png'
import { FOOTER_COLUMNS, FOOTER_COMPANY_LINES, shellHref } from '~/data/nav'

const props = defineProps<{ device: string, t: (ko: string) => string }>()
const prefix = props.device === 'mo' ? '#mo-' : props.device === 'ta' ? '#screen-ta-' : '#screen-'
const isExternal = (href: string) => href.startsWith('http')
// 사이트 안 페이지(오픈소스 고지)는 지금 언어를 이어 간다
const route = useRoute()
const linkHref = (link: Parameters<typeof shellHref>[0]) => {
  const href = shellHref(link, prefix)
  const lang = route.query.lang
  return href.startsWith('/') && typeof lang === 'string' && lang !== 'ko' ? `${href}?lang=${lang}` : href
}
</script>

<template>
  <footer class="service-site-footer">
    <div class="service-footer-inner">
      <div class="service-footer-brand">
        <a :href="`${prefix}01`" aria-label="Xconda 홈으로" class="service-footer-logo-link"><img :src="logoUrl" alt="Xconda" class="service-footer-logo"></a>
        <p class="service-footer-company">
          <template v-for="(line, i) in FOOTER_COMPANY_LINES" :key="i"><br v-if="i">{{ line }}</template>
        </p>
      </div>
      <nav class="service-footer-nav" aria-label="푸터">
        <div v-for="col in FOOTER_COLUMNS" :key="col.head" class="service-footer-col">
          <p class="service-footer-head">{{ t(col.head) }}</p>
          <a
            v-for="link in col.links"
            :key="link.label"
            :href="linkHref(link)"
            :target="isExternal(shellHref(link, prefix)) ? '_blank' : undefined"
            :rel="isExternal(shellHref(link, prefix)) ? 'noopener' : undefined"
          >{{ t(link.label) }}</a>
        </div>
      </nav>
    </div>
  </footer>
</template>
