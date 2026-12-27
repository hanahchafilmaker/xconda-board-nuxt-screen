// /service 언어 JSON 적용 — service.vue에서 분리 (2026-12-13 고도화 ①).
// 사전 키는 한국어 원문(공백 정규화). DOM 텍스트 노드와 aria-label/placeholder/
// alt/title 속성을 원문 기준으로 찾아 번역으로 갈아끼우고, ko로 돌아오면 원문을
// 복원한다. 사전에 없는 문자열은 한국어로 남는다.
import type { Ref } from 'vue'

export type Lang = 'ko' | 'en' | 'ja' | 'zh'
export const LANGS: Lang[] = ['ko', 'en', 'ja', 'zh']

export function useServiceI18n(
  lang: Ref<Lang>,
  rootRef: Ref<HTMLElement | null>,
  onMutate: () => void,
) {
  // ---- 언어 JSON 적용 ----
  // 사전 키는 한국어 원문(공백 정규화). DOM 텍스트 노드와 aria-label/placeholder/
  // alt/title 속성을 원문 기준으로 찾아 번역으로 갈아끼우고, ko로 돌아오면 원문을
  // 복원한다. 사전에 없는 문자열은 한국어로 남는다. 화면 전환·패널 열림·Vue 재렌더
  // (MutationObserver) 때마다 재적용한다.
  const dicts: Partial<Record<Exclude<Lang, 'ko'>, Record<string, string>>> = {}
  const textOriginals = new WeakMap<Text, string>()
  const attrOriginals = new WeakMap<Element, Map<string, string>>()
  const TRANSLATABLE_ATTRS = ['aria-label', 'aria-valuetext', 'placeholder', 'alt', 'title', 'label']
  let langObserver: MutationObserver | null = null

  function normalizeKey(s: string): string {
    return s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()
  }

  // 동적 문구 패턴 키: 사전 키에 {n}/{v} 자리표시자가 있으면 정규식으로 맞춘다.
  // 예) "{n}개가 한도를 넘어요" → "{n} over the limit"
  // 번역문에 {1}·{2}… 를 쓰면 원문 자리표시자 순서와 다르게 배치할 수 있다 (예: "{3} of {2}").
  // {v}로 잡힌 값이 그 자체로 사전에 있으면(예: 프로젝트 이름) 함께 번역한다.
  const patternCache = new WeakMap<Record<string, string>, { re: RegExp; tpl: string; kinds: string[] }[]>()
  function lookupDict(dict: Record<string, string>, key: string): string | undefined {
    const exact = dict[key]
    if (exact) return exact
    let patterns = patternCache.get(dict)
    if (!patterns) {
      patterns = Object.entries(dict)
        .filter(([k]) => k.includes('{'))
        .sort((a, b) => b[0].length - a[0].length)
        .map(([k, tpl]) => ({
          kinds: k.match(/\{[nv]\}/g) ?? [],
          re: new RegExp('^' + k.split(/(\{[nv]\})/).map((part) =>
            part === '{n}' ? '([0-9][0-9,]*)' : part === '{v}' ? '(.+?)' : part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
          ).join('') + '$'),
          tpl,
        }))
      patternCache.set(dict, patterns)
    }
    for (const { re, tpl, kinds } of patterns) {
      const m = key.match(re)
      if (m) {
        const val = (i: number) => {
          const raw = m[i] ?? ''
          return kinds[i - 1] === '{v}' ? (lookupDict(dict, raw) ?? raw) : raw
        }
        if (/\{\d\}/.test(tpl)) return tpl.replace(/\{(\d)\}/g, (_, d) => val(Number(d)))
        let idx = 0
        return tpl.replace(/\{[nv]\}/g, () => val(++idx))
      }
    }
    return undefined
  }

  async function loadDict(l: Exclude<Lang, 'ko'>): Promise<Record<string, string>> {
    if (!dicts[l]) {
      const mod = l === 'en'
        ? await import('~/locales/en.json')
        : l === 'ja'
          ? await import('~/locales/ja.json')
          : await import('~/locales/zh.json')
      dicts[l] = (mod.default ?? mod) as Record<string, string>
    }
    return dicts[l]!
  }

  // 셸이 직접 띄우는 문구(토스트 등)를 현재 언어로. 사전이 아직 안 실렸으면
  // 한국어로 띄우고 MutationObserver가 뒤이어 번역한다.
  function t(koKey: string): string {
    if (lang.value === 'ko') return koKey
    return dicts[lang.value]?.[koKey] ?? koKey
  }

  function translateTextNode(node: Text, dict: Record<string, string> | null) {
    const current = node.nodeValue ?? ''
    // 한국어가 보이면 (재)렌더된 원문으로 보고 원본을 갱신한다.
    if (/[가-힣]/.test(current)) textOriginals.set(node, current)
    const original = textOriginals.get(node)
    if (original === undefined) return
    if (!dict) {
      if (current !== original) node.nodeValue = original
      return
    }
    const key = normalizeKey(original)
    const translated = lookupDict(dict, key)
    if (!translated) return
    const lead = original.match(/^\s*/)?.[0] ?? ''
    const trail = original.match(/\s*$/)?.[0] ?? ''
    const next = lead + translated + trail
    if (current !== next) node.nodeValue = next
  }

  function translateAttrs(el: Element, dict: Record<string, string> | null) {
    for (const attr of TRANSLATABLE_ATTRS) {
      const current = el.getAttribute(attr)
      if (current === null) continue
      let originals = attrOriginals.get(el)
      if (!originals) { originals = new Map(); attrOriginals.set(el, originals) }
      if (/[가-힣]/.test(current)) originals.set(attr, current)
      const original = originals.get(attr)
      if (original === undefined) continue
      if (!dict) {
        if (current !== original) el.setAttribute(attr, original)
        continue
      }
      const translated = lookupDict(dict, normalizeKey(original))
      if (translated && current !== translated) el.setAttribute(attr, translated)
    }
  }

  function translateSubtree(root: Node, dict: Record<string, string> | null) {
    // Vue가 텍스트 노드 자체를 갈아끼우면 addedNodes로 그 노드가 오는데,
    // TreeWalker는 루트 자신을 포함하지 않아 동적 라벨이 번역되지 않았다.
    if (root.nodeType === Node.TEXT_NODE) translateTextNode(root as Text, dict)
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    let node: Node | null
    while ((node = walker.nextNode())) translateTextNode(node as Text, dict)
    if (root instanceof Element) {
      translateAttrs(root, dict)
      root.querySelectorAll('*').forEach((el) => translateAttrs(el, dict))
    }
  }

  async function applyLang() {
    const root = rootRef.value
    if (!root) return
    const l = lang.value
    document.documentElement.lang = l
    const dict = l === 'ko' ? null : await loadDict(l)
    // 언어가 그새 또 바뀌었으면 최신 적용이 이긴다.
    if (lang.value !== l) return
    stopLangObserver()
    translateSubtree(root, dict)
    // body에 직접 붙는 메뉴(계정 전환 등)도 같은 사전으로 맞춘다
    ;[...document.body.children].forEach((el) => { if (!el.contains(root) && !/^(SCRIPT|STYLE)$/.test(el.tagName)) translateSubtree(el, dict) })
    if (l !== 'ko') startLangObserver()
  }

  function startLangObserver() {
    const root = rootRef.value
    if (!root || langObserver) return
    langObserver = new MutationObserver((mutations) => {
      const l = lang.value
      if (l === 'ko') return
      const dict = dicts[l]
      if (!dict) return
      stopLangObserver()
      // 새로 렌더된 화면은 푸터 감지·AI 버튼 주입이 한국어 기준이라 먼저 보강한다.
      onMutate()
      for (const m of mutations) {
        if (m.type === 'characterData') translateTextNode(m.target as Text, dict)
        else if (m.type === 'attributes') translateAttrs(m.target as Element, dict)
        else m.addedNodes.forEach((n) => translateSubtree(n, dict))
      }
      startLangObserver()
    })
    langObserver.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: TRANSLATABLE_ATTRS,
    })
  }

  function stopLangObserver() {
    langObserver?.disconnect()
    langObserver = null
  }
  return { dicts, t, applyLang, stopLangObserver, normalizeKey }
}
