// 생성 목업 흐름 (UX-007·022·071): 비용 확인 → 생성 중 → 결과. 이미지·영상이 같은 순서로 간다.
// 실제 생성·차감은 하지 않으므로 확인 창과 알림에 미리보기라고 적는다.
import { toast } from 'vue-sonner'
import { useWallet } from '~/composables/useWallet'

export const MOCK_NOTE = '미리보기라 실제로 생성하거나 차감하지 않아요.'

interface Deps {
  t: (ko: string) => string
  screenN: () => number
  goTo: (n: number) => void
}
export function useGenerationMock({ t, screenN, goTo }: Deps) {
  const { isOrg } = useWallet()
  let busy = false

  function costText(credit?: string): string {
    return [
      credit ? `${t('이번 생성에')} ✦ ${credit} ${t('크레딧이 차감돼요.')}` : t('생성 전에 크레딧이 차감돼요.'),
      t(isOrg.value ? '조직 지갑에서 차감해요.' : '개인 지갑에서 차감해요.'),
      t('청구는 여유 구간을 포함한 실제 생성 길이 기준이에요. 결과 길이와 생성 길이는 견적에서 함께 보여 드려요.'),
      t('생성 실패 시 차감된 크레딧은 자동 복구됩니다.'),
      t(MOCK_NOTE),
    ].join(' ')
  }
  function generatingToast(startMsg: string, doneMsg: string, ms = 1400) {
    const description = t(MOCK_NOTE)
    const id = toast.loading(t(startMsg), { description })
    setTimeout(() => toast.success(t(doneMsg), { id, description }), ms)
  }
  /** 단계마다 화면을 옮기되, 그 사이 사용자가 다른 화면으로 가면 멈춘다 */
  function walk(steps: [number, number][], from: number) {
    const [step, ...rest] = steps
    if (!step) { busy = false; return }
    setTimeout(() => {
      if (screenN() !== from) { busy = false; return }
      goTo(step[0])
      walk(rest, step[0])
    }, step[1])
  }
  function startGeneration(kind: 'image' | 'video') {
    if (busy) return
    busy = true
    if (kind === 'image') { generatingToast('생성하고 있어요', '생성이 완료됐어요'); walk([[11, 1100]], screenN()); return }
    generatingToast('생성하고 있어요', '생성이 완료됐어요', 4600)
    walk([[34, 300], [35, 1800], [39, 2500]], screenN()) // 대기 → 생성 중 → 완료
  }
  return { costText, generatingToast, startGeneration }
}
