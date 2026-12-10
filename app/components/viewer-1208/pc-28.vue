<!-- 28 PC · 튜토리얼 · 이미지 편집 바로 적용 — source: parts/screens-26-30.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-28" class="screen" data-title="28 PC · 튜토리얼 · 이미지 편집 바로 적용" style="max-width:1280px;margin:0 auto;background:#0e0e10;color:#ececee;font-family:'Noto Sans KR',sans-serif;font-size:14px;line-height:1.5;border-bottom:1px solid #2a2a2e">

<header style="display:flex;align-items:center;gap:6px;padding:12px 20px;border-bottom:1px solid #2a2a2e;background:#0e0e10;flex-wrap:wrap">
  <div class="img-ph" style="width:113px;height:24px">Xconda 로고</div>
  <button class="btn">• 스튜디오 ▾</button>
  <button class="btn">이미지 ▾</button>
  <button class="btn">영상 ▾</button>
  <button class="btn">오디오</button><button class="btn">커뮤니티</button>
  <button class="btn">AI에게 물어보기</button>
  <span style="flex:1"></span>
  <button class="btn">🧭 페이지 네비게이션</button>
  <button class="btn">🌐 KO</button>
  <button class="btn">프로젝트 <span class="chip">29</span></button>
  <button class="btn">새 소식</button>
  <span style="padding:6px 8px">✦ 52,587</span>
  <button class="btn" style="border-radius:50%;width:34px;height:34px;padding:0">J</button>
</header>

<div style="display:flex">
  
<nav style="width:206px;flex:none;padding:12px 10px;border-right:1px solid #2a2a2e">
  <input placeholder="메뉴 찾기" style="width:100%;box-sizing:border-box;padding:7px 10px;background:#161618;border:1px solid #2a2a2e;border-radius:8px;color:#ececee;margin-bottom:6px">
  <div class="muted" style="font-size:12px;padding:14px 8px 6px">홈</div>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">홈</button>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">프로젝트 <span class='chip'>29</span></button>
  <div class="muted" style="font-size:12px;padding:14px 8px 6px">스튜디오</div>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">어떻게 시작할까요?</button>
  <div class="muted" style="font-size:12px;padding:14px 8px 6px">인물·공간 준비</div>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">Turn</button>
  <div class="muted" style="font-size:12px;padding:14px 8px 6px">연출 — 둘 중 하나</div>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">Flex Board</button>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">Blocking Board</button>
  <div class="muted" style="font-size:12px;padding:14px 8px 6px">이미지</div>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">이미지 생성</button>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">이미지 업스케일</button>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">배경 지우기</button>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">옷 바꾸기</button>
  <div class="muted" style="font-size:12px;padding:14px 8px 6px">영상</div>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">영상 생성</button>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">립싱크</button>
  <div class="muted" style="font-size:12px;padding:14px 8px 6px">오디오 · 커뮤니티</div>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">오디오</button>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">커뮤니티</button>
  <button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:2px">전체 도구 보기</button>
  <button class="btn" style="margin-top:16px">« 메뉴 접기</button>
</nav>
  <main style="flex:1;min-width:0;padding:0 28px 28px;position:relative">
    <div style="display:flex;align-items:center;gap:10px;padding:24px 0 0">
      <span class="muted">만들기 / 이미지 생성</span>
      <button class="btn btn-outline">▶ 사용법 따라 하기</button>
    </div>
    <h1 style="font-size:28px;margin:14px 0 0;color:#ececee">이미지 생성</h1>
    
    <div style="display:flex;gap:24px;align-items:flex-start">
