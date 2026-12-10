<!-- 18 PC · S-17 프로젝트(생성 기록) — source: parts/screens-16-20.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-18" class="screen" data-title="18 PC · S-17 프로젝트(생성 기록)" style="background:#ffffff;color:#111111;max-width:1280px;margin:0 auto 32px;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:6px;padding:12px 20px;border-bottom:1px solid #e5e5e5">
<div class="img-ph" style="width:113px;height:24px;flex:none">Xconda 로고</div>
<button class="btn">• 스튜디오 ▾</button>
<button class="btn">이미지 ▾</button>
<button class="btn">영상 ▾</button>
<button class="btn">오디오</button>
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
<button class="btn" style="width:100%;justify-content:flex-start;background:#111111;color:#ffffff">프로젝트 <span style="margin-left:auto">29</span></button>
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
<button class="btn" style="width:100%;justify-content:flex-start">오디오</button>
<button class="btn" style="width:100%;justify-content:flex-start">커뮤니티</button>
<button class="btn" style="width:100%;justify-content:flex-start">전체 도구 보기</button>
<button class="btn" style="width:100%;justify-content:flex-start;margin-top:12px">« 메뉴 접기</button>
</nav>
<main style="flex:1;min-width:0;padding:24px 28px">
<p style="font-size:14px;margin:0 0 8px"><span class="muted">홈 / 프로젝트</span> <button class="btn btn-outline" style="margin-left:8px">▶ 사용법 따라 하기</button></p>
<h1 style="font-size:30px;margin:0 0 8px">프로젝트</h1>
<p style="font-size:14px;margin:0 0 16px">만든 결과가 날짜별로 모여요. 다시 로그인해도 그대로 있어요.</p>
<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
<button class="btn btn-dark">생성 기록 <span class="chip" style="background:#FDCB1D;border:none">14</span></button>
<button class="btn btn-outline">에셋</button>
<button class="btn btn-outline">전체 <span class="chip">29</span></button>
<button class="btn btn-outline">인물 <span class="chip">11</span></button>
<button class="btn btn-outline">배경 <span class="chip">11</span></button>
<button class="btn btn-outline">소품 <span class="chip">5</span></button>
<button class="btn btn-outline">영상 <span class="chip">2</span></button>
<button class="btn btn-outline">프로젝트별</button>
<button class="btn btn-outline">별도 개발 <span class="chip">8</span></button>
</div>
<p style="font-size:14px;margin:16px 0">생성 기록을 다운로드했다가 다시 올릴 필요 없이, 카드에서 바로 이어서 씁니다.</p>
<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
<select aria-label="범위" style="height:38px;border:1px solid #e5e5e5;border-radius:6px;padding:0 10px;font-size:14px;background:#ffffff"><option>전체</option></select>
<input type="search" placeholder="이름·프로젝트로 찾기" aria-label="이름·프로젝트로 찾기" style="height:38px;border:1px solid #e5e5e5;border-radius:6px;padding:0 12px;font-size:14px;width:260px">
<button class="btn btn-outline">★ 즐겨찾기만</button>
<button class="btn btn-outline">영상만</button>
<span style="flex:1"></span>
<label style="font-size:13px;display:flex;align-items:center;gap:8px">썸네일 <input type="range" aria-label="썸네일 크기" style="width:120px"></label>
</div>
<p style="font-size:14px;margin:16px 0 0"><a href="#" style="color:#111111">AI에게 물어보기 · 계정·워크스페이스 기록에서 이전 영상을 찾아요 →</a></p>
<p class="muted" style="font-size:13px;margin:6px 0 0">1080p 최종 생성 8초 1,808cr</p>
<h2 style="font-size:18px;margin:24px 0 12px">오늘</h2>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">카드와 폰 1인칭 사진</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">카드와 폰 1인칭</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 10px">이미지 생성</p>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">에셋으로 저장</button>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">Flex Board에 쓰기</button>
<button class="btn btn-outline" style="width:100%">영상 만들기</button>
</div>
</article>
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">회색 카드와 폰 사진</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">회색 카드와 폰</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 10px">이미지 생성</p>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">에셋으로 저장</button>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">Flex Board에 쓰기</button>
<button class="btn btn-outline" style="width:100%">영상 만들기</button>
</div>
</article>
</div>
<h2 style="font-size:18px;margin:28px 0 12px">11월 11일</h2>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">집 앞 정면 2K 사진</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">집 앞 정면 2K</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 10px">이미지 생성 · 안3 가족 SUV 광고</p>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">✓ 에셋에 있음</button>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">Flex Board에 쓰기</button>
<button class="btn btn-outline" style="width:100%">영상 만들기</button>
</div>
</article>
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">차 실내 전체 사진</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">차 실내 전체</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 10px">이미지 생성 · 안3 가족 SUV 광고</p>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">✓ 에셋에 있음</button>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">Flex Board에 쓰기</button>
<button class="btn btn-outline" style="width:100%">영상 만들기</button>
</div>
</article>
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">배너 배경(가로) 사진</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">배너 배경(가로)</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 10px">이미지 생성 · Seedream 배너</p>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">에셋으로 저장</button>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">Flex Board에 쓰기</button>
<button class="btn btn-outline" style="width:100%">영상 만들기</button>
</div>
</article>
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">배너 배경(세로) 사진</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">배너 배경(세로)</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 10px">이미지 생성 · Seedream 배너</p>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">에셋으로 저장</button>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">Flex Board에 쓰기</button>
<button class="btn btn-outline" style="width:100%">영상 만들기</button>
</div>
</article>
</div>
<h2 style="font-size:18px;margin:28px 0 12px">11월 10일</h2>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">아기 카시트·쪽쪽이 사진</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">아기 카시트·쪽쪽이</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 10px">이미지 생성 · 안3 가족 SUV 광고</p>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">✓ 에셋에 있음</button>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">Flex Board에 쓰기</button>
<button class="btn btn-outline" style="width:100%">영상 만들기</button>
</div>
</article>
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">2열 카시트 실내 사진</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">2열 카시트 실내</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 10px">Flex Board · 안3 가족 SUV 광고</p>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">에셋으로 저장</button>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">Flex Board에 쓰기</button>
<button class="btn btn-outline" style="width:100%">영상 만들기</button>
</div>
</article>
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">차 실내 운전석 사진</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">차 실내 운전석</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 10px">Flex Board · 안3 가족 SUV 광고</p>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">✓ 에셋에 있음</button>
<button class="btn btn-outline" style="width:100%;margin-bottom:6px">Flex Board에 쓰기</button>
<button class="btn btn-outline" style="width:100%">영상 만들기</button>
</div>
</article>
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">G1 파트1 4차 영상 썸네일</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">G1 파트1 4차 — 잘못 탄 가족</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 2px">영상 생성 · 안3 가족 SUV 광고</p>
<p class="muted" style="font-size:13px;margin:0 0 10px">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p>
<button class="btn btn-yellow" style="width:100%;margin-bottom:6px">1080p로 만들기 · ○○ 크레딧</button>
<button class="btn btn-outline" style="width:100%">이어서 편집</button>
</div>
</article>
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">G2 파트2 바깥 4차 영상 썸네일</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">G2 파트2 바깥 4차</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 2px">영상 생성 · 안3 가족 SUV 광고</p>
<p class="muted" style="font-size:13px;margin:0 0 10px">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p>
<button class="btn btn-yellow" style="width:100%;margin-bottom:6px">1080p로 만들기 · ○○ 크레딧</button>
<button class="btn btn-outline" style="width:100%">이어서 편집</button>
</div>
</article>
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">G3 파트2 실내 1차 영상 썸네일</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">G3 파트2 실내 1차</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 2px">영상 생성 · 안3 가족 SUV 광고</p>
<p class="muted" style="font-size:13px;margin:0 0 10px">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p>
<button class="btn btn-yellow" style="width:100%;margin-bottom:6px">1080p로 만들기 · ○○ 크레딧</button>
<button class="btn btn-outline" style="width:100%">이어서 편집</button>
</div>
</article>
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">G3 파트2 실내 영상 썸네일</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">G3 파트2 실내</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 2px">영상 생성 · 안3 가족 SUV 광고</p>
<p class="muted" style="font-size:13px;margin:0 0 10px">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p>
<button class="btn btn-yellow" style="width:100%;margin-bottom:6px">1080p로 만들기 · ○○ 크레딧</button>
<button class="btn btn-outline" style="width:100%">이어서 편집</button>
</div>
</article>
</div>
<h2 style="font-size:18px;margin:28px 0 12px">11월 9일</h2>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">
<article class="card" style="padding:0;overflow:hidden">
<div class="img-ph" style="height:130px;border:none;border-radius:0">G2 파트2 바깥 3차 영상 썸네일</div>
<div style="padding:12px">
<div style="display:flex;align-items:center;gap:6px"><h3 style="font-size:15px;margin:0">G2 파트2 바깥 3차</h3><button class="btn btn-outline">✎</button></div>
<p class="muted" style="font-size:13px;margin:6px 0 2px">영상 생성 · 안3 가족 SUV 광고</p>
<p class="muted" style="font-size:13px;margin:0 0 10px">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p>
<p style="font-size:13px;margin:0 0 8px">다운로드 링크가 만료됐어요 <button class="btn btn-outline">다시 받기</button></p>
<button class="btn btn-yellow" style="width:100%;margin-bottom:6px">1080p로 만들기 · ○○ 크레딧</button>
<button class="btn btn-outline" style="width:100%">이어서 편집</button>
</div>
</article>
</div>
</main>
</div>
</section>
</template>
