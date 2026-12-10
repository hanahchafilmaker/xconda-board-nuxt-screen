<!-- 04 모바일 · S-14 Turn — source: parts/screens-mo-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-04" class="screen" data-title="04 모바일 · S-14 Turn" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<div style="width:390px;max-width:100%;margin:0 auto;min-height:844px;background:#0a0a0b;display:flex;flex-direction:column">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e;background:#0a0a0bf0">
<button class="btn btn-dark" aria-label="뒤로" style="padding:10px 12px">←</button>
<strong style="font-size:15px;margin-left:4px">Turn</strong>
<span style="flex:1"></span>
<button class="btn btn-dark" aria-label="사용법" style="padding:10px 12px">?</button>
<span class="chip" style="font-size:13px;padding:6px 10px">3,000 크레딧</span>
</header>
<main style="padding:16px 16px 24px">
<p class="muted" style="font-size:13px;margin:0 0 6px">사진 1장으로 360° 공간</p>
<h1 style="font-size:22px;font-weight:800;margin:0 0 16px;letter-spacing:-.3px">끌어서 둘러보기</h1>
<div class="img-ph" style="height:220px;border-radius:14px;position:relative">360° 공간 이미지<br><span class="chip" style="position:absolute;left:10px;bottom:10px">← 끌어서 돌리기 →</span></div>
<div style="display:flex;gap:6px;margin-top:12px">
<button class="btn btn-dark" style="min-height:36px">앞</button>
<button class="btn btn-dark" style="min-height:36px">오른쪽</button>
<button class="btn btn-dark" style="min-height:36px">뒤</button>
<button class="btn btn-dark" style="min-height:36px">왼쪽</button>
</div>
<div style="display:flex;gap:8px;margin-top:12px">
<button class="btn btn-dark" style="flex:1;justify-content:center;min-height:48px">이 시점 저장</button>
<button class="btn btn-yellow" style="flex:1;justify-content:center;min-height:48px">영상으로 →</button>
</div>
<p class="muted" style="font-size:13px;margin:16px 0 0">Gemini ○○ 크레딧 × 호출</p>
</main>
<nav style="margin-top:auto;display:flex;background:#0a0a0b;border-top:1px solid #2a2a2e;padding:7px 2px">
<button class="btn" style="flex:1;flex-direction:column;gap:2px;justify-content:center;font-size:12px">▣<span>스튜디오</span></button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;justify-content:center;font-size:12px">▧<span>이미지</span></button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;justify-content:center;font-size:12px">▦<span>영상</span></button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;justify-content:center;font-size:12px">▤<span>프로젝트</span></button>
<button class="btn" style="flex:1;flex-direction:column;gap:2px;justify-content:center;font-size:12px">···<span>더보기</span></button>
</nav>
</div>
</section>
</template>