<div style="width:520px;flex:none">
  <div style="font-size:15px;font-weight:700;margin:18px 0 6px">모델</div>
  <button class="btn btn-outline" style="width:100%;text-align:left;padding:10px 14px">Seedream 5.5 · 최대 9장 · 2K · 기본 · New <span style="float:right">▾</span></button>
  <p style="margin:12px 0 0">참조 이미지 최대 10장 <span class="muted">· 1K~2K · 한 번에 최대 9장 · 비율 8종 · 투명 배경</span></p>
  <div class="card" style="margin-top:14px;padding:14px">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b>참조 이미지</b><span class="muted">0 / 10장</span>
      <button class="btn">에셋 관리 ›</button>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px">
      <button class="btn btn-outline" style="flex:1;height:104px">+ @Image1 선택</button>
      <button class="btn" style="flex:1;height:104px">+ @Image2 선택</button>
      <button class="btn" style="flex:1;height:104px">+ @Image3 선택</button>
      <button class="btn" style="flex:1;height:104px">+ @Image4 선택</button>
    </div>
    <p class="muted" style="font-size:13px;margin:10px 0 0">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다. 정적 PNG·JPEG·WebP, 장당 20MB 이하.</p>
  </div>
  <div style="display:flex;gap:8px;align-items:center;margin-top:16px">
    <span>컴퓨터에서 올린 그림은</span>
    <button class="btn btn-outline">이번만 쓰기</button>
    <button class="btn">프로젝트에도 저장</button>
  </div>
  <div style="display:flex;align-items:center;gap:8px;margin-top:16px">
    <b style="font-size:15px">프롬프트</b><span class="muted" style="font-size:13px">@를 치면 내 에셋을 불러와요</span>
    <span style="flex:1"></span>
    <button class="btn">A−</button><span class="muted">13px</span><button class="btn">A+</button>
  </div>
  <textarea style="width:100%;box-sizing:border-box;height:110px;margin-top:8px;padding:10px;background:#161618;border:1px solid #2a2a2e;border-radius:8px;color:#ececee;font-size:13px;line-height:1.5;resize:vertical">Advertising banner photograph, 16:9, low angle, 35 mm lens, bright noon sun.

SUBJECT: one model in a mustard-yellow tailored suit standing alone in the middle of a white salt desert, facing the camera, chin slightly up, arms relaxed.

ACTION: dozens of printed photographs are blowing up into the sky behind the model, caught mid-air at different distances; the nearest ones are sharp, the far ones are small and soft.

LAYOUT: the model sits on the left third. The right third is clean blue sky left empty for the headline text. The horizon is low, at one quarter of the frame height.

LOOK: crisp, high-contrast fashion editorial; hard shadows on the salt; no text, no logos, no other people.</textarea>
  <div style="display:flex;justify-content:space-between">
    <p class="muted" style="font-size:13px">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p>
    <span class="muted" style="font-size:13px;white-space:nowrap">695 / 32,000</span>
  </div>
  <div style="display:flex;gap:6px;margin-top:12px;flex-wrap:wrap">
    <button class="btn btn-outline">16:9 ▾</button>
    <button class="btn">2K ▾</button>
    <button class="btn">배경: 자동 ▾</button>
    <button class="btn">1장 ▾</button>
  </div>
  <div class="card" style="margin-top:14px;padding:12px 14px;display:flex;gap:10px;align-items:center">
    <span>저장 위치</span><b>안3 가족 SUV 광고 › 집 앞 → 차 안</b>
    <span style="flex:1"></span><button class="btn">바꾸기</button>
  </div>
  <div style="margin-top:14px">
    <button class="btn btn-yellow" style="width:100%;padding:12px;font-size:15px">생성 · 1장&nbsp;&nbsp;<span style="font-weight:400">○○ 크레딧</span></button>
  </div>
  <div style="display:flex;justify-content:space-between;margin-top:12px">
    <button class="btn">🔔 끝나면 알림</button><span class="muted">잔액 52,587</span>
  </div>
</div>
<div style="flex:1;min-width:320px">
  <div style="display:flex;align-items:center;gap:10px;margin:18px 0 10px">
    <b style="font-size:15px">생성 기록 · 7개</b><span style="flex:1"></span>
    <span class="muted">레퍼런스 크기</span>
    <input type="range" value="28" style="width:120px">
  </div>
  
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:9/16;max-height:520px">이미지 · 카드와 폰 1인칭 (2K · 1장)</div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;gap:6px"><button class="btn btn-outline" style="flex:1">정보</button><button class="btn btn-dark" style="flex:1">편집</button></div>
      <b style="display:block;font-size:15px;margin-top:14px">카드와 폰 1인칭</b>
      <div style="margin-top:12px">
        <div style="display:flex;justify-content:space-between"><b>바로 적용</b><span class="muted">크레딧 없음</span></div>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">자르기·회전 <span style="float:right">무료</span></button>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">밝기·색 보정 <span style="float:right">무료</span></button>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">필터 <span style="float:right">무료</span></button>
        <div style="display:flex;justify-content:space-between;margin-top:14px"><b>AI 편집</b><span class="muted">크레딧은 옵션을 고르면 표시</span></div>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">레이어 나누기 <span style="float:right">별도 개발</span></button>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">글자 고치기</button>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">바깥 늘리기</button>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">업스케일</button>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">배경 지우기</button>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">디테일 보정</button>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">조명 바꾸기</button>
        <button class="btn btn-outline" style="display:block;width:100%;text-align:left;margin-top:6px">앵글 바꾸기</button>
      </div></div>
  </div>
