<script setup lang="ts">
defineProps<{ modelValue: boolean }>()
defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm'): void
}>()
</script>

<!-- 연결 해제 팝업 (피그마 MCP-UI '연결 해제 팝업' 화면의 dim + popup 부분) -->
<!-- TODO: [연결 해제]는 목업이라 실제 해제 동작 없음. 해제 API 연동 시 부모에서 @confirm에 연결할 것. -->
<template>
      <div v-if="modelValue" @click.self="$emit('update:modelValue', false)" style="position:absolute;background-color:#000000a6;height:1080px;left:0;overflow:clip;top:0;width:1920px" data-node-id="1:1160" data-name="dim">
        <div style="position:absolute;background-color:#161616;border-width:1px;border-color:#333;border-style:solid;align-content:stretch;display:flex;flex-direction:column;align-items:flex-start;left:700px;overflow:clip;padding-bottom:32px;padding-top:33px;padding-left:33px;padding-right:33px;top:406px;width:520px" data-node-id="1:1161" data-name="popup">
          <p style="word-break:break-word;font-family:'Noto Sans KR';font-weight:700;line-height:35px;position:relative;flex-shrink:0;color:#f2f2f2;font-size:22px;white-space:nowrap" data-node-id="1:1162">
            Claude 연결을 해제할까요?
          </p>
          <div style="position:relative;flex-shrink:0;width:10px;height:10px" data-node-id="1:1163" data-name="gap" />
          <p style="word-break:break-word;font-family:'Noto Sans KR';font-weight:400;line-height:24px;min-width:100%;position:relative;flex-shrink:0;color:#8c8c8c;font-size:15px;width:min-content" data-node-id="1:1164">
            즉시 연결 해제. 되돌릴 수 없음. 다시 쓰려면 Claude에서 재연결 필요.
          </p>
          <div style="position:relative;flex-shrink:0;width:10px;height:10px" data-node-id="1:1165" data-name="gap" />
          <div style="background-color:#0e0e0e;border-width:1px;border-color:#2a2a2a;border-style:solid;align-content:stretch;display:flex;gap:10px;align-items:center;overflow:clip;padding-left:17px;padding-right:17px;padding-top:13px;padding-bottom:13px;position:relative;flex-shrink:0;width:100%" data-node-id="1:1166" data-name="진행 중 작업 경고">
            <div style="background-color:#ffd21f;position:relative;flex-shrink:0;width:8px;height:8px" data-node-id="1:1167" data-name="Rectangle" />
            <p style="word-break:break-word;font-family:'Noto Sans KR';font-weight:400;line-height:22px;position:relative;flex-shrink:0;color:#f2f2f2;font-size:14px;white-space:nowrap" data-node-id="1:1168">
              진행 중인 작업 1건 · Auto Angle 뒷모습 1장
            </p>
          </div>
          <div style="height:24px;position:relative;flex-shrink:0;width:10px" data-node-id="1:1169" data-name="gap" />
          <div style="align-content:stretch;display:flex;gap:10px;align-items:flex-start;justify-content:flex-end;overflow:clip;position:relative;flex-shrink:0;width:100%" data-node-id="1:1170" data-name="buttons">
            <button type="button" class="mcp-btn-reset" @click="$emit('update:modelValue', false)" style="border-width:1px;border-color:#3a3a3a;border-style:solid;align-content:stretch;display:flex;align-items:flex-start;overflow:clip;padding-left:19px;padding-right:19px;padding-top:11px;padding-bottom:11px;position:relative;flex-shrink:0" data-node-id="1:1171" data-name="취소">
              <p style="word-break:break-word;font-family:'Noto Sans KR';font-weight:400;line-height:24px;position:relative;flex-shrink:0;color:#f2f2f2;font-size:15px;white-space:nowrap" data-node-id="1:1172">
                취소
              </p>
            </button>
            <button type="button" class="mcp-btn-reset" @click="$emit('confirm')" style="background-color:#dc2626;align-content:stretch;display:flex;align-items:flex-start;overflow:clip;padding-left:19px;padding-right:19px;padding-top:11px;padding-bottom:11px;position:relative;flex-shrink:0" data-node-id="1:1173" data-name="연결 해제">
              <p style="word-break:break-word;font-family:'Noto Sans KR';font-weight:700;line-height:24px;position:relative;flex-shrink:0;font-size:15px;color:#fff;white-space:nowrap" data-node-id="1:1174">
                연결 해제
              </p>
            </button>
          </div>
        </div>
      </div>
</template>
