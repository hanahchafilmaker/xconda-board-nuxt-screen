// 장면 프롬프트 검사 — 파트 하나에는 장소 하나, 5분을 넘으면 경고 (블로킹보드 레포 PR #676과 같은 규칙, 2026-12-27).
// 정본은 xconda-board의 js/prompt/beat-info.js. 여기는 화면 확인용이라 자주 쓰는 장소만 읽는다.
export const SCENE_MAX_SEC = 300

const PLACES = ['지하 주차장', '회의실', '사무실', '오피스', '주차장', '화장실', '편의점', '레스토랑', '엘리베이터', '카페', '거실', '침실', '주방', '복도', '교실', '병원', '병실', '식당', '옥상', '골목', '공원', '로비', '은행', '학교', '숲']
const SAME: Record<string, string> = { 오피스: '사무실' }
const PLACE = `(${PLACES.join('|')})`
const GO = '(?:이동(?:한|하|했|합|해)|향한다|향했|옮긴다|옮겨|(?:(?:걸어|뛰어|달려|돌아|들어|건너)\\s*)?(?:간다|갔|갑니다|가서|가고|온다|왔|옵니다|와서)|들어선|들어서)'
const ARRIVE = '(?:도착|들어선|들어서|들어\\s*(?:간다|갔|갑니다|가서|온다|왔|와서))'
const MOVE = new RegExp(`${PLACE}(?:\\s*(?:안쪽|안|내부))?(?:(?:으로|로)\\s*${GO}|에\\s*${ARRIVE})`)
const HEADING = new RegExp(`(?:^|[.。]\\s*)(?:(?:다음|이튿|같은)\\s*날\\s*,?\\s*)?(?:새벽|아침|낮|오후|저녁|밤)?\\s*,?\\s*${PLACE}\\s*(?:[.。]|$)`)
const TIME = /^\s*\[?(\d+(?:\.\d+)?)\s*(?:s|초)?\s*(?:to|[-~–—])\s*(\d+(?:\.\d+)?)\s*(?:s|초)\]?\s*[:：—–-]*\s*/

export interface PlaceChange { from: string, to: string, atSec: number, start: number, end: number }
const same = (name: string) => SAME[name] || name

/** 앞 장소와 다른 장소로 넘어가는 첫 줄. 없으면 null. start·end는 원문에서 그 줄의 위치다 */
export function findPlaceChange(text: string): PlaceChange | null {
  let current = ''
  let offset = 0
  for (const line of String(text || '').split('\n')) {
    const start = offset
    offset += line.length + 1
    const time = line.match(TIME)
    if (!time) {
      const head = line.match(new RegExp(`^\\s*(?:장면|장소|SCENE)\\s*\\d*\\s*[:：].*?${PLACE}`, 'i'))
      if (head) current = same(head[1]!)
      continue
    }
    const body = line.slice(time[0].length).replace(/["“「『][^"”」』]*["”」』]/g, '') // 대사 속 장소는 이동이 아니다
    const hit = body.match(HEADING) || body.match(MOVE)
    if (hit) {
      const to = same(hit[1]!)
      if (current && to !== current) return { from: current, to, atSec: Number(time[1]), start, end: start + line.length }
      current = to
    }
    else if (!current) {
      const here = body.match(new RegExp(`${PLACE}에(?:서|\\s)`))
      if (here) current = same(here[1]!)
    }
  }
  return null
}

/** 시간이 적힌 줄 가운데 가장 늦은 끝(초) */
export function sceneSeconds(text: string): number {
  return Math.max(0, ...String(text || '').split('\n').map(l => Number(l.match(TIME)?.[2]) || 0))
}
