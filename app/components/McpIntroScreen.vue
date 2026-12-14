<!-- 43 MCP 소개 — Figma "MCP 소개 — 전체 (1920)" 섹션 반영:
     히어로(채팅 목업) · 3단계 연결(단계별 목업) · 요청해보세요(카테고리 예시) ·
     도구 카드(검색·분류) · FAQ · 마무리 CTA. 베타 안내 포함, 내부 코드명·메모 문구는 제외. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ArrowDown, ArrowRight, AudioLines, BadgeCheck, Blend, Box, Camera, Check, ChevronDown,
  Clapperboard, Copy, ExternalLink, Film, Image as ImageIcon, Layers, Maximize2, Orbit,
  Palette, Play, ScanFace, Search, Shirt, SlidersHorizontal, Sparkles, WandSparkles,
} from '@lucide/vue'
import type { Component } from 'vue'
import { toast } from 'vue-sonner'
import McpTopBar from '~/components/McpTopBar.vue'
import McpCopyField from '~/components/McpCopyField.vue'
import McpBottomNav from '~/components/McpBottomNav.vue'
import SegmentControl from '~/components/SegmentControl.vue'
import ToolDownloads from '~/components/ToolDownloads.vue'
import imgCut1 from '~/assets/img/1208/dc6fd0a1d9c236caeea17caab072fe6226f9534f.webp'
import imgCut2 from '~/assets/img/1208/edc7b200596758c4c151c75b884ac739692ddaeb.webp'
import imgCut3 from '~/assets/img/1208/19ca7127574dc76bb1c12afd682b9a26eaff5cfc.webp'
import imgCut4 from '~/assets/img/1208/6b55265a06c091217ba1f4564caaecfe18f529a1.webp'
import imgCut5 from '~/assets/img/1208/ccf968fc78265488b2f8e98a173654ea8713604f.webp'
import imgCut6 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

const props = defineProps<{ device: 'pc' | 'ta' | 'mo' }>()
const prefix = computed(() => (props.device === 'pc' ? '#screen-' : props.device === 'ta' ? '#screen-ta-' : '#mo-'))
const href = (n: number) => `${prefix.value}${String(n).padStart(2, '0')}`
const SERVER_URL = 'https://mcp.xconda.ai/mcp'

// ---- 3단계 연결 ----
const step = ref(1)
const connectDone = ref(false)
const steps = [
  { n: 1, title: '설정 → 플러그인 → 추가', desc: 'Claude 왼쪽 아래 프로필에서 설정으로 들어가 플러그인을 열고, 추가에서 커스텀 커넥터 추가를 고르세요.' },
  { n: 2, title: '서버 URL 붙여넣기', desc: '서버 URL 칸에 아래 주소를 붙여넣고 계속을 누르세요. 직접 입력하면 오타가 나기 쉬워요.' },
  { n: 3, title: '이름 확인 → 추가 → 허용', desc: '이름이 Xconda인지 확인하고 나머지는 그대로 둔 채 추가하세요. 허용 창에서 허용하면 연결이 끝나요.' },
]
function goStep(n: number) { step.value = n; if (n < 3) connectDone.value = false }

// ---- 요청 예시 ----
interface Example { id: string; cat: string; prompt: string; file: string; img: string; note: string }
const examples: Example[] = [
  { id: 'angle', cat: '앵글 변경', prompt: '이 이미지로 뒷모습 앵글 1장 만들어줘', file: 'back_angle_01.png', img: imgCut2, note: '59 cr 소모 · 잔여 387 cr' },
  { id: 'high', cat: '앵글 변경', prompt: '하이 앵글로 바꿔줘', file: 'back_angle_01.png', img: imgCut3, note: 'Library에 자동 저장돼요' },
  { id: 'image', cat: '이미지 생성', prompt: '노을 지는 해안 절벽을 배경으로 한 인물 이미지 만들어줘', file: 'portrait_01.png', img: imgCut1, note: 'Library에 자동 저장돼요' },
  { id: 'edit', cat: '이미지 편집', prompt: '빨간 수트로 바꿔줘', file: 'cloth_swap_01.png', img: imgCut4, note: 'Library에 자동 저장돼요' },
  { id: 'video', cat: '영상 생성', prompt: '해안 절벽 드론 영상 만들어줘', file: 'walk_01.mp4', img: imgCut5, note: 'Library에 자동 저장돼요' },
  { id: 'turn', cat: 'Turn 360°', prompt: '이 공간을 360°로 둘러볼 수 있게 만들어줘', file: 'turn_360_01.png', img: imgCut6, note: 'Library에 자동 저장돼요' },
  { id: 'board', cat: '스토리보드', prompt: '이 대본으로 스토리보드 9컷 만들어줘', file: 'directors_cut_9.png', img: imgCut3, note: 'Library에 자동 저장돼요' },
  { id: 'credit', cat: '크레딧 조회', prompt: 'Xconda로 내 크레딧 알려줘', file: '', img: imgCut1, note: '조회는 크레딧이 차감되지 않아요' },
]
const exCat = ref('앵글 변경')
const exCats = [...new Set(examples.map((e) => e.cat))].map((c) => ({ value: c, label: c }))
const exList = computed(() => examples.filter((e) => e.cat === exCat.value))
const copiedPrompt = ref('')
async function copyPrompt(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    copiedPrompt.value = text
    toast.success('요청 문구를 복사했어요')
    setTimeout(() => { if (copiedPrompt.value === text) copiedPrompt.value = '' }, 2600)
  } catch {
    toast.error('자동 복사가 안 돼요. 문구를 길게 눌러 복사해 주세요')
  }
}

