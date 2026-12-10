<!-- 16 PC · 영상 편집(이어서 › 립싱크·업스케일) — source: parts/screens-16-20.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-16" class="screen" data-title="16 PC · 영상 편집(이어서 › 립싱크·업스케일)" style="background:#ffffff;color:#111111;max-width:1280px;margin:0 auto 32px;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:6px;padding:12px 20px;border-bottom:1px solid #e5e5e5">
<div class="img-ph" style="width:113px;height:24px;flex:none">Xconda 로고</div>
<button class="btn">• 스튜디오 ▾</button>
<button class="btn">이미지 ▾</button>
<button class="btn" style="background:#f7f7f5;font-weight:700">영상 ▾</button>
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
<button class="btn" style="width:100%;justify-content:flex-start;background:#111111;color:#ffffff">영상 생성</button>
<button class="btn" style="width:100%;justify-content:flex-start">립싱크</button>
<p class="muted" style="font-size:12px;margin:12px 8px 4px">오디오 · 커뮤니티</p>
<button class="btn" style="width:100%;justify-content:flex-start">오디오</button>
<button class="btn" style="width:100%;justify-content:flex-start">커뮤니티</button>
<button class="btn" style="width:100%;justify-content:flex-start">전체 도구 보기</button>
<button class="btn" style="width:100%;justify-content:flex-start;margin-top:12px">« 메뉴 접기</button>
</nav>
<main style="flex:1;min-width:0;padding:24px 28px">
<p style="font-size:14px;margin:0 0 8px"><span class="muted">만들기 / 영상 생성</span> <button class="btn btn-outline" style="margin-left:8px">▶ 사용법 따라 하기</button></p>
<h1 style="font-size:30px;margin:0 0 20px">영상 생성</h1>
<div style="display:flex;gap:20px;align-items:flex-start">
<div class="card" style="width:520px;flex:none;padding:20px">
<p style="font-size:15px;font-weight:700;margin:0 0 8px">모델</p>
<select aria-label="모델" style="width:100%;height:40px;border:1px solid #e5e5e5;border-radius:6px;padding:0 10px;font-size:14px;background:#ffffff"><option>Seedance 2.5 · 최대 30초 · 1080p</option></select>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
<button class="btn btn-outline">글</button>
<button class="btn btn-outline">첫/끝 프레임</button>
<button class="btn btn-outline">레퍼런스</button>
<button class="btn btn-outline">편집</button>
<button class="btn btn-outline">늘리기</button>
<span class="muted" style="font-size:13px;align-self:center">· 480p~1080p · 4~30초 · 초안 지원</span>
</div>
<p class="muted" style="font-size:13px;margin:12px 0 0">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p>
<p style="font-size:15px;font-weight:700;margin:20px 0 8px">모드</p>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">
<button class="btn btn-outline">Text to Video</button>
<button class="btn btn-outline">Image to Video</button>
<button class="btn btn-yellow">Reference to Video</button>
<button class="btn btn-outline">Edit Video</button>
<button class="btn btn-outline">Extend Video</button>
</div>
<div style="display:flex;align-items:center;gap:8px;margin-top:20px">
<p style="font-size:15px;font-weight:700;margin:0">Reference to Video 입력</p>
<span class="muted" style="font-size:13px">0 / 30장</span>
<span style="flex:1"></span>
<button class="btn btn-outline">에셋 관리 ›</button>
</div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px">
<button class="btn btn-outline" style="height:96px;flex-direction:column;gap:6px">+ @Image1 <span class="chip" style="background:#FDCB1D;border:none">필수</span></button>
<button class="btn btn-outline" style="height:96px;flex-direction:column;gap:6px">+ @Image2 <span class="muted">선택</span></button>
<button class="btn btn-outline" style="height:96px;flex-direction:column;gap:6px">+ @Image3 <span class="muted">선택</span></button>
<button class="btn btn-outline" style="height:96px;flex-direction:column;gap:6px">+ @Image4 <span class="muted">선택</span></button>
</div>
<p class="muted" style="font-size:13px;margin:10px 0 0">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p>
<div style="display:flex;align-items:center;gap:8px;margin-top:20px">
<p style="font-size:15px;font-weight:700;margin:0">프롬프트</p>
<span class="muted" style="font-size:13px">@를 치면 내 에셋을 불러와요</span>
<span style="flex:1"></span>
<button class="btn btn-outline">A−</button>
<span style="font-size:13px">13px</span>
<button class="btn btn-outline">A+</button>
</div>
<textarea aria-label="프롬프트" style="width:100%;min-height:150px;border:1px solid #e5e5e5;border-radius:6px;padding:12px;font-size:14px;line-height:1.6;margin-top:8px;resize:vertical">Family commercial, everyone in the right seat, 10 seconds, one continuous shot.

