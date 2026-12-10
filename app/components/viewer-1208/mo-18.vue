<!-- 18 모바일 · 튜토리얼 · 결과 1080p — source: parts/screens-mo-16-21.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-18" class="screen" data-title="18 모바일 · 튜토리얼 · 결과 1080p" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e;background:#0a0a0b">
<button aria-label="뒤로" style="width:40px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:transparent;color:#ececee;font-size:20px;cursor:pointer">‹</button>
<p style="margin:0;font-size:15px;font-weight:800">최근 작업</p>
<span style="flex:1"></span>
<button aria-label="사용법" style="width:40px;height:40px;border:1px solid #2a2a2e;border-radius:12px;background:transparent;color:#ececee;font-size:16px;cursor:pointer">?</button>
<button style="height:36px;padding:0 12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">3,000 크레딧</button>
</header>
<div style="padding:10px 16px 16px">
<div role="tablist" aria-label="최근 작업 필터" style="display:flex;gap:6px;overflow-x:auto;padding:2px 0">
<button role="tab" aria-selected="true" style="height:36px;padding:0 12px;border:1px solid #ffc629;border-radius:999px;background:#1c1c1f;color:#ffc629;font-size:13.5px;white-space:nowrap;cursor:pointer">전체</button>
<button role="tab" aria-selected="false" style="height:36px;padding:0 12px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:13.5px;white-space:nowrap;cursor:pointer">영상</button>
<button role="tab" aria-selected="false" style="height:36px;padding:0 12px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:13.5px;white-space:nowrap;cursor:pointer">이미지</button>
<button role="tab" aria-selected="false" style="height:36px;padding:0 12px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:13.5px;white-space:nowrap;cursor:pointer">Flex</button>
<button role="tab" aria-selected="false" style="height:36px;padding:0 12px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:13.5px;white-space:nowrap;cursor:pointer">Blocking</button>
<button role="tab" aria-selected="false" style="height:36px;padding:0 12px;border:1px solid #2a2a2e;border-radius:999px;background:#1c1c1f;color:#ececee;font-size:13.5px;white-space:nowrap;cursor:pointer">★ 즐겨찾기</button>
</div>
<article style="margin-top:12px;border:1px solid #2a2a2e;border-radius:16px;background:#141416;overflow:hidden">
<div class="img-ph" style="height:200px;display:flex;align-items:center;justify-content:center;background:#000;color:#8b8b94;font-size:12px;text-align:center">영상 썸네일 · 16:9 · 5초</div>
<div style="padding:12px 14px">
<div style="display:flex;align-items:center;gap:4px">
<p style="margin:0;flex:1;font-size:15px;font-weight:700">영상_손_불덩이</p>
<button aria-label="이름 바꾸기" style="width:40px;height:40px;border:none;border-radius:10px;background:transparent;color:#ececee;font-size:18px;cursor:pointer">✎</button>
<button aria-label="즐겨찾기" style="width:40px;height:40px;border:none;border-radius:10px;background:transparent;color:#ececee;font-size:18px;cursor:pointer">☆</button>
<button aria-label="더보기" style="width:40px;height:40px;border:none;border-radius:10px;background:transparent;color:#ececee;font-size:18px;cursor:pointer">···</button>
</div>
<p style="margin:4px 0 0;font-size:12.5px;color:#a3a3a9">Seedance 2.5 · 레퍼런스 · 16:9 · 5초 · 소리</p>
<p style="margin:4px 0 0;font-size:12.5px;color:#a3a3a9">Draft 480p · 1080p 전환 D-12</p>
<p style="margin:4px 0 0;font-size:12.5px;color:#a3a3a9">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
<button style="height:48px;border:none;border-radius:14px;background:#ffc629;color:#111111;font-size:15px;font-weight:700;cursor:pointer">⬇ 다운로드</button>
<button style="height:48px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:15px;font-weight:700;cursor:pointer">1080p 만들기<br><span style="font-size:12px;font-weight:400;color:#a3a3a9">○○ 크레딧</span></button>
<button style="grid-column:1/3;height:48px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:15px;font-weight:700;cursor:pointer">이 설정으로 다시 만들기 <span style="color:#a3a3a9;font-size:11px">▾</span></button>
<button style="grid-column:1/3;height:48px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:15px;font-weight:700;cursor:pointer">생성 기록 보기</button>
</div>
<details style="margin-top:12px">
<summary style="font-size:13px;color:#a3a3a9;cursor:pointer">생성 정보 보기</summary>
<div style="padding-top:8px">
<p style="margin:0;font-size:13px;color:#d8d8dc">Seedance 2.5 · 레퍼런스 · 16:9 · 480p · 5초 · 소리 켜짐 · ○○ 크레딧</p>
<p style="margin:2px 0 0;font-size:12px;color:#a3a3a9">2026. 11. 30. 오전 10:12:57</p>
<p style="margin:8px 0 0;padding:8px 10px;border:1px solid #2a2a2e;border-radius:16px;background:#141416;font-size:13px;line-height:1.5;color:#d8d8dc">어두운 콘크리트 벽 앞, 검은 코트를 입은 남자가 오른손을 앞으로 내민다. 손바닥 아래에서 불씨가 튀기 시작해 주황색 불덩이로 점점 커진다. 카메라는 손 높이에서 고정, 배경은 어둡고 불빛만 밝게.</p>
<div class="img-ph" style="width:52px;height:52px;margin-top:8px;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#1c1c1f;color:#8b8b94;font-size:11px;text-align:center">참조 썸네일</div>
</div>
</details>
</div>
</article>
<article style="margin-top:12px;border:1px solid #2a2a2e;border-radius:16px;background:#141416;overflow:hidden">
<div class="img-ph" style="height:200px;display:flex;align-items:center;justify-content:center;background:#000;color:#8b8b94;font-size:12px;text-align:center">이미지 썸네일 · 16:9 · 2K</div>
<div style="padding:12px 14px">
<div style="display:flex;align-items:baseline;gap:8px">
<p style="margin:0;flex:1;font-size:15px;font-weight:700">이미지_손_첫프레임</p>
<p style="margin:0;font-size:12px;color:#a3a3a9">2K · 1장</p>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
<button style="height:40px;border:none;border-radius:9px;background:#ffc629;color:#111111;font-size:13.5px;font-weight:700;cursor:pointer">정보</button>
<button style="height:40px;border:1px solid #2a2a2e;border-radius:9px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">편집</button>
</div>
<p style="margin:12px 0 0;font-size:12.5px">
<span style="display:inline-block;padding:5px 10px;margin:0 4px 4px 0;border:1px solid #2a2a2e;border-radius:8px;background:#1c1c1f;color:#d8d8dc">Seedream 5.5</span><span style="display:inline-block;padding:5px 10px;margin:0 4px 4px 0;border:1px solid #2a2a2e;border-radius:8px;background:#1c1c1f;color:#d8d8dc">16:9</span><span style="display:inline-block;padding:5px 10px;margin:0 4px 4px 0;border:1px solid #2a2a2e;border-radius:8px;background:#1c1c1f;color:#d8d8dc">2K</span><span style="display:inline-block;padding:5px 10px;margin:0 4px 4px 0;border:1px solid #2a2a2e;border-radius:8px;background:#1c1c1f;color:#d8d8dc">1장</span>
</p>
<p style="margin:8px 0 0;font-size:13px;line-height:1.5;color:#d8d8dc">어두운 콘크리트 벽 앞, 남자가 오른손을 내밀고 손바닥 위에 작은 불씨가 피어오르는 첫 프레임. 카메라 고정.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
<button style="height:40px;border:none;border-radius:14px;background:#ffc629;color:#111111;font-size:13.5px;font-weight:700;cursor:pointer">▶ 이 이미지로 영상</button>
<button style="height:40px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">이어서 ▾</button>
<button style="height:40px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">다운로드</button>
<button style="height:40px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">에셋으로 저장</button>
<button style="height:40px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">↻ 다시 실행</button>
<button style="height:40px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">프롬프트 복사</button>
</div>
<button style="width:100%;height:40px;margin-top:12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">생성 기록 보기 →</button>
</div>
</article>
<div style="display:flex;align-items:center;gap:8px;margin-top:12px;padding:14px 15px;border:1px solid #2a2a2e;border-radius:16px;background:#141416">
<div style="flex:1;min-width:0">
<p style="margin:0;font-size:14px;font-weight:700">Flex Board · Xconda 광고 S#01</p>
<p style="margin:2px 0 0;font-size:13px;color:#a3a3a9">작업물 열기 → 기존 화면</p>
</div>
<button style="height:40px;padding:0 12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">열기</button>
</div>
<div style="display:flex;align-items:center;gap:8px;margin-top:12px;padding:14px 15px;border:1px solid #2a2a2e;border-radius:16px;background:#141416">
<div style="flex:1;min-width:0">
<p style="margin:0;font-size:14px;font-weight:700">Blocking Board · S07 동선</p>
<p style="margin:2px 0 0;font-size:13px;color:#a3a3a9">작업물 열기 → 기존 화면</p>
</div>
<button style="height:40px;padding:0 12px;border:1px solid #2a2a2e;border-radius:14px;background:#1c1c1f;color:#ececee;font-size:13.5px;font-weight:700;cursor:pointer">열기</button>
</div>
</div>
<nav aria-label="하단 메뉴" style="display:flex;border-top:1px solid #2a2a2e;background:#0a0a0b">
<button style="flex:1;padding:8px 0 10px;border:none;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer">▦<br>스튜디오</button>
<button style="flex:1;padding:8px 0 10px;border:none;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer">▧<br>이미지</button>
<button style="flex:1;padding:8px 0 10px;border:none;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer">▶<br>영상</button>
<button aria-current="page" style="flex:1;padding:8px 0 10px;border:none;background:transparent;color:#ffc629;font-size:12px;cursor:pointer">▤<br>프로젝트</button>
<button style="flex:1;padding:8px 0 10px;border:none;background:transparent;color:#a3a3a9;font-size:12px;cursor:pointer">···<br>더보기</button>
</nav>
<aside style="margin:12px 12px 16px;padding:14px;border:1px solid #2a2a2e;border-radius:18px;background:#141416">
<div style="display:flex;align-items:center;gap:8px">
<span style="font-size:18px">⬆</span>
<span style="padding:2px 8px;border-radius:99px;background:#ffc629;color:#111111;font-size:11.5px;font-weight:800">STEP 3 / 5</span>
<span style="flex:1"></span>
<button aria-label="닫기" style="width:36px;height:36px;border:none;border-radius:10px;background:transparent;color:#ececee;font-size:20px;cursor:pointer">×</button>
</div>
<p style="margin:12px 0 4px;font-size:16px;font-weight:700">1080p 만들기</p>
<p style="margin:0;font-size:14px;line-height:1.55;color:#d8d8dc">Draft가 마음에 들면 같은 설정으로 1080p를 만들어요. 남은 날(D-n)과 비용이 카드에 보이고, 14일이 지나면 바꿀 수 없어요(480p 초안은 그대로).</p>
<div style="height:4px;margin-top:16px;border-radius:2px;background:#2a2a2e"><div style="width:60%;height:4px;border-radius:2px;background:#ffc629"></div></div>
<div style="display:flex;gap:8px;margin-top:14px">
<button style="height:44px;padding:0 6px;border:none;border-radius:12px;background:transparent;color:#9a9aa2;font-size:14px;font-weight:500;cursor:pointer">건너뛰기</button>
<span style="flex:1"></span>
<button style="height:44px;padding:0 14px;border:1px solid #2a2a2e;border-radius:12px;background:#1c1c1f;color:#ececee;font-size:14px;font-weight:700;cursor:pointer">← 이전</button>
<button style="height:44px;padding:0 14px;border:1px solid #ffc629;border-radius:12px;background:#ffc629;color:#111111;font-size:14px;font-weight:700;cursor:pointer">다음 →</button>
</div>
</aside>
</section>
</template>
