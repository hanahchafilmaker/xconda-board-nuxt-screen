<!-- 07 모바일 · S-16 영상 생성(실행 가능) — source: parts/screens-mo-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-07" class="screen" data-title="07 모바일 · S-16 영상 생성(실행 가능)" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
  <div style="background:#0a0a0b;font-family:'Noto Sans KR',sans-serif">
    <header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e">
      <button type="button" aria-label="뒤로" style="flex:none;width:44px;height:44px;border:0;border-radius:12px;background:transparent;color:#f3f3f1;font-size:22px;cursor:pointer">‹</button>
      <span style="flex:1;font-size:15px;font-weight:800;color:#f3f3f1">영상 만들기</span>
      <button type="button" aria-label="사용법" style="flex:none;width:40px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:transparent;color:#f3f3f1;font-size:18px;cursor:pointer">🎓</button>
      <button type="button" style="flex:none;display:flex;align-items:center;gap:6px;height:40px;padding:0 12px;border:0;border-radius:12px;background:transparent;color:#f3f3f1;font-size:13.5px;cursor:pointer">🕐 최근 작업</button>
    </header>
    <div style="padding:16px 16px 0">
      <p style="margin:0 0 8px;font-size:14px;font-weight:700;color:#f3f3f1">모델</p>
      <button type="button" style="display:block;width:100%;text-align:left;padding:12px 15px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#f3f3f1;cursor:pointer">
        <span style="display:flex;align-items:center;gap:8px"><span style="font-size:15px;font-weight:700">Seedance 2.5</span><span style="padding:2px 8px;border:1px solid #2a2a2e;border-radius:20px;font-size:11px;color:#a3a3a9">추천</span><span style="flex:1"></span><span style="color:#a3a3a9;font-size:18px">›</span></span>
        <span style="display:block;margin-top:4px;font-size:12px;color:#a3a3a9">최대 30초 · ~1080p · 소리 · 참조 30장</span>
      </button>
      <p style="margin:20px 0 8px;font-size:14px;font-weight:700;color:#f3f3f1">생성 방식</p>
      <div role="group" aria-label="생성 방식" style="display:flex;gap:4px;padding:5px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f">
        <button type="button" aria-pressed="false" style="flex:1;min-width:0;padding:8px 0 7px;border:0;border-radius:10px;background:transparent;color:#f3f3f1;font-size:11px;cursor:pointer"><span style="display:block;font-size:20px;line-height:1.2">≡</span>Text</button>
        <button type="button" aria-pressed="false" style="flex:1;min-width:0;padding:8px 0 7px;border:0;border-radius:10px;background:transparent;color:#f3f3f1;font-size:11px;cursor:pointer"><span style="display:block;font-size:20px;line-height:1.2">▣</span>Image</button>
        <button type="button" aria-pressed="true" style="flex:1;min-width:0;padding:8px 0 7px;border:0;border-radius:10px;background:#ffc629;color:#111;font-size:11px;font-weight:700;cursor:pointer"><span style="display:block;font-size:20px;line-height:1.2">▧</span>Reference</button>
        <button type="button" aria-pressed="false" style="flex:1;min-width:0;padding:8px 0 7px;border:0;border-radius:10px;background:transparent;color:#f3f3f1;font-size:11px;cursor:pointer"><span style="display:block;font-size:20px;line-height:1.2">✎</span>Edit</button>
        <button type="button" aria-pressed="false" style="flex:1;min-width:0;padding:8px 0 7px;border:0;border-radius:10px;background:transparent;color:#f3f3f1;font-size:11px;cursor:pointer"><span style="display:block;font-size:20px;line-height:1.2">⤢</span>Extend</button>
      </div>
      <p style="margin:16px 0 0;font-size:14px;font-weight:700;color:#f3f3f1">Reference to Video</p>
      <p style="margin:4px 0 0;font-size:12.5px;color:#a3a3a9">레퍼런스 → 영상 · 인물 · 배경 사진 여러 장을 참조</p>
      <div style="display:flex;align-items:baseline;margin:20px 0 8px">
        <span style="font-size:14px;font-weight:700;color:#f3f3f1">참조</span>
        <span style="flex:1"></span>
        <span style="font-size:12px;color:#a3a3a9">이미지 1/30 · 영상·오디오도 가능</span>
      </div>
      <div style="display:flex;gap:8px">
        <div style="position:relative;width:76px;height:76px;flex:none">
          <div class="img-ph" style="width:76px;height:76px">참조 이미지 @Image1</div>
          <button type="button" aria-label="@Image1 참조 켜기 · 끄기" style="position:absolute;left:4px;bottom:4px;height:17px;padding:0 6px;border:0;border-radius:9px;background:rgba(10,10,11,.85);color:#f3f3f1;font-size:11px;cursor:pointer">@Image1</button>
          <button type="button" aria-label="빼기" style="position:absolute;right:2px;top:2px;width:24px;height:24px;border:0;border-radius:12px;background:rgba(10,10,11,.85);color:#f3f3f1;font-size:13px;cursor:pointer">✕</button>
        </div>
        <button type="button" aria-label="참조 추가" style="width:76px;height:76px;border:1px dashed #2a2a2e;border-radius:12px;background:transparent;color:#f3f3f1;font-size:24px;cursor:pointer">+</button>
      </div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button type="button" style="display:flex;align-items:center;gap:8px;height:40px;padding:0 14px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">📁 에셋 관리 · 묶음</button>
        <button type="button" style="display:flex;align-items:center;gap:8px;height:40px;padding:0 14px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">⬆ 파일 올리기</button>
      </div>
      <div style="display:flex;align-items:baseline;margin:20px 0 8px">
        <span style="font-size:14px;font-weight:700;color:#f3f3f1">장면 설명</span>
        <span style="flex:1"></span>
        <span style="font-size:12px;color:#a3a3a9">129자 · 자동 저장됨</span>
      </div>
      <textarea aria-label="장면 설명" rows="5" style="width:100%;box-sizing:border-box;padding:12px 13px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#f3f3f1;font-family:inherit;font-size:13.5px;line-height:1.5;resize:vertical">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서</textarea>
      <div style="margin-top:12px">
        <button type="button" style="height:30px;padding:0 13px;border:1px solid #2a2a2e;border-radius:20px;background:#1c1c1f;color:#f3f3f1;font-size:12.5px;cursor:pointer">+ @Image1</button>
      </div>
      <div style="display:flex;align-items:baseline;margin:20px 0 8px">
        <span style="font-size:14px;font-weight:700;color:#f3f3f1">설정</span>
        <span style="flex:1"></span>
        <span style="font-size:12px;color:#a3a3a9">눌러서 바꾸기</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
        <button type="button" style="display:flex;align-items:center;justify-content:center;gap:8px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">비율 <strong>16:9</strong> <span style="color:#a3a3a9">▾</span></button>
        <button type="button" style="display:flex;align-items:center;justify-content:center;gap:8px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">품질 <strong>Draft 480p</strong> <span style="color:#a3a3a9">▾</span></button>
        <button type="button" style="display:flex;align-items:center;justify-content:center;gap:8px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">길이 <strong>5초</strong> <span style="color:#a3a3a9">▾</span></button>
        <button type="button" style="display:flex;align-items:center;justify-content:center;gap:8px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#f3f3f1;font-size:13.5px;cursor:pointer">소리 <strong>켬</strong> <span style="color:#a3a3a9">▾</span></button>
      </div>
    </div>
    <div style="margin-top:20px;padding:10px 16px 12px;border-top:1px solid #2a2a2e;background:#0a0a0b">
      <button type="button" style="width:100%;height:56px;border:0;border-radius:14px;background:#ffc629;color:#111;cursor:pointer"><span style="display:block;font-size:15px;font-weight:700">생성하기</span><span style="display:block;margin-top:2px;font-size:12.5px;opacity:.75">Draft 480p · 5초 · 소리 · ○○ 크레딧</span></button>
      <div style="display:flex;align-items:baseline;margin-top:10px">
        <span style="font-size:12px;color:#a3a3a9">잔액 3,000</span>
        <span style="flex:1"></span>
        <span style="font-size:12px;color:#a3a3a9">마음에 들면 1080p ○○</span>
      </div>
    </div>
  </div>
</section>
</template>