</div>
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:16/9">이미지 · 회색 카드와 폰 (2K · 1장)</div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;gap:6px"><button class="btn btn-dark" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:12px">
        <b style="font-size:15px">회색 카드와 폰</b><button class="btn">✎</button>
        <span style="flex:1"></span><button class="btn">✓</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">Seedream 5.5 · 31자 · 오늘 10:05 시작 · 12초</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">축제 잔디밭, 회색 카드와 빈 화면 폰을 든 1인칭 사진</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <p class="muted" style="font-size:13px;margin:12px 0 0">참조 없이 글만으로 만들었어요</p>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">9:16</span> <span class="chip">2K</span> <span class="chip">1장</span></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트 다시 쓰기</button>
  <button class="btn">생성 기록 보기 →</button>
</div></div>
  </div>
</div>
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:16/9">이미지 · 집 앞 정면 2K (2K · 1장)</div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;gap:6px"><button class="btn btn-dark" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:12px">
        <b style="font-size:15px">집 앞 정면 2K</b><button class="btn">✎</button>
        <span style="flex:1"></span><button class="btn">＋</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">GPT Image 2.5 Flare · 397자 · 11월 11일 10:41 시작 · 10초</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">Photorealistic exterior photograph, 16:9, eye level, 35 mm lens, summer morning light. A two-storey detached house in a quiet Korean suburb, seen straight from the front across a short concrete driveway. White walls, dark grey roof, a small lawn on the left. One white family SUV is parked on the driveway, nose toward the house, driver door closed. No people, no text, no license plate number.</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <p class="muted" style="font-size:13px;margin:12px 0 0">참조 없이 글만으로 만들었어요</p>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">16:9</span> <span class="chip">2K</span> <span class="chip">1장</span></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트 다시 쓰기</button>
  <button class="btn">생성 기록 보기 →</button>
</div></div>
  </div>
</div>
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:16/9">이미지 · 차 실내 전체 (2K · 1장)</div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;gap:6px"><button class="btn btn-dark" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:12px">
        <b style="font-size:15px">차 실내 전체</b><button class="btn">✎</button>
        <span style="flex:1"></span><button class="btn">✓</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">Nano Banana Pro · 445자 · 11월 11일 10:42 시작 · 11초</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">Photorealistic car interior, 16:9, 24 mm lens, seen from the middle of the second row looking forward.</p>
<p style="margin:0 0 10px">This is the inside of the white SUV parked in front of the house in <span class="chip">@Image1</span>. Beige leather seats, black dashboard, steering wheel on the left. A grey infant car seat is installed on the right side of the second row.</p>
<p style="margin:0 0 10px">Through the windshield: the driveway and the front of the house from <span class="chip">@Image1</span>, in the same morning light. No people, no text.</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px"><div class="img-ph" style="width:96px;height:96px">참조 1</div></div>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">16:9</span> <span class="chip">2K</span> <span class="chip">1장</span></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트·참조 가져오기</button>
  <button class="btn">생성 기록 보기 →</button>
</div></div>
  </div>
</div>
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:9/16;max-height:520px">이미지 · 아기 카시트·쪽쪽이 (2K · 1장)</div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;gap:6px"><button class="btn btn-dark" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:12px">
        <b style="font-size:15px">아기 카시트·쪽쪽이</b><button class="btn">✎</button>
        <span style="flex:1"></span><button class="btn">✓</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">Seedream 5.5 · 331자 · 11월 10일 10:43 시작 · 12초</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">Photorealistic close-up, 4:3, 50 mm lens.</p>
<p style="margin:0 0 10px">The grey infant car seat on the right side of the second row of <span class="chip">@Image1</span>, shot from the open rear door. A light-blue pacifier rests on the seat cushion.</p>
<p style="margin:0 0 10px">Soft daylight comes through the side window. Shallow depth of field; the front seats are blurred in the background. No people, no text.</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px"><div class="img-ph" style="width:96px;height:96px">참조 1</div></div>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">4:3</span> <span class="chip">2K</span> <span class="chip">1장</span></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트·참조 가져오기</button>
  <button class="btn">생성 기록 보기 →</button>
