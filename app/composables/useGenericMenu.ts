// 일괄 드롭다운 메뉴 — service.vue에서 분리 (2026-12-13 고도화 ①).
// SelectMenu로 교체되지 않은 화면의 설정 버튼(비율·품질·길이 등)을 셸이
// 패턴으로 알아채 선택지를 띄운다.
import { nextTick, ref, watch } from 'vue'
import type { Ref } from 'vue'
import { useEventListener } from '@vueuse/core'
import type { Device } from '~/data/viewer-screens'

export function useGenericMenu(deps: {
  dicts: Partial<Record<string, Record<string, string> | undefined>>
  normalizeKey: (s: string) => string
  rootRef: Ref<HTMLElement | null>
  screenN: Ref<number>
  device: Ref<Device>
}) {
  const { dicts, normalizeKey, rootRef, screenN, device } = deps
  // ---- 일괄 드롭다운 메뉴 ----
  // 주요 제작 화면은 SelectMenu 컴포넌트로 교체됐고, 나머지 화면에 남은 같은 모양의
  // 설정 버튼(비율·품질·길이·소리·화질·배경·장수·모델·이어서)은 셸이 패턴으로
  // 알아채 선택지를 띄운다. 선택하면 버튼 라벨의 값만 갈아끼운다(한국어 원문으로
  // 넣으면 언어 관찰자가 현재 언어로 번역한다).
  interface GenericOption { value: string; label: string; desc?: string }
  interface GenericMenuDef {
    options: GenericOption[]
    current: string
    apply: (value: string) => void
  }
  const genericMenu = ref<(GenericMenuDef & { x: number; y: number }) | null>(null)

  const VIDEO_MODELS: GenericOption[] = [
    { value: 'Seedance 2.5', label: 'Seedance 2.5', desc: '최대 30초 · ~1080p · 소리 · 참조 30장' },
    { value: 'Kling 4.0', label: 'Kling 4.0' },
    { value: 'Veo 3.1', label: 'Veo 3.1' },
  ]
  const IMAGE_MODELS: GenericOption[] = [
    { value: 'Seedream 5.5', label: 'Seedream 5.5', desc: '참조 10장까지 · 4K UHD까지 · 레이어 분리 · New' },
    { value: 'GPT Image 2', label: 'GPT Image 2' },
  ]
  const RATIO_OPTIONS: GenericOption[] = ['16:9', '9:16', '1:1', '4:3'].map((v) => ({ value: v, label: v }))
  const VIDEO_QUALITY: GenericOption[] = [
    { value: 'Draft 480p', label: 'Draft 480p', desc: '초당 41크레딧' },
    { value: '720p', label: '720p', desc: '초당 92크레딧' },
    { value: '1080p', label: '1080p', desc: '초당 226크레딧' },
  ]
  const IMAGE_QUALITY: GenericOption[] = ['1K', '1.5K', '2K'].map((v) => ({ value: v, label: v }))
  const LENGTH_OPTIONS: GenericOption[] = ['5초', '10초', '15초', '30초'].map((v) => ({ value: v, label: v }))
  const SOUND_OPTIONS: GenericOption[] = [
    { value: '켬', label: '켬' },
    { value: '끔', label: '끔' },
  ]
  const BG_OPTIONS: GenericOption[] = ['자동', '투명', '흰색', '검정'].map((v) => ({ value: v, label: v }))
  const COUNT_OPTIONS: GenericOption[] = ['1장', '2장', '4장'].map((v) => ({ value: v, label: v }))
  const CONTINUE_OPTIONS: GenericOption[] = ['이어서 만들기', '일부 고치기', '뒤로 늘리기'].map((v) => ({ value: v, label: v }))

  // 사전 키의 전 언어 표기(한국어 + 로드된 사전). 번역된 라벨도 패턴에 걸리게 한다.
  function labelsFor(key: string): string[] {
    const out = [key]
    for (const dict of Object.values(dicts)) {
      const t = dict?.[key]
      if (t) out.push(t)
    }
    return out
  }
  function startsWithAny(label: string, keys: string[]): boolean {
    return keys.some((k) => labelsFor(k).some((t) => label.startsWith(t)))
  }
  // 버튼 안 텍스트 노드에서 값 토큰(전 언어 표기)을 새 한국어 값으로 교체한다.
  function replaceToken(btn: HTMLElement, tokens: string[], next: string) {
    const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT)
    let node: Node | null
    while ((node = walker.nextNode())) {
      const text = node.nodeValue ?? ''
      for (const token of tokens) {
        if (token && text.includes(token)) {
          node.nodeValue = text.replace(token, next)
          return
        }
      }
    }
  }
  function optionTokens(options: GenericOption[]): string[] {
    return options.flatMap((o) => labelsFor(o.label))
  }
  function currentOf(label: string, options: GenericOption[]): string {
    const hit = options.find((o) => labelsFor(o.label).some((t) => label.includes(t)))
    return hit?.value ?? ''
  }
  function tokenMenu(btn: HTMLElement, label: string, options: GenericOption[]): GenericMenuDef {
    return {
      options,
      current: currentOf(label, options),
      apply: (value) => {
        const strong = btn.querySelector('strong')
        if (strong) strong.textContent = value
        else replaceToken(btn, optionTokens(options), value)
      },
    }
  }

  function matchGenericMenu(btn: HTMLElement): GenericMenuDef | null {
    const label = normalizeKey(btn.textContent || '')
    if (!label || label.length > 80) return null
    if (/^(Seedance|Kling|Veo) /.test(label)) return tokenMenu(btn, label, VIDEO_MODELS)
    if (/^(Seedream|GPT Image) /.test(label)) return tokenMenu(btn, label, IMAGE_MODELS)
    if (startsWithAny(label, ['이어서'])) {
      return { options: CONTINUE_OPTIONS, current: '', apply: () => {} }
    }
    if (startsWithAny(label, ['비율']) || /^(16:9|9:16|1:1|4:3)/.test(label)) return tokenMenu(btn, label, RATIO_OPTIONS)
    if (startsWithAny(label, ['화질']) || /^(1K|1\.5K|2K|4K)/.test(label)) return tokenMenu(btn, label, IMAGE_QUALITY)
    if (startsWithAny(label, ['품질']) || /^(Draft|480p|720p|1080p)/.test(label)) return tokenMenu(btn, label, VIDEO_QUALITY)
    if (startsWithAny(label, ['길이']) || /^\d+(초|s|秒)/.test(label)) return tokenMenu(btn, label, LENGTH_OPTIONS)
    if (startsWithAny(label, ['소리', '켬', '끔'])) return tokenMenu(btn, label, SOUND_OPTIONS)
    if (startsWithAny(label, ['배경'])) return tokenMenu(btn, label, BG_OPTIONS)
    if (/^\d+(장| images?|枚|张)/.test(label)) return tokenMenu(btn, label, COUNT_OPTIONS)
    return null
  }

  let genericTrigger: HTMLElement | null = null
  function openGenericMenu(btn: HTMLElement, def: GenericMenuDef) {
    const rect = btn.getBoundingClientRect()
    const width = 340
    const estHeight = def.options.length * 46 + 12
    const x = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8))
    // 화면 하단이면 위로 연다.
    const y = rect.bottom + 6 + estHeight > window.innerHeight
      ? Math.max(8, rect.top - estHeight - 6)
      : rect.bottom + 6
    genericTrigger = btn
    btn.setAttribute('aria-haspopup', 'menu')
    btn.setAttribute('aria-expanded', 'true')
    genericMenu.value = { ...def, x, y }
    // 키보드 조작: 현재 선택(없으면 첫 항목)에 포커스.
    nextTick(() => {
      const items = rootRef.value?.querySelectorAll<HTMLElement>('.generic-menu button')
      if (!items?.length) return
      const idx = Math.max(0, def.options.findIndex((o) => o.value === def.current))
      items[idx]?.focus()
    })
  }
  function closeGenericMenu(refocus = false) {
    genericMenu.value = null
    genericTrigger?.setAttribute('aria-expanded', 'false')
    if (refocus) genericTrigger?.focus()
    genericTrigger = null
  }
  function pickGeneric(value: string) {
    genericMenu.value?.apply(value)
    closeGenericMenu(true)
  }
  function onGenericMenuKeydown(e: KeyboardEvent) {
    const items = [...(rootRef.value?.querySelectorAll<HTMLElement>('.generic-menu button') ?? [])]
    if (!items.length) return
    const idx = items.indexOf(document.activeElement as HTMLElement)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const dir = e.key === 'ArrowDown' ? 1 : -1
      items[(idx + dir + items.length) % items.length]?.focus()
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault()
      items[e.key === 'Home' ? 0 : items.length - 1]?.focus()
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      items[idx]?.click()
    } else if (e.key === 'Tab') {
      closeGenericMenu()
    }
  }
  // 스크롤·리사이즈 시 메뉴를 닫아 위치 어긋남을 막는다.
  useEventListener('scroll', () => { if (genericMenu.value) closeGenericMenu() }, { capture: true, passive: true })
  useEventListener('resize', () => { if (genericMenu.value) closeGenericMenu() })
  watch([screenN, device], () => closeGenericMenu())
  return { genericMenu, labelsFor, matchGenericMenu, openGenericMenu, closeGenericMenu, pickGeneric, onGenericMenuKeydown, replaceToken }
}
