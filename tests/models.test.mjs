// 모델 데이터(app/data/models.ts) 정합·단가 계산 단위 테스트.
// TS 파일을 직접 import한다 — Node 22.18+ 타입 스트리핑 전제 (CI는 Node 22 최신).
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import {
  IMAGE_MODELS,
  VIDEO_MODELS,
  imageModelOptions,
  imagePrice,
  videoModelOptions,
  videoPrice,
} from '../app/data/models.ts'

const video = (id) => VIDEO_MODELS.find((m) => m.id === id)
const image = (id) => IMAGE_MODELS.find((m) => m.id === id)
const noRef = { audio: false, refVideoSec: 0, refImages: 0, hasVideoRef: false }

describe('모델 목록 정합', () => {
  test('id가 중복 없이 존재한다', () => {
    for (const list of [VIDEO_MODELS, IMAGE_MODELS]) {
      assert.ok(list.length > 0)
      assert.equal(new Set(list.map((m) => m.id)).size, list.length)
      for (const m of list) {
        assert.ok(m.label.trim(), `${m.id} label`)
        assert.ok(m.resolutions.length > 0, `${m.id} resolutions`)
        assert.ok(m.ratios.length > 0, `${m.id} ratios`)
      }
    }
  })

  test('영상 모델 길이·프롬프트 범위가 뒤집히지 않았다', () => {
    for (const m of VIDEO_MODELS) {
      assert.ok(m.durationMin <= m.durationMax, m.id)
      if (m.promptMax != null) assert.ok(m.promptMin <= m.promptMax, m.id)
      assert.ok(m.modes.length > 0, m.id)
      for (const d of m.durationOptions) {
        assert.ok(d >= m.durationMin && d <= m.durationMax, `${m.id} duration ${d}`)
      }
      if (m.ref && m.ref.total != null) {
        assert.ok(
          m.ref.total >= Math.max(m.ref.image, m.ref.video, m.ref.audio),
          `${m.id} ref.total`,
        )
      }
    }
  })

  test('이미지 모델 개수·프롬프트 범위가 유효하다', () => {
    for (const m of IMAGE_MODELS) {
      if (m.promptMax != null) assert.ok(m.promptMin <= m.promptMax, m.id)
      assert.ok(m.counts.length > 0 && m.counts.every((c) => c >= 1), m.id)
    }
  })

  test('선택지 목록이 모델 목록과 1:1이다', () => {
    assert.deepEqual(
      videoModelOptions().map((o) => o.value),
      VIDEO_MODELS.map((m) => m.id),
    )
    assert.deepEqual(
      imageModelOptions().map((o) => o.value),
      IMAGE_MODELS.map((m) => m.id),
    )
  })
})

describe('videoPrice', () => {
  test('Seedance 2.5 720p 8초 = 92×8', () => {
    assert.equal(videoPrice(video('seedance-2.5'), '720p', 8, noRef), 736)
  })

  test('Seedance 2.5 영상 입력 시 할인 단가', () => {
    assert.equal(
      videoPrice(video('seedance-2.5'), '720p', 8, { ...noRef, hasVideoRef: true }),
      440,
    )
  })

  test('미확인 단가 모델은 null (화면에 숫자 표시 금지)', () => {
    assert.equal(videoPrice(video('kling-4.0'), '1080p', 5, noRef), null)
    assert.equal(videoPrice(video('seedance-2.0-mini'), '720p', 5, noRef), null)
  })

  test('Seedance 2.6은 확정된 해상도만, 단가는 미정(null)', () => {
    assert.deepEqual(video('seedance-2.6').resolutions, ['720p', '1080p', '4K'])
    assert.deepEqual(video('seedance-2.6-flash').resolutions, ['720p', '1080p'])
    for (const id of ['seedance-2.6', 'seedance-2.6-flash'])
      for (const r of video(id).resolutions) assert.equal(videoPrice(video(id), r, 5, noRef), null)
  })

  test('지원하지 않는 해상도는 null', () => {
    assert.equal(videoPrice(video('seedance-2.5'), '4K', 5, noRef), null)
  })

  test('Veo 3.1 Fast 소리 유무 단가', () => {
    assert.equal(videoPrice(video('veo-3.1-fast'), '720p', 8, noRef), 39 * 8)
    assert.equal(
      videoPrice(video('veo-3.1-fast'), '720p', 8, { ...noRef, audio: true }),
      59 * 8,
    )
  })

  test('MiniMax H3 참조 이미지 5장까지 무료, 6장째부터 가산', () => {
    const base = videoPrice(video('minimax-h3'), '768p', 5, { ...noRef, refImages: 5 })
    const plus = videoPrice(video('minimax-h3'), '768p', 5, { ...noRef, refImages: 6 })
    assert.equal(base, 31 * 5)
    assert.equal(plus - base, 16)
  })
})

describe('imagePrice', () => {
  test('Nano Banana 2 2K 2장 = 40×2', () => {
    assert.equal(imagePrice(image('nano-banana-2'), '2K', 2, { refImages: 0 }), 80)
  })

  test('GPT Image 2.5는 품질 단계 단가', () => {
    assert.equal(
      imagePrice(image('gpt-image-2.5'), '2K', 3, { refImages: 0, quality: 'Medium' }),
      18 * 3,
    )
    assert.equal(imagePrice(image('gpt-image-2.5'), '2K', 1, { refImages: 0 }), null)
  })

  test('Seedream 5.5 별표5 단가 · 참조 장당 +3', () => {
    assert.equal(imagePrice(image('seedream-5.5'), '2K', 1, { refImages: 0 }), 14)
    assert.equal(imagePrice(image('seedream-5.5'), '1K', 2, { refImages: 1 }), 8 * 2 + 3)
  })

  test('Seedream 5.0 Pro 참조 2장째부터 장당 +1', () => {
    assert.equal(imagePrice(image('seedream-5.0-pro'), '2K', 2, { refImages: 1 }), 35 * 2)
    assert.equal(imagePrice(image('seedream-5.0-pro'), '2K', 2, { refImages: 3 }), 37 * 2)
  })
})
