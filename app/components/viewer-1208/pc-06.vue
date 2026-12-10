<!-- 06 PC · S-30 스튜디오 — source: parts/screens-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-06" class="screen" data-title="06 PC · S-30 스튜디오" style="max-width:1280px;margin:0 auto 48px;color:#111111;background:#fff;border:1px solid #e5e5e5">
  <header style="display:flex;align-items:center;gap:8px;padding:12px 20px;border-bottom:1px solid #e5e5e5;flex-wrap:wrap">
    <div class="img-ph" style="width:113px;height:24px">Xconda 로고</div>
    <button class="btn btn-outline">• 스튜디오 ▾</button>
    <button class="btn btn-outline">이미지 ▾</button>
    <button class="btn btn-outline">영상 ▾</button>
    <button class="btn btn-outline">오디오</button>
    <button class="btn btn-outline">커뮤니티</button>
    <button class="btn btn-outline">AI에게 물어보기</button>
    <span style="flex:1"></span>
    <button class="btn btn-outline">🧭 페이지 네비게이션</button>
    <button class="btn btn-outline">🌐 KO</button>
    <button class="btn btn-outline">프로젝트 <span class="chip">29</span></button>
    <button class="btn btn-outline">새 소식</button>
    <span>✦ 52,587</span>
    <button class="btn btn-outline" aria-label="계정 메뉴">J</button>
  </header>
  <div style="display:flex;align-items:flex-start">
    <nav style="width:206px;flex:none;padding:12px 10px;border-right:1px solid #e5e5e5" aria-label="스튜디오 메뉴">
      <input type="search" placeholder="메뉴 찾기" style="width:100%;padding:6px 8px;border:1px solid #e5e5e5;border-radius:6px;margin-bottom:8px" aria-label="메뉴 찾기">
      <p class="muted" style="margin:12px 0 4px">홈</p>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">홈</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">프로젝트 <span class="chip">29</span></button>
      <p class="muted" style="margin:12px 0 4px">스튜디오</p>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px;background:#f7f7f5;font-weight:700">어떻게 시작할까요?</button>
      <p class="muted" style="margin:12px 0 4px">인물·공간 준비</p>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">캐릭터 시트</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">배경 시트</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">Turn</button>
      <p class="muted" style="margin:12px 0 4px">연출 — 둘 중 하나</p>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">Flex Board</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">Blocking Board</button>
      <p class="muted" style="margin:12px 0 4px">이미지</p>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">이미지 생성</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">이미지 업스케일</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">배경 지우기</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">옷 바꾸기</button>
      <p class="muted" style="margin:12px 0 4px">영상</p>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">영상 생성</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">립싱크</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">영상 업스케일</button>
      <p class="muted" style="margin:12px 0 4px">오디오 · 커뮤니티</p>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">오디오</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">커뮤니티</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">전체 도구 보기</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:12px">« 메뉴 접기</button>
    </nav>
    <main style="flex:1;min-width:0;padding:24px 28px">
      <div style="display:flex;align-items:center;gap:12px"><span>스튜디오</span><button class="btn btn-outline">▶ 사용법 따라 하기</button></div>
      <h1 style="font-size:28px;margin:16px 0 8px">어떻게 시작할까요?</h1>
      <p style="color:#666666;margin:0 0 20px">한 편을 만들 때 어디서부터 시작할지 고르세요. 한 컷만 빨리 만들 때는 위쪽 「영상」으로 바로 가면 돼요.</p>
      <ol style="display:flex;gap:8px;list-style:none;padding:0;margin:0 0 24px;flex-wrap:wrap">
        <li><span class="chip">1</span> 대본·아이디어</li>
        <li>→</li>
        <li><span class="chip">2</span> 인물·공간</li>
        <li>→</li>
        <li><span class="chip">3</span> 연출(둘 중 하나)</li>
        <li>→</li>
        <li><span class="chip">4</span> 영상으로 보내기</li>
      </ol>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px">
        <button class="card" style="text-align:left;padding:18px">
          <span class="muted">Flex Board</span>
          <span style="display:block;font-size:20px;font-weight:700;margin:8px 0">대본으로 시작</span>
          <span style="color:#666666">대본을 컷으로 나누고 컷마다 그림을 고쳐요</span>
        </button>
        <button class="card" style="text-align:left;padding:18px">
          <span class="muted">Blocking Board</span>
          <span style="display:block;font-size:20px;font-weight:700;margin:8px 0">동선·카메라부터</span>
          <span style="color:#666666">인물 위치와 카메라를 3D로 먼저 잡아요</span>
        </button>
        <button class="card" style="text-align:left;padding:18px">
          <span class="muted">Turn</span>
          <span style="display:block;font-size:20px;font-weight:700;margin:8px 0">공간부터</span>
          <span style="color:#666666">사진 한 장으로 360° 세트를 만들어요</span>
        </button>
        <button class="card" style="text-align:left;padding:18px">
          <span class="muted">캐릭터 시트</span>
          <span style="display:block;font-size:20px;font-weight:700;margin:8px 0">인물부터</span>
          <span style="color:#666666">얼굴·의상·소품을 시트로 정리해요</span>
        </button>
        <button class="card" style="text-align:left;padding:18px">
          <span class="muted">영상 생성</span>
          <span style="display:block;font-size:20px;font-weight:700;margin:8px 0">바로 한 컷</span>
          <span style="color:#666666">설명과 참조 이미지로 영상 한 컷을 바로 만들어요</span>
        </button>
      </div>
    </main>
  </div>
</section>
</template>
