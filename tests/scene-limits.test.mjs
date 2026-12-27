// 장면 프롬프트의 장소 변경·5분 초과 검사(app/data/scene-limits.ts)와 영상 레퍼런스 길이 단위 테스트.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { withReference } from '../app/data/model-split.ts'
import { findPlaceChange, sceneSeconds } from '../app/data/scene-limits.ts'

const scene = (room, line) => `장면: ${room}\n인물: 현우\n0-4초: 현우가 서 있다\n4-8초: ${line}`

test('앞 장소와 다를 때만 장소 이동이다', () => {
  for (const line of ['현우가 카페로 걸어간다', '현우가 카페에 들어선다', '현우가 카페에 도착한다', '다음 날, 카페. 현우가 앉아 있다']) {
    const hit = findPlaceChange(scene('사무실', line))
    assert.deepEqual([hit?.from, hit?.to, hit?.atSec], ['사무실', '카페', 4], line)
    assert.equal(findPlaceChange(scene('카페', line)), null, line)
  }
})
test('장소로 가지 않는 문장은 막지 않는다', () => {
  for (const line of ['현우가 창가로 걸어간다', '현우가 카페에서 온 전화를 받는다', '현우: "카페로 간다"', '현우가 카페로 가려고 한다'])
    assert.equal(findPlaceChange(scene('사무실', line)), null, line)
  assert.equal(findPlaceChange(''), null)
})
test('나눌 줄의 위치를 알려 준다', () => {
  const text = scene('사무실', '현우가 카페로 이동한다')
  const hit = findPlaceChange(text)
  assert.equal(text.slice(hit.start, hit.end), '4-8초: 현우가 카페로 이동한다')
})
test('전체 길이를 읽는다', () => assert.equal(sceneSeconds('0-10초: 가\n10초~301초: 나'), 301))
test('레퍼런스 길이는 모델 최대 길이보다 길어지지 않고, 0은 제한이 없다', () => {
  assert.deepEqual([withReference(30, 10), withReference(30, 60), withReference(30, 0), withReference(0, 10)], [10, 30, 30, 0])
})