// ---- 도구 카드 ----
interface Tool { name: string; desc: string; cat: 'image' | 'video' | 'direct'; icon: Component; soon?: boolean }
const tools: Tool[] = [
  { name: 'Auto Angle', desc: '사진 한 장으로 정면·측면·뒷모습 등 다른 앵글을 만들어요.', cat: 'image', icon: Camera },
  { name: 'Expression', desc: '인물의 표정만 자연스럽게 바꿔요.', cat: 'image', icon: Sparkles },
  { name: 'Spin Angle', desc: '인물을 중심으로 돌린 각도의 화면을 만들어요.', cat: 'image', icon: Orbit },
  { name: 'Face Swap', desc: '얼굴을 다른 인물로 바꿔요.', cat: 'image', icon: ScanFace },
  { name: 'Cloth Swap', desc: '인물은 그대로, 의상만 바꿔요.', cat: 'image', icon: Shirt },
  { name: 'Image Blend', desc: '두 이미지를 한 장면처럼 자연스럽게 합쳐요.', cat: 'image', icon: Blend },
  { name: 'Upscale', desc: '해상도를 높여 더 선명하게 만들어요.', cat: 'image', icon: Maximize2 },
  { name: '이미지 생성', desc: '설명을 말하면 새 이미지를 만들어요.', cat: 'image', icon: ImageIcon },
  { name: '영상 생성', desc: '설명이나 이미지 한 장으로 영상을 만들어요.', cat: 'video', icon: Film },
  { name: 'Lip Sync', desc: '음성에 맞춰 인물의 입 모양을 맞춰요.', cat: 'video', icon: AudioLines, soon: true },
  { name: 'YouTube Ref', desc: '유튜브 영상을 참고해 비슷한 연출로 만들어요.', cat: 'video', icon: Play },
  { name: 'Turn 360°', desc: '사진 한 장으로 둘러볼 수 있는 공간을 만들어요.', cat: 'direct', icon: Box },
  { name: 'Arrow View', desc: '원하는 시점 방향을 정해 그 각도의 화면을 만들어요.', cat: 'direct', icon: Camera },
  { name: 'Cine Grade', desc: '영화 같은 색감으로 장면을 보정해요.', cat: 'direct', icon: Palette },
  { name: 'Art Director', desc: '장면 분위기와 구도를 다듬을 방향을 제안받아요.', cat: 'direct', icon: WandSparkles },
  { name: 'Directors Sequence', desc: '대본을 컷 순서로 나눠 스토리보드로 만들어요.', cat: 'direct', icon: Clapperboard },
  { name: 'Scene Snap', desc: '장면의 핵심 순간을 한 컷으로 뽑아요.', cat: 'direct', icon: Layers },
]
const toolCat = ref('all')
const toolCats = [
  { value: 'all', label: '전체' },
  { value: 'image', label: '이미지' },
  { value: 'video', label: '영상' },
  { value: 'direct', label: '연출' },
]
const toolQuery = ref('')
const toolList = computed(() => {
  const q = toolQuery.value.trim().toLowerCase()
  return tools.filter((t) =>
    (toolCat.value === 'all' || t.cat === toolCat.value)
    && (!q || t.name.toLowerCase().includes(q) || t.desc.includes(q)))
})

