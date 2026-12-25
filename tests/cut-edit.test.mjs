// 컷 편집 규칙(app/data/cut-edit.ts) 단위 테스트.
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { cutLength, parseCutCommand, planCuts, totalLength, trimByMemo } from '../app/data/cut-edit.ts'

const cut = (over = {}) => ({ id: 1, name: '컷', thumb: 'a', src: 5, start: 0, end: 5, todo: 'keep', memo: '', sound: true, take: 1, blank: false, ...over })
const opts = { price: s => s * 41, buffer: 2, firstFrame: 0, answer: '', thumbFor: () => 'new' }

describe('planCuts', () => {
  test('그대로 두기·빈 메모는 고를 수 없고 크레딧이 없다', () => {
    const [keep, empty] = planCuts([cut(), cut({ todo: 'memo', memo: ' ' })], opts)
    for (const i of [keep, empty]) assert.deepEqual([i.kind, i.picked, i.credits, i.after], ['keep', false, 0, null])
  })
  test('줄이기는 0크레딧, 구간만 바뀐다', () => {
    const [i] = planCuts([cut({ todo: 'trim', memo: '뒤 1초만 줄여 주세요' })], opts)
    assert.deepEqual([i.kind, i.credits, i.after.start, i.after.end], ['trim', 0, 0, 4])
  })
  test('다시 만들기는 여유 구간을 포함한 생성 길이로 계산한다', () => {
    const [i] = planCuts([cut({ todo: 'redo' })], opts)
    assert.deepEqual([i.credits, i.after.take, i.after.thumb], [7 * 41, 2, 'a'])
  })
  test('빈 컷은 최소 4초, 첫 프레임 비용을 더하고 쓸 길이는 지킨다', () => {
    const [i] = planCuts([cut({ blank: true, src: 3, end: 3, todo: 'make' })], { ...opts, firstFrame: 13 })
    assert.deepEqual([i.credits, i.after.src, cutLength(i.after), i.after.blank, i.after.thumb], [6 * 41 + 13, 4, 3, false, 'new'])
  })
  test('원본 카드는 바꾸지 않는다', () => {
    const source = cut({ todo: 'trim' })
    planCuts([source], opts)
    assert.equal(source.end, 5)
  })
})

test('trimByMemo: 목표 길이·앞뒤·최소 길이', () => {
  assert.deepEqual(trimByMemo(cut({ memo: '3초로 줄여' })), { side: 'back', seconds: 2 })
  assert.deepEqual(trimByMemo(cut({ memo: '앞 0.5초 빼기' })), { side: 'front', seconds: 0.5 })
  assert.equal(trimByMemo(cut({ memo: '9초 줄여' })).seconds, 4.5)
})

test('totalLength는 쓸 구간만 더한다', () => {
  assert.equal(totalLength([cut({ start: 0.5, end: 4 }), cut({ end: 0.7 })]), 4.2)
})

describe('parseCutCommand', () => {
  const p = (t, sel = 1) => parseCutCommand(t, 6, sel)
  test('순서·길이', () => {
    assert.deepEqual(p('3번 컷 앞으로'), { type: 'move', index: 2, dir: -1 })
    assert.deepEqual(p('뒤로 옮겨 줘'), { type: 'move', index: 1, dir: 1 })
    assert.deepEqual(p('3번 컷 짧게'), { type: 'length', index: 2, delta: -1 })
    assert.deepEqual(p('3번 컷 2초 늘려 줘'), { type: 'length', index: 2, delta: 2 })
    assert.deepEqual(p('3번 컷 3초로 줄여 줘'), { type: 'length', index: 2, target: 3 })
  })
  test('재생성은 남은 말을 메모로 남긴다', () => {
    assert.deepEqual(p('5번 컷 재생성'), { type: 'redo', index: 4, memo: '' })
    assert.deepEqual(p('5번 컷 더 밝게 다시 만들어 줘'), { type: 'redo', index: 4, memo: '더 밝게' })
  })
  test('연출 지시는 순서 이동으로 오해하지 않는다', () => {
    assert.deepEqual(p('2번 컷 카메라가 뒤로 빠지게'), { type: 'memo', index: 1, memo: '카메라가 뒤로 빠지게' })
  })
  test('없는 컷·고른 컷 없음·승인', () => {
    assert.deepEqual(p('99번 컷 짧게'), { type: 'missing' })
    assert.deepEqual(p('짧게', -1), { type: 'missing' })
    assert.deepEqual(p('승인할게요'), { type: 'approve' })
  })
})
