<!-- 공통 서비스 헤더 셸: 높이·배경·테두리·여백 통일.
     안쪽 내용(로고·메뉴·크레딧)은 화면마다 달라 슬롯으로 받는다.
     variant="plain": 기존 자체 헤더(div 상단바)를 모양 변경 없이 공통 헤더로
     옮길 때 쓴다 — x-header 기본 스타일을 얹지 않고 넘긴 class만 적용한다.
     기기별·화면별 차이(메뉴 구성·워크스페이스/체험하기·스튜디오 3열·한국어·접기·
     개인/조직 썸네일)는 슬롯 내용과 class로 보존한다.
     블로킹보드 도구 다크 바는 실제 화면 기준이라 이 컴포넌트를 쓰지 않는다. -->
<script setup lang="ts">
withDefaults(defineProps<{ device?: 'pc' | 'ta' | 'mo', variant?: 'default' | 'plain', class?: string }>(), { device: 'pc', variant: 'default' })
</script>

<template>
  <header :class="variant === 'plain' ? ['x-header-plain', $props.class] : ['x-header', `x-header--${device}`, $props.class]">
    <slot />
  </header>
</template>
