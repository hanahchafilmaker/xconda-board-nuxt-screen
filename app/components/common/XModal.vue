<!-- 공통 모달: 딤 + 시트. 모바일은 하단 시트, 그 외 가운데 카드. -->
<script setup lang="ts">
withDefaults(defineProps<{ label?: string, sheet?: boolean, class?: string }>(), { sheet: false })
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <div class="x-scrim x-modal-scrim" @click.self="emit('close')">
    <div
      role="dialog" aria-modal="true" :aria-label="label"
      :class="['x-modal-common', sheet ? 'x-modal-common--sheet' : '', $props.class]"
    >
      <slot />
    </div>
  </div>
</template>


