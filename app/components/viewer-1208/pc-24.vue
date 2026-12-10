<!-- 24 PC · 튜토리얼 · 홈(스튜디오) — source: parts/screens-21-25.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-24" class="screen" data-title="24 PC · 튜토리얼 · 홈(스튜디오)" style="max-width:1280px;margin:0 auto 48px;color:#111111;background:#fff;border:1px solid #e5e5e5">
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
        <h1 style="font-size:28px;margin:0">무엇을 만들까요?</h1>
        <button class="btn btn-outline">▶ 사용법 따라 하기</button>
      </div>
      <p style="color:#666666;margin:8px 0 20px">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-bottom:24px">
        <button class="card" style="text-align:left;padding:18px">
          <span class="muted">01 · 스토리보드</span>
          <span style="display:block;font-size:20px;font-weight:700;margin:8px 0">Flex Board</span>
          <span style="color:#666666">시나리오를 컷으로 나누고 컷마다 고칩니다.</span>
        </button>
        <button class="card" style="text-align:left;padding:18px">
          <span class="muted">02 · 3D 리허설</span>
          <span style="display:block;font-size:20px;font-weight:700;margin:8px 0">Blocking Board</span>
          <span style="color:#666666">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</span>
        </button>
        <button class="card" style="text-align:left;padding:18px">
          <span class="muted">03 · 가상 세트</span>
          <span style="display:block;font-size:20px;font-weight:700;margin:8px 0">Turn</span>
          <span style="color:#666666">사진 한 장으로 360° 세트를 만듭니다.</span>
        </button>
      </div>
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px">
        <h2 style="font-size:20px;margin:0">프로젝트 · 최근 에셋</h2>
        <button class="btn btn-outline">모두 보기 →</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(198px,1fr));gap:14px;margin-bottom:24px">
        <div class="card" style="padding:0;overflow:hidden">
          <div class="img-ph" style="height:111px;border:none;border-radius:0">아빠 썸네일</div>
          <div style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip">인물</span><button class="btn btn-outline" aria-label="즐겨찾기">★</button></div>
            <p style="margin:8px 0 4px;font-weight:700">아빠 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
            <p class="muted" style="margin:0 0 10px">안3 가족 SUV 광고 › 인물</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-outline">Flex Board에 쓰기</button><button class="btn btn-outline">영상 만들기</button></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden">
          <div class="img-ph" style="height:111px;border:none;border-radius:0">엄마 썸네일</div>
          <div style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip">인물</span><button class="btn btn-outline" aria-label="즐겨찾기">☆</button></div>
            <p style="margin:8px 0 4px;font-weight:700">엄마 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
            <p class="muted" style="margin:0 0 10px">안3 가족 SUV 광고 › 인물</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-outline">Flex Board에 쓰기</button><button class="btn btn-outline">영상 만들기</button></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden">
          <div class="img-ph" style="height:111px;border:none;border-radius:0">아들 썸네일</div>
          <div style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip">인물</span><button class="btn btn-outline" aria-label="즐겨찾기">☆</button></div>
            <p style="margin:8px 0 4px;font-weight:700">아들 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
            <p class="muted" style="margin:0 0 10px">안3 가족 SUV 광고 › 인물</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-outline">Flex Board에 쓰기</button><button class="btn btn-outline">영상 만들기</button></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden">
          <div class="img-ph" style="height:111px;border:none;border-radius:0">아기 썸네일</div>
          <div style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip">인물</span><button class="btn btn-outline" aria-label="즐겨찾기">☆</button></div>
            <p style="margin:8px 0 4px;font-weight:700">아기 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
            <p class="muted" style="margin:0 0 10px">안3 가족 SUV 광고 › 인물</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-outline">Flex Board에 쓰기</button><button class="btn btn-outline">영상 만들기</button></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden">
          <div class="img-ph" style="height:111px;border:none;border-radius:0">집 앞 정면 썸네일</div>
          <div style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip">배경</span><button class="btn btn-outline" aria-label="즐겨찾기">★</button></div>
            <p style="margin:8px 0 4px;font-weight:700">집 앞 정면 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
            <p class="muted" style="margin:0 0 10px">안3 가족 SUV 광고 › 배경</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-outline">Flex Board에 쓰기</button><button class="btn btn-outline">영상 만들기</button></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden">
          <div class="img-ph" style="height:111px;border:none;border-radius:0">차 실내 전체 썸네일</div>
          <div style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip">배경</span><button class="btn btn-outline" aria-label="즐겨찾기">☆</button></div>
            <p style="margin:8px 0 4px;font-weight:700">차 실내 전체 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
            <p class="muted" style="margin:0 0 10px">안3 가족 SUV 광고 › 배경</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-outline">Flex Board에 쓰기</button><button class="btn btn-outline">영상 만들기</button></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden">
          <div class="img-ph" style="height:111px;border:none;border-radius:0">차 실내 운전석 썸네일</div>
          <div style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip">배경</span><button class="btn btn-outline" aria-label="즐겨찾기">☆</button></div>
            <p style="margin:8px 0 4px;font-weight:700">차 실내 운전석 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
            <p class="muted" style="margin:0 0 10px">프로젝트 없음</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-outline">프로젝트로 옮기기</button><button class="btn btn-outline">Flex Board에 쓰기</button><button class="btn btn-outline">영상 만들기</button></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden">
          <div class="img-ph" style="height:111px;border:none;border-radius:0">아기 카시트·쪽쪽이 썸네일</div>
          <div style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip">소품</span><button class="btn btn-outline" aria-label="즐겨찾기">☆</button></div>
            <p style="margin:8px 0 4px;font-weight:700">아기 카시트·쪽쪽이 <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
            <p class="muted" style="margin:0 0 10px">안3 가족 SUV 광고 › 소품</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-outline">Flex Board에 쓰기</button><button class="btn btn-outline">영상 만들기</button></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden">
          <div class="img-ph" style="height:111px;border:none;border-radius:0">소금 사막 · 흩날리는 사진⁠(가로) 썸네일</div>
          <div style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip">배경</span><button class="btn btn-outline" aria-label="즐겨찾기">☆</button></div>
            <p style="margin:8px 0 4px;font-weight:700">소금 사막 · 흩날리는 사진⁠(가로) <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
            <p class="muted" style="margin:0 0 10px">Seedream 배너 › 배경</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-outline">Flex Board에 쓰기</button><button class="btn btn-outline">영상 만들기</button></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden">
          <div class="img-ph" style="height:111px;border:none;border-radius:0">소금 사막 · 흩날리는 사진⁠(세로) 썸네일</div>
          <div style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip">배경</span><button class="btn btn-outline" aria-label="즐겨찾기">☆</button></div>
            <p style="margin:8px 0 4px;font-weight:700">소금 사막 · 흩날리는 사진⁠(세로) <button class="btn btn-outline" aria-label="이름 바꾸기">✎</button></p>
            <p class="muted" style="margin:0 0 10px">Seedream 배너 › 배경</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-outline">Flex Board에 쓰기</button><button class="btn btn-outline">영상 만들기</button></div>
          </div>
        </div>
      </div>
      <h2 style="font-size:20px;margin:0 0 8px">모든 컷을 연출하세요</h2>
      <p style="color:#666666;margin:0 0 16px">컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-bottom:24px">
        <button class="card" style="text-align:left;padding:18px">
          <span style="display:block;font-size:18px;font-weight:700;margin-bottom:6px">Flex Board</span>
          <span style="color:#666666">시나리오 → 6~36컷 스토리보드</span>
          <span style="display:block;margin-top:12px">열기 →</span>
        </button>
        <button class="card" style="text-align:left;padding:18px">
          <span style="display:block;font-size:18px;font-weight:700;margin-bottom:6px">Blocking Board <span class="chip">BETA</span></span>
          <span style="color:#666666">동선을 그리고 3D로 미리 보기</span>
          <span style="display:block;margin-top:12px">열기 →</span>
        </button>
        <button class="card" style="text-align:left;padding:18px">
          <span style="display:block;font-size:18px;font-weight:700;margin-bottom:6px">Turn <span class="chip">신규</span></span>
          <span style="color:#666666">사진 한 장 → 360° 세트</span>
          <span style="display:block;margin-top:12px">열기 →</span>
        </button>
      </div>
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px">
        <h2 style="font-size:20px;margin:0">더 많은 도구</h2>
        <span class="muted">이미지·영상·오디오 도구 22개</span>
        <button class="btn btn-outline">전체 도구 보기 →</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;margin-bottom:24px">
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">Director's Cut</span><span class="muted">그림체 + 대본 → 9컷 스토리보드</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">Art Director Pro</span><span class="muted">모든 컷에서 같은 인물</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">SceneSnap</span><span class="muted">이미지 1장에서 키프레임 6장</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">YouTube Ref</span><span class="muted">유튜브 영상의 느낌으로 스토리보드</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">Director's Sequence</span><span class="muted">키프레임 + 줄거리 → 8장면</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">Face Swap</span><span class="muted">원래 얼굴을 다른 얼굴로 정확히</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">Expression Transformer</span><span class="muted">표정·시점·크기를 바꿔요</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">ClothSwap</span><span class="muted">옷 부분을 칠하면 참고 옷으로</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">이미지 업스케일</span><span class="muted">저화질 사진 → 4K (Topaz)</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">CineGrade · AI 색보정</span><span class="muted">영화 장면의 색을 AI가 그대로</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">Cinematic Image Blender</span><span class="muted">인물 + 배경 합치기</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">Auto Angle Generator</span><span class="muted">이미지 1장에서 최대 34각도</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">SpinAngle</span><span class="muted">원 위에서 카메라 자리 고르기</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">Arrow View</span><span class="muted">화살표를 그리면 그 시점으로</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">Lip Sync</span><span class="muted">어떤 목소리에도 입 모양 맞추기</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">영상 업스케일</span><span class="muted">흐린 영상을 4K까지 선명하게</span></button>
        <button class="card" style="text-align:left;padding:14px"><span style="display:block;font-weight:700">SeedAudio</span><span class="muted">스튜디오 · 보이스 · 드라마 · 템플릿</span></button>
      </div>
    </main>
  </div>
  <div role="dialog" aria-label="튜토리얼: 스튜디오" class="card" style="max-width:360px;margin:0 28px 24px;padding:16px">
    <div style="display:flex;justify-content:space-between;align-items:center"><span>🧭</span><button class="btn btn-outline" aria-label="닫기">✕</button></div>
    <h3 style="margin:12px 0 8px">스튜디오</h3>
    <p style="margin:0 0 16px;color:#666666">Flex Board·Blocking Board·Turn으로 바로 들어가요. 셋 다 프로젝트의 같은 인물·배경을 씁니다.</p>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <button class="btn btn-outline">건너뛰기</button>
      <button class="btn btn-dark">다음 →</button>
    </div>
    <p class="muted" style="margin:12px 0 0">← → 키로도 넘길 수 있어요</p>
  </div>
</section>
</template>