Setup. 16:9, 10 seconds, real-time speed, one continuous shot with no cuts.
References: @Image1 is the house, driveway and car seen from across the …</textarea>
<p class="muted" style="font-size:13px;margin:8px 0 0">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:14px">
<button class="btn btn-yellow" aria-pressed="true">Draft</button>
<button class="btn btn-outline">480p 🔒</button>
<button class="btn btn-outline">16:9 ▾</button>
<button class="btn btn-outline">길이 ▾</button>
<button class="btn btn-outline">🔊 소리 켬</button>
</div>
<div class="card" style="margin-top:16px;padding:14px 16px;background:#f7f7f5">
<p style="font-size:14px;font-weight:700;margin:0 0 8px">생성 전 점검</p>
<p style="font-size:13px;margin:6px 0">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요 <button class="btn btn-outline" style="margin-left:6px">추가하러 가기 →</button></p>
<p style="font-size:13px;margin:6px 0">✕ 프롬프트가 비어 있어요. 만들 장면을 적으면 생성할 수 있어요 <button class="btn btn-outline" style="margin-left:6px">프롬프트로 가기 →</button></p>
<p style="font-size:13px;margin:6px 0">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p>
<p style="font-size:13px;margin:6px 0">✕ 길이를 골라 주세요. 고르면 예상 차감이 보여요 <button class="btn btn-outline" style="margin-left:6px">길이 고르기 →</button></p>
</div>
<p class="muted" style="font-size:13px;margin:8px 0 0">생성이 꺼진 이유 · 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p>
<div style="display:flex;align-items:center;gap:8px;margin-top:16px">
<span class="muted" style="font-size:13px">저장 위치</span>
<span style="font-size:14px">안3 가족 SUV 광고 › 집 앞 → 차 안</span>
<button class="btn btn-outline">바꾸기</button>
</div>
<p style="font-size:13px;margin:12px 0 0">Draft · 480p · 길이를 고르면 예상 차감이 보여요 <span class="chip">5초 추천</span></p>
<p class="muted" style="font-size:13px;margin:8px 0 0">1080p 최종은 결과 카드에서 따로 · ○○ 크레딧</p>
<div style="display:flex;align-items:center;gap:8px;margin-top:14px">
<button class="btn btn-dark" disabled>길이를 골라 주세요</button>
<button class="btn btn-outline">🔔 끝나면 알림</button>
<span class="muted" style="font-size:13px;margin-left:auto">잔액 52,587</span>
</div>
</div>
<aside style="flex:1;min-width:0">
<p class="muted" style="font-size:13px;margin:4px 0">1080p 최종 생성 8초 1,808cr</p>
<p class="muted" style="font-size:13px;margin:4px 0">확인 · 진행 중 · FINAL · 1080p</p>
</aside>
</div>
<div style="margin-top:32px">
<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
<h2 style="font-size:18px;margin:0">생성 기록 · 5개</h2>
<span style="flex:1"></span>
<button class="btn btn-outline">레퍼런스 크기</button>
<button class="btn btn-outline">⤢</button>
<span class="chip">1080p 최종</span>
</div>
<article class="card" style="display:flex;gap:16px;padding:16px;margin-bottom:16px">
<div class="img-ph" style="width:55%;min-height:220px;flex:none">G1 파트1 4차 영상 (16:9)<br><span class="chip">1080p 최종</span></div>
<div style="flex:1;min-width:0">
<div style="display:flex;align-items:center;gap:6px">
<h3 style="font-size:16px;margin:0">G1 파트1 4차 — 잘못 탄 가족</h3>
<button class="btn btn-outline">✎</button>
<span style="flex:1"></span>
<button class="btn btn-outline">480p 초안</button>
<button class="btn btn-outline">1080p 최종</button>
<button class="btn btn-outline">＋</button>
<button class="btn btn-outline">★</button>
</div>
<p class="muted" style="font-size:13px;margin:8px 0 0">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p>
<p class="muted" style="font-size:13px;margin:4px 0 0">Seedance 2.5 · Reference to Video · 10,214자 · 11월 10일 14:02 시작 · 1분 48초</p>
<div style="display:flex;align-items:center;gap:6px;margin-top:10px"><button class="btn btn-outline">A−</button><span style="font-size:13px">12.5px</span><button class="btn btn-outline">A+</button></div>
<p style="font-size:13px;line-height:1.6;margin:8px 0">Family commercial, wrong seats, 8 seconds, one har… @Image1 is the house and driveway, @Image2 is the car interior seen from the passenger seat, @Image3 is the rear seat with the baby car seat, @Image4 is the dad, @Image5 is the mom, @Image6 is the son, @Image7 is the baby, @Image8 is the baby car seat and the pacifier. Characters. …</p>
<button class="btn btn-outline">▼ 전체 프롬프트 보기</button>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
<span class="chip">@Image1</span><span class="chip">@Image2</span><span class="chip">@Image3</span><span class="chip">@Image4</span><span class="chip">@Image5</span><span class="chip">@Image6</span><span class="chip">@Image7</span><span class="chip">@Image8</span>
</div>
<div style="display:flex;gap:6px;margin-top:10px"><span class="chip">1080p</span><span class="chip">0:08</span><span class="chip">16:9</span></div>
<p style="font-size:13px;margin:10px 0 0">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 …</p>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
<button class="btn btn-outline">＋5초 늘리기</button>
<button class="btn btn-outline">영상 업스케일</button>
<button class="btn btn-outline">립싱크</button>
<button class="btn btn-outline">이 장면으로 Turn</button>
<button class="btn btn-outline">Flex Board 컷으로</button>
</div>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
<button class="btn btn-outline">↻ 다시 실행</button>
<button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
<button class="btn btn-outline">생성 기록 보기 →</button>
<button class="btn btn-outline">이어서 ▾</button>
<button class="btn btn-outline">⧉ 프롬프트 복사</button>
<button class="btn btn-outline">🗑 삭제</button>
</div>
</div>
</article>
<article class="card" style="display:flex;gap:16px;padding:16px;margin-bottom:16px">
<div class="img-ph" style="width:55%;min-height:220px;flex:none">G2 파트2 바깥 4차 영상 (16:9)<br><span class="chip">480p 초안</span></div>
<div style="flex:1;min-width:0">
<div style="display:flex;align-items:center;gap:6px">
<h3 style="font-size:16px;margin:0">G2 파트2 바깥 4차</h3>
<button class="btn btn-outline">✎</button>
<span style="flex:1"></span>
<button class="btn btn-outline">480p 초안</button>
<button class="btn btn-outline">1080p 최종</button>
<button class="btn btn-outline">＋</button>
<button class="btn btn-outline">★</button>
</div>
<p class="muted" style="font-size:13px;margin:8px 0 0">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p>
<p class="muted" style="font-size:13px;margin:4px 0 0">Seedance 2.5 · Reference to Video · 10,401자 · 11월 10일 13:51 시작 · 2분 05초</p>
<div style="display:flex;align-items:center;gap:6px;margin-top:10px"><button class="btn btn-outline">A−</button><span style="font-size:13px">12.5px</span><button class="btn btn-outline">A+</button></div>
<p style="font-size:13px;line-height:1.6;margin:8px 0">Family commercial, everyone in the right seat, 10 seconds, one continuous shot. Setup. 16:9, 10 seconds, real-time speed, one continuous shot with no cuts. References: @Image1 is the house, driveway and car seen from across the … @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man …</p>
<button class="btn btn-outline">▼ 전체 프롬프트 보기</button>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
<span class="chip">@Image1</span><span class="chip">@Image2</span><span class="chip">@Image3</span><span class="chip">@Image4</span><span class="chip">@Image5</span><span class="chip">@Image6</span>
</div>
<div style="display:flex;gap:6px;margin-top:10px"><span class="chip">480p</span><span class="chip">0:10</span><span class="chip">16:9</span></div>
<p style="font-size:13px;margin:10px 0 0">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 …</p>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
<button class="btn btn-outline">↻ 다시 실행</button>
<button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
<button class="btn btn-outline">생성 기록 보기 →</button>
<button class="btn btn-outline">이어서 ▾</button>
<button class="btn btn-outline">⧉ 프롬프트 복사</button>
<button class="btn btn-outline">🗑 삭제</button>
</div>
</div>
</article>
<article class="card" style="display:flex;gap:16px;padding:16px;margin-bottom:16px">
<div class="img-ph" style="width:55%;min-height:220px;flex:none">G3 파트2 실내 1차 영상 (16:9)<br><span class="chip">480p 초안</span><br>⚠ 생성 실패 · 서버 오류</div>
<div style="flex:1;min-width:0">
<p style="font-size:15px;font-weight:700;margin:0">⚠ 생성 실패 · 서버 오류</p>
<p style="font-size:13px;margin:8px 0">실패 → 돌려주는 중 → 돌려받음 · ○○ 크레딧</p>
<p class="muted" style="font-size:13px;margin:0">사용 내역에 + 로 남아요</p>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
<button class="btn btn-outline">↻ 다시 실행</button>
<button class="btn btn-outline">다른 모델로 시도 (Kling 4.0)</button>
</div>
<div style="display:flex;align-items:center;gap:6px;margin-top:16px">
<h3 style="font-size:16px;margin:0">G3 파트2 실내 1차</h3>
<button class="btn btn-outline">✎</button>
<button class="btn btn-outline">★</button>
</div>
<p class="muted" style="font-size:13px;margin:8px 0 0">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p>
<p class="muted" style="font-size:13px;margin:4px 0 0">Seedance 2.5 · Reference to Video · 10,207자 · 11월 10일 14:11 시작 · 실패</p>
<div style="display:flex;align-items:center;gap:6px;margin-top:10px"><button class="btn btn-outline">A−</button><span style="font-size:13px">12.5px</span><button class="btn btn-outline">A+</button></div>
<p style="font-size:13px;line-height:1.6;margin:8px 0">Family commercial, happy ending inside the car, 5 … @Image1 is the full car interior seen from the dashboard l… @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man …</p>
<button class="btn btn-outline">▼ 전체 프롬프트 보기</button>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
<span class="chip">@Image1</span><span class="chip">@Image2</span><span class="chip">@Image3</span><span class="chip">@Image4</span><span class="chip">@Image5</span>
</div>
<div style="display:flex;gap:6px;margin-top:10px"><span class="chip">480p</span><span class="chip">0:05</span><span class="chip">16:9</span></div>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
<button class="btn btn-outline">↻ 다시 실행</button>
<button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
<button class="btn btn-outline">생성 기록 보기 →</button>
<button class="btn btn-outline">이어서 ▾</button>
<button class="btn btn-outline">⧉ 프롬프트 복사</button>
<button class="btn btn-outline">🗑 삭제</button>
</div>
</div>
</article>
<article class="card" style="display:flex;gap:16px;padding:16px;margin-bottom:16px">
<div class="img-ph" style="width:55%;min-height:220px;flex:none">G3 파트2 실내 영상 (16:9)<br><span class="chip">480p 초안</span></div>
<div style="flex:1;min-width:0">
<div style="display:flex;align-items:center;gap:6px">
<h3 style="font-size:16px;margin:0">G3 파트2 실내</h3>
<button class="btn btn-outline">✎</button>
<span style="flex:1"></span>
<button class="btn btn-outline">＋</button>
<button class="btn btn-outline">★</button>
</div>
<p class="muted" style="font-size:13px;margin:8px 0 0">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p>
<p class="muted" style="font-size:13px;margin:4px 0 0">Seedance 2.5 · Reference to Video · 10,207자 · 11월 10일 14:20 시작 · 1분 12초</p>
<div style="display:flex;align-items:center;gap:6px;margin-top:10px"><button class="btn btn-outline">A−</button><span style="font-size:13px">12.5px</span><button class="btn btn-outline">A+</button></div>
<p style="font-size:13px;line-height:1.6;margin:8px 0">Family commercial, happy ending inside the car, 5 … @Image1 is the full car interior seen from the dashboard l… @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man …</p>
<button class="btn btn-outline">▼ 전체 프롬프트 보기</button>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
<span class="chip">@Image1</span><span class="chip">@Image2</span><span class="chip">@Image3</span><span class="chip">@Image4</span><span class="chip">@Image5</span><span class="chip">@Image6</span>
</div>
<div style="display:flex;gap:6px;margin-top:10px"><span class="chip">480p</span><span class="chip">0:05</span><span class="chip">16:9</span></div>
<button class="btn btn-yellow" style="margin-top:12px">1080p 최종 만들기 · ○○ 크레딧</button>
<p style="font-size:13px;margin:8px 0 0">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p>
<p style="font-size:13px;margin:6px 0 0"><span class="chip">1080p 전환 가능 · D-11</span></p>
<p class="muted" style="font-size:13px;margin:6px 0 0">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
<button class="btn btn-outline">↻ 다시 실행</button>
<button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
<button class="btn btn-outline">생성 기록 보기 →</button>
<button class="btn btn-outline">이어서 ▾</button>
<button class="btn btn-outline">⧉ 프롬프트 복사</button>
<button class="btn btn-outline">🗑 삭제</button>
</div>
</div>
</article>
<article class="card" style="display:flex;gap:16px;padding:16px;margin-bottom:16px">
<div class="img-ph" style="width:55%;min-height:220px;flex:none">G2 파트2 바깥 3차 영상 (16:9)<br><span class="chip">480p 초안</span></div>
<div style="flex:1;min-width:0">
<div style="display:flex;align-items:center;gap:6px">
<h3 style="font-size:16px;margin:0">G2 파트2 바깥 3차</h3>
<button class="btn btn-outline">✎</button>
<span style="flex:1"></span>
<button class="btn btn-outline">＋</button>
<button class="btn btn-outline">★</button>
</div>
<p class="muted" style="font-size:13px;margin:8px 0 0">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p>
<p class="muted" style="font-size:13px;margin:4px 0 0">Seedance 2.5 · Reference to Video · 10,401자 · 11월 9일 13:51 시작 · 2분 05초</p>
<div style="display:flex;align-items:center;gap:6px;margin-top:10px"><button class="btn btn-outline">A−</button><span style="font-size:13px">12.5px</span><button class="btn btn-outline">A+</button></div>
<p style="font-size:13px;line-height:1.6;margin:8px 0">Family commercial, everyone in the right seat, 10 seconds, one continuous shot. Setup. 16:9, 10 seconds, real-time speed, one continuous shot with no cuts. References: @Image1 is the house, driveway and car seen from across the … @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat. Characters. The dad is a man …</p>
<button class="btn btn-outline">▼ 전체 프롬프트 보기</button>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
<span class="chip">@Image1</span><span class="chip">@Image2</span><span class="chip">@Image3</span><span class="chip">@Image4</span><span class="chip">@Image5</span>
</div>
<div style="display:flex;gap:6px;margin-top:10px"><span class="chip">480p</span><span class="chip">0:10</span><span class="chip">16:9</span></div>
<button class="btn btn-yellow" style="margin-top:12px">1080p 최종 만들기 · ○○ 크레딧</button>
<p style="font-size:13px;margin:8px 0 0">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p>
<p style="font-size:13px;margin:6px 0 0"><span class="chip">1080p 전환 가능 · D-10</span></p>
<p class="muted" style="font-size:13px;margin:6px 0 0">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
<button class="btn btn-outline">↻ 다시 실행</button>
<button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
<button class="btn btn-outline">생성 기록 보기 →</button>
<button class="btn btn-outline">이어서 ▾</button>
<button class="btn btn-outline">⧉ 프롬프트 복사</button>
<button class="btn btn-outline">🗑 삭제</button>
</div>
</div>
</article>
</div>
</main>
</div>
</section>
</template>
