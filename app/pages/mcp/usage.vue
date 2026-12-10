<script setup lang="ts">
import McpCanvas from "~/components/mcp/McpCanvas.vue"
</script>

<template>
  <McpCanvas :width="1920" :height="1080">
  <!-- TODO (피그마 MCP-UI 기준 그대로 옮김, 미결 사항 — 임의로 정하지 않음):
    - "10초마다 갱신" vs 소개 FAQ "Xconda 화면은 자동 새로고침 없음. F5로 새로고침" — 모순, 사실 확인 필요.
    - "한도 1,000 cr": 정책에 있는 한도인지 미확인 (월 한도인지, 베타 한도인지, 초과 시 처리 포함).
    - 작업 내역에 영문 코드명(create_auto_angle, get_credit_balance) 노출 — 사용자용 표기 정리 필요.
    - "Auto Angle · 1앵글 2K"는 오타가 아님 ("1앵글" = 1 angle). 그대로 둘 것.
    - 빈 상태(진행 중 없음·내역 없음), 로딩·실패 상태 없음.
    - 모든 크레딧·날짜는 목업 정적 데이터. 실제 API 연동 없음.
  -->
    <div style="background-color:#0e0e0e;position:relative;width:100%;height:100%" data-node-id="1:959" data-name="진행 중·사용량 탭">
      <div style="position:absolute;border-color:#222;border-bottom-width:1px;border-style:solid;height:64px;left:0;top:0;width:1920px" data-node-id="1:960" data-name="hd">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:36.4px;left:360px;color:#ffd21f;font-size:22.7px;top:12.5px;white-space:nowrap" data-node-id="1:961">
          X
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:35.4px;left:374.5px;color:#f2f2f2;font-size:22px;top:13px;white-space:nowrap" data-node-id="1:962">
          conda
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.3px;left:788.7px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:963">
          Studio
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.5px;left:863.5px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:964">
          Library
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22px;left:941.6px;color:#8c8c8c;font-size:14px;top:20.3px;white-space:nowrap" data-node-id="1:965">
          Pricing
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.5px;left:1019px;font-size:14px;color:#fff;top:19.8px;white-space:nowrap" data-node-id="1:966">
          MCP
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.7px;left:1080.4px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:967">
          Guide
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:1467px;color:#8c8c8c;font-size:13px;top:20px;white-space:nowrap" data-node-id="1:968">
          387 cr
        </p>
        <div style="position:absolute;background-color:#2a2a2a;left:1528px;width:32px;height:32px;top:15.5px" data-node-id="1:969" data-name="box">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:12px;color:#f2f2f2;font-size:13px;top:4.5px;white-space:nowrap" data-node-id="1:970">
            S
          </p>
        </div>
      </div>
      <div style="position:absolute;background-color:#ffd21f1f;height:23px;left:360px;top:96px;width:38px" data-node-id="1:971" data-name="badge">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:500;line-height:19px;left:8px;color:#ffd21f;font-size:12px;top:2px;white-space:nowrap" data-node-id="1:972">
          베타
        </p>
      </div>
      <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:64px;left:360px;color:#f2f2f2;font-size:40px;top:133px;white-space:nowrap" data-node-id="1:973">
        MCP 연결
      </p>
      <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25.6px;left:360px;color:#8c8c8c;font-size:16px;top:202px;white-space:nowrap" data-node-id="1:974">
        Claude에서 Xconda 사용 · 연결 상태와 사용량 관리
      </p>
      <div style="position:absolute;border-color:#262626;border-bottom-width:1px;border-style:solid;height:40.6px;left:360px;top:249px;width:1200px" data-node-id="1:975" data-name="tabs">
        <NuxtLink to="/mcp/connect" class="mcp-tab-link">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:26px;left:0;color:#8c8c8c;font-size:16px;top:-1px;white-space:nowrap" data-node-id="1:976">
          연결
        </p>
        </NuxtLink>
        <div style="position:absolute;border-color:#ffd21f;border-bottom-width:2px;border-style:solid;height:39.6px;left:65.5px;top:0;width:109.5px" data-node-id="1:977" data-name="on">
          <NuxtLink to="/mcp/usage" class="mcp-tab-link">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:25.5px;left:0;font-size:16px;color:#fff;top:-1px;white-space:nowrap" data-node-id="1:978">
            진행 중 · 사용량
          </p>
          </NuxtLink>
        </div>
        <NuxtLink to="/mcp/manage" class="mcp-tab-link">
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:26px;left:211px;color:#8c8c8c;font-size:16px;top:-1px;white-space:nowrap" data-node-id="1:979">
          연결 관리
        </p>
        </NuxtLink>
      </div>
      <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#262626;border-style:solid;height:309.6px;left:360px;top:313.4px;width:600px" data-node-id="1:980" data-name="card">
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:32px;color:#8c8c8c;font-size:13px;top:27px;white-space:nowrap" data-node-id="1:981">
          USAGE · 이번 달
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:44px;left:32px;color:#f2f2f2;font-size:44px;top:62.6px;white-space:nowrap" data-node-id="1:982">
          113
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:26px;left:122.4px;color:#8c8c8c;font-size:16px;top:83.6px;white-space:nowrap" data-node-id="1:983">
          cr 소모
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:471px;color:#8c8c8c;font-size:13px;top:88.6px;white-space:nowrap" data-node-id="1:984">
          한도 1,000 cr
        </p>
        <div style="position:absolute;background-color:#2a2a2a;height:4px;left:32px;top:116.6px;width:534px" data-node-id="1:985" data-name="box">
          <div style="position:absolute;background-color:#ffd21f;height:4px;left:0;top:0;width:60.3px" data-node-id="1:986" data-name="box" />
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-family:'Noto Sans KR';font-weight:400;height:47px;line-height:24px;left:32px;font-size:15px;top:138.6px;width:534px;white-space:nowrap" data-node-id="1:987" data-name="box">
          <p style="position:absolute;left:0;color:#8c8c8c;top:10.5px" data-node-id="1:988">
            생성 횟수
          </p>
          <p style="position:absolute;left:140px;color:#f2f2f2;top:10.5px" data-node-id="1:989">
            2회 · Auto Angle
          </p>
        </div>
        <div style="position:absolute;border-color:#222;border-style:solid;border-top-width:1px;height:47px;left:32px;top:185.6px;width:534px" data-node-id="1:990" data-name="box">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:0;color:#8c8c8c;font-size:15px;top:10.5px;white-space:nowrap" data-node-id="1:991">
            잔여 크레딧
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:24px;left:140px;color:#f2f2f2;font-size:15px;top:10.5px;white-space:nowrap" data-node-id="1:992">
            387 cr
          </p>
          <div style="position:absolute;border-color:#555;border-bottom-width:1px;border-style:solid;height:21px;left:196px;top:14px;width:40px" data-node-id="1:993" data-name="lk">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:20.7px;left:0;color:#f2f2f2;font-size:13px;top:-1px;white-space:nowrap" data-node-id="1:994">
              충전 →
            </p>
          </div>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:47px;line-height:24px;left:32px;font-size:15px;top:232.6px;width:534px;white-space:nowrap" data-node-id="1:995" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;left:0;color:#8c8c8c;top:10.5px" data-node-id="1:996">
            기준 기간
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;left:140px;color:#f2f2f2;top:11px" data-node-id="1:997">
            2026-12-01 ~ 12-31
          </p>
        </div>
      </div>
      <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#262626;border-style:solid;height:309.6px;left:959px;top:313.4px;width:601px" data-node-id="1:998" data-name="card">
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:32px;color:#8c8c8c;font-size:13px;top:27px;white-space:nowrap" data-node-id="1:999">
          RUNNING · 진행 중 1
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:490px;color:#8c8c8c;font-size:12px;top:27.5px;white-space:nowrap" data-node-id="1:1000">
          10초마다 갱신
        </p>
        <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#2e2e2e;border-style:solid;left:32px;width:96px;height:96px;top:66.6px" data-node-id="1:1001" data-name="이미지 자리" />
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:27px;left:146px;color:#f2f2f2;font-size:17px;top:69px;white-space:nowrap" data-node-id="1:1002">
          Auto Angle · 뒷모습 1장
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:146px;color:#8c8c8c;font-size:12px;top:99.7px;white-space:nowrap" data-node-id="1:1003">
          Claude 요청 · 38초 경과 · 예상 59 cr
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19.4px;left:146px;color:#ffd21f;font-size:12px;top:130.6px;white-space:nowrap" data-node-id="1:1004">
          생성 중
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:545px;color:#f2f2f2;font-size:12px;top:131.1px;white-space:nowrap" data-node-id="1:1005">
          62%
        </p>
        <div style="position:absolute;background-color:#2a2a2a;height:4px;left:146px;top:156.6px;width:421px" data-node-id="1:1006" data-name="box">
          <div style="position:absolute;background-color:#ffd21f;height:4px;left:0;top:0;width:261px" data-node-id="1:1007" data-name="box" />
        </div>
        <div style="position:absolute;border-color:#222;border-style:solid;border-top-width:1px;height:36px;left:32px;top:182.6px;width:535px" data-node-id="1:1008" data-name="mu">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:0;color:#8c8c8c;font-size:13px;top:13px;white-space:nowrap" data-node-id="1:1009">
            완료되면 Library에 자동 저장 · 출처: MCP
          </p>
        </div>
      </div>
      <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#262626;border-style:solid;height:273px;left:360px;top:622px;width:1200px" data-node-id="1:1010" data-name="card">
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:32px;color:#8c8c8c;font-size:13px;top:24px;white-space:nowrap" data-node-id="1:1011">
          HISTORY · 작업 내역
        </p>
        <div style="position:absolute;border-color:#555;border-bottom-width:1px;border-style:solid;height:23px;left:1055.7px;top:24px;width:110.3px" data-node-id="1:1012" data-name="lk">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:0;color:#f2f2f2;font-size:13px;top:-1px;white-space:nowrap" data-node-id="1:1013">
            Library에서 보기 →
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:47.6px;left:32px;top:57px;width:1134px;white-space:nowrap" data-node-id="1:1014" data-name="box">
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:0;color:#ffd21f;font-size:12px;top:13px" data-node-id="1:1015">
            ● 진행 중
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:110px;color:#f2f2f2;font-size:14px;top:11.5px" data-node-id="1:1016">
            Auto Angle · 뒷모습 1장
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:17.5px;left:267px;color:#8c8c8c;font-size:11px;top:16.5px" data-node-id="1:1017">
            create_auto_angle
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:784px;color:#8c8c8c;font-size:12px;top:13px" data-node-id="1:1018">
            12-04 16:08
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:954px;color:#f2f2f2;font-size:14px;top:11.5px" data-node-id="1:1019">
            예상 59
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:47.6px;left:32px;top:104.4px;width:1134px;white-space:nowrap" data-node-id="1:1020" data-name="box">
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:0;color:#22c55e;font-size:12px;top:13.1px" data-node-id="1:1021">
            ● 완료
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:110px;color:#f2f2f2;font-size:14px;top:11.5px" data-node-id="1:1022">
            Auto Angle · 뒷모습 1장
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:17.5px;left:267px;color:#8c8c8c;font-size:11px;top:16.5px" data-node-id="1:1023">
            create_auto_angle
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:784px;color:#8c8c8c;font-size:12px;top:13.1px" data-node-id="1:1024">
            12-04 14:12
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:954px;color:#f2f2f2;font-size:14px;top:11.6px" data-node-id="1:1025">
            59 cr
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:1075px;color:#ffd21f;font-size:13px;top:11.6px" data-node-id="1:1026">
            Library ↗
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:47.6px;left:32px;top:152px;width:1134px;white-space:nowrap" data-node-id="1:1027" data-name="box">
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:0;color:#22c55e;font-size:12px;top:13.2px" data-node-id="1:1028">
            ● 완료
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:110px;color:#f2f2f2;font-size:14px;top:11.5px" data-node-id="1:1029">
            Auto Angle · 1앵글 2K
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:17.5px;left:258px;color:#8c8c8c;font-size:11px;top:16.5px" data-node-id="1:1030">
            create_auto_angle
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:784px;color:#8c8c8c;font-size:12px;top:13.2px" data-node-id="1:1031">
            12-04 00:28
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:954px;color:#f2f2f2;font-size:14px;top:11.5px" data-node-id="1:1032">
            54 cr
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:1075px;color:#ffd21f;font-size:13px;top:12px" data-node-id="1:1033">
            Library ↗
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#222;border-style:solid;border-top-width:1px;font-weight:400;height:47.6px;left:32px;top:199.5px;width:1134px;white-space:nowrap" data-node-id="1:1034" data-name="box">
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:0;color:#8c8c8c;font-size:12px;top:13px" data-node-id="1:1035">
            ● 조회
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:110px;color:#f2f2f2;font-size:14px;top:11.5px" data-node-id="1:1036">
            크레딧 잔액 확인
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:17.6px;left:218px;color:#8c8c8c;font-size:11px;top:16.5px" data-node-id="1:1037">
            get_credit_balance
          </p>
          <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:784px;color:#8c8c8c;font-size:12px;top:13px" data-node-id="1:1038">
            12-04 00:20
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.4px;left:954px;color:#f2f2f2;font-size:14px;top:11.6px" data-node-id="1:1039">
            0 cr
          </p>
        </div>
      </div>
    </div>
  </McpCanvas>
</template>
