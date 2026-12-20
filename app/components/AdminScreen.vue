<!-- 어드민 (목업) — 크레딧 일괄 지급. 예시안 keuredis-ilgwal-jigeub-ui-yesian 기준.
     이메일 목록·금액·사유 → 미리보기(미가입/이미 지급됨 구분) → 지급 확정 → 결과. 실제 지급 아님. -->
<script setup>
import { computed, ref } from 'vue'
import { ArrowLeft, CheckCircle2, ShieldCheck, X } from '@lucide/vue'

defineProps({ device: { type: String, default: 'pc' } })
const emit = defineEmits(['close'])

const emails = ref('user1@example.com\nuser2@example.com\nnew-member@example.com\nalready@example.com')
const amount = ref(1500)
const reason = ref('')
const step = ref('input') // input | preview | done

// 목업 판정: 실제로는 서버가 가입·기지급 여부를 확인한다
const rows = computed(() => emails.value.split(/[\n,;]+/).map(s => s.trim()).filter(Boolean).map(email => ({
  email,
  status: email.startsWith('new-') ? '미가입' : email.startsWith('already') ? '이미 지급됨' : '지급 가능',
})))
const payable = computed(() => rows.value.filter(r => r.status === '지급 가능'))
const total = computed(() => payable.value.length * (Number(amount.value) || 0))
</script>

<template>
  <div class="fixed inset-0 z-[70] overflow-y-auto bg-(--x-bg)" role="dialog" aria-label="어드민 크레딧 일괄 지급">
    <div class="mx-auto max-w-[880px] px-4 py-6">
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" class="flex h-11 items-center gap-1.5 rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) font-bold text-(--x-text) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="emit('close')"><ArrowLeft :size="15" />돌아가기</button>
        <div class="min-w-0 flex-1">
          <p class="x-eyebrow m-0 inline-flex items-center gap-1.5"><ShieldCheck :size="14" aria-hidden="true" />어드민</p>
          <h2 class="x-h1 m-0 mt-2">크레딧 일괄 지급</h2>
          <p class="x-subtitle m-0 mt-2">목업 화면이에요. 실제로 지급되지 않아요.</p>
        </div>
        <button type="button" aria-label="어드민 닫기" class="flex h-11 w-11 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(--x-text) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="emit('close')"><X :size="16" /></button>
      </div>

      <div v-if="step === 'input'" class="mt-6 space-y-4 rounded-2xl border border-(--x-border) bg-(--x-card-muted) p-5">
        <label class="block">
          <span class="text-(length:--x-text-sm) font-bold text-(--x-text)">이메일 목록 (한 줄에 하나)</span>
          <textarea v-model="emails" rows="6" class="mt-2 w-full rounded-xl border border-(--x-border) bg-(--x-elevated) p-3 text-(length:--x-text-sm) leading-relaxed text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-label="이메일 목록" />
        </label>
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="block">
            <span class="text-(length:--x-text-sm) font-bold text-(--x-text)">1인당 크레딧</span>
            <input v-model.number="amount" type="number" min="1" class="mt-2 h-11 w-full rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-label="1인당 크레딧">
          </label>
          <label class="block">
            <span class="text-(length:--x-text-sm) font-bold text-(--x-text)">지급 사유</span>
            <input v-model="reason" type="text" class="mt-2 h-11 w-full rounded-xl border border-(--x-border) bg-(--x-elevated) px-3 text-(length:--x-text-sm) text-(--x-text) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" placeholder="예: SIADAFF 참가 크레딧 추가 지급" aria-label="지급 사유">
          </label>
        </div>
        <button type="button" class="flex h-11 w-full items-center justify-center rounded-xl bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" @click="step = 'preview'">미리보기</button>
      </div>

      <div v-else-if="step === 'preview'" class="mt-6 rounded-2xl border border-(--x-border) bg-(--x-card-muted) p-5">
        <p class="text-(length:--x-text-sm) font-bold text-(--x-text)">미리보기 — 지급 가능 {{ payable.length }}명 · 총 {{ total.toLocaleString() }}크레딧</p>
        <p class="mt-1 text-(length:--x-text-xs) text-(--x-text-3)">{{ reason || '지급 사유 미입력' }} · 1인당 {{ Number(amount).toLocaleString() }}크레딧</p>
        <div class="mt-4 overflow-x-auto">
          <table class="w-full text-left text-(length:--x-text-sm)">
            <thead><tr class="border-b border-(--x-border) text-(--x-text-3)"><th class="py-2 pr-3 font-semibold">이메일</th><th class="py-2 pr-3 font-semibold">상태</th><th class="py-2 font-semibold">지급액</th></tr></thead>
            <tbody>
              <tr v-for="r in rows" :key="r.email" class="border-b border-(--x-border)/60">
                <td class="break-all py-2.5 pr-3 text-(--x-text)">{{ r.email }}</td>
                <td class="py-2.5 pr-3"><span class="rounded-md px-2 py-0.5 text-(length:--x-text-xs) font-bold" :class="r.status === '지급 가능' ? 'bg-(--x-brand)/15 text-(--x-brand)' : r.status === '미가입' ? 'bg-white/[0.06] text-(--x-text-3)' : 'bg-white/[0.06] text-(--x-text-2)'">{{ r.status }}</span></td>
                <td class="py-2.5 text-(--x-text-2)">{{ r.status === '지급 가능' ? Number(amount).toLocaleString() : '—' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="mt-5 flex flex-wrap gap-2">
          <button type="button" class="flex h-11 flex-1 items-center justify-center rounded-xl border border-(--x-border) bg-(--x-elevated) text-(length:--x-text-sm) font-bold text-(--x-text) hover:bg-(--x-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="step = 'input'">목록 수정</button>
          <button type="button" :disabled="!payable.length" class="flex h-11 flex-1 items-center justify-center rounded-xl bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) disabled:opacity-40 x-btn-primary" @click="step = 'done'">지급 확정 (목업)</button>
        </div>
      </div>

      <div v-else class="mt-6 rounded-2xl border border-(--x-border) bg-(--x-card-muted) p-5 text-center">
        <CheckCircle2 :size="36" class="mx-auto text-(--x-brand)" />
        <p class="mt-3 text-(length:--x-text-base) font-bold text-(--x-text)">지급 완료 (목업)</p>
        <p class="mt-1 text-(length:--x-text-sm) leading-relaxed text-(--x-text-2)">{{ payable.length }}명에게 총 {{ total.toLocaleString() }}크레딧 · 미가입 {{ rows.filter(r => r.status === '미가입').length }}명 제외 · 이미 지급됨 {{ rows.filter(r => r.status === '이미 지급됨').length }}명 제외</p>
        <button type="button" class="mt-5 flex h-11 w-full items-center justify-center rounded-xl bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) x-btn-primary" @click="step = 'input'">새 지급</button>
      </div>
    </div>
  </div>
</template>
