<!-- 공통 입력창 -->
<script setup lang="ts">
import Input from '~/components/ui/input/Input.vue'
defineProps<{ class?: string }>()
const model = defineModel<string | number>()
</script>

<template>
  <Input v-model="model" :class="['x-input-common', $props.class]" />
</template>


