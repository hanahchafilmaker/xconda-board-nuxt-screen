// 음성 편집 명령 파서(app/composables/useVoiceCommands.ts) 단위 테스트.
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { parseVoiceCommand } from '../app/composables/useVoiceCommands.ts'

describe('parseVoiceCommand', () => {
  test('실행·승인·중지·취소', () => {
    assert.deepEqual(parseVoiceCommand('보내줘'), { type: 'submit' })
    assert.deepEqual(parseVoiceCommand('승인'), { type: 'approve' })
    assert.deepEqual(parseVoiceCommand('중지'), { type: 'stop' })
    assert.deepEqual(parseVoiceCommand('취소해줘'), { type: 'cancel' })
  })

  test('모드 전환', () => {
    assert.deepEqual(parseVoiceCommand('질문 모드'), { type: 'mode', mode: 'question' })
    assert.deepEqual(parseVoiceCommand('제작 모드'), { type: 'mode', mode: 'create' })
  })

  test('컷 선택 (숫자·한글 수사)', () => {
    assert.deepEqual(parseVoiceCommand('3번 컷 선택'), { type: 'select-cut', index: 2 })
    assert.deepEqual(parseVoiceCommand('세번 컷 골라'), { type: 'select-cut', index: 2 })
  })

  test('컷 추가·삭제·되돌리기', () => {
    assert.deepEqual(parseVoiceCommand('컷 추가'), { type: 'add-cut' })
    assert.deepEqual(parseVoiceCommand('컷 삭제'), { type: 'delete-cut' })
    assert.deepEqual(parseVoiceCommand('되돌려줘'), { type: 'undo' })
  })

  test('명령이 아니면 null (프롬프트 입력으로 처리)', () => {
    assert.equal(parseVoiceCommand('새벽 항구에 안개가 낀 장면'), null)
    assert.equal(parseVoiceCommand(''), null)
  })

  test('문장 끝 문장부호를 무시한다', () => {
    assert.deepEqual(parseVoiceCommand('보내줘.'), { type: 'submit' })
  })
})
