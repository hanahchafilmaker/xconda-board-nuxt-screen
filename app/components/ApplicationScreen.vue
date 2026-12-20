<!-- 46 Enterprise/워크스페이스 이용 신청 — 공용 구현 (pc/ta/mo wrapper가 device만 넘긴다).
     신청 → 심사 → 승인 구조. 승인 전에는 워크스페이스가 열리지 않음을 폼·완료 화면에서 안내한다.
     프로토타입이라 실제 네트워크 전송·개인정보 저장은 하지 않는다 (제출은 화면 안에서만 처리). -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import {
  ArrowLeft, Building2, Check, ChevronDown, CircleAlert, CircleCheck, ClipboardCheck,
  Ellipsis, Folder, Globe, House, Image as ImageIcon, LoaderCircle, Mail, Phone, Play,
  ShieldCheck, Sparkles, User, Users,
} from '@lucide/vue'

const props = defineProps<{ device: 'pc' | 'ta' | 'mo' }>()

const isPc = computed(() => props.device === 'pc')
const isTa = computed(() => props.device === 'ta')
const isMo = computed(() => props.device === 'mo')

// 해시 규칙: pc #screen-N, ta #screen-ta-N, mo #mo-N
function href(n: number): string {
  const prefix = props.device === 'pc' ? '#screen-' : props.device === 'ta' ? '#screen-ta-' : '#mo-'
  return prefix + String(n).padStart(2, '0')
}
const pricingHref = computed(() => href(isMo.value ? 12 : 20))
const workspaceHref = computed(() => href(45))
const screenId = computed(() => href(46).slice(1))
const uid = (name: string) => `${props.device}-app-${name}`

// ---- 폼 상태 ----
type FieldKey = 'company' | 'name' | 'email' | 'phone' | 'plan' | 'headcount' | 'purpose' | 'consent'
const FIELD_ORDER: FieldKey[] = ['company', 'name', 'email', 'phone', 'plan', 'headcount', 'purpose', 'consent']

const form = reactive({
  company: '',
  name: '',
  email: '',
  phone: '',
  plan: '',
  headcount: '',
  usage: '',
  purpose: '',
  note: '',
  consent: false,
  marketing: false,
})
const submitting = ref(false)
const submitted = ref(false)
const showConsentDetail = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const successHeadingRef = ref<HTMLElement | null>(null)
let submitTimer: ReturnType<typeof setTimeout> | null = null
onBeforeUnmount(() => { if (submitTimer) clearTimeout(submitTimer) })

// 희망 플랜: 정책 플랜명만 쓴다. 가격은 새로 만들지 않는다 (요금제 화면으로 안내).
const planOptions = [
  { value: '', label: '플랜을 선택해 주세요' },
  { value: 'Lite', label: 'Lite', desc: '워크스페이스 인원 1명까지' },
  { value: 'Plus', label: 'Plus', desc: '워크스페이스 인원 3명까지' },
  { value: 'Pro', label: 'Pro', desc: '워크스페이스 인원 5명까지' },
  { value: 'Studio', label: 'Studio', desc: '워크스페이스 인원 10명까지' },
  { value: 'Max', label: 'Max', desc: '워크스페이스 인원 20명까지' },
  { value: 'Enterprise', label: 'Enterprise', desc: '인원 무제한 · 신청 후 심사' },
  { value: 'undecided', label: '아직 정하지 않았어요', desc: '상담 후 함께 정해요' },
]
const headcountOptions = [
  { value: '1-3', label: '1~3명' },
  { value: '4-5', label: '4~5명' },
  { value: '6-10', label: '6~10명' },
  { value: '11-20', label: '11~20명' },
  { value: '21+', label: '21명 이상' },
]
const usageOptions = [
  { value: '', label: '선택 안 함' },
  { value: 'trial', label: '시험 제작 위주예요' },
  { value: 'regular', label: '정기적으로 제작해요' },
  { value: 'bulk', label: '대량으로 제작해요' },
  { value: 'unknown', label: '아직 모르겠어요' },
]
const planLabel = computed(() => planOptions.find((o) => o.value === form.plan)?.label ?? form.plan)
const headcountLabel = computed(() => headcountOptions.find((o) => o.value === form.headcount)?.label ?? '')
const usageLabel = computed(() => usageOptions.find((o) => o.value === form.usage)?.label ?? '')

// ---- 검증: VeeValidate + Zod 스키마 ----
// 오류 문구는 기존 그대로 유지한다. 폼 상태(form)는 화면 표시용으로 두고,
// 검증 상태는 VeeValidate가 관리한다(입력 동기화는 아래 watch).
const applicationSchema = z.object({
  company: z.string().trim()
    .min(1, '회사명을 입력해 주세요')
    .min(2, '회사명은 2자 이상 입력해 주세요')
    .max(100, '회사명은 100자 이하로 입력해 주세요'),
  name: z.string().trim()
    .min(1, '담당자 이름을 입력해 주세요')
    .min(2, '담당자 이름은 2자 이상 입력해 주세요')
    .max(50, '담당자 이름은 50자 이하로 입력해 주세요'),
  email: z.string().trim()
    .min(1, '업무 이메일을 입력해 주세요')
    .max(254, '이메일 형식을 확인해 주세요. 예: name@company.co.kr')
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, '이메일 형식을 확인해 주세요. 예: name@company.co.kr'),
  phone: z.string()
    .refine((v) => {
      const digits = v.replace(/[\s()-]/g, '')
      return !digits || /^(\+82|0)\d{8,10}$/.test(digits)
    }, '전화번호 형식을 확인해 주세요. 예: 010-1234-5678'),
  plan: z.string().min(1, '희망 플랜을 선택해 주세요'),
  headcount: z.string().min(1, '예상 인원을 선택해 주세요'),
  purpose: z.string().trim()
    .min(1, '용도를 입력해 주세요')
    .min(10, '용도는 10자 이상 적어 주세요')
    .max(500, '용도는 500자 이하로 적어 주세요'),
  consent: z.boolean().refine((v) => v, '개인정보 수집·이용에 동의해 주세요'),
})

