// 참조 칸 채우기: 복사·붙여넣기(Ctrl+C / Ctrl+V), 만든 결과 다시 쓰기.
// 허PD 요청 (2026-12-18): "ctrl+c, ctrl+v랑 만들었던 거 바로 붙이는 것만 돼도 많이 편해질 것 같다".
// 참조 칸(XReferenceSlot)은 'x-ref-fill' 이벤트를 받으면 그 이미지로 채워진다.
// 끌어 놓기는 XReferenceSlot이 직접 처리한다.

const SLOT = '.x-ref-slot'
const EMPTY = '.x-ref-slot:not(.x-ref-slot--filled)'
const PANEL = '.library-ref-panel'

function visible(el: Element): boolean {
  const r = (el as HTMLElement).getBoundingClientRect()
  return r.width > 0 && r.height > 0
}

// 화면에서 보이는 빈 참조 칸에 차례로 이미지를 넣는다. 넣은 개수를 돌려준다.
export function fillRefSlots(root: ParentNode, srcs: string[]): number {
  // 라이브러리 참조 패널(PC 영상·이미지 생성 등)은 몇 장이든 받는다.
  const panel = [...root.querySelectorAll(PANEL)].find(visible)
  if (panel) {
    srcs.forEach((src) => panel.dispatchEvent(new CustomEvent('x-ref-fill', { detail: { src } })))
    return srcs.length
  }
  const empties = [...root.querySelectorAll(EMPTY)].filter(visible)
  let n = 0
  for (const src of srcs) {
    const slot = empties[n]
    if (!slot) break
    slot.dispatchEvent(new CustomEvent('x-ref-fill', { detail: { src } }))
    n++
  }
  return n
}

// 결과 이미지로 볼 만한 것: 참조 칸 안이 아니고, 아이콘보다 큰 이미지.
function isResultImage(el: Element | null): el is HTMLImageElement {
  if (!(el instanceof HTMLImageElement)) return false
  if (el.closest(SLOT) || el.closest(PANEL) || el.closest('header')) return false
  const r = el.getBoundingClientRect()
  return r.width >= 48 && r.height >= 48
}

// 카드 안의 결과·참조 이미지 주소 (프롬프트·참조 가져오기용)
export function imagesIn(card: ParentNode): string[] {
  return [...card.querySelectorAll('img')]
    .filter((img) => isResultImage(img) || img.closest(SLOT))
    .map((img) => img.currentSrc || img.src)
    .filter((src, i, all) => src && all.indexOf(src) === i)
}

interface Options {
  root: () => HTMLElement | null | undefined
  notify: (msg: string) => void
}

export function installReferenceClipboard({ root, notify }: Options): () => void {
  let hovered: HTMLImageElement | null = null
  let copiedSrc = ''

  const onOver = (e: PointerEvent) => {
    const img = (e.target as Element)?.closest?.('img') ?? null
    hovered = isResultImage(img) ? img : null
  }

  const editing = (t: EventTarget | null) => {
    const el = t as HTMLElement | null
    return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
  }

  // Ctrl+C: 마우스를 올린(또는 초점이 있는) 결과 이미지를 복사한다.
  const onCopy = (e: ClipboardEvent) => {
    if (editing(e.target) || String(window.getSelection() || '').trim()) return
    const focused = document.activeElement?.querySelector?.('img') ?? null
    const img = hovered ?? (isResultImage(focused) ? focused : null)
    if (!img) return
    copiedSrc = img.currentSrc || img.src
    e.clipboardData?.setData('text/uri-list', copiedSrc)
    e.clipboardData?.setData('text/plain', copiedSrc)
    e.preventDefault()
    notify('이미지를 복사했어요. 붙여 넣으면 빈 참조 칸에 들어가요')
  }

  // Ctrl+V: 클립보드 이미지 파일 또는 방금 복사한 결과를 빈 참조 칸에 넣는다.
  const onPaste = (e: ClipboardEvent) => {
    const scope = root()
    if (!scope) return
    const files = [...(e.clipboardData?.items ?? [])]
      .filter((it) => it.kind === 'file' && it.type.startsWith('image/'))
      .map((it) => it.getAsFile())
      .filter((f): f is File => !!f)
    const text = (e.clipboardData?.getData('text/plain') || '').trim()
    let srcs: string[] = []
    if (files.length) srcs = files.map((f) => URL.createObjectURL(f))
    else if (copiedSrc && text === copiedSrc) srcs = [copiedSrc]
    if (!srcs.length) return // 글자 붙여넣기는 그대로 둔다
    if (editing(e.target) && !files.length && text !== copiedSrc) return
    e.preventDefault()
    if (!scope.querySelector(`${SLOT}, ${PANEL}`)) { notify('이 화면에는 참조 칸이 없어요'); return }
    const n = fillRefSlots(scope, srcs)
    notify(n ? '참조 칸에 붙여 넣었어요' : '빈 참조 칸이 없어요. 하나를 비우고 다시 붙여 넣어요')
  }

  document.addEventListener('pointerover', onOver, true)
  document.addEventListener('copy', onCopy)
  document.addEventListener('paste', onPaste)
  return () => {
    document.removeEventListener('pointerover', onOver, true)
    document.removeEventListener('copy', onCopy)
    document.removeEventListener('paste', onPaste)
  }
}
