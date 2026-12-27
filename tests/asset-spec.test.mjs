// 에셋 스펙 검사(app/data/asset-spec.ts) 단위 테스트.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { assetFormat, assetSpecFor, checkAsset, checkAssets, DEFAULT_SPEC_MODEL } from '../app/data/asset-spec.ts'
import { IMAGE_MODELS, VIDEO_MODELS } from '../app/data/models.ts'

const MB = 1048576
const spec = assetSpecFor(DEFAULT_SPEC_MODEL)
const image = (o = {}) => ({ kind: 'image', ext: 'png', bytes: MB, width: 1920, height: 1080, ...o })
const video = (o = {}) => ({ kind: 'video', ext: 'mp4', bytes: 10 * MB, width: 1280, height: 720, sec: 8, ...o })
const audio = (o = {}) => ({ kind: 'audio', ext: 'mp3', bytes: MB, sec: 8, ...o })

test('스펙에 맞는 파일은 경고가 없다 (경계값 포함)', () => {
  for (const f of [image(), image({ width: 300, height: 300 }), image({ width: 6000, height: 2400 }), image({ bytes: 30 * MB }), video(), video({ sec: 2 }), video({ sec: 30.02 }), audio()])
    assert.deepEqual(checkAsset(f, spec), [], JSON.stringify(f))
})
test('안 맞는 이유를 하나씩 알려 준다', () => {
  const cases = [
    [image({ ext: 'svg' }), /SVG 형식/], [image({ bytes: 45 * MB }), /45MB예요. 30MB까지/], [image({ width: 200, height: 200 }), /300px 이상/],
    [image({ width: 7000, height: 4000 }), /6000px 이하/], [image({ width: 3000, height: 1000 }), /가로로 너무 길어요/], [image({ width: 1000, height: 3000 }), /세로로 너무 길어요/],
    [video({ ext: 'webm' }), /WEBM 형식/], [video({ sec: 1 }), /짧아요. 2초/], [video({ sec: 42 }), /길어요. 30초/], [video({ width: 480, height: 480 }), /640×640px/], [video({ bytes: 201 * MB }), /200MB/],
    [audio({ ext: 'ogg' }), /OGG 형식/], [audio({ bytes: 16 * MB }), /15MB/], [{ kind: null, ext: 'pdf', bytes: 1 }, /아니에요/],
  ]
  for (const [f, re] of cases) {
    const got = checkAsset(f, spec)
    assert.equal(got.length, 1, JSON.stringify([f, got]))
    assert.match(got[0], re)
  }
})
test('경계를 살짝 넘은 값이 한도와 같은 숫자로 보이지 않는다', () => {
  assert.match(checkAsset(image({ bytes: 30 * MB + 1 }), spec)[0], /30\.01MB예요/)
})
test('읽지 못한 값과 스펙을 모르는 모델은 경고하지 않는다', () => {
  assert.deepEqual(checkAsset({ kind: 'image', ext: 'heic', bytes: MB }, spec), [])
  assert.equal(assetSpecFor('veo-3.1'), null)
  assert.deepEqual(checkAsset(video({ sec: 99 }), null), [])
})
test('합계 길이를 넘는 파일만 거르고, 먼저 넣은 것도 더한다', () => {
  const list = [{ id: 1, file: video({ sec: 15 }) }, { id: 2, file: video({ sec: 14 }) }, { id: 3, file: audio({ sec: 20 }) }, { id: 4 }]
  assert.deepEqual(checkAssets(list, spec).rejected, [])
  const { ok, rejected } = checkAssets(list, spec, [{ file: video({ sec: 10 }) }])
  assert.deepEqual([ok.map(i => i.id), rejected.map(r => r.item.id)], [[1, 3, 4], [2]])
  assert.match(rejected[0].problems[0], /39초예요. 합쳐서 30초/)
})
test('Seedance 2.0은 15초까지다', () => {
  assert.equal(checkAsset(video({ sec: 20 }), assetSpecFor('seedance-2.0')).length, 1)
  assert.equal(checkAsset(video({ sec: 20 }), assetSpecFor('seedance-2.6')).length, 0)
})
test('형식은 MIME을 먼저 보고, 없으면 확장자로 읽는다', () => {
  assert.deepEqual(assetFormat('a.JPG', 'image/jpeg'), { kind: 'image', ext: 'jpeg' })
  assert.deepEqual(assetFormat('a.mov', 'video/quicktime'), { kind: 'video', ext: 'mov' })
  assert.deepEqual(assetFormat('a.mp3', 'audio/mpeg'), { kind: 'audio', ext: 'mp3' })
  assert.deepEqual(assetFormat('a.heic', ''), { kind: 'image', ext: 'heic' })
  assert.deepEqual(assetFormat('a.pdf', 'application/pdf'), { kind: null, ext: 'pdf' })
})
test('스펙 표의 모델은 모두 모델 목록에 있고, 경고 문장은 모두 번역이 있다', () => {
  const src = readFileSync(new URL('../app/data/asset-spec.ts', import.meta.url), 'utf8')
  const ids = new Set([...VIDEO_MODELS, ...IMAGE_MODELS].map(m => m.id))
  for (const [, id] of src.split('const SPECS')[1].split('\n}\n')[0].matchAll(/^ {2}'([^']+)':/gm)) assert.ok(ids.has(id), id)
  const dict = Object.keys(JSON.parse(readFileSync(new URL('../app/locales/en.json', import.meta.url), 'utf8'))).map(k => new RegExp(`^${k.split(/(\{[nv]\})/).map(p => p === '{n}' ? '[0-9][0-9,]*' : p === '{v}' ? '.+?' : p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('')}$`))
  const bad = [image({ ext: 'svg', bytes: 45 * MB, width: 100, height: 9000 }), image({ width: 900, height: 300 }), video({ ext: 'webm', width: 480, height: 480, sec: 1 }), video({ width: 6000, height: 3000, sec: 40 }), { kind: null, ext: 'pdf', bytes: 1 }].flatMap(f => checkAsset(f, spec))
  bad.push(...['video', 'audio'].flatMap(k => checkAssets([{ file: { ...(k === 'video' ? video() : audio()), sec: 20 } }, { file: { ...(k === 'video' ? video() : audio()), sec: 12.5 } }], spec).rejected[0].problems))
  for (const line of bad) assert.ok(dict.some(re => re.test(line)), line)
})
