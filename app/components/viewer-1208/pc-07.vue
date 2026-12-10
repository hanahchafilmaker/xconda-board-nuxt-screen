<!-- 07 PC · S-36 캐릭터 시트(차기) — source: parts/screens-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-07" class="screen" data-title="07 PC · S-36 캐릭터 시트(차기)" style="max-width:1280px;margin:0 auto 48px;color:#111111;background:#fff;border:1px solid #e5e5e5">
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
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px;background:#f7f7f5;font-weight:700">캐릭터 시트</button>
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
      <p class="muted" style="margin:0">스튜디오 / 이미지 생성 / 캐릭터 시트</p>
      <h1 style="font-size:28px;margin:12px 0 8px">캐릭터 시트 <span class="chip">차기</span></h1>
      <p style="color:#666666;margin:0 0 20px">얼굴·의상·소품 사진으로 앞·옆·뒤 모습이 한 장에 담긴 캐릭터 시트를 만들어요. 만든 시트는 프로젝트 인물로 저장돼 모든 도구에서 같은 모습으로 나와요.</p>
      <div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">
        <div class="card" style="width:300px;flex:none;padding:19px">
          <h2 style="font-size:16px;margin:0 0 12px">사진 넣기</h2>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px">
            <div class="img-ph" style="height:95px">사진</div>
            <button class="btn btn-outline" style="height:95px">의상 · 선택<br><span class="muted">+ 프로젝트에서</span></button>
            <button class="btn btn-outline" style="height:95px">소품 · 선택<br><span class="muted">+ 프로젝트에서</span></button>
          </div>
          <label style="display:block;margin-bottom:6px">이름</label>
          <input type="text" placeholder="예) 유나 — 해변 운전자" style="width:100%;padding:9px 11px;border:1px solid #e5e5e5;border-radius:6px;margin-bottom:12px" aria-label="이름">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
            <span>저장 위치</span>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">안3 가족 SUV 광고 › 집 앞 → 차 안</span>
            <button class="btn btn-outline">바꾸기</button>
          </div>
          <button class="btn btn-yellow" style="width:100%">캐릭터 시트 만들기 <span class="muted">○○ 크레딧</span></button>
        </div>
        <div style="flex:1;min-width:280px">
          <h2 style="font-size:16px;margin:0 0 12px">만든 시트 · 4장</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px">
            <div class="card" style="padding:0;overflow:hidden">
              <div class="img-ph" style="height:120px">캐릭터 시트 — 아빠</div>
              <div style="padding:12px"><strong>아빠</strong><p class="muted" style="margin:6px 0 10px">프로젝트 인물에 저장됨</p>
              <button class="btn btn-outline" style="margin:0 4px 4px 0">Flex Board에 쓰기</button>
              <button class="btn btn-outline">영상 @Image1로</button></div>
            </div>
            <div class="card" style="padding:0;overflow:hidden">
              <div class="img-ph" style="height:120px">캐릭터 시트 — 엄마</div>
              <div style="padding:12px"><strong>엄마</strong><p class="muted" style="margin:6px 0 10px">프로젝트 인물에 저장됨</p>
              <button class="btn btn-outline" style="margin:0 4px 4px 0">Flex Board에 쓰기</button>
              <button class="btn btn-outline">영상 @Image1로</button></div>
            </div>
            <div class="card" style="padding:0;overflow:hidden">
              <div class="img-ph" style="height:120px">캐릭터 시트 — 아들</div>
              <div style="padding:12px"><strong>아들</strong><p class="muted" style="margin:6px 0 10px">프로젝트 인물에 저장됨</p>
              <button class="btn btn-outline" style="margin:0 4px 4px 0">Flex Board에 쓰기</button>
              <button class="btn btn-outline">영상 @Image1로</button></div>
            </div>
            <div class="card" style="padding:0;overflow:hidden">
              <div class="img-ph" style="height:120px">캐릭터 시트 — 아기</div>
              <div style="padding:12px"><strong>아기</strong><p class="muted" style="margin:6px 0 10px">프로젝트 인물에 저장됨</p>
              <button class="btn btn-outline" style="margin:0 4px 4px 0">Flex Board에 쓰기</button>
              <button class="btn btn-outline">영상 @Image1로</button></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</section>
</template>
