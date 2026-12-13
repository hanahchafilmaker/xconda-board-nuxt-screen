// Flex Board(41) 공통 상태 — PC·태블릿·모바일이 같은 본문을 쓰고 배치만 기기별로 다르게 한다.
// (기기별 화면 정렬표 2026-12-12: 41 맞추기 진행)
import { computed, ref } from 'vue'
import { toast } from 'vue-sonner'
import { buildScenePackage, saveFlexBlockingProjectLink, sendCutToBlocking, useFlexBlockingLink, useFlexBlockingProjectLink, validateScenePackage } from '~/composables/useFlexBlockingLink'
import { parseVoiceCommand } from '~/composables/useVoiceCommands'
import { useReferenceReorder } from '~/composables/useReferenceReorder'
import cut1 from '~/assets/img/1208/dc6fd0a1d9c236caeea17caab072fe6226f9534f.webp'
import cut2 from '~/assets/img/1208/edc7b200596758c4c151c75b884ac739692ddaeb.webp'
import cut3 from '~/assets/img/1208/19ca7127574dc76bb1c12afd682b9a26eaff5cfc.webp'
import cut4 from '~/assets/img/1208/6b55265a06c091217ba1f4564caaecfe18f529a1.webp'
import cut5 from '~/assets/img/1208/ccf968fc78265488b2f8e98a173654ea8713604f.webp'
import cut6 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

export function useFlexBoard() {
  const cuts = ref([
    { id: 1, img: cut1, durationSec: 5, desc: '창가에 앉은 주인공, 아침 빛이 얼굴에 닿는다', dialogue: '오늘은 꼭 말해야 해.', sound: '새소리, 찻잔 소리' },
    { id: 2, img: cut2, durationSec: 4, desc: '문을 열고 들어오는 상대, 주인공이 고개를 든다', dialogue: '왔어? 앉아.', sound: '문 여는 소리' },
    { id: 3, img: cut3, durationSec: 6, desc: '두 사람이 마주 앉은 미디엄 투샷, 침묵이 흐른다', dialogue: '…할 말이 있어.', sound: '시계 초침' },
    { id: 4, img: cut4, durationSec: 4, desc: '주인공 클로즈업, 결심한 표정으로 입을 연다', dialogue: '나, 떠나기로 했어.', sound: '—' },
    { id: 5, img: cut5, durationSec: 5, desc: '상대의 반응 클로즈업, 놀란 눈빛', dialogue: '뭐라고?', sound: '의자 끄는 소리' },
    { id: 6, img: cut6, durationSec: 6, desc: '창밖으로 시선을 돌리는 두 사람, 와이드 샷', dialogue: '—', sound: '바람 소리' },
  ])
  const selectedId = ref(1)
  // 편집 명령창: 음성 받아쓰기가 명령창으로 들어와 "3번 컷 선택", "컷 추가", "컷 삭제"로 처리된다.
  function onVoiceCommand(text: string) {
    const cmd = parseVoiceCommand(text)
    if (!cmd) { toast('컷 명령을 말해 주세요. 예: 3번 컷 선택, 컷 추가, 컷 삭제'); return }
    if (cmd.type === 'select-cut') {
      const cut = cuts.value[cmd.index]
      if (cut) { selectedId.value = cut.id; toast(`${cmd.index + 1}번 컷을 선택했어요.`) }
      else toast('그 번호의 컷이 없어요.')
    } else if (cmd.type === 'add-cut') {
      const id = Math.max(0, ...cuts.value.map((c) => c.id)) + 1
      cuts.value.push({ id, img: cuts.value[cuts.value.length - 1]?.img, durationSec: 5, desc: '새 컷 설명을 적어 주세요', dialogue: '—', sound: '—' })
      selectedId.value = id
      toast('컷을 추가했어요.')
    } else if (cmd.type === 'delete-cut') {
      if (cuts.value.length <= 1) { toast('마지막 컷은 삭제할 수 없어요.'); return }
      const i = cuts.value.findIndex((c) => c.id === selectedId.value)
      if (i >= 0) { cuts.value.splice(i, 1); selectedId.value = cuts.value[Math.max(0, i - 1)].id; toast('선택한 컷을 삭제했어요.') }
    } else {
      toast('컷 명령을 말해 주세요. 예: 3번 컷 선택, 컷 추가, 컷 삭제')
    }
  }

  // Blocking Board(42) 연동 상태 — 확정 뱃지·카메라·인물 위치 표시용
  const bbLink = useFlexBlockingLink()
  // 장면 패키지(FB-F04): 컷 길이 누적·총 길이. 보내기 검사(FB-F05·W2-UI04):
  // 길이 없음은 차단(빨강), 4~30초 밖은 경고(노랑) 후 진행.
  const scenePackage = computed(() => buildScenePackage(cuts.value))
  const projectLink = useFlexBlockingProjectLink()
  function sendToBlocking(event: Event | undefined, shotLength: string) {
    const check = validateScenePackage(scenePackage.value, parseInt(shotLength, 10))
    if (check.errors.length) {
      event?.preventDefault()
      check.errors.forEach((m) => toast.error(m))
      return
    }
    check.warnings.forEach((m) => toast.warning(m))
    const i = cuts.value.findIndex((c) => c.id === selectedId.value)
    if (i >= 0) sendCutToBlocking(bbLink.value, cuts.value[i], i + 1)
    // 프로젝트 1:1 연결 저장 (FB-B07)
    projectLink.value = { flexProjectId: 'flex-cafe-scene', blockingProjectId: 'blocking-cafe-scene', linkedAt: new Date().toISOString() }
    saveFlexBlockingProjectLink(projectLink.value)
  }
  // 라이트박스: 참조 칩(플레이스홀더 패널)과 CUT 썸네일(실이미지)을 크게 본다.
  const refLightboxIndex = ref<number | null>(null)
  const refChips = ref([
    { id: 1, text: '캐스트 · 주인공', label: '주인공', kind: '인물' },
    { id: 2, text: '캐스트 · 상대', label: '상대', kind: '인물' },
    { id: 3, text: '배경 · 카페', label: '카페', kind: '배경' },
  ])
  const refItems = computed(() => refChips.value.map((c) => ({ label: c.label, kind: c.kind })))
  // 칩 순서 = 프롬프트 참조 순서(@Image1…). 끌어서/방향키로 바꾼다.
  const refReorder = useReferenceReorder({
    items: () => refChips.value,
    setItems: (list) => { refChips.value = list },
    label: (chip, i) => `${chip.text} @Image${i + 1}`,
  })
  const cutLightboxIndex = ref<number | null>(null)
  const cutItems = computed(() => cuts.value.map((cut, i) => ({
    src: cut.img, label: `CUT ${i + 1}`, kind: '이미지', meta: cut.desc,
  })))

  return {
    cuts, selectedId, onVoiceCommand, bbLink, scenePackage, projectLink,
    sendToBlocking, refLightboxIndex, refChips, refItems, refReorder,
    cutLightboxIndex, cutItems,
  }
}
