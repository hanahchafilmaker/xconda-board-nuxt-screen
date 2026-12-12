<!-- 21 PC · S-04 결제 확인 창 — Figma 1208_대표공지_VIVE_AI 1:11557 · static mock, no logic/API. Text kept exactly as designed. Bottom sections (workspace comparison · per-feature pricing · FAQ) added from mo-29 Figma source; full natural height, no internal scroll. -->
<script setup>
import { Compass, Globe } from '@lucide/vue'
import { computed, onMounted, ref } from 'vue'

const sidebarOpen = ref(true)

// 결제 확인 모달: 피그마 화면의 내용이라 로드 시 표시 (기본 true, 닫기 시 false 유지).
const showPay = ref(true)
const billingPeriod = ref('yearly')
const recommended = ref('Pro')
const plans = [
  { name: 'Lite', price: 9900, credits: 2000 },
  { name: 'Plus', price: 24900, credits: 5100, popular: true },
  { name: 'Pro', price: 49900, credits: 10500 },
  { name: 'Studio', price: 99900, credits: 22500 },
  { name: 'Max', price: 199000, credits: 46800 },
]
const packs = [
  { name: 'Starter V1', credits: 2020, price: 10450 },
  { name: 'Starter V2', credits: 6200, price: 31350 },
  { name: 'Pro V1', credits: 10500, price: 52250 },
  { name: 'Pro V2', credits: 21500, price: 99000 },
]
const fmt = (n) => n.toLocaleString('ko-KR')
const secs = (credits, rate) => Math.floor(credits / rate)

const payMode = ref('org')
const selected = ref(plans[1])
const today = ref(null)
onMounted(() => { today.value = new Date() })
const payAmount = computed(() => (payMode.value === 'org' ? selected.value.price * 12 : selected.value.price))
const renewDate = computed(() => {
  if (!today.value) return ''
  const d = new Date(today.value)
  if (payMode.value === 'org') d.setFullYear(d.getFullYear() + 1)
  else d.setMonth(d.getMonth() + 1)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
})
const openPay = (p) => { selected.value = p; showPay.value = true }

const planTab = ref('sub')
const faqOpen = ref(0)
</script>

