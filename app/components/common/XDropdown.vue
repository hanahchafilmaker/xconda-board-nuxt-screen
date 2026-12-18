<!-- 공통 드롭다운 틀: 절대 배치 팝오버 카드. 위치·너비·그림자는 화면마다 달라
     class로 받고, 안쪽 메뉴 항목은 슬롯으로 받는다. 면·테두리·모서리는 XCard 토큰.
     모달은 XModal, 선택형 드롭다운(값 고르기)은 SelectMenu를 쓴다. -->
<script setup lang="ts">
defineProps<{ class?: string }>()
</script>

<template>
  <XCard :class="$props.class">
    <slot />
  </XCard>
</template>
