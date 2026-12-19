<!-- 인증하기 모달/시트 (결정 38·42 단계별 인증).
     1단계 이메일 인증 → 2단계 휴대폰 인증. 재발송 30초·인증번호 10분·입력 5회 안내.
     웰컴 크레딧 지급 약속은 넣지 않는다 (지급 중단 중). 완료 시 무료 도구 하루 1회 제한 해제만 안내.
     목업: 실제 발송·검증 없이 입력값 형식만 확인하고 단계를 진행한다. -->
<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { CircleCheck, Mail, Phone, X } from '@lucide/vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  sheet: { type: Boolean, default: false },
})
const emit = defineEmits(['close'])

const step = ref(1) // 1 이메일 · 2 휴대폰 · 3 완료
const email = ref('')
const emailCode = ref('')
const emailSent = ref(false)
const phone = ref('')
const phoneCode = ref('')
const phoneSent = ref(false)
const error = ref('')
const resendLeft = ref(0)
let resendTimer = null

function stopResendTimer() {
  if (resendTimer) { clearInterval(resendTimer); resendTimer = null }
  resendLeft.value = 0
}
function startResendTimer() {
  stopResendTimer()
  resendLeft.value = 30
  resendTimer = setInterval(() => {
    resendLeft.value -= 1
    if (resendLeft.value <= 0) stopResendTimer()
  }, 1000)
}
onBeforeUnmount(stopResendTimer)

const dialogRef = ref(null)
watch(() => props.open, (open) => {
  if (!open) { stopResendTimer(); return }
  // 열리면 첫 입력으로 포커스 이동 (키보드 Esc·Tab 순환이 시트 안에서 시작되게)
  nextTick(() => (dialogRef.value?.querySelector('input') || dialogRef.value?.querySelector('button'))?.focus())
  step.value = 1
  emailCode.value = ''
  emailSent.value = false
  phoneCode.value = ''
  phoneSent.value = false
  error.value = ''
  stopResendTimer()
})

function sendEmailCode() {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
    error.value = '이메일 주소 형식이 올바르지 않아요.'
    return
  }
  error.value = ''
  emailSent.value = true
  startResendTimer()
}
function confirmEmail() {
  if (!emailSent.value) { sendEmailCode(); return }
  if (!emailCode.value.trim()) {
    error.value = '인증번호를 입력하세요.'
    return
  }
  error.value = ''
  stopResendTimer()
  step.value = 2
}
function sendPhoneCode() {
  if (phone.value.replace(/[^0-9]/g, '').length < 10) {
    error.value = '휴대폰 번호를 입력하세요.'
    return
  }
  error.value = ''
  phoneSent.value = true
  startResendTimer()
}
function confirmPhone() {
  if (!phoneSent.value) { sendPhoneCode(); return }
  if (!phoneCode.value.trim()) {
    error.value = '인증번호를 입력하세요.'
    return
  }
  error.value = ''
  stopResendTimer()
  step.value = 3
}
</script>

