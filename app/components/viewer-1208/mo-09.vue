<!-- 09 모바일 · 영상 편집 — source: parts/screens-mo-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-09" class="screen" data-title="09 모바일 · 영상 편집" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
  <div style="background:#0a0a0b;font-family:'Noto Sans KR',sans-serif">
    <header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e">
      <button type="button" aria-label="뒤로" style="flex:none;width:44px;height:44px;border:0;border-radius:12px;background:transparent;color:#f3f3f1;font-size:22px;cursor:pointer">‹</button>
      <span style="flex:1;font-size:15px;font-weight:800;color:#f3f3f1">영상 편집</span>
      <span style="flex:none;display:flex;align-items:center;gap:6px;height:32px;padding:0 13px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;font-size:13.5px;color:#f3f3f1"><strong>3,000</strong> 크레딧</span>
    </header>
    <div style="padding:16px 16px 20px">
      <p style="margin:0;padding:13px;font-size:13.5px;line-height:1.5;color:#f3f3f1">편집할 영상이 없어요. 먼저 영상을 만들어 주세요.</p>
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">
        <button type="button" style="display:flex;align-items:center;gap:12px;width:100%;min-height:89px;padding:12px;border:1px solid #2a2a2e;border-radius:14px;background:#141416;color:#f3f3f1;text-align:left;cursor:pointer">
          <span class="img-ph" style="flex:none;width:72px;height:54px">업스케일 일러스트</span>
          <span style="flex:1;min-width:0"><strong style="display:block;font-size:15px">영상 업스케일</strong><span style="display:block;margin-top:3px;font-size:12.5px;line-height:1.5;color:#a3a3a9">흐린 영상을 4K까지 선명하게 · ○○ 크레딧</span></span>
          <span style="color:#a3a3a9;font-size:18px">›</span>
        </button>
        <button type="button" style="display:flex;align-items:center;gap:12px;width:100%;min-height:89px;padding:12px;border:1px solid #2a2a2e;border-radius:14px;background:#141416;color:#f3f3f1;text-align:left;cursor:pointer">
          <span class="img-ph" style="flex:none;width:72px;height:54px">립싱크 일러스트</span>
          <span style="flex:1;min-width:0"><strong style="display:block;font-size:15px">립싱크</strong><span style="display:block;margin-top:3px;font-size:12.5px;line-height:1.5;color:#a3a3a9">오디오에 입 모양 맞추기 · ○○ 크레딧 × 오디오 초(최대 30초)</span></span>
          <span style="color:#a3a3a9;font-size:18px">›</span>
        </button>
        <button type="button" style="display:flex;align-items:center;gap:12px;width:100%;min-height:67px;padding:12px;border:1px solid #2a2a2e;border-radius:14px;background:#141416;color:#f3f3f1;text-align:left;cursor:pointer">
          <span style="flex:1;min-width:0"><strong style="display:block;font-size:15px">일부 고치기 · Edit Video</strong><span style="display:block;margin-top:3px;font-size:12.5px;line-height:1.5;color:#a3a3a9">원본 영상의 일부만 다시 만들기</span></span>
          <span style="color:#a3a3a9;font-size:18px">›</span>
        </button>
        <button type="button" style="display:flex;align-items:center;gap:12px;width:100%;min-height:67px;padding:12px;border:1px solid #2a2a2e;border-radius:14px;background:#141416;color:#f3f3f1;text-align:left;cursor:pointer">
          <span style="flex:1;min-width:0"><strong style="display:block;font-size:15px">뒤로 늘리기 · Extend Video</strong><span style="display:block;margin-top:3px;font-size:12.5px;line-height:1.5;color:#a3a3a9">원본 영상 뒤를 이어서 만들기</span></span>
          <span style="color:#a3a3a9;font-size:18px">›</span>
        </button>
      </div>
    </div>
    <nav aria-label="하단 메뉴" style="display:flex;border-top:1px solid #2a2a2e;padding:7px 2px">
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▦</span>스튜디오</button>
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▣</span>이미지</button>
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▶</span>영상</button>
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▤</span>프로젝트</button>
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">⋯</span>더보기</button>
    </nav>
  </div>
</section>
</template>
