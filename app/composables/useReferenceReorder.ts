// 레퍼런스 칩/슬롯 드래그 순서 변경 (Pointer Events 기반, HTML5 drag 미사용).
//
// UX 판단:
// - 마우스/펜: 칩 본체를 잡고 6px 이상 끌면 바로 드래그 (클릭=크게 보기는 그대로).
// - 터치: 칩 본체는 touch-action: pan-y라 세로 스크롤이 먼저다. 가로로 끌거나
//   320ms 길게 누르면 들어 올려져 순서 변경으로 전환된다. 그립 핸들(::)은
//   touch-action: none이라 세로·여러 줄 이동도 바로 된다.
// - 드래그 중에는 목록 순서를 실시간으로 바꿔 다른 칩이 자리를 비켜 주고,
//   원래 슬롯 자리에는 노란 점선 삽입 표시가 남는다. 순번 뱃지(@Image1…)는
//   순서에서 파생되므로 드래그 도중에도 즉시 갱신된다.
// - 키보드: 칩에 포커스 후 방향키(←→↑↓)로 한 칸씩 이동, aria-live로 안내.
// - Esc: 드래그 취소하고 원래 순서로 되돌린다.
import { onBeforeUnmount, ref } from 'vue'

export type ReferenceKind = 'image' | 'character' | 'background' | 'video' | 'audio' | 'voice' | 'doc' | string

const TAG_PREFIX: Record<string, string> = {
  image: '@Image',
  character: '@Image',
  background: '@Image',
  video: '@Video',
  audio: '@Audio',
  voice: '@Voice',
  doc: '@Doc',
}

/** 종류별 순번 태그. 예: image 2번째 -> '@Image2', video 1번째 -> '@Video1' */
export function referenceTag(kind: ReferenceKind, no: number): string {
  return `${TAG_PREFIX[kind] ?? '@Image'}${no}`
}

/** 목록 순서대로 종류별 순번을 매긴 태그 배열 (프롬프트 참조 순서와 동일). */
export function referenceTags<T>(list: T[], kindOf: (item: T) => ReferenceKind): string[] {
  const counts: Record<string, number> = {}
  return list.map((item) => {
    const kind = kindOf(item)
    const prefix = TAG_PREFIX[kind] ?? '@Image'
    counts[prefix] = (counts[prefix] ?? 0) + 1
    return `${prefix}${counts[prefix]}`
  })
}

interface ReorderOptions<T> {
  items: () => T[]
  setItems: (list: T[]) => void
  /** aria-live 안내에 쓸 이름. 없으면 '레퍼런스'로 안내한다. */
  label?: (item: T, index: number, list: T[]) => string
  keyOf?: (item: T) => string | number
}

let groupSeq = 0

