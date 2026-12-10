<!-- 01 모바일 · S-00 홈(로그인 전) — source: parts/screens-mo-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-01" class="screen" data-title="01 모바일 · S-00 홈(로그인 전)" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<div style="width:390px;max-width:100%;margin:0 auto;min-height:844px;background:#0a0a0b;display:flex;flex-direction:column">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e;background:#0a0a0bf0">
<div class="img-ph" style="width:104px;height:22px;flex:none">Xconda 로고</div>
<span style="flex:1"></span>
<button class="btn btn-dark">로그인</button>
<button class="btn btn-dark" aria-label="메뉴 열기" style="padding:10px 12px">☰</button>
</header>
<main style="padding:16px 16px 24px">
<p class="muted" style="font-size:13px;margin:0 0 6px">AI로 영상 한 컷부터 작품까지</p>
<h1 style="font-size:22px;font-weight:800;margin:0 0 16px;letter-spacing:-.3px">무엇부터 만들까요?</h1>
<a class="btn btn-yellow" href="#" style="display:flex;gap:8px;align-items:center;min-height:64px;text-align:left;padding:12px 16px;margin-bottom:10px"><span aria-hidden="true">▦</span><span><strong style="font-size:15px">영상 한 컷 만들기</strong><br><span style="font-size:12.5px;font-weight:400;opacity:.75">참조 이미지와 설명으로 바로 생성</span></span></a>
<button class="btn btn-dark" style="display:flex;gap:8px;align-items:center;width:100%;min-height:64px;text-align:left;padding:12px 16px;margin-bottom:10px"><span aria-hidden="true">▤</span><span><strong style="font-size:15px">작품 시작하기</strong><br><span class="muted" style="font-size:12.5px;font-weight:400">시나리오부터 컷까지, 스튜디오에서</span></span></button>
<button class="btn btn-dark" style="display:flex;gap:8px;align-items:center;width:100%;min-height:48px;text-align:left;padding:12px 16px"><span aria-hidden="true">▧</span><span style="font-size:15px">이미지 만들기</span></button>
<div style="display:flex;align-items:baseline;justify-content:space-between;margin:28px 0 12px">
<h2 style="font-size:16px;font-weight:700;margin:0">Xconda로 만든 웹드라마</h2>
<span class="muted" style="font-size:13px">공개 컷</span>
</div>
<div class="card" style="padding:0;overflow:hidden;background:#141416">
<div class="img-ph" style="height:206px;border-radius:0;border:none;position:relative">Division 0 장면<br><span class="chip" style="position:absolute;top:10px;left:10px">방송급 웹드라마</span><span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:52px;height:52px;border-radius:50%;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;font-size:20px">▶</span></div>
<div style="padding:12px 14px 14px">
<strong style="font-size:15px">Division 0</strong>
<p class="muted" style="font-size:13px;margin:2px 0 12px">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p>
<button class="btn btn-dark" style="width:100%;justify-content:center">▶&nbsp; 예시 보기</button>
</div>
</div>
<div style="display:flex;gap:10px;overflow-x:auto;margin-top:12px;padding-bottom:4px">
<div style="flex:none;width:150px">
<div class="img-ph" style="height:83px">목구령 포도청 스틸</div>
<p style="font-size:13px;font-weight:700;margin:6px 0 0">목구령 포도청</p>
<p class="muted" style="font-size:12px;margin:2px 0 0">조선 괴담</p>
</div>
<div style="flex:none;width:150px">
<div class="img-ph" style="height:83px">COLD SIGHT 스틸</div>
<p style="font-size:13px;font-weight:700;margin:6px 0 0">COLD SIGHT</p>
<p class="muted" style="font-size:12px;margin:2px 0 0">설원 SF</p>
</div>
<div style="flex:none;width:150px">
<div class="img-ph" style="height:83px">Toy Farm 스틸</div>
<p style="font-size:13px;font-weight:700;margin:6px 0 0">Toy Farm</p>
<p class="muted" style="font-size:12px;margin:2px 0 0">펠트 스톱모션</p>
</div>
<div style="flex:none;width:150px">
<div class="img-ph" style="height:83px">수묵 조선 액션 스틸</div>
<p style="font-size:13px;font-weight:700;margin:6px 0 0">수묵 조선 액션</p>
<p class="muted" style="font-size:12px;margin:2px 0 0">수묵 액션</p>
</div>
<div style="flex:none;width:150px">
<div class="img-ph" style="height:83px">이상한 나라의 이엘 스틸</div>
<p style="font-size:13px;font-weight:700;margin:6px 0 0">이상한 나라의 이엘</p>
<p class="muted" style="font-size:12px;margin:2px 0 0">한강 야경 판타지</p>
</div>
<a href="#" style="flex:none;width:110px;display:flex;align-items:center;justify-content:center;color:#ececee;text-decoration:none;font-size:13px">더 보기 →</a>
</div>
</main>
<footer style="margin-top:auto;padding:8px 16px 24px;text-align:center">
<div style="display:flex;justify-content:center;gap:16px;margin-bottom:14px">
<button class="btn" style="font-size:13px">이용약관</button>
<button class="btn" style="font-size:13px">개인정보 처리방침</button>
</div>
<p class="muted" style="font-size:12px;line-height:1.7;margin:0">주식회사 큐브베리 · 대표 Jin Seo Lee · 사업자등록번호 480-88-03079<br>광주광역시 동구 충장로 69-12 2층 · +82-70-8095-2302 · cubeberry@cuberry.kr · 업무 시간 09:00~18:00(한국 시간)</p>
</footer>
</div>
</section>
</template>
