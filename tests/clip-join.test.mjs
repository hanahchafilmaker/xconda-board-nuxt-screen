// 나눠 만든 영상 잇기 화면의 계산(app/data/clip-join.ts) 단위 테스트.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { moveClipUp, planClips } from '../app/data/clip-join.ts'

const parts = [{ sec: 10, midCut: false }, { sec: 8, midCut: false }, { sec: 9.5, midCut: false }]

test('파일 이름의 숫자 순서로 놓고 계획의 겹침과 길이를 채운다', () => {
  const { clips, matched } = planClips(['part10.mp4', 'part2.mp4', 'part1.mp4'], parts, 10)
  assert.equal(matched, true)
  assert.deepEqual(clips, [
    { name: 'part1.mp4', overlapSec: 0, wantSec: 10 },
    { name: 'part2.mp4', overlapSec: 1, wantSec: 8 },
    { name: 'part10.mp4', overlapSec: 0.5, wantSec: 9.5 },
  ])
})
test('파일 수가 계획과 다르면 자르지 않는 값으로 둔다', () => {
  const { clips, matched } = planClips(['a.mp4', 'b.mp4'], parts, 10)
  assert.equal(matched, false)
  assert.deepEqual(clips.map(c => [c.overlapSec, c.wantSec]), [[0, ''], [0, '']])
})
test('순서를 바꾸면 파일만 바뀌고 자리의 겹침과 길이는 그대로다', () => {
  const { clips } = planClips(['a', 'b', 'c'], parts, 10)
  const moved = moveClipUp(clips, 1)
  assert.deepEqual(moved.map(c => c.name), ['b', 'a', 'c'])
  assert.deepEqual(moved.map(c => c.wantSec), [10, 8, 9.5])
  assert.deepEqual(moveClipUp(clips, 0), clips)
})
