<script setup lang="ts">
import McpCanvas from "~/components/mcp/McpCanvas.vue"
</script>

<template>
  <McpCanvas :width="1920" :height="1080">
  <!-- TODO (피그마 MCP-UI 기준 그대로 옮김, 미결 사항 — 임의로 정하지 않음):
    - "마지막 확인 2026-12-04 16:09 · 1분 전": 날짜와 상대 시간 모순 (목업 날짜).
    - 연결 절차 5단계("04 Name Xconda 확인 → Add OAuth · DCR 그대로",
      "05 Allow → Connected Xconda 로그인 상태 필요") — "DCR 그대로" 설명 없음,
      로그인 시점(Allow 전 로그인)이 FAQ와 어긋나 보임. 소개 페이지의 3단계 안내와도 불일치.
    - 연결 전 상태 / 연결 실패 / 테스트 실패 시 문구 없음.
    - 모든 크레딧·날짜는 목업 정적 데이터. 실제 API 연동 없음.
  -->
    <div style="background-color:#0e0e0e;position:relative;width:100%;height:100%" data-node-id="1:873" data-name="연결 탭">
      <div style="position:absolute;border-color:#222;border-bottom-width:1px;border-style:solid;height:64px;left:0;top:0;width:1920px" data-node-id="1:874" data-name="hd">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:36.4px;left:360px;color:#ffd21f;font-size:22.7px;top:12.5px;white-space:nowrap" data-node-id="1:875">
          X
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:35.4px;left:374.5px;color:#f2f2f2;font-size:22px;top:13px;white-space:nowrap" data-node-id="1:876">
          conda
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.3px;left:788.7px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:877">
          Studio
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.5px;left:863.5px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:878">
          Library
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22px;left:941.6px;color:#8c8c8c;font-size:14px;top:20.3px;white-space:nowrap" data-node-id="1:879">
          Pricing
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.5px;left:1019px;font-size:14px;color:#fff;top:19.8px;white-space:nowrap" data-node-id="1:880">
          MCP
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.7px;left:1080.4px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:881">
          Guide
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:1467px;color:#8c8c8c;font-size:13px;top:20px;white-space:nowrap" data-node-id="1:882">
          387 cr
        </p>
        <div style="position:absolute;background-color:#2a2a2a;left:1528px;width:32px;height:32px;top:15.5px" data-node-id="1:883" data-name="box">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:12px;color:#f2f2f2;font-size:13px;top:4.5px;white-space:nowrap" data-node-id="1:884">
            S
          </p>
        </div>
      </div>
      <div style="position:absolute;background-color:#ffd21f1f;height:23px;left:360px;top:96px;width:38px" data-node-id="1:885" data-name="badge">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:500;line-height:19px;left:8px;color:#ffd21f;font-size:12px;top:2px;white-space:nowrap" data-node-id="1:886">
          베타
        </p>
      </div>
      <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:64px;left:360px;color:#f2f2f2;font-size:40px;top:133px;white-space:nowrap" data-node-id="1:887">
        MCP 연결
      </p>
      <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25.6px;left:360px;color:#8c8c8c;font-size:16px;top:202px;white-space:nowrap" data-node-id="1:888">
        Claude에서 Xconda 사용 · 연결 상태와 사용량 관리
      </p>
      <div style="position:absolute;border-color:#262626;border-bottom-width:1px;border-style:solid;height:40.6px;left:360px;top:249px;width:1200px" data-node-id="1:889" data-name="tabs">
        <div style="position:absolute;border-color:#ffd21f;border-bottom-width:2px;border-style:solid;height:39.6px;left:0;top:0;width:29.5px" data-node-id="1:890" data-name="on">
          <NuxtLink to="/mcp/connect" class="mcp-tab-link">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:26px;left:0;font-size:16px;color:#fff;top:-1px;white-space:nowrap" data-node-id="1:891">
            연결
          </p>
          </NuxtLink>
        </div>
        <NuxtLink to="/mcp/usage" class="mcp-tab-link">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25.6px;left:65.5px;color:#8c8c8c;font-size:16px;top:-1px;white-space:nowrap" data-node-id="1:892">
          진행 중 · 사용량
        </p>
        </NuxtLink>
        <NuxtLink to="/mcp/manage" class="mcp-tab-link">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:26px;left:210.4px;color:#8c8c8c;font-size:16px;top:-1px;white-space:nowrap" data-node-id="1:893">
          연결 관리
        </p>
        </NuxtLink>
      </div>
      <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#262626;border-style:solid;height:548px;left:360px;top:313.4px;width:600px" data-node-id="1:894" data-name="card">
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:32px;color:#8c8c8c;font-size:13px;top:27px;white-space:nowrap" data-node-id="1:895">
          STEP 01
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:41.6px;left:32px;color:#f2f2f2;font-size:26px;top:62.1px;white-space:nowrap" data-node-id="1:896">
          서버 URL 복사 · 연결 테스트
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:32px;color:#8c8c8c;font-size:15px;top:110.1px;white-space:nowrap" data-node-id="1:897">
          Claude의 Add custom connector에 붙여넣을 주소
        </p>
        <div style="position:absolute;background-color:#0a0a0a;border-width:1px;border-color:#333;border-style:solid;height:52px;left:32px;top:152.6px;width:534px" data-node-id="1:898" data-name="cmd">
          <div style="position:absolute;height:50px;left:0;overflow:clip;top:0;width:480px" data-node-id="1:899" data-name="t">
            <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:24px;left:18px;color:#f2f2f2;font-size:15px;top:13px;white-space:nowrap" data-node-id="1:900">
              https://mcp.xconda.ai/mcp
            </p>
          </div>
          <div style="position:absolute;border-color:#333;border-left-width:1px;border-style:solid;height:50px;left:480px;top:0;width:52px" data-node-id="1:901" data-name="c">
            <div style="position:absolute;left:17.5px;width:16px;height:16px;top:16.4px" data-node-id="1:902" data-name="icon">
              <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon" title="아이콘 자리 표시자 (피그마 에셋 imgIcon)" />
            </div>
          </div>
        </div>
        <div style="position:absolute;background-color:#22c55e;left:32px;width:8px;height:8px;top:242.2px" data-node-id="1:905" data-name="box" />
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:30.4px;left:50px;color:#f2f2f2;font-size:19px;top:227.6px;white-space:nowrap" data-node-id="1:906">
          Connected · Claude
        </p>
        <div style="position:absolute;border-color:#555;border-bottom-width:1px;border-style:solid;height:26px;left:475px;top:230.6px;width:91px" data-node-id="1:907" data-name="lk">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:0;color:#f2f2f2;font-size:15px;top:-0.5px;white-space:nowrap" data-node-id="1:908">
            ↻ 연결 테스트
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-family:'Noto Sans KR';font-weight:400;height:49px;left:32px;top:270.6px;width:534px;white-space:nowrap" data-node-id="1:909" data-name="box">
          <p style="position:absolute;line-height:24px;left:0;color:#8c8c8c;font-size:15px;top:11.5px" data-node-id="1:910">
            연결 상태
          </p>
          <p style="position:absolute;line-height:23.7px;left:160px;color:#22c55e;font-size:15px;top:11.5px" data-node-id="1:911">
            정상
          </p>
          <p style="position:absolute;line-height:21px;left:191px;color:#8c8c8c;font-size:13px;top:14px" data-node-id="1:912">
            · 마지막 테스트 통과
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:50px;left:32px;top:319.6px;width:534px;white-space:nowrap" data-node-id="1:913" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:0;color:#8c8c8c;font-size:15px;top:11.5px" data-node-id="1:914">
            마지막 확인
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:24px;left:160px;color:#f2f2f2;font-size:15px;top:13px" data-node-id="1:915">
            2026-12-04 16:09
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:308px;color:#8c8c8c;font-size:13px;top:14px" data-node-id="1:916">
            · 1분 전
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:50px;line-height:24px;left:32px;font-size:15px;top:369.6px;width:534px;white-space:nowrap" data-node-id="1:917" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;left:0;color:#8c8c8c;top:11.5px" data-node-id="1:918">
            마지막 사용
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;left:160px;color:#f2f2f2;top:13px" data-node-id="1:919">
            16:08
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;left:205px;color:#f2f2f2;top:11.5px" data-node-id="1:920">
            · Auto Angle 뒷모습 1장
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;height:49px;left:32px;top:419.6px;width:534px;white-space:nowrap" data-node-id="1:921" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:0;color:#8c8c8c;font-size:15px;top:11.5px" data-node-id="1:922">
            소모 크레딧
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:24px;left:160px;color:#f2f2f2;font-size:15px;top:11.5px" data-node-id="1:923">
            113 cr
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:204.4px;color:#f2f2f2;font-size:15px;top:11.5px" data-node-id="1:924">
            소모
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:238.7px;color:#8c8c8c;font-size:13px;top:14px" data-node-id="1:925">
            · 생성 2회 · 이번 달
          </p>
        </div>
        <div style="position:absolute;border-color:#222;border-style:solid;border-top-width:1px;height:49px;left:32px;top:468.6px;width:534px" data-node-id="1:926" data-name="box">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:0;color:#8c8c8c;font-size:15px;top:11.5px;white-space:nowrap" data-node-id="1:927">
            잔여 크레딧
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:24px;left:160px;color:#f2f2f2;font-size:15px;top:11.5px;white-space:nowrap" data-node-id="1:928">
            387 cr
          </p>
          <div style="position:absolute;border-color:#555;border-bottom-width:1px;border-style:solid;height:21px;left:216px;top:15px;width:40px" data-node-id="1:929" data-name="lk">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:20.7px;left:0;color:#f2f2f2;font-size:13px;top:-1px;white-space:nowrap" data-node-id="1:930">
              충전 →
            </p>
          </div>
        </div>
      </div>
      <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#262626;border-style:solid;height:548px;left:959px;top:313.4px;width:601px" data-node-id="1:931" data-name="card">
        <div style="position:absolute;border-color:#555;border-bottom-width:1px;border-style:solid;height:24.4px;left:481.5px;top:28px;width:85.5px" data-node-id="1:932" data-name="lk">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.5px;left:0;color:#f2f2f2;font-size:14px;top:-0.5px;white-space:nowrap" data-node-id="1:933">
            가이드 영상 →
          </p>
        </div>
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:32px;color:#8c8c8c;font-size:13px;top:27px;white-space:nowrap" data-node-id="1:934">
          STEP 02 · CLAUDE
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:41.6px;left:32px;color:#f2f2f2;font-size:26px;top:62.1px;white-space:nowrap" data-node-id="1:935">
          Claude에 커넥터 추가
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:32px;color:#8c8c8c;font-size:15px;top:110.1px;white-space:nowrap" data-node-id="1:936">
          Claude 설정 화면에서 진행
        </p>
        <div style="word-break:break-word;position:absolute;border-width:1px;border-color:#333;border-style:solid;font-weight:400;height:52px;left:32px;top:152.6px;width:535px;white-space:nowrap" data-node-id="1:937" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:18px;color:#f2f2f2;font-size:15px;top:12.5px" data-node-id="1:938">
            Claude 커넥터 설정 열기
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:20.7px;left:358.5px;color:#8c8c8c;font-size:13px;top:13.4px" data-node-id="1:939">
            claude.ai/settings ↗
          </p>
        </div>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:30.5px;left:32px;color:#f2f2f2;font-size:19px;top:227.6px;white-space:nowrap" data-node-id="1:940">
          진행 순서
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22px;left:530.3px;color:#8c8c8c;font-size:14px;top:232.6px;white-space:nowrap" data-node-id="1:941">
          약 1분
        </p>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:49px;line-height:24px;left:32px;font-size:15px;top:270.6px;width:535px;white-space:nowrap" data-node-id="1:942" data-name="box">
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;left:0;color:#8c8c8c;top:12px" data-node-id="1:943">
            01
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;left:56px;color:#f2f2f2;top:11.5px" data-node-id="1:944">
            Settings → Plugins
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:49px;line-height:24px;left:32px;font-size:15px;top:319.6px;width:535px;white-space:nowrap" data-node-id="1:945" data-name="box">
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;left:0;color:#8c8c8c;top:12px" data-node-id="1:946">
            02
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;left:56px;color:#f2f2f2;top:11.5px" data-node-id="1:947">
            Add → Add custom connector
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:49px;line-height:24px;left:32px;font-size:15px;top:368.6px;width:535px;white-space:nowrap" data-node-id="1:948" data-name="box">
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;left:0;color:#8c8c8c;top:12px" data-node-id="1:949">
            03
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;left:56px;color:#f2f2f2;top:11.5px" data-node-id="1:950">
            서버 URL 붙여넣기 → Continue
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:49px;left:32px;top:417.6px;width:535px;white-space:nowrap" data-node-id="1:951" data-name="box">
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:24px;left:0;color:#8c8c8c;font-size:15px;top:12px" data-node-id="1:952">
            04
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:56px;color:#f2f2f2;font-size:15px;top:11.5px" data-node-id="1:953">
            Name Xconda 확인 → Add
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:243px;color:#8c8c8c;font-size:13px;top:14px" data-node-id="1:954">
            OAuth · DCR 그대로
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:49px;left:32px;top:466.6px;width:535px;white-space:nowrap" data-node-id="1:955" data-name="box">
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:24px;left:0;color:#8c8c8c;font-size:15px;top:12px" data-node-id="1:956">
            05
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:56px;color:#f2f2f2;font-size:15px;top:11.5px" data-node-id="1:957">
            Allow → Connected
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:202px;color:#8c8c8c;font-size:13px;top:14px" data-node-id="1:958">
            Xconda 로그인 상태 필요
          </p>
        </div>
      </div>
    </div>
  </McpCanvas>
</template>
