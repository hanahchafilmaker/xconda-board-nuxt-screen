// 라이브러리 에셋 연결 규칙 — 가져오기는 복사가 아니라 원본 연결이다.
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { hasLinks, inProject, isLinkedTo, linkTo, renameProjectIn, unlinkFrom } from '../app/data/library-links.ts'

const list = () => [{ id: 1, project: 'A' }, { id: 2, project: 'B', links: ['A'] }]

describe('library-links', () => {
  test('가져와도 에셋 수는 그대로이고 원본 프로젝트가 유지된다', () => {
    const next = linkTo(list(), new Set([1]), 'B')
    assert.equal(next.length, 2)
    assert.equal(next[0].project, 'A')
    assert.ok(isLinkedTo(next[0], 'B'))
  })
  test('원본 프로젝트나 이미 연결된 프로젝트에는 다시 연결하지 않는다', () => {
    const next = linkTo(list(), new Set([1, 2]), 'A')
    assert.deepEqual(next, list())
  })
  test('프로젝트에서 빼면 연결만 끊기고 원본은 남는다', () => {
    const next = unlinkFrom(list(), new Set([2]), 'A')
    assert.equal(next.length, 2)
    assert.ok(!inProject(next[1], 'A'))
    assert.ok(inProject(next[1], 'B'))
    assert.ok(!hasLinks(next[1]))
  })
  test('프로젝트 이름을 바꾸면 연결도 따라 바뀐다', () => {
    const next = renameProjectIn(list(), 'A', 'C')
    assert.equal(next[0].project, 'C')
    assert.deepEqual(next[1].links, ['C'])
  })
})
