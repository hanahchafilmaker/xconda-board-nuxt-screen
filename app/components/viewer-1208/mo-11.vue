<!-- 11 모바일 · S-17 프로젝트(생성 기록) — source: parts/screens-mo-11-15.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-11" class="screen" data-title="11 모바일 · S-17 프로젝트(생성 기록)" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #1a1a1c">
<button class="btn" style="width:44px;height:44px;padding:0;justify-content:center;font-size:22px" aria-label="뒤로">‹</button>
<strong style="font-size:15px">프로젝트</strong>
<span style="flex:1"></span>
<button class="btn" style="width:44px;height:44px;padding:0;justify-content:center;font-size:18px" aria-label="사용법">🎓</button>
<span style="background:#1c1c1f;border:1px solid #2a2a2e;border-radius:999px;padding:6px 12px;font-size:13px;white-space:nowrap"><strong>3,000</strong> <span style="color:#a3a3a9">크레딧</span></span>
</header>
<main style="padding:16px 16px 24px">
<input type="search" placeholder="프로젝트 · 에피소드 · 씬으로 찾기" aria-label="프로젝트 · 에피소드 · 씬으로 찾기" style="width:100%;box-sizing:border-box;background:#1c1c1f;color:#ececee;border:1px solid #2a2a2e;border-radius:12px;padding:12px;font-size:14px;margin-bottom:12px">
<div role="tablist" aria-label="프로젝트 보기" style="display:flex;background:#141416;border:1px solid #2a2a2e;border-radius:12px;padding:4px;gap:4px;margin-bottom:12px">
<button role="tab" aria-selected="true" style="flex:1;background:#ffc629;color:#111111;border:none;border-radius:9px;padding:10px;font-size:13px;font-weight:700;font-family:inherit">생성 기록</button>
<button role="tab" aria-selected="false" style="flex:1;background:transparent;color:#a3a3a9;border:none;border-radius:9px;padding:10px;font-size:13px;font-family:inherit">에셋</button>
</div>
<p style="font-size:13px;color:#a3a3a9;margin:0 0 16px">다시 로그인해도 만든 결과는 여기 남아 있어요</p>
<div style="background:#141416;border:1px solid #2a2a2e;border-radius:16px;padding:15px">
<strong style="font-size:15px">돈받아드립니다</strong>
<details open style="margin-top:12px">
<summary style="cursor:pointer;font-size:14px;font-weight:700;padding:6px 0">▼ EP01</summary>
<details open style="margin-left:16px">
<summary style="cursor:pointer;font-size:14px;font-weight:700;padding:6px 0">▼ S#07 경비실</summary>
<div style="margin-left:16px;padding:8px 0;border-bottom:1px solid #2a2a2e">
<strong style="font-size:14px">C1</strong>
<p class="muted" style="font-size:12px;margin:4px 0 8px;word-break:break-all">돈받아드립니다_EP01_S07_C1_Draft.mp4</p>
<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
<span style="font-size:12px;color:#ff5a4f">다운로드 링크가 만료됐어요</span>
<button class="btn btn-outline" style="background:#1c1c1f;padding:8px 12px;font-size:13px">다시 받기</button>
</div>
</div>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0;border-bottom:1px solid #2a2a2e;background:none;border-left:none;border-right:none;border-top:none;border-radius:0"><span><strong style="font-size:14px">C2</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP01_S07_C2_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0;background:none;border:none;border-radius:0"><span><strong style="font-size:14px">C3</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP01_S07_C3_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
</details>
<details style="margin-left:16px">
<summary style="cursor:pointer;font-size:14px;font-weight:700;padding:6px 0">▶ S#08 주차장</summary>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0 10px 16px;border-bottom:1px solid #2a2a2e;background:none;border-left:none;border-right:none;border-top:none;border-radius:0"><span><strong style="font-size:14px">C1</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP01_S08_C1_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0 10px 16px;border-bottom:1px solid #2a2a2e;background:none;border-left:none;border-right:none;border-top:none;border-radius:0"><span><strong style="font-size:14px">C2</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP01_S08_C2_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0 10px 16px;background:none;border:none;border-radius:0"><span><strong style="font-size:14px">C3</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP01_S08_C3_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
</details>
</details>
<details style="margin-top:6px">
<summary style="cursor:pointer;font-size:14px;font-weight:700;padding:6px 0">▶ EP02</summary>
<details style="margin-left:16px">
<summary style="cursor:pointer;font-size:14px;font-weight:700;padding:6px 0">▶ S#07 경비실</summary>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0 10px 16px;border-bottom:1px solid #2a2a2e;background:none;border-left:none;border-right:none;border-top:none;border-radius:0"><span><strong style="font-size:14px">C1</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP02_S07_C1_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0 10px 16px;border-bottom:1px solid #2a2a2e;background:none;border-left:none;border-right:none;border-top:none;border-radius:0"><span><strong style="font-size:14px">C2</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP02_S07_C2_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0 10px 16px;background:none;border:none;border-radius:0"><span><strong style="font-size:14px">C3</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP02_S07_C3_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
</details>
<details style="margin-left:16px">
<summary style="cursor:pointer;font-size:14px;font-weight:700;padding:6px 0">▶ S#08 주차장</summary>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0 10px 16px;border-bottom:1px solid #2a2a2e;background:none;border-left:none;border-right:none;border-top:none;border-radius:0"><span><strong style="font-size:14px">C1</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP02_S08_C1_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0 10px 16px;border-bottom:1px solid #2a2a2e;background:none;border-left:none;border-right:none;border-top:none;border-radius:0"><span><strong style="font-size:14px">C2</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP02_S08_C2_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;padding:10px 0 10px 16px;background:none;border:none;border-radius:0"><span><strong style="font-size:14px">C3</strong><br><span class="muted" style="font-size:12px;word-break:break-all">돈받아드립니다_EP02_S08_C3_Draft.mp4</span></span><span style="color:#a3a3a9">›</span></button>
</details>
</details>
</div>
<h2 style="font-size:17px;margin:24px 0 12px">최근 만든 것</h2>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
<button class="btn" style="display:block;padding:0;background:none;border:none;border-radius:12px;overflow:hidden;text-align:left">
<div class="img-ph" style="position:relative;width:100%;height:97px;margin:0">Xconda 광고_C1 썸네일<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;color:#ffffff">▶</span><span style="position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,0.7);border-radius:4px;padding:1px 6px;font-size:11px;color:#ffffff">0:05</span></div>
<span style="display:block;padding:8px 10px"><strong style="font-size:13px;display:block">Xconda 광고_C1</strong><span class="muted" style="font-size:12px;display:block;margin-top:2px">와이드 · 해안 도로를 달리는 흰색 전기차</span></span>
</button>
<button class="btn" style="display:block;padding:0;background:none;border:none;border-radius:12px;overflow:hidden;text-align:left">
<div class="img-ph" style="position:relative;width:100%;height:97px;margin:0">Xconda 광고_C2 썸네일<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;color:#ffffff">▶</span><span style="position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,0.7);border-radius:4px;padding:1px 6px;font-size:11px;color:#ffffff">0:05</span></div>
<span style="display:block;padding:8px 10px"><strong style="font-size:13px;display:block">Xconda 광고_C2</strong><span class="muted" style="font-size:12px;display:block;margin-top:2px">클로즈업 · 운전대를 잡은 손, 창밖으로 바다</span></span>
</button>
<button class="btn" style="display:block;padding:0;background:none;border:none;border-radius:12px;overflow:hidden;text-align:left">
<div class="img-ph" style="position:relative;width:100%;height:97px;margin:0">Xconda 광고_C3 썸네일<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;color:#ffffff">▶</span><span style="position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,0.7);border-radius:4px;padding:1px 6px;font-size:11px;color:#ffffff">0:05</span></div>
<span style="display:block;padding:8px 10px"><strong style="font-size:13px;display:block">Xconda 광고_C3</strong><span class="muted" style="font-size:12px;display:block;margin-top:2px">미디엄 · 창문 너머로 웃는 운전자</span></span>
</button>
<button class="btn" style="display:block;padding:0;background:none;border:none;border-radius:12px;overflow:hidden;text-align:left">
<div class="img-ph" style="position:relative;width:100%;height:97px;margin:0">Xconda 광고_C4 썸네일<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;color:#ffffff">▶</span><span style="position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,0.7);border-radius:4px;padding:1px 6px;font-size:11px;color:#ffffff">0:05</span></div>
<span style="display:block;padding:8px 10px"><strong style="font-size:13px;display:block">Xconda 광고_C4</strong><span class="muted" style="font-size:12px;display:block;margin-top:2px">와이드 · 바다를 옆에 두고 다가오는 차</span></span>
</button>
<button class="btn" style="display:block;padding:0;background:none;border:none;border-radius:12px;overflow:hidden;text-align:left">
<div class="img-ph" style="position:relative;width:100%;height:97px;margin:0">Xconda 광고_C5 썸네일<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;color:#ffffff">▶</span><span style="position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,0.7);border-radius:4px;padding:1px 6px;font-size:11px;color:#ffffff">0:05</span></div>
<span style="display:block;padding:8px 10px"><strong style="font-size:13px;display:block">Xconda 광고_C5</strong><span class="muted" style="font-size:12px;display:block;margin-top:2px">부감 · 해안 고가 도로를 지나는 차</span></span>
</button>
<button class="btn" style="display:block;padding:0;background:none;border:none;border-radius:12px;overflow:hidden;text-align:left">
<div class="img-ph" style="position:relative;width:100%;height:97px;margin:0">Xconda 광고_C6 썸네일<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;color:#ffffff">▶</span><span style="position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,0.7);border-radius:4px;padding:1px 6px;font-size:11px;color:#ffffff">0:05</span></div>
<span style="display:block;padding:8px 10px"><strong style="font-size:13px;display:block">Xconda 광고_C6</strong><span class="muted" style="font-size:12px;display:block;margin-top:2px">실내 · 선루프 아래 바다를 보는 운전자</span></span>
</button>
</div>
</main>
<nav style="display:flex;border-top:1px solid #2a2a2e;background:#0a0a0b;padding:7px 2px 8px" aria-label="하단 메뉴">
<button class="btn" style="flex:1;flex-direction:column;gap:2px;padding:4px 0;color:#a3a3a9;font-size:12px;background:none;border:none"><span style="font-size:18px;line-height:1">▣</span>스튜디오</button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;padding:4px 0;color:#a3a3a9;font-size:12px;background:none;border:none"><span style="font-size:18px;line-height:1">🖼</span>이미지</button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;padding:4px 0;color:#a3a3a9;font-size:12px;background:none;border:none"><span style="font-size:18px;line-height:1">🎬</span>영상</button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;padding:4px 0;color:#ffc629;font-size:12px;background:none;border:none"><span style="font-size:18px;line-height:1">📁</span>프로젝트</button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;padding:4px 0;color:#a3a3a9;font-size:12px;background:none;border:none"><span style="font-size:18px;line-height:1">···</span>더보기</button>
</nav>
</section>
</template>
