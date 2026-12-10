<!-- 10 모바일 · 오디오 — source: parts/screens-mo-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-10" class="screen" data-title="10 모바일 · 오디오" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
  <div style="background:#0a0a0b;font-family:'Noto Sans KR',sans-serif">
    <header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e">
      <button type="button" aria-label="뒤로" style="flex:none;width:44px;height:44px;border:0;border-radius:12px;background:transparent;color:#f3f3f1;font-size:22px;cursor:pointer">‹</button>
      <span style="flex:1;font-size:15px;font-weight:800;color:#f3f3f1">오디오</span>
      <span style="flex:none;display:flex;align-items:center;gap:6px;height:32px;padding:0 13px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;font-size:13.5px;color:#f3f3f1"><strong>3,000</strong> 크레딧</span>
    </header>
    <div style="padding:16px 16px 20px">
      <p style="margin:0;font-size:16px;font-weight:700;color:#f3f3f1">SeedAudio</p>
      <div role="tablist" aria-label="오디오 종류" style="display:flex;gap:4px;margin-top:12px;padding:5px;border:1px solid #2a2a2e;border-radius:12px;background:#18181b">
        <button type="button" role="tab" aria-selected="false" style="flex:1;height:40px;border:0;border-radius:9px;background:transparent;color:#a9a9b0;font-size:12.5px;font-weight:700;cursor:pointer">스튜디오</button>
        <button type="button" role="tab" aria-selected="true" style="flex:1;height:40px;border:0;border-radius:9px;background:#ffc629;color:#111;font-size:12.5px;font-weight:700;cursor:pointer">보이스</button>
        <button type="button" role="tab" aria-selected="false" style="flex:1;height:40px;border:0;border-radius:9px;background:transparent;color:#a9a9b0;font-size:12.5px;font-weight:700;cursor:pointer">드라마</button>
        <button type="button" role="tab" aria-selected="false" style="flex:1;height:40px;border:0;border-radius:9px;background:transparent;color:#a9a9b0;font-size:12.5px;font-weight:700;cursor:pointer">템플릿</button>
      </div>
      <p style="margin:20px 0 8px;font-size:14px;font-weight:700;color:#f3f3f1">읽을 글</p>
      <textarea aria-label="읽을 글" rows="4" style="width:100%;box-sizing:border-box;padding:12px 13px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#f3f3f1;font-family:inherit;font-size:13.5px;line-height:1.5;resize:vertical">비가 그친 새벽, 경비실의 불은 아직 꺼지지 않았다.</textarea>
      <p style="margin:20px 0 8px;font-size:14px;font-weight:700;color:#f3f3f1">목소리</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap" role="group" aria-label="목소리">
        <button type="button" aria-pressed="true" style="height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#ffc629;font-size:13.5px;font-weight:700;cursor:pointer">차분한 남성</button>
        <button type="button" aria-pressed="false" style="height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">밝은 여성</button>
        <button type="button" aria-pressed="false" style="height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">낮은 내레이션</button>
        <button type="button" aria-pressed="false" style="height:36px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">아이</button>
      </div>
      <button type="button" style="width:100%;height:48px;margin-top:20px;border:0;border-radius:14px;background:#ffc629;color:#111;font-size:15px;font-weight:700;cursor:pointer">만들기</button>
      <button type="button" style="width:100%;height:48px;margin-top:10px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#f3f3f1;font-size:15px;cursor:pointer">영상 › 립싱크로 가기 →</button>
    </div>
    <nav aria-label="하단 메뉴" style="display:flex;border-top:1px solid #2a2a2e;padding:7px 2px">
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▦</span>스튜디오</button>
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▣</span>이미지</button>
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▶</span>영상</button>
      <button type="button" style="flex:1;height:48px;border:0;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">▤</span>프로젝트</button>
      <button type="button" aria-current="page" style="flex:1;height:48px;border:0;background:transparent;color:#ffc629;font-size:12px;font-weight:700;cursor:pointer"><span style="display:block;font-size:18px;line-height:1.3">⋯</span>더보기</button>
    </nav>
  </div>
</section>
</template>