<template>
  <XModal sheet
    v-if="open"
    class="z-30"
    :class="sheet ? 'items-end' : 'items-center justify-center px-4'"
    @close="emit('close')"
    @keydown.esc="emit('close')"
  >
    <div
      ref="dialogRef"
      role="dialog"
      aria-modal="true"
      aria-label="인증하기"
      class="w-full bg-(--x-card-muted) px-5 pb-6 pt-5 text-(--x-text)"
      :class="sheet ? 'x-sheet rounded-t-lg pt-3' : 'x-modal max-w-[420px] rounded-(--x-radius-lg) border border-(--x-border)'"
    >
      <div v-if="sheet" class="x-sheet-handle" aria-hidden="true" />
      <div class="flex items-start gap-3">
        <strong class="text-(length:--x-text-base)">인증하기</strong>
        <span class="flex-1" />
        <button
          type="button"
          aria-label="닫기"
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-(--x-border) bg-(--x-chip) text-(--x-text) hover:bg-(--x-border)"
          @click="emit('close')"
        >
          <X :size="15" />
        </button>
      </div>

      <template v-if="step < 3">
        <p class="mb-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">이메일 인증을 마친 뒤 휴대폰 인증까지 마치면 무료 도구 하루 1회 제한이 풀려요.</p>
        <ol class="mb-0 mt-4 flex list-none gap-2 p-0 text-(length:--x-text-xs) font-semibold">
          <li
            class="flex-1 rounded-(--x-radius-md) border px-3 py-2 text-center"
            :class="step === 1 ? 'border-(--x-brand) bg-(--x-brand)/10 text-(--x-brand)' : 'border-(--x-border) text-(--x-text-3)'"
          >
            1단계 · 이메일 인증
          </li>
          <li
            class="flex-1 rounded-(--x-radius-md) border px-3 py-2 text-center"
            :class="step === 2 ? 'border-(--x-brand) bg-(--x-brand)/10 text-(--x-brand)' : 'border-(--x-border) text-(--x-text-3)'"
          >
            2단계 · 휴대폰 인증
          </li>
        </ol>

        <form v-if="step === 1" class="mt-4" novalidate @submit.prevent="confirmEmail">
          <label class="flex items-center gap-2 text-(length:--x-text-xs) font-semibold text-(--x-text-soft)">
            <Mail :size="13" aria-hidden="true" />이메일 주소
          </label>
          <div class="mt-1.5 flex gap-2">
            <input
              v-model="email"
              type="email"
              autocomplete="email"
              placeholder="name@example.com"
              aria-label="이메일 주소"
              class="h-11 min-w-0 flex-1 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) px-3 text-(length:--x-text-sm) text-(--x-text) outline-none focus:border-(--x-brand)"
              @input="error = ''"
            >
            <button
              type="button"
              :disabled="resendLeft > 0"
              class="h-11 shrink-0 whitespace-nowrap rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-3 text-(length:--x-text-sm) font-semibold text-(--x-text) hover:bg-(--x-border) disabled:opacity-50"
              @click="sendEmailCode"
            >
              {{ emailSent ? '재발송' : '인증번호 보내기' }}
            </button>
          </div>
          <template v-if="emailSent">
            <label class="mt-3.5 block text-(length:--x-text-xs) font-semibold text-(--x-text-soft)">인증번호</label>
            <input
              v-model="emailCode"
              type="text"
              inputmode="numeric"
              autocomplete="one-time-code"
              aria-label="이메일 인증번호"
              class="mt-1.5 h-11 w-full rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) px-3 text-(length:--x-text-sm) text-(--x-text) outline-none focus:border-(--x-brand)"
              @input="error = ''"
            >
          </template>
          <p v-if="error" role="alert" class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-error-soft)">{{ error }}</p>
          <button
            type="submit"
            class="mt-4 h-11 w-full whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90 x-btn-primary"
          >
            {{ emailSent ? '이메일 인증 확인' : '인증번호 보내기' }}
          </button>
        </form>

        <form v-else class="mt-4" novalidate @submit.prevent="confirmPhone">
          <label class="flex items-center gap-2 text-(length:--x-text-xs) font-semibold text-(--x-text-soft)">
            <Phone :size="13" aria-hidden="true" />휴대폰 번호
          </label>
          <div class="mt-1.5 flex gap-2">
            <input
              v-model="phone"
              type="tel"
              autocomplete="tel"
              placeholder="010-0000-0000"
              aria-label="휴대폰 번호"
              class="h-11 min-w-0 flex-1 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) px-3 text-(length:--x-text-sm) text-(--x-text) outline-none focus:border-(--x-brand)"
              @input="error = ''"
            >
            <button
              type="button"
              :disabled="resendLeft > 0"
              class="h-11 shrink-0 whitespace-nowrap rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) px-3 text-(length:--x-text-sm) font-semibold text-(--x-text) hover:bg-(--x-border) disabled:opacity-50"
              @click="sendPhoneCode"
            >
              {{ phoneSent ? '재발송' : '인증번호 보내기' }}
            </button>
          </div>
          <template v-if="phoneSent">
            <label class="mt-3.5 block text-(length:--x-text-xs) font-semibold text-(--x-text-soft)">인증번호</label>
            <input
              v-model="phoneCode"
              type="text"
              inputmode="numeric"
              autocomplete="one-time-code"
              aria-label="휴대폰 인증번호"
              class="mt-1.5 h-11 w-full rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) px-3 text-(length:--x-text-sm) text-(--x-text) outline-none focus:border-(--x-brand)"
              @input="error = ''"
            >
          </template>
          <p v-if="error" role="alert" class="mb-0 mt-2 text-(length:--x-text-xs) text-(--x-error-soft)">{{ error }}</p>
          <button
            type="submit"
            class="mt-4 h-11 w-full whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90 x-btn-primary"
          >
            {{ phoneSent ? '휴대폰 인증 확인' : '인증번호 보내기' }}
          </button>
        </form>

        <p class="mb-0 mt-3.5 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">인증번호는 10분 동안 유효하고, 5회까지 입력할 수 있어요. 재발송은 30초 뒤에 할 수 있어요.<span v-if="resendLeft > 0"> 재발송까지 {{ resendLeft }}초 남았어요.</span></p>
      </template>

      <div v-else class="mt-4 text-center">
        <CircleCheck :size="40" class="mx-auto text-(--x-brand)" aria-hidden="true" />
        <p class="mb-0 mt-3 text-(length:--x-text-base) font-bold">인증이 완료됐어요</p>
        <p class="mb-0 mt-1.5 text-(length:--x-text-sm) leading-relaxed text-(--x-text-3)">무료 도구 하루 1회 제한이 풀렸어요. 이제 제한 없이 쓸 수 있어요.</p>
        <button
          type="button"
          class="mt-5 h-11 w-full whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) text-(length:--x-text-sm) font-bold text-(--x-on-brand) hover:bg-(--x-brand)/90 x-btn-primary"
          @click="emit('close')"
        >
          닫기
        </button>
      </div>
    </div>
  </XModal>
</template>