export function useReferenceReorder<T>(options: ReorderOptions<T>) {
  const groupId = `ref-reorder-${++groupSeq}`
  const keyOf = options.keyOf ?? ((item: T) => (item as { id: string | number }).id)
  const dragId = ref<string | number | null>(null)
  const pressId = ref<string | number | null>(null)
  const overIndex = ref(-1)
  const liveMessage = ref('')
  const offset = ref({ x: 0, y: 0 })

  interface DragState {
    pointerId: number
    pointerType: string
    fromHandle: boolean
    el: HTMLElement
    startX: number
    startY: number
    fromIndex: number
    index: number
    original: T[]
    rects: { left: number, top: number, width: number, height: number }[]
    zoom: number
    active: boolean
    timer: ReturnType<typeof setTimeout> | null
  }
  let drag: DragState | null = null

  const announce = (item: T, index: number) => {
    const list = options.items()
    const name = options.label?.(item, index, list) ?? '레퍼런스'
    liveMessage.value = `${name}, 전체 ${list.length}개 중 ${index + 1}번째로 옮겼어요`
  }

  const groupEls = (): HTMLElement[] =>
    Array.from(document.querySelectorAll<HTMLElement>(`[data-ref-group="${groupId}"]`))

  function moveTo(index: number, to: number): boolean {
    const list = [...options.items()]
    if (index < 0 || to < 0 || index >= list.length || to >= list.length || index === to) return false
    const removed = list.splice(index, 1)
    list.splice(to, 0, ...removed)
    options.setItems(list)
    return true
  }

  /** 키보드/버튼 이동. 이동 후 포커스를 옮긴 칩에 유지한다. */
  function move(index: number, dir: number) {
    const to = index + dir
    if (!moveTo(index, to)) return
    const item = options.items()[to]
    if (item !== undefined) announce(item, to)
    requestAnimationFrame(() => {
      const el = groupEls()[to]
      if (!el) return
      const focusable = el.matches('button, [tabindex]')
        ? el
        : el.querySelector<HTMLElement>('[data-ref-focus]') ?? el.querySelector<HTMLElement>('button:not([data-ref-nodrag])')
      focusable?.focus({ preventScroll: true })
    })
  }

  function onKeydown(event: KeyboardEvent, index: number) {
    if ((event.target as HTMLElement).closest('[data-ref-nodrag]')) return
    const dirs: Record<string, number> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }
    const dir = dirs[event.key]
    if (dir == null) return
    if (options.items().length < 2) return
    event.preventDefault()
    move(index, dir)
  }

  function activate() {
    if (!drag || drag.active) return
    const item = options.items()[drag.index]
    if (item === undefined) return
    drag.active = true
    dragId.value = keyOf(item)
    overIndex.value = drag.index
    pressId.value = null
    try { drag.el.setPointerCapture(drag.pointerId) } catch { /* 캡처 실패해도 이동은 계속 */ }
    window.addEventListener('keydown', onDragKeydown)
  }

  function onDragKeydown(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !drag?.active) return
    options.setItems(drag.original)
    finishDrag(false)
  }

  function suppressNextClick() {
    const handler = (e: Event) => {
      e.preventDefault()
      e.stopPropagation()
      cleanup()
    }
    const cleanup = () => window.removeEventListener('click', handler, true)
    window.addEventListener('click', handler, true)
    setTimeout(cleanup, 400)
  }

  function finishDrag(announceMove: boolean) {
    if (!drag) return
    if (drag.timer) clearTimeout(drag.timer)
    window.removeEventListener('keydown', onDragKeydown)
    const wasActive = drag.active
    const { fromIndex, index } = drag
    drag = null
    dragId.value = null
    pressId.value = null
    overIndex.value = -1
    offset.value = { x: 0, y: 0 }
    if (wasActive) {
      suppressNextClick()
      const moved = options.items()[index]
      if (announceMove && index !== fromIndex && moved !== undefined) announce(moved, index)
    }
  }

  function onPointerDown(event: PointerEvent, index: number) {
    if (drag) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (options.items().length < 2) return
    const target = event.target as HTMLElement
    if (target.closest('[data-ref-nodrag]')) return
    const el = event.currentTarget as HTMLElement
    const els = groupEls()
    const rects = els.map((node) => {
      const r = node.getBoundingClientRect()
      return { left: r.left, top: r.top, width: r.width, height: r.height }
    })
    const zoom = el.offsetWidth ? (rects[index]?.width ?? el.offsetWidth) / el.offsetWidth : 1
    drag = {
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      fromHandle: !!target.closest('[data-ref-handle]'),
      el,
      startX: event.clientX,
      startY: event.clientY,
      fromIndex: index,
      index,
      original: [...options.items()],
      rects,
      zoom: zoom || 1,
      active: false,
      timer: null,
    }
    if (event.pointerType === 'touch' && !drag.fromHandle) {
      // 길게 누르면 들어 올린다. 그 전에 움직이면 아래 이동 판정/스크롤이 우선.
      const pressed = options.items()[index]
      if (pressed !== undefined) pressId.value = keyOf(pressed)
      drag.timer = setTimeout(() => { pressId.value = null; activate() }, 320)
    }
  }

  function onPointerMove(event: PointerEvent) {
    if (!drag || event.pointerId !== drag.pointerId) return
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY
    if (!drag.active) {
      const dist = Math.hypot(dx, dy)
      if (drag.pointerType === 'touch' && !drag.fromHandle) {
        if (Math.abs(dy) > 12 && Math.abs(dy) >= Math.abs(dx)) {
          // 세로 스크롤 의도 — 드래그 후보를 버리고 스크롤에 맡긴다.
          finishDrag(false)
          return
        }
        if (!(Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.2)) return
      } else if (dist < (drag.fromHandle ? 4 : 6)) {
        return
      }
      if (drag.timer) clearTimeout(drag.timer)
      activate()
    }
    event.preventDefault()
    // 가장 가까운 슬롯 중심을 삽입 위치로 삼아 실시간 재배열한다.
    let target = drag.index
    let best = Infinity
    drag.rects.forEach((r, i) => {
      const d = Math.hypot(event.clientX - (r.left + r.width / 2), event.clientY - (r.top + r.height / 2))
      if (d < best) { best = d; target = i }
    })
    if (target !== drag.index && moveTo(drag.index, target)) {
      drag.index = target
      overIndex.value = target
    }
    const from = drag.rects[drag.fromIndex]
    const slot = drag.rects[drag.index]
    offset.value = {
      x: (dx - ((slot?.left ?? 0) - (from?.left ?? 0))) / drag.zoom,
      y: (dy - ((slot?.top ?? 0) - (from?.top ?? 0))) / drag.zoom,
    }
  }

  function onPointerUp(event: PointerEvent) {
    if (!drag || event.pointerId !== drag.pointerId) return
    finishDrag(true)
  }

  function onPointerCancel(event: PointerEvent) {
    if (!drag || event.pointerId !== drag.pointerId) return
    // 브라우저가 스크롤 등으로 가져간 경우에도 지금까지의 순서는 유지한다.
    finishDrag(true)
  }

  /** 칩 요소에 v-bind로 붙이는 속성 묶음. */
  function bind(item: T, index: number) {
    const id = keyOf(item)
    const dragging = dragId.value === id
    return {
      'data-ref-chip': '',
      'data-ref-group': groupId,
      'data-ref-index': index,
      'data-ref-id': id,
      class: {
        'ref-chip': true,
        'ref-chip-dragging': dragging,
        'ref-chip-pressing': pressId.value === id,
        'ref-chip-over': dragId.value != null && !dragging && overIndex.value === index,
      },
      style: dragging
        ? {
            transform: `translate(${offset.value.x}px, ${offset.value.y}px) scale(1.04)`,
            '--ref-dx': `${offset.value.x}px`,
            '--ref-dy': `${offset.value.y}px`,
            zIndex: 30,
          }
        : undefined,
      onPointerdown: (e: PointerEvent) => onPointerDown(e, index),
      onPointermove: onPointerMove,
      onPointerup: onPointerUp,
      onPointercancel: onPointerCancel,
      onKeydown: (e: KeyboardEvent) => onKeydown(e, index),
      onDragstart: (e: Event) => e.preventDefault(),
      onContextmenu: (e: Event) => { if (drag) e.preventDefault() },
    }
  }

  onBeforeUnmount(() => finishDrag(false))

  return { bind, move, liveMessage, dragId, overIndex }
}
