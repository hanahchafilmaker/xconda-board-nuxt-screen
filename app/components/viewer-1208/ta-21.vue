<!-- 21 태블릿 · S-04 결제 확인 창 — PC pc-21 (Figma 1:11557) 기반 · static mock, no logic/API. Text kept exactly as designed. -->
<script setup>
import { computed, onMounted, ref } from 'vue'
import { Menu, Compass, Globe } from '@lucide/vue'
const navOpen = ref(true)
const planTab = ref('sub')
const billing = ref('yearly')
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

const showPay = ref(true)
</script>

<template>
<section id="screen-ta-21" class="screen x-polish flex flex-col" data-title="21 태블릿 · S-04 결제 확인 창" style="position:relative;width:768px;height:1024px;overflow:hidden;background:var(--x-panel);color:var(--x-text)">
  <header class="flex h-14 shrink-0 items-center gap-2 border-b border-(--x-border) bg-(--x-panel) px-[32px]" style="white-space:nowrap">
    <img src="~/assets/img/1208/c08f1b110a1336a2b2cb0a9b76d90f9e78471d95.png" alt="Xconda" class="h-6 w-[113px] shrink-0 object-cover">
    <Button as="a" href="#screen-ta-13" class="h-[41px] shrink-0 border border-(--x-brand)/60 bg-transparent text-[12px] font-semibold text-(--x-brand) hover:border border-(--x-brand)/60 bg-transparent/90">AI에게 제작 맡기기</Button>
    <Button as="a" href="#screen-ta-23" variant="ghost" class="h-[41px] shrink-0 text-[12px]">AI에게 물어보기</Button>
    <span class="flex-1" />
    <Button as="a" href="#screen-ta-02" variant="outline" class="h-[41px] shrink-0 border-(--x-border) bg-white/[0.03] text-[12px]">로그인</Button>
    <details class="relative shrink-0">
      <summary class="flex h-9 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-(--x-border) bg-white/[0.03] text-[16px]"><Menu :size="16" /></summary>
      <div class="absolute right-0 top-11 z-30 max-h-[560px] w-[340px] overflow-y-auto rounded-lg border border-(--x-border) bg-(--x-card) p-3 text-[13px] shadow-xl">
        <p class="px-2 py-1 text-[11px] text-(--x-text-3)">스튜디오 ▾</p>
        <a href="#screen-ta-06" class="contents"><p class="rounded-md px-2 py-1.5">작품 만들기</p></a>
        <a href="#screen-ta-41" class="contents"><p class="rounded-md px-2 py-1.5">Flex Board</p></a>
        <a href="#screen-ta-42" class="contents"><p class="rounded-md px-2 py-1.5">Blocking Board</p></a>
        <a href="#screen-ta-09" class="contents"><p class="rounded-md px-2 py-1.5">Turn</p></a>
        <p class="rounded-md px-2 py-1.5">이미지 ▾</p>
        <p class="rounded-md px-2 py-1.5">영상 ▾</p>
        <a href="#screen-ta-17" class="contents"><p class="rounded-md px-2 py-1.5">오디오</p></a>
        <a href="#screen-ta-22" class="contents"><p class="rounded-md px-2 py-1.5">커뮤니티</p></a>
        <div class="mt-2 grid grid-cols-2 gap-1.5">
          <a href="#screen-ta-45" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">Workspace</span></a>
          <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">Hub</span></a>
          <a href="#screen-ta-20" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">요금</span></a>
          <a href="#screen-ta-43" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">MCP</span></a>
    <a href="#screen-ta-46" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5 text-center">이용 신청</span></a>
        </div>
        <div class="mt-2 flex flex-wrap gap-1.5 text-[12px]">
          <a href="#screen-ta-18" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">프로젝트 <span>29</span></span></a>
          <a href="https://hub.xconda.ai" class="contents" target="_blank" rel="noopener"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">새 소식</span></a>
          <a href="#screen-ta-20" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">개인 ✦ 52,587</span></a>
          <a href="#screen-ta-05" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5">J</span></a>
          <a href="#screen-ta-04" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5"><Compass :size="15" aria-hidden="true" class="shrink-0 mr-1" />페이지 네비게이션</span></a>
          <a href="#screen-ta-21" class="contents"><span class="rounded-md border border-(--x-border) bg-white/[0.03] px-2 py-1.5"><Globe :size="15" aria-hidden="true" class="shrink-0 mr-1" />KO</span></a>
        </div>
        <div class="mt-2 flex justify-center gap-2 text-[12px] text-(--x-text-3)"><a href="https://www.xconda.ai/legal/terms" class="contents" target="_blank" rel="noopener"><span>이용약관</span></a><a href="https://www.xconda.ai/legal/privacy" class="contents" target="_blank" rel="noopener"><span>개인정보 처리방침</span></a></div>
      </div>
    </details>
  </header>
  <nav class="flex h-[48px] shrink-0 items-center gap-1.5 overflow-x-auto border-b border-(--x-border) px-[32px] py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <span v-show="navOpen" class="contents">
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">메뉴 찾기</p>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">홈</p>
    <Button as="a" href="#screen-ta-03" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">홈</Button>
    <Button as="a" href="#screen-ta-18" variant="ghost" class="h-[39px] justify-between whitespace-nowrap text-[12px] text-(--x-text)">프로젝트 <span>29</span></Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">스튜디오</p>
    <Button as="a" href="#screen-ta-06" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">어떻게 시작할까요?</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">인물·공간 준비</p>
    <Button as="a" href="#screen-ta-09" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">Turn</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">연출 — 둘 중 하나</p>
    <Button as="a" href="#screen-ta-41" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">Flex Board</Button>
    <Button as="a" href="#screen-ta-42" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[13px] text-(--x-text)">Blocking Board</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">이미지</p>
    <Button as="a" href="#screen-ta-10" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 생성</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">이미지 업스케일</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">배경 지우기</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[11px] text-(--x-text)">옷 바꾸기</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">영상</p>
    <Button as="a" href="#screen-ta-13" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[11px] text-(--x-text)">영상 생성</Button>
    <Button as="a" href="#screen-ta-16" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">립싱크</Button>
    <p class="shrink-0 whitespace-nowrap px-1 text-[10px] text-(--x-text-3)">오디오 · 커뮤니티</p>
    <Button as="a" href="#screen-ta-17" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">오디오</Button>
    <Button as="a" href="#screen-ta-22" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[12px] text-(--x-text)">커뮤니티</Button>
    <Button as="a" href="#screen-ta-12" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[11px] text-(--x-text)">전체 도구 보기</Button>
    </span>
    <Button @click="navOpen = !navOpen" variant="ghost" class="h-[39px] justify-start whitespace-nowrap text-[10px] text-(--x-text-3)">« 메뉴 접기</Button>
  <span aria-hidden="true" class="w-4 shrink-0" /></nav>
  <main class="min-h-0 min-w-0 flex-1 overflow-y-auto px-[32px] py-4">
    <p class="text-[13px] text-(--x-text-3)">요금제</p>
    <h1 class="mt-1 text-[26px] font-semibold leading-tight">모든 기능을 하나의 구독으로</h1>
    <p class="mt-2 text-[14px] text-(--x-text-3)">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
    <div class="mt-2 flex items-center gap-2 text-[13px]">
      <span @click="planTab = 'sub'" :class="planTab === 'sub' ? 'rounded-md border border-(--x-border) bg-white/[0.03] px-3 py-1.5 font-medium' : 'rounded-md px-3 py-1.5 text-(--x-text-3)'">구독</span>
      <span @click="planTab = 'pack'" :class="planTab === 'pack' ? 'rounded-md border border-(--x-border) bg-white/[0.03] px-3 py-1.5 font-medium' : 'rounded-md px-3 py-1.5 text-(--x-text-3)'">크레딧 팩</span>
    </div>
    <div class="mt-2 flex items-center gap-2 text-[13px]">
      <span @click="billing = 'monthly'" :class="billing === 'monthly' ? 'font-medium' : 'text-(--x-text-3)'">월간 결제</span>
      <span @click="billing = 'yearly'" :class="billing === 'yearly' ? 'font-medium' : 'text-(--x-text-3)'">연간 결제</span>
      <span class="text-[12px] text-(--x-text-3)">연간 결제도 할인 없이 같은 금액이에요(월 요금 × 12, 연 1회 일시불 · 크레딧은 매월 지급)</span>
    </div>
    <div v-show="planTab === 'sub'" class="mt-3 grid grid-cols-3 gap-3 pt-3">
      <Card v-for="p in plans" :key="p.name" class="relative gap-2 bg-(--x-card) text-(--x-text)" :class="[p.popular ? 'border-(--x-brand)/60' : 'border-(--x-border)', { 'ring-2 ring-(--x-brand)': recommended === p.name }]">
        <span v-if="p.popular" class="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-(--x-brand) px-3 py-1 text-[12px] font-semibold text-black">가장 많이 고름</span>
        <CardHeader>
          <CardTitle class="text-[18px]">{{ p.name }}</CardTitle>
          <p class="mt-1 text-[20px] font-semibold">₩{{ fmt(billing === 'yearly' ? p.price * 12 : p.price) }} <span class="text-[13px] font-normal text-(--x-text-3)">{{ billing === 'yearly' ? '/년' : '/월' }}</span></p>
          <CardDescription class="text-(--x-text-3)">부가세 포함</CardDescription>
        </CardHeader>
        <CardContent class="space-y-2 text-[13px] px-4">
          <p>매달 {{ fmt(p.credits) }} 크레딧</p>
          <div class="flex justify-between border-t border-(--x-border) pt-2"><span>Seedance 2.5 · 480p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 41)) }}초</span></div>
          <div class="flex justify-between"><span>Seedance 2.5 · 720p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 92)) }}초</span></div>
          <div class="flex justify-between"><span>Seedance 2.5 · 1080p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
        </CardContent>
        <CardFooter><Button @click="openPay(p)" class="h-[41px] w-full font-semibold" :class="p.popular ? 'bg-(--x-brand) text-black hover:bg-(--x-brand)/90' : 'border border-(--x-border) bg-white/[0.03] text-(--x-text) hover:bg-white/[0.06]'">{{ p.name }} 시작하기</Button></CardFooter>
      </Card>
    </div>
    <div v-show="planTab === 'pack'" class="mt-3 grid grid-cols-2 gap-3 pt-3">
      <Card v-for="p in packs" :key="p.name" class="gap-2 border-(--x-border) bg-(--x-card) text-(--x-text)">
        <CardHeader>
          <CardTitle class="text-[18px]">{{ p.name }}</CardTitle>
          <p class="mt-1 text-[20px] font-semibold">₩{{ fmt(p.price) }}</p>
          <CardDescription class="text-(--x-text-3)">부가세 포함</CardDescription>
        </CardHeader>
        <CardContent class="space-y-2 text-[13px] px-4">
          <p>{{ fmt(p.credits) }} 크레딧</p>
          <div class="flex justify-between border-t border-(--x-border) pt-2"><span>Seedance 2.5 · 1080p</span><span class="text-(--x-text-3)">약 {{ fmt(secs(p.credits, 226)) }}초</span></div>
        </CardContent>
        <CardFooter><Button @click="showPay = true" class="h-[41px] w-full bg-(--x-brand) font-semibold text-black hover:bg-(--x-brand)/90">구매하기</Button></CardFooter>
      </Card>
      <p class="col-span-2 text-[12px] leading-relaxed text-(--x-text-3)">크레딧 팩은 구매일로부터 1년 동안 쓸 수 있어요. 오래된 크레딧부터 차감돼요. 조직은 크레딧 팩을 직접 구매할 수 없고, 개인이 구매해 조직 워크스페이스로 할당하는 방식으로만 쓸 수 있어요.</p>
    </div>
    <p class="mt-2 text-[12px] text-(--x-text-3)">카드의 양은 크레딧을 그 기능에만 다 썼을 때의 예상치예요(Seedance는 1080p 기준). 실제 차감은 생성 화면에 표시돼요.</p>
    <p class="mt-1 text-[12px] text-(--x-text-3)">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 다음 결제일에 사라져요 · 해지하면 다음 결제일부터 자동 결제가 멈추고 일할 환불은 없어요.</p>
    <Card class="gap-2 mt-3 border-(--x-border) bg-(--x-card) text-(--x-text)">
      <PlanCalculator v-model:recommended="recommended" class="mt-3" />
    <p class="mt-2 text-[12px] text-(--x-text-3)">위 카드에 「내 사용량에 맞음」이 표시돼요. 480p 초안으로 먼저 확인하면 1080p를 아낄 수 있어요.</p>
    </Card>
    <!-- PC의 결제 확인 모달: 태블릿에서는 화면 흐름 안에 전폭 카드로 -->
    <Card v-show="showPay" class="mt-3 border-(--x-brand)/60 bg-(--x-card) text-(--x-text) shadow-xl">
      <CardHeader class="flex flex-row items-center justify-between gap-2 px-4">
        <CardTitle class="text-[18px]">{{ selected.name }} 구독</CardTitle>
        <button type="button" @click="showPay = false" class="min-h-[41px] shrink-0 cursor-pointer px-2 text-[13px] text-(--x-text-3)">닫기</button>
      </CardHeader>
      <CardContent class="space-y-3 text-[13px] px-4">
        <div class="flex gap-2">
        <Button variant="outline" class="h-[34px] flex-1 border-(--x-border) bg-white/[0.03] text-[12px]" :class="{ 'border-(--x-brand) text-(--x-brand)': payMode === 'personal' }" @click="payMode = 'personal'">개인 월간</Button>
        <Button variant="outline" class="h-[34px] flex-1 border-(--x-border) bg-white/[0.03] text-[12px]" :class="{ 'border-(--x-brand) text-(--x-brand)': payMode === 'org' }" @click="payMode = 'org'">조직 연간</Button>
      </div>
      <div class="flex items-center justify-between gap-2"><span class="text-(--x-text-3)">이번 결제</span><span>₩{{ fmt(payAmount) }} · 부가세 포함{{ payMode === 'org' ? ' · 연 1회 일시불' : ' · 매월 자동결제' }}</span></div>
      <div class="flex items-center justify-between gap-2"><span class="text-(--x-text-3)">크레딧 지급</span><span v-if="payMode === 'org'">매월 {{ fmt(selected.credits) }} 크레딧 지급(지급일부터 1년)</span><span v-else>결제 즉시 {{ fmt(selected.credits) }} 크레딧 · 이월 없음</span></div>
      <div class="flex items-center justify-between gap-2"><span class="text-(--x-text-3)">{{ payMode === 'org' ? '다음 갱신일' : '다음 결제일' }}</span><span>{{ renewDate }}</span></div>
      <div class="flex items-start justify-between gap-4"><span class="shrink-0 text-(--x-text-3)">해지하면</span><span v-if="payMode === 'org'" class="text-right">해지한 달 말일까지 유지되고 그 뒤 종료돼요</span><span v-else class="text-right">다음 결제일부터 자동 결제가 멈춰요 · 일할 환불은 없어요 · 쓰지 않은 크레딧은 다음 결제일에 사라져요</span></div>
      <p class="border-t border-(--x-border) pt-3 text-[12px] leading-relaxed text-(--x-text-3)"><span v-if="payMode === 'org'">계약 총액: ₩{{ fmt(payAmount) }} (연간 일시불) 실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 크레딧은 매월 지급되고 지급일부터 1년 동안 쓸 수 있어요. 다음 갱신일: {{ renewDate }} 환불 조건: 결제 후 7일 이내, 미사용 크레딧만큼 부분 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</span><span v-else>실제 청구 금액: ₩{{ fmt(payAmount) }} · 부가세 포함 매월 자동결제돼요. 다음 결제일: {{ renewDate }} 쓰지 않은 구독 크레딧은 다음 결제일에 사라지고 이월되지 않아요. 환불 조건: 결제 후 7일 이내, 미사용 크레딧만큼 부분 환불돼요. 수수료는 없어요.</span></p>
      <p v-if="payMode === 'personal'" class="text-[13px] text-(--x-brand)">요금제를 바꾸면 지금 남은 구독 크레딧 52,587개는 사라져요</p>
      </CardContent>
      <CardFooter class="flex justify-end gap-2 px-4">
        <Button @click="showPay = false" variant="outline" class="h-[41px] border-(--x-border) bg-white/[0.03]">취소</Button>
        <Button as="a" href="#screen-ta-03" class="h-[39px] bg-(--x-brand) font-semibold text-black hover:bg-(--x-brand)/90">결제하기</Button>
      </CardFooter>
    </Card>
  </main>
</section>
</template>
