// Flex Board(41) 공통 상태 — 운영레포 flexboard-v2 UI 구조(탭 분리: ①② 설정 열, ③ 결과 캔버스만)를
// 목업으로 재구현한다. 계산/서버 로직 복사 없음. PC·태블릿·모바일은 배치만 다르고
// 상태·옵션·클릭 위임(onFlexClick, data-act)을 여기서 공유한다.
import { computed, ref, watch } from 'vue'
import { toast } from 'vue-sonner'
import { buildScenePackage, saveFlexBlockingProjectLink, sendCutToBlocking, useFlexBlockingArrive, useFlexBlockingLink, useFlexCurrentCuts, useFlexBlockingProjectLink, validateScenePackage } from '~/composables/useFlexBlockingLink'
import { parseVoiceCommand } from '~/composables/useVoiceCommands'
import { useReferenceReorder } from '~/composables/useReferenceReorder'
import cut1 from '~/assets/img/1208/dc6fd0a1d9c236caeea17caab072fe6226f9534f.webp'
import cut2 from '~/assets/img/1208/edc7b200596758c4c151c75b884ac739692ddaeb.webp'
import cut3 from '~/assets/img/1208/19ca7127574dc76bb1c12afd682b9a26eaff5cfc.webp'
import cut4 from '~/assets/img/1208/6b55265a06c091217ba1f4564caaecfe18f529a1.webp'
import cut5 from '~/assets/img/1208/ccf968fc78265488b2f8e98a173654ea8713604f.webp'
import cut6 from '~/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

const opts = (list: string[]) => list.map((v) => ({ value: v, label: v }))

