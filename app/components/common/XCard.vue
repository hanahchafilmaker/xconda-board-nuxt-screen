<!-- 공통 카드: 면·테두리·모서리는 토큰 한 곳에서. -->
<script setup lang="ts">
import Card from '~/components/ui/card/Card.vue'
defineProps<{ class?: string }>()
</script>

<template>
  <Card :class="['x-card-common', $props.class]">
    <slot />
  </Card>
</template>