// ---- FAQ ----
const faqs = [
  { q: 'Continue 후 다음 화면이 안 나와요', a: '서버 URL을 확인해 주세요. 앞뒤 공백이나 마지막 /mcp가 빠진 경우가 가장 흔해요. 직접 입력하지 말고 복사해서 붙여넣어 주세요.' },
  { q: 'Allow 대신 로그인 화면이 떠요', a: '정상 동작이에요. Xconda에 로그인하지 않은 상태라 로그인 화면이 먼저 보여요. 로그인하면 허용 창이 나타나요.' },
  { q: 'Claude가 Xconda를 안 쓰고 대답해요', a: '채팅창의 + 버튼(도구 메뉴)에서 Xconda가 켜져 있는지 확인해 주세요. 요청 앞에 "Xconda로"를 붙이면 더 확실하게 사용해요.' },
  { q: '이미지 주소를 넣었는데 실패해요', a: '페이지 주소가 아닌 이미지 주소가 필요해요. 이미지 위에서 오른쪽 클릭 후 이미지 주소 복사를 고르세요. 보통 .jpg나 .png로 끝나요.' },
  { q: '잔액이 안 바뀌어요', a: '화면을 새로고침하면 최신 잔액이 보여요. 그래도 같다면 Claude 대화창에서 생성이 진행 중인지 확인해 주세요.' },
  { q: '크레딧은 얼마나 차감되나요', a: 'Xconda 웹에서 생성할 때와 같은 기준으로 차감돼요. 예를 들어 Auto Angle 뒷모습 1장은 59 크레딧이에요. 크레딧 조회는 차감되지 않아요.' },
]
const openFaq = ref(0)

