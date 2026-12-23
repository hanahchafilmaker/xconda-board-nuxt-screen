<!-- Claude 로고 마크 (주황 별 모양) -->
<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 20 })
</script>

<template>
  <svg class="claude-logo" :width="size" :height="size" viewBox="0 0 24 24" role="img" aria-label="Claude">
    <g style="fill: var(--x-claude)">
    <path d="M12 12 L10.9 1 Q12 0 13.1 1 Z" transform="rotate(0 12 12)"/>
    <path d="M12 12 L10.9 2.5 Q12 1.5 13.1 2.5 Z" transform="rotate(30 12 12)"/>
    <path d="M12 12 L10.9 0.5 Q12 -0.5 13.1 0.5 Z" transform="rotate(60 12 12)"/>
    <path d="M12 12 L10.9 3 Q12 2 13.1 3 Z" transform="rotate(90 12 12)"/>
    <path d="M12 12 L10.9 1 Q12 0 13.1 1 Z" transform="rotate(120 12 12)"/>
    <path d="M12 12 L10.9 2 Q12 1 13.1 2 Z" transform="rotate(150 12 12)"/>
    <path d="M12 12 L10.9 0.5 Q12 -0.5 13.1 0.5 Z" transform="rotate(180 12 12)"/>
    <path d="M12 12 L10.9 2.5 Q12 1.5 13.1 2.5 Z" transform="rotate(210 12 12)"/>
    <path d="M12 12 L10.9 1 Q12 0 13.1 1 Z" transform="rotate(240 12 12)"/>
    <path d="M12 12 L10.9 3 Q12 2 13.1 3 Z" transform="rotate(270 12 12)"/>
    <path d="M12 12 L10.9 1 Q12 0 13.1 1 Z" transform="rotate(300 12 12)"/>
    <path d="M12 12 L10.9 2 Q12 1 13.1 2 Z" transform="rotate(330 12 12)"/>
    </g>
  </svg>
</template>

<style scoped>
.claude-logo { flex: 0 0 auto; display: inline-block; vertical-align: middle; }
</style>
