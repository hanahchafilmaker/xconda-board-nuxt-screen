<!-- 19 모바일 · 튜토리얼 · 이미지 생성 수 — source: parts/screens-mo-16-21.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-19" class="screen" data-title="19 모바일 · 튜토리얼 · 이미지 생성 수" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e;background:#0a0a0b">
<button aria-label="뒤로" style="width:40px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:transparent;color:#ececee;font-size:20px;cursor:pointer">‹</button>
<p style="margin:0;font-size:15px;font-weight:800">이미지 만들기</p>
<span style="flex:1"></span>
<button aria-label="사용법" style="width:40px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:transparent;color:#ececee;font-size:16px;cursor:pointer">?</button>
<button style="height:32px;padding:0 12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">3,000 크레딧</button>
</header>
<div style="padding:16px 16px 20px">
<p style="margin:0 0 8px;font-size:14px;font-weight:700">모델</p>
<button style="display:flex;align-items:center;justify-content:space-between;width:100%;min-height:48px;padding:8px 14px;border:1px solid #2a2a2e;border-radius:14px;background:#141416;color:#ececee;text-align:left;cursor:pointer">
<span><span style="font-size:15px;font-weight:700">Seedream 5.5</span> <span style="display:inline-block;padding:2px 8px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;font-size:11.5px;font-weight:400">추천</span><br><span style="font-size:12px;color:#a3a3a9">참조 10장까지 · 1K · 1.5K · 2K · 기본 · New</span></span>
<span style="color:#a3a3a9">›</span>
</button>
<p style="margin:16px 0 8px;font-size:14px;font-weight:700">설명</p>
<textarea aria-label="설명" rows="3" placeholder="해 질 녘 해안 도로, 흰색 전기차와 바다, 광고 사진 같은 햇살" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #2a2a2e;border-radius:14px;background:#141416;color:#ececee;font-size:16px;font-family:inherit;resize:vertical"></textarea>
<div style="display:flex;justify-content:space-between;align-items:baseline;margin:16px 0 8px">
<p style="margin:0;font-size:14px;font-weight:700">설정</p>
<p style="margin:0;font-size:12px;color:#a3a3a9">눌러서 바꾸기</p>
</div>
<div style="display:flex;gap:6px">
<button style="height:40px;padding:0 12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;cursor:pointer"><span style="color:#a3a3a9">비율</span> <b>16:9</b> <span style="color:#a3a3a9">▾</span></button>
<button style="height:40px;padding:0 12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;cursor:pointer"><span style="color:#a3a3a9">화질</span> <b>2K</b> <span style="color:#a3a3a9">▾</span></button>
</div>
<div style="display:flex;justify-content:space-between;align-items:baseline;margin:16px 0 8px">
<p style="margin:0;font-size:14px;font-weight:700">생성 수</p>
<p style="margin:0;font-size:12px;color:#a3a3a9">9장까지</p>
</div>
<div role="radiogroup" aria-label="생성 수" style="display:flex;gap:4px;padding:4px;border:1px solid #2e2e33;border-radius:12px;background:#18181b">
<button role="radio" aria-checked="true" style="flex:1;height:40px;border:none;border-radius:10px;background:#ffc629;color:#111111;font-size:15px;font-weight:700;cursor:pointer">1</button>
<button role="radio" aria-checked="false" style="flex:1;height:40px;border:none;border-radius:10px;background:transparent;color:#a9a9b0;font-size:15px;font-weight:700;cursor:pointer">2</button>
<button role="radio" aria-checked="false" style="flex:1;height:40px;border:none;border-radius:10px;background:transparent;color:#a9a9b0;font-size:15px;font-weight:700;cursor:pointer">3</button>
<button role="radio" aria-checked="false" style="flex:1;height:40px;border:none;border-radius:10px;background:transparent;color:#a9a9b0;font-size:15px;font-weight:700;cursor:pointer">4</button>
<button role="radio" aria-checked="false" style="flex:1;height:40px;border:none;border-radius:10px;background:transparent;color:#a9a9b0;font-size:15px;font-weight:700;cursor:pointer">5</button>
<button role="radio" aria-checked="false" style="flex:1;height:40px;border:none;border-radius:10px;background:transparent;color:#a9a9b0;font-size:15px;font-weight:700;cursor:pointer">6</button>
<button role="radio" aria-checked="false" style="flex:1;height:40px;border:none;border-radius:10px;background:transparent;color:#a9a9b0;font-size:15px;font-weight:700;cursor:pointer">7</button>
<button role="radio" aria-checked="false" style="flex:1;height:40px;border:none;border-radius:10px;background:transparent;color:#a9a9b0;font-size:15px;font-weight:700;cursor:pointer">8</button>
<button role="radio" aria-checked="false" style="flex:1;height:40px;border:none;border-radius:10px;background:transparent;color:#a9a9b0;font-size:15px;font-weight:700;cursor:pointer">9</button>
</div>
<button style="width:100%;height:56px;margin-top:16px;border:none;border-radius:14px;background:#ffc629;color:#111111;font-size:15px;font-weight:700;cursor:pointer">생성 · 1장<br><span style="font-size:12.5px;font-weight:600">Seedream 5.5 · 16:9 · 2K · ○○ 크레딧</span></button>
</div>
<aside style="margin:12px 12px 16px;padding:14px;border:1px solid #2a2a2e;border-radius:18px;background:#141416">
<div style="display:flex;align-items:center;gap:8px">
<span style="font-size:18px">🔢</span>
<span style="padding:2px 8px;border-radius:99px;background:#ffc629;color:#111111;font-size:11.5px;font-weight:800">STEP 4 / 5</span>
<span style="flex:1"></span>
<button aria-label="닫기" style="width:36px;height:36px;border:none;border-radius:10px;background:transparent;color:#ececee;font-size:20px;cursor:pointer">×</button>
</div>
<p style="margin:12px 0 4px;font-size:16px;font-weight:700">생성 수</p>
<p style="margin:0;font-size:14px;line-height:1.55;color:#d8d8dc">한 번에 만들 장수를 칸에서 바로 골라요. Seedream 5.5는 9장까지예요.</p>
<div style="height:4px;margin-top:16px;border-radius:2px;background:#2a2a2e"><div style="width:80%;height:4px;border-radius:2px;background:#ffc629"></div></div>
<div style="display:flex;gap:8px;margin-top:14px">
<button style="height:44px;padding:0 6px;border:none;border-radius:12px;background:transparent;color:#9a9aa2;font-size:14px;font-weight:500;cursor:pointer">건너뛰기</button>
<span style="flex:1"></span>
<button style="height:44px;padding:0 14px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#ececee;font-size:14px;font-weight:700;cursor:pointer">← 이전</button>
<button style="height:44px;padding:0 14px;border:1px solid #ffc629;border-radius:12px;background:#ffc629;color:#111111;font-size:14px;font-weight:700;cursor:pointer">다음 →</button>
</div>
</aside>
</section>
</template>
