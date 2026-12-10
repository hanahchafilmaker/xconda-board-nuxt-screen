<!-- 12 모바일 · S-04 요금제 — source: parts/screens-mo-11-15.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-12" class="screen" data-title="12 모바일 · S-04 요금제" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #1a1a1c">
<button class="btn" style="width:44px;height:44px;padding:0;justify-content:center;font-size:22px" aria-label="뒤로">‹</button>
<strong style="font-size:15px">요금제</strong>
<span style="flex:1"></span>
<span style="background:#1c1c1f;border:1px solid #2a2a2e;border-radius:999px;padding:6px 12px;font-size:13px;white-space:nowrap"><strong>3,000</strong> <span style="color:#a3a3a9">크레딧</span></span>
</header>
<main style="padding:16px 16px 24px">
<h1 style="font-size:20px;margin:0 0 8px">모든 기능을 하나의 구독으로</h1>
<p style="font-size:14px;color:#d8d8dc;margin:0 0 16px;line-height:1.6">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
<div role="tablist" aria-label="요금제 종류" style="display:flex;background:#141416;border:1px solid #2a2a2e;border-radius:12px;padding:4px;gap:4px;margin-bottom:12px">
<button role="tab" aria-selected="true" style="flex:1;background:#ffc629;color:#111111;border:none;border-radius:9px;padding:10px;font-size:13px;font-weight:700;font-family:inherit">구독</button>
<button role="tab" aria-selected="false" style="flex:1;background:transparent;color:#a3a3a9;border:none;border-radius:9px;padding:10px;font-size:13px;font-family:inherit">크레딧 팩</button>
</div>
<div role="tablist" aria-label="결제 주기" style="display:flex;background:#141416;border:1px solid #2a2a2e;border-radius:12px;padding:4px;gap:4px;width:260px;margin-bottom:12px">
<button role="tab" aria-selected="true" style="flex:1;background:#ffc629;color:#111111;border:none;border-radius:9px;padding:10px;font-size:13px;font-weight:700;font-family:inherit">월간 결제</button>
<button role="tab" aria-selected="false" style="flex:1;background:transparent;color:#a3a3a9;border:none;border-radius:9px;padding:10px;font-size:13px;font-family:inherit">연간 결제</button>
</div>
<p style="font-size:13px;color:#a3a3a9;margin:0 0 16px">연간 결제도 할인 없이 같은 금액이에요</p>
<div style="background:#141416;border:1px solid #2a2a2e;border-radius:16px;padding:16px;margin-bottom:12px">
<strong style="font-size:18px">Lite</strong>
<p style="margin:12px 0 0"><strong style="font-size:28px">₩○○</strong> <span style="color:#a3a3a9;font-size:14px">/월</span></p>
<p class="muted" style="font-size:12px;margin:4px 0 0">부가세 포함</p>
<p style="font-size:15px;margin:14px 0 12px"><strong>매달 ○○ 크레딧</strong></p>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">Flex Board 이미지</span><strong style="font-size:13px">○○장</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">GPT Image 2</span><strong style="font-size:13px">○○장</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">Turn 360°</span><strong style="font-size:13px">○○회</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">Seedance 2.5 · 1080p</span><strong style="font-size:13px">약 ○○초</strong></div>
<button class="btn" style="width:100%;justify-content:center;background:#1c1c1f;border:1px solid #2a2a2e;border-radius:14px;padding:12px;margin-top:14px;font-size:15px;font-weight:700">Lite 시작하기</button>
</div>
<div style="background:#141416;border:1px solid #ffc629;border-radius:16px;padding:16px;margin-bottom:12px">
<div style="display:flex;justify-content:space-between;align-items:center"><strong style="font-size:18px">Plus</strong><span style="background:#ffc629;color:#111111;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:700">가장 많이 고름</span></div>
<p style="margin:12px 0 0"><strong style="font-size:28px">₩○○</strong> <span style="color:#a3a3a9;font-size:14px">/월</span></p>
<p class="muted" style="font-size:12px;margin:4px 0 0">부가세 포함</p>
<p style="font-size:15px;margin:14px 0 12px"><strong>매달 ○○ 크레딧</strong></p>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">Flex Board 이미지</span><strong style="font-size:13px">○○장</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">GPT Image 2</span><strong style="font-size:13px">○○장</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">Turn 360°</span><strong style="font-size:13px">○○회</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">Seedance 2.5 · 1080p</span><strong style="font-size:13px">약 ○○초</strong></div>
<button class="btn" style="width:100%;justify-content:center;background:#1c1c1f;border:1px solid #2a2a2e;border-radius:14px;padding:12px;margin-top:14px;font-size:15px;font-weight:700">Plus 시작하기</button>
</div>
<div style="background:#141416;border:1px solid #2a2a2e;border-radius:16px;padding:16px;margin-bottom:16px">
<strong style="font-size:18px">Pro</strong>
<p style="margin:12px 0 0"><strong style="font-size:28px">₩○○</strong> <span style="color:#a3a3a9;font-size:14px">/월</span></p>
<p class="muted" style="font-size:12px;margin:4px 0 0">부가세 포함</p>
<p style="font-size:15px;margin:14px 0 12px"><strong>매달 ○○ 크레딧</strong></p>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">Flex Board 이미지</span><strong style="font-size:13px">○○장</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">GPT Image 2</span><strong style="font-size:13px">○○장</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">Turn 360°</span><strong style="font-size:13px">○○회</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">Seedance 2.5 · 1080p</span><strong style="font-size:13px">약 ○○초</strong></div>
<button class="btn" style="width:100%;justify-content:center;background:#1c1c1f;border:1px solid #2a2a2e;border-radius:14px;padding:12px;margin-top:14px;font-size:15px;font-weight:700">Pro 시작하기</button>
</div>
<p style="font-size:13px;color:#a3a3a9;line-height:1.6;margin:0 0 12px">카드의 양은 크레딧을 그 기능에만 다 썼을 때의 예상치예요(Seedance는 1080p 기준). 실제 차감은 생성 화면에 표시돼요.</p>
<p style="font-size:13px;margin:0 0 24px">쓰지 않은 구독 크레딧은 다음 결제일에 사라져요</p>
<h2 style="font-size:17px;margin:0 0 8px">워크스페이스</h2>
<p style="font-size:13px;color:#d8d8dc;margin:0 0 12px">팀과 함께 쓰는 작업 공간이에요. 조직 구독과 Enterprise에서 써요.</p>
<div role="tablist" aria-label="워크스페이스 종류" style="display:flex;background:#141416;border:1px solid #2a2a2e;border-radius:12px;padding:4px;gap:4px;margin-bottom:12px">
<button role="tab" aria-selected="false" style="flex:1;background:transparent;color:#a3a3a9;border:none;border-radius:9px;padding:10px;font-size:13px;font-family:inherit">개인</button>
<button role="tab" aria-selected="true" style="flex:1;background:#ffc629;color:#111111;border:none;border-radius:9px;padding:10px;font-size:13px;font-weight:700;font-family:inherit">조직</button>
<button role="tab" aria-selected="false" style="flex:1;background:transparent;color:#a3a3a9;border:none;border-radius:9px;padding:10px;font-size:13px;font-family:inherit">Enterprise</button>
</div>
<div style="background:#141416;border:1px solid #2a2a2e;border-radius:16px;padding:16px;margin-bottom:24px">
<p style="font-size:13px;color:#a3a3a9;margin:0 0 4px">조직 구독 연간 계약 · 매월 청구</p>
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">워크스페이스 인원(본인 포함)</span><strong style="font-size:13px;text-align:right">Lite 1 · Plus 3 · Pro 5</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">멤버 초대</span><strong style="font-size:13px;text-align:right">Plus 이상</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">조직 프로젝트별 크레딧 배분·회수</span><strong style="font-size:13px">✓</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">조직 프로젝트 예산 요청·승인</span><strong style="font-size:13px">✓</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">내 크레딧을 워크스페이스로 옮기기</span><strong style="font-size:13px">✓</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">만료 예정 크레딧 확인·7일 전 알림</span><strong style="font-size:13px">✓</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">크레딧 추가 요청</span><strong style="font-size:13px;color:#a3a3a9">✕</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">크레딧 기한</span><strong style="font-size:13px;text-align:right">지급일부터 1년</strong></div>
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #2a2a2e"><span style="color:#d8d8dc;font-size:13px">가격</span><strong style="font-size:13px;text-align:right">₩○○ / 년(매월 청구)</strong></div>
</div>
<h2 style="font-size:17px;margin:0 0 12px">자주 묻는 질문</h2>
<details style="border-top:1px solid #2a2a2e;padding:12px 0">
<summary style="cursor:pointer;font-size:14px;font-weight:700;display:flex;justify-content:space-between;align-items:center">환불받을 수 있나요?<span style="color:#a3a3a9">›</span></summary>
<p style="font-size:13px;color:#d8d8dc;line-height:1.6;margin:10px 0 0">결제 후 7일 이내이고 그 결제로 받은 크레딧을 하나도 쓰지 않았을 때 전액 환불해요. 조직에 할당한 크레딧은 사용한 것으로 봐요.</p>
</details>
<details style="border-top:1px solid #2a2a2e;padding:12px 0">
<summary style="cursor:pointer;font-size:14px;font-weight:700;display:flex;justify-content:space-between;align-items:center">조직 연간 계약을 월 할부로 냈어요<span style="color:#a3a3a9">›</span></summary>
<p style="font-size:13px;color:#d8d8dc;line-height:1.6;margin:10px 0 0">첫 할부금만 환불 대상이에요.</p>
</details>
<details style="border-top:1px solid #2a2a2e;padding:12px 0">
<summary style="cursor:pointer;font-size:14px;font-weight:700;display:flex;justify-content:space-between;align-items:center">개인 구독을 해지하면?<span style="color:#a3a3a9">›</span></summary>
<p style="font-size:13px;color:#d8d8dc;line-height:1.6;margin:10px 0 0">다음 결제일부터 자동 결제가 멈춰요. 일할 환불은 없어요.</p>
</details>
<details style="border-top:1px solid #2a2a2e;border-bottom:1px solid #2a2a2e;padding:12px 0">
<summary style="cursor:pointer;font-size:14px;font-weight:700;display:flex;justify-content:space-between;align-items:center">조직 플랜을 중도 해지하면?<span style="color:#a3a3a9">›</span></summary>
<p style="font-size:13px;color:#d8d8dc;line-height:1.6;margin:10px 0 0">해지한 달 말일까지 쓸 수 있고 그 뒤 종료돼요. 남은 할부금은 청구하지 않고, 따로 환불하지 않아요.</p>
</details>
<p style="font-size:13px;margin:16px 0 0">생성이 실패하면 쓴 크레딧은 자동으로 돌아와요(결제 환불과 별개).</p>
</main>
<nav style="display:flex;border-top:1px solid #2a2a2e;background:#0a0a0b;padding:7px 2px 8px" aria-label="하단 메뉴">
<button class="btn" style="flex:1;flex-direction:column;gap:2px;padding:4px 0;color:#a3a3a9;font-size:12px;background:none;border:none"><span style="font-size:18px;line-height:1">▣</span>스튜디오</button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;padding:4px 0;color:#a3a3a9;font-size:12px;background:none;border:none"><span style="font-size:18px;line-height:1">🖼</span>이미지</button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;padding:4px 0;color:#a3a3a9;font-size:12px;background:none;border:none"><span style="font-size:18px;line-height:1">🎬</span>영상</button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;padding:4px 0;color:#a3a3a9;font-size:12px;background:none;border:none"><span style="font-size:18px;line-height:1">📁</span>프로젝트</button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;padding:4px 0;color:#ffc629;font-size:12px;background:none;border:none"><span style="font-size:18px;line-height:1">···</span>더보기</button>
</nav>
</section>
</template>
