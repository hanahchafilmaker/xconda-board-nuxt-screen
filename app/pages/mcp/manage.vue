<script setup lang="ts">
import McpCanvas from "~/components/mcp/McpCanvas.vue"
import { ref } from "vue"
import DisconnectModal from "~/components/mcp/DisconnectModal.vue"

const showDisconnect = ref(false)
</script>

<template>
  <McpCanvas :width="1920" :height="1080">
  <!-- TODO (피그마 MCP-UI 기준 그대로 옮김, 미결 사항 — 임의로 정하지 않음):
    - "해제 시점의 진행 중 작업 처리 방식 확인 필요"가 UI 문구로 2곳에 그대로 노출됨.
      해제 시 진행 중 작업 처리(취소/계속/과금)를 먼저 정해야 함.
    - "되돌릴 수 없음" vs "다시 쓰려면 재연결 필요" 모순처럼 읽힘.
      (연결 토큰 복원 불가이나 처음부터 재연결은 가능 — 구분해서 써야 함)
    - 해제 후 크레딧 잔액·Library 저장 결과물 유지 여부 언급 없음.
    - 해제 팝업의 [연결 해제] 버튼은 목업이라 실제 해제 동작 없음. API 연동 시 연결할 것.
    - 모든 크레딧·날짜는 목업 정적 데이터. 실제 API 연동 없음.
  -->
    <div style="background-color:#0e0e0e;position:relative;width:100%;height:100%" data-node-id="1:1040" data-name="연결 관리 탭">
      <div style="position:absolute;border-color:#222;border-bottom-width:1px;border-style:solid;height:64px;left:0;top:0;width:1920px" data-node-id="1:1041" data-name="hd">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:36.4px;left:360px;color:#ffd21f;font-size:22.7px;top:12.5px;white-space:nowrap" data-node-id="1:1042">
          X
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:35.4px;left:374.5px;color:#f2f2f2;font-size:22px;top:13px;white-space:nowrap" data-node-id="1:1043">
          conda
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.3px;left:788.7px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:1044">
          Studio
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.5px;left:863.5px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:1045">
          Library
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22px;left:941.6px;color:#8c8c8c;font-size:14px;top:20.3px;white-space:nowrap" data-node-id="1:1046">
          Pricing
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.5px;left:1019px;font-size:14px;color:#fff;top:19.8px;white-space:nowrap" data-node-id="1:1047">
          MCP
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.7px;left:1080.4px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:1048">
          Guide
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:1467px;color:#8c8c8c;font-size:13px;top:20px;white-space:nowrap" data-node-id="1:1049">
          387 cr
        </p>
        <div style="position:absolute;background-color:#2a2a2a;left:1528px;width:32px;height:32px;top:15.5px" data-node-id="1:1050" data-name="box">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:12px;color:#f2f2f2;font-size:13px;top:4.5px;white-space:nowrap" data-node-id="1:1051">
            S
          </p>
        </div>
      </div>
      <div style="position:absolute;background-color:#ffd21f1f;height:23px;left:360px;top:96px;width:38px" data-node-id="1:1052" data-name="badge">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:500;line-height:19px;left:8px;color:#ffd21f;font-size:12px;top:2px;white-space:nowrap" data-node-id="1:1053">
          베타
        </p>
      </div>
      <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:64px;left:360px;color:#f2f2f2;font-size:40px;top:133px;white-space:nowrap" data-node-id="1:1054">
        MCP 연결
      </p>
      <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25.6px;left:360px;color:#8c8c8c;font-size:16px;top:202px;white-space:nowrap" data-node-id="1:1055">
        Claude에서 Xconda 사용 · 연결 상태와 사용량 관리
      </p>
      <div style="position:absolute;border-color:#262626;border-bottom-width:1px;border-style:solid;height:40.6px;left:360px;top:249px;width:1200px" data-node-id="1:1056" data-name="tabs">
        <NuxtLink to="/mcp/connect" class="mcp-tab-link">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:26px;left:0;color:#8c8c8c;font-size:16px;top:-1px;white-space:nowrap" data-node-id="1:1057">
          연결
        </p>
        </NuxtLink>
        <NuxtLink to="/mcp/usage" class="mcp-tab-link">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25.6px;left:65.5px;color:#8c8c8c;font-size:16px;top:-1px;white-space:nowrap" data-node-id="1:1058">
          진행 중 · 사용량
        </p>
        </NuxtLink>
        <div style="position:absolute;border-color:#ffd21f;border-bottom-width:2px;border-style:solid;height:39.6px;left:210.4px;top:0;width:63.4px" data-node-id="1:1059" data-name="on">
          <NuxtLink to="/mcp/manage" class="mcp-tab-link">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:26px;left:0;font-size:16px;color:#fff;top:-1px;white-space:nowrap" data-node-id="1:1060">
            연결 관리
          </p>
          </NuxtLink>
        </div>
      </div>
      <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#262626;border-style:solid;height:455.5px;left:360px;top:313.4px;width:600px" data-node-id="1:1061" data-name="card">
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:20.7px;left:32px;color:#8c8c8c;font-size:13px;top:27px;white-space:nowrap" data-node-id="1:1062">
          연결된 앱
        </p>
        <div style="position:absolute;background-color:#262626;left:32px;width:48px;height:48px;top:67.6px" data-node-id="1:1063" data-name="box">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:29px;left:18px;color:#f2f2f2;font-size:18px;top:9px;white-space:nowrap" data-node-id="1:1064">
            C
          </p>
        </div>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:35px;left:96px;color:#f2f2f2;font-size:22px;top:62.1px;white-space:nowrap" data-node-id="1:1065">
          Claude
        </p>
        <div style="position:absolute;background-color:#22c55e;left:96px;width:8px;height:8px;top:107px" data-node-id="1:1066" data-name="box" />
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.3px;left:112px;color:#f2f2f2;font-size:14px;top:97.5px;white-space:nowrap" data-node-id="1:1067">
          Connected
        </p>
        <button type="button" class="mcp-btn-reset" @click="showDisconnect = true" style="position:absolute;border-width:1px;border-color:#5a2a2a;border-style:solid;height:46px;left:468.6px;top:68.6px;width:97.4px" data-node-id="1:1068" data-name="o">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:18px;color:#f87171;font-size:15px;top:9.5px;white-space:nowrap" data-node-id="1:1069">
            연결 해제
          </p>
        </button>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:49px;line-height:24px;left:32px;font-size:15px;top:138.6px;width:534px;white-space:nowrap" data-node-id="1:1070" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;left:0;color:#8c8c8c;top:11.5px" data-node-id="1:1071">
            연결일
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;left:160px;color:#f2f2f2;top:12px" data-node-id="1:1072">
            2026-12-04 00:15
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:49px;line-height:24px;left:32px;font-size:15px;top:187.6px;width:534px;white-space:nowrap" data-node-id="1:1073" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;left:0;color:#8c8c8c;top:11.5px" data-node-id="1:1074">
            마지막 사용
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;left:160px;color:#f2f2f2;top:12px" data-node-id="1:1075">
            2026-12-04 16:08
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-family:'Noto Sans KR';font-weight:400;height:49px;line-height:24px;left:32px;font-size:15px;top:236.6px;width:534px;white-space:nowrap" data-node-id="1:1076" data-name="box">
          <p style="position:absolute;left:0;color:#8c8c8c;top:11.5px" data-node-id="1:1077">
            로그인 방식
          </p>
          <p style="position:absolute;left:160px;color:#f2f2f2;top:11.5px" data-node-id="1:1078">
            OAuth · 자동 등록(DCR)
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-family:'Noto Sans KR';font-weight:400;height:49px;line-height:24px;left:32px;font-size:15px;top:285.6px;width:534px;white-space:nowrap" data-node-id="1:1079" data-name="box">
          <p style="position:absolute;left:0;color:#8c8c8c;top:11.5px" data-node-id="1:1080">
            이 연결로 사용
          </p>
          <p style="position:absolute;left:160px;color:#f2f2f2;top:11.5px" data-node-id="1:1081">
            113 cr · 생성 2회
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-family:'Noto Sans KR';font-weight:400;height:49px;line-height:24px;left:32px;font-size:15px;top:334.6px;width:534px;white-space:nowrap" data-node-id="1:1082" data-name="box">
          <p style="position:absolute;left:0;color:#8c8c8c;top:11.5px" data-node-id="1:1083">
            권한
          </p>
          <p style="position:absolute;left:160px;color:#f2f2f2;top:11.5px" data-node-id="1:1084">
            크레딧 조회 · 생성 실행 · 결과 조회
          </p>
        </div>
      </div>
      <div style="word-break:break-word;position:absolute;background-color:#121212;border-width:1px;border-color:#262626;border-style:solid;height:455.5px;left:959px;top:313.4px;width:601px;white-space:nowrap" data-node-id="1:1085" data-name="card">
        <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:32px;color:#8c8c8c;font-size:13px;top:27px" data-node-id="1:1086">
          연결 해제 전 확인
        </p>
        <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:35px;left:32px;color:#f2f2f2;font-size:22px;top:62.1px" data-node-id="1:1087">
          해제하면 바로 끊기고 되돌릴 수 없음
        </p>
        <div style="position:absolute;border-color:#222;border-style:solid;border-top-width:1px;height:77.4px;left:32px;top:116px;width:535px" data-node-id="1:1088" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:24px;left:0;color:#f2f2f2;font-size:15px;top:13.5px" data-node-id="1:1089">
            즉시 해제
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:0;color:#8c8c8c;font-size:14px;top:39.5px" data-node-id="1:1090">
            Claude에서 Xconda 도구 사용 중단
          </p>
        </div>
        <div style="position:absolute;border-color:#222;border-style:solid;border-top-width:1px;height:77.4px;left:32px;top:193.6px;width:535px" data-node-id="1:1091" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:24px;left:0;color:#f2f2f2;font-size:15px;top:13.5px" data-node-id="1:1092">
            진행 중 작업
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:0;color:#8c8c8c;font-size:14px;top:39.5px" data-node-id="1:1093">
            해제 시점의 진행 중 작업 처리 방식 확인 필요
          </p>
        </div>
        <div style="position:absolute;border-color:#222;border-style:solid;border-top-width:1px;height:77.4px;left:32px;top:270.6px;width:535px" data-node-id="1:1094" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:24px;left:0;color:#f2f2f2;font-size:15px;top:13.5px" data-node-id="1:1095">
            다시 쓰려면
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:0;color:#8c8c8c;font-size:14px;top:39.5px" data-node-id="1:1096">
            Claude에서 커스텀 커넥터 재연결 필요
          </p>
        </div>
        <div style="position:absolute;border-color:#222;border-style:solid;border-top-width:1px;height:77.4px;left:32px;top:348.1px;width:535px" data-node-id="1:1097" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:24px;left:0;color:#f2f2f2;font-size:15px;top:13.5px" data-node-id="1:1098">
            Claude 쪽 정리
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:0;color:#8c8c8c;font-size:14px;top:39.5px" data-node-id="1:1099">
            Claude Settings → Plugins에서 Xconda 커넥터 삭제 가능
          </p>
        </div>
      </div>
      <DisconnectModal v-model="showDisconnect" @confirm="showDisconnect = false" />
    </div>
  </McpCanvas>
</template>