<template>
<section id="screen-21" class="screen x-polish flex flex-col" data-title="21 PC · S-04 결제 확인 창" style="position:relative;width:1440px;height:auto;background:var(--x-panel);color:var(--x-text)">
  <header class="flex h-16 shrink-0 items-center gap-2 border-b border-(--x-border) px-6" style="white-space:nowrap">
    <a href="#screen-03" class="contents"><img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover"></a>
    <nav class="flex items-center gap-1 text-[12px]">
      <a href="#screen-06" class="contents"><span class="rounded-md px-2 py-1.5">스튜디오 ▾</span></a>
      <a href="#screen-10" class="contents"><span class="rounded-md px-2 py-1.5">이미지 ▾</span></a>
      <a href="#screen-13" class="contents"><span class="rounded-md px-2 py-1.5">영상 ▾</span></a>
      <a href="#screen-17" class="contents"><span class="rounded-md px-2 py-1.5">오디오</span></a>
      <a href="#screen-22" class="contents"><span class="rounded-md px-2 py-1.5">커뮤니티</span></a>
    </nav>
    <Button as="a" href="#screen-23" variant="ghost" class="h-9 px-[12px] text-[12px]">AI에게 물어보기</Button>
    <Button as="a" href="#screen-13" class="h-9 border border-(--x-brand)/60 bg-transparent px-[12px] text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <nav class="flex items-center gap-2 text-[13px]">
      <a href="#screen-45" class="contents"><span class="px-[2.5px]">Workspace</span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="px-[4px]">Hub</span></a>
      <a href="#screen-20" class="contents"><span class="px-[8px] text-[12px]">요금</span></a>
      <a href="#screen-43" class="contents"><span class="px-[7.5px]">MCP</span></a>
    <a href="#screen-46" class="contents"><span class="px-[7.5px]">이용 신청</span></a>
    </nav>
    <div class="ml-auto flex items-center gap-2">
      <Button as="a" href="#screen-04" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] px-[12px] text-[12px]" aria-label="페이지 네비게이션" title="페이지 네비게이션"><Compass :size="15" aria-hidden="true" class="shrink-0" /><span class="sr-only">페이지 네비게이션</span></Button>
      <Button as="a" href="#screen-21" variant="outline" class="h-9 border-(--x-border) bg-white/[0.03] px-[12px] text-[12px]"><Globe :size="15" aria-hidden="true" class="shrink-0" />KO</Button>
      <a href="#screen-18" class="contents"><span class="flex h-9 items-center gap-2 rounded-md border border-(--x-border) bg-white/[0.03] px-[16px] text-[12px]">프로젝트 <span>29</span></span></a>
      <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="flex h-9 items-center rounded-md border border-(--x-border) bg-white/[0.03] px-[12px] text-[12px]">새 소식</span></a>
      <a href="#screen-20" class="contents"><span class="flex h-9 items-center px-[16px] text-[13px]">개인 ✦ 52,587</span></a>
      <a href="#screen-05" class="contents"><span class="flex h-9 w-9 items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[13px]">J</span></a>
    </div>
  </header>
  <div class="flex">
    <aside class="flex w-[206px] shrink-0 flex-col overflow-hidden border-r border-(--x-border) px-2.5 py-3 text-[13px]" v-show="sidebarOpen">
      <div class="px-2 py-1 text-[11px] text-(--x-text-3)">메뉴 찾기</div>
      <div class="px-2 pb-0.5 pt-2 text-[11px] text-(--x-text-3)">홈</div>
      <a href="#screen-03" class="contents"><div class="rounded-md px-2.5 py-1.5">홈</div></a>
      <a href="#screen-18" class="contents"><div class="flex items-center justify-between rounded-md px-2.5 py-1.5"><span>프로젝트</span><span class="text-[12px]">29</span></div></a>
      <div class="px-2 pb-0.5 pt-3 text-[11px] text-(--x-text-3)">스튜디오</div>
      <a href="#screen-06" class="contents"><div class="rounded-md px-2.5 py-1.5">어떻게 시작할까요?</div></a>
      <div class="px-2 pb-0.5 pt-2 text-[11px] text-(--x-text-3)">인물·공간 준비</div>
      <a href="#screen-09" class="contents"><div class="rounded-md px-2.5 py-1.5">Turn</div></a>
      <div class="px-2 pb-0.5 pt-2 text-[11px] text-(--x-text-3)">연출 — 둘 중 하나</div>
      <a href="#screen-41" class="contents"><div class="rounded-md px-2.5 py-1.5">Flex Board</div></a>
      <a href="#screen-42" class="contents"><div class="rounded-md px-2.5 py-1.5">Blocking Board</div></a>
      <div class="px-2 pb-0.5 pt-3 text-[11px] text-(--x-text-3)">이미지</div>
      <a href="#screen-10" class="contents"><div class="rounded-md px-2.5 py-1.5">이미지 생성</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">이미지 업스케일</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">배경 지우기</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">옷 바꾸기</div></a>
      <div class="px-2 pb-0.5 pt-3 text-[11px] text-(--x-text-3)">영상</div>
      <a href="#screen-13" class="contents"><div class="rounded-md px-2.5 py-1.5">영상 생성</div></a>
      <a href="#screen-16" class="contents"><div class="rounded-md px-2.5 py-1.5">립싱크</div></a>
      <div class="px-2 pb-0.5 pt-3 text-[11px] text-(--x-text-3)">오디오 · 커뮤니티</div>
      <a href="#screen-17" class="contents"><div class="rounded-md px-2.5 py-1.5">오디오</div></a>
      <a href="#screen-22" class="contents"><div class="rounded-md px-2.5 py-1.5">커뮤니티</div></a>
      <a href="#screen-12" class="contents"><div class="rounded-md px-2.5 py-1.5">전체 도구 보기</div></a>
      <div class="cursor-pointer rounded-md px-2.5 py-1.5 text-[12px]" @click="sidebarOpen = false">« 메뉴 접기</div>
    </aside>
    <main class="min-w-0 flex-1 px-[56px] pt-6 pb-5">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="text-[13px] text-(--x-text-3)">요금제</p>
          <h1 class="mt-1 text-[28px] font-semibold leading-tight">모든 기능을 하나의 구독으로</h1>
          <p class="mt-1 text-[14px] text-(--x-text-3)">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
        </div>
        <div class="flex shrink-0 items-center pt-[48px] text-[13px]">
          <div class="flex h-[40px] w-[139px] items-center gap-[2px] rounded-full border border-(--x-border) bg-white/[0.03] p-[4px]">
            <span class="flex h-[34px] w-[52px] cursor-pointer items-center justify-center rounded-full" :class="planTab === 'sub' ? 'bg-white/[0.08] font-medium' : 'text-(--x-text-3)'" @click="planTab = 'sub'">구독</span>
            <span class="flex h-[34px] w-[79px] cursor-pointer items-center justify-center rounded-full" :class="planTab === 'pack' ? 'bg-white/[0.08] font-medium' : 'text-(--x-text-3)'" @click="planTab = 'pack'">크레딧 팩</span>
          </div>
        </div>
      </div>
      <div class="mt-[16px] flex items-center text-[13px]">
        <div class="ml-[768px] flex h-[32px] w-[142px] items-center gap-[2px] rounded-full border border-(--x-border) bg-white/[0.03] p-[4px]">
          <span class="flex h-[26px] w-[67px] cursor-pointer items-center justify-center rounded-full" :class="billingPeriod === 'monthly' ? 'bg-white/[0.08] font-medium' : 'text-(--x-text-3)'" @click="billingPeriod = 'monthly'">월간 결제</span>
          <span class="flex h-[26px] w-[67px] cursor-pointer items-center justify-center rounded-full" :class="billingPeriod === 'yearly' ? 'bg-white/[0.08] font-medium' : 'text-(--x-text-3)'" @click="billingPeriod = 'yearly'">연간 결제</span>
        </div>
        <span class="ml-[12px] text-[12px] text-(--x-text-3)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</span>
      </div>
      <div v-show="planTab === 'sub'" class="mt-[24px] grid grid-cols-3 gap-[16px]">
        <Card v-for="p in plans" :key="p.name" class="relative gap-[8px] bg-(--x-card) px-[20px] py-[20px] text-(--x-text)" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
          <span v-if="p.popular" class="absolute -top-[9px] left-1/2 flex h-[23px] -translate-x-1/2 items-center whitespace-nowrap rounded-full bg-(--x-brand) px-[8px] text-[12px] font-semibold text-black">가장 많이 고름</span>
          <CardHeader class="gap-[8px] px-0">
            <CardTitle class="text-[20px] leading-[30px]">{{ p.name }}</CardTitle>
            <p class="text-[20px] font-semibold leading-[42px]">₩{{ fmt(billingPeriod === 'yearly' ? p.price * 12 : p.price) }} <span class="text-[13px] font-normal text-(--x-text-3)">{{ billingPeriod === 'yearly' ? '/년' : '/월' }}</span></p>
            <CardDescription class="text-(--x-text-3) leading-[24px]">부가세 포함</CardDescription>
          </CardHeader>
          <CardContent class="flex flex-col gap-[8px] px-0 text-[13px]">
            <p class="leading-[21px]">매달 {{ fmt(p.credits) }} 크레딧</p>
            <div class="flex flex-col gap-[8px]">
            <div class="flex h-[34.5px] items-center justify-between border-t border-(--x-border) pt-2"><span>Seedance 2.5 · 480p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 41)) }}초</span></div>
            <div class="flex h-[34.5px] items-center justify-between"><span>Seedance 2.5 · 720p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 92)) }}초</span></div>
            <div class="flex h-[34.5px] items-center justify-between"><span>Seedance 2.5 · 1080p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
            </div>
          </CardContent>
          <CardFooter class="px-0"><Button class="h-[41px] w-full font-semibold" :class="p.popular ? 'bg-(--x-brand) text-black hover:bg-(--x-brand)/90' : 'border border-(--x-border) bg-white/[0.03] text-(--x-text) hover:bg-white/[0.06]'" @click="openPay(p)">{{ p.name }} 시작하기</Button></CardFooter>
        </Card>
      </div>
      <div v-show="planTab === 'pack'" class="mt-[24px] grid grid-cols-2 gap-[16px]">
        <Card v-for="p in packs" :key="p.name" class="gap-[8px] border-(--x-border) bg-(--x-card) px-[20px] py-[20px] text-(--x-text)">
          <CardHeader class="gap-[8px] px-0">
            <CardTitle class="text-[20px] leading-[30px]">{{ p.name }}</CardTitle>
            <p class="text-[20px] font-semibold leading-[42px]">₩{{ fmt(p.price) }}</p>
            <CardDescription class="text-(--x-text-3) leading-[24px]">부가세 포함</CardDescription>
          </CardHeader>
          <CardContent class="flex flex-col gap-[8px] px-0 text-[13px]">
            <p class="leading-[21px]">{{ fmt(p.credits) }} 크레딧</p>
            <div class="flex h-[34.5px] items-center justify-between border-t border-(--x-border) pt-2"><span>Seedance 2.5 · 1080p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
          </CardContent>
          <CardFooter class="px-0"><Button class="h-[41px] w-full bg-(--x-brand) font-semibold text-black hover:bg-(--x-brand)/90" @click="showPay = true">구매하기</Button></CardFooter>
        </Card>
        <p class="col-span-2 text-[12px] leading-relaxed text-(--x-text-3)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
      </div>
      <p class="w-full break-keep text-center text-[12px] text-(--x-text-3)">카드의 양은 크레딧을 그 기능에만 다 썼을 때의 예상치예요(Seedance는 1080p 기준). 실제 차감은 생성 화면에 표시돼요.</p>
      <p class="w-full break-keep text-[12px] text-(--x-text-3)">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
      <PlanCalculator v-model:recommended="recommended" class="mt-[24px]" />
      <p class="mt-2 text-[12px] text-(--x-text-3)">위 카드에 「내 사용량에 맞음」이 표시돼요. 480p 초안으로 먼저 확인하면 1080p를 아낄 수 있어요.</p>
      <h2 class="pt-[24px] text-[14px] font-medium leading-[26px] text-(--x-text)">워크스페이스</h2>
      <p class="text-[11px] text-(--x-text-3)">팀과 함께 쓰는 작업 공간이에요. 조직 구독(연간 계약 · 연 1회 일시불 결제 · 매월 크레딧 지급)과 Enterprise에서 쓸 수 있어요.</p>
      <Card class="gap-0 border-(--x-border) bg-(--x-card) px-[8px] py-[4px] text-(--x-text)">
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) pb-[20px] pt-[16px]">
          <div></div>
          <div>
            <p class="px-3 text-[13px] text-(--x-text)">개인 구독</p>
            <p class="mt-1 px-3 text-xs text-(--x-text)">Lite</p>
            <p class="mt-1 px-3 text-[11px] text-(--x-text-3)">워크스페이스 없음</p>
          </div>
          <div>
            <p class="px-3 text-[13px] text-(--x-text)">조직 구독</p>
            <p class="mt-1 px-3 text-[13px] text-(--x-text)">Plus</p>
            <p class="mt-1 px-3 text-[11px] text-(--x-text-3)">연간 계약 · 연 1회 일시불</p>
          </div>
          <div>
            <p class="px-3 text-[13px] text-(--x-text)">Enterprise</p>
            <p class="mt-1 px-3 text-[11px] text-(--x-text-3)">신청 후 심사</p>
            <div class="mt-2 px-3">
              <Button as="a" href="#screen-46" variant="outline" class="h-[28px] whitespace-nowrap border-(--x-border) bg-transparent px-[16px] text-[11px] text-(--x-text)">이용 신청</Button>
            </div>
          </div>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">워크스페이스 인원(본인 포함)</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">—</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">Lite 1 · Plus 3 · Pro 5 · Studio 10 · Max 20</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">무제한</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">멤버 초대</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✕</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">Plus 이상</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">조직 프로젝트별 크레딧 배분·회수</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✕</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✓</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">조직 프로젝트 예산 요청·승인</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✕</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✓</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">내 크레딧을 워크스페이스로 옮기기</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✕</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✓</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">만료 예정 크레딧 확인·7일 전 알림</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✕</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✓</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">크레딧 추가 요청</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✕</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✕</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">✓</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">크레딧 기한</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">다음 결제일에 사라짐</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">지급일부터 1년</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">별도 협의</p>
        </div>
