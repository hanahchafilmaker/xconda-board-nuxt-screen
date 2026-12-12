// 음성 편집 명령 파서: 받아쓰기 문장에서 편집 명령을 골라낸다.
// 명령이 아니면 null을 돌려줘서 호출 쪽이 프롬프트 입력으로 처리한다.
// 접근성 목적: 손을 쓰기 어려운 사용자도 말로 입력·수정·실행·승인·중지할 수 있게 한다.

export type VoiceCommand =
  | { type: 'submit' } // 보내줘 / 실행해줘
  | { type: 'approve' } // 승인 / 차감해줘
  | { type: 'stop' } // 중지 / 멈춰
  | { type: 'cancel' } // 취소
  | { type: 'reset' } // 새 작업 / 처음부터
  | { type: 'clear' } // 지워줘 / 입력 지우기
  | { type: 'mode'; mode: 'question' | 'create' } // 질문 모드 / 제작 모드
  | { type: 'select-cut'; index: number } // 3번 컷 선택
  | { type: 'add-cut' } // 컷 추가
  | { type: 'delete-cut' } // 컷 삭제
  | { type: 'undo' } // 되돌려줘

const KOREAN_NUMBERS: Record<string, number> = {
  한: 1, 두: 2, 세: 3, 네: 4, 다섯: 5, 여섯: 6, 일곱: 7, 여덟: 8, 아홉: 9, 열: 10,
  일: 1, 이: 2, 삼: 3, 사: 4, 오: 5, 육: 6, 칠: 7, 팔: 8, 구: 9, 십: 10,
}

export function parseVoiceCommand(raw: string): VoiceCommand | null {
  const text = raw.trim().replace(/[.!?。]+$/, '')
  if (!text) return null
  const compact = text.replace(/\s+/g, '')

  const cutMatch = compact.match(/(\d+|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열|일|이|삼|사|오|육|칠|팔|구|십)번?컷(선택|골라|열어|보여)/)
  if (cutMatch) {
    const n = /^\d+$/.test(cutMatch[1]!) ? parseInt(cutMatch[1]!, 10) : KOREAN_NUMBERS[cutMatch[1]!]
    if (n && n >= 1) return { type: 'select-cut', index: n - 1 }
  }
  if (/컷(을|를)?(추가|넣어|만들어)/.test(compact)) return { type: 'add-cut' }
  if (/컷(을|를)?(삭제|지워|없애)/.test(compact)) return { type: 'delete-cut' }
  if (/(질문|물어보기)모드/.test(compact)) return { type: 'mode', mode: 'question' }
  if (/(제작|만들기)모드/.test(compact)) return { type: 'mode', mode: 'create' }
  if (/^(승인|승인해줘|승인할게|차감해줘|결제해줘|진행해줘)$/.test(compact)) return { type: 'approve' }
  if (/^(중지|멈춰|멈춰줘|그만|스톱)$/.test(compact)) return { type: 'stop' }
  if (/^(취소|취소해줘|견적취소)$/.test(compact)) return { type: 'cancel' }
  if (/^(새작업|처음부터|리셋|초기화해줘)$/.test(compact)) return { type: 'reset' }
  if (/^(지워줘|입력지워줘|다지워줘|비워줘)$/.test(compact)) return { type: 'clear' }
  if (/^(되돌려줘|실행취소|undo)$/i.test(compact)) return { type: 'undo' }
  if (/^(보내줘|전송해줘|실행해줘|생성해줘|만들어줘|시작해줘)$/.test(compact)) return { type: 'submit' }
  return null
}

export const VOICE_COMMAND_HELP = '말로 명령할 수 있어요: "보내줘", "승인", "중지", "취소", "새 작업", "지워줘", "질문 모드", "3번 컷 선택"'
