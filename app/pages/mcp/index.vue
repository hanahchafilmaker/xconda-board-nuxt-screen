<script setup lang="ts">
import McpCanvas from "~/components/mcp/McpCanvas.vue"
</script>

<template>
  <McpCanvas :width="1920" :height="3786">
  <!-- TODO (피그마 MCP-UI 기준 그대로 옮김, 미결 사항 — 임의로 정하지 않음):
    - 소개 페이지는 MCP가 이미 이용 가능한 것처럼 보이나, MCP test2→main 병합은 ON HOLD(리뷰 대기).
      출시 전이면 베타/대기 안내 문구 필요.
    - 연결 절차: 소개는 "3단계", 연결 탭은 5단계로 안내 — 한 기준으로 통일 필요.
    - 목업 숫자: 소개 히어로 "446 cr" vs 연결 이후 화면 "387 cr" — 기준 목업 데이터 확인 필요.
    - FAQ "Xconda 화면은 자동 새로고침 없음" vs 진행 중 탭 "10초마다 갱신" — 모순, 사실 확인 필요.
    - 같은 피그마 페이지의 "— 02 / — 03" 변형 프레임과 카드 18개(툴 카드 라이브러리)는
      랜딩 본문(1:2)에 포함되지 않은 별도 시안이라 이 페이지에 넣지 않음.
  -->
    <div style="background-color:#0e0e0e;position:relative;width:100%;height:100%" data-node-id="1:2" data-name="MCP 소개 — 전체 (1920)">
      <div style="position:absolute;background-color:#0e0e0e;height:1064px;left:0;overflow:clip;top:2771px;width:1920px" data-node-id="1:3" data-name="자주 묻는 질문 · 마무리">
        <div style="position:absolute;background-color:#ffd21f;height:2px;left:360px;top:51.6px;width:18px" data-node-id="1:4" data-name="box" />
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:388px;color:#8c8c8c;font-size:12px;top:42.5px;letter-spacing:1.7px;white-space:nowrap" data-node-id="1:5">
          FAQ
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:48px;left:360px;color:#f2f2f2;font-size:40px;top:76px;letter-spacing:-0.4px;white-space:nowrap" data-node-id="1:6">
          자주 묻는 질문
        </p>
        <div style="position:absolute;border-color:#555;border-bottom-width:1px;border-style:solid;height:26px;left:1416px;top:98px;width:144px" data-node-id="1:7" data-name="lk">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:0;color:#f2f2f2;font-size:15px;top:-0.5px;white-space:nowrap" data-node-id="1:8">
            Hub Q&amp;A 전체 보기 →
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#262626;border-style:solid;border-top-width:1px;height:110px;left:360px;top:152px;width:568px" data-node-id="1:9" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:28.5px;left:0;color:#ffd21f;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:10">
            Q
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:29px;left:26px;color:#f2f2f2;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:11">
            Continue 후 다음 화면이 안 나와요
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:28px;color:#8c8c8c;font-size:15px;top:60.5px;width:533px" data-node-id="1:12">
            서버 URL 확인. 앞뒤 공백, 마지막 /mcp 누락이 가장 흔한 원인. 직접 입력하지 않고 복사·붙여넣기.
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#262626;border-style:solid;border-top-width:1px;height:110px;left:992px;top:152px;width:568px" data-node-id="1:13" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:28.5px;left:0;color:#ffd21f;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:14">
            Q
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:29px;left:26px;color:#f2f2f2;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:15">
            Allow 대신 로그인 화면이 떠요
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:28px;color:#8c8c8c;font-size:15px;top:60.5px;width:539px" data-node-id="1:16">
            정상 동작. Xconda에 로그인하지 않은 상태라 로그인 화면이 먼저 표시. 로그인 후 허용 창 표시.
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#262626;border-style:solid;border-top-width:1px;height:110px;left:360px;top:290px;width:568px" data-node-id="1:17" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:28.5px;left:0;color:#ffd21f;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:18">
            Q
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:29px;left:26px;color:#f2f2f2;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:19">
            Claude가 Xconda를 안 쓰고 대답해요
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:28px;color:#8c8c8c;font-size:15px;top:60.5px;width:529px" data-node-id="1:20">
            채팅창 + 버튼(도구 메뉴)에서 Xconda 켜짐 확인. 요청 앞에 "Xconda로"를 붙이면 확실하게 사용.
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#262626;border-style:solid;border-top-width:1px;height:110px;left:992px;top:290px;width:568px" data-node-id="1:21" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:28.5px;left:0;color:#ffd21f;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:22">
            Q
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:29px;left:26px;color:#f2f2f2;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:23">
            이미지 주소를 넣었는데 실패해요
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:28px;color:#8c8c8c;font-size:15px;top:60.5px;width:536px" data-node-id="1:24">
            페이지 주소가 아닌 이미지 주소 필요. 이미지 위 오른쪽 클릭 → 이미지 주소 복사. 보통 .jpg, .png로 끝남.
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#262626;border-style:solid;border-top-width:1px;height:110px;left:360px;top:428px;width:568px" data-node-id="1:25" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:28.5px;left:0;color:#ffd21f;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:26">
            Q
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:29px;left:26px;color:#f2f2f2;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:27">
            잔액이 안 바뀌어요
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:28px;color:#8c8c8c;font-size:15px;top:60.1px;width:505px" data-node-id="1:28">
            Xconda 화면은 자동 새로고침 없음. F5(맥은 Cmd+R)로 새로고침. 그래도 같으면 Claude 대화창에서 생성 진행 여부 확인.
          </p>
        </div>
        <div style="word-break:break-word;position:absolute;border-color:#262626;border-style:solid;border-top-width:1px;height:110px;left:992px;top:428px;width:568px" data-node-id="1:29" data-name="box">
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:28.5px;left:0;color:#ffd21f;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:30">
            Q
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:29px;left:26px;color:#f2f2f2;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:31">
            크레딧은 얼마나 차감되나요
          </p>
          <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:28px;color:#8c8c8c;font-size:15px;top:60.1px;width:525px" data-node-id="1:32">
            Xconda 웹에서 생성할 때와 같은 기준으로 차감. 예: Auto Angle 뒷모습 1장 59 크레딧.
          </p>
        </div>
        <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#262626;border-style:solid;height:103px;left:360px;top:581.6px;width:1200px" data-node-id="1:33" data-name="card">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:29px;left:32px;color:#f2f2f2;font-size:18px;top:23.5px;white-space:nowrap" data-node-id="1:34">
            해결되지 않았나요?
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:32px;color:#8c8c8c;font-size:15px;top:52.3px;white-space:nowrap" data-node-id="1:35">
            연결 화면에서 상태 확인 후 문의
          </p>
          <div style="position:absolute;border-width:1px;border-color:#3a3a3a;border-style:solid;height:46px;left:913px;top:27.4px;width:129px" data-node-id="1:36" data-name="o">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:18px;color:#f2f2f2;font-size:15px;top:9.5px;white-space:nowrap" data-node-id="1:37">
              연결 상태 확인
            </p>
          </div>
          <div style="position:absolute;background-color:#ffd21f;height:46px;left:1052.4px;top:27.4px;width:113.6px" data-node-id="1:38" data-name="y">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:24px;left:20px;color:#111;font-size:15px;top:10.5px;white-space:nowrap" data-node-id="1:39">
              문의하기 →
            </p>
          </div>
        </div>
        <div style="position:absolute;background-color:#121212;border-color:#222;border-style:solid;border-top-width:1px;height:349px;left:0;top:715px;width:1920px" data-node-id="1:40" data-name="box">
          <div style="position:absolute;background-color:#ffd21f;height:2px;left:360px;top:88.7px;width:18px" data-node-id="1:41" data-name="box" />
          <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:388px;color:#8c8c8c;font-size:12px;top:79.5px;letter-spacing:1.7px;white-space:nowrap" data-node-id="1:42">
            START · 약 1분
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:53px;left:360px;color:#f2f2f2;font-size:44px;top:112.8px;white-space:nowrap" data-node-id="1:43">
            지금 Claude에
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:53px;left:360px;color:#f2f2f2;font-size:44px;top:165.5px;white-space:nowrap" data-node-id="1:44">
            Xconda를 연결하세요.
          </p>
          <div style="position:absolute;left:1000px;width:16px;height:16px;top:76.5px" data-node-id="1:45" data-name="claude-logo">
            <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgClaudeLogo" title="아이콘 자리 표시자 (피그마 에셋 imgClaudeLogo)" />
          </div>
          <div style="position:absolute;border-color:#555;border-bottom-width:1px;border-style:solid;height:26px;left:1024px;top:71.5px;width:157.7px" data-node-id="1:47" data-name="lk">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:0;color:#f2f2f2;font-size:15px;top:-0.5px;white-space:nowrap" data-node-id="1:48">
              Claude 설정 바로가기 ↗
            </p>
          </div>
          <div style="position:absolute;background-color:#0a0a0a;border-width:1px;border-color:#333;border-style:solid;height:52px;left:1000px;top:109.5px;width:560px" data-node-id="1:49" data-name="cmd">
            <div style="position:absolute;height:50px;left:0;overflow:clip;top:0;width:506px" data-node-id="1:50" data-name="t">
              <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:24px;left:18px;color:#f2f2f2;font-size:15px;top:13px;white-space:nowrap" data-node-id="1:51">
                https://mcp.xconda.ai/mcp
              </p>
            </div>
            <div style="position:absolute;border-color:#333;border-left-width:1px;border-style:solid;height:50px;left:506px;top:0;width:52px" data-node-id="1:52" data-name="c">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:29px;left:19px;color:#aaa;font-size:18px;top:10px;white-space:nowrap" data-node-id="1:53">
                ⧉
              </p>
            </div>
          </div>
          <NuxtLink to="/mcp/connect" class="mcp-btn-link" style="position:absolute;background-color:#ffd21f;height:46px;left:1000px;top:181.5px;width:145.4px" data-node-id="1:54" data-name="y">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:24px;left:20px;color:#111;font-size:15px;top:10.5px;white-space:nowrap" data-node-id="1:55">
              연결 화면으로 →
            </p>
          </NuxtLink>
          <div style="position:absolute;border-width:1px;border-color:#3a3a3a;border-style:solid;height:46px;left:1155.4px;top:181.5px;width:129.6px" data-node-id="1:56" data-name="o">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:18px;color:#f2f2f2;font-size:15px;top:9.5px;white-space:nowrap" data-node-id="1:57">
              가이드 영상 ↗
            </p>
          </div>
        </div>
      </div>
      <div style="position:absolute;background-color:#0e0e0e;height:1102px;left:0;overflow:clip;top:0;width:1920px" data-node-id="1:58" data-name="히어로">
        <div style="position:absolute;border-color:#222;border-bottom-width:1px;border-style:solid;height:64px;left:0;top:0;width:1920px" data-node-id="1:59" data-name="hd">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:36.4px;left:360px;color:#ffd21f;font-size:22.7px;top:12.5px;white-space:nowrap" data-node-id="1:60">
            X
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:35.4px;left:374.5px;color:#f2f2f2;font-size:22px;top:13px;white-space:nowrap" data-node-id="1:61">
            conda
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.3px;left:749px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:62">
            Studio
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.5px;left:824px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:63">
            Library
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22px;left:902px;color:#8c8c8c;font-size:14px;top:20.3px;white-space:nowrap" data-node-id="1:64">
            Pricing
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.5px;left:979.6px;font-size:14px;color:#fff;top:19.8px;white-space:nowrap" data-node-id="1:65">
            MCP
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.7px;left:1041px;color:#8c8c8c;font-size:14px;top:19.8px;white-space:nowrap" data-node-id="1:66">
            Guide
          </p>
          <div style="position:absolute;border-width:1px;border-color:#3a3a3a;border-style:solid;height:38.4px;left:1388px;top:12.3px;width:69.3px" data-node-id="1:67" data-name="o">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.5px;left:14px;color:#f2f2f2;font-size:14px;top:6.5px;white-space:nowrap" data-node-id="1:68">
              Log in
            </p>
          </div>
          <div style="position:absolute;background-color:#ffd21f;height:38.4px;left:1467px;top:12.3px;width:93px" data-node-id="1:69" data-name="y">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:22.3px;left:14px;color:#111;font-size:14px;top:7.5px;white-space:nowrap" data-node-id="1:70">
              Start free
            </p>
          </div>
        </div>
        <p style="transform:translateX(-50%);word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:64.4px;left:960px;color:#f2f2f2;font-size:56px;text-align:center;top:166px;letter-spacing:-1px;white-space:nowrap" data-node-id="1:71">
          Claude에서 바로 이미지·영상 생성
        </p>
        <p style="transform:translateX(-50%);word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:30.4px;left:959.8px;color:#8c8c8c;font-size:19px;text-align:center;top:242.6px;white-space:nowrap" data-node-id="1:72">
          서버 URL 하나로 연결. 대화 속 요청 그대로 생성, 결과물은 Library에 자동 저장.
        </p>
        <div style="position:absolute;background-color:#0a0a0a;border-width:1px;border-color:#333;border-style:solid;height:52px;left:680px;top:300px;width:560px" data-node-id="1:73" data-name="cmd">
          <div style="position:absolute;height:50px;left:0;overflow:clip;top:0;width:506px" data-node-id="1:74" data-name="t">
            <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:24px;left:18px;color:#f2f2f2;font-size:15px;top:13px;white-space:nowrap" data-node-id="1:75">
              https://mcp.xconda.ai/mcp
            </p>
          </div>
          <div style="position:absolute;border-color:#333;border-left-width:1px;border-style:solid;height:50px;left:506px;top:0;width:52px" data-node-id="1:76" data-name="c">
            <div style="position:absolute;left:17.5px;width:16px;height:16px;top:16.6px" data-node-id="1:77" data-name="icon">
              <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon" title="아이콘 자리 표시자 (피그마 에셋 imgIcon)" />
            </div>
          </div>
        </div>
        <div style="position:absolute;left:803px;width:16px;height:16px;top:372px" data-node-id="1:80" data-name="claude-logo">
          <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgClaudeLogo" title="아이콘 자리 표시자 (피그마 에셋 imgClaudeLogo)" />
        </div>
        <div style="position:absolute;border-color:#555;border-bottom-width:1px;border-style:solid;height:26px;left:827px;top:367px;width:157.7px" data-node-id="1:82" data-name="lk">
          <p style="transform:translateX(-50%);word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:78.85px;color:#f2f2f2;font-size:15px;text-align:center;top:-0.5px;white-space:nowrap" data-node-id="1:83">
            Claude 설정 바로가기 ↗
          </p>
        </div>
        <p style="transform:translateX(-50%);word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:22.6px;left:992px;color:#8c8c8c;font-size:14px;text-align:center;top:366.5px;white-space:nowrap" data-node-id="1:84">
          ·
        </p>
        <div style="position:absolute;border-color:#555;border-bottom-width:1px;border-style:solid;height:23px;left:999px;top:367px;width:118px" data-node-id="1:85" data-name="lk">
          <p style="transform:translateX(-50%);word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:59px;color:#f2f2f2;font-size:15px;text-align:center;top:-1.5px;white-space:nowrap" data-node-id="1:86">
            3단계 연결 방법 ↓
          </p>
        </div>
        <div style="position:absolute;background-color:#151515;border-width:1px;border-color:#2e2e2e;border-style:solid;height:520px;left:550px;top:457px;width:820px" data-node-id="1:87" data-name="box">
          <div style="position:absolute;border-color:#262626;border-bottom-width:1px;border-style:solid;height:34px;left:0;top:0;width:818px" data-node-id="1:88" data-name="box">
            <div style="position:absolute;background-color:#3a3a3a;left:14px;border-radius:4.5px;width:9px;height:9px;top:12px" data-node-id="1:89" data-name="box" />
            <div style="position:absolute;background-color:#3a3a3a;left:30px;border-radius:4.5px;width:9px;height:9px;top:12px" data-node-id="1:90" data-name="box" />
            <div style="position:absolute;background-color:#3a3a3a;left:46px;border-radius:4.5px;width:9px;height:9px;top:12px" data-node-id="1:91" data-name="box" />
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19.3px;left:72px;color:#8c8c8c;font-size:12px;top:6.5px;white-space:nowrap" data-node-id="1:92">
              Claude
            </p>
          </div>
          <div style="position:absolute;border-color:#262626;border-right-width:1px;border-style:solid;height:484px;left:0;top:34px;width:160px" data-node-id="1:93" data-name="box">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25px;left:14px;color:#ddd;font-size:12px;top:14px;white-space:nowrap" data-node-id="1:94">
              + 새 대화
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:23px;left:14px;color:#8c8c8c;font-size:11px;top:46.9px;white-space:nowrap" data-node-id="1:95">
              최근
            </p>
            <div style="position:absolute;background-color:#222;height:25px;left:6px;top:70.5px;width:147px" data-node-id="1:96" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25px;left:8px;color:#ddd;font-size:12px;top:0;white-space:nowrap" data-node-id="1:97">
                룩북 앵글 작업
              </p>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25px;left:14px;color:#8c8c8c;font-size:12px;top:95.6px;white-space:nowrap" data-node-id="1:98">
              콘티 컷 정리
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25px;left:14px;color:#8c8c8c;font-size:12px;top:121px;white-space:nowrap" data-node-id="1:99">
              캠페인 카피
            </p>
          </div>
          <div style="position:absolute;height:410.4px;left:188px;overflow:clip;top:50px;width:540px" data-node-id="1:100" data-name="box">
            <div style="position:absolute;background-color:#2a2a2a;height:37px;left:364.5px;top:0;width:175.5px" data-node-id="1:101" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:12px;color:#f2f2f2;font-size:13px;top:7px;white-space:nowrap" data-node-id="1:102">
                Xconda로 내 크레딧 알려줘
              </p>
            </div>
            <div style="position:absolute;border-width:1px;border-color:#333;border-style:solid;height:25.6px;left:0;top:47px;width:170.5px" data-node-id="1:103" data-name="mono">
              <div style="position:absolute;background-color:#ffd21f;left:9px;width:13px;height:13px;top:5.3px" data-node-id="1:104" data-name="box">
                <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:700;line-height:14.4px;left:4px;color:#111;font-size:9px;top:-1.2px;white-space:nowrap" data-node-id="1:105">
                  X
                </p>
              </div>
              <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:17.6px;left:29px;color:#f2f2f2;font-size:11px;top:2.5px;white-space:nowrap" data-node-id="1:106">
                Xconda · 크레딧 조회
              </p>
              <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:16.7px;left:153px;color:#22c55e;font-size:10.4px;top:3px;white-space:nowrap" data-node-id="1:107">
                ✓
              </p>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:0;color:#f2f2f2;font-size:13px;top:77.6px;white-space:nowrap" data-node-id="1:108">
              Xconda 크레딧
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:21px;left:86.6px;color:#f2f2f2;font-size:13px;top:77.6px;white-space:nowrap" data-node-id="1:109">
              446
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:109.6px;color:#f2f2f2;font-size:13px;top:77.6px;white-space:nowrap" data-node-id="1:110">
              보유. 연결 정상.
            </p>
            <div style="word-break:break-word;position:absolute;background-color:#2a2a2a;font-family:'Noto Sans KR';font-weight:400;height:57.6px;line-height:21px;left:312px;font-size:13px;top:113.4px;width:228px;white-space:nowrap" data-node-id="1:111" data-name="box">
              <p style="position:absolute;left:12px;color:#f2f2f2;top:7px" data-node-id="1:112">
                이 이미지로 뒷모습 앵글 1장 만들어줘
              </p>
              <p style="position:absolute;left:12px;color:#7aa7ff;top:27.6px" data-node-id="1:113">
                https://…/image.jpg
              </p>
            </div>
            <div style="position:absolute;border-width:1px;border-color:#333;border-style:solid;height:25.6px;left:0;top:181px;width:219px" data-node-id="1:114" data-name="mono">
              <div style="position:absolute;background-color:#ffd21f;left:9px;width:13px;height:13px;top:5px" data-node-id="1:115" data-name="box">
                <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:700;line-height:14.4px;left:4px;color:#111;font-size:9px;top:-0.9px;white-space:nowrap" data-node-id="1:116">
                  X
                </p>
              </div>
              <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:17.6px;left:29px;color:#f2f2f2;font-size:11px;top:2.5px;white-space:nowrap" data-node-id="1:117">
                Xconda · Auto Angle · 38s
              </p>
              <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:16.7px;left:201.6px;color:#22c55e;font-size:10.4px;top:3px;white-space:nowrap" data-node-id="1:118">
                ✓
              </p>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:0;color:#f2f2f2;font-size:13px;top:211.5px;white-space:nowrap" data-node-id="1:119">
              뒷모습 앵글 1장 완료. 59 cr 소모 · 잔여 387.
            </p>
            <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#2e2e2e;border-style:solid;left:0;width:150px;height:150px;top:241.3px" data-node-id="1:120" data-name="이미지 자리" />
            <div style="position:absolute;background-color:#ffd21f1f;height:20px;left:160px;top:371.3px;width:147px" data-node-id="1:121" data-name="mono">
              <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:16px;left:7px;color:#ffd21f;font-size:10px;top:1.5px;white-space:nowrap" data-node-id="1:122">
                Library 저장 · 출처: MCP
              </p>
            </div>
          </div>
          <div style="word-break:break-word;position:absolute;background-color:#1c1c1c;border-width:1px;border-color:#333;border-style:solid;font-weight:400;height:43.6px;left:188px;top:460.6px;width:540px;white-space:nowrap" data-node-id="1:123" data-name="box">
            <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:12px;color:#8c8c8c;font-size:12px;top:11.4px" data-node-id="1:124">
              이어서 요청하기…
            </p>
            <div style="position:absolute;border-width:1px;border-color:#3a3a3a;border-style:solid;font-family:'JetBrains Mono';font-weight:400;height:23.6px;left:430px;top:9px;width:96px" data-node-id="1:125" data-name="mono">
              <p style="position:absolute;line-height:16.7px;left:7px;color:#ffd21f;font-size:10.4px;top:2px" data-node-id="1:126">
                ●
              </p>
              <p style="position:absolute;line-height:17.6px;left:14px;color:#ddd;font-size:11px;top:1.5px" data-node-id="1:127">
                Xconda 켜짐
              </p>
            </div>
          </div>
        </div>
        <div style="position:absolute;background-color:#141414;border-width:1px;border-color:#333;border-style:solid;height:257px;left:1320px;top:607px;width:290px" data-node-id="1:128" data-name="box">
          <div style="position:absolute;border-color:#262626;border-bottom-width:1px;border-style:solid;height:85px;left:0;top:0;width:288px" data-node-id="1:129" data-name="box">
            <div style="position:absolute;background-color:#1c1c1c;border-width:1px;border-color:#333;border-style:solid;height:33px;left:12px;top:10px;width:264px" data-node-id="1:130" data-name="box">
              <div style="position:absolute;left:10px;width:12px;height:12px;top:10px" data-node-id="1:131" data-name="icon">
                <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon1" title="아이콘 자리 표시자 (피그마 에셋 imgIcon1)" />
              </div>
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:30px;color:#ddd;font-size:12px;top:6px;white-space:nowrap" data-node-id="1:134">
                룩북 모델 사진
              </p>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:18px;left:12px;color:#8c8c8c;font-size:11px;top:50.4px;white-space:nowrap" data-node-id="1:135">
              전체
            </p>
            <div style="position:absolute;border-bottom-width:2px;border-style:solid;border-color:#fff;height:22.6px;left:46px;top:51.4px;width:30.4px" data-node-id="1:136" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:18px;left:0;font-size:11px;color:#fff;top:-1px;white-space:nowrap" data-node-id="1:137">
                이미지
              </p>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:18px;left:90.6px;color:#8c8c8c;font-size:11px;top:50.4px;white-space:nowrap" data-node-id="1:138">
              쇼핑
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:18px;left:125px;color:#8c8c8c;font-size:11px;top:50.4px;white-space:nowrap" data-node-id="1:139">
              동영상
            </p>
          </div>
          <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#2a2a2a;border-style:solid;height:72px;left:12px;top:95px;width:84px" data-node-id="1:140" data-name="이미지 자리" />
          <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#ffd21f;border-style:solid;height:72px;left:102px;top:95px;width:84px" data-node-id="1:141" data-name="이미지 자리" />
          <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#2a2a2a;border-style:solid;height:72px;left:192px;top:95px;width:84px" data-node-id="1:142" data-name="이미지 자리" />
          <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#2a2a2a;border-style:solid;height:72px;left:12px;top:173px;width:84px" data-node-id="1:143" data-name="이미지 자리" />
          <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#2a2a2a;border-style:solid;height:72px;left:102px;top:173px;width:84px" data-node-id="1:144" data-name="이미지 자리" />
          <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#2a2a2a;border-style:solid;height:72px;left:192px;top:173px;width:84px" data-node-id="1:145" data-name="이미지 자리" />
          <div style="position:absolute;background-color:#f2f2f2;border-width:4px;border-color:#0e0e0e;border-style:solid;height:110.4px;left:150px;top:147px;width:140px" data-node-id="1:146" data-name="box">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.6px;left:10px;color:#222;font-size:11px;top:4px;white-space:nowrap" data-node-id="1:147">
              새 탭에서 이미지 열기
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.6px;left:10px;color:#222;font-size:11px;top:31.5px;white-space:nowrap" data-node-id="1:148">
              이미지 저장
            </p>
            <div style="position:absolute;background-color:#ffd21f;height:27.6px;left:0;top:55px;width:140px" data-node-id="1:149" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:17.6px;left:10px;color:#222;font-size:11px;top:4px;white-space:nowrap" data-node-id="1:150">
                이미지 주소 복사
              </p>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.6px;left:10px;color:#222;font-size:11px;top:86.7px;white-space:nowrap" data-node-id="1:151">
              이미지 복사
            </p>
          </div>
        </div>
        <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#2e2e2e;border-style:solid;height:283.4px;left:170px;top:747px;width:400px" data-node-id="1:152" data-name="box">
          <div style="position:absolute;border-color:#262626;border-bottom-width:1px;border-style:solid;height:32px;left:0;top:0;width:398px" data-node-id="1:153" data-name="box">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:20px;left:12px;color:#ffd21f;font-size:12.6px;top:5.5px;white-space:nowrap" data-node-id="1:154">
              X
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:19.4px;left:19.3px;color:#f2f2f2;font-size:12px;top:5.5px;white-space:nowrap" data-node-id="1:155">
              conda
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.6px;left:63.3px;color:#8c8c8c;font-size:11px;top:6px;white-space:nowrap" data-node-id="1:156">
              / Studio / Auto Angle
            </p>
            <div style="position:absolute;background-color:#ffd21f1f;height:18.4px;left:259.6px;top:6.5px;width:126.4px" data-node-id="1:157" data-name="mono">
              <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:14.4px;left:6px;color:#ffd21f;font-size:9px;top:1.5px;white-space:nowrap" data-node-id="1:158">
                출처: MCP · Claude 요청
              </p>
            </div>
          </div>
          <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:14.4px;left:12px;color:#8c8c8c;font-size:9px;top:43.5px;white-space:nowrap" data-node-id="1:159">
            원본
          </p>
          <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#2e2e2e;border-style:solid;left:12px;width:168px;height:168px;top:62.6px" data-node-id="1:160" data-name="이미지 자리" />
          <p style="transform:translateX(-50%);word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:21px;left:199px;color:#ffd21f;font-size:13px;text-align:center;top:126px;white-space:nowrap" data-node-id="1:161">
            →
          </p>
          <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:14.4px;left:212px;color:#ffd21f;font-size:9px;top:43.5px;white-space:nowrap" data-node-id="1:162">
            뒷모습 · 완료
          </p>
          <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#ffd21f;border-style:solid;left:212px;width:168px;height:168px;top:62.6px" data-node-id="1:163" data-name="이미지 자리" />
          <div style="position:absolute;border-color:#262626;border-style:solid;border-top-width:1px;height:39px;left:0;top:242.6px;width:398px" data-node-id="1:164" data-name="box">
            <div style="position:absolute;border-width:1px;border-color:#333;border-style:solid;height:22px;left:12px;top:8px;width:36.4px" data-node-id="1:165" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:16px;left:8px;color:#9a9a9a;font-size:10px;top:1.5px;white-space:nowrap" data-node-id="1:166">
                정면
              </p>
            </div>
            <div style="position:absolute;border-width:1px;border-color:#333;border-style:solid;height:22px;left:53.4px;top:8px;width:36.4px" data-node-id="1:167" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:16px;left:8px;color:#9a9a9a;font-size:10px;top:1.5px;white-space:nowrap" data-node-id="1:168">
                측면
              </p>
            </div>
            <div style="position:absolute;border-width:1px;border-color:#ffd21f;border-style:solid;height:22px;left:95px;top:8px;width:45.6px" data-node-id="1:169" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:16px;left:8px;color:#ffd21f;font-size:10px;top:1.5px;white-space:nowrap" data-node-id="1:170">
                뒷모습
              </p>
            </div>
            <div style="position:absolute;border-width:1px;border-color:#333;border-style:solid;height:22px;left:145.4px;top:8px;width:45.6px" data-node-id="1:171" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:16px;left:8px;color:#9a9a9a;font-size:10px;top:1.5px;white-space:nowrap" data-node-id="1:172">
                위에서
              </p>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:16px;left:356px;color:#8c8c8c;font-size:10px;top:10.5px;white-space:nowrap" data-node-id="1:173">
              59 cr
            </p>
          </div>
        </div>
        <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#2e2e2e;border-style:solid;height:40px;left:690px;top:435px;width:309.5px" data-node-id="1:174" data-name="box">
          <div style="position:absolute;background-color:#262626;left:12px;width:22px;height:22px;top:8px" data-node-id="1:175" data-name="box">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:17.6px;left:7.3px;color:#f2f2f2;font-size:11px;top:1.4px;white-space:nowrap" data-node-id="1:176">
              C
            </p>
          </div>
          <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:20px;left:44px;color:#ffd21f;font-size:12.4px;top:8.6px;white-space:nowrap" data-node-id="1:177">
            ⇄
          </p>
          <div style="position:absolute;background-color:#ffd21f;left:61px;width:22px;height:22px;top:8px" data-node-id="1:178" data-name="box">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:17.6px;left:7.6px;color:#111;font-size:11px;top:1.4px;white-space:nowrap" data-node-id="1:179">
              X
            </p>
          </div>
          <div style="position:absolute;background-color:#22c55e;left:93px;width:7px;height:7px;top:17.6px" data-node-id="1:180" data-name="box" />
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:106px;color:#f2f2f2;font-size:12px;top:9.6px;white-space:nowrap" data-node-id="1:181">
            Claude · Xconda 연결됨
          </p>
          <div style="position:absolute;border-color:#333;border-left-width:1px;border-style:solid;height:17.6px;left:245px;top:10.4px;width:51px" data-node-id="1:182" data-name="mono mu">
            <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:17.5px;left:10px;color:#8c8c8c;font-size:11px;top:-0.5px;white-space:nowrap" data-node-id="1:183">
              446 cr
            </p>
          </div>
        </div>
        <div style="position:absolute;border-color:#ffd21f8c;border-style:dashed;border-left-width:1px;height:92.6px;left:923.5px;top:475px;width:1px" data-node-id="1:184" data-name="box" />
        <div style="position:absolute;border-color:#ffd21f8c;border-style:dashed;border-top-width:1px;height:1px;left:909.5px;top:568px;width:14px" data-node-id="1:185" data-name="box" />
        <div style="position:absolute;background-color:#ffd21f;left:920.5px;opacity:0.85;width:6px;height:6px;top:472px" data-node-id="1:186" data-name="box" />
        <div style="position:absolute;background-color:#ffd21f;left:906.5px;opacity:0.85;width:6px;height:6px;top:565px" data-node-id="1:187" data-name="box" />
        <div style="position:absolute;border-color:#ffd21f8c;border-style:dashed;border-top-width:1px;height:1px;left:1299.5px;top:739px;width:20.5px" data-node-id="1:188" data-name="box" />
        <div style="position:absolute;border-color:#ffd21f8c;border-style:dashed;border-left-width:1px;height:74px;left:1299.5px;top:665px;width:1px" data-node-id="1:189" data-name="box" />
        <div style="position:absolute;border-color:#ffd21f8c;border-style:dashed;border-top-width:1px;height:1px;left:1279px;top:665px;width:20.5px" data-node-id="1:190" data-name="box" />
        <div style="position:absolute;background-color:#ffd21f;left:1317px;opacity:0.85;width:6px;height:6px;top:736px" data-node-id="1:191" data-name="box" />
        <div style="position:absolute;background-color:#ffd21f;left:1276px;opacity:0.85;width:6px;height:6px;top:662px" data-node-id="1:192" data-name="box" />
        <div style="position:absolute;border-color:#ffd21f8c;border-style:dashed;border-left-width:1px;height:45.4px;left:500px;top:702px;width:1px" data-node-id="1:193" data-name="box" />
        <div style="position:absolute;border-color:#ffd21f8c;border-style:dashed;border-top-width:1px;height:1px;left:500px;top:702px;width:239px" data-node-id="1:194" data-name="box" />
        <div style="position:absolute;background-color:#ffd21f;left:497px;opacity:0.85;width:6px;height:6px;top:744px" data-node-id="1:195" data-name="box" />
        <div style="position:absolute;background-color:#ffd21f;left:736px;opacity:0.85;width:6px;height:6px;top:699px" data-node-id="1:196" data-name="box" />
        <div style="position:absolute;border-color:#ffd21f8c;border-style:dashed;border-top-width:1px;height:1px;left:570px;top:824.3px;width:169px" data-node-id="1:197" data-name="box" />
        <div style="position:absolute;background-color:#ffd21f;left:567px;opacity:0.85;width:6px;height:6px;top:821.3px" data-node-id="1:198" data-name="box" />
        <div style="position:absolute;background-color:#ffd21f;left:736px;opacity:0.85;width:6px;height:6px;top:821.3px" data-node-id="1:199" data-name="box" />
      </div>
      <div style="position:absolute;background-color:#0e0e0e;height:783px;left:0;overflow:clip;top:1102px;width:1920px" data-node-id="1:200" data-name="3단계로 연결하세요">
        <div style="position:absolute;border-width:1px;border-color:#262626;border-style:solid;left:360px;overflow:clip;width:640px;height:640px;top:72px;background-image:radial-gradient(374px at 30% 20%, rgba(255,210,31,0.1), rgba(0,0,0,0))" data-node-id="1:201" data-name="box">
          <div style="position:absolute;background-color:#262624;height:368px;left:34px;overflow:clip;border-radius:10px;top:135px;width:570.4px" data-node-id="1:202" data-name="box">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:32.4px;left:25.6px;color:#f5f4ef;font-size:20px;top:19.2px;white-space:nowrap" data-node-id="1:203">
              플러그인
            </p>
            <div style="position:absolute;background-color:#30302e;height:30.5px;left:25.6px;border-radius:8px;top:65.5px;width:314px" data-node-id="1:204" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.7px;left:11px;color:#a6a39b;font-size:11px;top:6.3px;white-space:nowrap" data-node-id="1:205">
                ⌕ 검색
              </p>
            </div>
            <div style="position:absolute;background-color:#30302e;height:28.7px;left:347px;border-radius:8px;top:66.4px;width:137px" data-node-id="1:206" data-name="box">
              <div style="position:absolute;background-color:#4a4a46;height:25px;left:1.6px;border-radius:6px;top:1.6px;width:38.7px" data-node-id="1:207" data-name="box">
                <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.7px;left:9.4px;color:#f5f4ef;font-size:11px;top:3.8px;white-space:nowrap" data-node-id="1:208">
                  전체
                </p>
              </div>
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.7px;left:49.5px;color:#f5f4ef;font-size:11px;top:5.4px;white-space:nowrap" data-node-id="1:209">
                커넥터
              </p>
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.5px;left:98.4px;color:#f5f4ef;font-size:11px;top:5.4px;white-space:nowrap" data-node-id="1:210">
                Skills
              </p>
            </div>
            <div style="position:absolute;background-color:#f5f4ef;height:28.7px;left:491px;border-radius:8px;top:66.4px;width:53.5px" data-node-id="1:211" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.7px;left:11px;color:#1f1e1d;font-size:11px;top:5.4px;white-space:nowrap" data-node-id="1:212">
                추가 ⌄
              </p>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:19.3px;left:25.6px;color:#f5f4ef;font-size:12px;top:109.75px;white-space:nowrap" data-node-id="1:213">
              내 플러그인
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:482.4px;color:#f5f4ef;font-size:12px;top:110.25px;white-space:nowrap" data-node-id="1:214">
              모두 보기 →
            </p>
            <div style="position:absolute;border-color:#3a3a37;border-bottom-width:1px;border-style:solid;height:53px;left:25.6px;top:133.6px;width:519px" data-node-id="1:215" data-name="box">
              <div style="position:absolute;background-color:#4a4a46;left:0;border-radius:5px;width:20px;height:20px;top:15.8px" data-node-id="1:216" data-name="box" />
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:31.4px;color:#f5f4ef;font-size:12px;top:7.65px;white-space:nowrap" data-node-id="1:217">
                Google Drive
              </p>
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:16px;left:31.4px;color:#a6a39b;font-size:10px;top:26.75px;white-space:nowrap" data-node-id="1:218">
                커넥터 · 제작: Google
              </p>
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:498.7px;color:#a6a39b;font-size:12px;top:15.65px;white-space:nowrap" data-node-id="1:219">
                ···
              </p>
            </div>
            <div style="position:absolute;border-color:#3a3a37;border-bottom-width:1px;border-style:solid;height:53px;left:25.6px;top:186.4px;width:519px" data-node-id="1:220" data-name="box">
              <div style="position:absolute;background-color:#4a4a46;left:0;border-radius:5px;width:20px;height:20px;top:15.6px" data-node-id="1:221" data-name="box" />
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:31.4px;color:#f5f4ef;font-size:12px;top:7.45px;white-space:nowrap" data-node-id="1:222">
                Notion
              </p>
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:16px;left:31.4px;color:#a6a39b;font-size:10px;top:26.95px;white-space:nowrap" data-node-id="1:223">
                커넥터 · 제작: Notion
              </p>
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:498.7px;color:#a6a39b;font-size:12px;top:15.55px;white-space:nowrap" data-node-id="1:224">
                ···
              </p>
            </div>
            <div style="position:absolute;background-color:#4a4a46;left:25.6px;border-radius:5px;width:20px;height:20px;top:255px" data-node-id="1:225" data-name="box" />
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:57px;color:#f5f4ef;font-size:12px;top:246.65px;white-space:nowrap" data-node-id="1:226">
              Figma
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:16px;left:57px;color:#a6a39b;font-size:10px;top:265.95px;white-space:nowrap" data-node-id="1:227">
              커넥터 · 제작: Figma
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:524.3px;color:#a6a39b;font-size:12px;top:254.75px;white-space:nowrap" data-node-id="1:228">
              ···
            </p>
            <div style="position:absolute;background-color:#30302e;filter:drop-shadow(0px 8px 15px #00000080);height:212px;left:16.4px;border-radius:12px;top:141.5px;width:230px" data-node-id="1:229" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.7px;left:16.6px;color:#a6a39b;font-size:11px;top:12.6px;white-space:nowrap" data-node-id="1:230">
                name@example.com
              </p>
              <div style="position:absolute;background-color:#3a3a37;border-width:1px;border-color:#ffd21f8c;border-style:solid;height:32px;left:7.3px;border-radius:7px;top:36.1px;width:215.3px" data-node-id="1:231" data-name="box">
                <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:9.3px;color:#f5f4ef;font-size:12px;top:5.65px;white-space:nowrap" data-node-id="1:232">
                  ⚙ 설정
                </p>
              </div>
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:16.6px;color:#f5f4ef;font-size:12px;top:73.75px;white-space:nowrap" data-node-id="1:233">
                ⓘ 사용량
              </p>
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:16.6px;color:#f5f4ef;font-size:12px;top:105.75px;white-space:nowrap" data-node-id="1:234">
                ◎ 언어
              </p>
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:16.6px;color:#f5f4ef;font-size:12px;top:137.75px;white-space:nowrap" data-node-id="1:235">
                ? 도움말
              </p>
              <div style="position:absolute;border-color:#3a3a37;border-style:solid;border-top-width:1px;height:1px;left:7.3px;top:167.8px;width:215.3px" data-node-id="1:236" data-name="box" />
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:16.6px;color:#f5f4ef;font-size:12px;top:178.05px;white-space:nowrap" data-node-id="1:237">
                → 로그아웃
              </p>
            </div>
            <div style="position:absolute;background-color:#30302e;filter:drop-shadow(0px 8px 12px #00000080);height:72px;left:424px;border-radius:10px;top:88.3px;width:120.6px" data-node-id="1:238" data-name="box">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.7px;left:16.4px;color:#f5f4ef;font-size:11px;top:11.5px;white-space:nowrap" data-node-id="1:239">
                플러그인 둘러보기
              </p>
              <div style="position:absolute;background-color:#3a3a37;border-width:1px;border-color:#ffd21f8c;border-style:solid;height:30.5px;left:5.4px;border-radius:6px;top:36.1px;width:109.5px" data-node-id="1:240" data-name="box">
                <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.7px;left:11px;color:#f5f4ef;font-size:11px;top:6.1px;white-space:nowrap" data-node-id="1:241">
                  커스텀 커넥터 추가
                </p>
              </div>
            </div>
          </div>
        </div>
        <div style="position:absolute;background-color:#ffd21f;height:2px;left:1080px;top:152px;width:18px" data-node-id="1:242" data-name="box" />
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:19px;left:1108px;color:#8c8c8c;font-size:12px;top:142.8px;letter-spacing:1.7px;white-space:nowrap" data-node-id="1:243">
          CONNECT · 약 1분
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:48px;left:1080px;color:#f2f2f2;font-size:40px;top:176.5px;letter-spacing:-0.4px;white-space:nowrap" data-node-id="1:244">
          3단계로 연결하세요.
        </p>
        <div style="position:absolute;background-color:#333;height:86.4px;left:1084px;top:280.5px;width:1px" data-node-id="1:245" data-name="box" />
        <div style="position:absolute;background-color:#ffd21f;border-width:4px;border-color:#ffd21f26;border-style:solid;left:1080px;width:9px;height:9px;top:273.5px" data-node-id="1:246" data-name="box" />
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:24px;left:1112px;color:#ffd21f;font-size:15px;top:270.5px;white-space:nowrap" data-node-id="1:247">
          01
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:30.4px;left:1140px;font-size:19px;color:#fff;top:263.5px;white-space:nowrap" data-node-id="1:248">
          설정 → 플러그인 → 추가
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:1112px;color:#bdbdbd;font-size:15px;top:300.5px;white-space:nowrap" data-node-id="1:249">
          왼쪽 아래 프로필 → 설정 → 플러그인. 추가 → 커스텀 커넥터 추가
        </p>
        <div style="position:absolute;background-color:#333;height:111.4px;left:1084px;top:371px;width:1px" data-node-id="1:250" data-name="box" />
        <div style="position:absolute;background-color:#0e0e0e;border-width:1px;border-color:#555;border-style:solid;left:1080px;width:9px;height:9px;top:364px" data-node-id="1:251" data-name="box" />
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:24px;left:1112px;color:#666;font-size:15px;top:361px;white-space:nowrap" data-node-id="1:252">
          02
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:30.4px;left:1140px;color:#8c8c8c;font-size:19px;top:354px;white-space:nowrap" data-node-id="1:253">
          서버 URL 붙여넣기
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:1112px;color:#666;font-size:15px;top:390.8px;white-space:nowrap" data-node-id="1:254">
          서버 URL 칸에 붙여넣기 → 계속
        </p>
        <div style="position:absolute;border-color:#666;border-bottom-width:1px;border-style:solid;height:19px;left:1112px;top:419.3px;width:226px" data-node-id="1:255" data-name="mono">
          <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:24px;left:0;color:#f2f2f2;font-size:15px;top:-3px;white-space:nowrap" data-node-id="1:256">
            https://mcp.xconda.ai/mcp
          </p>
        </div>
        <div style="position:absolute;left:1338.5px;width:16px;height:16px;top:419px" data-node-id="1:257" data-name="icon">
          <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon2" title="아이콘 자리 표시자 (피그마 에셋 imgIcon2)" />
        </div>
        <div style="position:absolute;background-color:#0e0e0e;border-width:1px;border-color:#555;border-style:solid;left:1080px;width:9px;height:9px;top:479.3px" data-node-id="1:260" data-name="box" />
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:24px;left:1112px;color:#666;font-size:15px;top:476.3px;white-space:nowrap" data-node-id="1:261">
          03
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:30.4px;left:1140px;color:#8c8c8c;font-size:19px;top:469.3px;white-space:nowrap" data-node-id="1:262">
          이름 확인 → 추가 → 허용
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:1112px;color:#666;font-size:15px;top:506.2px;width:450px" data-node-id="1:263">
          이름 Xconda 확인, 나머지 그대로 → 추가. 허용 창에서 허용하면 연결 완료
        </p>
        <div style="position:absolute;background-color:#ffd21f;height:46px;left:1080px;top:594.7px;width:200.6px" data-node-id="1:264" data-name="y">
          <div style="position:absolute;left:20px;width:18px;height:18px;top:14px" data-node-id="1:265" data-name="claude-logo">
            <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgClaudeLogo1" title="아이콘 자리 표시자 (피그마 에셋 imgClaudeLogo1)" />
          </div>
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:24px;left:48px;color:#111;font-size:15px;top:10.5px;white-space:nowrap" data-node-id="1:267">
            Claude 설정 열기 ↗
          </p>
        </div>
        <div style="position:absolute;border-width:1px;border-color:#3a3a3a;border-style:solid;height:46px;left:1290.6px;top:594.7px;width:111px" data-node-id="1:268" data-name="o">
          <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:18px;color:#f2f2f2;font-size:15px;top:9.5px;white-space:nowrap" data-node-id="1:269">
            가이드 영상
          </p>
        </div>
      </div>
      <div style="position:absolute;background-color:#0e0e0e;height:886px;left:0;overflow:clip;top:1885px;width:1920px" data-node-id="1:270" data-name="요청해보세요">
        <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:360px;color:#8c8c8c;font-size:13px;top:54px;white-space:nowrap" data-node-id="1:271">
          — REQUEST
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:900;line-height:48px;left:360px;color:#f2f2f2;font-size:40px;top:88px;letter-spacing:-0.4px;white-space:nowrap" data-node-id="1:272">
          요청해보세요.
        </p>
        <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:27px;left:360px;color:#8c8c8c;font-size:17px;top:148px;white-space:nowrap" data-node-id="1:273">
          Claude 대화창에 말하듯 요청하면 Xconda 기능이 실행되고, 결과물은 Library에 저장됩니다.
        </p>
        <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#262626;border-style:solid;height:600px;left:360px;top:215px;width:1200px" data-node-id="1:274" data-name="card">
          <div style="position:absolute;height:72px;left:28px;opacity:0.55;top:104px;width:360px" data-node-id="1:275" data-name="box">
            <div style="position:absolute;left:25px;width:22px;height:22px;top:25px" data-node-id="13:2" data-name="icon">
              <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon3" title="아이콘 자리 표시자 (피그마 에셋 imgIcon3)" />
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25.6px;left:61px;color:#555;font-size:16px;top:22px;white-space:nowrap" data-node-id="1:279">
              Turn 360°
            </p>
          </div>
          <div style="position:absolute;height:72px;left:28px;top:184px;width:360px" data-node-id="1:280" data-name="box">
            <div style="position:absolute;left:25px;width:22px;height:22px;top:25px" data-node-id="13:5" data-name="icon">
              <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon4" title="아이콘 자리 표시자 (피그마 에셋 imgIcon4)" />
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25.6px;left:61px;color:#555;font-size:16px;top:22px;white-space:nowrap" data-node-id="1:285">
              이미지 생성
            </p>
          </div>
          <div style="position:absolute;background-color:#1a1a1a;border-width:1px;border-color:#ffd21f73;border-style:solid;height:72px;left:28px;top:264px;width:360px" data-node-id="1:286" data-name="box">
            <div style="position:absolute;left:24px;width:22px;height:22px;top:24px" data-node-id="13:9" data-name="icon">
              <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon5" title="아이콘 자리 표시자 (피그마 에셋 imgIcon5)" />
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:25.6px;left:60px;color:#f2f2f2;font-size:16px;top:21px;white-space:nowrap" data-node-id="1:291">
              앵글 변경
            </p>
          </div>
          <div style="position:absolute;height:72px;left:28px;top:344px;width:360px" data-node-id="1:292" data-name="box">
            <div style="position:absolute;left:25px;width:22px;height:22px;top:25px" data-node-id="13:13" data-name="icon">
              <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon6" title="아이콘 자리 표시자 (피그마 에셋 imgIcon6)" />
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25.6px;left:61px;color:#555;font-size:16px;top:22px;white-space:nowrap" data-node-id="1:295">
              이미지 편집
            </p>
          </div>
          <div style="position:absolute;height:72px;left:28px;opacity:0.55;top:424px;width:360px" data-node-id="1:296" data-name="box">
            <div style="position:absolute;left:25px;width:22px;height:22px;top:25px" data-node-id="13:15" data-name="icon">
              <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon7" title="아이콘 자리 표시자 (피그마 에셋 imgIcon7)" />
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:25.6px;left:61px;color:#555;font-size:16px;top:22px;white-space:nowrap" data-node-id="1:300">
              영상 생성
            </p>
          </div>
          <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#1e1e1e;border-style:solid;height:72px;left:810px;opacity:0.55;top:39px;width:360px" data-node-id="1:301" data-name="box">
            <div style="position:absolute;background-color:#1c1c1c;border-width:1px;border-color:#242424;border-style:solid;left:8px;width:56px;height:56px;top:7px" data-node-id="1:302" data-name="box">
              <div style="position:absolute;left:17px;width:20px;height:20px;top:17px" data-node-id="1:303" data-name="icon">
                <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon8" title="아이콘 자리 표시자 (피그마 에셋 imgIcon8)" />
              </div>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:22.3px;left:78px;color:#555;font-size:14px;top:13.5px;white-space:nowrap" data-node-id="1:306">
              turn_360_01.png
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:78px;color:#444;font-size:12px;top:36.6px;white-space:nowrap" data-node-id="1:307">
              Library 저장됨 · 출처: MCP
            </p>
          </div>
          <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#1e1e1e;border-style:solid;height:72px;left:810px;top:119px;width:360px" data-node-id="1:308" data-name="box">
            <div style="position:absolute;background-color:#1c1c1c;border-width:1px;border-color:#242424;border-style:solid;left:8px;width:56px;height:56px;top:7px" data-node-id="1:309" data-name="box">
              <div style="position:absolute;left:17px;width:20px;height:20px;top:17px" data-node-id="1:310" data-name="icon">
                <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon9" title="아이콘 자리 표시자 (피그마 에셋 imgIcon9)" />
              </div>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:22.3px;left:78px;color:#555;font-size:14px;top:13.5px;white-space:nowrap" data-node-id="1:314">
              portrait_01.png
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:78px;color:#444;font-size:12px;top:36.6px;white-space:nowrap" data-node-id="1:315">
              Library 저장됨 · 출처: MCP
            </p>
          </div>
          <div style="position:absolute;background-color:#1e1e1e;border-width:1px;border-color:#ffd21f99;border-style:solid;height:202px;left:810px;top:199px;width:360px" data-node-id="1:316" data-name="결과 이미지 자리 (16:9)">
            <div style="word-break:break-word;position:absolute;font-weight:400;height:41px;left:0;top:159px;width:358px;white-space:nowrap;background-image:linear-gradient(to bottom, #00000000, #000000bf)" data-node-id="1:317" data-name="caption">
              <p style="position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:21px;left:12px;color:#f2f2f2;font-size:13px;top:9px" data-node-id="1:318">
                back_angle_01.png
              </p>
              <p style="position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:17.6px;left:217px;color:#bdbdbd;font-size:11px;top:12.4px" data-node-id="1:319">
                Library 저장됨 · 출처: MCP
              </p>
            </div>
          </div>
          <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#1e1e1e;border-style:solid;height:72px;left:810px;top:409px;width:360px" data-node-id="1:320" data-name="box">
            <div style="position:absolute;background-color:#1c1c1c;border-width:1px;border-color:#242424;border-style:solid;left:8px;width:56px;height:56px;top:7px" data-node-id="1:321" data-name="box">
              <div style="position:absolute;left:17px;width:20px;height:20px;top:17px" data-node-id="1:322" data-name="icon">
                <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon10" title="아이콘 자리 표시자 (피그마 에셋 imgIcon10)" />
              </div>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:22.4px;left:78px;color:#555;font-size:14px;top:13.5px;white-space:nowrap" data-node-id="1:324">
              cloth_swap_01.png
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:78px;color:#444;font-size:12px;top:36.6px;white-space:nowrap" data-node-id="1:325">
              Library 저장됨 · 출처: MCP
            </p>
          </div>
          <div style="position:absolute;background-color:#121212;border-width:1px;border-color:#1e1e1e;border-style:solid;height:72px;left:810px;opacity:0.55;top:489px;width:360px" data-node-id="1:326" data-name="box">
            <div style="position:absolute;background-color:#1c1c1c;border-width:1px;border-color:#242424;border-style:solid;left:8px;width:56px;height:56px;top:7px" data-node-id="1:327" data-name="box">
              <div style="position:absolute;left:17px;width:20px;height:20px;top:17px" data-node-id="1:328" data-name="icon">
                <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon11" title="아이콘 자리 표시자 (피그마 에셋 imgIcon11)" />
              </div>
            </div>
            <p style="word-break:break-word;position:absolute;font-family:'JetBrains Mono';font-weight:400;line-height:22.3px;left:78px;color:#555;font-size:14px;top:13.5px;white-space:nowrap" data-node-id="1:331">
              walk_01.mp4
            </p>
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:19px;left:78px;color:#444;font-size:12px;top:36.6px;white-space:nowrap" data-node-id="1:332">
              Library 저장됨 · 출처: MCP
            </p>
          </div>
          <div style="position:absolute;background-color:#ffd21f;height:1px;left:388px;opacity:0.6;top:300px;width:62px" data-node-id="1:333" data-name="box" />
          <div style="position:absolute;background-color:#ffd21f;height:1px;left:750px;opacity:0.6;top:300px;width:54px" data-node-id="1:334" data-name="box" />
          <div style="position:absolute;height:9px;left:800px;top:296px;width:8px" data-node-id="1:335" data-name="icon">
            <span class="mcp-icon" style="position:absolute;display:block;top:0;right:0;bottom:0;left:0;max-width:none;width:100%;height:100%" data-node-id="" data-icon="imgIcon12" title="아이콘 자리 표시자 (피그마 에셋 imgIcon12)" />
          </div>
          <div style="position:absolute;background-color:#30302e;border-width:1px;border-color:#45443f;border-style:solid;height:52px;left:450px;border-radius:6px;top:274px;width:300px" data-node-id="1:337" data-name="Claude 입력바">
            <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:400;line-height:24px;left:15px;color:#f5f4ef;font-size:16px;top:13px;white-space:nowrap" data-node-id="1:342">
              하이 앵글로 바꿔줘
            </p>
            <div style="position:absolute;background-color:#f5f4ef;height:18px;left:142px;top:16px;width:2px" data-node-id="17:2" data-name="cursor" />
            <div style="position:absolute;background-color:#4a4944;left:259px;overflow:clip;border-radius:4px;width:32px;height:32px;top:9px" data-node-id="17:3" data-name="send">
              <p style="word-break:break-word;position:absolute;font-family:'Noto Sans KR';font-weight:700;line-height:normal;left:8.5px;color:#e8e6dc;font-size:15px;top:7px;white-space:nowrap" data-node-id="17:4">
                ↑
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </McpCanvas>
</template>
