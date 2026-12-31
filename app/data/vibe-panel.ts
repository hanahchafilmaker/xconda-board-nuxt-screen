// VibePanel 상수 — VibePanel.vue에서 분리 (2026-12-13 고도화 ①).
// 견적 청구 기준 (Cha 결정 2026-12-17 "손해안가게"): 결과 길이가 아니라
// 여유 구간을 포함한 실제 생성 길이로 청구한다. 견적 화면에 두 길이를 함께 표기한다.
export const QUOTE_RESULT_SECONDS = 8 // 결과 길이
export const QUOTE_BUFFER_SECONDS = 2 // 여유 구간
export const QUOTE_GENERATION_SECONDS = QUOTE_RESULT_SECONDS + QUOTE_BUFFER_SECONDS // 실제 생성 길이(청구 기준)
export const QUOTE_CREDIT = 92 * QUOTE_GENERATION_SECONDS // Seedance 2.5 720p 초당 92cr × 실제 생성 길이
export const QUOTE_TTL = 600 // 견적 유효 10분 (결정 68)
export const MODEL_OPTIONS = ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1']
export const COMMANDS = [
  { id: 'video', label: '영상 만들기', desc: '레퍼런스부터 정하고 프롬프트와 견적을 받아요' },
  { id: 'storyboard', label: '스토리보드 만들기', desc: '컷 3개로 나눠 구도를 잡아요' },
  { id: 'prompt', label: '프롬프트 쓰기', desc: '레퍼런스를 확정하고 스킬 규칙대로 써요' },
  { id: 'question', label: '질문하기', desc: '크레딧 차감 없이 답해요' },
  { id: 'reference', label: '레퍼런스 첨부', desc: '라이브러리에서 에셋을 가져와요' },
]
export const CREATE_EXAMPLES: [string, string, string] = ['이 장면으로 8초 영상 만들어줘', '컷 3개로 나눠 스토리보드 만들어줘', '이 장면으로 프롬프트 써줘']
export const QUESTION_EXAMPLES: [string, string] = ['Seedance 2.5로 10초 만들면 크레딧 얼마예요?', '실패하면 크레딧은 어떻게 돼요?']

// 프롬프트 작성 스킬 규칙 (Blocking to Seedance 스킬 기준 표시용)
export const PROMPT_BLOCKS = ['씬 컨텍스트', '인물·의상 고정', '카메라 화각', '움직임', '대사', '상태 유지']
export const SKILL_RULES = [
  '블록 구조로 나눠 작성해요',
  '레퍼런스는 @Image·@Video 태그로 참조해요',
  '카메라 화각을 단계로 지정해요',
  '대사는 1초당 4음절로 맞춰요',
  '클로즈업에서는 손동작을 넣지 않아요',
  '의상·소품·조명은 상태 유지로 고정해요',
]

// 확장 패널 제작 요청 예시 (2026-12-31 서비스 UI 반영)
export const EXTENSION_EXAMPLES: [string, string] = [
  '참조로 광고 첫 컷 만들어줘. 화면의 참조로 광고 장면, 5초, 16:9, 480p',
  '카메라가 따라가는 세로 영상 만들어줘. 비 오는 밤거리 장면, 5초, 9:16',
]
