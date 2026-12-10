<!-- 02 모바일 · ☰ 메뉴 — source: parts/screens-mo-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-02" class="screen" data-title="02 모바일 · ☰ 메뉴" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<div style="width:390px;max-width:100%;margin:0 auto;min-height:844px;background:#0a0a0b;position:relative;display:flex;flex-direction:column">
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
<div style="position:absolute;inset:0;background:rgba(0,0,0,.67);display:flex;align-items:flex-end">
<div style="width:100%;height:653px;background:#141416;border-radius:22px 22px 0 0;padding:16px 16px 22px;overflow-y:auto">
<div style="display:flex;align-items:center;justify-content:space-between">
<strong style="font-size:17px">메뉴</strong>
<button class="btn btn-dark" aria-label="닫기" style="padding:10px 12px">×</button>
</div>
<div style="display:flex;gap:8px;margin:16px 0 12px">
<button class="btn btn-dark" style="flex:1;justify-content:center;min-height:40px">로그인</button>
<button class="btn btn-yellow" style="flex:1;justify-content:center;min-height:40px">가입하기</button>
</div>
<button class="btn btn-yellow" style="display:flex;width:100%;justify-content:center;align-items:center;min-height:40px;margin-bottom:12px">AI에게 제작 맡기기</button>
<nav>
<details open>
<summary style="display:flex;align-items:center;justify-content:space-between;min-height:52px;font-size:15px;cursor:pointer;list-style:none">스튜디오 <span aria-hidden="true">⌃</span></summary>
<div style="padding-left:8px">
<button class="btn btn-dark" style="display:block;width:100%;text-align:left;min-height:40px;margin-bottom:6px">작품 만들기</button>
<button class="btn btn-dark" style="display:block;width:100%;text-align:left;min-height:40px;margin-bottom:6px">Flex Board</button>
<button class="btn btn-dark" style="display:block;width:100%;text-align:left;min-height:40px;margin-bottom:6px">Blocking Board</button>
<button class="btn btn-dark" style="display:block;width:100%;text-align:left;min-height:40px">Turn</button>
</div>
</details>
<button class="btn" style="display:flex;width:100%;align-items:center;justify-content:space-between;min-height:52px;font-size:15px">이미지 <span aria-hidden="true">›</span></button>
<button class="btn" style="display:flex;width:100%;align-items:center;justify-content:space-between;min-height:52px;font-size:15px">영상 <span aria-hidden="true">›</span></button>
<button class="btn" style="display:flex;width:100%;align-items:center;justify-content:space-between;min-height:52px;font-size:15px">오디오 <span aria-hidden="true">›</span></button>
<button class="btn" style="display:flex;width:100%;align-items:center;justify-content:space-between;min-height:52px;font-size:15px">커뮤니티 <span aria-hidden="true">›</span></button>
</nav>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
<button class="btn btn-dark" style="justify-content:center;min-height:40px">프로젝트</button>
<button class="btn btn-dark" style="justify-content:center;min-height:40px">요금제</button>
<button class="btn btn-dark" style="justify-content:center;min-height:40px">허브 ↗</button>
<a class="btn btn-dark" href="#" style="justify-content:center;min-height:40px">무료 체험 ↗</a>
<button class="btn btn-dark" style="justify-content:center;min-height:40px">워크스페이스</button>
<button class="btn btn-dark" style="justify-content:center;min-height:40px">MCP 안내</button>
</div>
<button class="btn" style="display:flex;width:100%;align-items:center;justify-content:space-between;min-height:52px;font-size:15px;margin-top:8px">언어 <span class="muted" style="font-size:13px">한국어</span></button>
<div style="display:flex;justify-content:center;gap:16px;padding:14px 0 0">
<button class="btn" style="font-size:13px">이용약관</button>
<button class="btn" style="font-size:13px">개인정보 처리방침</button>
</div>
</div>
</div>
</div>
</section>
</template>
