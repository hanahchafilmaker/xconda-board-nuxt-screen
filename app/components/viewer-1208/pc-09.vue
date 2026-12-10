<!-- 09 PC · S-14 Turn — source: parts/screens-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-09" class="screen" data-title="09 PC · S-14 Turn" style="max-width:1280px;margin:0 auto 48px;color:#111111;background:#fff;border:1px solid #e5e5e5">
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
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">어떻게 시작할까요?</button>
      <p class="muted" style="margin:12px 0 4px">인물·공간 준비</p>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">캐릭터 시트</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px">배경 시트</button>
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px;background:#f7f7f5;font-weight:700">Turn</button>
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
      <div style="display:flex;align-items:center;gap:12px"><span>스튜디오 / 이미지 생성 / Turn</span><button class="btn btn-outline">▶ 사용법 따라 하기</button></div>
      <div style="display:flex;align-items:flex-start;gap:12px;margin:12px 0 8px">
        <div style="flex:1">
          <h1 style="font-size:28px;margin:0">Turn</h1>
          <p style="color:#666666;margin:8px 0 0">사진 1장(방향별 최대 4장)으로 360° 공간을 만들고, 원하는 시점을 프레임으로 저장합니다.</p>
        </div>
        <button class="btn btn-outline">사용법</button>
      </div>
      <ol style="display:flex;gap:8px;list-style:none;padding:0;margin:0 0 20px;flex-wrap:wrap">
        <li><span class="chip">✓</span> 레퍼런스</li>
        <li><span class="chip">✓</span> 360° 만들기</li>
        <li><span class="chip">3</span> 시점 고르기</li>
        <li><span class="chip">4</span> 부분 고치기</li>
        <li><span class="chip">5</span> 프레임 저장</li>
      </ol>
      <div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">
        <div class="card" style="width:300px;flex:none;padding:19px">
          <h2 style="font-size:16px;margin:0 0 12px">방향별 사진 1장이면 충분</h2>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px">
            <div class="img-ph" style="height:95px">사진</div>
            <button class="btn btn-outline" style="height:95px">Left<br><span class="muted">+ 선택 (없어도 돼요)</span></button>
            <button class="btn btn-outline" style="height:95px">Right<br><span class="muted">+ 선택 (없어도 돼요)</span></button>
            <button class="btn btn-outline" style="height:95px">Back<br><span class="muted">+ 선택 (없어도 돼요)</span></button>
          </div>
          <label style="display:block;margin-bottom:6px" for="turn-desc-09">또는 글로 설명</label>
          <textarea id="turn-desc-09" rows="3" style="width:100%;padding:9px 11px;border:1px solid #e5e5e5;border-radius:6px;margin-bottom:12px">현대식 2층 주택 앞마당과 차고, 맑은 여름 아침</textarea>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
            <span>저장 위치</span>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">안3 가족 SUV 광고 › EP01 › S#1 안3 가족 SUV 광고 › 집 앞 → 차 안</span>
            <button class="btn btn-outline">바꾸기</button>
          </div>
          <button class="btn btn-outline" style="width:100%">↻ 다시 만들기 <span class="muted">약 ○○ 크레딧</span></button>
        </div>
        <div style="flex:1;min-width:280px">
          <div style="position:relative">
            <div class="img-ph" style="height:300px">360° 공간 뷰 — 0° · 정면 (끌어서 둘러보기)</div>
            <span class="chip" style="position:absolute;top:11px;left:11px">0° · 정면</span>
            <span class="chip" style="position:absolute;bottom:11px;right:11px">끌어서 둘러보기</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin:12px 0;flex-wrap:wrap">
            <span>
              <button class="btn btn-outline">부감</button>
              <button class="btn btn-outline">정면</button>
              <button class="btn btn-outline">앙각</button>
            </span>
            <span>
              <button class="btn btn-outline">앞</button>
              <button class="btn btn-outline">오른쪽</button>
              <button class="btn btn-outline">뒤</button>
              <button class="btn btn-outline">왼쪽</button>
            </span>
            <span style="flex:1"></span>
            <button class="btn btn-outline">내보내기</button>
            <button class="btn btn-outline">부분 고치기</button>
            <button class="btn btn-yellow">📌 이 시점 저장</button>
          </div>
          <h2 style="font-size:16px;margin:16px 0 8px">저장한 프레임 · 0장</h2>
          <div class="card" style="text-align:center;padding:28px;background:#f7f7f5">
            <strong>아직 저장한 프레임이 없어요</strong>
            <p class="muted" style="margin:8px 0 0">원하는 시점에서 📌 이 시점 저장을 누르세요.</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</section>
</template>
