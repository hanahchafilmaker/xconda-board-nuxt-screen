#!/usr/bin/env node
// 타입 검사 (npm run typecheck).
//
// vue-tsc가 설치돼 있으면 `nuxt typecheck`로 전체(.vue 포함)를 검사한다.
// 없으면(현재 기본) 기존 typescript만으로 tsconfig.check.json 범위의
// 순수 TS 파일만 strict 검사한다. 새 의존성을 임의로 추가하지 않기 위한
// 단계적 구성이다. 전체 검사를 켜려면:
//   npm install -D vue-tsc   (의존성 변경이라 별도 승인 후)
// 그 뒤로는 이 스크립트가 자동으로 전체 검사로 전환된다.
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const bin = (name) => join(root, 'node_modules/.bin', name)

let cmd
let args
if (existsSync(bin('vue-tsc'))) {
  console.log('typecheck: vue-tsc 발견 → nuxt typecheck (전체)')
  cmd = bin('nuxt')
  args = ['typecheck']
} else if (existsSync(bin('tsc'))) {
  console.log('typecheck: vue-tsc 없음 → tsc strict (tsconfig.check.json 범위만)')
  cmd = bin('tsc')
  args = ['-p', 'tsconfig.check.json']
} else {
  console.error('typecheck: typescript가 없습니다. 먼저 npm ci를 실행하세요.')
  process.exit(2)
}

const result = spawnSync(cmd, args, { cwd: root, stdio: 'inherit' })
process.exit(result.status ?? 1)
