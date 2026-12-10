<!-- 17 PC · 오디오 — source: parts/screens-16-20.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-17" class="screen" data-title="17 PC · 오디오" style="background:#ffffff;color:#111111;max-width:1280px;margin:0 auto 32px;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:6px;padding:12px 20px;border-bottom:1px solid #e5e5e5">
<div class="img-ph" style="width:113px;height:24px;flex:none">Xconda 로고</div>
<button class="btn">• 스튜디오 ▾</button>
<button class="btn">이미지 ▾</button>
<button class="btn">영상 ▾</button>
<button class="btn" style="background:#f7f7f5;font-weight:700">오디오</button>
<button class="btn">커뮤니티</button>
<button class="btn">AI에게 물어보기</button>
<span style="flex:1"></span>
<button class="btn btn-outline">🧭 페이지 네비게이션</button>
<input type="search" aria-label="검색" style="width:110px;height:34px;border:1px solid #e5e5e5;border-radius:17px;padding:0 12px;font-size:14px">
<button class="btn btn-outline">🌐 KO</button>
<button class="btn btn-outline">프로젝트 <span class="chip" style="background:#FDCB1D;border:none">29</span></button>
<button class="btn btn-outline">새 소식 <span style="color:#FDCB1D">•</span></button>
<button class="btn btn-yellow">✦ 52,587</button>
<button class="btn btn-dark" style="border-radius:50%;width:34px;height:34px;padding:0;justify-content:center">J</button>
</header>
<div style="display:flex">
<nav style="width:206px;flex:none;border-right:1px solid #e5e5e5;padding:12px 10px">
<input type="search" placeholder="메뉴 찾기" aria-label="메뉴 찾기" style="width:100%;height:33px;border:1px solid #e5e5e5;border-radius:6px;padding:0 11px;font-size:14px;margin-bottom:12px">
<p class="muted" style="font-size:12px;margin:8px 8px 4px">홈</p>
<button class="btn" style="width:100%;justify-content:flex-start">홈</button>
<button class="btn" style="width:100%;justify-content:flex-start">프로젝트 <span style="margin-left:auto">29</span></button>
<p class="muted" style="font-size:12px;margin:12px 8px 4px">스튜디오</p>
<button class="btn" style="width:100%;justify-content:flex-start">어떻게 시작할까요?</button>
<p class="muted" style="font-size:12px;margin:12px 8px 4px">인물·공간 준비</p>
<button class="btn" style="width:100%;justify-content:flex-start">Turn</button>
<p class="muted" style="font-size:12px;margin:12px 8px 4px">연출 — 둘 중 하나</p>
<button class="btn" style="width:100%;justify-content:flex-start">Flex Board</button>
<button class="btn" style="width:100%;justify-content:flex-start">Blocking Board</button>
<p class="muted" style="font-size:12px;margin:12px 8px 4px">이미지</p>
<button class="btn" style="width:100%;justify-content:flex-start">이미지 생성</button>
<button class="btn" style="width:100%;justify-content:flex-start">이미지 업스케일</button>
<button class="btn" style="width:100%;justify-content:flex-start">배경 지우기</button>
<button class="btn" style="width:100%;justify-content:flex-start">옷 바꾸기</button>
<p class="muted" style="font-size:12px;margin:12px 8px 4px">영상</p>
<button class="btn" style="width:100%;justify-content:flex-start">영상 생성</button>
<button class="btn" style="width:100%;justify-content:flex-start">립싱크</button>
<p class="muted" style="font-size:12px;margin:12px 8px 4px">오디오 · 커뮤니티</p>
<button class="btn" style="width:100%;justify-content:flex-start;background:#111111;color:#ffffff">오디오</button>
<button class="btn" style="width:100%;justify-content:flex-start">커뮤니티</button>
<button class="btn" style="width:100%;justify-content:flex-start">전체 도구 보기</button>
<button class="btn" style="width:100%;justify-content:flex-start;margin-top:12px">« 메뉴 접기</button>
</nav>
<main style="flex:1;min-width:0;padding:24px 28px">
<p class="muted" style="font-size:14px;margin:0 0 4px">오디오</p>
<h1 style="font-size:30px;margin:0 0 8px">오디오</h1>
<p style="font-size:14px;margin:0 0 24px">음성·효과음·음악은 기존 SeedAudio에서 만들어요. 립싱크는 영상 › 편집에 있어요.</p>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">
<button class="card btn" style="display:block;text-align:left;padding:19px">
<span style="font-size:13px;font-weight:700;color:#B78F00">SeedAudio</span>
<span style="display:block;font-size:20px;font-weight:700;margin:6px 0 4px">스튜디오</span>
<span class="muted" style="font-size:13px">장면에 맞는 소리를 한곳에서</span>
</button>
<button class="card btn" style="display:block;text-align:left;padding:19px">
<span style="font-size:13px;font-weight:700;color:#B78F00">SeedAudio</span>
<span style="display:block;font-size:20px;font-weight:700;margin:6px 0 4px">보이스</span>
<span class="muted" style="font-size:13px">대사·나레이션 목소리</span>
</button>
<button class="card btn" style="display:block;text-align:left;padding:19px">
<span style="font-size:13px;font-weight:700;color:#B78F00">SeedAudio</span>
<span style="display:block;font-size:20px;font-weight:700;margin:6px 0 4px">드라마</span>
<span class="muted" style="font-size:13px">여러 인물 대화</span>
</button>
<button class="card btn" style="display:block;text-align:left;padding:19px">
<span style="font-size:13px;font-weight:700;color:#B78F00">SeedAudio</span>
<span style="display:block;font-size:20px;font-weight:700;margin:6px 0 4px">템플릿</span>
<span class="muted" style="font-size:13px">자주 쓰는 소리 바로 쓰기</span>
</button>
</div>
<button class="btn btn-outline" style="margin-top:24px">영상 › 립싱크로 가기 →</button>
</main>
</div>
</section>
</template>
