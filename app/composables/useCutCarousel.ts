// 공개 컷 캐러셀(Embla) 공통 로직: 뷰포트 ref와 인디케이터 점 상태.
// 드래그로 넘긴 뒤 따라오는 click은 카드 재생으로 오인하지 않게 막는다:
// 뷰포트에 @pointerdown="onDragPointerDown" @click.capture="onDragClickCapture"를 건다.
import { ref, watch } from 'vue'
import useEmblaCarousel from 'embla-carousel-vue'

export function useDragClickGuard(threshold = 8) {
  let start: { x: number, y: number } | null = null

  function onDragPointerDown(event: PointerEvent) {
    start = { x: event.clientX, y: event.clientY }
  }
  function onDragClickCapture(event: MouseEvent) {
    // 키보드 Enter/Space 클릭은 pointerdown이 없어 그대로 통과한다.
    if (!start) return
    const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y)
    start = null
    if (moved > threshold) {
      event.preventDefault()
      event.stopPropagation()
    }
  }
  return { onDragPointerDown, onDragClickCapture }
}

export function useCutCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' })
  const selectedIndex = ref(0)
  const scrollSnaps = ref<number[]>([])

  function sync() {
    const api = emblaApi.value
    if (!api) return
    scrollSnaps.value = api.scrollSnapList()
    selectedIndex.value = api.selectedScrollSnap()
  }

  watch(emblaApi, (api) => {
    if (!api) return
    sync()
    api.on('select', sync)
    api.on('reInit', sync)
  })

  function scrollTo(index: number) {
    emblaApi.value?.scrollTo(index)
  }

  return { emblaRef, selectedIndex, scrollSnaps, scrollTo, ...useDragClickGuard() }
}
