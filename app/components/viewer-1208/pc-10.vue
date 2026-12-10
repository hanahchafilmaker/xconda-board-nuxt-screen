<!-- 10 PC · S-15 이미지 생성 — source: parts/screens-06-10.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-10" class="screen" data-title="10 PC · S-15 이미지 생성" style="max-width:1280px;margin:0 auto 48px;color:#111111;background:#fff;border:1px solid #e5e5e5">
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
      <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-bottom:4px;background:#f7f7f5;font-weight:700">이미지 생성</button>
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
      <div style="display:flex;align-items:center;gap:12px"><span>만들기 / 이미지 생성</span><button class="btn btn-outline">▶ 사용법 따라 하기</button></div>
      <h1 style="font-size:28px;margin:16px 0 20px">이미지 생성</h1>
      <div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">
        <div class="card" style="width:520px;max-width:100%;flex:none;padding:19px">
          <label style="display:block;margin-bottom:6px" for="model-10">모델</label>
          <select id="model-10" style="width:100%;padding:9px 11px;border:1px solid #e5e5e5;border-radius:6px;margin-bottom:12px">
            <option>Seedream 5.5 · 최대 9장 · 2K · 기본 · New</option>
          </select>
          <p style="margin:0 0 12px"><strong>참조 이미지 최대 10장</strong> <span class="muted">· 1K~2K · 한 번에 최대 9장 · 비율 8종 · 투명 배경</span></p>
          <div style="border:1px solid #e5e5e5;border-radius:6px;padding:13px;margin-bottom:12px">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
              <span><strong>참조 이미지</strong> <span class="muted">0 / 10장</span></span>
              <span style="flex:1"></span>
              <button class="btn btn-outline">에셋 관리 ›</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
              <button class="btn btn-outline" style="height:103px">+ @Image1 선택</button>
              <button class="btn btn-outline" style="height:103px">+ @Image2 선택</button>
              <button class="btn btn-outline" style="height:103px">+ @Image3 선택</button>
              <button class="btn btn-outline" style="height:103px">+ @Image4 선택</button>
            </div>
            <p class="muted" style="margin:10px 0 0">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. 정적 PNG·JPEG·WebP, 장당 20MB 이하.</p>
            <button class="btn btn-outline" aria-label="에셋 관리 열기">→</button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;flex-wrap:wrap">
            <span>컴퓨터에서 올린 그림은</span>
            <button class="btn btn-outline">이번만 쓰기</button>
            <button class="btn btn-outline">프로젝트에도 저장</button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
            <label for="prompt-10" style="font-weight:700">프롬프트</label>
            <span class="muted">@를 치면 내 에셋을 불러와요</span>
            <span style="flex:1"></span>
            <button class="btn btn-outline">A−</button>
            <span>13px</span>
            <button class="btn btn-outline">A+</button>
          </div>
          <textarea id="prompt-10" rows="12" style="width:100%;padding:11px;border:1px solid #e5e5e5;border-radius:6px">Advertising banner photograph, 16:9, low angle, 35 mm lens, bright noon sun.

SUBJECT: one model in a mustard-yellow tailored suit standing alone in the middle of a white salt desert, facing the camera, chin slightly up, arms relaxed.

ACTION: dozens of printed photographs are blowing up into the sky behind the model, caught mid-air at different distances; the nearest ones are sharp, the far ones are small and soft.

LAYOUT: the model sits on the left third. The right third is clean blue sky left empty for the headline text. The horizon is low, at one quarter of the frame height.

