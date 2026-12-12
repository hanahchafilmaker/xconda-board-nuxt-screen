// 음성 입력(Web Speech API) 공용 로직.
// 브라우저 내장 음성 인식(webkitSpeechRecognition)을 쓴다. 서버 전송은 브라우저가
// 처리하며, 미지원 브라우저(Firefox 등)에서는 supported=false로 안내만 한다.
import { onBeforeUnmount, ref } from 'vue'

interface SpeechRecognitionLike {
  lang: string
  interimResults: boolean
  continuous: boolean
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((e: SpeechRecognitionEventLike) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}
interface SpeechRecognitionEventLike {
  resultIndex: number
  results: ArrayLike<{ isFinal: boolean, 0: { transcript: string } }>
}

const LANG_MAP: Record<string, string> = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', zh: 'zh-CN' }

function recognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as Record<string, unknown>
  return (w.SpeechRecognition || w.webkitSpeechRecognition || null) as (new () => SpeechRecognitionLike) | null
}

function currentLang(): string {
  if (typeof window === 'undefined') return 'ko-KR'
  const q = new URLSearchParams(window.location.search).get('lang')
  if (q && LANG_MAP[q]) return LANG_MAP[q]
  const doc = document.documentElement.lang?.slice(0, 2)
  return (doc && LANG_MAP[doc]) || 'ko-KR'
}

export function useSpeechInput(onFinal: (text: string) => void) {
  const supported = ref(false)
  const listening = ref(false)
  const interim = ref('')
  const error = ref('')
  let rec: SpeechRecognitionLike | null = null

  if (typeof window !== 'undefined') supported.value = !!recognitionCtor()

  function stop() {
    try { rec?.stop() } catch { /* 이미 종료됨 */ }
  }

  function start() {
    const Ctor = recognitionCtor()
    if (!Ctor) { error.value = 'unsupported'; return }
    error.value = ''
    interim.value = ''
    rec = new Ctor()
    rec.lang = currentLang()
    rec.interimResults = true
    rec.continuous = false
    rec.onresult = (e) => {
      let interimText = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]
        if (!r) continue
        if (r.isFinal) {
          const text = r[0].transcript.trim()
          if (text) onFinal(text)
          interim.value = ''
        } else {
          interimText += r[0].transcript
        }
      }
      if (interimText) interim.value = interimText
    }
    rec.onerror = (e) => {
      error.value = e.error
      listening.value = false
      interim.value = ''
    }
    rec.onend = () => {
      listening.value = false
      interim.value = ''
      rec = null
    }
    try {
      rec.start()
      listening.value = true
    } catch {
      error.value = 'start-failed'
      listening.value = false
    }
  }

  function toggle() {
    if (listening.value) stop()
    else start()
  }

  onBeforeUnmount(() => { try { rec?.abort() } catch { /* noop */ } })

  return { supported, listening, interim, error, start, stop, toggle }
}