<div class="grid grid-cols-[390.4px_255.6px_271.4px_188.6px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">가격</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">₩9,900 / 월부터</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">플랜별 월 요금 × 12 / 년(연 1회 일시불)</p>
          <p class="px-[16px] text-[11px] text-(--x-text)">별도 협의</p>
        </div>
      </Card>
      <p class="w-full break-keep text-[11px] text-(--x-text-3)">Enterprise는 멤버 수와 생성 크레딧을 따로 정해요. 신청하면 심사 후 안내해 드려요.</p>
      <h2 class="pt-[24px] text-[14px] font-medium leading-[26px] text-(--x-text)">기능별 단가</h2>
      <p class="text-xs text-(--x-text-3)">Seedance 영상 길이별 차감 크레딧이에요.</p>
      <Card class="gap-0 border-(--x-border) bg-(--x-card) px-[1px] py-[1px] text-(--x-text)">
<div class="grid grid-cols-[165.1px_132.9px_132.9px_134.8px_134.8px_417.4px] border-b border-(--x-border) pb-[12px] pt-[8px]">
          <p class="pl-[16px] text-[11px] text-(--x-text-3)">해상도</p>
          <p class="pr-[16px] text-right text-[11px] text-(--x-text-3)">1초</p>
          <p class="pr-[16px] text-right text-[11px] text-(--x-text-3)">5초</p>
          <p class="pr-[16px] text-right text-[11px] text-(--x-text-3)">10초</p>
          <p class="pr-[16px] text-right text-[11px] text-(--x-text-3)">15초</p>
          <p class="pr-[16px] text-right text-[11px] text-(--x-text-3)">영상 레퍼런스 입력 시 1초</p>
        </div>
