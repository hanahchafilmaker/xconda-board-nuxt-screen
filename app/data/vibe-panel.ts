// VibePanel 상수 — VibePanel.vue에서 분리 (2026-12-13 고도화 ①).
export const QUOTE_CREDIT = 736 // Seedance 2.5 720p 초당 92cr × 8초 (정책 단가)
export const QUOTE_TTL = 600 // 견적 유효 10분 (결정 68)
export const MODEL_OPTIONS = ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1']
export const COMMANDS = [
  { id: 'video', label: '영상 만들기', desc: '8초 영상 계획과 견적을 받아요' },
  { id: 'storyboard', label: '스토리보드 만들기', desc: '컷 3개로 나눠 구도를 잡아요' },
  { id: 'question', label: '질문하기', desc: '크레딧 차감 없이 답해요' },
  { id: 'reference', label: '레퍼런스 첨부', desc: '라이브러리에서 에셋을 가져와요' },
]
export const CREATE_EXAMPLES = ['이 장면으로 8초 영상 만들어줘', '컷 3개로 나눠 스토리보드 만들어줘']
export const QUESTION_EXAMPLES = ['Seedance 2.5로 10초 만들면 크레딧 얼마예요?', '실패하면 크레딧은 어떻게 돼요?']
