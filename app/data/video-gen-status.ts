// 영상 생성 상태 화면(34·35·36·38·39·40) 문구·CTA·크레딧 표시 설정.
// VideoGenScreen(pc·ta)과 VideoGenMobileScreen(mo)이 공유한다.
import { PERSONAL_CREDIT_LABEL } from '~/data/wallet'

const STATUS_CFG: Record<string, any> = {
  waiting: {
    selfHref: { pc: '#screen-34', ta: '#screen-ta-34' },
    creditLabel: PERSONAL_CREDIT_LABEL,
    ctaLabel: '생성 대기 중',
    ctaHref: { pc: '#screen-35', ta: '#screen-ta-34', mo: '#mo-18' },
    ctaVariant: 'outline',
    chipLabel: '대기 중',
    chipActive: false,
    heading: '영상 생성 요청을 받았어요',
    desc: '순서가 되면 자동으로 시작해요.',
    pcDescClass: 'mt-2 text-(length:--x-text-2xl) text-(--x-text)',
  },
  generating: {
    selfHref: { pc: '#screen-35', ta: '#screen-ta-35' },
    creditLabel: PERSONAL_CREDIT_LABEL,
    ctaLabel: '영상 생성 중',
    ctaHref: { pc: '#screen-39', ta: '#screen-ta-35', mo: '#mo-18' },
    ctaVariant: 'outline',
    chipLabel: '생성 중',
    chipActive: true,
    heading: '영상을 만들고 있어요',
    desc: '생성이 끝나면 이 자리에 미리보기가 표시돼요.',
    pcDescClass: 'mt-2 text-(length:--x-text-xl) text-(--x-text)',
  },
  'credit-short': {
    selfHref: { pc: '#screen-36', ta: '#screen-ta-36' },
    creditLabel: '✦ 1,200',
    ctaLabel: '초안 만들기',
    ctaHref: { pc: '#screen-35', ta: '#screen-ta-35', mo: '#mo-35' },
    ctaVariant: { pc: 'outline', ta: 'outline', mo: 'primary' },
  },
  'delete-confirm': {
    selfHref: { pc: '#screen-38', ta: '#screen-ta-38' },
    creditLabel: PERSONAL_CREDIT_LABEL,
    ctaLabel: '초안 만들기',
    ctaHref: { pc: '#screen-35', ta: '#screen-ta-35', mo: '#mo-35' },
    ctaVariant: { pc: 'outline', ta: 'outline', mo: 'primary' },
    deleteAs: 'button',
    deleteHref: undefined,
  },
  completed: {
    selfHref: { pc: '#screen-39', ta: '#screen-ta-39' },
    creditLabel: PERSONAL_CREDIT_LABEL,
    ctaLabel: '같은 설정으로 다시 만들기',
    ctaHref: { pc: '#screen-35', ta: '#screen-ta-35' },
    ctaVariant: 'outline',
    deleteAs: 'a',
    deleteHref: { pc: '#screen-38', ta: '#screen-ta-38' },
  },
  deleted: {
    selfHref: { pc: '#screen-40', ta: '#screen-ta-40' },
    creditLabel: PERSONAL_CREDIT_LABEL,
    ctaLabel: '새 영상 시작',
    ctaHref: { pc: '#screen-13', ta: '#screen-ta-13', mo: '#mo-13' },
    ctaVariant: 'primary',
  },
}
const CTA_CLASS: Record<string, any> = {
  pc: {
    waiting: 'bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] h-10 w-full whitespace-nowrap',
    generating: 'bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] h-10 w-full whitespace-nowrap',
    draft: 'bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] h-10 w-full whitespace-nowrap',
    deleted: 'h-10 w-full whitespace-nowrap',
  },
  ta: {
    waiting: 'h-9 bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap',
    generating: 'h-9 bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap',
    draft: 'h-11 bg-white/[0.03] font-normal text-(--x-text) hover:bg-white/[0.06] whitespace-nowrap',
    deleted: 'h-11 whitespace-nowrap',
  },
  mo: {
    waiting: 'mb-6 mt-4 h-11 w-full justify-center whitespace-nowrap border border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand) hover:bg-(--x-brand)/20 hover:text-(--x-brand)',
    generating: 'mb-6 mt-4 h-11 w-full justify-center whitespace-nowrap border border-(--x-brand) bg-(--x-brand)/10 font-bold text-(--x-brand) hover:bg-(--x-brand)/20 hover:text-(--x-brand)',
    draft: 'mb-6 mt-4 h-11 w-full justify-center whitespace-nowrap font-bold',
    deleted: 'mb-6 mt-4 h-11 w-full justify-center whitespace-nowrap font-bold',
  },
}
const CHIP_CLASS: Record<string, any> = {
  pc: { waiting: 'shrink-0 px-2.5 py-1 text-(length:--x-text-xs) bg-white/[0.03] text-(--x-text-3)', generating: 'shrink-0 px-2.5 py-1 text-(length:--x-text-xs) border-(--x-brand)/50 bg-(--x-brand)/10 text-(--x-brand)' },
  ta: { waiting: 'shrink-0 px-2.5 py-1 text-(length:--x-text-xs) bg-white/[0.03] text-(--x-text-3)', generating: 'shrink-0 px-2.5 py-1 text-(length:--x-text-xs) border-(--x-brand)/50 bg-(--x-brand)/10 text-(--x-brand)' },
  mo: { waiting: 'shrink-0 border-(--x-brand) px-2.5 py-1 text-(length:--x-text-xs) font-medium text-(--x-brand)', generating: 'shrink-0 border-(--x-brand) px-2.5 py-1 text-(length:--x-text-xs) font-medium' },
}

export function videoGenCfg(device: string, state: string) {
  const c = STATUS_CFG[state] ?? {}
  const pick = (v: any) => (v && typeof v === 'object' ? v[device] : v)
  const ctaKey = state === 'waiting' || state === 'generating' || state === 'deleted' ? state : 'draft'
  return {
    ...c,
    selfHref: pick(c.selfHref),
    ctaHref: pick(c.ctaHref),
    ctaVariant: pick(c.ctaVariant),
    ctaClass: CTA_CLASS[device]?.[ctaKey],
    chipClass: CHIP_CLASS[device]?.[state],
    deleteHref: pick(c.deleteHref),
  }
}
