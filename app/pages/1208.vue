<!-- 1208_대표공지_VIVE_AI — PC 40 + 모바일 21화면 뷰어 (route: /1208)
     Figma 원본 그대로의 정적 목업 화면. API·백엔드 없음. PC 화면 이미지는 Figma 원본 이미지 사용(모바일은 플레이스홀더 유지).
     viewer 로직은 vive-ai-pc-30-screens/index.html의 뷰어 JS를 Vue로 옮긴 것. -->
<template>
  <div>
    <header class="viewer-bar">
      <h1><b>VIVE AI</b> · PC 40 + 모바일 21화면</h1>
      <span class="sub">실제 DOM·텍스트·버튼 코드 — 스크린샷 아님 · Figma 1208_대표공지_VIVE_AI 기준 · 다크 테마는 Figma 원본 기준 · PC 이미지는 Figma 원본 사용 · 반응형(1024/768/480px)</span>
      <span class="mode-toggle" role="tablist" aria-label="PC / 모바일 전환">
        <button type="button" :class="{ active: mode === 'pc' }" @click="setMode('pc')">PC</button>
        <button type="button" :class="{ active: mode === 'mo' }" @click="setMode('mo')">모바일</button>
      </span>
      <span class="spacer" />
      <span class="counter"><b>{{ current }}</b> / {{ total }}</span>
      <span id="screen-title" style="font-size:13px">{{ currentTitle }}</span>
      <button type="button" class="btn btn-outline" @click="go(current - 1)">← 이전</button>
      <button type="button" class="btn btn-yellow" @click="go(current + 1)">다음 →</button>
    </header>
    <div class="layout">
      <nav id="screen-nav" aria-label="화면 목록">
        <div class="nav-head">화면 목록 · ← → 키로 이동 · 해시(#pc-01 / #mo-01)로 바로 열기</div>
        <div class="nav-group" :class="{ active: mode === 'pc' }">
          <button
            v-for="s in pcScreens" :key="s.n" type="button" class="nav-item"
            :class="{ active: current === s.n }" @click="go(s.n)"
          ><span class="nav-num">{{ String(s.n).padStart(2, '0') }}</span> {{ s.title }}</button>
        </div>
        <div class="nav-group" :class="{ active: mode === 'mo' }">
          <button
            v-for="s in moScreens" :key="s.n" type="button" class="nav-item"
            :class="{ active: current === s.n }" @click="go(s.n)"
          ><span class="nav-num">{{ String(s.n).padStart(2, '0') }}</span> {{ s.title }}</button>
        </div>
      </nav>
      <main id="stage">
        <component :is="currentComp" class="active" />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import Pc01 from '~/components/viewer-1208/pc-01.vue'
import Pc02 from '~/components/viewer-1208/pc-02.vue'
import Pc03 from '~/components/viewer-1208/pc-03.vue'
import Pc04 from '~/components/viewer-1208/pc-04.vue'
import Pc05 from '~/components/viewer-1208/pc-05.vue'
import Pc06 from '~/components/viewer-1208/pc-06.vue'
import Pc07 from '~/components/viewer-1208/pc-07.vue'
import Pc08 from '~/components/viewer-1208/pc-08.vue'
import Pc09 from '~/components/viewer-1208/pc-09.vue'
import Pc10 from '~/components/viewer-1208/pc-10.vue'
import Pc11 from '~/components/viewer-1208/pc-11.vue'
import Pc12 from '~/components/viewer-1208/pc-12.vue'
import Pc13 from '~/components/viewer-1208/pc-13.vue'
import Pc14 from '~/components/viewer-1208/pc-14.vue'
import Pc15 from '~/components/viewer-1208/pc-15.vue'
import Pc16 from '~/components/viewer-1208/pc-16.vue'
import Pc17 from '~/components/viewer-1208/pc-17.vue'
import Pc18 from '~/components/viewer-1208/pc-18.vue'
import Pc19 from '~/components/viewer-1208/pc-19.vue'
import Pc20 from '~/components/viewer-1208/pc-20.vue'
import Pc21 from '~/components/viewer-1208/pc-21.vue'
import Pc22 from '~/components/viewer-1208/pc-22.vue'
import Pc23 from '~/components/viewer-1208/pc-23.vue'
import Pc24 from '~/components/viewer-1208/pc-24.vue'
import Pc25 from '~/components/viewer-1208/pc-25.vue'
import Pc26 from '~/components/viewer-1208/pc-26.vue'
import Pc27 from '~/components/viewer-1208/pc-27.vue'
import Pc28 from '~/components/viewer-1208/pc-28.vue'
import Pc29 from '~/components/viewer-1208/pc-29.vue'
import Pc30 from '~/components/viewer-1208/pc-30.vue'
import Pc31 from '~/components/viewer-1208/pc-31.vue'
import Pc32 from '~/components/viewer-1208/pc-32.vue'
import Pc33 from '~/components/viewer-1208/pc-33.vue'
import Pc34 from '~/components/viewer-1208/pc-34.vue'
import Pc35 from '~/components/viewer-1208/pc-35.vue'
import Pc36 from '~/components/viewer-1208/pc-36.vue'
import Pc37 from '~/components/viewer-1208/pc-37.vue'
import Pc38 from '~/components/viewer-1208/pc-38.vue'
import Pc39 from '~/components/viewer-1208/pc-39.vue'
import Pc40 from '~/components/viewer-1208/pc-40.vue'
import Mo01 from '~/components/viewer-1208/mo-01.vue'
import Mo02 from '~/components/viewer-1208/mo-02.vue'
import Mo03 from '~/components/viewer-1208/mo-03.vue'
import Mo04 from '~/components/viewer-1208/mo-04.vue'
import Mo05 from '~/components/viewer-1208/mo-05.vue'
import Mo06 from '~/components/viewer-1208/mo-06.vue'
import Mo07 from '~/components/viewer-1208/mo-07.vue'
import Mo08 from '~/components/viewer-1208/mo-08.vue'
import Mo09 from '~/components/viewer-1208/mo-09.vue'
import Mo10 from '~/components/viewer-1208/mo-10.vue'
import Mo11 from '~/components/viewer-1208/mo-11.vue'
import Mo12 from '~/components/viewer-1208/mo-12.vue'
import Mo13 from '~/components/viewer-1208/mo-13.vue'
import Mo14 from '~/components/viewer-1208/mo-14.vue'
import Mo15 from '~/components/viewer-1208/mo-15.vue'
import Mo16 from '~/components/viewer-1208/mo-16.vue'
import Mo17 from '~/components/viewer-1208/mo-17.vue'
import Mo18 from '~/components/viewer-1208/mo-18.vue'
import Mo19 from '~/components/viewer-1208/mo-19.vue'
import Mo20 from '~/components/viewer-1208/mo-20.vue'
import Mo21 from '~/components/viewer-1208/mo-21.vue'

const pcScreens = [
  { n: 1, title: "01 PC · S-00 랜딩(로그인 전)", comp: Pc01 },
  { n: 2, title: "02 PC · 가입 창(가입 후 영상 만들기로)", comp: Pc02 },
  { n: 3, title: "03 PC · 로그인 후 홈", comp: Pc03 },
  { n: 4, title: "04 PC · 공통 메뉴(스튜디오 ▾ 열림)", comp: Pc04 },
  { n: 5, title: "05 PC · 프로필 메뉴", comp: Pc05 },
  { n: 6, title: "06 PC · S-30 스튜디오", comp: Pc06 },
  { n: 7, title: "07 PC · S-36 캐릭터 시트(차기)", comp: Pc07 },
  { n: 8, title: "08 PC · S-38 배경 시트(차기)", comp: Pc08 },
  { n: 9, title: "09 PC · S-14 Turn", comp: Pc09 },
  { n: 10, title: "10 PC · S-15 이미지 생성", comp: Pc10 },
  { n: 11, title: "11 PC · S-15 이미지 결과 편집 탭", comp: Pc11 },
  { n: 12, title: "12 PC · 이미지 도구", comp: Pc12 },
  { n: 13, title: "13 PC · S-16 영상 생성(길이 선택 전)", comp: Pc13 },
  { n: 14, title: "14 PC · S-16 영상 생성(5초 선택 후)", comp: Pc14 },
  { n: 15, title: "15 PC · S-16 조직 결제 보류", comp: Pc15 },
  { n: 16, title: "16 PC · 영상 편집(이어서 › 립싱크·업스케일)", comp: Pc16 },
  { n: 17, title: "17 PC · 오디오", comp: Pc17 },
  { n: 18, title: "18 PC · S-17 프로젝트(생성 기록)", comp: Pc18 },
  { n: 19, title: "19 PC · S-17 프로젝트(에셋)", comp: Pc19 },
  { n: 20, title: "20 PC · S-04 요금제", comp: Pc20 },
  { n: 21, title: "21 PC · S-04 결제 확인 창", comp: Pc21 },
  { n: 22, title: "22 PC · 커뮤니티", comp: Pc22 },
  { n: 23, title: "23 PC · 허브(고정 공지)", comp: Pc23 },
  { n: 24, title: "24 PC · 튜토리얼 · 홈(스튜디오)", comp: Pc24 },
  { n: 25, title: "25 PC · 튜토리얼 · 영상 길이 고르기", comp: Pc25 },
  { n: 26, title: "26 PC · 튜토리얼 · 영상 생성 전 점검", comp: Pc26 },
  { n: 27, title: "27 PC · 튜토리얼 · 영상 생성 버튼", comp: Pc27 },
  { n: 28, title: "28 PC · 튜토리얼 · 이미지 편집 바로 적용", comp: Pc28 },
  { n: 29, title: "29 PC · 튜토리얼 · 프로젝트 폴더", comp: Pc29 },
  { n: 30, title: "30 PC · 튜토리얼 · 스튜디오 시작할 곳", comp: Pc30 },
  { n: 31, title: "31 PC · S-17 프로젝트 — 첫 생성 기록 없음", comp: Pc31 },
  { n: 32, title: "32 PC · S-17 프로젝트 — 에셋 검색 결과 없음", comp: Pc32 },
  { n: 33, title: "33 PC · S-17 프로젝트 — 생성 기록 불러오기 실패", comp: Pc33 },
  { n: 34, title: "34 PC · S-16 영상 생성 — 대기 중", comp: Pc34 },
  { n: 35, title: "35 PC · S-16 영상 생성 — 생성 중", comp: Pc35 },
  { n: 36, title: "36 PC · S-16 영상 생성 — 최종 생성 크레딧 부족", comp: Pc36 },
  { n: 37, title: "37 PC · S-04 결제 — 승인 실패", comp: Pc37 },
  { n: 38, title: "38 PC · S-16 영상 생성 — 삭제 확인", comp: Pc38 },
  { n: 39, title: "39 PC · S-16 영상 생성 — 생성 완료", comp: Pc39 },
  { n: 40, title: "40 PC · S-16 영상 생성 — 삭제 완료", comp: Pc40 }
]
const moScreens = [
  { n: 1, title: "01 모바일 · S-00 홈(로그인 전)", comp: Mo01 },
  { n: 2, title: "02 모바일 · ☰ 메뉴", comp: Mo02 },
  { n: 3, title: "03 모바일 · S-30 스튜디오", comp: Mo03 },
  { n: 4, title: "04 모바일 · S-14 Turn", comp: Mo04 },
  { n: 5, title: "05 모바일 · S-15 이미지 생성", comp: Mo05 },
  { n: 6, title: "06 모바일 · S-16 영상 생성(길이 선택 전)", comp: Mo06 },
  { n: 7, title: "07 모바일 · S-16 영상 생성(실행 가능)", comp: Mo07 },
  { n: 8, title: "08 모바일 · S-16 결과 카드", comp: Mo08 },
  { n: 9, title: "09 모바일 · 영상 편집", comp: Mo09 },
  { n: 10, title: "10 모바일 · 오디오", comp: Mo10 },
  { n: 11, title: "11 모바일 · S-17 프로젝트(생성 기록)", comp: Mo11 },
  { n: 12, title: "12 모바일 · S-04 요금제", comp: Mo12 },
  { n: 13, title: "13 모바일 · 워크스페이스", comp: Mo13 },
  { n: 14, title: "14 모바일 · 더보기", comp: Mo14 },
  { n: 15, title: "15 모바일 · 튜토리얼 · 영상 모델", comp: Mo15 },
  { n: 16, title: "16 모바일 · 튜토리얼 · 영상 설정(길이)", comp: Mo16 },
  { n: 17, title: "17 모바일 · 튜토리얼 · 영상 생성", comp: Mo17 },
  { n: 18, title: "18 모바일 · 튜토리얼 · 결과 1080p", comp: Mo18 },
  { n: 19, title: "19 모바일 · 튜토리얼 · 이미지 생성 수", comp: Mo19 },
  { n: 20, title: "20 모바일 · 튜토리얼 · 스튜디오", comp: Mo20 },
  { n: 21, title: "21 모바일 · 튜토리얼 · 프로젝트", comp: Mo21 }
]

const mode = ref<'pc' | 'mo'>('pc')
const current = ref(1)

const list = computed(() => (mode.value === 'pc' ? pcScreens : moScreens))
const total = computed(() => list.value.length)
const currentComp = computed(() => list.value[current.value - 1].comp)
const currentTitle = computed(() => list.value[current.value - 1].title)

function show(n: number) {
  const len = list.value.length
  if (n < 1) n = len
  if (n > len) n = 1
  current.value = n
  document.title = `${currentTitle.value} — VIVE AI PC 40 + 모바일 21화면`
  history.replaceState(null, '', `#${mode.value}-${String(n).padStart(2, '0')}`)
  window.scrollTo({ top: 0 })
}

function setMode(m: 'pc' | 'mo') {
  mode.value = m
  show(Math.min(current.value, list.value.length))
}

function go(n: number) { show(n) }

function onKey(e: KeyboardEvent) {
  const tag = (e.target as HTMLElement)?.tagName?.toLowerCase() ?? ''
  if (tag === 'input' || tag === 'textarea' || tag === 'select' ||
      (e.target as HTMLElement)?.isContentEditable) return
  if (e.key === 'ArrowRight') go(current.value + 1)
  if (e.key === 'ArrowLeft') go(current.value - 1)
}

onMounted(() => {
  document.addEventListener('keydown', onKey)
  const m = location.hash.match(/#(pc|mo)-(\d+)/)
  const lm = location.hash.match(/#screen-(\d+)/)
  if (m) { setMode(m[1] as 'pc' | 'mo'); show(parseInt(m[2], 10)) }
  else if (lm) { setMode('pc'); show(parseInt(lm[1], 10)) }
  else { setMode('pc'); show(1) }
})
onUnmounted(() => document.removeEventListener('keydown', onKey))
</script>
