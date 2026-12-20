// Q&A 정본. 내용은 qna.json에 있고, 배포 때 노션 Q&A 데이터베이스에서
// 다시 받아 덮어쓴다(scripts/sync-notion-qna.mjs). 노션에 접근할 수 없으면
// 저장소에 있는 qna.json 그대로 빌드한다.
import items from './qna.json'

export interface QnaItem { q: string, a: string }
export const QNA_ITEMS: QnaItem[] = items