const {
  errors,
  validate: validateForm,
  validateField: validateFormField,
  setValues,
  setErrors,
} = useForm({
  validationSchema: toTypedSchema(applicationSchema),
  initialValues: {
    company: '', name: '', email: '', phone: '',
    plan: '', headcount: '', purpose: '', consent: false,
  },
  // 입력 도중 오류를 새로 띄우지 않는다 — blur·제출 시점에만 검증하고,
  // 이미 오류가 표시된 필드는 onInput에서 다시 검증한다(기존 동작 유지).
  validateOnMount: false,
})
// 화면 폼 상태 → 검증 상태 동기화
watch(form, (v) => {
  setValues({
    company: v.company, name: v.name, email: v.email, phone: v.phone,
    plan: v.plan, headcount: v.headcount, purpose: v.purpose, consent: v.consent,
  }, false)
}, { deep: true })

async function applyError(key: FieldKey): Promise<boolean> {
  const { valid } = await validateFormField(key)
  return valid
}
// 오류 문구는 그 칸을 한 번 건드렸거나(blur) 제출을 시도한 뒤에만 보인다.
// 검증 상태(errors)가 어떤 경로로 먼저 채워져도 빈 폼에 빨간 문구가 뜨지 않게 한다.
const touched = reactive(new Set<FieldKey>())
const triedSubmit = ref(false)
const shownErrors = computed(() => {
  const out: Partial<Record<FieldKey, string>> = {}
  for (const [k, v] of Object.entries(errors.value) as [FieldKey, string | undefined][]) {
    if (v && (triedSubmit.value || touched.has(k))) out[k] = v
  }
  return out
})
function onBlur(key: FieldKey) {
  touched.add(key)
  void applyError(key)
}
function onInput(key: FieldKey) {
  if (shownErrors.value[key]) void applyError(key)
}
function focusField(key: FieldKey) {
  const root = rootRef.value
  if (!root) return
  const target = key === 'headcount'
    ? root.querySelector<HTMLElement>(`#${uid('headcount')} [role="radio"]`)
    : root.querySelector<HTMLElement>(`#${uid(key)}`)
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ block: 'center', behavior: 'smooth' })
}

async function onSubmit() {
  if (submitting.value || submitted.value) return // 중복 제출 방지
  triedSubmit.value = true
  const { valid } = await validateForm()
  if (!valid) {
    const firstInvalid = FIELD_ORDER.find((k) => errors.value[k])
    if (firstInvalid) nextTick(() => focusField(firstInvalid))
    return
  }
  submitting.value = true
  useAnalytics().track('application_submit', { plan: form.plan, headcount: form.headcount })
  // 실제 전송 없이 화면 안에서만 처리한다.
  submitTimer = setTimeout(() => {
    submitting.value = false
    submitted.value = true
    nextTick(() => {
      successHeadingRef.value?.focus()
      successHeadingRef.value?.scrollIntoView({ block: 'start' })
    })
  }, 900)
}
function resetForm() {
  form.company = ''; form.name = ''; form.email = ''; form.phone = ''
  form.plan = ''; form.headcount = ''; form.usage = ''; form.purpose = ''; form.note = ''
  form.consent = false; form.marketing = false
  setErrors({})
  touched.clear()
  triedSubmit.value = false
  submitted.value = false
  nextTick(() => focusField('company'))
}

const inputClass = 'h-12 w-full rounded-(--x-radius-md) border bg-(--x-panel) px-3.5 text-(length:--x-text-sm) text-(--x-text) outline-none transition placeholder:text-(--x-text-dim) focus:border-[rgba(253,203,29,0.65)] focus:ring-2 focus:ring-[rgba(253,203,29,0.35)] disabled:opacity-50'
const inputBorder = (key: FieldKey) => (shownErrors.value[key] ? 'border-(--x-error-soft)' : 'border-(--x-border)')
const labelClass = 'mb-1.5 flex items-center gap-1 text-(length:--x-text-sm) font-semibold text-(--x-text)'
const hintClass = 'mt-1.5 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)'
const errorClass = 'mt-1.5 flex items-start gap-1 text-(length:--x-text-xs) font-medium leading-relaxed text-(--x-error-soft)'
const navBtn = 'flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-(--x-radius-md) px-2.5 text-(length:--x-text-xs) text-(--x-text) outline-none transition hover:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-(--x-brand)'
</script>