function scrollToConnect() {
  document.getElementById(`mcp-connect-${props.device}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
function guideVideo() { toast('가이드 영상은 준비 중이에요. 연결 단계는 아래에서 바로 확인할 수 있어요') }
</script>

<template>
  <McpTopBar :device="device" :current="43" />
  <main class="mcp-scroll" :class="`dev-${device}`">
    <!-- 히어로 -->
    <section class="wrap hero" :aria-labelledby="`mcp-hero-title-${device}`">
      <div class="hero-copy">
        <p class="eyebrow"><span class="beta-badge">베타</span><span>MCP · 약 1분이면 연결</span></p>
        <h1 :id="`mcp-hero-title-${device}`">Claude에서 바로<br>이미지·영상 생성</h1>
        <p class="lead">서버 URL 하나로 연결하세요. 대화 속 요청 그대로 생성되고, 결과물은 Library에 자동 저장돼요.</p>
        <McpCopyField :value="SERVER_URL" />
        <div class="cta-row">
          <a class="btn btn-yellow" href="https://claude.ai/settings" target="_blank" rel="noopener">
            <span>Claude 설정 바로가기</span><ExternalLink :size="16" aria-hidden="true" />
          </a>
          <a class="btn btn-outline" :href="href(44)">
            <span>연결 화면으로</span><ArrowRight :size="16" aria-hidden="true" />
          </a>
        </div>
        <div class="hero-links">
          <button type="button" class="text-link" @click="scrollToConnect">
            <span>3단계 연결 방법</span><ArrowDown :size="15" aria-hidden="true" />
          </button>
          <button type="button" class="text-link" @click="guideVideo">
            <Play :size="15" aria-hidden="true" /><span>가이드 영상</span><span class="soon-badge">준비 중</span>
          </button>
        </div>
        <p class="beta-note">지금은 베타로 운영 중이에요. 기능과 화면은 예고 없이 바뀔 수 있어요.</p>
      </div>

      <!-- Claude 대화 목업 -->
      <div class="chat-mock" role="img" aria-label="Claude 대화에서 Xconda로 크레딧을 조회하고 뒷모습 앵글을 만드는 예시 화면">
        <div class="chat-head">
          <span class="chat-dot" aria-hidden="true" />
          <strong>Claude</strong>
          <span class="chat-connected"><BadgeCheck :size="15" aria-hidden="true" /><span>Xconda 연결됨</span></span>
        </div>
        <div class="chat-body" aria-hidden="true">
          <p class="msg user">Xconda로 내 크레딧 알려줘</p>
          <p class="tool-line"><Sparkles :size="14" /><span>Xconda · 크레딧 조회</span><Check :size="14" class="ok" /></p>
          <p class="msg ai"><strong>446 cr</strong> 보유. 연결 정상.</p>
          <p class="msg user">이 이미지로 뒷모습 앵글 1장 만들어줘</p>
          <p class="tool-line"><Sparkles :size="14" /><span>Xconda · Auto Angle · 38초</span><Check :size="14" class="ok" /></p>
          <div class="result-card">
            <img :src="imgCut2" alt="">
            <div>
              <p class="result-title">뒷모습 앵글 1장 완료</p>
              <p class="result-meta">59 cr 소모 · 잔여 387 cr</p>
              <p class="result-meta">Library 저장 · 출처: MCP</p>
            </div>
          </div>
          <p class="chat-input"><span>이어서 요청하기…</span><span class="chat-on">Xconda 켜짐</span></p>
        </div>
      </div>
    </section>

    <!-- 3단계 연결 -->
    <section :id="`mcp-connect-${device}`" class="wrap section" :aria-labelledby="`mcp-connect-title-${device}`">
      <p class="eyebrow"><span>CONNECT · 약 1분</span></p>
      <h2 :id="`mcp-connect-title-${device}`">3단계로 연결하세요</h2>
      <div class="connect-grid">
        <ol class="step-list">
          <li v-for="s in steps" :key="s.n">
            <button
              type="button" class="step-btn" :class="{ on: step === s.n }"
              :aria-current="step === s.n ? 'step' : undefined" @click="goStep(s.n)"
            >
              <span class="step-num">{{ String(s.n).padStart(2, '0') }}</span>
              <span class="step-text"><strong>{{ s.title }}</strong><span>{{ s.desc }}</span></span>
            </button>
          </li>
        </ol>

        <div class="mock-panel" aria-live="polite">
          <template v-if="step === 1">
            <p class="mock-title">Claude 설정 · 플러그인</p>
            <ul class="mock-menu">
              <li><Search :size="15" aria-hidden="true" /><span>검색</span></li>
              <li><span>커넥터</span></li>
              <li><span>Skills</span></li>
              <li class="highlight"><span>추가</span><ChevronDown :size="15" aria-hidden="true" /></li>
              <li class="highlight strong"><span>커스텀 커넥터 추가</span><ArrowRight :size="15" aria-hidden="true" /></li>
            </ul>
            <button type="button" class="btn btn-outline mock-next" @click="goStep(2)">
              <span>다음 단계 보기</span><ArrowRight :size="16" aria-hidden="true" />
            </button>
          </template>
          <template v-else-if="step === 2">
            <p class="mock-title">커스텀 커넥터 추가</p>
            <p class="mock-desc">디렉터리에 없는 도구에 Claude를 연결해요. 신뢰할 수 있는 개발자의 커넥터만 사용하세요.</p>
            <label class="mock-label" :for="`mcp-mock-url-${device}`">서버 URL</label>
            <input :id="`mcp-mock-url-${device}`" class="mock-input" type="text" readonly :value="SERVER_URL">
            <div class="mock-actions">
              <button type="button" class="btn btn-outline" @click="goStep(1)"><span>이전</span></button>
              <button type="button" class="btn btn-outline" @click="goStep(3)"><span>계속</span></button>
            </div>
          </template>
          <template v-else-if="!connectDone">
            <p class="mock-title">커스텀 커넥터 추가</p>
            <label class="mock-label" :for="`mcp-mock-name-${device}`">이름</label>
            <input :id="`mcp-mock-name-${device}`" class="mock-input" type="text" readonly value="Xconda">
            <p class="mock-desc">서버에서 제공한 이름이에요. 추가하기 전에 확인하세요. 로그인 방식은 그대로 두면 돼요.</p>
            <div class="mock-actions">
              <button type="button" class="btn btn-outline" @click="goStep(2)"><span>이전</span></button>
              <button type="button" class="btn btn-outline" @click="connectDone = true"><span>추가하고 허용하기</span></button>
            </div>
          </template>
          <template v-else>
            <div class="done-box">
              <BadgeCheck :size="40" aria-hidden="true" />
              <p class="done-title">연결 완료</p>
              <p class="mock-desc">이제 Claude 대화창에서 바로 요청할 수 있어요. 연결 상태와 사용량은 연결 화면에서 확인하세요.</p>
              <div class="mock-actions center">
                <a class="btn btn-outline" :href="href(44)"><span>연결 상태 확인</span><ArrowRight :size="16" aria-hidden="true" /></a>
                <button type="button" class="btn btn-outline" @click="goStep(1)"><span>처음부터 다시 보기</span></button>
              </div>
            </div>
          </template>
        </div>
      </div>
      <div class="cta-row">
        <a class="btn btn-outline" href="https://claude.ai/settings" target="_blank" rel="noopener">
          <span>Claude 설정 열기</span><ExternalLink :size="16" aria-hidden="true" />
        </a>
        <button type="button" class="btn btn-outline" @click="guideVideo">
          <Play :size="16" aria-hidden="true" /><span>가이드 영상</span><span class="soon-badge">준비 중</span>
        </button>
      </div>
    </section>

    <!-- 요청 예시 -->
    <section class="wrap section" :aria-labelledby="`mcp-request-title-${device}`">
      <p class="eyebrow"><span>REQUEST</span></p>
      <h2 :id="`mcp-request-title-${device}`">요청해보세요</h2>
      <p class="lead small">Claude 대화창에 말하듯 요청하면 Xconda 기능이 실행되고, 결과물은 Library에 저장돼요.</p>
      <div class="chip-row"><SegmentControl v-model="exCat" :options="exCats" variant="chips" aria-label="요청 예시 분류" /></div>
      <div class="example-grid">
        <article v-for="ex in exList" :key="ex.id" class="example-card">
          <img v-if="ex.file" :src="ex.img" :alt="`${ex.cat} 결과 예시 이미지`" class="example-img">
          <div class="example-body">
            <p class="example-prompt">“{{ ex.prompt }}”</p>
            <p v-if="ex.file" class="example-meta"><span>{{ ex.file }}</span><span>Library 저장됨 · 출처: MCP</span></p>
            <p class="example-meta"><span>{{ ex.note }}</span></p>
            <button
              type="button" class="btn btn-outline btn-sm"
              :aria-label="`요청 문구 복사: ${ex.prompt}`" @click.stop="copyPrompt(ex.prompt)"
            >
              <Check v-if="copiedPrompt === ex.prompt" :size="15" aria-hidden="true" />
              <Copy v-else :size="15" aria-hidden="true" />
              <span>{{ copiedPrompt === ex.prompt ? '복사됨' : '문구 복사' }}</span>
            </button>
          </div>
        </article>
      </div>
    </section>

    <!-- 도구 카드 -->
    <section class="wrap section" :aria-labelledby="`mcp-tools-title-${device}`">
      <p class="eyebrow"><span>TOOLS</span></p>
      <h2 :id="`mcp-tools-title-${device}`">Claude에서 쓸 수 있는 도구</h2>
      <p class="lead small">도구 이름을 외울 필요는 없어요. 하고 싶은 일을 말하면 Claude가 알맞은 도구를 골라 실행해요.</p>
      <div class="tool-controls">
        <div class="chip-row"><SegmentControl v-model="toolCat" :options="toolCats" variant="chips" aria-label="도구 분류" /></div>
        <label class="tool-search">
          <Search :size="16" aria-hidden="true" />
          <span class="sr-only">도구 검색</span>
          <input v-model="toolQuery" type="search" placeholder="도구 이름이나 설명으로 검색" aria-label="도구 검색">
        </label>
      </div>
      <p class="tool-count" role="status">도구 {{ toolList.length }}개</p>
      <div v-if="toolList.length" class="tool-grid">
        <article v-for="t in toolList" :key="t.name" class="tool-card">
          <span class="tool-icon"><component :is="t.icon" :size="20" aria-hidden="true" /></span>
          <h3>{{ t.name }}<span v-if="t.soon" class="soon-badge">준비 중</span></h3>
          <p>{{ t.desc }}</p>
        </article>
      </div>
      <div v-else class="empty-box">
        <Search :size="28" aria-hidden="true" />
        <p class="empty-title">찾는 도구가 없어요</p>
        <p class="mock-desc">검색어를 바꾸거나 전체 분류에서 다시 확인해 보세요.</p>
        <button type="button" class="btn btn-outline" @click="toolQuery = ''; toolCat = 'all'"><span>검색 초기화</span></button>
      </div>
    </section>

    <!-- 도구 다운로드 -->
    <section class="wrap section" :aria-labelledby="`mcp-downloads-title-${device}`">
      <p class="eyebrow"><span>DOWNLOADS</span></p>
      <h2 :id="`mcp-downloads-title-${device}`">도구 다운로드</h2>
      <p class="lead small">브라우저 밖에서도 Xconda를 쓰세요. 크롬 확장은 어느 페이지에서든 Vibe를 열고, 블렌더 애드온은 Blocking Board 씬을 Blender와 주고받아요.</p>
      <ToolDownloads />
    </section>

    <!-- FAQ -->
    <section class="wrap section" :aria-labelledby="`mcp-faq-title-${device}`">
      <div class="faq-head">
        <div>
          <p class="eyebrow"><span>FAQ</span></p>
          <h2 :id="`mcp-faq-title-${device}`">자주 묻는 질문</h2>
        </div>
        <a class="text-link" href="https://hub.xconda.ai" target="_blank" rel="noopener">
          <span>Hub Q&amp;A 전체 보기</span><ArrowRight :size="15" aria-hidden="true" />
        </a>
      </div>
      <div class="faq-list">
        <div v-for="(f, i) in faqs" :key="f.q" class="faq-item">
          <h3>
            <button
              type="button" class="faq-btn" :aria-expanded="openFaq === i"
              :aria-controls="`mcp-faq-panel-${device}-${i}`" @click="openFaq = openFaq === i ? -1 : i"
            >
              <span class="faq-q" aria-hidden="true">Q</span>
              <span class="faq-question">{{ f.q }}</span>
              <ChevronDown :size="18" aria-hidden="true" class="faq-chevron" :class="{ open: openFaq === i }" />
            </button>
          </h3>
          <div v-show="openFaq === i" :id="`mcp-faq-panel-${device}-${i}`" class="faq-panel" role="region">
            <p>{{ f.a }}</p>
          </div>
        </div>
      </div>
      <div class="help-box">
        <div>
          <p class="help-title">해결되지 않았나요?</p>
          <p class="mock-desc">연결 화면에서 상태를 먼저 확인한 뒤 문의해 주세요.</p>
        </div>
        <div class="cta-row">
          <a class="btn btn-outline" :href="href(44)"><span>연결 상태 확인</span></a>
          <a class="btn btn-outline" href="https://hub.xconda.ai" target="_blank" rel="noopener">
            <span>문의하기</span><ArrowRight :size="16" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>

    <!-- 마무리 CTA -->
    <section class="wrap final-cta" :aria-labelledby="`mcp-final-title-${device}`">
      <p class="eyebrow center"><span>START · 약 1분</span></p>
      <h2 :id="`mcp-final-title-${device}`">지금 Claude에<br>Xconda를 연결하세요</h2>
      <div class="final-copy"><McpCopyField :value="SERVER_URL" /></div>
      <div class="cta-row center">
        <a class="btn btn-outline" href="https://claude.ai/settings" target="_blank" rel="noopener">
          <span>Claude 설정 바로가기</span><ExternalLink :size="16" aria-hidden="true" />
        </a>
        <a class="btn btn-outline" :href="href(44)"><span>연결 화면으로</span><ArrowRight :size="16" aria-hidden="true" /></a>
        <button type="button" class="btn btn-outline" @click="guideVideo">
          <Play :size="16" aria-hidden="true" /><span>가이드 영상</span><span class="soon-badge">준비 중</span>
        </button>
      </div>
      <p class="beta-note center">베타 기간에는 일부 도구가 준비 중일 수 있어요.</p>
    </section>
  </main>
  <McpBottomNav v-if="device === 'mo'" />
</template>

<style scoped>
.mcp-scroll { flex: 1; overflow-y: auto; overflow-x: hidden; background: var(--x-bg); color: var(--x-text); scroll-behavior: smooth; }
.wrap { max-width: 1200px; margin: 0 auto; padding-left: 40px; padding-right: 40px; }
.dev-ta .wrap { padding-left: 32px; padding-right: 32px; }
.dev-mo .wrap { padding-left: 18px; padding-right: 18px; }
.section { padding-top: 64px; padding-bottom: 8px; }
.dev-mo .section { padding-top: 44px; }
h1 { font-size: 52px; line-height: 1.12; font-weight: 900; letter-spacing: -0.02em; margin: 14px 0 0; }
.dev-ta h1 { font-size: 42px; }
.dev-mo h1 { font-size: 32px; }
h2 { font-size: 34px; font-weight: 900; letter-spacing: -0.015em; margin: 10px 0 0; }
.dev-mo h2 { font-size: 26px; }
h3 { margin: 0; }
.eyebrow { display: flex; align-items: center; gap: 8px; margin: 0; color: var(--x-brand); font-size: 12px; font-weight: 800; letter-spacing: 0.08em; }
.eyebrow.center { justify-content: center; }
.beta-badge { background: rgba(253,203,29,0.14); color: var(--x-brand); box-shadow: inset 0 0 0 1px rgba(253,203,29,0.55); border-radius: var(--x-radius-pill); padding: 3px 10px; letter-spacing: 0; }
.soon-badge { display: inline-flex; align-items: center; margin-left: 8px; padding: 2px 8px; border: 1px solid var(--x-border-strong); border-radius: var(--x-radius-pill); color: var(--x-text-2); font-size: 11px; font-weight: 700; vertical-align: middle; }
.lead { margin: 18px 0 24px; color: var(--x-text-soft); font-size: 16px; line-height: 1.65; }
.lead.small { font-size: 14px; margin-bottom: 18px; }
.beta-note { margin: 18px 0 0; color: var(--x-text-dim); font-size: 12px; line-height: 1.6; }
.beta-note.center { text-align: center; }
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  min-height: 48px; padding: 0 20px; border-radius: var(--x-radius-md); border: 1px solid transparent;
  font-size: 14px; font-weight: 800; text-decoration: none; cursor: pointer; white-space: nowrap;
}
.btn-yellow { background: var(--x-brand); color: var(--x-on-brand); }
.btn-yellow:hover { background: var(--x-brand-hover); }
.btn-outline { background: var(--x-card); border-color: var(--x-border); color: var(--x-text); }
.btn-outline:hover { border-color: var(--x-border-strong); background: var(--x-elevated); }
.btn-sm { min-height: 44px; padding: 0 14px; font-size: 13px; }
.btn:focus-visible, .text-link:focus-visible, .step-btn:focus-visible, .faq-btn:focus-visible {
  outline: 2px solid var(--x-brand); outline-offset: 2px;
}
.cta-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
.cta-row.center { justify-content: center; }
.text-link {
  display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 6px;
  background: none; border: 0; color: var(--x-brand); font-size: 13px; font-weight: 700;
  text-decoration: none; cursor: pointer; border-radius: var(--x-radius-md);
}
.text-link:hover { text-decoration: underline; }
.hero { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 48px; align-items: center; padding-top: 64px; padding-bottom: 24px; }
.dev-ta .hero { grid-template-columns: 1fr; gap: 36px; padding-top: 48px; }
.dev-mo .hero { grid-template-columns: 1fr; gap: 30px; padding-top: 36px; }
.hero-links { display: flex; flex-wrap: wrap; gap: 8px 18px; margin-top: 8px; }
.chat-mock { background: var(--x-card); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); padding: 20px; box-shadow: 0 24px 60px rgba(0,0,0,0.45); }
.chat-head { display: flex; align-items: center; gap: 9px; padding-bottom: 14px; border-bottom: 1px solid var(--x-border); font-size: 14px; }
.chat-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--x-success); }
.chat-connected { margin-left: auto; display: inline-flex; align-items: center; gap: 5px; color: var(--x-success); font-size: 12px; font-weight: 700; }
.chat-body { display: flex; flex-direction: column; gap: 10px; padding-top: 16px; }
.msg { margin: 0; max-width: 88%; padding: 11px 14px; border-radius: var(--x-radius-lg); font-size: 14px; line-height: 1.55; }
.msg.user { align-self: flex-end; background: var(--x-border); border-bottom-right-radius: 5px; }
.msg.ai { align-self: flex-start; background: var(--x-elevated); border-bottom-left-radius: 5px; color: var(--x-text-soft); }
.tool-line { display: flex; align-items: center; gap: 7px; margin: 0; color: var(--x-text-2); font-size: 12px; }
.tool-line .ok { color: var(--x-success); }
.result-card { display: flex; gap: 14px; align-items: center; background: var(--x-elevated); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); padding: 12px; }
.result-card img { width: 96px; height: 72px; object-fit: cover; border-radius: var(--x-radius-md); }
.result-title { margin: 0; font-weight: 800; font-size: 14px; }
.result-meta { margin: 3px 0 0; color: var(--x-text-2); font-size: 12px; }
.chat-input { display: flex; align-items: center; justify-content: space-between; margin: 4px 0 0; padding: 13px 15px; border: 1px solid var(--x-border); border-radius: var(--x-radius-md); color: var(--x-text-dim); font-size: 13px; }
.chat-on { color: var(--x-brand); font-weight: 700; font-size: 12px; white-space: nowrap; }
.connect-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 28px; align-items: start; }
.dev-ta .connect-grid, .dev-mo .connect-grid { grid-template-columns: 1fr; }
.step-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.step-btn {
  display: flex; gap: 16px; width: 100%; min-height: 88px; text-align: left; cursor: pointer;
  background: var(--x-panel); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); padding: 18px; color: var(--x-text);
}
.step-btn:hover { border-color: var(--x-border-strong); }
.step-btn.on { border-color: var(--x-brand); background: rgba(253,203,29,0.06); }
.step-num { flex: 0 0 auto; white-space: nowrap; color: var(--x-brand); font-size: 20px; font-weight: 900; }
.step-text { display: flex; flex-direction: column; gap: 5px; font-size: 13px; line-height: 1.6; color: var(--x-text-2); }
.step-text strong { color: var(--x-text); font-size: 16px; }
.mock-panel { background: var(--x-card); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); padding: 24px; min-height: 340px; }
.mock-title { margin: 0 0 16px; font-size: 16px; font-weight: 900; }
.mock-desc { margin: 0; color: var(--x-text-2); font-size: 13px; line-height: 1.65; }
.mock-menu { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.mock-menu li { display: flex; align-items: center; gap: 9px; min-height: 48px; padding: 0 14px; border-radius: var(--x-radius-md); background: var(--x-elevated); color: var(--x-text-soft); font-size: 14px; font-weight: 600; }
.mock-menu li.highlight { border: 1px solid var(--x-border-strong); }
.mock-menu li.strong { border-color: var(--x-brand); color: var(--x-brand); }
.mock-menu li svg:last-child { margin-left: auto; }
.mock-next { margin-top: 18px; }
.mock-label { display: block; margin: 18px 0 7px; font-size: 13px; font-weight: 800; }
.mock-input {
  width: 100%; min-height: 50px; padding: 0 14px; border-radius: var(--x-radius-md);
  border: 1px solid var(--x-border); background: var(--x-bg); color: var(--x-text); font-size: 14px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
.mock-input:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 1px; }
.mock-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
.mock-actions.center { justify-content: center; }
.done-box { text-align: center; padding: 26px 8px 8px; color: var(--x-success); }
.done-title { margin: 12px 0 8px; color: var(--x-text); font-size: 20px; font-weight: 900; }
.chip-row { margin-bottom: 18px; }
.chip-row :deep(button) { min-height: 44px; }
.example-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.dev-mo .example-grid { grid-template-columns: 1fr; }
.example-card { display: flex; gap: 16px; background: var(--x-card-muted); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); padding: 16px; }
.example-img { width: 132px; height: 104px; object-fit: cover; border-radius: var(--x-radius-md); flex-shrink: 0; }
.dev-mo .example-img { width: 96px; height: 88px; }
.example-body { display: flex; flex-direction: column; align-items: flex-start; gap: 7px; min-width: 0; }
.example-prompt { margin: 0; font-size: 16px; font-weight: 800; line-height: 1.5; }
.example-meta { display: flex; flex-wrap: wrap; gap: 4px 10px; margin: 0; color: var(--x-text-2); font-size: 12px; }
.example-body .btn { margin-top: auto; }
.tool-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.tool-controls .chip-row { margin-bottom: 0; }
.tool-search {
  display: flex; align-items: center; gap: 8px; flex: 1; min-width: 220px; min-height: 48px;
  padding: 0 14px; border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); background: var(--x-card-muted); color: var(--x-text-dim);
}
.tool-search input { flex: 1; min-width: 0; background: transparent; border: 0; color: var(--x-text); font-size: 14px; min-height: 44px; }
.tool-search input:focus { outline: none; }
.tool-search:focus-within { border-color: var(--x-brand); }
.tool-count { margin: 16px 0 12px; color: var(--x-text-2); font-size: 13px; }
.tool-count strong { color: var(--x-brand); }
.tool-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.dev-ta .tool-grid { grid-template-columns: repeat(3, 1fr); }
.dev-mo .tool-grid { grid-template-columns: repeat(2, 1fr); }
.tool-card { background: var(--x-card-muted); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); padding: 18px; }
.tool-card:hover { border-color: var(--x-border-strong); }
.tool-icon { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: var(--x-radius-md); background: rgba(253,203,29,0.12); color: var(--x-brand); }
.tool-card h3 { margin-top: 13px; font-size: 16px; font-weight: 900; }
.tool-card p { margin: 7px 0 0; color: var(--x-text-2); font-size: 13px; line-height: 1.65; }
.empty-box { text-align: center; padding: 44px 20px; border: 1px dashed var(--x-border-strong); border-radius: var(--x-radius-lg); color: var(--x-text-dim); }
.empty-title { margin: 12px 0 6px; color: var(--x-text); font-size: 16px; font-weight: 900; }
.empty-box .btn { margin-top: 18px; }
.faq-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.faq-list { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 26px; align-items: start; }
.dev-ta .faq-list, .dev-mo .faq-list { grid-template-columns: 1fr; }
.faq-item { background: var(--x-card-muted); border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); overflow: hidden; }
.faq-btn {
  display: flex; align-items: center; gap: 12px; width: 100%; min-height: 64px;
  padding: 14px 18px; background: none; border: 0; color: var(--x-text); cursor: pointer; text-align: left;
}
.faq-q { color: var(--x-brand); font-size: 20px; font-weight: 900; }
.faq-question { flex: 1; font-size: 15.5px; font-weight: 800; line-height: 1.45; }
.faq-chevron { flex-shrink: 0; color: var(--x-text-2); transition: transform 0.2s ease; }
.faq-chevron.open { transform: rotate(180deg); }
.faq-panel { padding: 0 18px 18px 44px; }
.faq-panel p { margin: 0; color: var(--x-text-2); font-size: 13px; line-height: 1.7; }
.help-box {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px;
  margin-top: 22px; padding: 22px; border: 1px solid var(--x-border); border-radius: var(--x-radius-lg); background: var(--x-panel);
}
.help-title { margin: 0 0 5px; font-size: 16px; font-weight: 900; }
.help-box .cta-row { margin-top: 0; }
.final-cta { text-align: center; padding-top: 84px; padding-bottom: 84px; }
.final-cta h2 { font-size: 40px; line-height: 1.25; }
.dev-mo .final-cta h2 { font-size: 29px; }
.final-copy { max-width: 560px; margin: 28px auto 4px; text-align: left; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (prefers-reduced-motion: reduce) {
  .mcp-scroll { scroll-behavior: auto; }
  .faq-chevron { transition: none; }
}
</style>
