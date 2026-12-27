// 모델 최대 길이에 맞춰 영상 나누기(app/data/model-split.ts) 단위 테스트.
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { SPLIT_GROUPS, SPLIT_MODELS, splitByModel } from '../app/data/model-split.ts'
import { VIDEO_MODELS } from '../app/data/models.ts'

const secs = (...a) => splitByModel(...a).map(p => p.sec)

describe('splitByModel', () => {
  test('최대 길이 안이면 한 파일', () => {
    assert.deepEqual(secs([12, 12, 13], 3, 60), [37])
    assert.deepEqual(secs([15, 15], 4, 30), [30])
    assert.deepEqual(secs([50, 50], 0, 0), [100])
    assert.deepEqual(splitByModel([], 4, 30), [])
  })
  test('넘으면 컷이 바뀌는 자리에서 자른다', () => {
    assert.deepEqual(splitByModel([12, 12, 13], 4, 30), [{ sec: 24, midCut: false }, { sec: 13, midCut: false }])
  })
  test('최소 길이보다 짧은 파일을 피한다', () => {
    assert.deepEqual(secs([14, 14, 3], 4, 30), [14, 17])
  })
  test('최대 길이보다 긴 컷만 중간에서 나눈다', () => {
    const parts = splitByModel([20, 5], 4, 15)
    assert.deepEqual(parts, [{ sec: 10, midCut: true }, { sec: 15, midCut: false }])
  })
  test('어느 모델이든 최대 길이를 넘지 않고 합이 같다', () => {
    const cuts = [4.2, 4.8, 6, 4.2, 4.2, 6.6, 41]
    for (const m of SPLIT_MODELS) {
      const parts = secs(cuts, m.min, m.max)
      assert.ok(parts.every(s => s > 0 && s <= m.max + 0.05), m.id)
      assert.ok(Math.abs(parts.reduce((a, b) => a + b, 0) - 71) < 0.5, m.id)
    }
  })
})

test('모델 길이는 models.ts를 그대로 쓰고, 묶음에서 빠지는 모델이 없다', () => {
  for (const m of VIDEO_MODELS) assert.equal(SPLIT_MODELS.find(x => x.id === m.id)?.max, m.durationMax)
  assert.equal(SPLIT_GROUPS.flatMap(g => g.models).length, SPLIT_MODELS.length)
})