<div class="grid grid-cols-[165.1px_132.9px_132.9px_134.8px_134.8px_417.4px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">480p</p>
          <p class="pr-[16px] text-right text-[11px] text-(--x-text)">41</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">205</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">410</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">615</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">24</p>
        </div>
<div class="grid grid-cols-[165.1px_132.9px_132.9px_134.8px_134.8px_417.4px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">720p</p>
          <p class="pr-[16px] text-right text-[11px] text-(--x-text)">92</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">460</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">920</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">1,380</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">55</p>
        </div>
<div class="grid grid-cols-[165.1px_132.9px_132.9px_134.8px_134.8px_417.4px] border-b border-(--x-border) py-2.5 last:border-b-0">
          <p class="px-[16px] text-[11px] text-(--x-text)">1080p</p>
          <p class="pr-[16px] text-right text-[11px] text-(--x-text)">226</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">1,130</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">2,260</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">3,390</p><p class="pr-[16px] text-right text-[11px] text-(--x-text)">135</p>
        </div>
      </Card>
      <p class="w-full break-keep text-[13px] text-(--x-text-3)">영상 레퍼런스를 넣으면 할인 단가가 출력 영상 길이에 적용돼요. 가격이 바뀌면 적용일 전에 미리 알려 드려요.</p>
      <h2 class="pt-[24px] text-sm font-medium leading-[26px] text-(--x-text)">자주 묻는 것</h2>
      <div class="flex w-[760px] flex-col gap-[8px] pb-4 pt-[12px]">