<template>
  <section
    :id="screenId"
    ref="rootRef"
    class="screen x-polish app-screen flex flex-col"
    :data-title="isPc ? '46 PC · Enterprise/워크스페이스 이용 신청' : isTa ? '46 태블릿 · Enterprise/워크스페이스 이용 신청' : '46 모바일 · Enterprise/워크스페이스 이용 신청'"
    :style="isPc
      ? 'position:relative;width:1440px;height:890px;overflow:hidden;background:var(--x-bg);color:var(--x-text)'
      : isTa
        ? 'position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-bg);color:var(--x-text)'
        : 'position:relative;width:390px;height:844px;max-width:390px;margin:0 auto 32px;border:1px solid var(--x-border);border-radius:var(--x-radius-md);overflow:hidden;background:var(--x-bg);color:var(--x-text)'"
  >
    <!-- 상단 바 (PC) -->
    <XHeader device="pc" v-if="isPc" class="h-16 shrink-0 gap-2">
      <a :href="href(3)" class="flex min-h-11 shrink-0 items-center rounded-(--x-radius-md) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-label="Xconda 홈">
        <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0">
      </a>
      <a :href="href(6)" :class="navBtn">스튜디오 ▾</a>
      <a :href="href(10)" :class="navBtn">이미지 ▾</a>
      <a :href="href(13)" :class="navBtn">영상 ▾</a>
      <a :href="href(17)" :class="navBtn">오디오</a>
      <a :href="href(22)" :class="navBtn">커뮤니티</a>
      <a :href="href(13)" class="flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-3 text-(length:--x-text-xs) font-semibold text-black outline-none transition hover:bg-(--x-brand)/90 focus-visible:ring-2 focus-visible:ring-(--x-brand) focus-visible:ring-offset-2 focus-visible:ring-offset-(--x-bg)">AI 제작 맡기기</a>
      <span class="flex-1" />
      <a :href="workspaceHref" :class="navBtn">Workspace</a>
      <a href="https://hub.xconda.ai" target="_blank" rel="noopener" :class="navBtn">Hub</a>
      <a :href="pricingHref" :class="navBtn">요금</a>
      <a :href="href(43)" :class="navBtn">MCP</a>
      <a :href="href(46)" aria-current="page" class="flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-(--x-radius-md) border border-[rgba(253,203,29,0.55)] bg-(--x-brand)/10 px-3 text-(length:--x-text-xs) font-semibold text-(--x-brand) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">이용 신청</a>
      <a :href="href(46)" class="ml-1 flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-(--x-radius-md) border border-(--x-border) bg-transparent px-3 text-(length:--x-text-xs) font-bold text-(--x-text) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-label="KO 언어 선택"><Globe :size="15" aria-hidden="true" />KO</a>
      <a :href="href(5)" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm) text-(--x-text) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-label="프로필 메뉴">J</a>
    </XHeader>

    <!-- 상단 바 (태블릿) -->
    <XHeader device="pc" v-else-if="isTa" class="h-16 shrink-0 gap-2">
      <a :href="href(3)" class="flex min-h-11 shrink-0 items-center rounded-(--x-radius-md) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-label="Xconda 홈">
        <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="shrink-0">
      </a>
      <a :href="href(13)" class="flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-(--x-radius-md) bg-(--x-brand) px-3 text-(length:--x-text-xs) font-semibold text-black outline-none transition hover:bg-(--x-brand)/90 focus-visible:ring-2 focus-visible:ring-(--x-brand) focus-visible:ring-offset-2 focus-visible:ring-offset-(--x-bg)">AI 제작 맡기기</a>
      <span class="flex-1" />
      <a :href="href(46)" aria-current="page" class="flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-(--x-radius-md) border border-[rgba(253,203,29,0.55)] bg-(--x-brand)/10 px-3 text-(length:--x-text-xs) font-semibold text-(--x-brand) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)">이용 신청</a>
      <a :href="pricingHref" class="flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-(--x-radius-md) px-2 text-(length:--x-text-sm) text-(--x-text) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)"><XCreditBadge /></a>
      <a :href="href(5)" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card) text-(length:--x-text-sm) text-(--x-text) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-label="프로필 메뉴">J</a>
    </XHeader>

    <!-- 상단 바 (모바일) -->
    <XHeader device="pc" v-else class="h-[72px] shrink-0 gap-2 px-3.5">
      <a :href="pricingHref" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-(--x-radius-md) border border-(--x-border) bg-(--x-chip) text-(--x-text) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand)" aria-label="뒤로">
        <ArrowLeft :size="16" aria-hidden="true" />
      </a>
      <strong class="ml-1 whitespace-nowrap text-(length:--x-text-sm)">이용 신청</strong>
      <span class="flex-1" />
    </XHeader>

    <main class="min-h-0 flex-1 overflow-y-auto">
      <div class="app-layout x-page" :class="isPc ? 'grid grid-cols-[minmax(0,1fr)] items-start gap-5' : ''">
        <!-- 본문 열 -->
        <div class="min-w-0">
          <div class="x-page-head">
            <p class="x-eyebrow flex items-center gap-2">
              <Building2 :size="14" aria-hidden="true" />
              <span>Enterprise · 워크스페이스</span>
            </p>
            <h1 class="x-h1">워크스페이스 이용 신청</h1>
            <p class="x-subtitle">
              팀과 함께 쓸 워크스페이스를 신청해 주세요. 신청 내용을 심사한 뒤 담당자 이메일로 결과를 안내해 드려요.
            </p>
          </div>
          <div class="flex items-start gap-2.5 rounded-(--x-radius-lg) border border-[rgba(253,203,29,0.4)] bg-(--x-brand)/[0.07] px-4 py-3.5" role="note">
            <ShieldCheck :size="18" class="mt-0.5 shrink-0 text-(--x-brand)" aria-hidden="true" />
            <p class="m-0 text-(length:--x-text-sm) leading-relaxed text-(--x-text)">
              조직 워크스페이스 신청 화면이에요(Enterprise 포함). 신청만으로 워크스페이스가 바로 열리지는 않아요. 심사에서 승인된 뒤에 워크스페이스를 열어 드려요. <span>조직 결제는 준비 중이라 지금은 결제 없이 신청할 수 있어요.</span>
            </p>
          </div>

          <!-- 완료 상태 -->
          <div v-if="submitted" class="mt-6 rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card) p-5" aria-live="polite">
            <CircleCheck :size="40" class="text-(--x-brand)" aria-hidden="true" />
            <h2 ref="successHeadingRef" tabindex="-1" class="m-0 mt-3 text-(length:--x-text-xl) font-bold outline-none">신청이 접수됐어요</h2>
            <p class="m-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-soft)">
              심사 결과는 입력하신 담당자 이메일로 안내해 드려요. 승인 전에는 워크스페이스가 열리지 않으니, 안내 메일을 먼저 확인해 주세요.
            </p>
            <h3 class="m-0 mt-6 text-(length:--x-text-sm) font-semibold text-(--x-text-3)">접수 요약</h3>
            <dl class="m-0 mt-2 divide-y divide-(--x-border) rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-panel) px-4">
              <div class="flex items-center justify-between gap-4 py-3">
                <dt class="shrink-0 text-(length:--x-text-sm) text-(--x-text-3)">회사명</dt>
                <dd class="m-0 min-w-0 break-words text-right text-(length:--x-text-sm) font-medium">{{ form.company.trim() }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4 py-3">
                <dt class="shrink-0 text-(length:--x-text-sm) text-(--x-text-3)">담당자</dt>
                <dd class="m-0 min-w-0 break-words text-right text-(length:--x-text-sm) font-medium">{{ form.name.trim() }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4 py-3">
                <dt class="shrink-0 text-(length:--x-text-sm) text-(--x-text-3)">업무 이메일</dt>
                <dd class="m-0 min-w-0 break-all text-right text-(length:--x-text-sm) font-medium">{{ form.email.trim() }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4 py-3">
                <dt class="shrink-0 text-(length:--x-text-sm) text-(--x-text-3)">희망 플랜</dt>
                <dd class="m-0 text-right text-(length:--x-text-sm) font-medium">{{ planLabel }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4 py-3">
                <dt class="shrink-0 text-(length:--x-text-sm) text-(--x-text-3)">예상 인원</dt>
                <dd class="m-0 text-right text-(length:--x-text-sm) font-medium">{{ headcountLabel }}</dd>
              </div>
              <div v-if="form.usage" class="flex items-center justify-between gap-4 py-3">
                <dt class="shrink-0 text-(length:--x-text-sm) text-(--x-text-3)">월 사용량</dt>
                <dd class="m-0 text-right text-(length:--x-text-sm) font-medium">{{ usageLabel }}</dd>
              </div>
            </dl>
            <h3 class="m-0 mt-6 text-(length:--x-text-sm) font-semibold text-(--x-text-3)">다음 단계</h3>
            <ol class="m-0 mt-2 list-none space-y-2.5 p-0">
              <li class="flex items-start gap-2.5 text-(length:--x-text-sm) leading-relaxed text-(--x-text-soft)">
                <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-(--x-brand) text-(length:--x-text-xs) font-bold text-black" aria-hidden="true">1</span>
                <span>신청 내용을 심사해요. 필요하면 담당자에게 추가로 여쭤볼 수 있어요.</span>
              </li>
              <li class="flex items-start gap-2.5 text-(length:--x-text-sm) leading-relaxed text-(--x-text-soft)">
                <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-(--x-brand) text-(length:--x-text-xs) font-bold text-black" aria-hidden="true">2</span>
                <span>심사 결과를 담당자 이메일로 안내해 드려요.</span>
              </li>
              <li class="flex items-start gap-2.5 text-(length:--x-text-sm) leading-relaxed text-(--x-text-soft)">
                <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-(--x-brand) text-(length:--x-text-xs) font-bold text-black" aria-hidden="true">3</span>
                <span>승인되면 워크스페이스를 열고 멤버를 초대할 수 있어요.</span>
              </li>
            </ol>
            <div class="mt-6 flex flex-col gap-2" :class="{ 'sm:flex-row': !isMo }">
              <a :href="workspaceHref" class="flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-(--x-radius-lg) bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-black outline-none transition hover:bg-(--x-brand)/90 focus-visible:ring-2 focus-visible:ring-(--x-brand) focus-visible:ring-offset-2 focus-visible:ring-offset-(--x-card)">워크스페이스 보기</a>
              <a :href="pricingHref" class="flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-semibold text-(--x-text) outline-none transition hover:bg-(--x-hover) focus-visible:ring-2 focus-visible:ring-(--x-brand)">요금제 보기</a>
            </div>
            <button type="button" class="mt-2 flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-(--x-radius-md) px-4 text-(length:--x-text-sm) font-medium text-(--x-text-soft) outline-none transition hover:bg-white/[0.05] focus-visible:ring-2 focus-visible:ring-(--x-brand)" @click="resetForm">
              새 신청 작성하기
            </button>
          </div>

          <!-- 신청 폼 -->
          <form v-else class="mt-6 rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card) p-5" novalidate @submit.prevent="onSubmit">
            <p class="m-0 text-(length:--x-text-xs) text-(--x-text-3)">* 표시는 필수 입력이에요</p>

            <div class="mt-5 grid gap-5" :class="{ 'grid-cols-2': isPc }">
              <div>
                <label :for="uid('company')" :class="labelClass">
                  <Building2 :size="14" class="text-(--x-text-3)" aria-hidden="true" />
                  <span>회사명</span>
                  <span class="text-(--x-brand)" aria-hidden="true">*</span>
                  <span class="sr-only">필수</span>
                </label>
                <input
                  :id="uid('company')" v-model="form.company" type="text" autocomplete="organization"
                  maxlength="100" placeholder="예: 큐브베리" required aria-required="true"
                  :aria-invalid="!!shownErrors.company" :aria-describedby="shownErrors.company ? uid('company-error') : undefined"
                  :class="[inputClass, inputBorder('company')]" :disabled="submitting"
                  @blur="onBlur('company')" @input="onInput('company')"
                >
                <p v-if="shownErrors.company" :id="uid('company-error')" :class="errorClass">
                  <CircleAlert :size="14" class="mt-0.5 shrink-0" aria-hidden="true" /><span>{{ shownErrors.company }}</span>
                </p>
              </div>

              <div>
                <label :for="uid('name')" :class="labelClass">
                  <User :size="14" class="text-(--x-text-3)" aria-hidden="true" />
                  <span>담당자 이름</span>
                  <span class="text-(--x-brand)" aria-hidden="true">*</span>
                  <span class="sr-only">필수</span>
                </label>
                <input
                  :id="uid('name')" v-model="form.name" type="text" autocomplete="name"
                  maxlength="50" placeholder="예: 김담당" required aria-required="true"
                  :aria-invalid="!!shownErrors.name" :aria-describedby="shownErrors.name ? uid('name-error') : undefined"
                  :class="[inputClass, inputBorder('name')]" :disabled="submitting"
                  @blur="onBlur('name')" @input="onInput('name')"
                >
                <p v-if="shownErrors.name" :id="uid('name-error')" :class="errorClass">
                  <CircleAlert :size="14" class="mt-0.5 shrink-0" aria-hidden="true" /><span>{{ shownErrors.name }}</span>
                </p>
              </div>

              <div>
                <label :for="uid('email')" :class="labelClass">
                  <Mail :size="14" class="text-(--x-text-3)" aria-hidden="true" />
                  <span>업무 이메일</span>
                  <span class="text-(--x-brand)" aria-hidden="true">*</span>
                  <span class="sr-only">필수</span>
                </label>
                <input
                  :id="uid('email')" v-model="form.email" type="email" autocomplete="email" inputmode="email"
                  maxlength="254" placeholder="name@company.co.kr" required aria-required="true"
                  :aria-invalid="!!shownErrors.email"
                  :aria-describedby="shownErrors.email ? `${uid('email-hint')} ${uid('email-error')}` : uid('email-hint')"
                  :class="[inputClass, inputBorder('email')]" :disabled="submitting"
                  @blur="onBlur('email')" @input="onInput('email')"
                >
                <p :id="uid('email-hint')" :class="hintClass">심사 결과를 이 이메일로 안내해 드려요</p>
                <p v-if="shownErrors.email" :id="uid('email-error')" :class="errorClass">
                  <CircleAlert :size="14" class="mt-0.5 shrink-0" aria-hidden="true" /><span>{{ shownErrors.email }}</span>
                </p>
              </div>

              <div>
                <label :for="uid('phone')" :class="labelClass">
                  <Phone :size="14" class="text-(--x-text-3)" aria-hidden="true" />
                  <span>연락처 전화번호</span>
                  <span class="font-normal text-(--x-text-3)">(선택)</span>
                </label>
                <input
                  :id="uid('phone')" v-model="form.phone" type="tel" autocomplete="tel" inputmode="tel"
                  maxlength="20" placeholder="010-1234-5678"
                  :aria-invalid="!!shownErrors.phone" :aria-describedby="shownErrors.phone ? uid('phone-error') : undefined"
                  :class="[inputClass, inputBorder('phone')]" :disabled="submitting"
                  @blur="onBlur('phone')" @input="onInput('phone')"
                >
                <p v-if="shownErrors.phone" :id="uid('phone-error')" :class="errorClass">
                  <CircleAlert :size="14" class="mt-0.5 shrink-0" aria-hidden="true" /><span>{{ shownErrors.phone }}</span>
                </p>
              </div>

              <div>
                <span :id="uid('plan-label')" :class="labelClass">
                  <ClipboardCheck :size="14" class="text-(--x-text-3)" aria-hidden="true" />
                  <span>희망 플랜</span>
                  <span class="text-(--x-brand)" aria-hidden="true">*</span>
                  <span class="sr-only">필수</span>
                </span>
                <SelectMenu v-model="form.plan" aria-label="희망 플랜" :options="planOptions" content-class="min-w-[280px]" @update:model-value="onInput('plan')">
                  <template #default="{ selected }">
                    <button
                      :id="uid('plan')" type="button" :disabled="submitting"
                      :aria-labelledby="uid('plan-label')"
                      :aria-invalid="!!shownErrors.plan"
                      :aria-describedby="shownErrors.plan ? `${uid('plan-hint')} ${uid('plan-error')}` : uid('plan-hint')"
                      class="flex h-12 w-full items-center justify-between gap-2 rounded-(--x-radius-md) border bg-(--x-panel) px-3 text-left text-(length:--x-text-sm) outline-none transition focus:border-[rgba(253,203,29,0.65)] focus:ring-2 focus:ring-[rgba(253,203,29,0.35)] disabled:opacity-50"
                      :class="[inputBorder('plan'), form.plan ? 'text-(--x-text)' : 'text-(--x-text-dim)']"
                    >
                      <span class="min-w-0 truncate">{{ selected?.label }}</span>
                      <ChevronDown :size="16" class="shrink-0 text-(--x-text-3)" aria-hidden="true" />
                    </button>
                  </template>
                </SelectMenu>
                <p :id="uid('plan-hint')" :class="hintClass">플랜별 가격은 요금제 화면에서 확인할 수 있어요</p>
                <p v-if="shownErrors.plan" :id="uid('plan-error')" :class="errorClass">
                  <CircleAlert :size="14" class="mt-0.5 shrink-0" aria-hidden="true" /><span>{{ shownErrors.plan }}</span>
                </p>
              </div>

              <div>
                <span :id="uid('usage-label')" :class="labelClass">
                  <Sparkles :size="14" class="text-(--x-text-3)" aria-hidden="true" />
                  <span>월 사용량</span>
                  <span class="font-normal text-(--x-text-3)">(선택)</span>
                </span>
                <SelectMenu v-model="form.usage" aria-label="월 사용량" :options="usageOptions" content-class="min-w-[260px]">
                  <template #default="{ selected }">
                    <button
                      :id="uid('usage')" type="button" :disabled="submitting"
                      :aria-labelledby="uid('usage-label')"
                      class="flex h-12 w-full items-center justify-between gap-2 rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) px-3 text-left text-(length:--x-text-sm) outline-none transition focus:border-[rgba(253,203,29,0.65)] focus:ring-2 focus:ring-[rgba(253,203,29,0.35)] disabled:opacity-50"
                      :class="form.usage ? 'text-(--x-text)' : 'text-(--x-text-dim)'"
                    >
                      <span class="min-w-0 truncate">{{ selected?.label }}</span>
                      <ChevronDown :size="16" class="shrink-0 text-(--x-text-3)" aria-hidden="true" />
                    </button>
                  </template>
                </SelectMenu>
              </div>
            </div>

            <div class="mt-5">
              <p :class="labelClass" aria-hidden="true">
                <Users :size="14" class="text-(--x-text-3)" aria-hidden="true" />
                <span>예상 인원</span>
                <span class="text-(--x-brand)" aria-hidden="true">*</span>
                <span class="sr-only">필수</span>
              </p>
              <SegmentControl
                :id="uid('headcount')"
                v-model="form.headcount" variant="chips" aria-label="예상 인원 (필수)"
                :aria-invalid="!!shownErrors.headcount"
                :aria-describedby="shownErrors.headcount ? uid('headcount-error') : undefined"
                :options="headcountOptions" class="app-headcount"
                @update:model-value="onInput('headcount')"
              />
              <p v-if="shownErrors.headcount" :id="uid('headcount-error')" :class="errorClass">
                <CircleAlert :size="14" class="mt-0.5 shrink-0" aria-hidden="true" /><span>{{ shownErrors.headcount }}</span>
              </p>
            </div>

            <div class="mt-5">
              <label :for="uid('purpose')" :class="labelClass">
                <span>용도</span>
                <span class="text-(--x-brand)" aria-hidden="true">*</span>
                <span class="sr-only">필수</span>
              </label>
              <textarea
                :id="uid('purpose')" v-model="form.purpose" rows="4" maxlength="500"
                placeholder="어떤 제작에 워크스페이스를 쓸 계획인지 적어 주세요. 예: 드라마 예고편과 숏폼 영상을 팀이 함께 제작하려고 해요"
                required aria-required="true"
                :aria-invalid="!!shownErrors.purpose"
                :aria-describedby="shownErrors.purpose ? `${uid('purpose-hint')} ${uid('purpose-error')}` : uid('purpose-hint')"
                class="w-full resize-y rounded-(--x-radius-md) border bg-(--x-panel) px-3.5 py-3 text-(length:--x-text-sm) leading-relaxed text-(--x-text) outline-none transition placeholder:text-(--x-text-dim) focus:border-[rgba(253,203,29,0.65)] focus:ring-2 focus:ring-[rgba(253,203,29,0.35)] disabled:opacity-50"
                :class="inputBorder('purpose')" :disabled="submitting"
                @blur="onBlur('purpose')" @input="onInput('purpose')"
              />
              <div class="mt-1.5 flex items-start justify-between gap-3">
                <p :id="uid('purpose-hint')" class="m-0 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">심사 때 참고해요. 10자 이상 적어 주세요</p>
                <p class="m-0 shrink-0 text-(length:--x-text-xs) tabular-nums text-(--x-text-3)" aria-hidden="true">
                  <span>{{ form.purpose.length }}</span><span> / 500자</span>
                </p>
              </div>
              <p v-if="shownErrors.purpose" :id="uid('purpose-error')" :class="errorClass">
                <CircleAlert :size="14" class="mt-0.5 shrink-0" aria-hidden="true" /><span>{{ shownErrors.purpose }}</span>
              </p>
            </div>

            <div class="mt-5">
              <label :for="uid('note')" :class="labelClass">
                <span>그 밖에 알려 주실 내용</span>
                <span class="font-normal text-(--x-text-3)">(선택)</span>
              </label>
              <textarea
                :id="uid('note')" v-model="form.note" rows="3" maxlength="300"
                placeholder="희망 시작 시기나 궁금한 점을 적어 주세요"
                class="w-full resize-y rounded-(--x-radius-md) border border-(--x-border) bg-(--x-panel) px-3.5 py-3 text-(length:--x-text-sm) leading-relaxed text-(--x-text) outline-none transition placeholder:text-(--x-text-dim) focus:border-[rgba(253,203,29,0.65)] focus:ring-2 focus:ring-[rgba(253,203,29,0.35)] disabled:opacity-50"
                :disabled="submitting"
              />
              <p class="m-0 mt-1.5 text-right text-(length:--x-text-xs) tabular-nums text-(--x-text-3)" aria-hidden="true">
                <span>{{ form.note.length }}</span><span> / 300자</span>
              </p>
            </div>

            <!-- 동의 -->
            <div class="mt-6 space-y-2 border-t border-(--x-border) pt-5">
              <div class="rounded-(--x-radius-lg) border px-4 py-2" :class="shownErrors.consent ? 'border-[rgba(255,138,122,0.65)]' : 'border-(--x-border)'">
                <div class="flex items-center gap-2">
                  <label :for="uid('consent')" class="flex min-h-11 flex-1 cursor-pointer items-center gap-2.5 py-1">
                    <input
                      :id="uid('consent')" v-model="form.consent" type="checkbox" required aria-required="true"
                      :aria-invalid="!!shownErrors.consent"
                      :aria-describedby="shownErrors.consent ? `${uid('consent-summary')} ${uid('consent-error')}` : uid('consent-summary')"
                      class="h-5 w-5 shrink-0 cursor-pointer accent-(--x-brand) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) focus-visible:ring-offset-2 focus-visible:ring-offset-(--x-card) disabled:opacity-50"
                      :disabled="submitting" @change="onInput('consent')"
                    >
                    <span class="text-(length:--x-text-sm) font-semibold leading-relaxed">
                      <span>[필수] 개인정보 수집·이용에 동의해요</span>
                    </span>
                  </label>
                  <button
                    type="button" :aria-expanded="showConsentDetail" :aria-controls="uid('consent-detail')"
                    class="flex min-h-11 shrink-0 items-center gap-1 whitespace-nowrap rounded-(--x-radius-md) px-3 text-(length:--x-text-sm) font-medium text-(--x-text-soft) underline decoration-(--x-disabled) underline-offset-4 outline-none transition hover:bg-white/[0.05] focus-visible:ring-2 focus-visible:ring-(--x-brand)"
                    @click="showConsentDetail = !showConsentDetail"
                  >
                    <span>{{ showConsentDetail ? '접기' : '자세히 보기' }}</span>
                    <ChevronDown :size="14" class="transition-transform" :class="{ 'rotate-180': showConsentDetail }" aria-hidden="true" />
                  </button>
                </div>
                <p :id="uid('consent-summary')" class="m-0 pb-2 pl-8 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">
                  신청 심사와 결과 안내에 필요한 정보만 수집해요. 동의하지 않으면 신청할 수 없어요.
                </p>
                <div v-if="showConsentDetail" :id="uid('consent-detail')" class="mb-3 ml-8 rounded-(--x-radius-md) bg-(--x-panel) px-4 py-3">
                  <dl class="m-0 space-y-2.5 text-(length:--x-text-xs) leading-relaxed">
                    <div>
                      <dt class="font-semibold text-(--x-text)">수집 항목</dt>
                      <dd class="m-0 mt-0.5 text-(--x-text-soft)">회사명, 담당자 이름, 업무 이메일, 연락처 전화번호(입력한 경우), 희망 플랜, 예상 인원, 월 사용량, 용도와 그 밖에 알려 주신 내용</dd>
                    </div>
                    <div>
                      <dt class="font-semibold text-(--x-text)">이용 목적</dt>
                      <dd class="m-0 mt-0.5 text-(--x-text-soft)">워크스페이스 이용 신청 심사, 심사 결과와 승인 후 개설 안내, 신청 내용 확인을 위한 연락</dd>
                    </div>
                    <div>
                      <dt class="font-semibold text-(--x-text)">보유 기간</dt>
                      <dd class="m-0 mt-0.5 text-(--x-text-soft)">심사 종료 후 관련 법령에서 정한 보관 기간이 지나면 지체 없이 파기해요</dd>
                    </div>
                  </dl>
                </div>
                <p v-if="shownErrors.consent" :id="uid('consent-error')" :class="[errorClass, 'pb-2 pl-8']">
                  <CircleAlert :size="14" class="mt-0.5 shrink-0" aria-hidden="true" /><span>{{ shownErrors.consent }}</span>
                </p>
              </div>

              <div class="rounded-(--x-radius-lg) border border-(--x-border) px-4 py-2">
                <label :for="uid('marketing')" class="flex min-h-11 cursor-pointer items-center gap-2.5 py-1">
                  <input
                    :id="uid('marketing')" v-model="form.marketing" type="checkbox"
                    class="h-5 w-5 shrink-0 cursor-pointer accent-(--x-brand) outline-none focus-visible:ring-2 focus-visible:ring-(--x-brand) focus-visible:ring-offset-2 focus-visible:ring-offset-(--x-card) disabled:opacity-50"
                    :disabled="submitting"
                  >
                  <span class="text-(length:--x-text-sm) font-medium leading-relaxed">
                    <span>[선택] 새 기능과 혜택 소식을 이메일로 받을게요</span>
                  </span>
                </label>
                <p class="m-0 pb-2 pl-8 text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">
                  동의하지 않아도 신청과 심사에 영향이 없어요. 언제든 수신을 거부할 수 있어요.
                </p>
              </div>
            </div>

            <!-- F12: 신청 버튼은 폼 아래쪽에 고정 — 첫 화면에서도 대표 행동이 보이게 (버튼은 하나) -->
            <div class="app-submit-bar">
            <button
              type="submit" :disabled="submitting" :aria-busy="submitting"
              class="flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-(--x-radius-lg) bg-(--x-brand) px-4 text-(length:--x-text-sm) font-bold text-black outline-none transition hover:bg-(--x-brand)/90 focus-visible:ring-2 focus-visible:ring-(--x-brand) focus-visible:ring-offset-2 focus-visible:ring-offset-(--x-card) disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LoaderCircle v-if="submitting" :size="18" class="animate-spin" aria-hidden="true" />
              <Check v-else :size="18" aria-hidden="true" />
              <span>{{ submitting ? '신청 중이에요' : '이용 신청하기' }}</span>
            </button>
            <p class="m-0 mt-3 text-center text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)" aria-live="polite">
              <span v-if="submitting">신청을 접수하고 있어요. 잠시만 기다려 주세요</span>
              <span v-else>신청 후 심사를 거쳐 승인 여부를 이메일로 안내해 드려요</span>
            </p>
            </div>
          </form>
        </div>

        <!-- 안내 열 -->
        <aside class="mt-6 min-w-0">
          <div class="rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card) p-5">
            <h2 class="m-0 text-(length:--x-text-sm) font-bold">신청 후 진행 순서</h2>
            <ol class="m-0 mt-4 list-none space-y-4 p-0">
              <li class="flex items-start gap-3">
                <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[rgba(253,203,29,0.55)] bg-(--x-brand)/10 text-(length:--x-text-xs) font-bold text-(--x-brand)" aria-hidden="true">1</span>
                <span class="min-w-0">
                  <strong class="block text-(length:--x-text-sm)">신청 접수</strong>
                  <span class="mt-0.5 block text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">회사와 담당자, 희망 플랜과 용도를 적어 신청해요</span>
                </span>
              </li>
              <li class="flex items-start gap-3">
                <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[rgba(253,203,29,0.55)] bg-(--x-brand)/10 text-(length:--x-text-xs) font-bold text-(--x-brand)" aria-hidden="true">2</span>
                <span class="min-w-0">
                  <strong class="block text-(length:--x-text-sm)">심사</strong>
                  <span class="mt-0.5 block text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">신청 내용을 확인해요. 이 단계에서는 워크스페이스가 아직 열리지 않아요</span>
                </span>
              </li>
              <li class="flex items-start gap-3">
                <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[rgba(253,203,29,0.55)] bg-(--x-brand)/10 text-(length:--x-text-xs) font-bold text-(--x-brand)" aria-hidden="true">3</span>
                <span class="min-w-0">
                  <strong class="block text-(length:--x-text-sm)">승인 안내와 개설</strong>
                  <span class="mt-0.5 block text-(length:--x-text-xs) leading-relaxed text-(--x-text-3)">승인되면 이메일로 안내하고, 그 뒤에 워크스페이스를 열어 멤버를 초대할 수 있어요</span>
                </span>
              </li>
            </ol>
          </div>
          <div class="mt-3 rounded-(--x-radius-lg) border border-(--x-border) bg-(--x-card) p-5">
            <h2 class="m-0 text-(length:--x-text-sm) font-bold">플랜이 아직 정해지지 않았다면</h2>
            <p class="m-0 mt-2 text-(length:--x-text-sm) leading-relaxed text-(--x-text-soft)">
              희망 플랜에서 「아직 정하지 않았어요」를 고르고 예상 인원과 용도를 적어 주세요. 심사 과정에서 맞는 플랜을 함께 안내해 드려요.
            </p>
            <a :href="pricingHref" class="mt-4 flex min-h-11 items-center justify-center whitespace-nowrap rounded-(--x-radius-md) border border-(--x-border) bg-(--x-elevated) px-4 text-(length:--x-text-sm) font-semibold text-(--x-text) outline-none transition hover:bg-(--x-hover) focus-visible:ring-2 focus-visible:ring-(--x-brand)">요금제에서 플랜 비교하기</a>
            <a :href="workspaceHref" class="mt-2 flex min-h-11 items-center justify-center whitespace-nowrap rounded-(--x-radius-md) px-4 text-(length:--x-text-sm) font-medium text-(--x-text-soft) outline-none transition hover:bg-white/[0.05] focus-visible:ring-2 focus-visible:ring-(--x-brand)">워크스페이스 둘러보기</a>
          </div>
        </aside>
      </div>
    </main>

    <!-- 모바일 하단 내비 -->
    <nav v-if="isMo" class="flex shrink-0 border-t border-(--x-border) bg-(--x-bg) px-0.5 py-2" aria-label="하단 메뉴">
      <a :href="href(3)" class="flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-(--x-radius-md) px-1 text-(length:--x-text-xs) text-(--x-text) outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)">
        <House :size="16" aria-hidden="true" /><span>스튜디오</span>
      </a>
      <a :href="href(5)" class="flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-(--x-radius-md) px-1 text-(length:--x-text-xs) text-(--x-text) outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)">
        <ImageIcon :size="16" aria-hidden="true" /><span>이미지</span>
      </a>
      <a :href="href(6)" class="flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-(--x-radius-md) px-1 text-(length:--x-text-xs) text-(--x-text) outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)">
        <Play :size="16" aria-hidden="true" /><span>영상</span>
      </a>
      <a :href="href(11)" class="flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-(--x-radius-md) px-1 text-(length:--x-text-xs) text-(--x-text) outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)">
        <Folder :size="16" aria-hidden="true" /><span>프로젝트</span>
      </a>
      <a :href="href(14)" class="flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-(--x-radius-md) px-1 text-(length:--x-text-xs) text-(--x-text) outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--x-brand)">
        <Ellipsis :size="16" aria-hidden="true" /><span>더보기</span>
      </a>
    </nav>
  </section>
</template>

<style scoped>
/* F12: 신청 버튼 고정 바 — 스크롤 영역 아래쪽에 붙어 첫 화면에서도 보인다 */
.app-submit-bar { position: sticky; bottom: 0; z-index: 5; margin: 24px -20px -20px; padding: 12px 20px 16px; border-top: 1px solid var(--x-border); border-radius: 0 0 var(--x-radius-lg) var(--x-radius-lg); background: color-mix(in srgb, var(--x-card) 94%, transparent); backdrop-filter: blur(8px); }
/* .handoff .screen{display:block}·.service .screen{display:flex} 어느 쪽에서도
   상단 바 고정 + 본문 내부 스크롤 + 하단 내비 구조가 유지되게 한다 */
.app-screen {
  display: flex !important;
  flex-direction: column;
}
/* main.css의 좁은 화면 .screen input{width:100%}가 체크박스를 늘리지 않게 */
.app-screen input[type='checkbox'] {
  width: 20px;
  flex: none;
}
/* SegmentControl 칩 기본 40px → 터치 영역 44px로 맞춘다 */
.app-headcount :deep(button) {
  min-height: 44px;
  padding-left: 16px;
  padding-right: 16px;
  font-size: var(--x-text-sm);
}
@media (prefers-reduced-motion: reduce) {
  .animate-spin {
    animation-duration: 2.4s;
  }
}
</style>
