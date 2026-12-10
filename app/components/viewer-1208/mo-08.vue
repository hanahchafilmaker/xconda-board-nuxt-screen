<!-- 08 모바일 · S-16 결과 카드 — source: parts/screens-mo-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-08" class="screen" data-title="08 모바일 · S-16 결과 카드" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
  <div style="background:#0a0a0b;font-family:'Noto Sans KR',sans-serif">
    <header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e">
      <button type="button" aria-label="뒤로" style="flex:none;width:44px;height:44px;border:0;border-radius:12px;background:transparent;color:#f3f3f1;font-size:22px;cursor:pointer">‹</button>
      <span style="flex:1;font-size:15px;font-weight:800;color:#f3f3f1">최근 작업</span>
      <button type="button" aria-label="사용법" style="flex:none;width:44px;height:44px;border:0;border-radius:12px;background:transparent;color:#f3f3f1;font-size:18px;cursor:pointer">🎓</button>
      <button type="button" style="flex:none;display:flex;align-items:center;gap:6px;height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer"><strong>3,000</strong> 크레딧</button>
    </header>
    <div style="padding:10px 16px 16px">
      <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px" role="group" aria-label="필터">
        <button type="button" aria-pressed="true" style="flex:none;height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#ffc629;font-size:13.5px;font-weight:700;cursor:pointer">전체</button>
        <button type="button" aria-pressed="false" style="flex:none;height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">영상</button>
        <button type="button" aria-pressed="false" style="flex:none;height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">이미지</button>
        <button type="button" aria-pressed="false" style="flex:none;height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">Flex</button>
        <button type="button" aria-pressed="false" style="flex:none;height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">Blocking</button>
        <button type="button" aria-pressed="false" style="flex:none;height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">★ 즐겨찾기</button>
      </div>
      <article style="margin-top:12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;overflow:hidden">
        <div class="img-ph" style="width:100%;height:200px;border-radius:0">영상 썸네일 · 16:9 · 5초 · Draft 480p</div>
        <div style="padding:12px 14px 14px">
          <div style="display:flex;align-items:center;gap:4px">
            <strong style="flex:1;font-size:15px;color:#f3f3f1">영상_손_불덩이</strong>
            <button type="button" aria-label="이름 바꾸기" style="width:40px;height:40px;border:0;border-radius:12px;background:transparent;color:#f3f3f1;font-size:17px;cursor:pointer">✎</button>
            <button type="button" aria-label="즐겨찾기" style="width:40px;height:40px;border:0;border-radius:12px;background:transparent;color:#f3f3f1;font-size:17px;cursor:pointer">☆</button>
            <button type="button" aria-label="더보기" style="width:40px;height:40px;border:0;border-radius:12px;background:transparent;color:#f3f3f1;font-size:17px;cursor:pointer">⋯</button>
          </div>
          <p style="margin:8px 0 0;font-size:12px;color:#a3a3a9">Seedance 2.5 · 레퍼런스 · 16:9 · 5초 · 소리</p>
          <p style="margin:4px 0 0;font-size:12px;color:#a3a3a9">Draft 480p · 1080p 전환 D-12</p>
          <p style="margin:4px 0 0;font-size:12px;color:#a3a3a9">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button type="button" style="flex:1;height:48px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:14px;cursor:pointer">⬇ 다운로드</button>
            <button type="button" style="flex:1;height:48px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;cursor:pointer"><span style="display:block;font-size:13.5px;font-weight:700">1080p 만들기</span><span style="display:block;margin-top:1px;font-size:11px;color:#a3a3a9">○○ 크레딧</span></button>
          </div>
          <button type="button" style="width:100%;height:48px;margin-top:8px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:14px;cursor:pointer">이 설정으로 다시 만들기 <span style="color:#a3a3a9">▾</span></button>
          <button type="button" style="width:100%;height:48px;margin-top:8px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:14px;cursor:pointer">◷ 생성 기록 보기</button>
          <details style="margin-top:8px">
            <summary style="height:32px;line-height:32px;font-size:13.5px;color:#f3f3f1;cursor:pointer">생성 정보 보기</summary>
            <p style="margin:6px 0 0;font-size:12.5px;line-height:1.6;color:#a3a3a9">Seedance 2.5 · 레퍼런스 · 16:9 · 480p · 5초 · 소리 켜짐 · ○</p>
            <p style="margin:10px 0 0;padding:10px 12px;border:1px solid #2a2a2e;border-radius:10px;background:#141416;font-size:12.5px;line-height:1.6;color:#d8d8dc">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서</p>
            <div class="img-ph" style="width:52px;height:52px;margin-top:10px">참조 이미지</div>
          </details>
        </div>
      </article>
      <article style="margin-top:12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;overflow:hidden">
        <div class="img-ph" style="width:100%;height:200px;border-radius:0">이미지 썸네일 · 2K · 1장</div>
        <div style="padding:12px 14px 14px">
          <div style="display:flex;align-items:baseline">
            <strong style="flex:1;font-size:15px;color:#f3f3f1">이미지_손_첫프레임</strong>
            <span style="font-size:12px;color:#a3a3a9">2K · 1장</span>
          </div>
          <div style="display:flex;gap:8px;margin-top:10px">
            <button type="button" style="flex:1;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">정보</button>
            <button type="button" style="flex:1;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">편집</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
            <span style="padding:5px 12px;border:1px solid #2a2a2e;border-radius:8px;background:#141416;font-size:12px;color:#f3f3f1">Seedream 5.5</span>
            <span style="padding:5px 12px;border:1px solid #2a2a2e;border-radius:8px;background:#141416;font-size:12px;color:#f3f3f1">16:9</span>
            <span style="padding:5px 12px;border:1px solid #2a2a2e;border-radius:8px;background:#141416;font-size:12px;color:#f3f3f1">2K</span>
            <span style="padding:5px 12px;border:1px solid #2a2a2e;border-radius:8px;background:#141416;font-size:12px;color:#f3f3f1">1장</span>
          </div>
          <p style="margin:12px 0 0;font-size:12.5px;line-height:1.6;color:#d8d8dc">어두운 콘크리트 벽 앞, 남자가 오른손을 내밀고 손바닥 위에 작은 불씨가 피어오르는 첫 프</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
            <button type="button" style="height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">▶ 이 이미지로 영상</button>
            <button type="button" style="height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">이어서 ▾</button>
            <button type="button" style="height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">다운로드</button>
            <button type="button" style="height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">에셋으로 저장</button>
            <button type="button" style="height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">↻ 다시 실행</button>
            <button type="button" style="height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">프롬프트 복사</button>
          </div>
          <button type="button" style="width:100%;height:40px;margin-top:8px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">생성 기록 보기 →</button>
        </div>
      </article>
      <div style="display:flex;align-items:center;gap:12px;margin-top:12px;padding:14px 15px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f">
        <div style="flex:1;min-width:0">
          <p style="margin:0;font-size:14px;font-weight:700;color:#f3f3f1">Flex Board · Xconda 광고 S#01</p>
          <p style="margin:4px 0 0;font-size:12.5px;color:#a3a3a9">작업물 열기 → 기존 화면</p>
        </div>
        <button type="button" style="flex:none;width:51px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">열기</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;margin-top:12px;padding:14px 15px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f">
        <div style="flex:1;min-width:0">
          <p style="margin:0;font-size:14px;font-weight:700;color:#f3f3f1">Blocking Board · S07 동선</p>
          <p style="margin:4px 0 0;font-size:12.5px;color:#a3a3a9">작업물 열기 → 기존 화면</p>
        </div>
        <button type="button" style="flex:none;width:51px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#141416;color:#f3f3f1;font-size:13.5px;cursor:pointer">열기</button>
      </div>
    </div>
    <nav aria-label="하단 메뉴" style="display:flex;border-top:1px solid #2a2a2e;padding:7px 2px">
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▦</span>스튜디오</button>
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▣</span>이미지</button>
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▶</span>영상</button>
      <button type="button" aria-current="page" style="flex:1;height:48px;border:0;background:transparent;color:#ffc629;font-size:12px;font-weight:700;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▤</span>프로젝트</button>
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">⋯</span>더보기</button>
    </nav>
  </div>
</section>
</template>