</div></div>
  </div>
</div>
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div style="display:flex;gap:4px">
      <div class="img-ph" style="flex:1;aspect-ratio:16/9">이미지 1 · 배너 배경(가로)</div>
      <div class="img-ph" style="flex:1;aspect-ratio:16/9">이미지 2 · 배너 배경(가로)</div>
    </div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;gap:6px"><button class="btn btn-dark" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:12px">
        <b style="font-size:15px">배너 배경(가로)</b><button class="btn">✎</button>
        <span style="flex:1"></span><button class="btn">＋</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">Seedream 5.5 · 695자 · 11월 11일 10:41 시작 · 8초</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">Advertising banner photograph, 16:9, low angle, 35 mm lens, bright noon sun. SUBJECT: one model in a mustard-yellow tailored suit standing alone in the middle of a white salt desert, facing the camera, chin slightly up, arms relaxed. ACTION: dozens of printed photographs are blowing up into the sky behind the model, caught mid-air at different distances; the nearest ones are sharp, the far ones are small and soft. LAYOUT: the model sits on the left third. The right third is clean blue sky left empty for the headline text. The horizon is low, at one quarter of the frame height. LOOK: crisp, high-contrast fashion editorial; hard shadows on the salt; no text, no logos, no other people.</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <p class="muted" style="font-size:13px;margin:12px 0 0">참조 없이 글만으로 만들었어요</p>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">16:9</span> <span class="chip">2K</span> <span class="chip">2장</span></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트 다시 쓰기</button>
  <button class="btn">생성 기록 보기 →</button>
</div></div>
  </div>
</div>
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:9/16;max-height:520px">이미지 · 배너 배경(세로) (2K · 1장)</div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;gap:6px"><button class="btn btn-dark" style="flex:1">정보</button><button class="btn btn-outline" style="flex:1">편집</button></div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:12px">
        <b style="font-size:15px">배너 배경(세로)</b><button class="btn">✎</button>
        <span style="flex:1"></span><button class="btn">＋</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">Seedream 5.5 · 363자 · 11월 11일 10:42 시작 · 9초</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">Same scene as <span class="chip">@Image1</span>, recomposed as a vertical 9:16 mobile banner.</p>
<p style="margin:0 0 10px">Keep the model, the yellow suit, the salt desert and the flying photographs exactly as in <span class="chip">@Image1</span>. The model is centred and fills the lower half; the photographs rise into the upper half.</p>
<p style="margin:0 0 10px">The top quarter of the frame is empty blue sky for the headline text. No text, no logos, no other people.</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px"><div class="img-ph" style="width:96px;height:96px">참조 1</div></div>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">9:16</span> <span class="chip">2K</span> <span class="chip">1장</span></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트·참조 가져오기</button>
  <button class="btn">생성 기록 보기 →</button>
</div></div>
  </div>
</div>
</div></div>
    
<div style="position:absolute;left:900px;top:332px;width:360px;background:#17171b;border:1px solid #3a3a42;border-radius:16px;box-shadow:0 18px 25px rgba(0,0,0,.8);padding:14px 16px 12px;z-index:5;color:#eee">
  <div style="display:flex;align-items:center;gap:8px">
    <span style="font-size:22px">🎨</span>
    <span style="flex:1"></span>
    <button class="btn" style="color:#888">✕</button>
  </div>
  <div style="font-size:17px;font-weight:900;color:#fff;padding-top:8px">바로 적용 · 무료</div>
  <p style="color:#cfcfd5;font-size:14px;line-height:1.6;margin:8px 0 0">필터·색 보정·자르기·회전은 크레딧 없이 바로 바뀌고, 「새 이미지로 저장」을 누르면 고친 그림이 새 카드로 생겨요.</p>
  <div style="background:#2a2a30;border-radius:99px;height:4px;margin-top:12px;overflow:hidden">
    <div style="background:#FDCB1D;height:4px;width:82%"></div>
  </div>
  <div style="display:flex;gap:6px;justify-content:center;align-items:center;padding-top:10px">
    <button class="btn" style="color:#888">건너뛰기</button><button class="btn btn-outline">← 이전</button><button class="btn btn-yellow">다음 →</button>
  </div>
  <div style="text-align:right;color:#888;font-size:12px;padding-top:8px">← → 키로도 넘길 수 있어요</div>
</div>
  </main>
</div>
</section>
</template>