export function useFlexBoard() {
  // ── 상태 1: 프로젝트 목록 ──────────────────────────────────────────
  const screen = ref<'list' | 'workspace'>('list')
  const loading = ref(true)
  if (typeof window !== 'undefined') setTimeout(() => { loading.value = false }, 700)
  const projects = ref([
    { id: 1, name: '카페의 아침', genre: '드라마', thumb: cut1, cuts: 6, updatedLabel: '방금 전', rank: 14 },
    { id: 2, name: '신제품 런칭 티저', genre: '광고', thumb: cut2, cuts: 8, updatedLabel: '2시간 전', rank: 13 },
    { id: 3, name: '별빛 항해', genre: '애니메이션', thumb: cut3, cuts: 12, updatedLabel: '어제', rank: 12 },
    { id: 4, name: '골목의 오후', genre: '드라마', thumb: cut4, cuts: 5, updatedLabel: '3일 전', rank: 11 },
    { id: 5, name: '향수 캠페인', genre: '광고', thumb: cut5, cuts: 4, updatedLabel: '지난주', rank: 10 },
    { id: 6, name: '로봇과 소년', genre: 'SF', thumb: cut6, cuts: 9, updatedLabel: '지난달', rank: 9 },
    { id: 7, name: '해변의 편지', genre: '드라마', thumb: cut2, cuts: 7, updatedLabel: '지난달', rank: 8 },
    { id: 8, name: '우주 정거장', genre: 'SF', thumb: cut3, cuts: 10, updatedLabel: '지난달', rank: 7 },
    { id: 9, name: '봄날의 시장', genre: '드라마', thumb: cut4, cuts: 5, updatedLabel: '2개월 전', rank: 6 },
    { id: 10, name: '스포츠 음료 광고', genre: '광고', thumb: cut5, cuts: 4, updatedLabel: '2개월 전', rank: 5 },
    { id: 11, name: '마법 숲 대모험', genre: '애니메이션', thumb: cut6, cuts: 11, updatedLabel: '3개월 전', rank: 4 },
    { id: 12, name: '도시의 밤', genre: 'SF', thumb: cut1, cuts: 8, updatedLabel: '3개월 전', rank: 3 },
    { id: 13, name: '웨딩 필름', genre: '드라마', thumb: cut2, cuts: 6, updatedLabel: '4개월 전', rank: 2 },
    { id: 14, name: '게임 런칭 트레일러', genre: '광고', thumb: cut3, cuts: 9, updatedLabel: '4개월 전', rank: 1 },
  ])
  const searchQuery = ref('')
  const sortMode = ref('최신순')
  const genreFilter = ref('전체 장르')
  const sortOptions = opts(['최신순', '오래된순', '이름순'])
  const genreFilterOptions = opts(['전체 장르', '드라마', '광고', '애니메이션', 'SF'])
  const filteredProjects = computed(() => {
    const q = searchQuery.value.trim()
    const list = projects.value.filter((p) =>
      (genreFilter.value === '전체 장르' || p.genre === genreFilter.value)
      && (!q || p.name.includes(q) || p.genre.includes(q)))
    if (sortMode.value === '오래된순') return [...list].sort((a, b) => a.rank - b.rank)
    if (sortMode.value === '이름순') return [...list].sort((a, b) => a.name.localeCompare(b.name, 'ko'))
    return [...list].sort((a, b) => b.rank - a.rank)
  })

  // 프로젝트 목록 페이지네이션 (운영 PageNatn 구조: 이전 · 페이지 번호 · 다음)
  const pageSize = 8
  const projectPageState = ref(1)
  const totalPages = computed(() => Math.max(1, Math.ceil(filteredProjects.value.length / pageSize)))
  const projectPage = computed(() => Math.min(projectPageState.value, totalPages.value))
  const pageNumbers = computed(() => Array.from({ length: totalPages.value }, (_, i) => i + 1))
  const pagedProjects = computed(() =>
    filteredProjects.value.slice((projectPage.value - 1) * pageSize, projectPage.value * pageSize))

  // ── 상태 2: 워크스페이스(편집) ─────────────────────────────────────
  const projectName = ref('스토리보드 프로젝트')
  const saveState = ref('마지막 저장 · 방금 전')
  let saveTimer: ReturnType<typeof setTimeout> | undefined
  function markSaved() {
    saveState.value = '저장 중…'
    clearTimeout(saveTimer)
    saveTimer = setTimeout(() => { saveState.value = '마지막 저장 · 방금 전' }, 600)
  }
  const imageModel = ref('GPT Image 2')
  const imageModelOptions = opts(['GPT Image 2', 'Seedream 5.0 Pro', 'Seedream 5.0 Lite'])
  const textModel = ref('Gemini 3.8')
  const textModelOptions = opts(['Gemini 3.8', 'Sonnet 5'])
  const viewMode = ref('sheet')
  const viewModeOptions = [
    { value: 'sheet', label: '시트' },
    { value: 'panel', label: '패널' },
  ]
  const step = ref(1)
  const stepOptions = [
    { value: '1', label: '1 프로젝트 설정' },
    { value: '2', label: '2 장면 설정' },
    { value: '3', label: '3 패널 편집' },
  ]
  const stepModel = computed({
    get: () => String(step.value),
    set: (v: string) => { step.value = Number(v) },
  })

  // Scene 설정 (단계 1)
  const scenes = ref([
    {
      id: 1, name: '장면 1', genre: '드라마', tone: '따뜻한', panelCount: 6, shotLength: '5초', promptMode: 'auto',
      scenario: '아침 카페. 창가에 앉은 주인공이 떠나기로 한 결심을 상대에게 말하려 한다. 상대가 문을 열고 들어온다.',
    },
    {
      id: 2, name: '장면 2', genre: '드라마', tone: '서정적인', panelCount: 4, shotLength: '5초', promptMode: 'auto',
      scenario: '카페를 나온 두 사람이 골목을 천천히 걷는다. 말없이 걷다 주인공이 먼저 입을 연다.',
    },
  ])
  const activeSceneId = ref(1)
  // scenes는 초기 2개이고 마지막 Scene 삭제가 차단돼(scene-delete) 비지 않는다.
  const scene = computed(() => scenes.value.find((s) => s.id === activeSceneId.value) ?? scenes.value[0]!)
  const genreOptions = opts(['드라마', '광고', '애니메이션', 'SF'])
  const toneOptions = opts(['따뜻한', '긴장된', '서정적인'])
  // 샷 길이는 1분(60초)까지 (Cha 2026-12-17). 값은 초 단위 문자열이라 parseInt 그대로 쓴다.
  const shotLengthOptions = [...opts(['3초', '5초', '10초', '15초', '30초']), { value: '60초', label: '1분' }]
  const promptModeOptions = [
    { value: 'auto', label: '✓ 자동 다듬기' },
    { value: 'instant', label: '바로 반영' },
  ]
  const promptModeDesc = computed(() => scene.value.promptMode === 'auto'
    ? '입력한 장면을 AI가 연출 프롬프트로 다듬어 적용해요.'
    : '입력한 문장을 고치지 않고 그대로 프롬프트로 써요.')

  // 참조 자산 (단계 2): 캐스트/배경 칩 + 등장인물·배경 추가 폼
  const refChips = ref([
    { id: 1, text: '캐스트 · 주인공', label: '주인공', kind: '인물', type: '캐스트', img: cut1 },
    { id: 2, text: '캐스트 · 상대', label: '상대', kind: '인물', type: '캐스트', img: cut2 },
    { id: 3, text: '배경 · 카페', label: '카페', kind: '배경', type: '배경', img: cut4 },
  ])
  const castForm = ref({ name: '', role: '', look: '', pose: '', face: '' })
  const bgForm = ref({ desc: '' })
  const refLightboxIndex = ref<number | null>(null)
  const refItems = computed(() => refChips.value.map((c) => ({ label: c.label, kind: c.kind })))
  // 칩 순서 = 프롬프트 참조 순서(@Image1…). 끌어서/방향키로 바꾼다.
  const refReorder = useReferenceReorder({
    items: () => refChips.value,
    setItems: (list) => { refChips.value = list },
    label: (chip, i) => `${chip.text} @Image${i + 1}`,
  })

  // CUT 결과 (시트/패널 보기)
  const cuts = ref([
    { id: 1, img: cut1, durationSec: 5, desc: '창가에 앉은 주인공, 아침 빛이 얼굴에 닿는다', dialogue: '오늘은 꼭 말해야 해.', sound: '새소리, 찻잔 소리', currentVersionId: 'v3', versions: [{ id: 'v1', label: 'v1', img: cut5 }, { id: 'v2', label: 'v2', img: cut6 }, { id: 'v3', label: 'v3', img: cut1 }] },
    { id: 2, img: cut2, durationSec: 4, desc: '문을 열고 들어오는 상대, 주인공이 고개를 든다', dialogue: '왔어? 앉아.', sound: '문 여는 소리', currentVersionId: 'v3', versions: [{ id: 'v1', label: 'v1', img: cut6 }, { id: 'v2', label: 'v2', img: cut1 }, { id: 'v3', label: 'v3', img: cut2 }] },
    { id: 3, img: cut3, durationSec: 6, desc: '두 사람이 마주 앉은 미디엄 투샷, 침묵이 흐른다', dialogue: '…할 말이 있어.', sound: '시계 초침', currentVersionId: 'v3', versions: [{ id: 'v1', label: 'v1', img: cut1 }, { id: 'v2', label: 'v2', img: cut2 }, { id: 'v3', label: 'v3', img: cut3 }] },
    { id: 4, img: cut4, durationSec: 4, desc: '주인공 클로즈업, 결심한 표정으로 입을 연다', dialogue: '나, 떠나기로 했어.', sound: '—', currentVersionId: 'v3', versions: [{ id: 'v1', label: 'v1', img: cut2 }, { id: 'v2', label: 'v2', img: cut3 }, { id: 'v3', label: 'v3', img: cut4 }] },
    { id: 5, img: cut5, durationSec: 5, desc: '상대의 반응 클로즈업, 놀란 눈빛', dialogue: '뭐라고?', sound: '의자 끄는 소리', currentVersionId: 'v3', versions: [{ id: 'v1', label: 'v1', img: cut3 }, { id: 'v2', label: 'v2', img: cut4 }, { id: 'v3', label: 'v3', img: cut5 }] },
    { id: 6, img: cut6, durationSec: 6, desc: '창밖으로 시선을 돌리는 두 사람, 와이드 샷', dialogue: '—', sound: '바람 소리', currentVersionId: 'v3', versions: [{ id: 'v1', label: 'v1', img: cut4 }, { id: 'v2', label: 'v2', img: cut5 }, { id: 'v3', label: 'v3', img: cut6 }] },
  ])
  const selectedId = ref(1)
  // cuts는 초기 6개이고 마지막 컷 삭제가 차단돼(delete-cut) 비지 않는다.
  const selectedCut = computed(() => cuts.value.find((c) => c.id === selectedId.value) ?? cuts.value[0]!)
  const selectedIndex = computed(() => cuts.value.findIndex((c) => c.id === selectedId.value))
  const cutLightboxIndex = ref<number | null>(null)
  const cutItems = computed(() => cuts.value.map((cut, i) => ({
    src: cut.img, label: `CUT ${i + 1}`, kind: '이미지', meta: cut.desc,
  })))

  // 편집 패널 (단계 3): 빠른 편집·리터치·재생성 확인
  const quickEdits = ['표정 더 밝게', '카메라 가까이', '배경 흐리게', '조명 따뜻하게']
  const retouch = ref('')
  const regenAsk = ref(false)
  const continuity = ref(true)
  // ③ 캔버스: 선택 컷 아래 빠른 수정(플로팅) + 오른쪽 블로킹 연계 패널
  const quickEditOpen = ref(true)
  const linkPanelOpen = ref(true)
  function selectCut(cut: { id: number }) {
    selectedId.value = cut.id
    quickEditOpen.value = true
    regenAsk.value = false
  }

  // 편집 명령창: 음성 받아쓰기가 명령창으로 들어와 "3번 컷 선택", "컷 추가", "컷 삭제"로 처리된다.
  function onVoiceCommand(text: string) {
    const cmd = parseVoiceCommand(text)
    if (!cmd) { toast('컷 명령을 말해 주세요. 예: 3번 컷 선택, 컷 추가, 컷 삭제'); return }
    if (cmd.type === 'select-cut') {
      const cut = cuts.value[cmd.index]
      if (cut) { selectCut(cut); toast(`${cmd.index + 1}번 컷을 선택했어요.`) }
      else toast('그 번호의 컷이 없어요.')
    } else if (cmd.type === 'add-cut') {
      const id = Math.max(0, ...cuts.value.map((c) => c.id)) + 1
      cuts.value.push({ id, img: cuts.value[cuts.value.length - 1]?.img ?? cut1, durationSec: 5, desc: '새 컷 설명을 적어 주세요', dialogue: '—', sound: '—', currentVersionId: 'v1', versions: [{ id: 'v1', label: 'v1', img: cuts.value[cuts.value.length - 1]?.img ?? cut1 }] })
      selectedId.value = id
      toast('컷을 추가했어요.')
    } else if (cmd.type === 'delete-cut') {
      if (cuts.value.length <= 1) { toast('마지막 컷은 삭제할 수 없어요.'); return }
      const i = cuts.value.findIndex((c) => c.id === selectedId.value)
      if (i >= 0) { cuts.value.splice(i, 1); const nextCut = cuts.value[Math.max(0, i - 1)]; if (nextCut) selectedId.value = nextCut.id; toast('선택한 컷을 삭제했어요.') }
    } else {
      toast('컷 명령을 말해 주세요. 예: 3번 컷 선택, 컷 추가, 컷 삭제')
    }
    markSaved()
  }

  // Blocking Board(42) 연동 상태 — 확정 뱃지·카메라·인물 위치 표시용
  const bbLink = useFlexBlockingLink()
  // 장면 패키지: 컷 길이 누적·총 길이. 보내기 검사: 길이 없음 차단, 범위 밖 경고 후 진행.
  const scenePackage = computed(() => buildScenePackage(cuts.value))
  const projectLink = useFlexBlockingProjectLink()
  const flexArrive = useFlexBlockingArrive()
  // 지금 컷 목록을 Blocking과 공유 — 보낸 뒤 순서·길이·개수가 바뀌면 Blocking에 다시 반영이 나온다
  const currentCuts = useFlexCurrentCuts()
  watch(() => scenePackage.value.items.map((it) => ({ id: it.cutId, sec: it.durationSec ?? 0 })), (v) => { currentCuts.value = v }, { immediate: true, deep: true })
  function sendToBlocking(event: Event | undefined) {
    const check = validateScenePackage(scenePackage.value, parseInt(scene.value.shotLength, 10))
    if (check.errors.length) {
      event?.preventDefault()
      check.errors.forEach((m) => toast.error(m))
      return
    }
    check.warnings.forEach((m) => toast.warning(m))
    const i = cuts.value.findIndex((c) => c.id === selectedId.value)
    const cutToSend = cuts.value[i]
    if (cutToSend) sendCutToBlocking(bbLink.value, cutToSend, i + 1)
    // 프로젝트 1:1 연결 저장
    projectLink.value = { flexProjectId: 'flex-cafe-scene', blockingProjectId: 'blocking-cafe-scene', linkedAt: new Date().toISOString(), flexProjectName: projectName.value, cuts: scenePackage.value.items.map((it) => ({ id: it.cutId, sec: it.durationSec ?? 0 })) }
    saveFlexBlockingProjectLink(projectLink.value)
    flexArrive.value = true
  }

  // ── AI 실행·검사·생성 실패 (UI1219-P0-01) ─────────────────────
  // 생성 실패 카드: 운영에서는 서버 생성 상태(실패 이유·크레딧 복구)를 그대로 받는다. 목업은 CUT 4 검수 거절.
  const previewDone = ref(false)
  const genFail = ref<{ cutId: number, reason: 'external' | 'input' | 'policy', credit: 'none' | 'restoring' | 'restored' } | null>({ cutId: 4, reason: 'policy', credit: 'restored' })
  const genFailIndex = computed(() => (genFail.value ? cuts.value.findIndex((c) => c.id === genFail.value!.cutId) : -1))
  // 프롬프트·시간·공간 검사 결과 (시간은 장면 패키지 실제 계산, 프롬프트·공간은 목업)
  const checkOpen = ref(false)
  const checks = computed(() => {
    const pkg = scenePackage.value
    const timeOk = !pkg.missingLengthIds.length && pkg.totalSec >= 4 && pkg.totalSec <= 30
    const promptOk = !genFail.value || genFail.value.reason !== 'policy'
    return [
      { key: 'prompt', label: '프롬프트 검사', ok: promptOk, detail: promptOk ? '검수에 걸릴 표현이 없어요' : `CUT ${genFailIndex.value + 1}에 검수에 걸릴 수 있는 표현이 있어요` },
      { key: 'time', label: '시간 검사', ok: timeOk, detail: timeOk ? `장면 총 ${pkg.totalSec}초로 권장 범위 안이에요` : pkg.missingLengthIds.length ? '길이가 비어 있는 컷이 있어요' : '장면 길이는 4~30초를 권장해요' },
      { key: 'space', label: '공간 검사', ok: true, detail: '컷 그림의 인물 위치가 배경 시트와 맞아요' },
    ]
  })

  // ── 클릭 위임: 화면당 @click 1개, data-act/data-arg 로 분기 ─────────
  const mockToast: Record<string, string> = {
    'image-gen': '이미지를 생성해요 · 새 그림은 장당 별도예요 (목업)',
    'sheet-download': '시트를 다운로드해요 (목업)',
    'all-download': '전체 CUT을 다운로드해요 (목업)',
    'prompt-fix': '프롬프트를 자동 보정했어요 (목업)',
    'upload-cut': 'CUT 이미지를 업로드해요 (목업)',
    'download-cut': 'CUT 이미지를 다운로드해요 (목업)',
    'face-upload': '얼굴 원본을 업로드해요 (목업)',
    'bg-upload': '배경 이미지를 업로드해요 (목업)',
    'clear-sheet': '시트를 비워요 (목업)',
    'save-project': '프로젝트를 저장했어요 (목업)',
    'add-reference': '참조 자산을 추가해요 (목업)',
    'direction-draft': '연출안을 만들어요 · AI 처음 실행 ✦ 100 (목업)',
    'mood-image': '분위기 그림을 만들어요 · 새 그림은 장당 별도예요 (목업)',
  }
  function onFlexClick(event: MouseEvent) {
    const el = (event.target as HTMLElement).closest<HTMLElement>('[data-act]')
    if (!el) return
    const act = el.dataset.act ?? ''
    const arg = el.dataset.arg ?? ''
    if (mockToast[act]) { toast(mockToast[act]); markSaved(); return }
    switch (act) {
      case 'open-project': {
        const p = projects.value.find((x) => x.id === Number(arg))
        if (p) projectName.value = p.name
        screen.value = 'workspace'
        break
      }
      case 'new-project': {
        const id = Math.max(0, ...projects.value.map((p) => p.id)) + 1
        projects.value.unshift({ id, name: '새 스토리보드 프로젝트', genre: '드라마', thumb: cut1, cuts: 0, updatedLabel: '방금 전', rank: Math.max(0, ...projects.value.map((p) => p.rank)) + 1 })
        projectName.value = '새 스토리보드 프로젝트'
        screen.value = 'workspace'
        toast('새 프로젝트를 만들었어요 (목업)')
        break
      }
      case 'delete-project':
        projects.value = projects.value.filter((p) => p.id !== Number(arg))
        toast('프로젝트를 삭제했어요 (목업)')
        break
      case 'back-list':
        screen.value = 'list'
        break
      case 'clear-search':
        searchQuery.value = ''
        genreFilter.value = '전체 장르'
        projectPageState.value = 1
        break
      case 'page-prev':
        projectPageState.value = Math.max(1, projectPage.value - 1)
        break
      case 'page-next':
        projectPageState.value = Math.min(totalPages.value, projectPage.value + 1)
        break
      case 'page':
        projectPageState.value = Math.min(totalPages.value, Math.max(1, Number(arg) || 1))
        break
      case 'scene-select':
        activeSceneId.value = Number(arg)
        break
      case 'scene-add': {
        const id = Math.max(0, ...scenes.value.map((s) => s.id)) + 1
        scenes.value.push({ id, name: `장면 ${id}`, genre: '드라마', tone: '따뜻한', panelCount: 6, shotLength: '5초', promptMode: 'auto', scenario: '' })
        activeSceneId.value = id
        markSaved()
        break
      }
      case 'scene-delete':
        if (scenes.value.length <= 1) { toast('마지막 Scene은 삭제할 수 없어요.'); break }
        scenes.value = scenes.value.filter((s) => s.id !== activeSceneId.value)
        activeSceneId.value = scenes.value[0]?.id ?? activeSceneId.value
        markSaved()
        break
      case 'panel-minus':
        scene.value.panelCount = Math.max(1, scene.value.panelCount - 1)
        markSaved()
        break
      case 'panel-plus':
        scene.value.panelCount = Math.min(36, scene.value.panelCount + 1) // 패널 수 최대 36개 (Cha 2026-12-17)
        markSaved()
        break
      case 'ref-open':
        refLightboxIndex.value = Number(arg)
        break
      case 'cast-add': {
        const name = castForm.value.name.trim() || '새 인물'
        refChips.value.push({ id: Math.max(0, ...refChips.value.map((c) => c.id)) + 1, text: `캐스트 · ${name}`, label: name, kind: '인물', type: '캐스트', img: cut3 })
        castForm.value = { name: '', role: '', look: '', pose: '', face: '' }
        toast(`등장인물 ${name}을(를) 참조에 추가했어요 (목업)`)
        markSaved()
        break
      }
      case 'bg-add': {
        const name = bgForm.value.desc.trim() || '새 배경'
        refChips.value.push({ id: Math.max(0, ...refChips.value.map((c) => c.id)) + 1, text: `배경 · ${name}`, label: name, kind: '배경', type: '배경', img: cut5 })
        bgForm.value = { desc: '' }
        toast(`배경 ${name}을(를) 참조에 추가했어요 (목업)`)
        markSaved()
        break
      }
      case 'preview-gen':
        // 텍스트 프리뷰 생성(목업) → 다음 단계 버튼이 나온다. 다시 만들 때는 ✦ 50
        toast(previewDone.value ? '텍스트 프리뷰를 다시 생성했어요 · ✦ 50 (목업)' : '텍스트 프리뷰를 생성했어요 · ✦ 100 (목업)')
        previewDone.value = true
        markSaved()
        break
      case 'go-panels':
        step.value = 3
        break
      case 'edit-cut':
        selectedId.value = Number(arg)
        quickEditOpen.value = true
        step.value = 3
        break
      case 'quick-close':
        quickEditOpen.value = false
        regenAsk.value = false
        break
      case 'quick-expand':
        cutLightboxIndex.value = selectedIndex.value
        break
      case 'version-select': {
        const version = selectedCut.value.versions.find((v) => v.id === arg)
        if (version) {
          selectedCut.value.currentVersionId = version.id
          selectedCut.value.img = version.img
          toast(`CUT ${selectedIndex.value + 1} ${version.label} 버전을 선택했어요 (목업)`)
          markSaved()
        }
        break
      }
      case 'link-toggle':
        linkPanelOpen.value = !linkPanelOpen.value
        break
      case 'link-close':
        linkPanelOpen.value = false
        break
      case 'quick-edit':
        retouch.value = arg
        break
      case 'regen-ask':
        regenAsk.value = true
        break
      case 'regen-cancel':
        regenAsk.value = false
        break
      case 'regen-confirm': {
        regenAsk.value = false
        const nextNo = selectedCut.value.versions.length + 1
        selectedCut.value.versions.push({ id: `v${nextNo}`, label: `v${nextNo}`, img: selectedCut.value.img })
        selectedCut.value.currentVersionId = `v${nextNo}`
        toast(`CUT ${selectedIndex.value + 1}을(를) 다시 생성해요 · ✦ 50 (목업)`)
        markSaved()
        break
      }
      case 'continuity':
        continuity.value = !continuity.value
        break
      case 'blocking':
        sendToBlocking(event)
        break
      case 'flex-check':
        checkOpen.value = !checkOpen.value
        break
      case 'soften-resend':
        genFail.value = null
        toast('표현을 순화해 다시 보냈어요 (목업)')
        markSaved()
        break
      case 'fail-edit': {
        const cut = cuts.value.find((c) => c.id === genFail.value?.cutId)
        if (cut) selectCut(cut)
        break
      }
      default:
        break
    }
  }
  // 카드(role=button) 키보드 열기 — 입력 요소에서는 동작하지 않는다.
  function onFlexKey(event: KeyboardEvent) {
    if (event.key !== 'Enter' && event.key !== ' ') return
    const target = event.target as HTMLElement
    if (/INPUT|TEXTAREA|SELECT|BUTTON/.test(target.tagName)) return
    if (target.closest('[data-act]')) {
      event.preventDefault()
      onFlexClick(event as unknown as MouseEvent)
    }
  }

  return {
    previewDone,
    // 목록
    screen, loading, projects, filteredProjects, pagedProjects, projectPage, totalPages, pageNumbers, searchQuery, sortMode, genreFilter,
    sortOptions, genreFilterOptions,
    // 워크스페이스 툴바·단계
    projectName, saveState, imageModel, imageModelOptions, textModel, textModelOptions,
    viewMode, viewModeOptions, step, stepOptions, stepModel,
    // Scene 설정
    scenes, activeSceneId, scene, genreOptions, toneOptions, shotLengthOptions,
    promptModeOptions, promptModeDesc,
    // 참조 자산
    refChips, refItems, refLightboxIndex, refReorder, castForm, bgForm,
    // CUT·편집 패널
    cuts, selectedId, selectedCut, selectedIndex, cutItems, cutLightboxIndex,
    quickEdits, retouch, regenAsk, continuity, quickEditOpen, linkPanelOpen, selectCut,
    // 기존 동작 유지
    onVoiceCommand, bbLink, scenePackage, projectLink,
    // AI 실행·검사·생성 실패
    genFail, genFailIndex, checkOpen, checks,
    // 위임 핸들러
    onFlexClick, onFlexKey,
  }
}
