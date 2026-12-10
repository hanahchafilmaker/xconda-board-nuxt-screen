<!-- 16 모바일 · 튜토리얼 · 영상 설정(길이) — source: parts/screens-mo-16-21.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-16" class="screen" data-title="16 모바일 · 튜토리얼 · 영상 설정(길이)" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e;background:#0a0a0b">
<button aria-label="뒤로" style="width:40px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:transparent;color:#ececee;font-size:20px;cursor:pointer">‹</button>
<p style="margin:0;font-size:15px;font-weight:800">영상 만들기</p>
<span style="flex:1"></span>
<button aria-label="사용법" style="width:40px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:transparent;color:#ececee;font-size:16px;cursor:pointer">?</button>
<button style="height:40px;padding:0 12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">최근 작업</button>
</header>
<div style="padding:6px 16px 16px">
<p style="margin:14px 0 8px;font-size:14px;font-weight:700">모델</p>
<button style="display:flex;align-items:center;justify-content:space-between;width:100%;min-height:48px;padding:8px 14px;border:1px solid #2a2a2e;border-radius:14px;background:#141416;color:#ececee;text-align:left;cursor:pointer">
<span><span style="font-size:15px;font-weight:700">Seedance 2.5</span> <span style="display:inline-block;padding:2px 8px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;font-size:11.5px;font-weight:400">추천</span><br><span style="font-size:12px;color:#a3a3a9">최대 30초 · ~1080p · 소리 · 참조 30장</span></span>
<span style="color:#a3a3a9">›</span>
</button>
<p style="margin:14px 0 8px;font-size:14px;font-weight:700">생성 방식</p>
<div role="radiogroup" aria-label="생성 방식" style="display:flex;gap:4px;padding:4px;border:1px solid #2e2e33;border-radius:12px;background:#18181b">
<button role="radio" aria-checked="false" style="flex:1;min-width:0;padding:6px 2px;border:none;border-radius:9px;background:transparent;color:#a9a9b0;font-size:12.5px;font-weight:700;cursor:pointer">✎<br>Text</button>
<button role="radio" aria-checked="false" style="flex:1;min-width:0;padding:6px 2px;border:none;border-radius:9px;background:transparent;color:#a9a9b0;font-size:12.5px;font-weight:700;cursor:pointer">▦<br>Image</button>
<button role="radio" aria-checked="true" style="flex:1.4;min-width:0;padding:6px 2px;border:none;border-radius:9px;background:#ffc629;color:#111111;font-size:12.5px;font-weight:700;cursor:pointer">▣<br>Reference</button>
<button role="radio" aria-checked="false" style="flex:1;min-width:0;padding:6px 2px;border:none;border-radius:9px;background:transparent;color:#a9a9b0;font-size:12.5px;font-weight:700;cursor:pointer">✂<br>Edit</button>
<button role="radio" aria-checked="false" style="flex:1.1;min-width:0;padding:6px 2px;border:none;border-radius:9px;background:transparent;color:#a9a9b0;font-size:12.5px;font-weight:700;cursor:pointer">↔<br>Extend</button>
</div>
<p style="margin:12px 0 0;font-size:13px;font-weight:700">Reference to Video</p>
<p style="margin:2px 0 0;font-size:12.5px;color:#a3a3a9">레퍼런스 → 영상 · 인물 · 배경 사진 여러 장을 참조</p>
<div style="display:flex;justify-content:space-between;align-items:baseline;margin:16px 0 8px">
<p style="margin:0;font-size:14px;font-weight:700">참조</p>
<p style="margin:0;font-size:12px;color:#a3a3a9">이미지 0/30 · 영상·오디오도 가능</p>
</div>
<button aria-label="참조 추가" style="width:76px;height:76px;border:1px dashed #ff5a4f99;border-radius:14px;background:#141416;color:#ececee;font-size:28px;cursor:pointer">+</button>
<div style="display:flex;gap:8px;margin-top:12px">
<button style="height:40px;padding:0 12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">에셋 관리 · 묶음</button>
<button style="height:40px;padding:0 12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">파일 올리기</button>
</div>
<div style="display:flex;justify-content:space-between;align-items:baseline;margin:16px 0 8px">
<p style="margin:0;font-size:14px;font-weight:700">장면 설명</p>
<p style="margin:0;font-size:12px;color:#a3a3a9">0자</p>
</div>
<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px">
<span style="font-size:12px;color:#a3a3a9">예시로 채우기</span>
<button style="height:32px;padding:0 12px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:12.5px;cursor:pointer">손 · 불덩이</button>
<button style="height:32px;padding:0 12px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:12.5px;cursor:pointer">해안 도로 전기차</button>
<button style="height:32px;padding:0 12px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:12.5px;cursor:pointer">설원 사다리</button>
</div>
<textarea aria-label="장면 설명" rows="4" placeholder="예) 어두운 벽 앞, 남자가 손을 내밀자 불씨가 커진다. 카메라는 고정." style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #2a2a2e;border-radius:14px;background:#141416;color:#ececee;font-size:16px;font-family:inherit;resize:vertical"></textarea>
<hr style="border:none;border-top:1px solid #2a2a2e;margin:16px 0 0">
<div style="display:flex;justify-content:space-between;align-items:baseline;margin:14px 0 8px">
<p style="margin:0;font-size:14px;font-weight:700">설정</p>
<p style="margin:0;font-size:12px;color:#a3a3a9">눌러서 바꾸기</p>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
<button style="height:40px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:13.5px;cursor:pointer"><span style="color:#a3a3a9">비율</span> <b>16:9</b> <span style="color:#a3a3a9;font-size:11px">▾</span></button>
<button style="height:40px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:13.5px;cursor:pointer"><span style="color:#a3a3a9">품질</span> <b>Draft 480p</b> <span style="color:#a3a3a9;font-size:11px">▾</span></button>
<button style="height:40px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:13.5px;cursor:pointer"><span style="color:#a3a3a9">길이</span> <b>선택</b> <span style="color:#a3a3a9;font-size:11px">▾</span></button>
<button style="height:40px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:13.5px;cursor:pointer"><span style="color:#a3a3a9">소리</span> <b>켬</b> <span style="color:#a3a3a9;font-size:11px">▾</span></button>
</div>
</div>
<div style="padding:10px 16px 12px;border-top:1px solid #2a2a2e;background:#0a0a0b">
<div style="display:flex;gap:8px">
<button disabled style="flex:1;height:56px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#77777d;font-size:15px;font-weight:700;cursor:not-allowed">길이를 골라 주세요<br><span style="font-size:12.5px;font-weight:600;opacity:.8">Draft 480p · 길이 선택 전 · 소리</span></button>
<button style="width:70px;height:56px;border:none;border-radius:14px;background:#ffc629;color:#111111;font-size:15px;font-weight:700;cursor:pointer">고르기</button>
</div>
<p style="margin:8px 0 0;font-size:12px;color:#a3a3a9">잔액 3,000</p>
</div>
<aside style="margin:12px 12px 16px;padding:14px;border:1px solid #2a2a2e;border-radius:18px;background:#141416">
<div style="display:flex;align-items:center;gap:8px">
<span style="font-size:18px">⚙</span>
<span style="padding:2px 8px;border-radius:99px;background:#ffc629;color:#111111;font-size:11.5px;font-weight:800">STEP 5 / 7</span>
<span style="flex:1"></span>
<button aria-label="닫기" style="width:36px;height:36px;border:none;border-radius:10px;background:transparent;color:#ececee;font-size:20px;cursor:pointer">×</button>
</div>
<p style="margin:12px 0 4px;font-size:16px;font-weight:700">설정</p>
<p style="margin:0;font-size:14px;line-height:1.55;color:#d8d8dc">비율 · 품질(Draft 480p) · 길이 · 소리를 눌러서 바꿔요. 길이는 미리 정해져 있지 않아 직접 골라야 생성할 수 있어요. 소리는 끌 수 있는 모델에서만 바뀌어요.</p>
<div style="height:4px;margin-top:16px;border-radius:2px;background:#2a2a2e"><div style="width:71%;height:4px;border-radius:2px;background:#ffc629"></div></div>
<div style="display:flex;gap:8px;margin-top:14px">
<button style="height:44px;padding:0 6px;border:none;border-radius:12px;background:transparent;color:#9a9aa2;font-size:14px;font-weight:500;cursor:pointer">건너뛰기</button>
<span style="flex:1"></span>
<button style="height:44px;padding:0 14px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#ececee;font-size:14px;font-weight:700;cursor:pointer">← 이전</button>
<button style="height:44px;padding:0 14px;border:1px solid #ffc629;border-radius:12px;background:#ffc629;color:#111111;font-size:14px;font-weight:700;cursor:pointer">다음 →</button>
</div>
</aside>
</section>
</template>
