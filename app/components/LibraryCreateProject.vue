<!-- 라이브러리 새 프로젝트 창. 만들 이름만 받고, 실제로 추가하고 옮겨 가는 일은 AssetLibrary가 한다. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { FolderPlus } from '@lucide/vue'
import { toast } from 'vue-sonner'
import type { AccountKind } from '~/components/shell/types'

const props = defineProps<{ account: AccountKind, projects: string[] }>()
const emit = defineEmits<{ close: [], create: [name: string] }>()

const name = ref('')
const trimmed = computed(() => name.value.trim())
function submit() {
  if (!trimmed.value) return
  if (props.projects.includes(trimmed.value)) { toast('이미 있는 프로젝트 이름이에요'); return }
  emit('create', trimmed.value)
}
</script>

<template>
  <XModal sheet class="z-40" title="새 프로젝트" :subtitle="account === 'org' ? '조직 라이브러리' : '개인 라이브러리'" @close="emit('close')">
    <label class="block text-(length:--x-text-xs) font-bold text-(--x-text-2)">프로젝트 이름</label>
    <XInput v-model="name" aria-label="프로젝트 이름" class="mt-1.5 w-full" @keydown.enter="submit" />
    <p v-if="account === 'org'" class="mt-2 text-(length:--x-text-xs) text-(--x-text-3)">프로젝트 예산은 워크스페이스에서 배정해요.</p>
    <div class="mt-4 flex gap-2">
      <XButton size="lg" variant="outline" class="flex flex-1 items-center justify-center text-(length:--x-text-sm)" @click="emit('close')">취소</XButton>
      <XButton size="lg" class="flex flex-1 items-center justify-center gap-2 text-(length:--x-text-sm)" :disabled="!trimmed" data-own-action @click="submit"><FolderPlus :size="16" />프로젝트 만들기</XButton>
    </div>
  </XModal>
</template>
