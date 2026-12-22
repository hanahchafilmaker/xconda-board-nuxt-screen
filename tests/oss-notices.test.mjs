// 오픈소스 고지 목록 생성기(scripts/vite-oss-notices.mjs) — 패키지 정보 읽기 검사
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readPackage } from '../scripts/vite-oss-notices.mjs'

test('패키지 이름·버전·라이선스·저작권자와 라이선스 원문을 읽는다', () => {
  const texts = {}
  const p = readPackage('node_modules/vue', texts)
  assert.equal(p.name, 'vue')
  assert.match(p.version, /^\d+\.\d+\.\d+/)
  assert.equal(p.license, 'MIT')
  assert.ok(p.copyright.length > 0)
  assert.match(texts[p.text], /Permission is hereby granted/)
})

test('Apache 원문의 "copyright notice" 문장을 저작권자로 잡지 않는다', () => {
  const p = readPackage('node_modules/class-variance-authority', {})
  assert.doesNotMatch(p.copyright, /notice that is included/)
})
