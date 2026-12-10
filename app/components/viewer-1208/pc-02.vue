<!-- 02 PC · 가입 창(가입 후 영상 만들기로) — source: parts/screens-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-02" class="screen" data-title="02 PC · 가입 창(가입 후 영상 만들기로)" style="background:#0e0e0f;color:#ececee;max-width:1280px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<div style="position:relative">
<header style="display:flex;align-items:center;gap:6px;padding:12px 20px;border-bottom:1px solid #1a1a1c">
<div class="img-ph" style="width:113px;height:24px;flex:none">Xconda 로고</div>
<button class="btn" style="color:#d7d7da"><span style="color:#FDCB1D">&#8226;</span> 스튜디오 &#9662;</button>
<button class="btn" style="color:#d7d7da">이미지 &#9662;</button>
<button class="btn" style="color:#d7d7da">영상 &#9662;</button>
<button class="btn" style="color:#d7d7da">오디오</button>
<button class="btn" style="color:#d7d7da">커뮤니티</button>
<button class="btn btn-dark">AI에게 물어보기</button>
<span style="flex:1"></span>
<button class="btn btn-dark">로그인</button>
<button class="btn btn-yellow">가입하고 시작하기</button>
</header>
<main style="display:flex;gap:40px;max-width:1240px;margin:0 auto;padding:24px 0 40px">
<div style="width:558px;flex:none;padding-top:140px">
<p style="font-size:14px;color:#d7d7da;margin:0 0 8px">AI로 영상 한 컷부터 작품까지</p>
<h1 style="font-size:40px;font-weight:900;margin:0 0 24px;letter-spacing:-0.5px">무엇부터 만들까요?</h1>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
<button class="btn btn-yellow" style="min-height:78px;justify-content:flex-start;text-align:left;padding:16px">Vibe AI 제작하기</button>
<button class="btn btn-yellow" style="min-height:78px;justify-content:flex-start;text-align:left;padding:16px">영상 한 컷 만들기<br><span style="font-size:12px;font-weight:400">참조 이미지와 설명으로 바로 생성</span></button>
<button class="btn btn-dark" style="min-height:78px;justify-content:flex-start;text-align:left;padding:16px">작품 시작하기<br><span style="font-size:12px;font-weight:400">시나리오부터 컷까지, 스튜디오에서</span></button>
</div>
<button class="btn btn-dark" style="width:100%;justify-content:flex-start;margin-top:12px">이미지 만들기</button>
<p class="muted" style="font-size:13px;margin:20px 0 0">만들기는 가입 후 바로 이어져요.</p>
</div>
<div style="flex:1;min-width:0">
<div class="card" style="padding:0;overflow:hidden;background:#111114">
<div class="img-ph" style="height:360px;border-radius:0;border:none;position:relative">Division 0 장면 스틸 (16:9)<br><span class="chip" style="position:absolute;top:12px;left:12px">방송급 웹드라마</span></div>
<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px">
<div><strong style="font-size:15px">Division 0</strong><p class="muted" style="font-size:13px;margin:2px 0 0">오컬트 스릴러 · 공식 공개 영상 중 한 컷</p></div>
<button class="btn btn-dark">예시 보기</button>
</div>
<div style="padding:0 16px 16px">
<p style="font-size:14px;font-weight:700;margin:0 0 8px">이 컷의 설명</p>
<p style="font-size:13px;line-height:1.6;color:#d8d8dc;margin:0">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서 불씨가 튀기 시작해 주황색 불덩이로 점점 커진다. 카메라는 손 높이에서 고정, 배경은 어둡고 불빛만 밝게.</p>

</div>
</div>
</div>
</main>
<div style="max-width:1240px;margin:0 auto;padding:0 0 24px;display:flex;align-items:center;gap:10px">
<button class="btn btn-dark">커뮤니티 갤러리 &rarr;</button>
<span style="flex:1"></span>
<a href="#" style="color:#9a9aa2;font-size:13px">이용약관</a>
<a href="#" style="color:#9a9aa2;font-size:13px">개인정보 처리방침</a>
</div>
<footer style="max-width:1240px;margin:0 auto;padding:0 0 28px;color:#9a9aa2;font-size:12px;line-height:1.8">
<p style="margin:0"><span style="color:#cfcfd4">Cubeberry Co., Ltd. (주식회사 큐브베리)</span> · 대표 Jin Seo Lee · 사업자등록번호 480-88-03079 · 통신판매업 2026-광주동구-0289</p>
<p style="margin:0">광주광역시 동구 충장로 69-12 2층 (61482) · +82-70-8095-2302 · cubeberry@cuberry.kr · 업무 시간 09:00~18:00(한국 시간)</p>
<p style="margin:0;color:#77777f">Xconda는 주식회사 큐브베리가 개발·운영합니다.</p>
</footer>
<div style="position:absolute;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center">
<div class="card" style="width:420px;background:#161618;padding:21px">
<div style="display:flex;justify-content:space-between;align-items:flex-start">
<h3 style="font-size:18px;margin:0">가입하고 시작하기</h3>
<button class="btn btn-outline">닫기</button>
</div>
<p style="font-size:14px;margin:16px 0">가입하면 고른 화면으로 바로 돌아가요.</p>
<div style="display:flex;gap:8px">
<button class="btn btn-yellow" style="flex:1">가입하고 계속</button>
<button class="btn btn-outline" style="flex:1">이미 계정이 있어요</button>
</div>
<p class="muted" style="font-size:12px;margin:16px 0 0">이용약관 · 개인정보 처리방침</p>
</div>
</div>
</div>
</section>
</template>
