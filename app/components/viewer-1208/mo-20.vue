<!-- 20 모바일 · 튜토리얼 · 스튜디오 — source: parts/screens-mo-16-21.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-20" class="screen" data-title="20 모바일 · 튜토리얼 · 스튜디오" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e;background:#0a0a0b">
<button aria-label="뒤로" style="width:40px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:transparent;color:#ececee;font-size:20px;cursor:pointer">‹</button>
<p style="margin:0;font-size:15px;font-weight:800">스튜디오</p>
<span style="flex:1"></span>
<button aria-label="사용법" style="width:40px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:transparent;color:#ececee;font-size:16px;cursor:pointer">?</button>
<button style="height:32px;padding:0 12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">3,000 크레딧</button>
</header>
<div style="padding:16px 16px 20px">
<p style="margin:0;font-size:13px;color:#a3a3a9">한 편을 처음부터 끝까지</p>
<h1 style="margin:4px 0 0;font-size:22px;font-weight:800">어떻게 시작할까요?</h1>
<ol style="display:flex;gap:6px;list-style:none;margin:14px 0 0;padding:0">
<li style="flex:1;text-align:center;font-size:12.5px;color:#d8d8dc"><b style="color:#ffc629">1</b> 대본</li>
<li style="flex:1;text-align:center;font-size:12.5px;color:#d8d8dc"><b style="color:#ffc629">2</b> 인물 · 공간</li>
<li style="flex:1;text-align:center;font-size:12.5px;color:#d8d8dc"><b style="color:#ffc629">3</b> 연출</li>
<li style="flex:1;text-align:center;font-size:12.5px;color:#d8d8dc"><b style="color:#ffc629">4</b> 영상으로</li>
</ol>
<div style="display:flex;flex-direction:column;gap:8px;margin-top:16px">
<button style="display:flex;align-items:center;gap:12px;width:100%;min-height:76px;padding:11px;border:1px solid #2a2a2e;border-radius:16px;background:#141416;color:#ececee;text-align:left;cursor:pointer">
<span class="img-ph" style="width:72px;height:54px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#1c1c1f;color:#8b8b94;font-size:11px;text-align:center">대본 썸네일</span>
<span style="flex:1;min-width:0"><b style="font-size:14px">대본으로 시작 · Flex Board</b><br><span style="font-size:12.5px;color:#a3a3a9">대본을 컷으로 나누고 컷마다 그림</span></span>
<span style="color:#a3a3a9">›</span>
</button>
<button style="display:flex;align-items:center;gap:12px;width:100%;min-height:76px;padding:11px;border:1px solid #2a2a2e;border-radius:16px;background:#141416;color:#ececee;text-align:left;cursor:pointer">
<span class="img-ph" style="width:72px;height:54px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#1c1c1f;color:#8b8b94;font-size:11px;text-align:center">동선 썸네일</span>
<span style="flex:1;min-width:0"><b style="font-size:14px">동선부터 · Blocking Board</b><br><span style="font-size:12.5px;color:#a3a3a9">인물 위치와 카메라를 3D로</span></span>
<span style="color:#a3a3a9">›</span>
</button>
<button style="display:flex;align-items:center;gap:12px;width:100%;min-height:76px;padding:11px;border:1px solid #2a2a2e;border-radius:16px;background:#141416;color:#ececee;text-align:left;cursor:pointer">
<span class="img-ph" style="width:72px;height:54px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#1c1c1f;color:#8b8b94;font-size:11px;text-align:center">공간 썸네일</span>
<span style="flex:1;min-width:0"><b style="font-size:14px">공간부터 · Turn</b><br><span style="font-size:12.5px;color:#a3a3a9">사진 한 장으로 360° 세트</span></span>
<span style="color:#a3a3a9">›</span>
</button>
<button style="display:flex;align-items:center;gap:12px;width:100%;min-height:76px;padding:11px;border:1px solid #2a2a2e;border-radius:16px;background:#141416;color:#ececee;text-align:left;cursor:pointer">
<span class="img-ph" style="width:72px;height:54px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#1c1c1f;color:#8b8b94;font-size:11px;text-align:center">인물 썸네일</span>
<span style="flex:1;min-width:0"><b style="font-size:14px">인물부터 · 캐릭터 시트</b> <span style="display:inline-block;padding:2px 8px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;font-size:11.5px;font-weight:400">차기</span><br><span style="font-size:12.5px;color:#a3a3a9">얼굴 · 의상 · 소품을 시트로</span></span>
<span style="color:#a3a3a9">›</span>
</button>
<button style="display:flex;align-items:center;gap:12px;width:100%;min-height:76px;padding:11px;border:1px solid #2a2a2e;border-radius:16px;background:#141416;color:#ececee;text-align:left;cursor:pointer">
<span class="img-ph" style="width:72px;height:54px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#1c1c1f;color:#8b8b94;font-size:11px;text-align:center">한 컷 썸네일</span>
<span style="flex:1;min-width:0"><b style="font-size:14px">바로 한 컷 → 영상 생성</b><br><span style="font-size:12.5px;color:#a3a3a9">참조 이미지와 설명으로 바로 생성</span></span>
<span style="color:#a3a3a9">›</span>
</button>
</div>
<div style="display:flex;align-items:center;justify-content:space-between;margin-top:20px">
<h2 style="margin:0;font-size:17px;font-weight:700">내 프로젝트</h2>
<button style="height:40px;padding:0 12px;border:none;border-radius:14px;background:#ffc629;color:#111111;font-size:13.5px;font-weight:700;cursor:pointer">+ 새 프로젝트</button>
</div>
<p style="margin:12px 0 0;padding:15px;border:1px solid #2a2a2e;border-radius:16px;background:#141416;font-size:13px;line-height:1.55;color:#d8d8dc">아직 프로젝트가 없어요. [+ 새 프로젝트]로 이름과 에피소드 수만 정하면 폴더와 파일 이름이 자동으로 만들어져요.</p>
</div>
<nav aria-label="하단 메뉴" style="display:flex;border-top:1px solid #2a2a2e;background:#0a0a0b">
<button aria-current="page" style="flex:1;padding:8px 0 10px;border:none;background:transparent;color:#ffc629;font-size:12px;cursor:pointer">▦<br>스튜디오</button>
<button style="flex:1;padding:8px 0 10px;border:none;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer">▧<br>이미지</button>
<button style="flex:1;padding:8px 0 10px;border:none;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer">▶<br>영상</button>
<button style="flex:1;padding:8px 0 10px;border:none;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer">▤<br>프로젝트</button>
<button style="flex:1;padding:8px 0 10px;border:none;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer">···<br>더보기</button>
</nav>
<aside style="margin:12px 12px 16px;padding:14px;border:1px solid #2a2a2e;border-radius:18px;background:#141416">
<div style="display:flex;align-items:center;gap:8px">
<span style="font-size:18px">🎬</span>
<span style="padding:2px 8px;border-radius:99px;background:#ffc629;color:#111111;font-size:11.5px;font-weight:800">STEP 2 / 4</span>
<span style="flex:1"></span>
<button aria-label="닫기" style="width:36px;height:36px;border:none;border-radius:10px;background:transparent;color:#ececee;font-size:20px;cursor:pointer">×</button>
</div>
<p style="margin:12px 0 4px;font-size:16px;font-weight:700">시작할 곳 고르기</p>
<p style="margin:0;font-size:14px;line-height:1.55;color:#d8d8dc">대본이 있으면 Flex Board, 동선·카메라부터 잡으려면 Blocking Board, 공간은 Turn, 인물은 캐릭터 시트(차기)에서 시작해요.</p>
<div style="height:4px;margin-top:16px;border-radius:2px;background:#2a2a2e"><div style="width:50%;height:4px;border-radius:2px;background:#ffc629"></div></div>
<div style="display:flex;gap:8px;margin-top:14px">
<button style="height:44px;padding:0 6px;border:none;border-radius:12px;background:transparent;color:#9a9aa2;font-size:14px;font-weight:500;cursor:pointer">건너뛰기</button>
<span style="flex:1"></span>
<button style="height:44px;padding:0 14px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#ececee;font-size:14px;font-weight:700;cursor:pointer">← 이전</button>
<button style="height:44px;padding:0 14px;border:1px solid #ffc629;border-radius:12px;background:#ffc629;color:#111111;font-size:14px;font-weight:700;cursor:pointer">다음 →</button>
</div>
</aside>
</section>
</template>