LOOK: crisp, high-contrast fashion editorial; hard shadows on the salt; no text, no logos, no other people.</textarea>
          <div style="display:flex;gap:8px;align-items:center;margin:8px 0 12px">
            <span class="muted" style="flex:1">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</span>
            <span>695 / 32,000</span>
          </div>
          <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">
            <button class="btn btn-outline">16:9 ▾</button>
            <button class="btn btn-outline">2K ▾</button>
            <button class="btn btn-outline">배경: 자동 ▾</button>
            <button class="btn btn-outline">1장 ▾</button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
            <span>저장 위치</span>
            <span style="flex:1"></span>
            <button class="btn btn-outline">바꾸기</button>
          </div>
          <button class="btn btn-yellow" style="width:100%;margin-bottom:8px">생성 · 1장 <span class="muted">○○ 크레딧</span></button>
          <div style="display:flex;align-items:center;gap:8px">
            <button class="btn btn-outline">🔔 끝나면 알림</button>
            <span style="flex:1"></span>
            <span>잔액 52,587</span>
          </div>
        </div>
        <div style="flex:1;min-width:300px">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
            <h2 style="font-size:16px;margin:0">생성 기록 · 7개</h2>
            <span style="flex:1"></span>
            <label for="refsize-10">레퍼런스 크기</label>
            <input id="refsize-10" type="range" min="0" max="100" value="28" style="width:120px" aria-label="레퍼런스 크기">
          </div>

          <article class="card" style="padding:12px;margin-bottom:14px">
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <div class="img-ph" style="width:280px;max-width:100%;height:240px;flex:none">생성 이미지 — 카드와 폰 1인칭 (2K · 1장)</div>
              <div style="flex:1;min-width:240px">
                <div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
                <div style="display:flex;align-items:center;gap:8px;margin:10px 0">
                  <h3 style="margin:0;flex:1">카드와 폰 1인칭</h3>
                  <button class="btn btn-outline" aria-label="이름 수정">✎</button>
                  <button class="btn btn-outline" aria-label="아이콘 버튼 — 원문 라벨 없음"></button>
                  <button class="btn btn-outline">＋</button>
                  <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
                </div>
                <p class="muted" style="margin:0 0 8px">Seedream 5.5 · 37자 · 오늘 09:52 시작 · 14초 <button class="btn btn-outline">A−</button> 12.5px <button class="btn btn-outline">A+</button></p>
                <p style="margin:0 0 8px">축제 잔디밭, 한 손에 초록 카드, 다른 손에 폰을 든 1인칭 사진</p>
                <button class="btn btn-outline" style="margin-bottom:8px">▼ 전체 프롬프트 보기</button>
                <p class="muted" style="margin:0 0 8px">참조 없이 글만으로 만들었어요</p>
                <p style="margin:0 0 10px"><span class="chip">9:16</span> <span class="chip">2K</span> <span class="chip">1장</span></p>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button class="btn btn-outline">↻ 다시 실행</button>
                  <button class="btn btn-outline">이어서 ▾</button>
                  <button class="btn btn-outline">⧉ 프롬프트 복사</button>
                  <button class="btn btn-outline">🗑 삭제</button>
                  <button class="btn btn-outline">⤴ 프롬프트 다시 쓰기</button>
                  <button class="btn btn-outline">생성 기록 보기 →</button>
                </div>
              </div>
            </div>
          </article>

          <article class="card" style="padding:12px;margin-bottom:14px">
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <div class="img-ph" style="width:280px;max-width:100%;height:240px;flex:none">생성 이미지 — 회색 카드와 폰 (2K · 1장)</div>
              <div style="flex:1;min-width:240px">
                <div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
                <div style="display:flex;align-items:center;gap:8px;margin:10px 0">
                  <h3 style="margin:0;flex:1">회색 카드와 폰</h3>
                  <button class="btn btn-outline" aria-label="이름 수정">✎</button>
                  <button class="btn btn-outline" aria-label="아이콘 버튼 — 원문 라벨 없음"></button>
                  <button class="btn btn-outline">＋</button>
                  <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
                </div>
                <p class="muted" style="margin:0 0 8px">Seedream 5.5 · 31자 · 오늘 10:05 시작 · 12초 <button class="btn btn-outline">A−</button> 12.5px <button class="btn btn-outline">A+</button></p>
                <p style="margin:0 0 8px">축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진</p>
                <button class="btn btn-outline" style="margin-bottom:8px">▼ 전체 프롬프트 보기</button>
                <p class="muted" style="margin:0 0 8px">참조 없이 글만으로 만들었어요</p>
                <p style="margin:0 0 10px"><span class="chip">9:16</span> <span class="chip">2K</span> <span class="chip">1장</span></p>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button class="btn btn-outline">↻ 다시 실행</button>
                  <button class="btn btn-outline">이어서 ▾</button>
                  <button class="btn btn-outline">⧉ 프롬프트 복사</button>
                  <button class="btn btn-outline">🗑 삭제</button>
                  <button class="btn btn-outline">⤴ 프롬프트 다시 쓰기</button>
                  <button class="btn btn-outline">생성 기록 보기 →</button>
                </div>
              </div>
            </div>
          </article>

          <article class="card" style="padding:12px;margin-bottom:14px">
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <div class="img-ph" style="width:280px;max-width:100%;height:160px;flex:none">생성 이미지 — 집 앞 정면 2K (2K · 1장)</div>
              <div style="flex:1;min-width:240px">
                <div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
                <div style="display:flex;align-items:center;gap:8px;margin:10px 0">
                  <h3 style="margin:0;flex:1">집 앞 정면 2K</h3>
                  <button class="btn btn-outline" aria-label="이름 수정">✎</button>
                  <button class="btn btn-outline" aria-label="아이콘 버튼 — 원문 라벨 없음"></button>
                  <button class="btn btn-outline">✓</button>
                  <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
                </div>
                <p class="muted" style="margin:0 0 8px">GPT Image 2.5 Flare · 397자 · 11월 11일 10:41 시작 · 10초 <button class="btn btn-outline">A−</button> 12.5px <button class="btn btn-outline">A+</button></p>
                <p style="margin:0 0 8px">Photorealistic exterior photograph, 16:9, eye level, 35 mm lens, summer morning light. A two-storey detached house in a quiet Korean suburb, seen straight from the front across a short concrete driveway. White walls, dark grey roof, a small lawn on the left. One white family SUV is parked on the driveway, nose toward the house, driver door closed. No people, no text, no license plate number.</p>
                <button class="btn btn-outline" style="margin-bottom:8px">▼ 전체 프롬프트 보기</button>
                <p class="muted" style="margin:0 0 8px">참조 없이 글만으로 만들었어요</p>
                <p style="margin:0 0 10px"><span class="chip">16:9</span> <span class="chip">2K</span> <span class="chip">1장</span></p>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button class="btn btn-outline">↻ 다시 실행</button>
                  <button class="btn btn-outline">이어서 ▾</button>
                  <button class="btn btn-outline">⧉ 프롬프트 복사</button>
                  <button class="btn btn-outline">🗑 삭제</button>
                  <button class="btn btn-outline">⤴ 프롬프트 다시 쓰기</button>
                  <button class="btn btn-outline">생성 기록 보기 →</button>
                </div>
              </div>
            </div>
          </article>

          <article class="card" style="padding:12px;margin-bottom:14px">
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <div class="img-ph" style="width:280px;max-width:100%;height:160px;flex:none">생성 이미지 — 차 실내 전체 (2K · 1장)</div>
              <div style="flex:1;min-width:240px">
                <div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
                <div style="display:flex;align-items:center;gap:8px;margin:10px 0">
                  <h3 style="margin:0;flex:1">차 실내 전체</h3>
                  <button class="btn btn-outline" aria-label="이름 수정">✎</button>
                  <button class="btn btn-outline" aria-label="아이콘 버튼 — 원문 라벨 없음"></button>
                  <button class="btn btn-outline">✓</button>
                  <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
                </div>
                <p class="muted" style="margin:0 0 8px">Nano Banana Pro · 445자 · 11월 11일 10:42 시작 · 11초 <button class="btn btn-outline">A−</button> 12.5px <button class="btn btn-outline">A+</button></p>
                <p style="margin:0 0 8px">Photorealistic car interior, 16:9, 24 mm lens, seen from the middle of the second row looking forward. This is the inside of the white SUV parked in front of the house in @Image1. Beige leather seats, black dashboard, steering wheel on the left. A grey infant car seat is installed on the right side of the second row. Through the windshield: the driveway and the front of the house from @Image1, in the same morning light. No people, no text.</p>
                <button class="btn btn-outline" style="margin-bottom:8px">▼ 전체 프롬프트 보기</button>
                <div class="img-ph" style="width:96px;height:96px;margin-bottom:8px">참조 이미지</div>
                <p style="margin:0 0 10px"><span class="chip">16:9</span> <span class="chip">2K</span> <span class="chip">1장</span></p>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button class="btn btn-outline">↻ 다시 실행</button>
                  <button class="btn btn-outline">이어서 ▾</button>
                  <button class="btn btn-outline">⧉ 프롬프트 복사</button>
                  <button class="btn btn-outline">🗑 삭제</button>
                  <button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
                  <button class="btn btn-outline">생성 기록 보기 →</button>
                </div>
              </div>
            </div>
          </article>

          <article class="card" style="padding:12px;margin-bottom:14px">
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <div class="img-ph" style="width:280px;max-width:100%;height:160px;flex:none">생성 이미지 — 아기 카시트·쪽쪽이 (2K · 1장)</div>
              <div style="flex:1;min-width:240px">
                <div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
                <div style="display:flex;align-items:center;gap:8px;margin:10px 0">
                  <h3 style="margin:0;flex:1">아기 카시트·쪽쪽이</h3>
                  <button class="btn btn-outline" aria-label="이름 수정">✎</button>
                  <button class="btn btn-outline" aria-label="아이콘 버튼 — 원문 라벨 없음"></button>
                  <button class="btn btn-outline">✓</button>
                  <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
                </div>
                <p class="muted" style="margin:0 0 8px">Seedream 5.5 · 331자 · 11월 10일 10:43 시작 · 12초 <button class="btn btn-outline">A−</button> 12.5px <button class="btn btn-outline">A+</button></p>
                <p style="margin:0 0 8px">Photorealistic close-up, 4:3, 50 mm lens. The grey infant car seat on the right side of the second row of @Image1, shot from the open rear door. A light-blue pacifier rests on the seat cushion. Soft daylight comes through the side window. Shallow depth of field; the front seats are blurred in the background. No people, no text.</p>
                <button class="btn btn-outline" style="margin-bottom:8px">▼ 전체 프롬프트 보기</button>
                <div class="img-ph" style="width:96px;height:96px;margin-bottom:8px">참조 이미지</div>
                <p style="margin:0 0 10px"><span class="chip">4:3</span> <span class="chip">2K</span> <span class="chip">1장</span></p>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button class="btn btn-outline">↻ 다시 실행</button>
                  <button class="btn btn-outline">이어서 ▾</button>
                  <button class="btn btn-outline">⧉ 프롬프트 복사</button>
                  <button class="btn btn-outline">🗑 삭제</button>
                  <button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
                  <button class="btn btn-outline">생성 기록 보기 →</button>
                </div>
              </div>
            </div>
          </article>

          <article class="card" style="padding:12px;margin-bottom:14px">
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <div class="img-ph" style="width:280px;max-width:100%;height:160px;flex:none">생성 이미지 — 배너 배경(가로) (2K · 2장)</div>
              <div style="flex:1;min-width:240px">
                <div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
                <div style="display:flex;align-items:center;gap:8px;margin:10px 0">
                  <h3 style="margin:0;flex:1">배너 배경(가로)</h3>
                  <button class="btn btn-outline" aria-label="이름 수정">✎</button>
                  <button class="btn btn-outline" aria-label="아이콘 버튼 — 원문 라벨 없음"></button>
                  <button class="btn btn-outline">＋</button>
                  <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
                </div>
                <p class="muted" style="margin:0 0 8px">Seedream 5.5 · 695자 · 11월 11일 10:41 시작 · 8초 <button class="btn btn-outline">A−</button> 12.5px <button class="btn btn-outline">A+</button></p>
                <p style="margin:0 0 8px">Advertising banner photograph, 16:9, low angle, 35 mm lens, bright noon sun. SUBJECT: one model in a mustard-yellow tailored suit standing alone in the middle of a white salt desert, facing the camera, chin slightly up, arms relaxed. ACTION: dozens of printed photographs are blowing up into the sky behind the model, caught mid-air at different distances; the nearest ones are sharp, the far ones are small and soft. LAYOUT: the model sits on the left third. The right third is clean blue sky left empty for the headline text. The horizon is low, at one quarter of the frame height. LOOK: crisp, high-contrast fashion editorial; hard shadows on the salt; no text, no logos, no other people.</p>
                <button class="btn btn-outline" style="margin-bottom:8px">▼ 전체 프롬프트 보기</button>
                <p class="muted" style="margin:0 0 8px">참조 없이 글만으로 만들었어요</p>
                <p style="margin:0 0 10px"><span class="chip">16:9</span> <span class="chip">2K</span> <span class="chip">2장</span></p>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button class="btn btn-outline">↻ 다시 실행</button>
                  <button class="btn btn-outline">이어서 ▾</button>
                  <button class="btn btn-outline">⧉ 프롬프트 복사</button>
                  <button class="btn btn-outline">🗑 삭제</button>
                  <button class="btn btn-outline">⤴ 프롬프트 다시 쓰기</button>
                  <button class="btn btn-outline">생성 기록 보기 →</button>
                </div>
              </div>
            </div>
          </article>

          <article class="card" style="padding:12px;margin-bottom:14px">
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <div class="img-ph" style="width:280px;max-width:100%;height:240px;flex:none">생성 이미지 — 배너 배경(세로) (2K · 1장)</div>
              <div style="flex:1;min-width:240px">
                <div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
                <div style="display:flex;align-items:center;gap:8px;margin:10px 0">
                  <h3 style="margin:0;flex:1">배너 배경(세로)</h3>
                  <button class="btn btn-outline" aria-label="이름 수정">✎</button>
                  <button class="btn btn-outline" aria-label="아이콘 버튼 — 원문 라벨 없음"></button>
                  <button class="btn btn-outline">＋</button>
                  <button class="btn btn-outline" aria-label="즐겨찾기">★</button>
                </div>
                <p class="muted" style="margin:0 0 8px">Seedream 5.5 · 363자 · 11월 11일 10:42 시작 · 9초 <button class="btn btn-outline">A−</button> 12.5px <button class="btn btn-outline">A+</button></p>
                <p style="margin:0 0 8px">Same scene as @Image1, recomposed as a vertical 9:16 mobile banner. Kee @Image1. The model is centred and fills the lower half; t</p>
                <button class="btn btn-outline" style="margin-bottom:8px">▼ 전체 프롬프트 보기</button>
                <div class="img-ph" style="width:96px;height:96px;margin-bottom:8px">참조 이미지</div>
                <p style="margin:0 0 10px"><span class="chip">9:16</span> <span class="chip">2K</span> <span class="chip">1장</span></p>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button class="btn btn-outline">↻ 다시 실행</button>
                  <button class="btn btn-outline">이어서 ▾</button>
                  <button class="btn btn-outline">⧉ 프롬프트 복사</button>
                  <button class="btn btn-outline">🗑 삭제</button>
                  <button class="btn btn-outline">⤴ 프롬프트·참조 가져오기</button>
                  <button class="btn btn-outline">생성 기록 보기 →</button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  </div>
</section>
</template>