<div class="pb-[12px] pt-[12px]">
          <p class="cursor-pointer text-xs font-medium text-(--x-text)" @click="faqOpen = 0">▼ 남은 크레딧은 다음 달로 넘어가나요?</p>
          <p v-show="faqOpen === 0" class="mt-2 text-sm leading-relaxed text-(--x-text-3)">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요. 크레딧 팩은 구매일로부터 1년 동안 쓸 수 있고, 조직 구독 크레딧은 지급일부터 1년 동안 이월돼요.</p>
        </div>
<div class="pb-[12px] pt-[12px]">
          <p class="cursor-pointer text-xs font-medium text-(--x-text)" @click="faqOpen = 1">▶ 요금제마다 쓸 수 있는 모델이 다른가요?</p>
          <p v-show="faqOpen === 1" class="mt-2 text-sm leading-relaxed text-(--x-text-3)">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
        </div>
<div class="pb-[12px] pt-[12px]">
          <p class="cursor-pointer text-xs font-medium text-(--x-text)" @click="faqOpen = 2">▶ 생성이 실패하면 크레딧은요?</p>
          <p v-show="faqOpen === 2" class="mt-2 text-sm leading-relaxed text-(--x-text-3)">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
        </div>
<div class="pb-[12px] pt-[12px]">
          <p class="cursor-pointer text-xs font-medium text-(--x-text)" @click="faqOpen = 3">▶ 환불은 어떻게 하나요?</p>
          <p v-show="faqOpen === 3" class="mt-2 text-sm leading-relaxed text-(--x-text-3)">결제 후 7일 이내라면, 사용하지 않은 크레딧만큼 부분 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
        </div>
