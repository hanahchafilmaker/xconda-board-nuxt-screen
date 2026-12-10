<!-- 03 모바일 · S-30 스튜디오 — source: parts/screens-mo-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-03" class="screen" data-title="03 모바일 · S-30 스튜디오" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<div style="width:390px;max-width:100%;margin:0 auto;min-height:844px;background:#0a0a0b;display:flex;flex-direction:column">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e;background:#0a0a0bf0">
<button class="btn btn-dark" aria-label="뒤로" style="padding:10px 12px">←</button>
<strong style="font-size:15px;margin-left:4px">스튜디오</strong>
<span style="flex:1"></span>
<button class="btn btn-dark" aria-label="사용법" style="padding:10px 12px">?</button>
<span class="chip" style="font-size:13px;padding:6px 10px">3,000 크레딧</span>
</header>
<main style="padding:16px 16px 24px">
<p class="muted" style="font-size:13px;margin:0 0 6px">한 편을 처음부터 끝까지</p>
<h1 style="font-size:22px;font-weight:800;margin:0 0 16px;letter-spacing:-.3px">어떻게 시작할까요?</h1>
<div style="display:flex;gap:6px;margin-bottom:16px">
<span class="chip" style="font-size:12.5px"><strong>1</strong>&nbsp; 대본</span>
<span class="chip" style="font-size:12.5px"><strong>2</strong>&nbsp; 인물 · 공간</span>
<span class="chip" style="font-size:12.5px"><strong>3</strong>&nbsp; 연출</span>
<span class="chip" style="font-size:12.5px"><strong>4</strong>&nbsp; 영상으로</span>
</div>
<div style="display:flex;flex-direction:column;gap:8px">
<button class="btn" style="display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#141416;border:1px solid #2a2a2e;border-radius:14px;padding:11px;min-height:76px">
<span class="img-ph" style="width:72px;height:54px;flex:none">대본 썸네일</span>
<span style="flex:1"><strong style="font-size:14px">대본으로 시작 · Flex Board</strong><br><span class="muted" style="font-size:13px;font-weight:400">대본을 컷으로 나누고 컷마다 그림</span></span>
<span aria-hidden="true">›</span>
</button>
<button class="btn" style="display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#141416;border:1px solid #2a2a2e;border-radius:14px;padding:11px;min-height:76px">
<span class="img-ph" style="width:72px;height:54px;flex:none">동선 썸네일</span>
<span style="flex:1"><strong style="font-size:14px">동선부터 · Blocking Board</strong><br><span class="muted" style="font-size:13px;font-weight:400">인물 위치와 카메라를 3D로</span></span>
<span aria-hidden="true">›</span>
</button>
<button class="btn" style="display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#141416;border:1px solid #2a2a2e;border-radius:14px;padding:11px;min-height:76px">
<span class="img-ph" style="width:72px;height:54px;flex:none">공간 썸네일</span>
<span style="flex:1"><strong style="font-size:14px">공간부터 · Turn</strong><br><span class="muted" style="font-size:13px;font-weight:400">사진 한 장으로 360° 세트</span></span>
<span aria-hidden="true">›</span>
</button>
<button class="btn" style="display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#141416;border:1px solid #2a2a2e;border-radius:14px;padding:11px;min-height:76px">
<span class="img-ph" style="width:72px;height:54px;flex:none">인물 썸네일</span>
<span style="flex:1"><strong style="font-size:14px">인물부터 · 캐릭터 시트</strong> <span class="chip" style="font-size:11px;padding:2px 8px">차기</span><br><span class="muted" style="font-size:13px;font-weight:400">얼굴 · 의상 · 소품을 시트로</span></span>
<span aria-hidden="true">›</span>
</button>
<button class="btn" style="display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#141416;border:1px solid #2a2a2e;border-radius:14px;padding:11px;min-height:76px">
<span class="img-ph" style="width:72px;height:54px;flex:none">한 컷 썸네일</span>
<span style="flex:1"><strong style="font-size:14px">바로 한 컷 → 영상 생성</strong><br><span class="muted" style="font-size:13px;font-weight:400">참조 이미지와 설명으로 바로 생성</span></span>
<span aria-hidden="true">›</span>
</button>
</div>
<div style="display:flex;align-items:center;justify-content:space-between;margin:28px 0 12px">
<h2 style="font-size:16px;font-weight:700;margin:0">내 프로젝트</h2>
<button class="btn btn-yellow" style="min-height:40px">+ 새 프로젝트</button>
</div>
<p style="font-size:14px;line-height:1.7;margin:0;color:#d7d7da">아직 프로젝트가 없어요.<br>[+ 새 프로젝트]로 이름과 에피소드 수만 정하면 폴더와 파일 이름이 자동으로 만들어져요.</p>
</main>
<nav style="margin-top:auto;display:flex;background:#0a0a0b;border-top:1px solid #2a2a2e;padding:7px 2px">
<button class="btn" style="flex:1;flex-direction:column;gap:2px;justify-content:center;font-size:12px;color:#FDCB1D">▣<span>스튜디오</span></button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;justify-content:center;font-size:12px">▧<span>이미지</span></button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;justify-content:center;font-size:12px">▦<span>영상</span></button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;justify-content:center;font-size:12px">▤<span>프로젝트</span></button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;justify-content:center;font-size:12px">···<span>더보기</span></button>
</nav>
</div>
</section>
</template>
