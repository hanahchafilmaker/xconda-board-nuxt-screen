// 스튜디오 온보딩 투어(Driver.js) — 첫 진입 시 핵심 기능 하이라이트.
// 투어 팝오버는 .service 루트 밖(body)에 뜨므로 셸의 DOM 번역이 닿지 않는다.
// 그래서 현재 언어 사전을 직접 읽어 문구를 고른다(한국어 원문이 키).
import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'
import '~/assets/css/tour.css'

const SEEN_KEY = 'xconda-studio-tour-seen'

type Lang = 'ko' | 'en' | 'ja' | 'zh'
const dictCache: Partial<Record<Exclude<Lang, 'ko'>, Record<string, string>>> = {}

async function loadDict(lang: Lang): Promise<Record<string, string> | null> {
  if (lang === 'ko') return null
  if (!dictCache[lang]) {
    const mod = lang === 'en'
      ? await import('~/locales/en.json')
      : lang === 'ja'
        ? await import('~/locales/ja.json')
        : await import('~/locales/zh.json')
    dictCache[lang] = (mod.default ?? mod) as Record<string, string>
  }
  return dictCache[lang]!
}

export function studioTourSeen(): boolean {
  try { return localStorage.getItem(SEEN_KEY) === '1' } catch { return false }
}
function markSeen() {
  try { localStorage.setItem(SEEN_KEY, '1') } catch { /* 저장 불가 환경 무시 */ }
}

export async function startStudioTour(device: 'pc' | 'ta' | 'mo', lang: Lang) {
  const dict = await loadDict(lang)
  const t = (ko: string) => dict?.[ko] ?? ko
  const { track } = useAnalytics()

  // 기기별 앵커: 스튜디오 화면의 data-tour 속성 + 셸 AI 입구.
  const aiAnchor = device === 'mo' ? '[data-service-ai-btn]' : '.service-ai-fab'
  const steps = [
    {
      element: '[data-tour="studio-start"]',
      popover: {
        title: t('시작 방법 고르기'),
        description: t('대본·동선·공간·인물 중 지금 가진 것부터 시작하면 돼요.'),
      },
    },
    {
      element: '[data-tour="studio-flex"]',
      popover: {
        title: t('Flex Board로 컷 나누기'),
        description: t('대본을 넣으면 컷으로 나누고 컷마다 그림을 만들 수 있어요.'),
      },
    },
    {
      element: '[data-tour="studio-blocking"]',
      popover: {
        title: t('Blocking Board로 동선 잡기'),
        description: t('인물 위치와 카메라를 3D로 먼저 잡고 영상으로 보내요.'),
      },
    },
    {
      element: '[data-tour="studio-onecut"]',
      popover: {
        title: t('바로 한 컷 만들기'),
        description: t('설명과 참조 이미지만으로 영상 한 컷을 바로 만들 수 있어요.'),
      },
    },
    {
      element: '[data-tour="studio-projects"]',
      popover: {
        title: t('내 프로젝트'),
        description: t('만든 결과와 에셋이 프로젝트별로 쌓여요. 다른 도구에서 다시 쓸 수 있어요.'),
      },
    },
    {
      element: aiAnchor,
      popover: {
        title: t('AI에게 제작 맡기기'),
        description: t('말로 맡기면 견적을 먼저 보여주고, 승인하면 만들어 드려요.'),
      },
    },
  ].filter((s) => document.querySelector(s.element))

  if (!steps.length) return false
  track('tour_start', { device, lang })

  const tour = driver({
    showProgress: true,
    progressText: '{{current}} / {{total}}',
    nextBtnText: t('다음'),
    prevBtnText: t('이전'),
    doneBtnText: t('완료'),
    allowClose: true,
    overlayColor: '#000',
    overlayOpacity: 0.72,
    stagePadding: 6,
    stageRadius: 14,
    popoverClass: 'xconda-tour-popover',
    steps,
    onDestroyed: () => {
      markSeen()
    },
    onCloseClick: () => {
      track('tour_skip', { device, lang })
      tour.destroy()
    },
    onDoneClick: () => {
      track('tour_complete', { device, lang })
      tour.destroy()
    },
  })
  tour.drive()
  return true
}