<div class="pb-[12px] pt-[12px]">
          <p class="cursor-pointer text-xs font-medium text-(--x-text)" @click="faqOpen = 4">▶ 해지하면 어떻게 되나요?</p>
          <p v-show="faqOpen === 4" class="mt-2 text-sm leading-relaxed text-(--x-text-3)">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 결제 후 7일이 지났으면 남은 금액은 환불하지 않아요.</p>
        </div>
      </div>
    </main>
  </div>
  <div v-show="showPay" class="x-scrim absolute inset-0 z-10 bg-black/60" @click.self="showPay = false">
  <Card role="dialog" aria-modal="true" aria-label="구독 결제" class="x-modal sticky top-6 z-20 mx-auto w-[420px] gap-0 border-(--x-border) bg-(--x-card) px-[20px] py-[20px] text-(--x-text) shadow-xl">
    <CardHeader class="flex h-[41px] flex-row items-center justify-between gap-2 px-0">
      <CardTitle class="text-[20px] leading-[27px]">{{ selected.name }} 구독</CardTitle>
      <button type="button" class="flex h-[41px] w-[55px] shrink-0 cursor-pointer items-center justify-center text-[13px] text-(--x-text-3)" @click="showPay = false">닫기</button>
    </CardHeader>
    <CardContent class="space-y-2 px-0 pt-[16px] text-[13px]">
      <div class="flex gap-2">
        <Button variant="outline" class="h-[34px] flex-1 border-(--x-border) bg-white/[0.03] text-[12px]" :class="{ 'border-(--x-brand) text-(--x-brand)': payMode === 'personal' }" @click="payMode = 'personal'">개인 월간</Button>
        <Button variant="outline" class="h-[34px] flex-1 border-(--x-border) bg-white/[0.03] text-[12px]" :class="{ 'border-(--x-brand) text-(--x-brand)': payMode === 'org' }" @click="payMode = 'org'">조직 연간</Button>
      </div>
      <div class="flex items-center justify-between gap-4"><span class="text-(--x-text-3)">이번 결제</span><span>₩{{ fmt(payAmount) }} · 부가세 포함{{ payMode === 'org' ? ' · 연 1회 일시불' : ' · 매월 자동결제' }}</span></div>
      <div class="flex items-center justify-between gap-4"><span class="text-(--x-text-3)">크레딧 지급</span><span v-if="payMode === 'org'">매월 {{ fmt(selected.credits) }} 크레딧 지급(지급일부터 1년)</span><span v-else>결제 즉시 {{ fmt(selected.credits) }} 크레딧 · 이월 없음</span></div>
      <div class="flex items-center justify-between gap-4"><span class="text-(--x-text-3)">{{ payMode === 'org' ? '다음 갱신일' : '다음 결제일' }}</span><span>{{ renewDate }}</span></div>
      <div class="flex items-start justify-between gap-4"><span class="shrink-0 text-(--x-text-3)">해지하면</span><span v-if="payMode === 'org'" class="text-right">해지한 달 말일까지 유지되고 그 뒤 종료돼요</span><span v-else class="text-right">다음 결제일부터 자동 결제가 멈춰요 · 일할 환불은 없어요 · 쓰지 않은 크레딧은 다음 결제일에 사라져요</span></div>
      <p class="border-t border-(--x-border) pt-3 text-[12px] leading-relaxed text-(--x-text-3)"><span v-if="payMode === 'org'">계약 총액: ₩{{ fmt(payAmount) }} (연간 일시불) 실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 크레딧은 매월 지급되고 지급일부터 1년 동안 쓸 수 있어요. 다음 갱신일: {{ renewDate }} 환불 조건: 결제 후 7일 이내, 미사용 크레딧만큼 부분 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</span><span v-else>실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 매월 자동결제돼요. 다음 결제일: {{ renewDate }} 쓰지 않은 구독 크레딧은 다음 결제일에 사라지고 이월되지 않아요. 환불 조건: 결제 후 7일 이내, 미사용 크레딧만큼 부분 환불돼요. 수수료는 없어요.</span></p>
      <p v-if="payMode === 'personal'" class="text-[13px] text-(--x-brand)">요금제를 바꾸면 지금 남은 구독 크레딧 52,587개는 사라져요</p>
    </CardContent>
    <CardFooter class="flex justify-end gap-2 px-0">
      <Button variant="outline" class="h-[41px] border-(--x-border) bg-white/[0.03]" @click="showPay = false">취소</Button>
      <Button as="a" href="#screen-03" class="h-[39px] bg-(--x-brand) font-semibold text-black hover:bg-(--x-brand)/90">결제하기</Button>
    </CardFooter>
  </Card>
  </div>
</section>
</template>

<style>
/* pc-21 모달 sticky 복구: pc-37과 같은 원인 — 1208.vue의 .screen-wrap{overflow-x:auto}가
   overflow-y를 auto로 계산하게 만들어 래퍼 자체가 스크롤 컨테이너가 되고,
   그 안의 sticky 카드는 스크롤되지 않는 래퍼에 붙어 섹션 상단에 고정된 채
   뷰포트와 함께 올라가 버린다. 1208.vue는 건드리지 않고 pc-21 래퍼만
   overflow-x:visible로 풀어 뷰포트가 sticky 기준이 되게 한다. fixed 미사용, 기존 sticky top-6 유지. */
.handoff .screen-wrap:has(> #screen-21) { overflow-x: visible; }
</style>
