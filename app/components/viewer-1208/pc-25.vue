<!-- 25 PC · 튜토리얼 · 영상 길이 고르기 — source: parts/screens-21-25.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-25" class="screen" data-title="25 PC · 튜토리얼 · 영상 길이 고르기" style="max-width:1280px;margin:0 auto 48px;color:#111111;background:#fff;border:1px solid #e5e5e5">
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
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
        <span class="muted">만들기 / 영상 생성</span>
        <button class="btn btn-outline">▶ 사용법 따라 하기</button>
      </div>
      <h1 style="font-size:28px;margin:12px 0 20px">영상 생성</h1>
      <div style="display:flex;gap:20px;align-items:flex-start;flex-wrap:wrap">
        <div style="width:520px;max-width:100%;flex:none">
          <p style="margin:0 0 6px;font-weight:700">모델</p>
          <button class="btn btn-outline" style="width:100%;text-align:left;margin-bottom:8px">Seedance 2.5 · 최대 30초 · 1080p</button>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px">
            <button class="btn btn-outline">글</button>
            <button class="btn btn-outline">첫/끝 프레임</button>
            <button class="btn btn-outline">레퍼런스</button>
            <button class="btn btn-outline">편집</button>
            <button class="btn btn-outline">늘리기</button>
          </div>
          <p class="muted" style="margin:0 0 4px">· 480p~1080p · 4~30초 · 초안 지원</p>
          <p class="muted" style="margin:0 0 20px">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</p>
          <p style="margin:0 0 6px;font-weight:700">모드</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px">
            <button class="btn btn-outline">Text to Video</button>
            <button class="btn btn-outline">Image to Video</button>
            <button class="btn btn-dark">Reference to Video</button>
            <button class="btn btn-outline">Edit Video</button>
            <button class="btn btn-outline">Extend Video</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <p style="margin:0;font-weight:700">Reference to Video 입력</p>
            <span class="muted">0 / 30장</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
            <button class="btn btn-outline">+ @Image1 <span class="chip">필수</span></button>
            <button class="btn btn-outline">+ @Image2 선택</button>
            <button class="btn btn-outline">+ @Image3 선택</button>
            <button class="btn btn-outline">+ @Image4 선택</button>
          </div>
          <p class="muted" style="margin:0 0 4px">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p>
          <p style="margin:0 0 20px"><button class="btn btn-outline">→</button> <a href="#" style="color:#111111">에셋 관리 ›</a></p>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <p style="margin:0;font-weight:700">프롬프트</p>
            <span class="muted">@를 치면 내 에셋을 불러와요</span>
            <span><button class="btn btn-outline" aria-label="글자 작게">A−</button> <span>13px</span> <button class="btn btn-outline" aria-label="글자 크게">A+</button></span>
          </div>
          <textarea style="width:100%;min-height:110px;padding:10px 12px;border:1px solid #e5e5e5;border-radius:8px;margin-bottom:6px" aria-label="프롬프트">Family commercial, everyone in the right seat, 10 </textarea>
          <p class="muted" style="margin:0 0 20px">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:16px">
            <button class="btn btn-outline">Draft</button>
            <button class="btn btn-outline">480p 🔒</button>
            <button class="btn btn-outline">16:9 ▾</button>
            <button class="btn btn-outline">길이 ▾</button>
            <button class="btn btn-outline">🔊 소리 켬</button>
          </div>
          <div class="card" style="padding:16px;margin-bottom:16px;background:#f7f7f5">
            <p style="margin:0 0 10px;font-weight:700">생성 전 점검</p>
            <p style="margin:0 0 8px">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요 <button class="btn btn-outline">추가하러 가기 →</button></p>
            <p style="margin:0 0 8px">✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 @Image1, @Image2, @Ima</p>
            <p style="margin:0 0 8px">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</p>
            <p style="margin:0 0 8px">✕ 길이를 골라 주세요. 고르면 예상 차감이 보여요 <button class="btn btn-outline">길이 고르기 →</button></p>
            <p class="muted" style="margin:0">생성이 꺼진 이유 · 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</p>
          </div>
          <div style="display:flex;justify-content:space-between;gap:12px;align-items:center;margin-bottom:16px">
            <span>저장 위치</span>
            <strong>안3 가족 SUV 광고 › 집 앞 → 차 안</strong>
            <button class="btn btn-outline">바꾸기</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px">
            <span>Draft · 480p · 길이를 고르면 예상 차감이 보여요</span>
            <button class="btn btn-yellow">5초 추천</button>
            <span class="muted">1080p 최종은 결과 카드에서 따로 · ○○ 크레딧</span>
          </div>
          <button class="btn btn-yellow" style="width:100%;padding:12px;margin-bottom:12px">길이를 골라 주세요</button>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <button class="btn btn-outline">🔔 끝나면 알림</button>
            <span>잔액 52,587</span>
          </div>
        </div>
        <div style="flex:1;min-width:320px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <p style="margin:0;font-weight:700">생성 기록 · 5개</p>
            <span class="muted">레퍼런스 크기 ⤢</span>
          </div>
          <div class="card" style="padding:16px;margin-bottom:16px">
            <div class="img-ph" style="height:180px">G1 파트1 4차 — 잘못 탄 가족 · 1080p 최종 썸네일</div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
              <p style="margin:0;font-weight:700">G1 파트1 4차 — 잘못 탄 가족 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
              <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
            </div>
            <div style="display:flex;gap:6px;margin:10px 0;flex-wrap:wrap">
              <button class="btn btn-outline">480p 초안</button>
              <button class="btn btn-dark">1080p 최종</button>
              <button class="btn btn-outline" aria-label="버전 추가">＋</button>
            </div>
            <p class="muted" style="margin:0 0 10px">안3가족SUV광고_EP01_S01_C1_1080p.mp4</p>
            <p class="muted" style="margin:0 0 10px">Seedance 2.5 · Reference to Video · 10,214자 · 11월 10일 14:02 시작 · 1분 48초</p>
            <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><button class="btn btn-outline" aria-label="글자 작게">A−</button><span>12.5px</span><button class="btn btn-outline" aria-label="글자 크게">A+</button></div>
            <p style="margin:0 0 8px">Family commercial, wrong seats, 8 seconds, one har <span class="chip">@Image1</span> is the house and driveway, <span class="chip">@Image2</span> is the car interior seen from the passenger seat, <span class="chip">@Image3</span> is the rear seat with the baby car seat, <span class="chip">@Image4</span> is the dad, <span class="chip">@Image5</span> is the mom, <span class="chip">@Image6</span> is the son, <span class="chip">@Image7</span> is the baby, <span class="chip">@Image8</span> is the baby car seat and the pacifier. Characters.</p>
            <button class="btn btn-outline" style="margin-bottom:10px">▼ 전체 프롬프트 보기</button>
            <p style="margin:0 0 10px"><span class="chip">1080p</span> <span class="chip">0:08</span> <span class="chip">16:9</span></p>
            <p style="margin:0 0 12px">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="btn btn-outline">↻ 다시 실행</button>
              <button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
              <button class="btn btn-outline">생성 기록 보기 →</button>
              <button class="btn btn-outline">이어서 ▾</button>
              <button class="btn btn-outline">⧉ 프롬프트 복사</button>
              <button class="btn btn-outline">🗑 삭제</button>
            </div>
          </div>
          <div class="card" style="padding:16px;margin-bottom:16px">
            <div class="img-ph" style="height:180px">G2 파트2 바깥 4차 · 480p 초안 썸네일</div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
              <p style="margin:0;font-weight:700">G2 파트2 바깥 4차 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
              <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
            </div>
            <div style="display:flex;gap:6px;margin:10px 0;flex-wrap:wrap">
              <button class="btn btn-dark">480p 초안</button>
              <button class="btn btn-outline">1080p 최종</button>
              <button class="btn btn-outline" aria-label="버전 추가">＋</button>
            </div>
            <p class="muted" style="margin:0 0 10px">안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p>
            <p class="muted" style="margin:0 0 10px">Seedance 2.5 · Reference to Video · 10,401자 · 11월 10일 13:51 시작 · 2분 05초</p>
            <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><button class="btn btn-outline" aria-label="글자 작게">A−</button><span>12.5px</span><button class="btn btn-outline" aria-label="글자 크게">A+</button></div>
            <p style="margin:0 0 8px">Family commercial, everyone in the right seat, 10 <span class="chip">@Image1</span> is the house, driveway and car seen from across th <span class="chip">@Image2</span> is the dad, <span class="chip">@Image3</span> is the mom, <span class="chip">@Image4</span> is the son, <span class="chip">@Image5</span> is the baby, <span class="chip">@Image6</span> is the baby car seat. Characters. The dad is a man</p>
            <button class="btn btn-outline" style="margin-bottom:10px">▼ 전체 프롬프트 보기</button>
            <p style="margin:0 0 10px"><span class="chip">480p</span> <span class="chip">0:10</span> <span class="chip">16:9</span></p>
            <p style="margin:0 0 12px">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="btn btn-outline">↻ 다시 실행</button>
              <button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
              <button class="btn btn-outline">생성 기록 보기 →</button>
              <button class="btn btn-outline">이어서 ▾</button>
              <button class="btn btn-outline">⧉ 프롬프트 복사</button>
              <button class="btn btn-outline">🗑 삭제</button>
            </div>
          </div>
          <div class="card" style="padding:16px;margin-bottom:16px">
            <div class="img-ph" style="height:180px">G3 파트2 실내 1차 · 480p 초안 썸네일</div>
            <p style="margin:12px 0 8px;font-weight:700">⚠ 생성 실패 · 서버 오류</p>
            <p style="margin:0 0 4px">실패 → 돌려주는 중 → 돌려받음 · ○○ 크레딧</p>
            <p class="muted" style="margin:0 0 12px">사용 내역에 + 로 남아요</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
              <button class="btn btn-outline">↻ 다시 실행</button>
              <button class="btn btn-outline">다른 모델로 시도 (Kling 4.0)</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <p style="margin:0;font-weight:700">G3 파트2 실내 1차 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
              <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
            </div>
            <p class="muted" style="margin:10px 0">안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p>
            <p class="muted" style="margin:0 0 10px">Seedance 2.5 · Reference to Video · 10,207자 · 11월 10일 14:11 시작 · 실패</p>
            <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><button class="btn btn-outline" aria-label="글자 작게">A−</button><span>12.5px</span><button class="btn btn-outline" aria-label="글자 크게">A+</button></div>
            <p style="margin:0 0 8px">Family commercial, happy ending inside the car, 5 <span class="chip">@Image1</span> is the full car interior seen from the dashboard l <span class="chip">@Image2</span> is the dad, <span class="chip">@Image3</span> is the mom, <span class="chip">@Image4</span> is the son, <span class="chip">@Image5</span> is the baby, <span class="chip">@Image6</span> is the baby car seat. Characters. The dad is a man</p>
            <button class="btn btn-outline" style="margin-bottom:10px">▼ 전체 프롬프트 보기</button>
            <p style="margin:0 0 12px"><span class="chip">480p</span> <span class="chip">0:05</span> <span class="chip">16:9</span></p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="btn btn-outline">↻ 다시 실행</button>
              <button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
              <button class="btn btn-outline">생성 기록 보기 →</button>
              <button class="btn btn-outline">이어서 ▾</button>
              <button class="btn btn-outline">⧉ 프롬프트 복사</button>
              <button class="btn btn-outline">🗑 삭제</button>
            </div>
          </div>
          <div class="card" style="padding:16px;margin-bottom:16px">
            <div class="img-ph" style="height:180px">G3 파트2 실내 · 480p 초안 썸네일</div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
              <p style="margin:0;font-weight:700">G3 파트2 실내 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
              <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
            </div>
            <div style="display:flex;gap:6px;margin:10px 0;flex-wrap:wrap">
              <button class="btn btn-dark">480p 초안</button>
              <button class="btn btn-outline" aria-label="버전 추가">＋</button>
            </div>
            <p class="muted" style="margin:0 0 10px">안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p>
            <p class="muted" style="margin:0 0 10px">Seedance 2.5 · Reference to Video · 10,207자 · 11월 10일 14:20 시작 · 1분 12초</p>
            <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><button class="btn btn-outline" aria-label="글자 작게">A−</button><span>12.5px</span><button class="btn btn-outline" aria-label="글자 크게">A+</button></div>
            <p style="margin:0 0 8px">Family commercial, happy ending inside the car, 5 <span class="chip">@Image1</span> is the full car interior seen from the dashboard l <span class="chip">@Image2</span> is the dad, <span class="chip">@Image3</span> is the mom, <span class="chip">@Image4</span> is the son, <span class="chip">@Image5</span> is the baby, <span class="chip">@Image6</span> is the baby car seat. Characters. The dad is a man</p>
            <button class="btn btn-outline" style="margin-bottom:10px">▼ 전체 프롬프트 보기</button>
            <p style="margin:0 0 10px"><span class="chip">480p</span> <span class="chip">0:05</span> <span class="chip">16:9</span></p>
            <button class="btn btn-yellow" style="margin-bottom:8px">1080p 최종 만들기 · ○○ 크레딧</button>
            <p style="margin:0 0 4px">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p>
            <p style="margin:0 0 4px">1080p 전환 가능 · D-11</p>
            <p class="muted" style="margin:0 0 12px">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="btn btn-outline">↻ 다시 실행</button>
              <button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
              <button class="btn btn-outline">생성 기록 보기 →</button>
              <button class="btn btn-outline">이어서 ▾</button>
              <button class="btn btn-outline">⧉ 프롬프트 복사</button>
              <button class="btn btn-outline">🗑 삭제</button>
            </div>
          </div>
          <div class="card" style="padding:16px;margin-bottom:16px">
            <div class="img-ph" style="height:180px">G2 파트2 바깥 3차 · 480p 초안 썸네일</div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
              <p style="margin:0;font-weight:700">G2 파트2 바깥 3차 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
              <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
            </div>
            <div style="display:flex;gap:6px;margin:10px 0;flex-wrap:wrap">
              <button class="btn btn-dark">480p 초안</button>
              <button class="btn btn-outline" aria-label="버전 추가">＋</button>
            </div>
            <p class="muted" style="margin:0 0 10px">안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p>
            <p class="muted" style="margin:0 0 10px">Seedance 2.5 · Reference to Video · 10,401자 · 11월 9일 13:51 시작 · 2분 05초</p>
            <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><button class="btn btn-outline" aria-label="글자 작게">A−</button><span>12.5px</span><button class="btn btn-outline" aria-label="글자 크게">A+</button></div>
            <p style="margin:0 0 8px">Family commercial, everyone in the right seat, 10 <span class="chip">@Image1</span> is the house, driveway and car seen from across th <span class="chip">@Image2</span> is the dad, <span class="chip">@Image3</span> is the mom, <span class="chip">@Image4</span> is the son, <span class="chip">@Image5</span> is the baby, <span class="chip">@Image6</span> is the baby car seat. Characters. The dad is a man</p>
            <button class="btn btn-outline" style="margin-bottom:10px">▼ 전체 프롬프트 보기</button>
            <p style="margin:0 0 10px"><span class="chip">480p</span> <span class="chip">0:10</span> <span class="chip">16:9</span></p>
            <button class="btn btn-yellow" style="margin-bottom:8px">1080p 최종 만들기 · ○○ 크레딧</button>
            <p style="margin:0 0 4px">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p>
            <p style="margin:0 0 4px">1080p 전환 가능 · D-10</p>
            <p class="muted" style="margin:0 0 12px">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="btn btn-outline">↻ 다시 실행</button>
              <button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
              <button class="btn btn-outline">생성 기록 보기 →</button>
              <button class="btn btn-outline">이어서 ▾</button>
              <button class="btn btn-outline">⧉ 프롬프트 복사</button>
              <button class="btn btn-outline">🗑 삭제</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
  <div role="dialog" aria-label="튜토리얼: 길이 고르기" class="card" style="max-width:360px;margin:0 28px 24px;padding:16px">
    <div style="display:flex;justify-content:space-between;align-items:center"><span>⏱</span><button class="btn btn-outline" aria-label="닫기">✕</button></div>
    <h3 style="margin:12px 0 8px">길이 고르기</h3>
    <p style="margin:0 0 16px;color:#666666">길이는 미리 정해져 있지 않아요. 「5초 추천」을 누르거나 ▾에서 고르세요. 고르기 전에는</p>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <button class="btn btn-outline">건너뛰기</button>
      <span><button class="btn btn-outline">← 이전</button> <button class="btn btn-dark">다음 →</button></span>
    </div>
    <p class="muted" style="margin:12px 0 0">← → 키로도 넘길 수 있어요</p>
  </div>
</section>
</template>
